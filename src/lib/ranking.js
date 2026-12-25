/**
 * Ranking and fuzzy token-scoring helpers.
 *
 * Relevance comes first. Status and incorporation date are only used to
 * order records that are otherwise equally relevant.
 */

// Lower number means a higher tie-break priority.
export const STATUS_PRIORITY = Object.freeze({
  Active: 0,
  Amalgamated: 1,
  'Under Liquidation': 2,
  'Strike Off': 3,
})

// Fuzzy matches use a separate scale below every direct match tier (700+).
export const FUZZY_TIER_SCALE = 600
export const CURRENT_FUZZY_BONUS = 20
export const FUZZY_FUSE_WEIGHT = 9

// A query word must be close to a real word in the company name. Longer
// words allow two edits (for example "sahaydri" -> "sahyadriya"), while very
// short words must be almost exact to avoid noisy matches.
export const MIN_TOKEN_SIMILARITY = 0.68
export const SHORT_TOKEN_MIN_SIMILARITY = 0.8
export const SHORT_TOKEN_LENGTH = 4

const EPSILON = 1e-9

/**
 * Optimal string alignment (Damerau-Levenshtein) distance: the number of
 * single-character insertions, deletions, substitutions, or adjacent swaps
 * needed to turn one word into the other.
 */
export function damerauLevenshteinDistance(a, b) {
  const rows = a.length + 1
  const columns = b.length + 1
  const table = Array.from({ length: rows }, () => new Array(columns).fill(0))

  for (let row = 0; row < rows; row += 1) table[row][0] = row
  for (let column = 0; column < columns; column += 1) table[0][column] = column

  for (let row = 1; row < rows; row += 1) {
    for (let column = 1; column < columns; column += 1) {
      const substitutionCost = a[row - 1] === b[column - 1] ? 0 : 1

      table[row][column] = Math.min(
        table[row - 1][column] + 1, // delete from a
        table[row][column - 1] + 1, // insert into a
        table[row - 1][column - 1] + substitutionCost, // substitute
      )

      const isAdjacentSwap =
        row > 1 &&
        column > 1 &&
        a[row - 1] === b[column - 2] &&
        a[row - 2] === b[column - 1]

      if (isAdjacentSwap) {
        table[row][column] = Math.min(
          table[row][column],
          table[row - 2][column - 2] + 1,
        )
      }
    }
  }

  return table[a.length][b.length]
}

/**
 * Similarity between two words, from 0 (completely different) to 1 (equal).
 */
export function tokenSimilarity(queryToken, fieldToken) {
  if (queryToken === fieldToken) return 1

  const longestLength = Math.max(queryToken.length, fieldToken.length)
  if (longestLength === 0) return 1

  const distance = damerauLevenshteinDistance(queryToken, fieldToken)
  return 1 - distance / longestLength
}

/**
 * Compare every meaningful query token with every token in a name field.
 *
 * Every query token must pass the similarity gate and match a real name word
 * (not just "private", "limited", or "india"). A token that only matches a
 * wrapper word rejects the field instead of being skipped; otherwise
 * "Bluepeak Indra" would match "Bluepeak ... India" on the strength of
 * "Bluepeak" alone. This also stops "Everlyne Foods" from returning every
 * company that merely has "Foods" in its name.
 *
 * Returns { coverage, tokenIndices } or null when the field is not a match.
 */
export function scoreFuzzyField(queryTokens, fieldProfile) {
  if (queryTokens.length === 0 || fieldProfile.tokens.length === 0) return null

  const highlightIndices = new Set()
  let totalSimilarity = 0

  for (const queryToken of queryTokens) {
    let bestSimilarity = -1
    let bestIndices = []

    fieldProfile.tokens.forEach((fieldToken, index) => {
      const similarity = tokenSimilarity(queryToken, fieldToken.canonical)

      if (similarity > bestSimilarity + EPSILON) {
        bestSimilarity = similarity
        bestIndices = [index]
      } else if (Math.abs(similarity - bestSimilarity) <= EPSILON) {
        bestIndices.push(index)
      }
    })

    const minimumSimilarity =
      queryToken.length <= SHORT_TOKEN_LENGTH
        ? SHORT_TOKEN_MIN_SIMILARITY
        : MIN_TOKEN_SIMILARITY

    if (bestSimilarity < minimumSimilarity) return null

    const coreIndices = bestIndices.filter(
      (index) => index < fieldProfile.coreLength,
    )
    if (coreIndices.length === 0) return null

    totalSimilarity += bestSimilarity

    // Prefer highlighting a core word when wrapper and core words tie.
    highlightIndices.add(coreIndices[0])
  }

  return {
    coverage: totalSimilarity / queryTokens.length,
    tokenIndices: [...highlightIndices].sort((a, b) => a - b),
  }
}

function compareAlphabetically(a, b) {
  return (
    a.localeCompare(b, 'en', { sensitivity: 'variant' }) ||
    (a < b ? -1 : a > b ? 1 : 0)
  )
}

/**
 * Shared tie-breakers for equally relevant search results:
 *   1. Active first, then Amalgamated, Under Liquidation, Strike Off
 *   2. Most recently incorporated first
 *   3. Current name A-Z
 *   4. Company number A-Z
 */
function compareTieBreakers(a, b) {
  const priorityA = STATUS_PRIORITY[a.company.status] ?? 99
  const priorityB = STATUS_PRIORITY[b.company.status] ?? 99
  if (priorityA !== priorityB) return priorityA - priorityB

  // ISO dates sort correctly as plain strings; descending puts newest first.
  if (a.company.incorporated !== b.company.incorporated) {
    return a.company.incorporated < b.company.incorporated ? 1 : -1
  }

  const nameOrder = compareAlphabetically(a.company.name, b.company.name)
  if (nameOrder !== 0) return nameOrder

  return compareAlphabetically(
    a.company.companyNumber,
    b.company.companyNumber,
  )
}

/**
 * Order search results by relevance first, then tie-breakers.
 */
export function compareSearchResults(a, b) {
  if (b.tier !== a.tier) return b.tier - a.tier
  if (b.score !== a.score) return b.score - a.score

  // For substring CIN searches, an earlier position in the CIN is slightly
  // more relevant than a later position (for example year vs. random digits).
  if (a.matchType.startsWith('cin-') && b.matchType.startsWith('cin-')) {
    const positionOrder = (a.matchIndex ?? 0) - (b.matchIndex ?? 0)
    if (positionOrder !== 0) return positionOrder
  }

  return compareTieBreakers(a, b)
}

/**
 * Directory order for an empty query: Active companies first, then all other
 * companies, with each group sorted alphabetically by current name.
 */
export function compareDirectoryResults(a, b) {
  const activeA = a.company.status === 'Active' ? 1 : 0
  const activeB = b.company.status === 'Active' ? 1 : 0
  if (activeA !== activeB) return activeB - activeA

  const nameOrder = compareAlphabetically(a.company.name, b.company.name)
  if (nameOrder !== 0) return nameOrder

  return compareAlphabetically(
    a.company.companyNumber,
    b.company.companyNumber,
  )
}
