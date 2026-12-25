import { describe, expect, it } from 'vitest'
import {
  buildNameProfile,
  buildSearchProfile,
  canonicalizeName,
  hasOnlyGenericTokens,
  isGenericNameToken,
  normalizeCompanyNumber,
  tokenizeName,
} from '../src/lib/normalize.js'

describe('tokenizeName', () => {
  it('keeps the original text and exact positions of every word', () => {
    const original = 'Tarangini Chemicals (India) Private Limited'
    const tokens = tokenizeName(original)

    expect(tokens.map((token) => token.text)).toEqual([
      'Tarangini',
      'Chemicals',
      'India',
      'Private',
      'Limited',
    ])

    for (const token of tokens) {
      expect(original.slice(token.start, token.end)).toBe(token.text)
    }

    // Parentheses and spaces are gaps between tokens, not token text.
    expect(tokens[2]).toMatchObject({ text: 'India', start: 21, end: 26 })
  })

  it('normalizes case and legal abbreviations without changing the token text', () => {
    const tokens = tokenizeName('  Everline   Foods Pvt. Ltd. ')

    expect(tokens.map((token) => token.text)).toEqual([
      'Everline',
      'Foods',
      'Pvt',
      'Ltd',
    ])
    expect(tokens.map((token) => token.canonical)).toEqual([
      'everline',
      'foods',
      'private',
      'limited',
    ])
  })

  it('returns an empty list for empty or non-string input', () => {
    expect(tokenizeName('')).toEqual([])
    expect(tokenizeName(null)).toEqual([])
    expect(tokenizeName(undefined)).toEqual([])
  })
})

describe('canonicalizeName', () => {
  it('is case-insensitive and ignores punctuation and extra spaces', () => {
    expect(canonicalizeName('  MANTHAN   logistics ')).toBe('manthan logistics')
    expect(canonicalizeName('Harbourly-Electricals, Pvt. Ltd.')).toBe(
      'harbourly electricals private limited',
    )
  })

  it('treats "Pvt Ltd" and "Private Limited" as the same words', () => {
    expect(canonicalizeName('Everline Foods Pvt Ltd')).toBe(
      'everline foods private limited',
    )
    expect(canonicalizeName('Everline Foods Private Limited')).toBe(
      'everline foods private limited',
    )
  })

  it('treats "(India)" and "India" the same way', () => {
    expect(
      canonicalizeName('Tarangini Chemicals (India) Private Limited'),
    ).toBe('tarangini chemicals india private limited')
    expect(canonicalizeName('Tarangini Chemicals India Private Limited')).toBe(
      'tarangini chemicals india private limited',
    )
  })

  it('turns "&" into the word "and"', () => {
    expect(canonicalizeName('Alpha & Beta Pvt Ltd')).toBe(
      'alpha and beta private limited',
    )
    expect(canonicalizeName('Alpha and Beta Private Limited')).toBe(
      'alpha and beta private limited',
    )
  })

  it('returns an empty string when there are no letters or numbers', () => {
    expect(canonicalizeName('  ---  ')).toBe('')
    expect(canonicalizeName(null)).toBe('')
  })
})

