/**
 * Render the original CSV text with the engine's highlight ranges wrapped in
 * <mark>. Ranges are measured against the display string, so punctuation and
 * original spacing are never rebuilt or lost.
 */
export default function HighlightedText({
  text,
  ranges = [],
  tone = 'light',
}) {
  if (typeof text !== 'string' || text.length === 0) return null

  const validRanges = (Array.isArray(ranges) ? ranges : [])
    .filter(
      (range) =>
        range &&
        Number.isInteger(range.start) &&
        Number.isInteger(range.end) &&
        range.start >= 0 &&
        range.end > range.start &&
        range.start < text.length,
    )
    .map((range) => ({
      start: range.start,
      end: Math.min(range.end, text.length),
    }))
    .sort((a, b) => a.start - b.start || a.end - b.end)

  if (validRanges.length === 0) return text

  const markClass =
    tone === 'dark'
      ? 'rounded-[0.2em] bg-sage-300/30 text-sage-100 box-decoration-clone'
      : 'rounded-[0.2em] bg-gold-400/45 text-navy-950 box-decoration-clone'

  const parts = []
  let cursor = 0

  for (const range of validRanges) {
    const start = Math.max(range.start, cursor)
    if (start >= range.end) continue

    if (start > cursor) parts.push(text.slice(cursor, start))

    parts.push(
      <mark key={`${range.start}-${range.end}`} className={markClass}>
        {text.slice(start, range.end)}
      </mark>,
    )
    cursor = range.end
  }

  if (cursor < text.length) parts.push(text.slice(cursor))

  return <>{parts}</>
}
