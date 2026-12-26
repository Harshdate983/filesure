import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import App from '../src/App.jsx'
import CompanyDrawer from '../src/components/details/CompanyDrawer.jsx'
import ResultCard from '../src/components/results/ResultCard.jsx'
import ResultsSection from '../src/components/results/ResultsSection.jsx'
import SearchPanel from '../src/components/search/SearchPanel.jsx'
import ErrorPanel from '../src/components/states/ErrorPanel.jsx'
import { SEARCH_EXAMPLES } from '../src/lib/examples.js'
import { parseCompanies } from '../src/lib/csv.js'
import { createSearchEngine } from '../src/lib/search.js'

const csvPath = fileURLToPath(
  new URL('../public/companies.csv', import.meta.url),
)
const { companies } = parseCompanies(readFileSync(csvPath, 'utf8'))
const engine = createSearchEngine(companies)

const noop = () => {}

function renderClean(element) {
  return renderToStaticMarkup(element).replace(/<!--\s*-->/g, '')
}

function countOccurrences(text, needle) {
  return text.split(needle).length - 1
}

function renderResults({
  query = '',
  stateFilter = 'all',
  statusFilter = 'all',
  activeFilters = [],
  visibleCount = 12,
}) {
  const response = engine.search(query, {
    state: stateFilter,
    status: statusFilter,
  })

  return renderClean(
    <ResultsSection
      response={response}
      query={query}
      activeFilters={activeFilters}
      visibleCount={visibleCount}
      onShowMore={noop}
      onClearFilters={noop}
      onRemoveFilter={noop}
      onClearSearch={noop}
      onExample={noop}
      onViewDetails={noop}
    />,
  )
}

describe('App initial loading state', () => {
  it('renders the hero, a prominent labelled search bar, and loading feedback', () => {
    const html = renderClean(<App />)

    expect(html).toContain('Skip to search results')
    expect(html).toContain('Find any company.')
    expect(html).toContain('India company register')
    expect(html).toContain('<form role="search"')
    expect(html).toContain('aria-label="Company search"')
    expect(html).toContain('for="company-search"')
    expect(html).toMatch(/id="company-search"[^>]*disabled/)
    expect(html).toContain('aria-describedby="company-search-hint"')
    expect(html).toContain('for="state-filter"')
    expect(html).toContain('for="status-filter"')
    expect(html).toContain('All states')
    expect(html).toContain('All statuses')
    expect(html).toContain('Loading…')
    expect(html).toContain('aria-busy="true"')
    expect(html).toContain('Gathering company records…')
    expect(html).toContain('role="status"')
    expect(html).toContain('aria-live="polite"')
    expect(html).not.toContain('Company directory')
  })
})

describe('SearchPanel', () => {
  it('shows real example searches, active filter values, and a clear-search button', () => {
    const html = renderClean(
      <SearchPanel
        query="Bluepeak Infra"
        onQueryChange={noop}
        onClearQuery={noop}
        stateFilter="Kerala"
        onStateFilterChange={noop}
        statusFilter="Active"
        onStatusFilterChange={noop}
        stateOptions={['Delhi', 'Kerala', 'Maharashtra']}
        statusOptions={['Active', 'Strike Off']}
        onExample={noop}
      />,
    )

    expect(html).toContain('placeholder="Search name or CIN"')
    expect(html).toContain('aria-label="Clear search"')
    expect(html).toContain('>Delhi</option>')
    expect(html).toContain('>Kerala</option>')
    expect(html).toContain('>Maharashtra</option>')
    expect(html).toContain('>Active</option>')
    expect(html).toContain('>Strike Off</option>')
    expect(html).toContain('Kerala</option>')
    expect(html).toContain('Active</option>')

    for (const example of SEARCH_EXAMPLES) {
      expect(html).toContain(example.label)
      expect(engine.search(example.label).total).toBeGreaterThan(0)
    }
  })
})

