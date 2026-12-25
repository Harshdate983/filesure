import { describe, expect, it } from 'vitest'
import {
  formatIncorporationDate,
  formatIndianRupees,
  formatNumber,
} from '../src/lib/format.js'

describe('formatIndianRupees', () => {
  it('uses Indian digit grouping for real capital values', () => {
    expect(formatIndianRupees(42900000)).toBe('₹4,29,00,000')
    expect(formatIndianRupees(200000)).toBe('₹2,00,000')
    expect(formatIndianRupees(1500000)).toBe('₹15,00,000')
    expect(formatIndianRupees(49900000)).toBe('₹4,99,00,000')
  })

  it('returns a dash for missing or invalid values', () => {
    expect(formatIndianRupees(null)).toBe('—')
    expect(formatIndianRupees(undefined)).toBe('—')
    expect(formatIndianRupees(Number.NaN)).toBe('—')
  })
})

describe('formatIncorporationDate', () => {
  it('formats real ISO dates without a timezone shift', () => {
    expect(formatIncorporationDate('1997-10-23')).toBe('23 Oct 1997')
    expect(formatIncorporationDate('1985-01-05')).toBe('05 Jan 1985')
    expect(formatIncorporationDate('2024-12-17')).toBe('17 Dec 2024')
  })

  it('returns a dash for missing, malformed, or impossible dates', () => {
    expect(formatIncorporationDate('')).toBe('—')
    expect(formatIncorporationDate('23-10-1997')).toBe('—')
    expect(formatIncorporationDate('1997-02-30')).toBe('—')
    expect(formatIncorporationDate(null)).toBe('—')
  })
})

describe('formatNumber', () => {
  it('uses Indian digit grouping', () => {
    expect(formatNumber(600)).toBe('600')
    expect(formatNumber(1234567)).toBe('12,34,567')
  })

  it('returns a dash for missing or invalid values', () => {
    expect(formatNumber(Number.NaN)).toBe('—')
    expect(formatNumber('600')).toBe('—')
  })
})
