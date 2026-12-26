/**
 * Real searches that work against the bundled 600-company register. Each one
 * demonstrates a different part of the search engine.
 */
export const SEARCH_EXAMPLES = Object.freeze([
  {
    label: 'Bluepeak Infra',
    hint: 'Exact current name',
  },
  {
    label: 'Everline Foods',
    hint: 'Former company name',
  },
  {
    label: 'Chandka Textles',
    hint: 'Spelling-tolerant search',
  },
  {
    label: '100685',
    hint: 'Company number (CIN) fragment',
  },
])
