import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { parseCompanies } from '../src/lib/csv.js'
import {
  MATCH_TIERS,
  MAX_QUERY_LENGTH,
  SEARCH_MESSAGES,
  createSearchEngine,
} from '../src/lib/search.js'

const csvPath = fileURLToPath(
  new URL('../public/companies.csv', import.meta.url),
)
const { companies } = parseCompanies(readFileSync(csvPath, 'utf8'))
const engine = createSearchEngine(companies)

const byCin = new Map(
  companies.map((company) => [company.companyNumber, company]),
)

// ---------------------------------------------------------------------------
// Expected records taken from an independent inspection of companies.csv.
// ---------------------------------------------------------------------------

const MANTHAN_LOGISTICS_PRIVATE_LIMITED_EXACT = [
  'U10578RJ2006PTC147813',
  'U98736TG2000PTC157129',
  'U16488TG1997PTC100685',
  'U41667KA1994PTC104110',
  'U36240MH2012PTC125756',
]
const MANTHAN_LOGISTICS_CORE_EXTRA = [
  'U10105KL2018PLC137675',
  'U42931RJ2008PTC175761',
]
const MANTHAN_LOGISTICS_ALL = [
  ...MANTHAN_LOGISTICS_PRIVATE_LIMITED_EXACT,
  ...MANTHAN_LOGISTICS_CORE_EXTRA,
]

const TARANGINI_CHEMICALS_ALL = [
  'U73577KL2009PTC120961',
  'U63994GJ2001PTC120139',
  'U78103KL2005PLC104247',
  'U77309DL1993PLC147676',
  'U35068KA2008PTC180282',
]

const CHANDIKA_TEXTILES_CINS = [
  'U48131KA2018PTC181652',
  'U64234WB1998PTC181515',
  'U63241UP2023PTC100000',
  'U39395MH1999PTC101781',
  'U70567UP2022PTC176720',
]

const QUILLON_STEELS_CINS = [
  'U18067UP2010PTC145758',
  'U45197TN1989PTC161513',
  'U10262TG1989PTC179323',
  'U59870MH2010PTC173295',
  'U59293TG2008PTC131510',
  'U96628UP2019PTC137401',
]

const BLUEPEAK_INFRA_CINS = [
  'U20298TN2003PTC150690',
  'U26441RJ1988PLC100137',
  'U86225WB2009PTC173706',
]

const SAHAYADRIYA_CURRENT_CINS = [
  'U17981RJ2009PTC100822',
  'U20696TG2013PTC100959',
  'U77214RJ2016PTC104795',
  'U16099UP1985PTC105343',
  'U91852TN2008PTC110549',
  'U29020RJ1998PTC111234',
  'U80135RJ2020PTC126989',
  'U49277UP1986PTC128222',
  'U60537GJ1991PTC129866',
  'U42179MH2013PTC131236',
  'U58638TG1987PTC139867',
  'U61927WB1987PTC143703',
  'U77904TG2017PTC148772',
  'U34473GJ1999PLC149457',
  'U48161TG1999PTC154389',
  'U68176GJ1988PTC156033',
  'U33914MH2021PTC173158',
  'U67253KL2000PLC174802',
  'U15537DL2021PTC175350',
  'U55246UP2014PLC177816',
  'U72407GJ2001PTC178775',
  'U81469RJ2021PTC179734',
]
const SAHAYADRIYA_PREVIOUS_CINS = [
  'U15686MH2006PTC150827',
  'U32547RJ2023PTC168911',
]
const SAHAYADRIYA_ALL_CINS = [
  ...SAHAYADRIYA_CURRENT_CINS,
  ...SAHAYADRIYA_PREVIOUS_CINS,
]

const HARBOURLY_CURRENT_CINS = [
  'U53217MH1991PTC102603',
  'U34882MH2008PTC103151',
  'U38445UP2012PTC108220',
  'U71593WB2006PTC111919',
  'U35672MH2006PTC114659',
  'U23118KA1990PLC114796',
  'U38150KA2014PTC118495',
  'U71546RJ2001PTC119180',
  'U92234UP1995PLC119454',
  'U53661WB1995PLC121783',
  'U48034WB2011PTC125893',
  'U30342KA2021PTC132606',
  'U87942KA2007PLC135072',
  'U13933MH1991PLC136168',
  'U17836GJ2005PTC139045',
  'U78609RJ2019PTC145210',
  'U18082TG1996PTC147265',
  'U42962DL1987PTC148087',
  'U58912MH2009PLC150279',
  'U51316GJ2005PLC151786',
  'U90331WB2002PLC153978',
  'U92036DL1992PTC159047',
  'U26229MH2020PTC161787',
  'U72119DL2022PTC162883',
  'U39765UP1992PTC173021',
  'U62416MH2003PTC176446',
  'U56425UP2021PTC180145',
]
const HARBOURLY_PREVIOUS_CINS = [
  'U16488TG1997PTC100685',
  'U21877DL1996PLC154115',
  'U98736TG2000PTC157129',
  'U45197TN1989PTC161513',
  'U47388UP2007PTC163294',
  'U80635KL2019PTC169733',
  'U24342WB1990PLC180556',
]
const HARBOURLY_ALL_CINS = [
  ...HARBOURLY_CURRENT_CINS,
  ...HARBOURLY_PREVIOUS_CINS,
]

const PTC100_CINS = [
  'U16488TG1997PTC100685',
  'U77625KA1992PTC100548',
  'U91543WB1991PTC100411',
  'U17981RJ2009PTC100822',
  'U63241UP2023PTC100000',
  'U20696TG2013PTC100959',
  'U63583TN2003PTC100274',
]
const TG1997_CINS = [
  'U16488TG1997PTC100685',
  'U84345TG1997PLC146306',
  'U57887TG1997PTC111782',
  'U21607TG1997PTC132743',
]

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function cinsOf(response) {
  return response.results.map((result) => result.company.companyNumber)
}

function sorted(items) {
  return [...items].sort()
}

function matchTypesOf(response) {
  return response.results.map((result) => result.matchType)
}

function countMatchTypes(response) {
  return response.results.reduce((counts, result) => {
    counts[result.matchType] = (counts[result.matchType] ?? 0) + 1
    return counts
  }, {})
}

function highlightSlices(result) {
  const text = result.company[result.highlight.field]
  return result.highlight.ranges.map((range) => text.slice(range.start, range.end))
}

function statusOrder(status) {
  return ['Active', 'Amalgamated', 'Under Liquidation', 'Strike Off'].indexOf(
    status,
  )
}

function expectDatasetCompanies(response) {
  for (const result of response.results) {
    expect(result.company).toBe(byCin.get(result.company.companyNumber))
  }
}

