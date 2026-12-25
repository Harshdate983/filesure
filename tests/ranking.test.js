import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { parseCompanies } from '../src/lib/csv.js'
import { buildNameProfile } from '../src/lib/normalize.js'
import {
  STATUS_PRIORITY,
  compareDirectoryResults,
  compareSearchResults,
  damerauLevenshteinDistance,
  scoreFuzzyField,
  tokenSimilarity,
} from '../src/lib/ranking.js'

const csvPath = fileURLToPath(
  new URL('../public/companies.csv', import.meta.url),
)
const { companies } = parseCompanies(readFileSync(csvPath, 'utf8'))

function company(cin) {
  const found = companies.find((item) => item.companyNumber === cin)
  if (!found) throw new Error(`No company found for ${cin}`)
  return found
}

function resultFor(cin, overrides = {}) {
  return {
    company: company(cin),
    matchType: 'current-tokens',
    matchedField: 'name',
    tier: 700,
    score: 700,
    matchIndex: null,
    highlight: null,
    ...overrides,
  }
}

describe('damerauLevenshteinDistance', () => {
  it('is zero for identical words and the word length against an empty word', () => {
    expect(damerauLevenshteinDistance('', '')).toBe(0)
    expect(damerauLevenshteinDistance('manthan', 'manthan')).toBe(0)
    expect(damerauLevenshteinDistance('', 'abc')).toBe(3)
    expect(damerauLevenshteinDistance('abc', '')).toBe(3)
  })

  it('counts insertions, deletions, and substitutions', () => {
    expect(damerauLevenshteinDistance('chandka', 'chandika')).toBe(1)
    expect(damerauLevenshteinDistance('everlyne', 'everline')).toBe(1)
    expect(damerauLevenshteinDistance('qilon', 'quillon')).toBe(2)
    expect(damerauLevenshteinDistance('sahaydri', 'sahyadriya')).toBe(3)
  })

  it('counts an adjacent letter swap as one edit', () => {
    expect(damerauLevenshteinDistance('teh', 'the')).toBe(1)
  })
})

describe('tokenSimilarity', () => {
  it('returns 1 for identical words', () => {
    expect(tokenSimilarity('foods', 'foods')).toBe(1)
    expect(tokenSimilarity('', '')).toBe(1)
  })

  it('scores the real misspellings from the regression set', () => {
    expect(tokenSimilarity('chandka', 'chandika')).toBeCloseTo(7 / 8, 10)
    expect(tokenSimilarity('textles', 'textiles')).toBeCloseTo(7 / 8, 10)
    expect(tokenSimilarity('qilon', 'quillon')).toBeCloseTo(5 / 7, 10)
    expect(tokenSimilarity('sahaydri', 'sahyadriya')).toBeCloseTo(0.7, 10)
    expect(tokenSimilarity('everlyne', 'everline')).toBeCloseTo(7 / 8, 10)
  })
})

describe('scoreFuzzyField', () => {
  it('scores both words of "Chandka Textles" against the real Chandika Textiles name', () => {
    const field = buildNameProfile('Chandika Textiles Private Limited')
    const scored = scoreFuzzyField(['chandka', 'textles'], field)

    expect(scored).not.toBeNull()
    expect(scored.coverage).toBeCloseTo(0.875, 10)
    expect(scored.tokenIndices).toEqual([0, 1])
  })

  it('scores "Qilon Steels" and highlights both core words', () => {
    const field = buildNameProfile('Quillon Steels Private Limited')
    const scored = scoreFuzzyField(['qilon', 'steels'], field)

    expect(scored).not.toBeNull()
    expect(scored.coverage).toBeCloseTo((5 / 7 + 1) / 2, 10)
    expect(scored.tokenIndices).toEqual([0, 1])
  })

  it('can score a previous name without touching the current name', () => {
    const oldField = buildNameProfile('Everline Foods Pvt Ltd')
    const scored = scoreFuzzyField(['everlyne', 'foods'], oldField)

    expect(scored).not.toBeNull()
    expect(scored.coverage).toBeCloseTo((7 / 8 + 1) / 2, 10)
    expect(scored.tokenIndices).toEqual([0, 1])
    expect(oldField.tokens[1].text).toBe('Foods')
  })

  it('rejects a field when a common word matches but the distinctive word does not', () => {
    const otherBrandsFoods = buildNameProfile(
      'Harbourly Foods Private Limited',
    )
    const anotherBrand = buildNameProfile('Kaveriya Foods Private Limited')

    expect(scoreFuzzyField(['everlyne', 'foods'], otherBrandsFoods)).toBeNull()
    expect(scoreFuzzyField(['xyzzy', 'foods'], anotherBrand)).toBeNull()
    expect(scoreFuzzyField(['bluepeak', 'foodz'], anotherBrand)).toBeNull()
  })

  it('accepts a one-letter typo in a real word when the brand also matches', () => {
    const field = buildNameProfile('Bluepeak Foods Private Limited')
    const scored = scoreFuzzyField(['bluepeak', 'foodz'], field)

    expect(scored).not.toBeNull()
    expect(scored.coverage).toBeCloseTo(0.9, 10)
    expect(scored.tokenIndices).toEqual([0, 1])
  })

  it('rejects a field when a content word only matches "india" instead of a core word', () => {
    const indiaField = buildNameProfile('Bluepeak India Private Limited')
    const infraField = buildNameProfile('Bluepeak Infra Private Limited')

    // "indra" must not be satisfied by the wrapper word "india".
    expect(scoreFuzzyField(['bluepeak', 'indra'], indiaField)).toBeNull()

    const scored = scoreFuzzyField(['bluepeak', 'indra'], infraField)
    expect(scored).not.toBeNull()
    expect(scored.coverage).toBeCloseTo(0.9, 10)
    expect(scored.tokenIndices).toEqual([0, 1])
  })

  it('does not let a fuzzy match on "private" or "limited" count as meaningful', () => {
    const field = buildNameProfile('Chandika Textiles Private Limited')

    expect(scoreFuzzyField(['privat'], field)).toBeNull()
    expect(scoreFuzzyField(['limitd'], field)).toBeNull()
    expect(scoreFuzzyField(['limited'], field)).toBeNull()
  })

  it('returns null for empty inputs', () => {
    expect(scoreFuzzyField([], buildNameProfile('Manthan Logistics'))).toBeNull()
    expect(scoreFuzzyField(['manthan'], buildNameProfile(''))).toBeNull()
  })
})

