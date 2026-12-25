/**
 * Highlight helpers turn search matches into [start, end) ranges measured
 * against the original display strings. The UI can then wrap those exact
 * slices without rebuilding or altering company names.
 */

/**
 * Convert token indexes (from a name profile) into sorted ranges in the
 * original string. Punctuation and spaces between tokens stay unhighlighted.
 */
export function rangesForTokenIndices(tokens, tokenIndices) {
  const uniqueIndices = [...new Set(tokenIndices)].sort((a, b) => a - b)

  return uniqueIndices
    .filter((index) => tokens[index])
    .map((index) => ({
      start: tokens[index].start,
      end: tokens[index].end,
    }))
}

/**
 * Map a span in the compact company number back to the original CIN text.
 *
 * Example: compact "100685" inside "U16488TG1997PTC100685" maps to
 * { start: 15, end: 21 }, so the UI can highlight just the final six digits.
 * If a CIN ever contained separators, the returned range covers the whole
 * matched span, including any separators inside it.
 */
export function rangeForCompactSpan(originalText, start, end) {
  if (
    typeof originalText !== 'string' ||
    !Number.isInteger(start) ||
    !Number.isInteger(end) ||
    start < 0 ||
    end <= start
  ) {
    return []
  }

  let compactIndex = 0
  let rangeStart = -1
  let rangeEnd = -1

  for (let index = 0; index < originalText.length; index += 1) {
    if (!/[A-Za-z0-9]/.test(originalText[index])) continue

    if (compactIndex === start) rangeStart = index

    if (compactIndex === end - 1) {
      rangeEnd = index + 1
      break
    }

    compactIndex += 1
  }

  return rangeStart >= 0 && rangeEnd > rangeStart
    ? [{ start: rangeStart, end: rangeEnd }]
    : []
}
