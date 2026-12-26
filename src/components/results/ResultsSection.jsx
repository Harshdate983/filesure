import { useEffect, useRef } from 'react'
import {
  ArrowDownWideNarrow,
  ChevronDown,
  Hash,
  Info,
  RotateCcw,
  Search,
  TriangleAlert,
  X,
} from 'lucide-react'
import { formatNumber } from '../../lib/format.js'
import {
  INITIAL_VISIBLE_RESULTS,
  RESULTS_PAGE_SIZE,
} from '../../lib/pagination.js'
import { MAX_QUERY_LENGTH } from '../../lib/search.js'
import ExampleChips from '../ui/ExampleChips.jsx'
import ResultCard from './ResultCard.jsx'

const NOTICE_COPY = Object.freeze({
  'generic-query': {
    title: 'Enter a company name or a CIN',
    body: 'Use at least one real company-name word, or enter a company number. You can search current names, former names, and CIN fragments.',
    icon: Info,
    showExamples: true,
  },
  'cin-too-short': {
    title: 'Keep typing the company number',
    body: 'Enter at least 2 characters of a CIN, or paste the full 21-character number. A complete CIN looks like U16488TG1997PTC100685.',
    icon: Hash,
    showExamples: true,
  },
  'query-too-long': {
    title: 'That search is a little too long',
    body: `Please shorten the search to ${MAX_QUERY_LENGTH} characters or fewer. Company names and CINs are much shorter than that.`,
    icon: TriangleAlert,
    showExamples: false,
  },
})

const PRIMARY_ACTION =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-navy-950 px-5 py-2.5 text-xs font-bold leading-none text-cream-50 transition hover:bg-forest-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-600'

const SECONDARY_ACTION =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line bg-paper px-5 py-2.5 text-xs font-bold leading-none text-navy-950 transition hover:border-forest-600/30 hover:bg-sage-100 hover:text-forest-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-600'

function companyCountLabel(count) {
  return `${formatNumber(count)} ${count === 1 ? 'company' : 'companies'}`
}

function getHeading({ notice, isDirectory, hasFilters, hasResults, query }) {
  if (notice) return 'Search guidance'

  if (isDirectory) {
    return hasFilters ? 'Filtered directory' : 'Company directory'
  }

  if (!hasResults) {
    return hasFilters
      ? 'No companies match these filters'
      : 'No companies found'
  }

  return `Results for “${query}”`
}

function getSummary({ notice, isDirectory, hasFilters, total, query }) {
  if (notice) return '0 results — see the guidance below.'

  if (isDirectory) {
    if (hasFilters) {
      return total === 1
        ? '1 company matches the selected filter.'
        : `${companyCountLabel(total)} match the selected filters.`
    }
    return `${companyCountLabel(total)} in the register.`
  }

  if (total === 0) {
    return hasFilters
      ? `0 companies match “${query}” with the selected filters.`
      : `0 companies found for “${query}”.`
  }

  return `${companyCountLabel(total)} found for “${query}”.`
}

function MessagePanel({ icon: Icon, title, body, children }) {
  return (
    <div className="overflow-hidden rounded-[1.55rem] border border-line/90 bg-paper shadow-[0_24px_60px_-46px_rgba(10,31,51,0.5)]">
      <div className="relative flex flex-col gap-5 p-6 sm:flex-row sm:items-start sm:gap-6 sm:p-8">
        <span
          className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-sage-100 text-forest-700 ring-1 ring-inset ring-forest-700/10"
          aria-hidden="true"
        >
          <Icon className="size-5" strokeWidth={2} />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="break-words font-display text-[1.65rem] font-semibold leading-[1.12] tracking-[-0.025em] text-navy-950 sm:text-[1.9rem]">
            {title}
          </h3>
          <p className="mt-2.5 max-w-2xl text-sm leading-6 text-ink-muted">
            {body}
          </p>
          {children}
        </div>
      </div>
    </div>
  )
}

/**
 * The success-state results area: heading, live result count, active filter
 * chips, notice/empty guidance, result cards, and the Show More control.
 */
