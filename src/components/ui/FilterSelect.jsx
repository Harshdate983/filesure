import { ChevronDown } from 'lucide-react'

/**
 * A labelled native select so keyboard, touch, and screen-reader behaviour
 * come from the browser. `id` is supplied by the parent for explicit labels.
 */
export default function FilterSelect({
  id,
  label,
  value,
  onChange,
  options,
  allLabel,
  disabled = false,
}) {
  return (
    <div className="min-w-0">
      <label
        htmlFor={id}
        className="mb-2 block text-[0.64rem] font-bold uppercase tracking-[0.18em] text-ink-muted"
      >
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          disabled={disabled}
          className="h-14 w-full appearance-none truncate rounded-xl border border-line bg-cream-50/70 pl-3.5 pr-10 text-sm font-bold text-navy-950 outline-none transition focus:border-forest-600 focus:bg-white focus:ring-4 focus:ring-forest-600/15 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <option value="all">{allLabel}</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-muted"
          strokeWidth={2.2}
          aria-hidden="true"
        />
      </div>
    </div>
  )
}
