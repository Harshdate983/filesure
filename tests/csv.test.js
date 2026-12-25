import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { CsvImportError, parseCompanies } from '../src/lib/csv.js'

const csvPath = fileURLToPath(new URL('../public/companies.csv', import.meta.url))
const actualCsv = readFileSync(csvPath, 'utf8')

const HEADER =
  'company_number,name,old_name,state,incorporated,status,paid_up_capital_inr'

// An untouched row from companies.csv, used as the valid baseline in focused
// validation tests. Invalid rows below are deliberate edits of real records.
const VALID_ROW =
  'U63241UP2023PTC100000,Chandika Textiles Private Limited,,Uttar Pradesh,2023-07-22,Strike Off,14200000'

function buildCsv(...rows) {
  return [HEADER, ...rows].join('\n')
}

function countBy(companies, field) {
  return companies.reduce((counts, company) => {
    const key = company[field]
    counts[key] = (counts[key] ?? 0) + 1
    return counts
  }, {})
}

describe('parseCompanies — the real companies.csv', () => {
  const result = parseCompanies(actualCsv)
  const { companies } = result

  it('loads all 600 records with no rejected rows', () => {
    expect(result.totalRows).toBe(600)
    expect(companies).toHaveLength(600)
    expect(result.warnings).toEqual([])
  })

  it('maps a real record to the expected app-friendly shape', () => {
    const company = companies.find(
      (item) => item.companyNumber === 'U16488TG1997PTC100685',
    )

    expect(company).toEqual({
      companyNumber: 'U16488TG1997PTC100685',
      name: 'Manthan Logistics Private Limited',
      oldName: 'Harbourly Electricals Private Limited',
      state: 'Telangana',
      incorporated: '1997-10-23',
      status: 'Active',
      paidUpCapitalInr: 42900000,
    })
  })

  it('turns a blank old_name into null instead of an empty label', () => {
    const company = companies.find(
      (item) => item.companyNumber === 'U63994GJ2001PTC120139',
    )

    expect(company).toEqual({
      companyNumber: 'U63994GJ2001PTC120139',
      name: 'Tarangini Chemicals (India) Private Limited',
      oldName: null,
      state: 'Gujarat',
      incorporated: '2001-07-15',
      status: 'Active',
      paidUpCapitalInr: 31200000,
    })
  })

  it('keeps every company number unique', () => {
    const ids = new Set(companies.map((company) => company.companyNumber))
    expect(ids.size).toBe(600)
  })

  it('parses paid-up capital as a positive whole number', () => {
    expect(
      companies.every(
        (company) =>
          Number.isInteger(company.paidUpCapitalInr) &&
          company.paidUpCapitalInr > 0,
      ),
    ).toBe(true)
    expect(Math.min(...companies.map((c) => c.paidUpCapitalInr))).toBe(200000)
    expect(Math.max(...companies.map((c) => c.paidUpCapitalInr))).toBe(49900000)
  })

  it('preserves the observed missing-value and old-name counts', () => {
    expect(companies.filter((company) => company.oldName === null)).toHaveLength(
      510,
    )
    expect(companies.filter((company) => company.oldName !== null)).toHaveLength(
      90,
    )
  })

  it('preserves the exact state distribution', () => {
    expect(countBy(companies, 'state')).toEqual({
      'Uttar Pradesh': 70,
      Delhi: 70,
      Gujarat: 67,
      Rajasthan: 65,
      Karnataka: 62,
      Maharashtra: 60,
      'West Bengal': 57,
      'Tamil Nadu': 52,
      Kerala: 52,
      Telangana: 45,
    })
  })

  it('preserves the exact status distribution', () => {
    expect(countBy(companies, 'status')).toEqual({
      Active: 339,
      Amalgamated: 91,
      'Strike Off': 85,
      'Under Liquidation': 85,
    })
  })
})