describe('buildNameProfile', () => {
  it('preserves the original display value while building a normalized profile', () => {
    const original = 'Tarangini Chemicals (India) Private Limited'
    const profile = buildNameProfile(original)

    expect(profile.original).toBe(original)
    expect(profile.canonical).toBe(
      'tarangini chemicals india private limited',
    )
    expect(profile.canonicalTokens).toEqual([
      'tarangini',
      'chemicals',
      'india',
      'private',
      'limited',
    ])
    expect(profile.coreTokens).toEqual(['tarangini', 'chemicals'])
    expect(profile.coreCanonical).toBe('tarangini chemicals')
    expect(profile.coreLength).toBe(2)
    expect(profile.tokens).toHaveLength(5)
  })

  it('removes "limited" or "private limited", then a trailing "india", from the core', () => {
    expect(buildNameProfile('Manthan Logistics Limited').coreCanonical).toBe(
      'manthan logistics',
    )
    expect(buildNameProfile('Manthan Logistics Pvt Ltd').coreCanonical).toBe(
      'manthan logistics',
    )
    expect(
      buildNameProfile('Manthan Logistics India Private Limited').coreCanonical,
    ).toBe('manthan logistics')
    expect(buildNameProfile('Everline Foods Pvt Ltd').coreCanonical).toBe(
      'everline foods',
    )
  })

  it('keeps "india" in the core when it is not part of the ending', () => {
    const profile = buildNameProfile('India Foods Private Limited')

    expect(profile.coreTokens).toEqual(['india', 'foods'])
    expect(profile.coreCanonical).toBe('india foods')
  })

  it('handles a one-word name and a legal-words-only name safely', () => {
    expect(buildNameProfile('Harbourly').coreTokens).toEqual(['harbourly'])
    expect(buildNameProfile('India').coreTokens).toEqual([])
    expect(buildNameProfile('India').coreCanonical).toBe('')
  })

  it('never changes the tokens it was given when making a second profile', () => {
    const original = 'Manthan Logistics India Private Limited'
    const first = buildNameProfile(original)
    const second = buildNameProfile(original)

    expect(first).toEqual(second)
    expect(first).not.toBe(second)
  })
})

describe('normalizeCompanyNumber', () => {
  it('uppercases and removes spaces, hyphens and punctuation', () => {
    expect(normalizeCompanyNumber('U16488-TG-1997-PTC-100685')).toBe(
      'U16488TG1997PTC100685',
    )
    expect(normalizeCompanyNumber(' u16488 tg 1997 / ptc / 100685 ')).toBe(
      'U16488TG1997PTC100685',
    )
  })

  it('returns an empty string for empty or non-string input', () => {
    expect(normalizeCompanyNumber('---')).toBe('')
    expect(normalizeCompanyNumber(null)).toBe('')
  })
})

describe('generic legal/geography words', () => {
  it('recognises only private, limited, and india as generic tokens', () => {
    expect(isGenericNameToken('private')).toBe(true)
    expect(isGenericNameToken('limited')).toBe(true)
    expect(isGenericNameToken('india')).toBe(true)
    expect(isGenericNameToken('foods')).toBe(false)
    expect(isGenericNameToken('manthan')).toBe(false)
  })

  it('flags queries that contain nothing but generic words', () => {
    expect(hasOnlyGenericTokens(['limited'])).toBe(true)
    expect(hasOnlyGenericTokens(['private', 'limited'])).toBe(true)
    expect(hasOnlyGenericTokens(['india'])).toBe(true)
    expect(hasOnlyGenericTokens(['private', 'limited', 'india'])).toBe(true)

    expect(hasOnlyGenericTokens(['foods'])).toBe(false)
    expect(hasOnlyGenericTokens(['india', 'foods'])).toBe(false)
    expect(hasOnlyGenericTokens([])).toBe(false)
  })
})

describe('buildSearchProfile', () => {
  it('normalizes current and previous names and keeps the company record intact', () => {
    const company = {
      companyNumber: 'U16488TG1997PTC100685',
      name: 'Manthan Logistics Private Limited',
      oldName: 'Harbourly Electricals Private Limited',
      state: 'Telangana',
      incorporated: '1997-10-23',
      status: 'Active',
      paidUpCapitalInr: 42900000,
    }

    const profile = buildSearchProfile(company)

    expect(profile.company).toBe(company)
    expect(profile.current.canonical).toBe(
      'manthan logistics private limited',
    )
    expect(profile.current.coreCanonical).toBe('manthan logistics')
    expect(profile.previous.canonical).toBe(
      'harbourly electricals private limited',
    )
    expect(profile.previous.coreCanonical).toBe('harbourly electricals')
    expect(profile.compactCompanyNumber).toBe('U16488TG1997PTC100685')
  })

  it('uses null for a company without a previous name', () => {
    const profile = buildSearchProfile({
      companyNumber: 'U63994GJ2001PTC120139',
      name: 'Tarangini Chemicals (India) Private Limited',
      oldName: null,
      state: 'Gujarat',
      incorporated: '2001-07-15',
      status: 'Active',
      paidUpCapitalInr: 31200000,
    })

    expect(profile.previous).toBeNull()
    expect(profile.current.canonical).toBe(
      'tarangini chemicals india private limited',
    )
  })
})
