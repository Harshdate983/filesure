import {
  formatIncorporationDate,
  formatIndianRupees,
} from '../../lib/format.js'
import StatusBadge from '../ui/StatusBadge.jsx'

/**
 * A Phase 1 proof that real CSV rows flow all the way through formatting and
 * into the UI. The full searchable directory and final result cards replace
 * this preview in later phases.
 */
export default function RecordPreview({ companies }) {
  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-line bg-paper shadow-[0_28px_70px_-48px_rgba(7,24,39,0.55)]">
      <div className="hidden grid-cols-[minmax(0,1.55fr)_minmax(0,0.8fr)_minmax(0,0.65fr)] gap-6 border-b border-line bg-cream-100/70 px-6 py-3.5 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-ink-muted lg:grid">
        <span>Company</span>
        <span>Registration</span>
        <span className="text-right">Paid-up capital</span>
      </div>

      <ul className="divide-y divide-line">
        {companies.map((company) => (
          <li
            key={company.companyNumber}
            className="grid gap-4 px-5 py-6 sm:px-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,0.8fr)_minmax(0,0.65fr)] lg:items-center lg:gap-6"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <h3 className="font-display text-[1.15rem] font-semibold leading-snug tracking-[-0.015em] text-navy-950">
                  {company.name}
                </h3>
                <StatusBadge status={company.status} />
              </div>

              <p className="mt-2 break-all font-mono text-[0.72rem] leading-5 tracking-[-0.01em] text-ink-muted">
                {company.companyNumber}
              </p>

              {company.oldName && (
                <p className="mt-2.5 text-xs leading-5 text-ink-muted">
                  Previously known as{' '}
                  <span className="font-semibold text-ink">
                    {company.oldName}
                  </span>
                </p>
              )}
            </div>

            <dl className="flex flex-wrap gap-x-5 gap-y-1 text-sm lg:block lg:space-y-1.5">
              <div className="flex gap-1.5">
                <dt className="text-ink-muted lg:sr-only">State:</dt>
                <dd className="font-semibold text-ink">{company.state}</dd>
              </div>
              <div className="flex gap-1.5">
                <dt className="text-ink-muted lg:sr-only">Incorporated:</dt>
                <dd className="text-ink-muted">
                  {formatIncorporationDate(company.incorporated)}
                </dd>
              </div>
            </dl>

            <div className="flex items-baseline justify-between gap-3 border-t border-line/80 pt-4 lg:block lg:border-0 lg:pt-0 lg:text-right">
              <span className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ink-muted lg:hidden">
                Paid-up capital
              </span>
              <div>
                <p className="text-base font-bold tabular-nums tracking-[-0.01em] text-navy-950">
                  {formatIndianRupees(company.paidUpCapitalInr)}
                </p>
                <p className="mt-0.5 hidden text-xs text-ink-muted lg:block">
                  Paid-up capital
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
