/**
 * Name and company-number normalization.
 *
 * Original strings are never changed. Every profile keeps the original text
 * alongside clean, comparable tokens, so search can match normalized values
 * while the UI still displays (and highlights) the real CSV values.
 */

// Legal abbreviations are expanded so "Pvt Ltd" and "Private Limited" compare
// as the same words. These are the only abbreviations present in this CSV.
const TOKEN_ALIASES = {
  pvt: 'private',
  ltd: 'limited',
}

// A name made only from these words is too broad to search usefully.
const GENERIC_NAME_TOKENS = new Set(['private', 'limited', 'india'])

const NAME_TOKEN_PATTERN = /[\p{L}\p{N}]+|&/gu
const COMPANY_NUMBER_PATTERN = /[^A-Z0-9]/g

/**
 * Split a display name into tokens that remember where they came from.
 *
 * Example: "Tarangini Chemicals (India) Private Limited"
 *   { text: 'India', canonical: 'india', start: 21, end: 26 }
 *
 * Punctuation and extra spaces are ignored. "&" becomes the word "and",
 * "Pvt" becomes "private", and "Ltd" becomes "limited".
 */
export function tokenizeName(value) {
  if (typeof value !== 'string') return []

  const tokens = []

  for (const match of value.matchAll(NAME_TOKEN_PATTERN)) {
    const text = match[0]
    const lowerCaseToken = text.toLowerCase()
    const canonical = text === '&' ? 'and' : (TOKEN_ALIASES[lowerCaseToken] ?? lowerCaseToken)

    tokens.push({
      text,
      canonical,
      start: match.index,
      end: match.index + text.length,
    })
  }

  return tokens
}

/**
 * Lowercase, punctuation-free, alias-expanded form of a name.
 *
 * Examples:
 *   "Everline Foods Pvt Ltd"        -> "everline foods private limited"
 *   "Everline Foods Private Limited" -> "everline foods private limited"
 *   "Tarangini Chemicals (India) Private Limited"
 *                                    -> "tarangini chemicals india private limited"
 */
export function canonicalizeName(value) {
  return tokenizeName(value)
    .map((token) => token.canonical)
    .join(' ')
}

/**
 * Build everything the search engine needs to compare one name while still
 * knowing how to highlight the original text.
 *
 * `core` removes the trailing legal wrapper and a trailing "India":
 *   "Tarangini Chemicals (India) Private Limited" -> "tarangini chemicals"
 *   "Manthan Logistics Limited"                   -> "manthan logistics"
 *   "Everline Foods Pvt Ltd"                      -> "everline foods"
 *
 * `coreLength` is the number of leading tokens that form the core name. The
 * core is always a prefix of `tokens`, which keeps highlighting simple.
 */
export function buildNameProfile(value) {
  const original = typeof value === 'string' ? value : ''
  const tokens = tokenizeName(original)
  const canonicalTokens = tokens.map((token) => token.canonical)

  let coreLength = canonicalTokens.length

  if (
    coreLength >= 2 &&
    canonicalTokens[coreLength - 2] === 'private' &&
    canonicalTokens[coreLength - 1] === 'limited'
  ) {
    coreLength -= 2
  } else if (coreLength >= 1 && canonicalTokens[coreLength - 1] === 'limited') {
    coreLength -= 1
  }

  if (coreLength >= 1 && canonicalTokens[coreLength - 1] === 'india') {
    coreLength -= 1
  }

  const coreTokens = canonicalTokens.slice(0, coreLength)

  return {
    original,
    tokens,
    canonical: canonicalTokens.join(' '),
    canonicalTokens,
    coreTokens,
    coreCanonical: coreTokens.join(' '),
    coreLength,
  }
}

/**
 * Uppercase company number with spaces, hyphens, and other punctuation
 * removed. Used only for CIN matching, never for fuzzy matching.
 */
export function normalizeCompanyNumber(value) {
  if (typeof value !== 'string') return ''
  return value.toUpperCase().replace(COMPANY_NUMBER_PATTERN, '')
}

/**
 * True for the legal/geography wrapper words that appear in many company
 * names: "private", "limited", and "india".
 */
export function isGenericNameToken(token) {
  return GENERIC_NAME_TOKENS.has(token)
}

/**
 * True when the query contains only generic legal/geography words such as
 * "ltd", "Pvt Ltd", or "India". Searching those words alone would either
 * return almost everything or nothing useful.
 */
export function hasOnlyGenericTokens(canonicalTokens) {
  return (
    canonicalTokens.length > 0 &&
    canonicalTokens.every((token) => isGenericNameToken(token))
  )
}

/**
 * Precompute normalized fields for one validated company record.
 */
export function buildSearchProfile(company) {
  return {
    company,
    current: buildNameProfile(company.name),
    previous: company.oldName ? buildNameProfile(company.oldName) : null,
    compactCompanyNumber: normalizeCompanyNumber(company.companyNumber),
  }
}
