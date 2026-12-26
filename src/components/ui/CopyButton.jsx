import { Check, Copy, RotateCcw } from 'lucide-react'
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard.js'

const TONE_STYLES = {
  light: {
    idle: 'border-line bg-paper text-navy-950 hover:border-forest-600/40 hover:bg-sage-100 hover:text-forest-800',
    copied: 'border-forest-600/30 bg-sage-100 text-forest-800',
    failed: 'border-rose-300 bg-rose-50 text-rose-900',
  },
  dark: {
    idle: 'border-white/15 bg-white/[0.07] text-cream-50 hover:border-sage-300/40 hover:bg-white/[0.13] hover:text-sage-100',
    copied: 'border-sage-300/40 bg-sage-300/20 text-sage-100',
    failed: 'border-rose-300/40 bg-rose-400/15 text-rose-100',
  },
}

/**
 * Copy a company number with clear visual and screen-reader feedback. Used in
 * result cards (light surface) and the details drawer (dark CIN panel).
 */
export default function CopyButton({ value, tone = 'light' }) {
  const { copyState, copy } = useCopyToClipboard()
  const palette = TONE_STYLES[tone] ?? TONE_STYLES.light

  const isCopied = copyState === 'copied'
  const isFailed = copyState === 'failed'
  const Icon = isCopied ? Check : isFailed ? RotateCcw : Copy
  const label = isCopied ? 'Copied' : isFailed ? 'Retry' : 'Copy'
  const stateClass = isCopied
    ? palette.copied
    : isFailed
      ? palette.failed
      : palette.idle

  const ariaLabel = isCopied
    ? `Copied company number ${value}`
    : `Copy company number ${value} to clipboard`

  const announcement = isCopied
    ? `Company number ${value} copied to clipboard.`
    : isFailed
      ? 'The company number could not be copied automatically. Select the number and copy it manually.'
      : ''

  return (
    <>
      <button
        type="button"
        onClick={() => copy(value)}
        aria-label={ariaLabel}
        className={`inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-[0.7rem] font-bold leading-none transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-600 ${stateClass}`}
      >
        <Icon className="size-3.5" strokeWidth={2.4} aria-hidden="true" />
        <span>{label}</span>
      </button>
      <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {announcement}
      </span>
    </>
  )
}
