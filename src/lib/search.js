import Fuse from 'fuse.js'
import { rangeForCompactSpan, rangesForTokenIndices } from './highlight.js'
import {
  buildNameProfile,
  buildSearchProfile,
  hasOnlyGenericTokens,
  isGenericNameToken,
  normalizeCompanyNumber,
} from './normalize.js'
import {
  CURRENT_FUZZY_BONUS,
  FUZZY_FUSE_WEIGHT,
  FUZZY_TIER_SCALE,
  compareDirectoryResults,
  compareSearchResults,
  damerauLevenshteinDistance,
  scoreFuzzyField,
} from './ranking.js'

/**
 * FileSure search engine.
 *
 * createSearchEngine(companies) precomputes normalized profiles and builds
 * the Fuse.js index once. Every search() call then runs against that prepared
 * engine, so the UI can create it once with useMemo and reuse it on every
 * keystroke.
 */

export const MAX_QUERY_LENGTH = 100

// A one-word typo has no second word to disambiguate it. On the 600-record
// register, brand words occur in 17-37 records while sector words occur in
// 42-70. Only let a single-word fuzzy match expand when its matched word
// occurs in at most 40 records; otherwise a common-word typo such as "Foodz"
// would fan out into the whole 49-record Foods group.
export const MAX_SINGLE_WORD_FUZZY_RECORDS = 40

// Direct-match tiers. Higher tiers always outrank lower tiers.
export const MATCH_TIERS = Object.freeze({
  DIRECTORY: 0,
  PREVIOUS_TOKENS: 700,
  CURRENT_TOKENS: 740,
  PREVIOUS_PREFIX: 780,
  CURRENT_PREFIX: 820,
  PREVIOUS_CORE_EXACT: 860,
  CURRENT_CORE_EXACT: 900,
  PREVIOUS_EXACT: 940,
  CURRENT_EXACT: 1000,
  CIN_PARTIAL: 1000,
  CIN_PREFIX: 1050,
  CIN_EXACT: 1100,
})

export const SEARCH_MESSAGES = Object.freeze({
  genericQuery: 'Enter a company name or a company number (CIN).',
  cinTooShort: 'Enter at least 2 characters of the company number (CIN).',
  queryTooLong: `Search is too long. Please use ${MAX_QUERY_LENGTH} characters or fewer.`,
})

// Words that only describe the legal form of a company. One-letter typos of
// these words (for example "ltdd" or "privat") are treated as legal words too
// when they sit at the end of a fuzzy query. "p" covers the common "P Ltd"
// abbreviation.
const LEGAL_WORD_FORMS = Object.freeze([
  'private',
  'limited',
  'pvt',
  'ltd',
  'p',
])

// Fuse is used only to retrieve fuzzy candidates. Final fuzzy ranking is
// decided by token coverage in scoreFuzzyField, not by Fuse's score alone.
const FUSE_OPTIONS = Object.freeze({
  keys: [
    { name: 'nameCanonical', weight: 0.65 },
    { name: 'oldCanonical', weight: 0.35 },
  ],
  includeScore: true,
  threshold: 0.4,
  ignoreLocation: true,
  minMatchCharLength: 2,
})

/**
 * Create a reusable search engine for a list of validated companies.
 */
