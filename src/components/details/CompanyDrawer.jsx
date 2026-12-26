import { useEffect, useRef } from 'react'
import { FileCheck2, Info, Search, X } from 'lucide-react'
import {
  formatIncorporationDate,
  formatIndianRupees,
} from '../../lib/format.js'
import { getMatchMeta } from '../../lib/resultLabels.js'
import CopyButton from '../ui/CopyButton.jsx'
import HighlightedText from '../ui/HighlightedText.jsx'
import StatusBadge from '../ui/StatusBadge.jsx'

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ')

function DetailRow({ label, children }) {
  return (
    <div className="grid grid-cols-1 gap-1 px-4 py-3.5 sm:grid-cols-[10.5rem_minmax(0,1fr)] sm:gap-4 sm:px-5">
      <dt className="text-[0.6rem] font-bold uppercase tracking-[0.15em] text-ink-muted sm:pt-1">
        {label}
      </dt>
      <dd className="break-words text-sm font-semibold leading-6 text-navy-950">
        {children}
      </dd>
    </div>
  )
}

/**
 * Accessible slide-over with the complete company record.
 *
 * - Opens with focus on the close button.
 * - Traps Tab and Shift+Tab inside the dialog.
 * - Closes on Escape, overlay click, or either close button.
 * - Locks background scroll and restores focus to the "View details" trigger
 *   when it closes.
 * - Becomes a full-height sheet below the `sm` breakpoint.
 */
