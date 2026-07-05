import { motion } from 'framer-motion'
import { opportunitySignal, SIGNAL_TIERS } from '../lib/calculations'

const TIER_COPY = {
  [SIGNAL_TIERS.MODERATE]: 'The estimated opportunity appears moderate based on current inputs.',
  [SIGNAL_TIERS.STRONG]: 'The estimated opportunity appears strong based on current inputs.',
  [SIGNAL_TIERS.EXCEPTIONAL]: 'The estimated opportunity appears exceptional based on current inputs.',
}

const TIER_COLOR = {
  [SIGNAL_TIERS.MODERATE]: 'var(--color-signal-amber)',
  [SIGNAL_TIERS.STRONG]: 'var(--color-signal-blue)',
  [SIGNAL_TIERS.EXCEPTIONAL]: 'var(--color-signal-cyan)',
}

export default function OpportunitySignal({ roiMultiple }) {
  const { tier, progress } = opportunitySignal(roiMultiple)
  const color = TIER_COLOR[tier]

  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase tracking-wider text-graphite-400">Opportunity Signal</span>
        <span className="text-sm font-semibold" style={{ color }}>{tier}</span>
      </div>
      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-graphite-700">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, var(--color-signal-blue), ${color})` }}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
      <div className="mt-2 flex justify-between text-[10px] uppercase tracking-wider text-graphite-500">
        <span>Moderate</span>
        <span>Strong</span>
        <span>Exceptional</span>
      </div>
      <p className="mt-3 text-sm text-graphite-300">
        Current signal: <span className="font-medium text-graphite-100">{tier}</span>. {TIER_COPY[tier]}
      </p>
    </div>
  )
}