export function createSearchEngine(companies) {
  if (!Array.isArray(companies)) {
    throw new TypeError('createSearchEngine expects an array of companies.')
  }

  const profiles = companies.map(buildSearchProfile)
  const tokenRecordCounts = countRecordsPerCoreToken(profiles)

  // Keep the Fuse documents flat and small. `index` points back to the full
  // profile so the candidate document does not duplicate the company record.
  const fuseDocuments = profiles.map((profile, index) => ({
    index,
    nameCanonical: profile.current.canonical,
    oldCanonical: profile.previous ? profile.previous.canonical : '',
  }))

  const fuse = new Fuse(fuseDocuments, FUSE_OPTIONS)

  function search(rawQuery, rawFilters = {}) {
    const query = typeof rawQuery === 'string' ? rawQuery.trim() : ''
    const filters = normalizeFilters(rawFilters)

    if (query.length > MAX_QUERY_LENGTH) {
      return createResponse({
        query,
        normalizedQuery: '',
        mode: 'invalid',
        results: [],
        notice: {
          code: 'query-too-long',
          message: SEARCH_MESSAGES.queryTooLong,
        },
      })
    }

    const queryProfile = buildNameProfile(query)

    // Empty, whitespace-only, and punctuation-only queries browse the
    // directory (still respecting any active filters).
    if (!/[\p{L}\p{N}]/u.test(query)) {
      return createDirectoryResponse(query, filters, profiles)
    }

    const compactQuery = normalizeCompanyNumber(query)

    // Anything containing a digit is a CIN query. Digits are matched only as
    // exact/prefix/substring text and never go through fuzzy search.
    if (/\d/.test(compactQuery)) {
      if (compactQuery.length < 2) {
        return createResponse({
          query,
          normalizedQuery: compactQuery,
          mode: 'guidance',
          results: [],
          notice: {
            code: 'cin-too-short',
            message: SEARCH_MESSAGES.cinTooShort,
          },
        })
      }

      return createCinResponse(query, compactQuery, filters, profiles)
    }

    if (hasOnlyGenericTokens(queryProfile.canonicalTokens)) {
      return createResponse({
        query,
        normalizedQuery: queryProfile.canonical,
        mode: 'guidance',
        results: [],
        notice: {
          code: 'generic-query',
          message: SEARCH_MESSAGES.genericQuery,
        },
      })
    }

    const directResults = []

    for (const profile of profiles) {
      if (!matchesFilters(profile.company, filters)) continue

      const directMatch = findBestDirectMatch(profile, queryProfile)
      if (directMatch) {
        directResults.push(toDirectResult(profile, directMatch))
      }
    }

    // Direct matches (exact, core-exact, prefix, or exact-word) always win.
    // Fuzzy candidates are only considered when there are no direct matches.
    if (directResults.length > 0) {
      directResults.sort(compareSearchResults)
      return createResponse({
        query,
        normalizedQuery: queryProfile.canonical,
        mode: 'name',
        results: directResults,
      })
    }

    const fuzzyResults = findFuzzyResults({
      profiles,
      fuse,
      queryProfile,
      filters,
      tokenRecordCounts,
    })
    fuzzyResults.sort(compareSearchResults)

    return createResponse({
      query,
      normalizedQuery: queryProfile.canonical,
      mode: 'name',
      results: fuzzyResults,
    })
  }

  return { search }
}

function createResponse({
  query,
  normalizedQuery,
  mode,
  results,
  notice = null,
}) {
  return {
    query,
    normalizedQuery,
    mode,
    total: results.length,
    results,
    notice,
  }
}

function normalizeFilters(filters) {
  const stateValue =
    typeof filters?.state === 'string' ? filters.state.trim() : ''
  const statusValue =
    typeof filters?.status === 'string' ? filters.status.trim() : ''

  return {
    state: stateValue && stateValue !== 'all' ? stateValue : null,
    status: statusValue && statusValue !== 'all' ? statusValue : null,
  }
}

function matchesFilters(company, filters) {
  const matchesState = filters.state === null || company.state === filters.state
  const matchesStatus =
    filters.status === null || company.status === filters.status

  return matchesState && matchesStatus
}

function createDirectoryResponse(query, filters, profiles) {
  const results = profiles
    .filter((profile) => matchesFilters(profile.company, filters))
    .map((profile) => ({
      company: profile.company,
      matchType: 'directory',
      matchedField: null,
      tier: MATCH_TIERS.DIRECTORY,
      score: MATCH_TIERS.DIRECTORY,
      matchIndex: null,
      highlight: null,
    }))

  results.sort(compareDirectoryResults)

  return createResponse({
    query,
    normalizedQuery: '',
    mode: 'directory',
    results,
  })
}

function createCinResponse(query, compactQuery, filters, profiles) {
  const results = []

  for (const profile of profiles) {
    const compactCompanyNumber = profile.compactCompanyNumber
    const matchIndex = compactCompanyNumber.indexOf(compactQuery)

    if (matchIndex === -1) continue
    if (!matchesFilters(profile.company, filters)) continue

    let matchType
    let tier

    if (compactQuery === compactCompanyNumber) {
      matchType = 'cin-exact'
      tier = MATCH_TIERS.CIN_EXACT
    } else if (matchIndex === 0) {
      matchType = 'cin-prefix'
      tier = MATCH_TIERS.CIN_PREFIX
    } else {
      matchType = 'cin-partial'
      tier = MATCH_TIERS.CIN_PARTIAL
    }

    const originalCompanyNumber = profile.company.companyNumber

    results.push({
      company: profile.company,
      matchType,
      matchedField: 'companyNumber',
      tier,
      score: tier,
      matchIndex,
      highlight: {
        field: 'companyNumber',
        ranges: rangeForCompactSpan(
          originalCompanyNumber,
          matchIndex,
          matchIndex + compactQuery.length,
        ),
      },
    })
  }

  results.sort(compareSearchResults)

  return createResponse({
    query,
    normalizedQuery: compactQuery,
    mode: 'cin',
    results,
  })
}

