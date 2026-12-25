import {
  CircleCheck,
  Database,
  LoaderCircle,
  RefreshCw,
  TriangleAlert,
} from 'lucide-react'
import { formatNumber } from '../../lib/format.js'

const STATUS_META = {
  loading: {
    label: 'Loading',
    pill: 'bg-cream-100 text-ink-muted',
    dot: 'bg-amber-500',
  },
  success: {
    label: 'Verified',
    pill: 'bg-emerald-50 text-emerald-900',
    dot: 'bg-emerald-500',
  },
  error: {
    label: 'Unavailable',
    pill: 'bg-rose-50 text-rose-900',
    dot: 'bg-rose-500',
  },
}

const FALLBACK_STATUS = {
  label: 'Checking',
  pill: 'bg-cream-100 text-ink-muted',
  dot: 'bg-slate-400',
}

/**
 * The Phase 1 status panel. It turns the data hook's state into a clear
 * loading, error-with-retry, or verified-dataset view.
 */
export default function DataReadiness({
  status,
  companies,
  warnings,
  error,
  onRetry,
}) {
  const statusMeta = STATUS_META[status] ?? FALLBACK_STATUS

  const stats =
    status === 'success'
      ? {
          states: new Set(companies.map((company) => company.state)).size,
          statuses: new Set(companies.map((company) => company.status)).size,
          previousNames: companies.filter(
            (company) => company.oldName !== null,
          ).length,
        }
      : null

  return (
    <aside
      aria-label="Company register status"
      className="relative overflow-hidden rounded-[1.75rem] bg-cream-50 p-6 text-navy-950 shadow-[0_35px_90px_-35px_rgba(0,0,0,0.78)] ring-1 ring-white/25 sm:p-8"
    >
      <div
        className="pointer-events-none absolute -right-16 -top-16 size-44 rounded-full bg-sage-300/40 blur-2xl"
        aria-hidden="true"
      />

      <div className="relative">
        <div className="flex items-center justify-between gap-4">
          <p className="text-[0.64rem] font-bold uppercase tracking-[0.22em] text-forest-700">
            Register status
          </p>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.12em] ${statusMeta.pill}`}
          >
            <span
              className={`size-1.5 rounded-full ${statusMeta.dot}`}
              aria-hidden="true"
            />
            {statusMeta.label}
          </span>
        </div>

        {status === 'loading' && <LoadingState />}
        {status === 'error' && <ErrorState message={error?.message} onRetry={onRetry} />}
        {status === 'success' && (
          <SuccessState
            companies={companies}
            warnings={warnings}
            stats={stats}
          />
        )}
      </div>
    </aside>
  )
}

function LoadingState() {
  return (
    <div role="status" aria-live="polite" className="mt-7">
      <div className="flex items-center gap-3.5">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-forest-700 text-cream-50">
          <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
        </span>
        <div>
          <p className="font-display text-2xl font-semibold leading-tight tracking-[-0.02em]">
            Reading the register…
          </p>
          <p className="mt-1 text-sm text-ink-muted">
            Fetching companies.csv and checking every row.
          </p>
        </div>
      </div>

      <div className="mt-8 space-y-3" aria-hidden="true">
        <div className="h-12 w-36 animate-pulse rounded-xl bg-cream-200" />
        <div className="h-3 w-full animate-pulse rounded-full bg-cream-200" />
        <div className="h-3 w-2/3 animate-pulse rounded-full bg-cream-200" />
      </div>

      <div
        className="mt-8 grid grid-cols-3 gap-3 border-t border-line pt-5"
        aria-hidden="true"
      >
        {[0, 1, 2].map((item) => (
          <div key={item}>
            <div className="h-2.5 w-12 animate-pulse rounded-full bg-cream-200" />
            <div className="mt-3 h-6 w-8 animate-pulse rounded-lg bg-cream-200" />
          </div>
        ))}
      </div>
    </div>
  )
}

function ErrorState({ message, onRetry }) {
  return (
    <div role="alert" className="mt-7">
      <span className="flex size-12 items-center justify-center rounded-2xl bg-rose-100 text-rose-700">
        <TriangleAlert className="size-5" aria-hidden="true" />
      </span>

      <h2 className="mt-5 font-display text-[1.75rem] font-semibold leading-tight tracking-[-0.025em]">
        We couldn&rsquo;t load the register.
      </h2>
      <p className="mt-3 text-sm leading-6 text-ink-muted">
        {message ??
          'The company data file could not be loaded. Please try again.'}
      </p>

      <button
        type="button"
        onClick={onRetry}
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest-700 px-5 py-3 text-sm font-bold text-cream-50 shadow-[0_14px_30px_-14px_rgba(20,83,45,0.9)] transition duration-200 hover:-translate-y-0.5 hover:bg-forest-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest-600 active:translate-y-0"
      >
        <RefreshCw className="size-4" aria-hidden="true" />
        Try again
      </button>

      <p className="mt-4 text-xs leading-5 text-ink-muted">
        No placeholder records are shown. Retrying loads{' '}
        <code className="font-mono text-[0.72rem] text-ink">companies.csv</code>{' '}
        again.
      </p>
    </div>
  )
}

function SuccessState({ companies, warnings, stats }) {
  return (
    <div aria-live="polite" className="mt-6">
      <div className="flex items-start justify-between gap-6">
        <div>
          <p className="font-display text-[4.5rem] font-semibold leading-[0.86] tracking-[-0.055em] text-navy-950">
            {formatNumber(companies.length)}
          </p>
          <p className="mt-4 text-sm font-medium leading-5 text-ink-muted">
            company records ready to browse
          </p>
        </div>
        <span
          className="mt-1 flex size-12 shrink-0 items-center justify-center rounded-2xl bg-forest-700 text-cream-50 shadow-[0_16px_32px_-16px_rgba(20,83,45,0.95)]"
          aria-hidden="true"
        >
          <Database className="size-5" />
        </span>
      </div>

      <dl className="mt-7 grid grid-cols-3 divide-x divide-line border-y border-line">
        <Stat label="States" value={stats.states} />
        <Stat label="Statuses" value={stats.statuses} />
        <Stat label="Old names" value={stats.previousNames} />
      </dl>

      <div className="mt-5 space-y-3">
        {warnings.length === 0 ? (
          <p className="flex items-start gap-2.5 text-sm leading-5 text-forest-800">
            <CircleCheck
              className="mt-0.5 size-4 shrink-0"
              aria-hidden="true"
            />
            <span>
              All {formatNumber(companies.length)} rows passed validation
              checks.
            </span>
          </p>
        ) : (
          <p className="flex items-start gap-2.5 text-sm leading-5 text-amber-900">
            <TriangleAlert
              className="mt-0.5 size-4 shrink-0"
              aria-hidden="true"
            />
            <span>
              {formatNumber(warnings.length)} invalid{' '}
              {warnings.length === 1 ? 'row was' : 'rows were'} skipped during
              import. Valid rows are still available.
            </span>
          </p>
        )}

        <p className="flex items-start gap-2.5 text-xs leading-5 text-ink-muted">
          <span
            className="mt-[0.42rem] size-1.5 shrink-0 rounded-full bg-gold-400"
            aria-hidden="true"
          />
          <span>
            Data layer verified. Search, filters, and the full directory arrive
            in Phase 2.
          </span>
        </p>
      </div>
    </div>
  )
}

function Stat({ label, value }) {
  return (
    <div className="px-3 py-4 first:pl-0 last:pr-0 sm:px-5">
      <dt className="text-[0.6rem] font-bold uppercase tracking-[0.14em] text-ink-muted">
        {label}
      </dt>
      <dd className="mt-1.5 font-display text-2xl font-semibold leading-none text-navy-950">
        {formatNumber(value)}
      </dd>
    </div>
  )
}
