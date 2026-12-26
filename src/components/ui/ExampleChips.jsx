import { SEARCH_EXAMPLES } from '../../lib/examples.js'

/**
 * One-tap real searches from the bundled register. Used beside the search
 * panel and inside guidance/empty states.
 */
export default function ExampleChips({ onExample, disabled = false }) {
  return (
    <div className="flex flex-wrap gap-2">
      {SEARCH_EXAMPLES.map((example) => (
        <button
          key={example.label}
          type="button"
          onClick={() => onExample(example.label)}
          disabled={disabled}
          title={example.hint}
          className="inline-flex min-h-10 items-center rounded-full border border-line bg-cream-50/70 px-3.5 py-2 text-xs font-bold leading-none text-ink transition hover:border-forest-600/35 hover:bg-sage-100 hover:text-forest-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {example.label}
        </button>
      ))}
    </div>
  )
}