/**
 * Find the strongest direct (non-fuzzy) match for one company.
 * If a company qualifies for several tiers, only its best tier is kept.
 */
function findBestDirectMatch(profile, query) {
  const { current, previous } = profile
  let best = null

  function consider(matchType, tier, matchedField, tokenIndices) {
    if (!best || tier > best.tier) {
      best = { matchType, tier, matchedField, tokenIndices }
    }
  }

  if (current.canonical === query.canonical) {
    consider(
      'current-exact',
      MATCH_TIERS.CURRENT_EXACT,
      'name',
      allTokenIndices(current),
    )
  }

  if (previous && previous.canonical === query.canonical) {
    consider(
      'previous-exact',
      MATCH_TIERS.PREVIOUS_EXACT,
      'oldName',
      allTokenIndices(previous),
    )
  }

  if (current.coreCanonical === query.coreCanonical) {
    consider(
      'current-core-exact',
      MATCH_TIERS.CURRENT_CORE_EXACT,
      'name',
      leadingTokenIndices(current.coreLength),
    )
  }

  if (previous && previous.coreCanonical === query.coreCanonical) {
    consider(
      'previous-core-exact',
      MATCH_TIERS.PREVIOUS_CORE_EXACT,
      'oldName',
      leadingTokenIndices(previous.coreLength),
    )
  }

  if (current.canonical.startsWith(query.canonical)) {
    consider(
      'current-prefix',
      MATCH_TIERS.CURRENT_PREFIX,
      'name',
      leadingTokenIndices(
        Math.min(query.canonicalTokens.length, current.tokens.length),
      ),
    )
  }

  if (previous && previous.canonical.startsWith(query.canonical)) {
    consider(
      'previous-prefix',
      MATCH_TIERS.PREVIOUS_PREFIX,
      'oldName',
      leadingTokenIndices(
        Math.min(query.canonicalTokens.length, previous.tokens.length),
      ),
    )
  }

  const currentTokenIndices = findExactTokenIndices(query, current)
  if (currentTokenIndices) {
    consider(
      'current-tokens',
      MATCH_TIERS.CURRENT_TOKENS,
      'name',
      currentTokenIndices,
    )
  }

  const previousTokenIndices = previous
    ? findExactTokenIndices(query, previous)
    : null
  if (previousTokenIndices) {
    consider(
      'previous-tokens',
      MATCH_TIERS.PREVIOUS_TOKENS,
      'oldName',
      previousTokenIndices,
    )
  }

  return best
}

function allTokenIndices(fieldProfile) {
  return fieldProfile.tokens.map((_, index) => index)
}

function leadingTokenIndices(count) {
  return Array.from({ length: count }, (_, index) => index)
}

/**
 * Return the field token positions for every query word, or null if even one
 * query word is missing from the field. This is a whole-word match, so
 * "everlyne" does not directly match "everline".
 */
function findExactTokenIndices(query, fieldProfile) {
  const indices = []

  for (const queryToken of query.canonicalTokens) {
    const fieldIndex = fieldProfile.tokens.findIndex(
      (fieldToken) => fieldToken.canonical === queryToken,
    )

    if (fieldIndex === -1) return null
    indices.push(fieldIndex)
  }

  return [...new Set(indices)].sort((a, b) => a - b)
}

function toDirectResult(profile, match) {
  const fieldProfile =
    match.matchedField === 'oldName' ? profile.previous : profile.current

  return {
    company: profile.company,
    matchType: match.matchType,
    matchedField: match.matchedField,
    tier: match.tier,
    score: match.tier,
    matchIndex: null,
    highlight: {
      field: match.matchedField,
      ranges: rangesForTokenIndices(fieldProfile.tokens, match.tokenIndices),
    },
  }
}

/**
 * Pick the words that fuzzy matching should care about.
 *
 * Legal wrapper words ("private", "limited", "india") are ignored when the
 * query has real name words, and so are trailing one-letter typos of legal
 * words ("ltdd", "privat"). This keeps a misspelled suffix from hiding a
 * good match or diluting its score.
 */
