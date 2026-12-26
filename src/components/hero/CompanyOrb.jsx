import {
  CircleCheck,
  History,
  Layers,
  MapPin,
} from 'lucide-react'
import { formatNumber } from '../../lib/format.js'

function displayCount(value) {
  return typeof value === 'number' && Number.isFinite(value)
    ? formatNumber(value)
    : '—'
}

const SPOKES = [
  { angle: '-128deg', length: '46%' },
  { angle: '-44deg', length: '44%' },
  { angle: '129deg', length: '46%' },
  { angle: '53deg', length: '50%' },
]

const NODES = [
  {
    key: 'active',
    label: 'Active',
    icon: CircleCheck,
    valueKey: 'activeCount',
  },
  {
    key: 'states',
    label: 'States',
    icon: MapPin,
    valueKey: 'stateCount',
  },
  {
    key: 'former',
    label: 'Former names',
    icon: History,
    valueKey: 'formerNameCount',
  },
  {
    key: 'record',
    label: 'On record',
    icon: Layers,
    valueKey: 'companyCount',
  },
]

/**
 * Decorative CSS-only 3D data orb for the hero. It uses gradients, transforms,
 * opacity and slow keyframes — no canvas, WebGL, or animation library. All
 * moving parts stop at a fixed, composed position when reduced motion is on.
 */
export default function CompanyOrb({
  companyCount,
  stateCount,
  activeCount,
  formerNameCount,
  compact = false,
}) {
  const values = { companyCount, stateCount, activeCount, formerNameCount }

  return (
    <div
      className={`company-orb${compact ? ' company-orb--compact' : ''}`}
      aria-hidden="true"
    >
      <div className="company-orb__halo" />

      <div className="company-orb__ring company-orb__ring--one" />
      <div className="company-orb__ring company-orb__ring--two" />
      <div className="company-orb__ring company-orb__ring--three" />

      {SPOKES.map((spoke) => (
        <span
          key={spoke.angle}
          className="company-orb__spoke"
          style={{
            '--spoke-angle': spoke.angle,
            '--spoke-length': spoke.length,
          }}
        />
      ))}

      <div className="company-orb__float">
        <div className="company-orb__sphere">
          <span className="company-orb__grid" />
          <span className="company-orb__shine" />
          <span className="company-orb__kicker">Register index</span>
          <span className="company-orb__count">{displayCount(companyCount)}</span>
          <span className="company-orb__caption">companies on record</span>
        </div>
      </div>

      {NODES.map((node) => {
        const Icon = node.icon
        return (
          <div
            key={node.key}
            className={`company-orb__node company-orb__node--${node.key}`}
          >
            <span className="company-orb__node-icon">
              <Icon className="size-3.5" strokeWidth={2.1} />
            </span>
            <span className="company-orb__node-copy">
              <span className="company-orb__node-label">{node.label}</span>
              <span className="company-orb__node-value">
                {displayCount(values[node.valueKey])}
              </span>
            </span>
          </div>
        )
      })}
    </div>
  )
}
