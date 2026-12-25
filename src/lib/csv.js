import Papa from 'papaparse'
import {
  CSV_COLUMNS,
  COMPANY_NUMBER_PATTERN,
  COMPANY_STATUSES,
} from './constants.js'

/**
 * A fatal import problem: the file is empty, malformed, has the wrong columns,
 * or contains no usable rows. The UI shows this message and offers a retry.
 */
export class CsvImportError extends Error {
  constructor(message, { code = 'CSV_IMPORT_ERROR', details = [] } = {}) {
    super(message)
    this.name = 'CsvImportError'
    this.code = code
    this.details = details
  }
}

const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/
const WHOLE_NUMBER_PATTERN = /^\d+$/

/**
 * Convert one raw CSV file into validated, app-friendly company objects.
 *
 * Returns:
 *   companies  – valid records only
 *   warnings   – one entry per rejected row, so nothing fails silently
 *   totalRows  – data rows read from the file (valid + rejected)
 *
 * Fatal problems throw CsvImportError. Bad individual rows are skipped and
 * reported in `warnings` as long as at least one valid company remains.
 */
export function parseCompanies(rawCsvText) {
  if (typeof rawCsvText !== 'string') {
    throw new CsvImportError('The company data file could not be read.', {
      code: 'EMPTY_FILE',
    })
  }

  // Remove a UTF-8 byte-order mark if a spreadsheet tool added one.
  const csvText = rawCsvText.replace(/^\uFEFF/, '')

  if (csvText.trim() === '') {
    throw new CsvImportError('The company data file is empty.', {
      code: 'EMPTY_FILE',
    })
  }

  const parsed = Papa.parse(csvText, {
    header: true,
    skipEmptyLines: 'greedy',
    dynamicTyping: false,
  })

  // Structural parser errors (for example, an unclosed quote) mean we cannot
  // trust the file, so stop rather than guessing what it meant.
  const structuralErrors = parsed.errors.filter(
    (error) => error.type !== 'FieldMismatch',
  )
  if (structuralErrors.length > 0) {
    throw new CsvImportError(
      'The company data file is malformed and could not be read.',
      {
        code: 'CSV_PARSE_ERROR',
        details: structuralErrors.map((error) => ({
          row: error.row,
          message: error.message,
        })),
      },
    )
  }

  // A wrong number of commas affects one row at a time. Keep a note for that
  // row so it can be skipped with a clear warning while other rows still load.
  const fieldCountIssues = new Map(
    parsed.errors
      .filter((error) => error.type === 'FieldMismatch')
      .map((error) => [
        error.row,
        error.code === 'TooManyFields'
          ? 'Row contains more values than the header.'
          : 'Row contains fewer values than the header.',
      ]),
  )

  assertExpectedColumns(parsed.meta.fields ?? [])

  const companies = []
  const warnings = []
  const seenCompanyNumbers = new Set()

  parsed.data.forEach((rawRow, index) => {
    const rowNumber = index + 2 // Header is row 1, so data starts at row 2.
    const { company, issues } = validateRow(
      rawRow,
      seenCompanyNumbers,
      fieldCountIssues.get(index),
    )

    if (issues.length > 0) {
      warnings.push({ row: rowNumber, issues })
      return
    }

    seenCompanyNumbers.add(company.companyNumber)
    companies.push(company)
  })

  if (companies.length === 0) {
    throw new CsvImportError(
      'The company data file contains no valid company records.',
      {
        code: 'NO_VALID_RECORDS',
        details: warnings.flatMap((warning) =>
          warning.issues.map((issue) => ({
            row: warning.row,
            message: issue,
          })),
        ),
      },
    )
  }

  return {
    companies,
    warnings,
    totalRows: parsed.data.length,
  }
}

function assertExpectedColumns(fields) {
  const missing = CSV_COLUMNS.filter((column) => !fields.includes(column))
  const unexpected = fields.filter((column) => !CSV_COLUMNS.includes(column))

  if (missing.length === 0 && unexpected.length === 0) return

  const details = [
    ...missing.map((column) => `Missing column: ${column}`),
    ...unexpected.map((column) => `Unexpected column: ${column}`),
  ]

  throw new CsvImportError(
    'The company data file does not match the expected columns.',
    { code: 'INVALID_COLUMNS', details },
  )
}

function validateRow(rawRow, seenCompanyNumbers, fieldCountIssue) {
  const issues = []

  if (fieldCountIssue) {
    issues.push(fieldCountIssue)
  }

  const companyNumber = cleanText(rawRow.company_number)
  const name = cleanText(rawRow.name)
  const oldName = cleanText(rawRow.old_name)
  const state = cleanText(rawRow.state)
  const incorporated = cleanText(rawRow.incorporated)
  const status = cleanText(rawRow.status)
  const capitalText = cleanText(rawRow.paid_up_capital_inr)

  if (companyNumber === '') {
    issues.push('Company number is missing.')
  } else if (!COMPANY_NUMBER_PATTERN.test(companyNumber)) {
    issues.push('Company number is not in the expected 21-character CIN format.')
  } else if (seenCompanyNumbers.has(companyNumber)) {
    issues.push('Company number is a duplicate.')
  }

  if (name === '') {
    issues.push('Company name is missing.')
  }

  if (state === '') {
    issues.push('State is missing.')
  }

  if (incorporated === '') {
    issues.push('Incorporation date is missing.')
  } else if (!isValidIsoDate(incorporated)) {
    issues.push('Incorporation date is not a valid YYYY-MM-DD date.')
  }

  if (status === '') {
    issues.push('Status is missing.')
  } else if (!COMPANY_STATUSES.includes(status)) {
    issues.push(`Status "${status}" is not a recognised company status.`)
  }

  const paidUpCapitalInr = parsePositiveWholeNumber(capitalText)
  if (capitalText === '') {
    issues.push('Paid-up capital is missing.')
  } else if (paidUpCapitalInr === null) {
    issues.push('Paid-up capital must be a positive whole number.')
  }

  if (issues.length > 0) {
    return { company: null, issues }
  }

  return {
    company: {
      companyNumber,
      name,
      oldName: oldName === '' ? null : oldName,
      state,
      incorporated,
      status,
      paidUpCapitalInr,
    },
    issues: [],
  }
}

function cleanText(value) {
  return typeof value === 'string' ? value.trim() : ''
}

function isValidIsoDate(value) {
  if (!ISO_DATE_PATTERN.test(value)) return false

  // JavaScript rolls impossible dates (like 30 February) into the next month.
  // Round-tripping through ISO catches that instead of accepting the rollover.
  const date = new Date(`${value}T00:00:00.000Z`)
  return (
    !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
  )
}

function parsePositiveWholeNumber(value) {
  if (!WHOLE_NUMBER_PATTERN.test(value)) return null

  const number = Number(value)
  return Number.isSafeInteger(number) && number > 0 ? number : null
}