describe('parseCompanies — file-level validation', () => {
  it('rejects an empty file', () => {
    expect(() => parseCompanies('   \n  ')).toThrowError(CsvImportError)

    try {
      parseCompanies('')
    } catch (error) {
      expect(error.code).toBe('EMPTY_FILE')
    }
  })

  it('reports missing columns instead of loading partial data', () => {
    const csvWithoutStatus = [
      'company_number,name,old_name,state,incorporated,paid_up_capital_inr',
      'U63241UP2023PTC100000,Chandika Textiles Private Limited,,Uttar Pradesh,2023-07-22,14200000',
    ].join('\n')

    try {
      parseCompanies(csvWithoutStatus)
      throw new Error('Expected parseCompanies to throw')
    } catch (error) {
      expect(error).toBeInstanceOf(CsvImportError)
      expect(error.code).toBe('INVALID_COLUMNS')
      expect(error.details).toContain('Missing column: status')
    }
  })

  it('reports unexpected columns', () => {
    const csvWithExtraColumn = `${HEADER},director\n${VALID_ROW},Someone`

    try {
      parseCompanies(csvWithExtraColumn)
      throw new Error('Expected parseCompanies to throw')
    } catch (error) {
      expect(error).toBeInstanceOf(CsvImportError)
      expect(error.code).toBe('INVALID_COLUMNS')
      expect(error.details).toContain('Unexpected column: director')
    }
  })

  it('rejects a header-only file', () => {
    try {
      parseCompanies(HEADER)
      throw new Error('Expected parseCompanies to throw')
    } catch (error) {
      expect(error).toBeInstanceOf(CsvImportError)
      expect(error.code).toBe('NO_VALID_RECORDS')
    }
  })

  it('rejects structurally malformed CSV text', () => {
    const malformedCsv = `${HEADER}\n"U63241UP2023PTC100000,Chandika Textiles Private Limited,,Uttar Pradesh,2023-07-22,Strike Off,14200000`

    try {
      parseCompanies(malformedCsv)
      throw new Error('Expected parseCompanies to throw')
    } catch (error) {
      expect(error).toBeInstanceOf(CsvImportError)
      expect(error.code).toBe('CSV_PARSE_ERROR')
      expect(error.details.length).toBeGreaterThan(0)
    }
  })

  it('accepts a UTF-8 byte-order mark and Windows line endings', () => {
    const result = parseCompanies(`\uFEFF${buildCsv(VALID_ROW).replace(/\n/g, '\r\n')}`)

    expect(result.companies).toHaveLength(1)
    expect(result.companies[0].name).toBe('Chandika Textiles Private Limited')
    expect(result.warnings).toEqual([])
  })
})

describe('parseCompanies — row-level validation', () => {
  it('trims harmless surrounding whitespace', () => {
    const paddedRow =
      'U63241UP2023PTC100000,  Chandika Textiles Private Limited  ,,Uttar Pradesh,2023-07-22,Strike Off,14200000'
    const result = parseCompanies(buildCsv(paddedRow))

    expect(result.companies[0].name).toBe('Chandika Textiles Private Limited')
    expect(result.warnings).toEqual([])
  })

  it('skips a row with fewer values than the header', () => {
    const shortRow =
      'U77309DL1993PLC147676,Tarangini Chemicals Limited,,Delhi,1993-11-09,Active'
    const result = parseCompanies(buildCsv(VALID_ROW, shortRow))

    expect(result.totalRows).toBe(2)
    expect(result.companies).toHaveLength(1)
    expect(result.warnings).toEqual([
      {
        row: 3,
        issues: [
          'Row contains fewer values than the header.',
          'Paid-up capital is missing.',
        ],
      },
    ])
  })

  it('skips invalid rows, explains why, and keeps valid rows', () => {
    const invalidRows = [
      // Invalid CIN pattern
      'INVALID-CIN,Test Company Private Limited,,Delhi,2020-01-01,Active,100000',
      // Impossible calendar date
      'U16488TG1997PTC100685,Manthan Logistics Private Limited,,Telangana,1997-02-30,Active,42900000',
      // Capital is not a whole number
      'U91543WB1991PTC100411,Quillon Agro India Private Limited,,West Bengal,1991-10-04,Active,47.4',
      // Status outside the approved set
      'U34950MH2019PTC101370,Kaveriya Trading Private Limited,,Maharashtra,2019-05-11,Dormant,8500000',
      // Blank required name
      'U75355DL2019PLC103562,,,Delhi,2019-04-01,Active,34200000',
      // More values than the header
      'U77309DL1993PLC147676,Tarangini Chemicals Limited,,Delhi,1993-11-09,Active,1000000,extra',
      // Duplicate of the valid row above
      VALID_ROW,
    ]

    const result = parseCompanies(buildCsv(VALID_ROW, ...invalidRows))

    expect(result.totalRows).toBe(8)
    expect(result.companies).toHaveLength(1)
    expect(result.companies[0].companyNumber).toBe('U63241UP2023PTC100000')
    expect(result.warnings).toHaveLength(7)

    expect(result.warnings.map((warning) => warning.row)).toEqual([
      3, 4, 5, 6, 7, 8, 9,
    ])

    const messages = result.warnings.flatMap((warning) => warning.issues)
    expect(messages).toContain(
      'Company number is not in the expected 21-character CIN format.',
    )
    expect(messages).toContain(
      'Incorporation date is not a valid YYYY-MM-DD date.',
    )
    expect(messages).toContain(
      'Paid-up capital must be a positive whole number.',
    )
    expect(messages).toContain(
      'Status "Dormant" is not a recognised company status.',
    )
    expect(messages).toContain('Company name is missing.')
    expect(messages).toContain('Row contains more values than the header.')
    expect(messages).toContain('Company number is a duplicate.')
  })
})
