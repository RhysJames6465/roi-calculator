import { useId } from 'react'
import { motion } from 'framer-motion'
import { TABS, PRICING_MODE_OPTIONS, BUSINESS_PRESETS } from '../lib/presets'

const EASE = [0.16, 1, 0.3, 1]

function SegmentedControl({ options, value, onChange, getLabel = (o) => o.label, getId = (o) => o.id }) {
  const groupId = useId()
  return (
    <div className="segment-track flex flex-wrap gap-1 rounded-xl p-1.5">
      {options.map((opt) => {
        const id = getId(opt)
        const active = id === value
        return (
          <button
            key={id}
            type="button"
            onClick={() => onChange(id)}
            className={`relative rounded-lg px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors ${
              active ? 'text-graphite-950' : 'text-graphite-300 hover:text-graphite-100'
            }`}
          >
            {active && (
              <motion.span
                layoutId={`${groupId}-pill`}
                transition={{ duration: 0.35, ease: EASE }}
                className="absolute inset-0 rounded-lg"
                style={{
                  background: 'linear-gradient(180deg, #6ba1ff, var(--color-signal-blue))',
                  boxShadow: '0 4px 14px -4px rgba(76,141,255,0.55), 0 1px 0 rgba(255,255,255,0.25) inset',
                }}
              />
            )}
            <span className="relative z-10">{getLabel(opt)}</span>
          </button>
        )
      })}
    </div>
  )
}

export function PricingModeSelector({ value, onChange }) {
  return (
    <div>
      <div className="mb-2 text-xs uppercase tracking-[0.14em] text-graphite-400">Pricing Mode</div>
      <SegmentedControl options={PRICING_MODE_OPTIONS} value={value} onChange={onChange} />
    </div>
  )
}

export function PresetSelector({ value, onChange }) {
  const options = Object.entries(BUSINESS_PRESETS).map(([id, p]) => ({ id, label: p.label }))
  return (
    <div>
      <div className="mb-2 text-xs uppercase tracking-[0.14em] text-graphite-400">Smart Preset</div>
      <p className="mb-2 text-xs text-graphite-400">Choose a starting point. You can adjust every number.</p>
      <SegmentedControl options={options} value={value} onChange={onChange} />
    </div>
  )
}

export function ScenarioToggle({ value, onChange }) {
  const options = [
    { id: 'conservative', label: 'Conservative' },
    { id: 'expected', label: 'Expected' },
    { id: 'aggressive', label: 'Aggressive' },
  ]
  return (
    <div>
      <div className="mb-2 text-xs uppercase tracking-[0.14em] text-graphite-400">Scenario</div>
      <SegmentedControl options={options} value={value} onChange={onChange} />
    </div>
  )
}

export function TabBar({ value, onChange }) {
  const groupId = useId()
  return (
    <div className="flex gap-1 overflow-x-auto border-b border-white/8 pb-0">
      {TABS.map((tab) => {
        const active = tab.id === value
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={`relative shrink-0 px-4 py-2.5 text-sm font-medium transition-colors ${
              active ? 'text-graphite-100' : 'text-graphite-400 hover:text-graphite-200'
            }`}
          >
            {tab.label}
            {active && (
              <motion.span
                layoutId={`${groupId}-underline`}
                transition={{ duration: 0.35, ease: EASE }}
                className="absolute inset-x-2 -bottom-px h-0.5 rounded-full"
                style={{
                  background: 'var(--color-signal-blue)',
                  boxShadow: '0 0 12px 1px rgba(76,141,255,0.6)',
                }}
              />
            )}
          </button>
        )
      })}
    </div>
  )
}
