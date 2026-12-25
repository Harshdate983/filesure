/**
 * The exact columns expected in companies.csv, in their documented order.
 * The parser still reads rows by column name, so code stays readable even
 * though the CSV header is kept in this order.
 */
export const CSV_COLUMNS = Object.freeze([
  'company_number',
  'name',
  'old_name',
  'state',
  'incorporated',
  'status',
  'paid_up_capital_inr',
])

/**
 * Allowed company statuses. Keeping this list strict means an unexpected
 * label in a future CSV is surfaced during import instead of quietly becoming
 * a confusing filter option.
 */
export const COMPANY_STATUSES = Object.freeze([
  'Active',
  'Amalgamated',
  'Under Liquidation',
  'Strike Off',
])

/**
 * Indian CIN structure: L/U + 5-digit industry + 2-letter state + 4-digit year
 * + 3-letter ownership code + 6-digit registration number.
 */
export const COMPANY_NUMBER_PATTERN =
  /^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$/
