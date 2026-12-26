import { RefreshCw, TriangleAlert } from 'lucide-react'

/**
 * Fatal CSV load/validation state with a clear retry action. Individual bad
 * rows are handled by the parser and do not trigger this panel.
 */
export default function ErrorPanel({ error, onRetry }) {
  const details = Array.isArray(error?.details) ? error.details.slice(0, 5) : []

  return (
    <div
      role="alert"
      className="overflow-hidden rounded-[1.6rem] border border-rose-900/10 bg-paper shadow-[0_24px_60px_-46px_rgba(10,31,51,0.5)]"
    >
      <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-start sm:gap-6 sm:p-8">
        <span
          className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-rose-50 text-rose-800 ring-1 ring-inset ring-rose-800/10"
          aria-hidden="true"
        >
          <TriangleAlert className="size-5" strokeWidth={2} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[0.64rem] font-bold uppercase tracking-[0.2em] text-rose-800">
            Register unavailable
          </p>
          <h2
            id="results-heading"
            className="mt-2.5 font-display text-[2rem] font-semibold leading-[1.08] tracking-[-0.03em] text-navy-950 sm:text-[2.4rem]"
          >
            We couldn’t load the company register.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-ink-muted">
            {error?.message ??
              'We could not load the company register. Check your connection and try again.'}
          </p>

          {details.length > 0 && (
            <ul className="mt-4 list-disc space-y-1.5 pl-5 text-xs leading-5 text-ink-muted">
              {details.map((detail, index) => (
                <li key={`${detail?.message ?? 'detail'}-${index}`}>
                  {detail?.message ?? String(detail)}
                </li>
              ))}
            </ul>
          )}

          <button
            type="button"
            onClick={onRetry}
            className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-navy-950 px-5 py-3 text-sm font-bold leading-none text-cream-50 transition hover:bg-forest-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-600"
          >
            <RefreshCw className="size-4" strokeWidth={2.3} aria-hidden="true" />
            Try again
          </button>
          <p className="mt-3 text-xs leading-5 text-ink-muted">
            No company data is shown until the file loads successfully.
          </p>
        </div>
      </div>
    </div>
  )
}
