import { formatNumber } from '../../lib/format.js'

export default function SiteFooter({ companyCount = null, stateCount = null }) {
  const hasStats =
    typeof companyCount === 'number' && typeof stateCount === 'number'

  return (
    <footer className="border-t border-line bg-cream-100/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-7 text-xs leading-5 text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6 lg:px-10">
        <p>
          <span className="font-display text-sm font-semibold text-navy-950">
            FileSure
          </span>
          <span className="mx-2 text-line" aria-hidden="true">
            /
          </span>
          Company information is shown only as supplied in{' '}
          <span className="font-mono text-[0.7rem] text-ink">companies.csv</span>.
        </p>
        <p className="shrink-0 font-semibold text-ink/70">
          {hasStats
            ? `${formatNumber(companyCount)} records · ${formatNumber(stateCount)} states`
            : 'India company register'}
        </p>
      </div>
    </footer>
  )
}