describe('ResultCard', () => {
  it('renders a directory card with real CSV values and no match badge', () => {
    const result = engine.search('').results[0]
    const { company } = result
    const html = renderClean(
      <ResultCard result={result} onViewDetails={noop} />,
    )

    expect(html).toContain('<article')
    expect(html).toContain(`aria-labelledby="company-${company.companyNumber}-name"`)
    expect(html).toContain(company.name)
    expect(html).toContain(company.status)
    expect(html).toContain(company.companyNumber)
    expect(html).toContain(company.state)
    expect(html).toContain('20 Jun 2007')
    expect(html).toContain('₹1,39,00,000')
    expect(html).toContain('Paid-up capital')
    expect(html).toContain('Company number (CIN)')
    expect(html).toContain(`aria-label="Copy company number ${company.companyNumber} to clipboard"`)
    expect(html).toContain(`aria-label="View details for ${company.name}"`)
    expect(html).toContain('View details')
    expect(html).not.toContain('Formerly')
    expect(html).not.toContain('<mark')
    expect(html).not.toContain('Search match')
  })

  it('shows a previous name, match metadata, and highlighted matching text', () => {
    const result = engine.search('Everlyne Foods').results[0]
    const html = renderClean(
      <ResultCard result={result} onViewDetails={noop} />,
    )

    expect(result.matchType).toBe('previous-fuzzy')
    expect(result.company.oldName).toBe('Everline Foods Pvt Ltd')
    expect(html).toContain('Quillon Agro India Private Limited')
    expect(html).toContain('Formerly')
    expect(html).toContain('Previous name · Close spelling')
    expect(html).toContain('<mark')
    expect(html).toContain('>Everline</mark>')
    expect(html).toContain('>Foods</mark> Pvt Ltd')
    expect(html).toContain('U91543WB1991PTC100411')
  })

  it('highlights the matched CIN fragment and labels a CIN match', () => {
    const result = engine.search('100685').results[0]
    const html = renderClean(
      <ResultCard result={result} onViewDetails={noop} />,
    )

    expect(result.matchType).toBe('cin-partial')
    expect(html).toContain('Company number · CIN contains')
    expect(html).toContain('>100685</mark>')
    expect(html).toContain('Manthan Logistics Private Limited')
  })
})

describe('ResultsSection — directory, filters, and Show More', () => {
  it('renders the empty-query directory with 12 cards and a Show 12 more action', () => {
    const html = renderResults({})

    expect(html).toContain('role="status"')
    expect(html).toContain('aria-live="polite"')
    expect(html).toContain('aria-atomic="true"')
    expect(html).toContain('id="results-heading"')
    expect(html).toContain('Company directory')
    expect(html).toContain('600 companies in the register.')
    expect(html).toContain('Active first, then A–Z')
    expect(countOccurrences(html, '<article')).toBe(12)
    expect(html).toContain('Aarohan Agro Private Limited')
    expect(html).not.toContain('Zephyrus Trading Private Limited')
    expect(html).toContain('>12</span> of 600 companies')
    expect(html).toContain('aria-label="Show 12 more companies"')
    expect(html).toContain('Show 12 more')
    expect(html).not.toContain('Clear filters')
  })

  it('reveals 24 cards after the first Show More step and all 600 at the end', () => {
    const pageTwo = renderResults({ visibleCount: 24 })
    expect(countOccurrences(pageTwo, '<article')).toBe(24)
    expect(pageTwo).toContain('>24</span> of 600 companies')
    expect(pageTwo).toContain('aria-label="Show 12 more companies"')

    const allResults = renderResults({ visibleCount: 600 })
    expect(countOccurrences(allResults, '<article')).toBe(600)
    expect(allResults).toContain('Zephyrus Trading Private Limited')
    expect(allResults).toContain('You’ve reached the end of the results.')
    expect(allResults).not.toContain('aria-label="Show 12 more companies"')
  })

  it('shows active filter chips, their combined count, and a clear-filters action', () => {
    const html = renderResults({
      stateFilter: 'Kerala',
      statusFilter: 'Active',
      activeFilters: [
        { key: 'state', label: 'State: Kerala' },
        { key: 'status', label: 'Status: Active' },
      ],
    })

    expect(html).toContain('Filtered directory')
    expect(html).toContain('29 companies match the selected filters.')
    expect(html).toContain('aria-label="Active filters"')
    expect(html).toContain('State: Kerala')
    expect(html).toContain('Status: Active')
    expect(html).toContain('aria-label="Remove filter: State: Kerala"')
    expect(html).toContain('aria-label="Remove filter: Status: Active"')
    expect(html).toContain('Clear filters')
    expect(countOccurrences(html, '<article')).toBe(12)
    expect(html).toContain('aria-label="Show 12 more companies"')
  })
})

