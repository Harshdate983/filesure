import {
  ArrowUpRight,
  CalendarDays,
  History,
  IndianRupee,
  MapPin,
} from 'lucide-react'
import {
  formatIncorporationDate,
  formatIndianRupees,
} from '../../lib/format.js'
import { getMatchMeta } from '../../lib/resultLabels.js'
import CopyButton from '../ui/CopyButton.jsx'
import HighlightedText from '../ui/HighlightedText.jsx'
import StatusBadge from '../ui/StatusBadge.jsx'

function Fact({ icon: Icon, label, value, className = '' }) {
  return (
    <div className={`min-w-0 ${className}`}>
      <dt className="flex items-center gap-1.5 text-[0.6rem] font-bold uppercase tracking-[0.15em] text-ink-muted">
        <Icon className="size-3.5 shrink-0 text-forest-700/80" aria-hidden="true" />
        {label}
      </dt>
      <dd className="mt-1.5 text-[0.82rem] font-bold leading-snug text-navy-950">
        {value}
      </dd>
    </div>
  )
}

/**
 * One premium company result card. It shows only CSV-backed facts, places the
 * engine's highlight ranges inside <mark> elements, and exposes two separate
 * actions: copy the CIN and open the full details drawer.
 */
export default function ResultCard({ result, onViewDetails }) {
  const { company } = result
  const matchMeta = getMatchMeta(result)
  const highlight = result.highlight

  const nameRanges = highlight?.field === 'name' ? highlight.ranges : []
  const oldNameRanges =
    highlight?.field === 'oldName' ? highlight.ranges : []
  const cinRanges =
    highlight?.field === 'companyNumber' ? highlight.ranges : []

  const nameId = `company-${company.companyNumber}-name`

  return (
    <article
      aria-labelledby={nameId}
      className="group relative flex min-w-0 flex-col rounded-[1.45rem] border border-line/90 bg-paper p-5 shadow-[0_20px_50px_-42px_rgba(10,31,51,0.5)] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-forest-600/30 hover:shadow-[0_28px_60px_-40px_rgba(10,31,51,0.45)] sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <StatusBadge status={company.status} />
        {matchMeta && (
          <span className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-forest-700/15 bg-sage-100/80 px-2.5 py-1 text-[0.64rem] font-bold leading-none text-forest-800">
            <span
              className="size-1.5 shrink-0 rounded-full bg-forest-600"
              aria-hidden="true"
            />
            <span>{matchMeta.badgeLabel}</span>
          </span>
        )}
      </div>

      <h3
        id={nameId}
        className="mt-4 break-words font-display text-[1.42rem] font-semibold leading-[1.16] tracking-[-0.025em] text-navy-950 sm:text-[1.55rem]"
      >
        <HighlightedText text={company.name} ranges={nameRanges} />
      </h3>

      {company.oldName && (
        <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-line/70 bg-cream-50/80 px-3 py-2.5">
          <History
            className="mt-0.5 size-3.5 shrink-0 text-ink-muted"
            aria-hidden="true"
          />
          <p className="min-w-0 break-words text-[0.82rem] font-semibold leading-5 text-navy-900">
            <span className="mr-1.5 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-ink-muted">
              Formerly
            </span>{' '}
            <HighlightedText text={company.oldName} ranges={oldNameRanges} />
          </p>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-line/80 bg-cream-50/70 px-3 py-2.5 sm:flex-nowrap">
        <div className="min-w-0">
          <p className="text-[0.58rem] font-bold uppercase tracking-[0.16em] text-ink-muted">
            Company number (CIN)
          </p>
          <p className="mt-1 break-all font-mono text-[0.78rem] font-semibold leading-5 tracking-[-0.01em] text-navy-950 sm:text-[0.82rem]">
            <HighlightedText text={company.companyNumber} ranges={cinRanges} />
          </p>
        </div>
        <CopyButton value={company.companyNumber} />
      </div>

      <dl className="mb-5 mt-5 grid flex-1 grid-cols-2 gap-x-4 gap-y-4 border-t border-line/70 pt-4 sm:grid-cols-3">
        <Fact icon={MapPin} label="State" value={company.state} />
        <Fact
          icon={CalendarDays}
          label="Incorporated"
          value={formatIncorporationDate(company.incorporated)}
        />
        <Fact
          icon={IndianRupee}
          label="Paid-up capital"
          value={formatIndianRupees(company.paidUpCapitalInr)}
          className="col-span-2 sm:col-span-1"
        />
      </dl>

      <div className="mt-auto flex items-center justify-end border-t border-line/70 pt-4">
        <button
          type="button"
          onClick={(event) => onViewDetails(result, event.currentTarget)}
          aria-label={`View details for ${company.name}`}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-navy-950 px-4 py-2.5 text-xs font-bold leading-none text-cream-50 transition hover:bg-forest-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-600"
        >
          View details
          <ArrowUpRight
            className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={2.4}
            aria-hidden="true"
          />
        </button>
      </div>
    </article>
  )
}
