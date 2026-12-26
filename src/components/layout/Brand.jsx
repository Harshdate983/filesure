import { FileCheck2 } from 'lucide-react'

export default function Brand() {
  return (
    <a
      href="/"
      className="group inline-flex shrink-0 items-center gap-2.5 rounded-xl text-cream-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage-300 sm:gap-3"
      aria-label="FileSure home"
    >
      <span className="flex size-10 items-center justify-center rounded-xl bg-forest-600 shadow-[0_10px_30px_-10px_rgba(42,128,80,0.9)] ring-1 ring-white/15 transition-transform duration-200 group-hover:-translate-y-0.5">
        <FileCheck2 className="size-5" strokeWidth={2.2} aria-hidden="true" />
      </span>
      <span className="font-display text-[1.55rem] font-semibold leading-none tracking-[-0.025em] sm:text-[1.65rem]">
        FileSure
      </span>
    </a>
  )
}