describe('ResultsSection — search results and guidance states', () => {
  it('renders typo-tolerant results with highlighted names and match badges', () => {
    const html = renderResults({ query: 'Chandka Textles' })

    expect(html).toContain('Results for “Chandka Textles”')
    expect(html).toContain('5 companies found for “Chandka Textles”.')
    expect(html).toContain('Ranked by match quality')
    expect(countOccurrences(html, '<article')).toBe(5)
    expect(html).toContain('Current name · Close spelling')
    expect(html).toContain('>Chandika</mark>')
    expect(html).toContain('>Textiles</mark>')
    expect(html).not.toContain('Show 12 more')
  })

  it('renders a previous-name match with the previous name highlighted', () => {
    const html = renderResults({ query: 'Everline Foods' })

    expect(html).toContain('1 company found for “Everline Foods”.')
    expect(countOccurrences(html, '<article')).toBe(1)
    expect(html).toContain('Quillon Agro India Private Limited')
    expect(html).toContain('Formerly')
    expect(html).toContain('>Everline</mark>')
    expect(html).toContain('Previous name · Core name match')
    expect(html).not.toContain('Show 12 more')
  })

  it('renders a CIN search with the matched number highlighted', () => {
    const html = renderResults({ query: '100685' })

    expect(html).toContain('1 company found for “100685”.')
    expect(countOccurrences(html, '<article')).toBe(1)
    expect(html).toContain('Company number · CIN contains')
    expect(html).toContain('>100685</mark>')
    expect(html).toContain('Manthan Logistics Private Limited')
  })

  it('shows a no-results state with recovery actions and examples', () => {
    const html = renderResults({ query: 'xyzzy' })

    expect(html).toContain('No companies found')
    expect(html).toContain('0 companies found for “xyzzy”.')
    expect(html).toContain('A few ways to find it')
    expect(html).toContain('We couldn’t find a company matching “xyzzy”.')
    expect(html).toContain('Clear search')
    expect(html).toContain('Try a real example')
    expect(html).toContain('Bluepeak Infra')
    expect(countOccurrences(html, '<article')).toBe(0)
  })

  it('shows a distinct no-results state when filters are active', () => {
    const html = renderResults({
      query: 'Bluepeak Infra',
      stateFilter: 'Kerala',
      statusFilter: 'Active',
      activeFilters: [
        { key: 'state', label: 'State: Kerala' },
        { key: 'status', label: 'Status: Active' },
      ],
    })

    expect(html).toContain('No companies match these filters')
    expect(html).toContain(
      '0 companies match “Bluepeak Infra” with the selected filters.',
    )
    expect(html).toContain('Nothing matches every filter yet')
    expect(html).toContain(
      'Nothing matches “Bluepeak Infra” with State: Kerala and Status: Active.',
    )
    expect(html).toContain('aria-label="Remove filter: State: Kerala"')
    expect(html).toContain('Clear filters')
    expect(html).toContain('Clear search')
    expect(html).not.toContain('Try a real example')
    expect(countOccurrences(html, '<article')).toBe(0)
  })

  it('shows generic-query guidance with examples instead of results', () => {
    const html = renderResults({ query: 'Private Limited' })

    expect(html).toContain('Search guidance')
    expect(html).toContain('0 results — see the guidance below.')
    expect(html).toContain('Enter a company name or a CIN')
    expect(html).toContain('Try one of these')
    expect(html).toContain('Chandka Textles')
    expect(countOccurrences(html, '<article')).toBe(0)
  })

  it('shows CIN-too-short guidance for a single digit', () => {
    const html = renderResults({ query: '1' })

    expect(html).toContain('Search guidance')
    expect(html).toContain('Keep typing the company number')
    expect(html).toContain('Enter at least 2 characters of a CIN')
    expect(html).toContain('U16488TG1997PTC100685')
    expect(countOccurrences(html, '<article')).toBe(0)
  })

  it('shows invalid overly-long query guidance with a clear-search action', () => {
    const longQuery = 'a'.repeat(101)
    const html = renderResults({ query: longQuery })

    expect(html).toContain('Search guidance')
    expect(html).toContain('That search is a little too long')
    expect(html).toContain('shorten the search to 100 characters or fewer')
    expect(html).toContain('Clear search')
    expect(html).not.toContain('Try one of these')
    expect(countOccurrences(html, '<article')).toBe(0)
  })
})

