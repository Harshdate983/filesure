const STATUS_STYLES = {
  Active: {
    badge: 'bg-emerald-50 text-emerald-900 ring-emerald-700/15',
    dot: 'bg-emerald-500',
  },
  Amalgamated: {
    badge: 'bg-sky-50 text-sky-900 ring-sky-700/15',
    dot: 'bg-sky-500',
  },
  'Under Liquidation': {
    badge: 'bg-amber-50 text-amber-950 ring-amber-700/20',
    dot: 'bg-amber-500',
  },
  'Strike Off': {
    badge: 'bg-rose-50 text-rose-900 ring-rose-700/15',
    dot: 'bg-rose-500',
  },
}

const FALLBACK_STYLE = {
  badge: 'bg-slate-100 text-slate-800 ring-slate-600/15',
  dot: 'bg-slate-400',
}

/**
 * A status pill that always includes its text label, so colour is never the
 * only way to understand a company's status.
 */
export default function StatusBadge({ status, className = '' }) {
  const style = STATUS_STYLES[status] ?? FALLBACK_STYLE

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.7rem] font-bold leading-none ring-1 ring-inset ${style.badge} ${className}`}
    >
      <span
        className={`size-1.5 shrink-0 rounded-full ${style.dot}`}
        aria-hidden="true"
      />
      {status}
    </span>
  )
}
