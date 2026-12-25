/**
 * Formatting helpers for values that come straight from companies.csv.
 * They are pure functions so they can be reused by cards, the details drawer,
 * and tests without involving React.
 */

const EMPTY_VALUE = '—'

// "en-IN" gives the Indian digit grouping: ₹4,29,00,000 (not ₹42,900,000).
const rupeeFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
})

const numberFormatter = new Intl.NumberFormat('en-IN')

// Dates are stored as date-only ISO strings. Formatting in UTC prevents a
// local timezone from shifting "23 Oct 1997" to the previous day.
const dateFormatter = new Intl.DateTimeFormat('en-IN', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

export function formatIndianRupees(amount) {
  if (typeof amount !== 'number' || !Number.isFinite(amount)) {
    return EMPTY_VALUE
  }

  return rupeeFormatter.format(amount)
}

export function formatIncorporationDate(isoDate) {
  if (typeof isoDate !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    return EMPTY_VALUE
  }

  const date = new Date(`${isoDate}T00:00:00.000Z`)
  const isValidDate =
    !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === isoDate

  return isValidDate ? dateFormatter.format(date) : EMPTY_VALUE
}

export function formatNumber(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return EMPTY_VALUE
  }

  return numberFormatter.format(value)
}