describe('CompanyDrawer', () => {
  it('renders an accessible dialog with every CSV field for a previous-name match', () => {
    const result = engine.search('Everlyne Foods').results[0]
    const html = renderClean(
      <CompanyDrawer result={result} onClose={noop} />,
    )

    expect(html).toContain('role="dialog"')
    expect(html).toContain('aria-modal="true"')
    expect(html).toContain('aria-labelledby="company-drawer-title"')
    expect(html).toContain('aria-describedby="company-drawer-description"')
    expect(html).toContain('id="company-drawer-title"')
    expect(html).toContain('aria-label="Close company details"')
    expect(html).toContain('Close details')

    expect(result.company.oldName).toBe('Everline Foods Pvt Ltd')
    expect(html).toContain('Quillon Agro India Private Limited')
    expect(html).toContain('Previous name')
    expect(html).toContain('>Everline</mark>')
    expect(html).toContain('>Foods</mark> Pvt Ltd')
    expect(html).toContain('U91543WB1991PTC100411')
    expect(html).toContain('Active')
    expect(html).toContain('West Bengal')
    expect(html).toContain('04 Oct 1991')
    expect(html).toContain('₹4,74,00,000')

    expect(html).toContain('Search match')
    expect(html).toContain('Previous name · Close spelling')
    expect(html).toContain('>Everline</mark>')
    expect(html).toContain('>Foods</mark>')
    expect(html).toContain(
      'aria-label="Copy company number U91543WB1991PTC100411 to clipboard"',
    )
    expect(html).toContain('Shown only as supplied in companies.csv')
    expect(html).toContain('does not add directors, addresses, or other details')
  })

  it('states when no previous name exists and highlights CIN matches', () => {
    const directoryResult = engine.search('').results[0]
    const directoryHtml = renderClean(
      <CompanyDrawer result={directoryResult} onClose={noop} />,
    )

    expect(directoryHtml).toContain('Aarohan Agro Private Limited')
    expect(directoryHtml).toContain('No previous name on record')
    expect(directoryHtml).toContain('20 Jun 2007')
    expect(directoryHtml).toContain('₹1,39,00,000')
    expect(directoryHtml).toContain('Maharashtra')
    expect(directoryHtml).not.toContain('Search match')

    const cinResult = engine.search('100685').results[0]
    const cinHtml = renderClean(
      <CompanyDrawer result={cinResult} onClose={noop} />,
    )

    expect(cinHtml).toContain('Manthan Logistics Private Limited')
    expect(cinHtml).toContain('Company number · CIN contains')
    expect(cinHtml).toContain('>100685</mark>')
  })
})

describe('ErrorPanel', () => {
  it('announces the CSV failure, shows details, and offers retry', () => {
    const html = renderClean(
      <ErrorPanel
        error={{
          message: 'The company data file could not be loaded (HTTP 500).',
          details: [
            { row: 1, message: 'Missing column: state' },
            { row: 2, message: 'Unexpected column: notes' },
          ],
        }}
        onRetry={noop}
      />,
    )

    expect(html).toContain('role="alert"')
    expect(html).toContain('Register unavailable')
    expect(html).toContain('We couldn’t load the company register.')
    expect(html).toContain(
      'The company data file could not be loaded (HTTP 500).',
    )
    expect(html).toContain('Missing column: state')
    expect(html).toContain('Unexpected column: notes')
    expect(html).toContain('Try again')
    expect(html).toContain('No company data is shown until the file loads successfully.')
  })
})
