import { Search, X } from 'lucide-react'
import ExampleChips from '../ui/ExampleChips.jsx'
import FilterSelect from '../ui/FilterSelect.jsx'

/**
 * The main search form: a large company search field, state and status
 * filters, and real example searches. Everything is a native, labelled
 * control so keyboard and screen-reader use is predictable.
 */
export default function SearchPanel({
  query,
  onQueryChange,
  onClearQuery,
  stateFilter,
  onStateFilterChange,
  statusFilter,
  onStatusFilterChange,
  stateOptions,
  statusOptions,
  onExample,
  disabled = false,
  inputRef,
}) {
  return (
    <form
      role="search"
      aria-label="Company search"
      onSubmit={(event) => event.preventDefault()}
      className="relative rounded-[1.75rem] border border-white/70 bg-paper p-3.5 text-navy-950 shadow-[0_30px_80px_-30px_rgba(2,12,22,0.9)] sm:p-5"
    >
      <div className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_11rem_12rem] xl:items-end xl:gap-4">
        <div className="min-w-0 sm:col-span-2 xl:col-span-1">
          <label
            htmlFor="company-search"
            className="mb-2 block text-[0.64rem] font-bold uppercase tracking-[0.18em] text-ink-muted"
          >
            Search the register
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 size-[1.15rem] -translate-y-1/2 text-forest-700"
              strokeWidth={2.2}
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              id="company-search"
              name="company-search"
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              disabled={disabled}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck="false"
              enterKeyHint="search"
              placeholder="Search name or CIN"
              aria-describedby="company-search-hint"
              className="h-14 w-full rounded-xl border border-line bg-cream-50/70 pl-11 pr-12 text-[0.95rem] font-semibold text-navy-950 outline-none transition placeholder:font-medium placeholder:text-ink-muted/75 focus:border-forest-600 focus:bg-white focus:ring-4 focus:ring-forest-600/15 disabled:cursor-not-allowed disabled:opacity-60 sm:text-base [&::-webkit-search-cancel-button]:appearance-none"
            />
            {query.length > 0 && !disabled && (
              <button
                type="button"
                onClick={onClearQuery}
                aria-label="Clear search"
                className="absolute right-1.5 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-lg text-ink-muted transition hover:bg-cream-100 hover:text-navy-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-600"
              >
                <X className="size-4" strokeWidth={2.4} aria-hidden="true" />
              </button>
            )}
          </div>
          <p id="company-search-hint" className="sr-only">
            Search by current company name, former company name, or company
            number (CIN). Results update as you type.
          </p>
        </div>

        <FilterSelect
          id="state-filter"
          label="State"
          value={stateFilter}
          onChange={onStateFilterChange}
          options={stateOptions}
          allLabel="All states"
          disabled={disabled}
        />
        <FilterSelect
          id="status-filter"
          label="Status"
          value={statusFilter}
          onChange={onStatusFilterChange}
          options={statusOptions}
          allLabel="All statuses"
          disabled={disabled}
        />
      </div>

      <div className="mt-4 flex flex-col gap-2.5 border-t border-line/80 pt-3.5 sm:flex-row sm:items-center sm:gap-3">
        <span className="shrink-0 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-ink-muted">
          Try a search
        </span>
        <ExampleChips onExample={onExample} disabled={disabled} />
      </div>
    </form>
  )
}