function expectCompanyNumber(response, cin) {
  expect(response.total).toBe(1)
  expect(response.results[0].company.companyNumber).toBe(cin)
}

// ---------------------------------------------------------------------------
// Engine setup and response contract
// ---------------------------------------------------------------------------

describe('createSearchEngine', () => {
  it('throws a clear error when not given an array of companies', () => {
    expect(() => createSearchEngine(null)).toThrow(TypeError)
    expect(() => createSearchEngine({ companies })).toThrow(
      'createSearchEngine expects an array of companies.',
    )
  })

  it('can be built once and reused without mutating company records', () => {
    const sample = companies
      .slice(0, 25)
      .map((company) => Object.freeze({ ...company }))
    const snapshot = JSON.stringify(sample)
    const freshEngine = createSearchEngine(sample)

    const first = freshEngine.search('manthan')
    const second = freshEngine.search('manthan')
    const filtered = freshEngine.search('', {
      state: 'Telangana',
      status: 'Active',
    })
    const directory = freshEngine.search('')

    expect(cinsOf(first)).toEqual(cinsOf(second))
    expect(filtered.results.every((r) => r.company.state === 'Telangana')).toBe(
      true,
    )
    expect(directory.total).toBe(25)
    expect(JSON.stringify(sample)).toBe(snapshot)
  })

  it('returns the documented response and result shape for every mode', () => {
    const sampleQueries = [
      '',
      'Manthan Logistics Pvt Ltd',
      'Sahaydri',
      '100685',
      'PTC100',
      'ltd',
      'a'.repeat(MAX_QUERY_LENGTH + 1),
    ]

    for (const query of sampleQueries) {
      const response = engine.search(query)

      expect(Object.keys(response).sort()).toEqual([
        'mode',
        'normalizedQuery',
        'notice',
        'query',
        'results',
        'total',
      ])
      expect(response.total).toBe(response.results.length)
      expect(response.query).toBe(query.trim())
      expect(['directory', 'name', 'cin', 'guidance', 'invalid']).toContain(
        response.mode,
      )

      for (const result of response.results) {
        expect(Object.keys(result).sort()).toEqual([
          'company',
          'highlight',
          'matchIndex',
          'matchType',
          'matchedField',
          'score',
          'tier',
        ])
        expect(Number.isFinite(result.score)).toBe(true)
        expect(Number.isFinite(result.tier)).toBe(true)
        expect(result.company).toBe(byCin.get(result.company.companyNumber))

        if (response.mode === 'directory') {
          expect(result.matchType).toBe('directory')
          expect(result.matchedField).toBeNull()
          expect(result.highlight).toBeNull()
          expect(result.tier).toBe(MATCH_TIERS.DIRECTORY)
          continue
        }

        expect(result.highlight).not.toBeNull()
        expect(result.highlight.field).toBe(result.matchedField)
        expect(['name', 'oldName', 'companyNumber']).toContain(
          result.highlight.field,
        )

        const text = result.company[result.highlight.field]
        expect(typeof text).toBe('string')

        let previousEnd = 0
        for (const range of result.highlight.ranges) {
          expect(Number.isInteger(range.start)).toBe(true)
          expect(Number.isInteger(range.end)).toBe(true)
          expect(range.start).toBeGreaterThanOrEqual(previousEnd)
          expect(range.end).toBeGreaterThan(range.start)
          expect(range.end).toBeLessThanOrEqual(text.length)
          previousEnd = range.end
        }
        expect(result.highlight.ranges.length).toBeGreaterThan(0)
      }
    }
  })
})

// ---------------------------------------------------------------------------
// Mandatory name regressions
// ---------------------------------------------------------------------------