function getFuzzyQueryTokens(canonicalTokens) {
  const contentTokens = canonicalTokens.filter(
    (token) => !isGenericNameToken(token),
  )
  const tokens =
    contentTokens.length > 0 ? [...contentTokens] : [...canonicalTokens]

  while (tokens.length > 1 && isLikelyLegalWord(tokens[tokens.length - 1])) {
    tokens.pop()
  }

  return tokens
}

function isLikelyLegalWord(token) {
  return LEGAL_WORD_FORMS.some(
    (legalWord) =>
      token === legalWord ||
      damerauLevenshteinDistance(token, legalWord) <= 1,
  )
}

/**
 * Count how many records contain each core word in either their current or
 * previous name. The count is corpus-wide so a filter can narrow the results
 * without changing whether a one-word typo is confident enough to expand.
 */
function countRecordsPerCoreToken(profiles) {
  const counts = new Map()

  for (const profile of profiles) {
    const tokens = new Set(profile.current.coreTokens)
    if (profile.previous) {
      for (const token of profile.previous.coreTokens) tokens.add(token)
    }

    for (const token of tokens) {
      counts.set(token, (counts.get(token) ?? 0) + 1)
    }
  }

  return counts
}

/**
 * A single-word fuzzy match is only trusted when the matched word is
 * distinctive. Common sector words would otherwise return dozens of loosely
 * related companies from one typo.
 */
function isConfidentSingleWordMatch(fieldProfile, scored, tokenRecordCounts) {
  const matchedIndex = scored.tokenIndices.find(
    (index) => index < fieldProfile.coreLength,
  )
  if (matchedIndex === undefined) return false

  const matchedToken = fieldProfile.tokens[matchedIndex]?.canonical
  if (!matchedToken) return false

  return (
    (tokenRecordCounts.get(matchedToken) ?? 0) <= MAX_SINGLE_WORD_FUZZY_RECORDS
  )
}

/**
 * Retrieve fuzzy candidates from Fuse, then rerank them with token coverage.
 *
 * Fuse is given the full canonical query, the core query, and the content
 * words only. Trying all three means a legal suffix (even a misspelled one)
 * cannot stop Fuse from finding a company whose core name is a close match.
 */
function findFuzzyResults({
  profiles,
  fuse,
  queryProfile,
  filters,
  tokenRecordCounts,
}) {
  const candidateScores = new Map()
  const queryTokens = getFuzzyQueryTokens(queryProfile.canonicalTokens)
  const fuseQueries = [
    ...new Set(
      [
        queryProfile.canonical,
        queryProfile.coreCanonical,
        queryTokens.join(' '),
      ].filter(Boolean),
    ),
  ]

  for (const fuseQuery of fuseQueries) {
    for (const hit of fuse.search(fuseQuery)) {
      const previousScore = candidateScores.get(hit.item.index)
      if (previousScore === undefined || hit.score < previousScore) {
        candidateScores.set(hit.item.index, hit.score)
      }
    }
  }

  const results = []

  for (const [profileIndex, fuseScore] of candidateScores) {
    const profile = profiles[profileIndex]
    if (!matchesFilters(profile.company, filters)) continue

    const fieldCandidates = [
      {
        field: 'name',
        matchType: 'current-fuzzy',
        fieldProfile: profile.current,
        currentNameBonus: CURRENT_FUZZY_BONUS,
      },
      {
        field: 'oldName',
        matchType: 'previous-fuzzy',
        fieldProfile: profile.previous,
        currentNameBonus: 0,
      },
    ]

    let best = null

    for (const candidate of fieldCandidates) {
      if (!candidate.fieldProfile) continue

      const scored = scoreFuzzyField(queryTokens, candidate.fieldProfile)
      if (!scored) continue

      if (
        queryTokens.length === 1 &&
        !isConfidentSingleWordMatch(
          candidate.fieldProfile,
          scored,
          tokenRecordCounts,
        )
      ) {
        continue
      }

      const tier =
        Math.round(scored.coverage * FUZZY_TIER_SCALE) +
        candidate.currentNameBonus
      const score = tier + (1 - fuseScore) * FUZZY_FUSE_WEIGHT

      // Current name is considered first, so a tie stays with the current
      // name rather than the previous name.
      if (!best || score > best.score) {
        best = { ...candidate, ...scored, tier, score }
      }
    }

    if (!best) continue

    results.push({
      company: profile.company,
      matchType: best.matchType,
      matchedField: best.field,
      tier: best.tier,
      score: best.score,
      matchIndex: null,
      highlight: {
        field: best.field,
        ranges: rangesForTokenIndices(
          best.fieldProfile.tokens,
          best.tokenIndices,
        ),
      },
    })
  }

  return results
}