export default function ResultsSection({
  response,
  query,
  activeFilters,
  visibleCount,
  onShowMore,
  onClearFilters,
  onRemoveFilter,
  onClearSearch,
  onExample,
  onViewDetails,
}) {
  const headingRef = useRef(null)
  const endNoteRef = useRef(null)
  const shouldFocusEndRef = useRef(false)

  const { mode, results, total, notice } = response
  const trimmedQuery = query.trim()
  const isDirectory = mode === 'directory'
  const hasFilters = activeFilters.length > 0
  const hasResults = total > 0

  const filterSummary = activeFilters.map((filter) => filter.label).join(' and ')
  const heading = getHeading({
    notice,
    isDirectory,
    hasFilters,
    hasResults,
    query: trimmedQuery,
  })
  const summary = getSummary({
    notice,
    isDirectory,
    hasFilters,
    total,
    query: trimmedQuery,
  })

  const visibleResults = results.slice(0, visibleCount)
  const remaining = Math.max(0, total - visibleResults.length)
  const nextCount = Math.min(RESULTS_PAGE_SIZE, remaining)
  const showFooter = hasResults && total > INITIAL_VISIBLE_RESULTS

  function focusHeading() {
    headingRef.current?.focus()
  }

  function handleClearFilters() {
    onClearFilters()
    focusHeading()
  }

  function handleRemoveFilter(key) {
    onRemoveFilter(key)
    focusHeading()
  }

  const noticeCopy = notice
    ? (NOTICE_COPY[notice.code] ?? {
        title: 'Let’s refine that search',
        body: notice.message,
        icon: Info,
        showExamples: true,
      })
    : null

  const hasMore = remaining > 0
  const isAtEnd =
    hasResults && !hasMore && total > INITIAL_VISIBLE_RESULTS

  // When a Show More click reveals the last page, the button disappears.
  // Move focus to the end note so keyboard focus is not dropped onto <body>.
  useEffect(() => {
    if (shouldFocusEndRef.current && isAtEnd) {
      shouldFocusEndRef.current = false
      endNoteRef.current?.focus()
    }
  }, [isAtEnd])

  function handleShowMore() {
    shouldFocusEndRef.current = true
    onShowMore()
  }

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
        <div className="min-w-0">
          <p className="text-[0.64rem] font-bold uppercase tracking-[0.22em] text-forest-700">
            {notice
              ? 'A quick tip'
              : isDirectory
                ? 'Browse the register'
                : 'Search results'}
          </p>
          <h2
            ref={headingRef}
            id="results-heading"
            tabIndex={-1}
            className="mt-2.5 break-words font-display text-[2.1rem] font-semibold leading-[1.06] tracking-[-0.03em] text-navy-950 outline-none sm:text-[2.65rem]"
          >
            {heading}
          </h2>
          <p
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="mt-3 text-sm font-semibold leading-6 text-ink-muted"
          >
            {summary}
          </p>
        </div>

        {hasResults && (
          <p className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-line bg-paper/75 px-3.5 py-2 text-[0.68rem] font-bold leading-none text-ink-muted">
            <ArrowDownWideNarrow
              className="size-3.5 text-forest-700"
              strokeWidth={2.2}
              aria-hidden="true"
            />
            {isDirectory
              ? 'Active first, then A–Z'
              : 'Ranked by match quality'}
          </p>
        )}
      </div>

      {hasFilters && (
        <div
          className="mt-5 flex flex-col gap-3 rounded-2xl border border-line/80 bg-paper/70 p-3.5 sm:flex-row sm:items-center sm:justify-between"
          aria-label="Active filters"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ink-muted">
              Active filters
            </span>
            {activeFilters.map((filter) => (
              <button
                key={filter.key}
                type="button"
                onClick={() => handleRemoveFilter(filter.key)}
                aria-label={`Remove filter: ${filter.label}`}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-forest-700/20 bg-sage-100 px-3 py-2 text-xs font-bold leading-none text-forest-800 transition hover:border-forest-700/40 hover:bg-sage-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-600"
              >
                {filter.label}
                <X className="size-3.5" strokeWidth={2.4} aria-hidden="true" />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={handleClearFilters}
            className="inline-flex min-h-10 items-center justify-center gap-2 self-start rounded-full px-3 py-2 text-xs font-bold leading-none text-forest-800 underline decoration-forest-700/30 underline-offset-4 transition hover:bg-sage-100 hover:decoration-forest-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-600 sm:self-auto"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            Clear filters
          </button>
        </div>
      )}

      {notice && noticeCopy && (
        <div className="mt-8">
          <MessagePanel
            icon={noticeCopy.icon}
            title={noticeCopy.title}
            body={noticeCopy.body}
          >
            {notice.code === 'query-too-long' ? (
              trimmedQuery.length > 0 && (
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={onClearSearch}
                    className={PRIMARY_ACTION}
                  >
                    <X className="size-3.5" aria-hidden="true" />
                    Clear search
                  </button>
                </div>
              )
            ) : noticeCopy.showExamples ? (
              <div className="mt-5 border-t border-line/70 pt-4">
                <p className="mb-2.5 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ink-muted">
                  Try one of these
                </p>
                <ExampleChips onExample={onExample} />
              </div>
            ) : null}
          </MessagePanel>
        </div>
      )}

      {!notice && !hasResults && (
        <div className="mt-8">
          {hasFilters ? (
            <MessagePanel
              icon={Search}
              title="Nothing matches every filter yet"
              body={
                trimmedQuery.length > 0
                  ? `Nothing matches “${trimmedQuery}” with ${filterSummary}. Remove a filter, or try a different search.`
                  : `No companies in the directory match ${filterSummary}. Remove a filter to see more records.`
              }
            >
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className={PRIMARY_ACTION}
                >
                  <RotateCcw className="size-3.5" aria-hidden="true" />
                  Clear filters
                </button>
                {trimmedQuery.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearSearch}
                    className={SECONDARY_ACTION}
                  >
                    <X className="size-3.5" aria-hidden="true" />
                    Clear search
                  </button>
                )}
              </div>
            </MessagePanel>
          ) : (
            <MessagePanel
              icon={Search}
              title="A few ways to find it"
              body={`We couldn’t find a company matching “${trimmedQuery}”. Check the spelling, try a former company name, or search by CIN.`}
            >
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onClearSearch}
                  className={PRIMARY_ACTION}
                >
                  <X className="size-3.5" aria-hidden="true" />
                  Clear search
                </button>
              </div>
              <div className="mt-5 border-t border-line/70 pt-4">
                <p className="mb-2.5 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ink-muted">
                  Try a real example
                </p>
                <ExampleChips onExample={onExample} />
              </div>
            </MessagePanel>
          )}
        </div>
      )}

      {hasResults && (
        <>
          <div className="mt-8 grid gap-4 lg:grid-cols-2 lg:gap-5">
            {visibleResults.map((result) => (
              <ResultCard
                key={result.company.companyNumber}
                result={result}
                onViewDetails={onViewDetails}
              />
            ))}
          </div>

          {showFooter && (
            <div className="mt-9 flex flex-col items-center gap-4 border-t border-line/80 pt-8">
              <p className="text-xs font-semibold text-ink-muted">
                Showing{' '}
                <span className="text-navy-950">
                  {formatNumber(visibleResults.length)}
                </span>{' '}
                of {formatNumber(total)}{' '}
                {total === 1 ? 'company' : 'companies'}
              </p>
              {hasMore ? (
                <button
                  type="button"
                  onClick={handleShowMore}
                  aria-label={`Show ${formatNumber(nextCount)} more ${
                    nextCount === 1 ? 'company' : 'companies'
                  }`}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-navy-950 px-6 py-3 text-sm font-bold leading-none text-cream-50 shadow-[0_20px_40px_-24px_rgba(10,31,51,0.8)] transition hover:-translate-y-0.5 hover:bg-forest-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-600"
                >
                  Show {formatNumber(nextCount)} more
                  <ChevronDown
                    className="size-4"
                    strokeWidth={2.4}
                    aria-hidden="true"
                  />
                </button>
              ) : (
                <p
                  ref={endNoteRef}
                  tabIndex={-1}
                  className="rounded-lg px-2 py-1 text-xs font-semibold text-ink-muted outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-600"
                >
                  You’ve reached the end of the results.
                </p>
              )}
            </div>
          )}
        </>
      )}
    </div>
  )
}