describe('name search — mandatory regressions', () => {
  it('"Manthan Logistics Private Limited" returns 5 exact records, then 2 core matches', () => {
    const response = engine.search('Manthan Logistics Private Limited')

    expect(response.mode).toBe('name')
    expect(response.notice).toBeNull()
    expect(response.total).toBe(7)
    expect(cinsOf(response)).toEqual(MANTHAN_LOGISTICS_ALL)
    expect(matchTypesOf(response)).toEqual([
      'current-exact',
      'current-exact',
      'current-exact',
      'current-exact',
      'current-exact',
      'current-core-exact',
      'current-core-exact',
    ])
    expectDatasetCompanies(response)

    // All five identically named records are kept, none merged.
    const exactCins = cinsOf(response).slice(0, 5)
    expect(new Set(exactCins).size).toBe(5)
    expect(
      response.results
        .slice(0, 5)
        .every((result) => result.company.name === 'Manthan Logistics Private Limited'),
    ).toBe(true)
  })

  it('"Manthan Logistics Pvt Ltd" normalizes to the same 7 results in the same order', () => {
    const full = engine.search('Manthan Logistics Private Limited')
    const abbreviated = engine.search('Manthan Logistics Pvt Ltd')

    expect(abbreviated.mode).toBe('name')
    expect(abbreviated.normalizedQuery).toBe(
      'manthan logistics private limited',
    )
    expect(abbreviated.total).toBe(7)
    expect(cinsOf(abbreviated)).toEqual(cinsOf(full))
    expect(matchTypesOf(abbreviated)).toEqual(matchTypesOf(full))

    const first = abbreviated.results[0]
    expect(highlightSlices(first)).toEqual([
      'Manthan',
      'Logistics',
      'Private',
      'Limited',
    ])
  })

  it('"Manthan Logistics Limited" puts the exact Limited record first, then the 6 core matches', () => {
    const response = engine.search('Manthan Logistics Limited')

    expect(response.total).toBe(7)
    expect(cinsOf(response)).toEqual([
      'U10105KL2018PLC137675',
      'U10578RJ2006PTC147813',
      'U98736TG2000PTC157129',
      'U16488TG1997PTC100685',
      'U41667KA1994PTC104110',
      'U36240MH2012PTC125756',
      'U42931RJ2008PTC175761',
    ])
    expect(matchTypesOf(response)).toEqual([
      'current-exact',
      'current-core-exact',
      'current-core-exact',
      'current-core-exact',
      'current-core-exact',
      'current-core-exact',
      'current-core-exact',
    ])

    // Relevance beats status: the exact match is Amalgamated, while the next
    // four results are Active, and they still rank below it.
    expect(response.results[0].company.status).toBe('Amalgamated')
    expect(response.results[1].company.status).toBe('Active')
    expect(response.results[0].tier).toBeGreaterThan(response.results[1].tier)
  })

  it.each(['Everline Foods Pvt Ltd', 'Everline Foods Private Limited'])(
    '"%s" finds the company through its previous name only',
    (query) => {
      const response = engine.search(query)

      expect(response.mode).toBe('name')
      expect(response.normalizedQuery).toBe(
        'everline foods private limited',
      )
      expectCompanyNumber(response, 'U91543WB1991PTC100411')

      const [result] = response.results
      expect(result.company.name).toBe('Quillon Agro India Private Limited')
      expect(result.company.oldName).toBe('Everline Foods Pvt Ltd')
      expect(result.matchType).toBe('previous-exact')
      expect(result.matchedField).toBe('oldName')
      expect(result.tier).toBe(MATCH_TIERS.PREVIOUS_EXACT)
      expect(result.highlight.field).toBe('oldName')
      expect(highlightSlices(result)).toEqual([
        'Everline',
        'Foods',
        'Pvt',
        'Ltd',
      ])
    },
  )

  it('"Everline Foods" finds the same record through its previous core name', () => {
    const response = engine.search('Everline Foods')

    expectCompanyNumber(response, 'U91543WB1991PTC100411')
    expect(response.results[0].matchType).toBe('previous-core-exact')
    expect(response.results[0].tier).toBe(MATCH_TIERS.PREVIOUS_CORE_EXACT)
    expect(highlightSlices(response.results[0])).toEqual([
      'Everline',
      'Foods',
    ])
  })

  it('"Udayan Healthcare Limited" ranks current exact, previous exact, then current core matches', () => {
    const response = engine.search('Udayan Healthcare Limited')

    expect(response.total).toBe(5)
    expect(cinsOf(response)).toEqual([
      'U42279DL2015PLC104384',
      'U36867UP2001PLC136990',
      'U86586MH2014PLC102740',
      'U77644KL2022PTC152334',
      'U31713TG2013PTC153841',
    ])
    expect(matchTypesOf(response)).toEqual([
      'current-exact',
      'current-exact',
      'previous-exact',
      'current-core-exact',
      'current-core-exact',
    ])
    expect(response.normalizedQuery).toBe('udayan healthcare limited')

    const previousMatch = response.results[2]
    expect(previousMatch.company.name).toBe('Vasundhra Packaging Limited')
    expect(previousMatch.company.oldName).toBe('Udayan Healthcare Limited')
    expect(previousMatch.matchedField).toBe('oldName')
    expect(previousMatch.highlight.field).toBe('oldName')

    // The previous exact match is Under Liquidation, yet it still ranks above
    // the two Active current-core matches because relevance comes first.
    expect(previousMatch.company.status).toBe('Under Liquidation')
    expect(response.results[3].company.status).toBe('Active')
  })

  it('"Udayan Healthcare Pvt Ltd" matches the Private Limited records first', () => {
    const response = engine.search('Udayan Healthcare Pvt Ltd')

    expect(response.total).toBe(5)
    expect(cinsOf(response)).toEqual([
      'U77644KL2022PTC152334',
      'U31713TG2013PTC153841',
      'U42279DL2015PLC104384',
      'U36867UP2001PLC136990',
      'U86586MH2014PLC102740',
    ])
    expect(matchTypesOf(response)).toEqual([
      'current-exact',
      'current-exact',
      'current-core-exact',
      'current-core-exact',
      'previous-core-exact',
    ])
  })

  it('"Tarangini Chemicals India Private Limited" treats "(India)" and "India" as equal', () => {
    const withoutParentheses = engine.search(
      'Tarangini Chemicals India Private Limited',
    )
    const withParentheses = engine.search(
      'Tarangini Chemicals (India) Private Limited',
    )

    for (const response of [withoutParentheses, withParentheses]) {
      expect(response.normalizedQuery).toBe(
        'tarangini chemicals india private limited',
      )
      expect(response.total).toBe(5)
      expect(cinsOf(response)).toEqual(TARANGINI_CHEMICALS_ALL)
      expect(matchTypesOf(response)).toEqual([
        'current-exact',
        'current-exact',
        'current-core-exact',
        'current-core-exact',
        'current-core-exact',
      ])
    }

    expect(cinsOf(withParentheses)).toEqual(cinsOf(withoutParentheses))

    // Highlight ranges point at the real display text, which includes "(India)".
    const first = withParentheses.results[0]
    expect(first.company.name).toBe(
      'Tarangini Chemicals (India) Private Limited',
    )
    expect(highlightSlices(first)).toEqual([
      'Tarangini',
      'Chemicals',
      'India',
      'Private',
      'Limited',
    ])
  })

  it('"Tarangini Chemicals Limited" puts the two Limited records first, then the core group', () => {
    const response = engine.search('Tarangini Chemicals Limited')

    expect(response.total).toBe(5)
    expect(cinsOf(response)).toEqual([
      'U78103KL2005PLC104247',
      'U77309DL1993PLC147676',
      'U73577KL2009PTC120961',
      'U63994GJ2001PTC120139',
      'U35068KA2008PTC180282',
    ])
    expect(countMatchTypes(response)).toEqual({
      'current-exact': 2,
      'current-core-exact': 3,
    })
  })

  it('"Tarangini Chemicals" returns all 5 core matches with Active ones first', () => {
    const response = engine.search('Tarangini Chemicals')

    expect(response.total).toBe(5)
    expect(cinsOf(response)).toEqual([
      'U73577KL2009PTC120961',
      'U78103KL2005PLC104247',
      'U63994GJ2001PTC120139',
      'U77309DL1993PLC147676',
      'U35068KA2008PTC180282',
    ])
    expect(matchTypesOf(response)).toEqual(
      Array(5).fill('current-core-exact'),
    )
    expect(response.results.map((result) => result.company.status)).toEqual([
      'Active',
      'Active',
      'Active',
      'Active',
      'Under Liquidation',
    ])
  })
})

