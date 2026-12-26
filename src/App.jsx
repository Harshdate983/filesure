import { useCallback, useMemo, useRef, useState } from 'react'
import CompanyDrawer from './components/details/CompanyDrawer.jsx'
import Hero from './components/hero/Hero.jsx'
import SiteFooter from './components/layout/SiteFooter.jsx'
import ResultsSection from './components/results/ResultsSection.jsx'
import SearchPanel from './components/search/SearchPanel.jsx'
import ErrorPanel from './components/states/ErrorPanel.jsx'
import LoadingPanel from './components/states/LoadingPanel.jsx'
import { useCompanies } from './hooks/useCompanies.js'
import { COMPANY_STATUSES } from './lib/constants.js'
import {
  INITIAL_VISIBLE_RESULTS,
  getNextVisibleCount,
} from './lib/pagination.js'
import { createSearchEngine } from './lib/search.js'

const ALL = 'all'

/**
 * FileSure application shell.
 *
 * The CSV hook stays in charge of loading/error/retry. The approved search
 * engine is built once per successful dataset and reused for every query,
 * filter change, and Show More click.
 */
export default function App() {
  const { status, companies, error, retry } = useCompanies()

  const [query, setQuery] = useState('')
  const [stateFilter, setStateFilter] = useState(ALL)
  const [statusFilter, setStatusFilter] = useState(ALL)
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_RESULTS)
  const [activeDrawer, setActiveDrawer] = useState(null)

  const searchInputRef = useRef(null)

  const isReady = status === 'success'

  const engine = useMemo(
    () => (isReady ? createSearchEngine(companies) : null),
    [isReady, companies],
  )

  const stateOptions = useMemo(
    () =>
      [...new Set(companies.map((company) => company.state))].sort((a, b) =>
        a.localeCompare(b),
      ),
    [companies],
  )

  const statusOptions = useMemo(() => {
    if (companies.length === 0) return COMPANY_STATUSES
    const presentStatuses = new Set(
      companies.map((company) => company.status),
    )
    return COMPANY_STATUSES.filter((item) => presentStatuses.has(item))
  }, [companies])

  const stats = useMemo(() => {
    let activeCount = 0
    let formerNameCount = 0

    for (const company of companies) {
      if (company.status === 'Active') activeCount += 1
      if (company.oldName) formerNameCount += 1
    }

    return {
      companyCount: companies.length,
      stateCount: stateOptions.length,
      activeCount,
      formerNameCount,
    }
  }, [companies, stateOptions.length])

  const response = useMemo(() => {
    if (!engine) return null
    return engine.search(query, { state: stateFilter, status: statusFilter })
  }, [engine, query, stateFilter, statusFilter])

  const activeFilters = useMemo(() => {
    const filters = []

    if (stateFilter !== ALL) {
      filters.push({ key: 'state', label: `State: ${stateFilter}` })
    }
    if (statusFilter !== ALL) {
      filters.push({ key: 'status', label: `Status: ${statusFilter}` })
    }

    return filters
  }, [stateFilter, statusFilter])

  const resetPaging = useCallback(() => {
    setVisibleCount(INITIAL_VISIBLE_RESULTS)
  }, [])

  const handleQueryChange = useCallback(
    (value) => {
      setQuery(value)
      resetPaging()
    },
    [resetPaging],
  )

  const focusSearch = useCallback(() => {
    searchInputRef.current?.focus()
  }, [])

  const handleClearQuery = useCallback(() => {
    setQuery('')
    resetPaging()
    focusSearch()
  }, [focusSearch, resetPaging])

  const handleExample = useCallback(
    (value) => {
      setQuery(value)
      resetPaging()
      focusSearch()
    },
    [focusSearch, resetPaging],
  )

  const handleStateFilterChange = useCallback(
    (value) => {
      setStateFilter(value)
      resetPaging()
    },
    [resetPaging],
  )

  const handleStatusFilterChange = useCallback(
    (value) => {
      setStatusFilter(value)
      resetPaging()
    },
    [resetPaging],
  )

  const handleClearFilters = useCallback(() => {
    setStateFilter(ALL)
    setStatusFilter(ALL)
    resetPaging()
  }, [resetPaging])

  const handleRemoveFilter = useCallback(
    (key) => {
      if (key === 'state') setStateFilter(ALL)
      if (key === 'status') setStatusFilter(ALL)
      resetPaging()
    },
    [resetPaging],
  )

  const handleShowMore = useCallback(() => {
    setVisibleCount((currentCount) =>
      response
        ? getNextVisibleCount(currentCount, response.total)
        : currentCount,
    )
  }, [response])

  const handleViewDetails = useCallback((result, triggerElement) => {
    setActiveDrawer({ result, trigger: triggerElement })
  }, [])

  const handleCloseDrawer = useCallback(() => {
    setActiveDrawer(null)
  }, [])

  const handleRetry = useCallback(() => {
    resetPaging()
    retry()
  }, [resetPaging, retry])

  return (
    <div className="min-h-screen bg-cream-50 text-navy-950">
      <a
        href="#results"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-paper focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-navy-950 focus:shadow-xl focus:outline-2 focus:outline-offset-2 focus:outline-forest-600"
      >
        Skip to search results
      </a>

      <Hero
        status={status}
        companyCount={stats.companyCount}
        stateCount={stats.stateCount}
        activeCount={stats.activeCount}
        formerNameCount={stats.formerNameCount}
      >
        <SearchPanel
          query={query}
          onQueryChange={handleQueryChange}
          onClearQuery={handleClearQuery}
          stateFilter={stateFilter}
          onStateFilterChange={handleStateFilterChange}
          statusFilter={statusFilter}
          onStatusFilterChange={handleStatusFilterChange}
          stateOptions={stateOptions}
          statusOptions={statusOptions}
          onExample={handleExample}
          disabled={!isReady}
          inputRef={searchInputRef}
        />
      </Hero>

      <main
        id="results"
        tabIndex={-1}
        className="results-backdrop relative outline-none"
      >
        <section
          aria-labelledby="results-heading"
          className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-10"
        >
          {status === 'loading' && <LoadingPanel />}

          {status === 'error' && (
            <ErrorPanel error={error} onRetry={handleRetry} />
          )}

          {isReady && response && (
            <ResultsSection
              response={response}
              query={query}
              activeFilters={activeFilters}
              visibleCount={visibleCount}
              onShowMore={handleShowMore}
              onClearFilters={handleClearFilters}
              onRemoveFilter={handleRemoveFilter}
              onClearSearch={handleClearQuery}
              onExample={handleExample}
              onViewDetails={handleViewDetails}
            />
          )}
        </section>
      </main>

      <SiteFooter
        companyCount={isReady ? stats.companyCount : null}
        stateCount={isReady ? stats.stateCount : null}
      />

      {activeDrawer && (
        <CompanyDrawer
          result={activeDrawer.result}
          onClose={handleCloseDrawer}
          returnFocusTo={activeDrawer.trigger}
        />
      )}
    </div>
  )
}