export default function CompanyDrawer({ result, onClose, returnFocusTo = null }) {
  const { company } = result
  const matchMeta = getMatchMeta(result)
  const highlight = result.highlight

  const nameRanges = highlight?.field === 'name' ? highlight.ranges : []
  const oldNameRanges =
    highlight?.field === 'oldName' ? highlight.ranges : []
  const cinRanges =
    highlight?.field === 'companyNumber' ? highlight.ranges : []

  const panelRef = useRef(null)
  const closeButtonRef = useRef(null)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    closeButtonRef.current?.focus()

    function getFocusableElements() {
      const panel = panelRef.current
      if (!panel) return []

      return Array.from(panel.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
        (element) =>
          !element.hasAttribute('disabled') &&
          element.getAttribute('aria-hidden') !== 'true',
      )
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab') return

      const panel = panelRef.current
      if (!panel) return

      const focusable = getFocusableElements()
      if (focusable.length === 0) {
        event.preventDefault()
        panel.focus()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement
      const focusIsInside = panel.contains(active) && active !== panel

      if (event.shiftKey) {
        if (!focusIsInside || active === first) {
          event.preventDefault()
          last.focus()
        }
      } else if (!focusIsInside || active === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow

      if (
        returnFocusTo &&
        typeof returnFocusTo.focus === 'function' &&
        returnFocusTo.isConnected
      ) {
        returnFocusTo.focus()
      }
    }
  }, [onClose, returnFocusTo])

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="drawer-overlay absolute inset-0 bg-navy-950/65 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="company-drawer-title"
        aria-describedby="company-drawer-description"
        tabIndex={-1}
        className="drawer-panel relative flex h-full w-full max-w-full flex-col overflow-hidden bg-paper text-navy-950 shadow-[-30px_0_80px_-30px_rgba(3,12,22,0.7)] outline-none sm:max-w-[32rem] sm:rounded-l-[1.75rem] sm:border-l sm:border-white/40"
      >
        <header className="flex items-start justify-between gap-4 border-b border-line/80 px-5 pb-5 pt-5 sm:px-7 sm:pb-6 sm:pt-6">
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-forest-700">
              <FileCheck2 className="size-3.5" aria-hidden="true" />
              Company record
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <StatusBadge status={company.status} />
            </div>
            <h2
              id="company-drawer-title"
              className="mt-3 break-words font-display text-[1.85rem] font-semibold leading-[1.08] tracking-[-0.03em] text-navy-950 sm:text-[2.15rem]"
            >
              <HighlightedText text={company.name} ranges={nameRanges} />
            </h2>
            <p id="company-drawer-description" className="sr-only">
              Full company record from the register. Press Escape to close.
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close company details"
            className="flex size-11 shrink-0 items-center justify-center rounded-full border border-line bg-cream-50 text-ink transition hover:border-navy-950/20 hover:bg-cream-100 hover:text-navy-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-600"
          >
            <X className="size-5" strokeWidth={2.2} aria-hidden="true" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-7">
          {matchMeta && (
            <div className="mb-5 flex items-start gap-3 rounded-2xl border border-forest-700/10 bg-sage-100/60 px-4 py-3.5">
              <span
                className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-paper text-forest-700 ring-1 ring-inset ring-forest-700/10"
                aria-hidden="true"
              >
                <Search className="size-3.5" strokeWidth={2.2} />
              </span>
              <div className="min-w-0">
                <p className="text-[0.6rem] font-bold uppercase tracking-[0.16em] text-forest-800/70">
                  Search match
                </p>
                <p className="mt-1 break-words text-sm font-bold leading-5 text-forest-800">
                  {matchMeta.badgeLabel}
                </p>
              </div>
            </div>
          )}

          <section
            aria-labelledby="drawer-cin-label"
            className="rounded-2xl bg-navy-950 p-4 text-cream-50 shadow-[0_24px_50px_-34px_rgba(10,31,51,0.9)] sm:p-5"
          >
            <div className="flex flex-col gap-3.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
              <div className="min-w-0">
                <p
                  id="drawer-cin-label"
                  className="text-[0.6rem] font-bold uppercase tracking-[0.18em] text-sage-300"
                >
                  Company number (CIN)
                </p>
                <p className="mt-2 break-all font-mono text-[0.95rem] font-semibold leading-6 tracking-[0.01em] text-cream-50 sm:text-base">
                  <HighlightedText
                    text={company.companyNumber}
                    ranges={cinRanges}
                    tone="dark"
                  />
                </p>
              </div>
              <CopyButton value={company.companyNumber} tone="dark" />
            </div>
          </section>

          <section aria-labelledby="record-details-heading" className="mt-6">
            <div className="flex items-center justify-between gap-3">
              <h3
                id="record-details-heading"
                className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-forest-700"
              >
                Record details
              </h3>
              <span className="font-mono text-[0.68rem] font-semibold text-ink-muted">
                companies.csv
              </span>
            </div>

            <dl className="mt-3 divide-y divide-line/80 overflow-hidden rounded-2xl border border-line bg-paper">
              <DetailRow label="Current name">
                <HighlightedText text={company.name} ranges={nameRanges} />
              </DetailRow>
              <DetailRow label="Previous name">
                {company.oldName ? (
                  <HighlightedText
                    text={company.oldName}
                    ranges={oldNameRanges}
                  />
                ) : (
                  <span className="font-medium text-ink-muted">
                    No previous name on record
                  </span>
                )}
              </DetailRow>
              <DetailRow label="Company number (CIN)">
                <span className="break-all font-mono text-[0.8rem] font-semibold tracking-[-0.01em]">
                  <HighlightedText
                    text={company.companyNumber}
                    ranges={cinRanges}
                  />
                </span>
              </DetailRow>
              <DetailRow label="Status">{company.status}</DetailRow>
              <DetailRow label="State">{company.state}</DetailRow>
              <DetailRow label="Incorporation date">
                {formatIncorporationDate(company.incorporated)}
              </DetailRow>
              <DetailRow label="Paid-up capital">
                {formatIndianRupees(company.paidUpCapitalInr)}
              </DetailRow>
              {matchMeta && (
                <DetailRow label="Search match">
                  {matchMeta.badgeLabel}
                </DetailRow>
              )}
            </dl>
          </section>

          <p className="mt-5 flex items-start gap-2.5 text-xs leading-5 text-ink-muted">
            <Info
              className="mt-0.5 size-4 shrink-0 text-forest-700/80"
              aria-hidden="true"
            />
            Shown only as supplied in companies.csv. FileSure does not add
            directors, addresses, or other details that are not in the
            register.
          </p>
        </div>

        <div className="border-t border-line/80 bg-cream-50/70 px-5 py-4 sm:px-7">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-navy-950/15 bg-paper px-5 py-2.5 text-sm font-bold leading-none text-navy-950 transition hover:border-forest-600/30 hover:bg-sage-100 hover:text-forest-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-600"
          >
            Close details
          </button>
        </div>
      </div>
    </div>
  )
}