describe('fuzzy name search — mandatory regressions', () => {
  it('"Chandka Textles" returns exactly the 5 Chandika Textiles records', () => {
    const response = engine.search('Chandka Textles')

    expect(response.mode).toBe('name')
    expect(response.total).toBe(5)
    expect(sorted(cinsOf(response))).toEqual(sorted(CHANDIKA_TEXTILES_CINS))
    expect(countMatchTypes(response)).toEqual({ 'current-fuzzy': 5 })
    expectDatasetCompanies(response)

    for (const result of response.results) {
      expect(result.tier).toBeGreaterThan(0)
      expect(result.tier).toBeLessThan(MATCH_TIERS.PREVIOUS_TOKENS)
      expect(result.matchedField).toBe('name')
      expect(highlightSlices(result)).toEqual(['Chandika', 'Textiles'])
    }
  })

  it('"Qilon Steels" returns exactly the 6 Quillon Steels records', () => {
    const response = engine.search('Qilon Steels')

    expect(response.total).toBe(6)
    expect(sorted(cinsOf(response))).toEqual(sorted(QUILLON_STEELS_CINS))
    expect(countMatchTypes(response)).toEqual({ 'current-fuzzy': 6 })

    for (const result of response.results) {
      expect(result.tier).toBeLessThan(MATCH_TIERS.PREVIOUS_TOKENS)
      expect(highlightSlices(result)).toEqual(['Quillon', 'Steels'])
    }
  })

  it('"Bluepeak Indra" keeps only the 3 genuine Bluepeak Infra records', () => {
    const response = engine.search('Bluepeak Indra')

    expect(response.mode).toBe('name')
    expect(response.total).toBe(3)
    expect(sorted(cinsOf(response))).toEqual(sorted(BLUEPEAK_INFRA_CINS))
    expect(countMatchTypes(response)).toEqual({ 'current-fuzzy': 3 })

    for (const result of response.results) {
      expect(result.matchedField).toBe('name')
      expect(result.tier).toBeLessThan(MATCH_TIERS.PREVIOUS_TOKENS)
      expect(result.company.name).toContain('Bluepeak Infra')
      expect(highlightSlices(result)).toEqual(['Bluepeak', 'Infra'])
    }

    // None of the Bluepeak ... India records may sneak in through "indra".
    expect(
      response.results.some((result) =>
        result.company.name.includes('Bluepeak Trading India'),
      ),
    ).toBe(false)
  })

  it('"Sahaydri" and "Sahayadri" return the same 24 Sahyadriya records', () => {
    for (const query of ['Sahaydri', 'Sahayadri']) {
      const response = engine.search(query)

      expect(response.total).toBe(24)
      expect(sorted(cinsOf(response))).toEqual(
        sorted(SAHAYADRIYA_ALL_CINS),
      )
      expect(countMatchTypes(response)).toEqual({
        'current-fuzzy': 22,
        'previous-fuzzy': 2,
      })

      const previousOnly = response.results.filter(
        (result) => result.matchType === 'previous-fuzzy',
      )
      expect(sorted(previousOnly.map((result) => result.company.companyNumber))).toEqual(
        sorted(SAHAYADRIYA_PREVIOUS_CINS),
      )

      for (const result of previousOnly) {
        expect(result.matchedField).toBe('oldName')
        expect(result.highlight.field).toBe('oldName')
        expect(result.company.oldName).toContain('Sahyadriya')
      }

      for (const result of response.results) {
        expect(result.tier).toBeLessThan(MATCH_TIERS.PREVIOUS_TOKENS)
        expect(highlightSlices(result)).toEqual(['Sahyadriya'])
      }
    }
  })

  it('"Sahyadriya" (the spelling in the CSV) is a direct prefix search for the same 24 records', () => {
    const search = engine.search('Sahyadriya')
    const fuzzy = engine.search('Sahaydri')

    expect(search.total).toBe(24)
    expect(sorted(cinsOf(search))).toEqual(sorted(SAHAYADRIYA_ALL_CINS))
    expect(sorted(cinsOf(search))).toEqual(sorted(cinsOf(fuzzy)))
    expect(countMatchTypes(search)).toEqual({
      'current-prefix': 22,
      'previous-prefix': 2,
    })
  })

  it('"Everlyne Foods" finds the previous-name record without returning other Foods companies', () => {
    const response = engine.search('Everlyne Foods')

    expectCompanyNumber(response, 'U91543WB1991PTC100411')
    expect(response.results[0].matchType).toBe('previous-fuzzy')
    expect(response.results[0].matchedField).toBe('oldName')
    expect(response.results[0].tier).toBeLessThan(
      MATCH_TIERS.PREVIOUS_TOKENS,
    )
    expect(response.results[0].highlight.field).toBe('oldName')
    expect(highlightSlices(response.results[0])).toEqual([
      'Everline',
      'Foods',
    ])
  })

  it.each([
    'Everlyne Foods',
    'Everlyne Foods Pvt Ltd',
    'Everlyne Foods Private Limited',
    'Everlyne Foods Pvt Ltdd',
    'Everlyne Foods Ltdd',
    'Everlyne Foods Privat Limited',
    'Everlyne Foods P Ltd',
  ])('"%s" resolves to the same previous record', (query) => {
    const response = engine.search(query)

    expectCompanyNumber(response, 'U91543WB1991PTC100411')
    expect(response.results[0].matchType).toBe('previous-fuzzy')
    expect(highlightSlices(response.results[0])).toEqual([
      'Everline',
      'Foods',
    ])
  })

  it('"Harbourly" returns 34 records: 27 current names before 7 previous names', () => {
    const response = engine.search('Harbourly')

    expect(response.mode).toBe('name')
    expect(response.total).toBe(34)
    expect(sorted(cinsOf(response))).toEqual(sorted(HARBOURLY_ALL_CINS))
    expect(countMatchTypes(response)).toEqual({
      'current-prefix': 27,
      'previous-prefix': 7,
    })

    const types = matchTypesOf(response)
    const lastCurrent = types.lastIndexOf('current-prefix')
    const firstPrevious = types.indexOf('previous-prefix')
    expect(lastCurrent).toBe(26)
    expect(firstPrevious).toBe(27)

    for (const result of response.results) {
      if (result.matchType === 'current-prefix') {
        expect(result.matchedField).toBe('name')
        expect(result.tier).toBe(MATCH_TIERS.CURRENT_PREFIX)
        expect(result.company.name.startsWith('Harbourly')).toBe(true)
        expect(highlightSlices(result)).toEqual(['Harbourly'])
      } else {
        expect(result.matchedField).toBe('oldName')
        expect(result.tier).toBe(MATCH_TIERS.PREVIOUS_PREFIX)
        expect(result.company.oldName.startsWith('Harbourly')).toBe(true)
        expect(result.highlight.field).toBe('oldName')
        expect(highlightSlices(result)).toEqual(['Harbourly'])
      }
    }
  })
})

// ---------------------------------------------------------------------------
// CIN search regressions
// ---------------------------------------------------------------------------

