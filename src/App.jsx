import { Check, ShieldCheck } from 'lucide-react'
import DataReadiness from './components/foundation/DataReadiness.jsx'
import RecordPreview from './components/foundation/RecordPreview.jsx'
import SiteHeader from './components/layout/SiteHeader.jsx'
import { useCompanies } from './hooks/useCompanies.js'
import { formatNumber } from './lib/format.js'

export default function App() {
  const { status, companies, warnings, error, retry } = useCompanies()
  const previewCompanies = companies.slice(0, 3)

  return (
    <div className="min-h-screen bg-cream-50 text-navy-950">
      <section className="hero-backdrop relative isolate overflow-hidden text-cream-50">
        <div
          className="hero-grid pointer-events-none absolute inset-0 -z-10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-32 top-20 -z-10 size-[30rem] rounded-full bg-forest-500/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-44 -left-24 -z-10 size-[26rem] rounded-full bg-navy-700/40 blur-3xl"
          aria-hidden="true"
        />

        <div className="mx-auto flex min-h-svh max-w-7xl flex-col px-5 sm:px-8 lg:px-10">
          <SiteHeader />

          <div className="grid flex-1 content-center items-center gap-12 pb-16 pt-10 sm:pb-20 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-16 lg:pb-24 lg:pt-12 xl:gap-24">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-sage-300/20 bg-sage-300/[0.08] px-3.5 py-1.5 text-[0.66rem] font-bold uppercase tracking-[0.22em] text-sage-200">
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                India company register
              </p>

              <h1 className="mt-7 font-display text-[2.9rem] font-semibold leading-[0.98] tracking-[-0.035em] text-cream-50 sm:text-6xl lg:text-7xl xl:text-[5.2rem]">
                A clearer view of{' '}
                <span className="block italic text-sage-300 sm:inline">
                  every company.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-7 text-cream-100/75 sm:text-lg sm:leading-8">
                FileSure brings current names, former names, and company
                numbers together in one calm, fast register — starting with a
                data layer you can trust.
              </p>

              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-cream-100/80">
                <li className="flex items-center gap-2.5">
                  <span className="flex size-5 items-center justify-center rounded-full bg-sage-300/10 text-sage-300 ring-1 ring-inset ring-sage-300/20">
                    <Check className="size-3" strokeWidth={2.6} aria-hidden="true" />
                  </span>
                  Every row validated on load
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="flex size-5 items-center justify-center rounded-full bg-sage-300/10 text-sage-300 ring-1 ring-inset ring-sage-300/20">
                    <Check className="size-3" strokeWidth={2.6} aria-hidden="true" />
                  </span>
                  Actual CSV records only
                </li>
              </ul>
            </div>

            <div className="w-full lg:justify-self-end">
              <DataReadiness
                status={status}
                companies={companies}
                warnings={warnings}
                error={error}
                onRetry={retry}
              />
            </div>
          </div>
        </div>
      </section>

      {status === 'success' && (
        <section
          aria-labelledby="preview-heading"
          className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10"
        >
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[0.66rem] font-bold uppercase tracking-[0.22em] text-forest-700">
                Data layer preview
              </p>
              <h2
                id="preview-heading"
                className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.03em] text-navy-950 sm:text-[2.5rem]"
              >
                Straight from the source file.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-ink-muted">
              The first three companies in{' '}
              <code className="rounded-md bg-cream-100 px-1.5 py-0.5 font-mono text-[0.78rem] text-ink">
                companies.csv
              </code>
              , shown with real formatting for status, dates, and Indian rupee
              amounts.
            </p>
          </div>

          <div className="mt-9">
            <RecordPreview companies={previewCompanies} />
          </div>

          <p className="mt-4 text-xs leading-5 text-ink-muted">
            Showing {previewCompanies.length} of{' '}
            {formatNumber(companies.length)} records. The searchable directory,
            filters, and details drawer arrive in the next phases.
          </p>
        </section>
      )}

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs leading-5 text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <p>
            FileSure · Company information is shown only as supplied in
            companies.csv.
          </p>
          <p className="font-semibold text-ink/70">
            Phase 1 · Data foundation
          </p>
        </div>
      </footer>
    </div>
  )
}
