import Brand from './Brand.jsx'

export default function SiteHeader() {
  return (
    <header className="relative z-10 flex w-full items-center justify-between gap-4 py-6 sm:py-7">
      <Brand />
      <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.16em] text-cream-100/85 backdrop-blur-sm sm:px-3.5 sm:text-[0.65rem] sm:tracking-[0.2em]">
        <span
          className="size-1.5 rounded-full bg-sage-300"
          aria-hidden="true"
        />
        <span className="hidden sm:inline">Phase 1&nbsp;·&nbsp;</span>
        Data foundation
      </span>
    </header>
  )
}