describe('CIN search — mandatory regressions', () => {
  it('"100685" is a partial match on the last six digits of U16488TG1997PTC100685', () => {
    const response = engine.search('100685')

    expect(response.mode).toBe('cin')
    expect(response.normalizedQuery).toBe('100685')
    expectCompanyNumber(response, 'U16488TG1997PTC100685')

    const [result] = response.results
    expect(result.matchType).toBe('cin-partial')
    expect(result.matchedField).toBe('companyNumber')
    expect(result.tier).toBe(MATCH_TIERS.CIN_PARTIAL)
    expect(result.matchIndex).toBe(15)
    expect(result.highlight).toEqual({
      field: 'companyNumber',
      ranges: [{ start: 15, end: 21 }],
    })
    expect(highlightSlices(result)).toEqual(['100685'])
  })

  it('"U16488-TG-1997-PTC-100685" is an exact CIN match ignoring hyphens and case', () => {
    const response = engine.search('U16488-TG-1997-PTC-100685')

    expect(response.mode).toBe('cin')
    expect(response.normalizedQuery).toBe('U16488TG1997PTC100685')
    expectCompanyNumber(response, 'U16488TG1997PTC100685')

    const [result] = response.results
    expect(result.matchType).toBe('cin-exact')
    expect(result.tier).toBe(MATCH_TIERS.CIN_EXACT)
    expect(result.matchIndex).toBe(0)
    expect(result.highlight).toEqual({
      field: 'companyNumber',
      ranges: [{ start: 0, end: 21 }],
    })
    expect(highlightSlices(result)).toEqual(['U16488TG1997PTC100685'])

    for (const variant of [
      'u16488-tg-1997-ptc-100685',
      '  U16488 TG 1997 PTC 100685  ',
      'U.16488/TG/1997/PTC/100685',
    ]) {
      const variantResponse = engine.search(variant)
      expect(variantResponse.normalizedQuery).toBe('U16488TG1997PTC100685')
      expectCompanyNumber(variantResponse, 'U16488TG1997PTC100685')
      expect(variantResponse.results[0].matchType).toBe('cin-exact')
    }
  })

  it('"U16488" is a prefix match', () => {
    const response = engine.search('U16488')

    expect(response.mode).toBe('cin')
    expectCompanyNumber(response, 'U16488TG1997PTC100685')
    expect(response.results[0].matchType).toBe('cin-prefix')
    expect(response.results[0].tier).toBe(MATCH_TIERS.CIN_PREFIX)
    expect(response.results[0].highlight).toEqual({
      field: 'companyNumber',
      ranges: [{ start: 0, end: 6 }],
    })
  })

  it('"PTC100" returns exactly the 7 matching records and highlights "PTC100"', () => {
    const response = engine.search('PTC100')

    expect(response.mode).toBe('cin')
    expect(response.normalizedQuery).toBe('PTC100')
    expect(response.total).toBe(7)
    expect(sorted(cinsOf(response))).toEqual(sorted(PTC100_CINS))
    expect(countMatchTypes(response)).toEqual({ 'cin-partial': 7 })

    for (const result of response.results) {
      expect(result.matchedField).toBe('companyNumber')
      expect(result.highlight.field).toBe('companyNumber')
      expect(highlightSlices(result)).toEqual(['PTC100'])
      expect(result.company.companyNumber).toContain('PTC100')
    }
  })

  it('"TG1997" returns exactly the 4 matching records and highlights "TG1997"', () => {
    const response = engine.search('TG1997')

    expect(response.mode).toBe('cin')
    expect(response.normalizedQuery).toBe('TG1997')
    expect(response.total).toBe(4)
    expect(sorted(cinsOf(response))).toEqual(sorted(TG1997_CINS))
    expect(countMatchTypes(response)).toEqual({ 'cin-partial': 4 })

    for (const result of response.results) {
      expect(highlightSlices(result)).toEqual(['TG1997'])
      expect(result.company.companyNumber).toContain('TG1997')
    }
  })

  it('returns all 23 records when "1997" appears inside the company number', () => {
    const response = engine.search('1997')

    expect(response.mode).toBe('cin')
    expect(response.total).toBe(23)
    expect(
      response.results.every(
        (result) =>
          result.matchType === 'cin-partial' &&
          result.company.companyNumber.includes('1997') &&
          result.highlight.field === 'companyNumber',
      ),
    ).toBe(true)
  })

  it('does not fuzzy-match digits or mix name results into a CIN query', () => {
    for (const query of [
      '10068S',
      'U16488-TG-1997-PTC-1OO685',
      '1006855',
      'Manthan 100685',
    ]) {
      const response = engine.search(query)
      expect(response.mode).toBe('cin')
      expect(response.total).toBe(0)
      expect(response.results).toEqual([])
    }
  })

  it('asks for at least two characters when a query is a single digit', () => {
    for (const query of ['7', '0']) {
      const response = engine.search(query)

      expect(response.mode).toBe('guidance')
      expect(response.total).toBe(0)
      expect(response.notice).toEqual({
        code: 'cin-too-short',
        message: SEARCH_MESSAGES.cinTooShort,
      })
    }
  })

  it('matches a two-digit substring as text only', () => {
    const response = engine.search('12')

    expect(response.mode).toBe('cin')
    expect(response.total).toBeGreaterThan(0)
    expect(
      response.results.every(
        (result) =>
          result.matchType === 'cin-partial' &&
          result.company.companyNumber.includes('12') &&
          result.matchedField === 'companyNumber',
      ),
    ).toBe(true)
  })
})

// ---------------------------------------------------------------------------
// Empty, punctuation, legal-only, long, and no-result inputs
// ---------------------------------------------------------------------------

