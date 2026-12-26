/**
 * Turn the search engine's internal match metadata into short, human labels
 * for cards and the details drawer. The engine's match types stay untouched.
 */

const MATCH_TYPE_LABELS = Object.freeze({
  'current-exact': 'Exact match',
  'previous-exact': 'Exact match',
  'current-core-exact': 'Core name match',
  'previous-core-exact': 'Core name match',
  'current-prefix': 'Name prefix',
  'previous-prefix': 'Name prefix',
  'current-tokens': 'Word match',
  'previous-tokens': 'Word match',
  'current-fuzzy': 'Close spelling',
  'previous-fuzzy': 'Close spelling',
  'cin-exact': 'Exact CIN',
  'cin-prefix': 'CIN prefix',
  'cin-partial': 'CIN contains',
})

const MATCH_FIELD_LABELS = Object.freeze({
  name: 'Current name',
  oldName: 'Previous name',
  companyNumber: 'Company number',
})

export function getMatchMeta(result) {
  if (!result || !result.matchType || result.matchType === 'directory') {
    return null
  }

  const typeLabel = MATCH_TYPE_LABELS[result.matchType] ?? 'Match'
  const fieldLabel = MATCH_FIELD_LABELS[result.matchedField] ?? 'Record'

  return {
    typeLabel,
    fieldLabel,
    badgeLabel: `${fieldLabel} · ${typeLabel}`,
    description: `${typeLabel} in ${fieldLabel.toLowerCase()}`,
  }
}
