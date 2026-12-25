import { describe, expect, it } from 'vitest'
import {
  rangeForCompactSpan,
  rangesForTokenIndices,
} from '../src/lib/highlight.js'
import { tokenizeName } from '../src/lib/normalize.js'

describe('rangesForTokenIndices', () => {
  const original = 'Tarangini Chemicals (India) Private Limited'
  const tokens = tokenizeName(original)

  it('maps token positions back to the exact text in the original name', () => {
    const ranges = rangesForTokenIndices(tokens, [0, 1, 2, 3, 4])

    expect(ranges.map((range) => original.slice(range.start, range.end))).toEqual([
      'Tarangini',
      'Chemicals',
      'India',
      'Private',
      'Limited',
    ])
  })

  it('highlights only the India word, not the surrounding parentheses', () => {
    const [range] = rangesForTokenIndices(tokens, [2])

    expect(range).toEqual({ start: 21, end: 26 })
    expect(original.slice(range.start, range.end)).toBe('India')
  })

  it('sorts and de-duplicates token indexes and ignores unknown ones', () => {
    const ranges = rangesForTokenIndices(tokens, [4, 0, 4, 99, -1])

    expect(ranges).toEqual([
      { start: 0, end: 9 },
      { start: 36, end: 43 },
    ])
  })

  it('returns an empty list when there is nothing to highlight', () => {
    expect(rangesForTokenIndices([], [0])).toEqual([])
    expect(rangesForTokenIndices(tokens, [])).toEqual([])
  })
})

describe('rangeForCompactSpan', () => {
  it('finds the final six digits inside a real company number', () => {
    const cin = 'U16488TG1997PTC100685'

    expect(rangeForCompactSpan(cin, 15, 21)).toEqual([
      { start: 15, end: 21 },
    ])
    expect(cin.slice(15, 21)).toBe('100685')
  })

  it('finds a prefix and a full-length span', () => {
    const cin = 'U16488TG1997PTC100685'

    const [prefix] = rangeForCompactSpan(cin, 0, 6)
    expect(cin.slice(prefix.start, prefix.end)).toBe('U16488')
    expect(rangeForCompactSpan(cin, 0, 21)).toEqual([{ start: 0, end: 21 }])
  })

  it('handles separators in a formatted company number', () => {
    const formatted = 'U16488-TG-1997-PTC-100685'

    const [range] = rangeForCompactSpan(formatted, 15, 21)
    expect(formatted.slice(range.start, range.end)).toBe('100685')

    // A span that crosses a hyphen includes the hyphen in the highlight.
    const [crossing] = rangeForCompactSpan(formatted, 5, 8)
    expect(formatted.slice(crossing.start, crossing.end)).toBe('8-TG')
  })

  it('returns an empty list for invalid or out-of-range spans', () => {
    const cin = 'U16488TG1997PTC100685'

    expect(rangeForCompactSpan(cin, -1, 3)).toEqual([])
    expect(rangeForCompactSpan(cin, 3, 3)).toEqual([])
    expect(rangeForCompactSpan(cin, 4, 2)).toEqual([])
    expect(rangeForCompactSpan(cin, 1.5, 3)).toEqual([])
    expect(rangeForCompactSpan(cin, 0, 22)).toEqual([])
    expect(rangeForCompactSpan(null, 0, 3)).toEqual([])
  })
})