describe('empty, guidance, invalid, and no-result searches', () => {
  it.each(['', '   ', '\t\n'])(
    'treats %j as an empty directory search returning all 600 records',
    (query) => {
      const response = engine.search(query)

      expect(response.mode).toBe('directory')
      expect(response.normalizedQuery).toBe('')
      expect(response.notice).toBeNull()
      expect(response.total).toBe(600)
      expect(response.results).toHaveLength(600)
      expect(new Set(cinsOf(response)).size).toBe(600)
    },
  )

  it('lists all 339 Active records first, alphabetically, then the other 261 alphabetically', () => {
    const response = engine.search('')
    const results = response.results
    const active = results.slice(0, 339)
    const remaining = results.slice(339)

    expect(active).toHaveLength(339)
    expect(remaining).toHaveLength(261)
    expect(active.every((r) => r.company.status === 'Active')).toBe(true)
    expect(remaining.every((r) => r.company.status !== 'Active')).toBe(true)
    expect(results[0].company.companyNumber).toBe('U67246MH2007PTC135483')
    expect(results[338].company.companyNumber).toBe('U67848KL2024PTC159732')
    expect(results[339].company.companyNumber).toBe('U84883GJ2013PLC125071')

    const compareNames = (a, b) =>
      a.localeCompare(b, 'en', { sensitivity: 'variant' }) ||
      (a < b ? -1 : a > b ? 1 : 0)
    const activeNames = active.map((r) => r.company.name)
    const remainingNames = remaining.map((r) => r.company.name)
    expect(activeNames).toEqual([...activeNames].sort(compareNames))
    expect(remainingNames).toEqual([...remainingNames].sort(compareNames))

    // Identical names are ordered by company number for a stable list.
    const firstSteels = results.findIndex(
      (r) => r.company.companyNumber === 'U17988DL1997PTC166993',
    )
    const secondSteels = results.findIndex(
      (r) => r.company.companyNumber === 'U33639UP1993PTC111097',
    )
    expect(firstSteels).toBeGreaterThanOrEqual(0)
    expect(firstSteels).toBeLessThan(secondSteels)
  })

  it('keeps every duplicate-named record in the directory', () => {
    const response = engine.search('')
    const manthanLogistics = response.results
      .filter(
        (result) =>
          result.company.name === 'Manthan Logistics Private Limited',
      )
      .map((result) => result.company.companyNumber)

    expect(sorted(manthanLogistics)).toEqual(
      sorted(MANTHAN_LOGISTICS_PRIVATE_LIMITED_EXACT),
    )
  })

  it.each(['---', '...', '()', '@#$%'])(
    'treats punctuation-only input %j like an empty search',
    (query) => {
      const response = engine.search(query)

      expect(response.mode).toBe('directory')
      expect(response.normalizedQuery).toBe('')
      expect(response.total).toBe(600)
      expect(cinsOf(response)).toEqual(cinsOf(engine.search('')))
    },
  )

  it.each([
    ['ltd', 'limited'],
    ['Ltd.', 'limited'],
    ['LIMITED', 'limited'],
    ['pvt ltd', 'private limited'],
    ['Pvt. Ltd.', 'private limited'],
    ['Private Limited', 'private limited'],
    ['India', 'india'],
    ['private limited india', 'private limited india'],
  ])('treats legal-word-only input %j as guidance', (query, normalized) => {
    const response = engine.search(query)

    expect(response.mode).toBe('guidance')
    expect(response.normalizedQuery).toBe(normalized)
    expect(response.total).toBe(0)
    expect(response.results).toEqual([])
    expect(response.notice).toEqual({
      code: 'generic-query',
      message: SEARCH_MESSAGES.genericQuery,
    })
  })

  it('rejects queries longer than the limit and accepts the boundary length', () => {
    const tooLong = 'a'.repeat(MAX_QUERY_LENGTH + 1)
    const tooLongResponse = engine.search(tooLong)

    expect(tooLongResponse.mode).toBe('invalid')
    expect(tooLongResponse.total).toBe(0)
    expect(tooLongResponse.results).toEqual([])
    expect(tooLongResponse.notice).toEqual({
      code: 'query-too-long',
      message: SEARCH_MESSAGES.queryTooLong,
    })
    expect(SEARCH_MESSAGES.queryTooLong).toContain(String(MAX_QUERY_LENGTH))

    const longDigits = engine.search('1'.repeat(MAX_QUERY_LENGTH + 1))
    expect(longDigits.mode).toBe('invalid')
    expect(longDigits.total).toBe(0)

    const atLimit = engine.search('a'.repeat(MAX_QUERY_LENGTH))
    expect(atLimit.mode).toBe('name')
    expect(atLimit.notice).toBeNull()
    expect(atLimit.total).toBe(0)

    const paddedAtLimit = engine.search(`  ${'a'.repeat(MAX_QUERY_LENGTH)}  `)
    expect(paddedAtLimit.mode).toBe('name')
  })

  it('returns an empty name result with no notice for no-result queries', () => {
    for (const query of ['xyzzy', 'zzzz qqqq', 'xyzzy Foods', 'Qqqq Steels']) {
      const response = engine.search(query)

      expect(response.mode).toBe('name')
      expect(response.total).toBe(0)
      expect(response.results).toEqual([])
      expect(response.notice).toBeNull()
      expect(response.normalizedQuery).not.toBe('')
    }
  })
})

// ---------------------------------------------------------------------------
// Common words, duplicates, and previous/current overlaps
// ---------------------------------------------------------------------------

describe('common words do not create weak fuzzy matches', () => {
  it.each([
    ['Foods', 49, 41, 8],
    ['Trading', 55, 48, 7],
    ['Chemicals', 70, 65, 5],
  ])(
    '"%s" returns only real whole-word matches: %i total (%i current, %i previous)',
    (query, total, currentCount, previousCount) => {
      const response = engine.search(query)

      expect(response.mode).toBe('name')
      expect(response.total).toBe(total)
      expect(countMatchTypes(response)).toEqual({
        'current-tokens': currentCount,
        'previous-tokens': previousCount,
      })

      const word = query.toLowerCase()
      let sawPrevious = false

      for (const result of response.results) {
        expect(result.matchType).not.toContain('fuzzy')
        expect(result.tier).toBeGreaterThanOrEqual(MATCH_TIERS.PREVIOUS_TOKENS)

        if (result.matchType === 'previous-tokens') {
          sawPrevious = true
          expect(result.matchedField).toBe('oldName')
          expect(result.highlight.field).toBe('oldName')
          expect(result.company.name.toLowerCase()).not.toMatch(
            new RegExp(`\\b${word}\\b`),
          )
        } else {
          expect(sawPrevious).toBe(false)
          expect(result.matchedField).toBe('name')
          expect(result.highlight.field).toBe('name')
        }

        expect(
          highlightSlices(result).some(
            (slice) => slice.toLowerCase() === word,
          ),
        ).toBe(true)
      }
    },
  )

  it.each([
    ['Foodz', 49],
    ['Tradng', 55],
    ['Chemcal', 70],
    ['Steelz', 68],
    ['Textles', 64],
    ['Agroo', 59],
    ['Helthcare', 65],
    ['Electrikals', 56],
    ['Packging', 54],
    ['Infraa', 51],
    ['Softwear', 45],
    ['Logistcs', 42],
  ])(
    'single-word typo "%s" of a common sector word does not expand to the %i-record sector group',
    (query) => {
      const response = engine.search(query)

      expect(response.mode).toBe('name')
      expect(response.total).toBe(0)
      expect(response.results).toEqual([])
      expect(response.notice).toBeNull()
    },
  )

  it('does not let a filter make a weak single-word typo look confident', () => {
    for (const [query, filters] of [
      ['Foodz', { state: 'Kerala', status: 'Active' }],
      ['Tradng', { state: 'Maharashtra', status: 'Active' }],
      ['Chemcal', { state: 'Gujarat', status: 'Active' }],
    ]) {
      expect(engine.search(query, filters).total).toBe(0)
    }
  })

  it.each([
    ['Chandka', 20, { 'current-fuzzy': 20 }],
    ['Qilon', 31, { 'current-fuzzy': 26, 'previous-fuzzy': 5 }],
    ['Everlyne', 27, { 'current-fuzzy': 23, 'previous-fuzzy': 4 }],
    ['Bluepeek', 25, { 'current-fuzzy': 24, 'previous-fuzzy': 1 }],
  ])(
    'single-word typo "%s" of a distinctive brand still expands to its %i records',
    (query, total, expectedMatchTypes) => {
      const response = engine.search(query)

      expect(response.mode).toBe('name')
      expect(response.total).toBe(total)
      expect(countMatchTypes(response)).toEqual(expectedMatchTypes)
      expect(
        response.results.every(
          (result) =>
            result.matchType === 'current-fuzzy' ||
            result.matchType === 'previous-fuzzy',
        ),
      ).toBe(true)
    },
  )

  it('a misspelled common word still requires the distinctive word to match', () => {
    const bluepeak = engine.search('Bluepeak Foodz')
    expect(bluepeak.total).toBe(3)
    expect(sorted(cinsOf(bluepeak))).toEqual(
      sorted([
        'U73435TN2002PTC129729',
        'U32942KA1989PTC168089',
        'U15732RJ1988PTC160280',
      ]),
    )
    expect(countMatchTypes(bluepeak)).toEqual({ 'current-fuzzy': 3 })

    const manthan = engine.search('Manthan Foodz')
    expect(manthan.total).toBe(3)
    expect(countMatchTypes(manthan)).toEqual({
      'current-fuzzy': 2,
      'previous-fuzzy': 1,
    })
    expect(sorted(cinsOf(manthan))).toEqual(
      sorted([
        'U48518UP2016PTC119591',
        'U68654KA1998PTC165486',
        'U43087GJ2000PTC156444',
      ]),
    )

    const everline = engine.search('Everline Foodz')
    expectCompanyNumber(everline, 'U91543WB1991PTC100411')
    expect(everline.results[0].matchType).toBe('previous-fuzzy')

    for (const query of ['xyzzy Foods', 'Bluepeak Nothing']) {
      expect(engine.search(query).total).toBe(0)
    }
  })
})

