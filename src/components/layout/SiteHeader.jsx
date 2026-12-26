import { formatNumber } from '../../lib/format.js'
import Brand from './Brand.jsx'

function getRegisterLabel(status, companyCount) {
  if (status === 'loading') return 'Loading…'
  if (status === 'error') return 'Unavailable'
  return `${formatNumber(companyCount)} companies`
}

export default function SiteHeader({ status, companyCount = 0, stateCount = 0 }) {
  const isReady = status === 'success'

  return (
    <header className="relative z-10 flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-3 py-5 sm:py-6">
      <Brand />
      <span className="hidden items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-cream-100/90 backdrop-blur-sm sm:inline-flex sm:px-3.5 sm:text-[0.62rem] sm:tracking-[0.16em]">
        <span
          className={`size-1.5 rounded-full ${
            isReady ? 'bg-sage-300' : 'bg-gold-400'
          }`}
          aria-hidden="true"
        />
        <span>{getRegisterLabel(status, companyCount)}</span>
        {isReady && (
          <span className="hidden sm:inline">
            &nbsp;·&nbsp;{formatNumber(stateCount)} states
          </span>
        )}
      </span>
    </header>
  )
}