describe('compareSearchResults', () => {
  it('puts a higher relevance tier above status and date tie-breakers', () => {
    const strikeOffExact = resultFor('U63241UP2023PTC100000', {
      matchType: 'current-core-exact',
      tier: 900,
      score: 900,
    })
    const activeTokens = resultFor('U16488TG1997PTC100685', {
      tier: 700,
      score: 700,
    })

    const sorted = [activeTokens, strikeOffExact].sort(compareSearchResults)

    expect(sorted.map((item) => item.company.companyNumber)).toEqual([
      'U63241UP2023PTC100000',
      'U16488TG1997PTC100685',
    ])
  })

  it('orders equally relevant results by status priority', () => {
    const results = [
      resultFor('U63241UP2023PTC100000'), // Strike Off
      resultFor('U35068KA2008PTC180282'), // Under Liquidation
      resultFor('U16488TG1997PTC100685'), // Active
      resultFor('U36240MH2012PTC125756'), // Amalgamated
    ]

    const sorted = results.sort(compareSearchResults)

    expect(sorted.map((item) => item.company.status)).toEqual([
      'Active',
      'Amalgamated',
      'Under Liquidation',
      'Strike Off',
    ])
    expect(STATUS_PRIORITY).toMatchObject({
      Active: 0,
      Amalgamated: 1,
      'Under Liquidation': 2,
      'Strike Off': 3,
    })
  })

  it('orders same-status results with the most recently incorporated first', () => {
    const older = resultFor('U16488TG1997PTC100685', {
      tier: 1000,
      score: 1000,
    })
    const middle = resultFor('U98736TG2000PTC157129', {
      tier: 1000,
      score: 1000,
    })
    const newer = resultFor('U10578RJ2006PTC147813', {
      tier: 1000,
      score: 1000,
    })

    const sorted = [older, newer, middle].sort(compareSearchResults)

    expect(sorted.map((item) => item.company.incorporated)).toEqual([
      '2006-11-19',
      '2000-12-05',
      '1997-10-23',
    ])
  })

  it('places earlier CIN substring hits first when everything else is equal', () => {
    const lateHit = resultFor('U16488TG1997PTC100685', {
      matchType: 'cin-partial',
      matchedField: 'companyNumber',
      tier: 1000,
      score: 1000,
      matchIndex: 10,
    })
    const earlyHit = { ...lateHit, matchIndex: 2 }

    const sorted = [lateHit, earlyHit].sort(compareSearchResults)

    expect(sorted[0].matchIndex).toBe(2)
  })
})

describe('compareDirectoryResults', () => {
  it('puts Active companies first and sorts each group alphabetically by name', () => {
    const activeA = resultFor('U67246MH2007PTC135483')
    const activeB = resultFor('U74676WB2022PTC113152')
    const inactiveA = resultFor('U84883GJ2013PLC125071') // Strike Off
    const inactiveB = resultFor('U62177TG1996PTC124660') // Amalgamated

    const sorted = [inactiveB, activeB, inactiveA, activeA].sort(
      compareDirectoryResults,
    )

    expect(sorted.map((item) => item.company.companyNumber)).toEqual([
      'U67246MH2007PTC135483',
      'U74676WB2022PTC113152',
      'U84883GJ2013PLC125071',
      'U62177TG1996PTC124660',
    ])
  })

  it('breaks a name tie with the company number so duplicate names stay stable', () => {
    const first = resultFor('U33639UP1993PTC111097')
    const second = resultFor('U17988DL1997PTC166993')

    expect(first.company.name).toBe(second.company.name)
    expect([first, second].sort(compareDirectoryResults)[0].company.companyNumber).toBe(
      'U17988DL1997PTC166993',
    )
  })
})