describe('duplicate names and previous/current name overlaps', () => {
  it('"Harbourly Electricals Private Limited" separates current exact, previous exact, current core, and previous core', () => {
    const response = engine.search('Harbourly Electricals Private Limited')

    expect(response.total).toBe(7)
    expect(cinsOf(response)).toEqual([
      'U78609RJ2019PTC145210',
      'U80635KL2019PTC169733',
      'U16488TG1997PTC100685',
      'U35672MH2006PTC114659',
      'U51316GJ2005PLC151786',
      'U53661WB1995PLC121783',
      'U24342WB1990PLC180556',
    ])
    expect(matchTypesOf(response)).toEqual([
      'current-exact',
      'previous-exact',
      'previous-exact',
      'current-core-exact',
      'current-core-exact',
      'current-core-exact',
      'previous-core-exact',
    ])

    // The exact current name (U78609) outranks both previous exact matches.
    expect(response.results[0].company.name).toBe(
      'Harbourly Electricals Private Limited',
    )
    expect(response.results[1].company.name).toBe(
      'Vasundhra Healthcare Private Limited',
    )
    expect(response.results[2].company.name).toBe(
      'Manthan Logistics Private Limited',
    )

    // "Pvt Ltd" gives the same 7 results as "Private Limited".
    const abbreviated = engine.search('Harbourly Electricals Pvt Ltd')
    expect(cinsOf(abbreviated)).toEqual(cinsOf(response))
    expect(matchTypesOf(abbreviated)).toEqual(matchTypesOf(response))
  })

  it('"Udayan Textiles Private Limited" keeps the current exact record ahead of the previous-name record', () => {
    const response = engine.search('Udayan Textiles Private Limited')

    expect(response.total).toBe(4)
    expect(cinsOf(response)).toEqual([
      'U84444MH1986PTC107261',
      'U56965RJ2019PTC139456',
      'U57887TG1997PTC111782',
      'U52197KA2009PTC169048',
    ])
    expect(matchTypesOf(response)).toEqual([
      'current-exact',
      'previous-exact',
      'current-core-exact',
      'current-core-exact',
    ])
    expect(response.results[0].company.status).toBe('Strike Off')
    expect(response.results[1].company.status).toBe('Active')
    expect(response.results[1].company.oldName).toBe(
      'Udayan Textiles Private Limited',
    )
  })

  it('returns every record in the shared core group without merging same-name rows', () => {
    const response = engine.search('Manthan Logistics')

    expect(response.total).toBe(7)
    expect(sorted(cinsOf(response))).toEqual(sorted(MANTHAN_LOGISTICS_ALL))
    expect(countMatchTypes(response)).toEqual({ 'current-core-exact': 7 })
    expect(response.results.every((result) => result.tier === MATCH_TIERS.CURRENT_CORE_EXACT)).toBe(
      true,
    )
    expect(new Set(cinsOf(response)).size).toBe(7)
  })
})

describe('dataset-wide findability', () => {
  it('finds every one of the 600 records by its own current name, previous name, and exact CIN', () => {
    const missingByName = []
    const missingByOldName = []
    const cinProblems = []

    for (const company of companies) {
      const byName = engine.search(company.name)
      if (!cinsOf(byName).includes(company.companyNumber)) {
        missingByName.push(company.companyNumber)
      }

      if (company.oldName) {
        const byOldName = engine.search(company.oldName)
        if (!cinsOf(byOldName).includes(company.companyNumber)) {
          missingByOldName.push(company.companyNumber)
        }
      }

      const byCin = engine.search(company.companyNumber)
      const [result] = byCin.results
      if (
        byCin.total !== 1 ||
        !result ||
        result.company.companyNumber !== company.companyNumber ||
        result.matchType !== 'cin-exact' ||
        result.tier !== MATCH_TIERS.CIN_EXACT
      ) {
        cinProblems.push(company.companyNumber)
      }
    }

    expect(missingByName).toEqual([])
    expect(missingByOldName).toEqual([])
    expect(cinProblems).toEqual([])
    expect(companies).toHaveLength(600)
    expect(companies.filter((company) => company.oldName !== null)).toHaveLength(90)
  })
})

// ---------------------------------------------------------------------------
// Status / date tie-breakers
// ---------------------------------------------------------------------------

