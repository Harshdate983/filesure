import { ShieldCheck } from 'lucide-react'
import { formatNumber } from '../../lib/format.js'
import SiteHeader from '../layout/SiteHeader.jsx'
import CompanyOrb from './CompanyOrb.jsx'

/**
 * The top of the FileSure experience: identity, a concise explanation, the
 * decorative CSS-only data orb, and the search panel (passed as children so it
 * stays visible immediately on every screen size).
 */
export default function Hero({
  status,
  companyCount = 0,
  stateCount = 0,
  activeCount = 0,
  formerNameCount = 0,
  children,
}) {
  const isReady = status === 'success'
  const numericCount = isReady ? companyCount : null
  const numericStates = isReady ? stateCount : null
  const numericActive = isReady ? activeCount : null
  const numericFormer = isReady ? formerNameCount : null

  return (
    <div className="hero-backdrop relative isolate overflow-hidden text-cream-50">
      <div
        className="hero-grid pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 top-16 -z-10 size-[28rem] rounded-full bg-forest-500/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-44 -left-24 -z-10 size-[26rem] rounded-full bg-navy-700/45 blur-3xl"
        aria-hidden="true"
      />

      {/* On phones and tablets the orb sits quietly behind the copy so the
          search bar stays above the fold. */}
      <div
        className="pointer-events-none absolute -right-24 top-28 z-0 block h-[19rem] w-[19rem] opacity-25 sm:-right-20 sm:top-24 sm:h-[25rem] sm:w-[25rem] lg:hidden"
        aria-hidden="true"
      >
        <CompanyOrb
          compact
          companyCount={numericCount}
          stateCount={numericStates}
          activeCount={numericActive}
          formerNameCount={numericFormer}
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col px-4 sm:px-6 lg:px-10">
        <SiteHeader
          status={status}
          companyCount={companyCount}
          stateCount={stateCount}
        />

        <div className="grid items-center gap-8 pb-7 pt-3 sm:pb-8 sm:pt-6 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)] lg:gap-10 lg:pb-10 lg:pt-8">
          <div className="relative z-10 max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-sage-300/20 bg-sage-300/[0.08] px-3.5 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-sage-200 sm:tracking-[0.2em]">
              <ShieldCheck className="size-3.5 shrink-0" aria-hidden="true" />
              India company register
              {isReady && (
                <span className="hidden text-sage-200/70 sm:inline">
                  · {formatNumber(companyCount)} records
                </span>
              )}
            </p>

            <h1 className="mt-4 font-display text-[1.9rem] font-semibold leading-[1] tracking-[-0.035em] text-cream-50 min-[360px]:text-[2.2rem] sm:mt-5 sm:text-[3.35rem] sm:leading-[0.98] lg:text-[3.375rem] xl:text-[3.9rem]">
              Find any company.
              <span className="mt-1 block italic text-sage-300">
                See the full record.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-[0.95rem] leading-7 text-cream-100/80 sm:mt-5 sm:text-lg sm:leading-8">
              {isReady
                ? `Search ${formatNumber(companyCount)} Indian companies by current name, former name, or company number (CIN).`
                : 'Search Indian companies by current name, former name, or company number (CIN).'}{' '}
              Straight from the register — nothing more, nothing less.
            </p>
          </div>

          <div className="relative hidden w-[25rem] max-w-full justify-self-center lg:block lg:justify-self-end xl:justify-self-center">
            <CompanyOrb
              companyCount={numericCount}
              stateCount={numericStates}
              activeCount={numericActive}
              formerNameCount={numericFormer}
            />
          </div>
        </div>

        <div className="relative z-20 pb-7 sm:pb-10 lg:pb-12">
          {children}
        </div>
      </div>
    </div>
  )
}
