import { motion } from 'framer-motion'
import { formatCurrency, formatMultiple, formatMonths } from '../lib/calculations'

const EASE = [0.16, 1, 0.3, 1]

function HeroCard({ label, value, campaignMode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
      className="glass-card relative overflow-hidden rounded-2xl p-5 sm:p-7"
    >
      {/* Soft glow anchored behind the headline figure */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-16 left-8 h-48 w-72 rounded-full opacity-60"
        style={{ background: 'radial-gradient(closest-side, rgba(76,141,255,0.22), transparent)' }}
      />
      <div className="flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-signal-amber" />
        <span className="text-xs font-medium uppercase tracking-[0.14em] text-graphite-300">
          Revenue Leak Detected
        </span>
      </div>
      <div className="mt-1 text-xs uppercase tracking-wider text-graphite-400">{label}</div>
      <motion.div
        key={value}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: EASE }}
        className="tabular mt-2 font-display text-4xl sm:text-5xl font-medium text-signal-blue"
      >
        {value}
      </motion.div>
      <div className="mt-2 text-xs text-graphite-400">
        Estimated recoverable {campaignMode ? 'campaign' : 'monthly'} value based on your inputs — before investment.
      </div>
    </motion.div>
  )
}

function ResultCard({ label, sublabel, value, accent, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: EASE }}
      className="glass-card glass-hover rounded-2xl p-4 sm:p-5"
    >
      <div className="text-xs uppercase tracking-wider text-graphite-400">{label}</div>
      <div
        className="tabular mt-2 font-display text-2xl sm:text-[1.75rem] font-medium"
        style={{ color: accent }}
      >
        {value}
      </div>
      {sublabel && <div className="mt-1 text-xs text-graphite-400">{sublabel}</div>}
    </motion.div>
  )
}

export default function ResultsDashboard({ results, campaignMode }) {
  const {
    grossMonthlyOpportunity,
    investment,
    netMonthlyGain,
    twelveMonthNetReturn,
    roiMultiple,
    paybackPeriod,
  } = results

  return (
    <div className="space-y-3 sm:space-y-4">
      <HeroCard
        label={campaignMode ? 'Gross Campaign Opportunity' : 'Gross Monthly Opportunity'}
        value={formatCurrency(grossMonthlyOpportunity)}
        campaignMode={campaignMode}
      />

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        <ResultCard
          label="Your Investment"
          sublabel={campaignMode ? 'Campaign investment' : 'Monthly investment'}
          value={formatCurrency(investment)}
          accent="var(--color-graphite-100)"
          delay={0.05}
        />
        <ResultCard
          label={campaignMode ? 'Net Campaign Gain' : 'Net Monthly Gain'}
          sublabel="Net gain after investment"
          value={formatCurrency(netMonthlyGain)}
          accent="var(--color-signal-cyan)"
          delay={0.1}
        />
        <ResultCard
          label={campaignMode ? 'Projected 12-Month Value' : '12-Month Net Return'}
          value={formatCurrency(twelveMonthNetReturn)}
          accent="var(--color-signal-green)"
          delay={0.15}
        />
        <ResultCard
          label="ROI Multiple"
          value={formatMultiple(roiMultiple)}
          accent="var(--color-signal-amber)"
          delay={0.2}
        />
        <ResultCard
          label="Payback Period"
          value={formatMonths(paybackPeriod)}
          accent="var(--color-graphite-100)"
          delay={0.25}
        />
      </div>
    </div>
  )
}
