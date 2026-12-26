/**
 * Initial loading state. Mirrors the result-card grid so the page keeps its
 * shape while companies.csv is fetched and validated.
 */
export default function LoadingPanel() {
  return (
    <div aria-busy="true">
      <p className="text-[0.64rem] font-bold uppercase tracking-[0.22em] text-forest-700">
        Loading the register
      </p>
      <h2
        id="results-heading"
        className="mt-2.5 font-display text-[2.1rem] font-semibold leading-[1.06] tracking-[-0.03em] text-navy-950 sm:text-[2.65rem]"
      >
        Gathering company records…
      </h2>
      <p
        role="status"
        aria-live="polite"
        className="mt-3 text-sm font-semibold leading-6 text-ink-muted"
      >
        Loading companies.csv. Search and filters will be ready in a moment.
      </p>

      <div
        className="mt-8 grid gap-4 lg:grid-cols-2 lg:gap-5"
        aria-hidden="true"
      >
        {[0, 1, 2, 3].map((item) => (
          <div
            key={item}
            className="rounded-[1.45rem] border border-line/80 bg-paper p-5 shadow-[0_20px_50px_-42px_rgba(10,31,51,0.5)] sm:p-6"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="h-6 w-20 animate-pulse rounded-full bg-cream-100" />
              <div className="h-6 w-32 animate-pulse rounded-full bg-cream-100" />
            </div>
            <div className="mt-5 h-7 w-4/5 animate-pulse rounded-lg bg-cream-100" />
            <div className="mt-2.5 h-7 w-1/2 animate-pulse rounded-lg bg-cream-100" />
            <div className="mt-6 h-14 w-full animate-pulse rounded-xl bg-cream-100" />
            <div className="mt-5 grid grid-cols-3 gap-4 border-t border-line/70 pt-4">
              <div className="h-10 animate-pulse rounded-lg bg-cream-100" />
              <div className="h-10 animate-pulse rounded-lg bg-cream-100" />
              <div className="h-10 animate-pulse rounded-lg bg-cream-100" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