describe('status and incorporation date as tie-breakers only', () => {
  it('orders the 70 "Chemicals" matches by tier, then status priority, then newest first', () => {
    const response = engine.search('Chemicals')

    expect(response.total).toBe(70)
    expect(response.results[0].tier).toBe(MATCH_TIERS.CURRENT_TOKENS)
    expect(
      response.results[response.results.length - 1].tier,
    ).toBe(MATCH_TIERS.PREVIOUS_TOKENS)

    // Direct token results all share tier 740 and score 740, so the groups
    // below must be ordered purely by the documented tie-breakers.
    const directResults = response.results.filter(
      (result) => result.matchType === 'current-tokens',
    )
    expect(directResults).toHaveLength(65)
    expect(directResults.every((result) => result.score === result.tier)).toBe(
      true,
    )

    const statuses = directResults.map((result) => result.company.status)
    const firstIndexFor = (status) => statuses.indexOf(status)
    expect(firstIndexFor('Active')).toBe(0)
    expect(firstIndexFor('Amalgamated')).toBeGreaterThan(firstIndexFor('Active'))
    expect(firstIndexFor('Under Liquidation')).toBeGreaterThan(
      firstIndexFor('Amalgamated'),
    )
    expect(firstIndexFor('Strike Off')).toBeGreaterThan(
      firstIndexFor('Under Liquidation'),
    )

    for (let index = 1; index < directResults.length; index += 1) {
      const previous = directResults[index - 1].company
      const current = directResults[index].company
      const previousStatus = statusOrder(previous.status)
      const currentStatus = statusOrder(current.status)

      expect(currentStatus).toBeGreaterThanOrEqual(previousStatus)
      if (currentStatus === previousStatus) {
        expect(current.incorporated <= previous.incorporated).toBe(true)
      }
    }
  })

  it('applies the status order before the previous-name group while keeping tiers above both', () => {
    const response = engine.search('Chemicals')
    const previousResults = response.results.filter(
      (result) => result.matchType === 'previous-tokens',
    )

    expect(previousResults).toHaveLength(5)
    expect(previousResults.every((result) => result.tier === MATCH_TIERS.PREVIOUS_TOKENS)).toBe(
      true,
    )
    expect(previousResults.map((result) => result.company.status)).toEqual([
      'Active',
      'Active',
      'Strike Off',
      'Strike Off',
      'Strike Off',
    ])
    expect(previousResults[0].company.incorporated >= previousResults[1].company.incorporated).toBe(
      true,
    )
    expect(previousResults[2].company.incorporated >= previousResults[3].company.incorporated).toBe(
      true,
    )
    expect(previousResults[3].company.incorporated >= previousResults[4].company.incorporated).toBe(
      true,
    )
  })
})

// ---------------------------------------------------------------------------
// Combined state and status filters
// ---------------------------------------------------------------------------

describe('state and status filters (AND logic)', () => {
  it.each([
    ['', { state: 'Kerala', status: 'Active' }, 29],
    ['', { state: 'Telangana', status: 'Strike Off' }, 9],
    ['', { state: 'Kerala', status: 'Strike Off' }, 6],
    ['manthan', { state: 'Telangana', status: 'Active' }, 2],
    ['manthan', { state: 'Kerala', status: 'Active' }, 1],
    ['manthan', { state: 'Kerala', status: 'Amalgamated' }, 2],
    ['trading', { state: 'Maharashtra', status: 'Strike Off' }, 2],
    ['trading', { state: 'Maharashtra', status: 'Active' }, 0],
    ['trading', { state: 'Kerala', status: 'Strike Off' }, 1],
    ['Sahaydri', { state: 'Kerala', status: 'Active' }, 1],
    ['Qilon Steels', { state: 'Uttar Pradesh', status: 'Active' }, 1],
    ['Udayan Healthcare', { state: 'Kerala', status: 'Active' }, 1],
    ['PTC100', { status: 'Strike Off' }, 3],
    ['PTC100', { state: 'Maharashtra' }, 0],
  ])(
    'query %j with %j returns %i record(s)',
    (query, filters, expectedTotal) => {
      const response = engine.search(query, filters)

      expect(response.total).toBe(expectedTotal)
      for (const result of response.results) {
        expect(result.company.state).toBe(filters.state ?? result.company.state)
        expect(result.company.status).toBe(
          filters.status ?? result.company.status,
        )
      }

      // The filtered list must be the exact subset of the unfiltered list, in
      // the same relevance order.
      const unfiltered = engine.search(query)
      const expectedCins = unfiltered.results
        .filter(
          (result) =>
            (!filters.state || result.company.state === filters.state) &&
            (!filters.status || result.company.status === filters.status),
        )
        .map((result) => result.company.companyNumber)
      expect(cinsOf(response)).toEqual(expectedCins)
    },
  )

  it('"manthan" + Telangana + Active keeps both Manthan Logistics records, newest first', () => {
    const response = engine.search('manthan', {
      state: 'Telangana',
      status: 'Active',
    })

    expect(response.mode).toBe('name')
    expect(cinsOf(response)).toEqual([
      'U98736TG2000PTC157129',
      'U16488TG1997PTC100685',
    ])
    expect(matchTypesOf(response)).toEqual([
      'current-prefix',
      'current-prefix',
    ])
  })

  it('"trading" + Maharashtra + Strike Off returns the two real Maharashtra records', () => {
    const response = engine.search('trading', {
      state: 'Maharashtra',
      status: 'Strike Off',
    })

    expect(cinsOf(response)).toEqual([
      'U34950MH2019PTC101370',
      'U94768MH1999PTC106713',
    ])
    expect(matchTypesOf(response)).toEqual([
      'current-tokens',
      'current-tokens',
    ])
  })

  it('"Sahaydri" + Kerala + Active resolves through fuzzy search with the filter applied', () => {
    const response = engine.search('Sahaydri', {
      state: 'Kerala',
      status: 'Active',
    })

    expectCompanyNumber(response, 'U67253KL2000PLC174802')
    expect(response.results[0].matchType).toBe('current-fuzzy')
    expect(response.results[0].company.name).toBe('Sahyadriya Agro Limited')
  })

  it('treats "all" as no filter and unknown filter values as no matches', () => {
    const directory = engine.search('')
    const allFilters = engine.search('', { state: 'all', status: 'all' })
    expect(cinsOf(allFilters)).toEqual(cinsOf(directory))
    expect(allFilters.total).toBe(600)

    const nameQuery = engine.search('Manthan Logistics Pvt Ltd')
    const sameNameQuery = engine.search('Manthan Logistics Pvt Ltd', {
      state: 'all',
      status: 'all',
    })
    expect(cinsOf(sameNameQuery)).toEqual(cinsOf(nameQuery))

    expect(engine.search('', { state: 'Atlantis' }).total).toBe(0)
    expect(engine.search('', { status: 'Unknown' }).total).toBe(0)
    expect(engine.search('manthan', { state: 'Atlantis' }).total).toBe(0)
    expect(engine.search('100685', { state: 'Kerala' }).total).toBe(0)
  })

  it('trims filter values and ignores non-string filter values safely', () => {
    const filtered = engine.search('', { state: '  Kerala  ', status: ' Active ' })
    expect(filtered.total).toBe(29)

    const noFilters = engine.search('', { state: null, status: 42 })
    expect(noFilters.total).toBe(600)
  })
})
