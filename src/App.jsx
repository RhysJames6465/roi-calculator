import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Copy, Link2, Check } from 'lucide-react'

import { TabBar, PricingModeSelector, PresetSelector, ScenarioToggle } from './components/Controls'
import InputField from './components/InputField'
import ResultsDashboard from './components/ResultsDashboard'
import OpportunitySignal from './components/OpportunitySignal'
import ProjectionChart from './components/ProjectionChart'
import LeadCaptureForm from './components/LeadCaptureForm'

import { TABS, PRICING_MODES, BUSINESS_PRESETS, buildDefaultInputs } from './lib/presets'
import {
  calcMissedCalls,
  calcSpeedToLead,
  calcDatabaseReactivation,
  calcAiReceptionist,
  monthlySeries,
  campaignSeries,
  formatCurrency,
} from './lib/calculations'

const FIELD_CONFIG = {
  missedCalls: [
    { key: 'missedCalls', label: 'Missed Calls Per Month', tooltip: 'Estimate how many potential customer calls are missed or not followed up each month.' },
    { key: 'recoveryRate', label: 'Recovery Conversion Rate', suffix: '%', tooltip: 'The percentage of missed callers who could become customers if followed up quickly.' },
    { key: 'avgCustomerValue', label: 'Average Customer Value', prefix: '$', tooltip: 'The average revenue from one new customer, booking, job, or sale.' },
    { key: 'investment', label: 'Your Monthly Investment', prefix: '$', tooltip: 'The estimated monthly cost to implement and manage this automation.' },
  ],
  speedToLead: [
    { key: 'monthlyLeads', label: 'Monthly Leads', tooltip: 'The number of enquiries, form fills, calls, bookings, or inbound opportunities received each month.' },
    { key: 'currentCloseRate', label: 'Current Close Rate', suffix: '%', tooltip: 'The percentage of leads currently turning into paying customers.' },
    { key: 'improvedCloseRate', label: 'Improved Close Rate', suffix: '%', tooltip: 'The expected close rate after faster follow-up, automation, and better lead handling.' },
    { key: 'avgDealValue', label: 'Average Deal Value', prefix: '$', tooltip: 'The average value of one closed customer or project.' },
    { key: 'investment', label: 'Your Monthly Investment', prefix: '$', tooltip: 'The estimated monthly cost to implement and manage this automation.' },
  ],
  databaseReactivation: [
    { key: 'databaseSize', label: 'Database Size', tooltip: 'The number of old leads, past customers, subscribers, or inactive contacts you can ethically contact.' },
    { key: 'reactivationRate', label: 'Reactivation Rate', suffix: '%', step: 0.5, tooltip: 'The percentage of your database that may respond and become active again.' },
    { key: 'avgCustomerValue', label: 'Average Customer Value', prefix: '$', tooltip: 'The average revenue from one reactivated customer.' },
    { key: 'investment', label: 'Campaign Investment', prefix: '$', tooltip: 'The estimated cost to plan, write, launch, and manage the reactivation campaign.' },
  ],
  aiReceptionist: [
    { key: 'monthlyCallVolume', label: 'Monthly Call Volume', tooltip: 'The total number of inbound calls your business receives each month.' },
    { key: 'avgCallDuration', label: 'Average Call Duration', suffix: 'min', tooltip: 'The average length of each call in minutes.' },
    { key: 'humanHourlyCost', label: 'Human Hourly Cost', prefix: '$', tooltip: 'The hourly cost of staff time currently spent answering or handling calls.' },
    { key: 'aiCostPerMinute', label: 'AI Cost Per Minute', prefix: '$', step: 0.01, tooltip: 'Estimated AI voice usage cost per minute.' },
    { key: 'investment', label: 'Your Monthly Investment', prefix: '$', tooltip: 'The estimated monthly cost to implement, maintain, and optimize the AI receptionist system.' },
  ],
}

const CALC_FNS = {
  missedCalls: calcMissedCalls,
  speedToLead: calcSpeedToLead,
  databaseReactivation: calcDatabaseReactivation,
  aiReceptionist: calcAiReceptionist,
}

function AigenticRevenueLeakDiagnostic() {
  const [pricingMode, setPricingMode] = useState('custom')
  const [presetKey, setPresetKey] = useState('localService')
  const [scenario, setScenario] = useState('expected')
  const [activeTab, setActiveTab] = useState('missedCalls')
  const [inputs, setInputs] = useState(() => buildDefaultInputs('localService'))
  const [copiedSummary, setCopiedSummary] = useState(false)
  const [copiedLink, setCopiedLink] = useState(false)

  const campaignMode = activeTab === 'databaseReactivation'
  const activeInputs = inputs[activeTab]
  const results = useMemo(
    () => CALC_FNS[activeTab](activeInputs, scenario),
    [activeTab, activeInputs, scenario],
  )
  const chartData = useMemo(
    () => (campaignMode ? campaignSeries(results.netMonthlyGain) : monthlySeries(results.netMonthlyGain)),
    [campaignMode, results.netMonthlyGain],
  )

  function handleInputChange(field, value) {
    setInputs((prev) => ({
      ...prev,
      [activeTab]: { ...prev[activeTab], [field]: value },
    }))
  }

  function handlePricingModeChange(mode) {
    setPricingMode(mode)
    const investments = PRICING_MODES[mode]
    setInputs((prev) => {
      const next = { ...prev }
      for (const tabId of Object.keys(next)) {
        next[tabId] = { ...next[tabId], investment: investments[tabId] }
      }
      return next
    })
  }

  function handlePresetChange(key) {
    setPresetKey(key)
    const defaults = buildDefaultInputs(key)
    setInputs((prev) => {
      const next = { ...prev }
      for (const tabId of Object.keys(next)) {
        const { investment, ...rest } = defaults[tabId]
        next[tabId] = { ...next[tabId], ...rest }
      }
      return next
    })
  }

  function buildSummaryText() {
    const gross = formatCurrency(results.grossMonthlyOpportunity)
    const inv = formatCurrency(results.investment)
    const net = formatCurrency(results.netMonthlyGain)
    const twelve = formatCurrency(results.twelveMonthNetReturn)
    return `Based on your inputs, your business may be leaving approximately ${gross}/month in recoverable revenue or savings. After a ${inv} investment, the estimated net gain is ${net}/month, or ${twelve} over 12 months. This estimate is based on the assumptions entered and should be reviewed against your actual lead, sales, and operational data.`
  }

  async function handleCopySummary() {
    try {
      await navigator.clipboard.writeText(buildSummaryText())
      setCopiedSummary(true)
      setTimeout(() => setCopiedSummary(false), 2000)
    } catch {
      // Clipboard API can be blocked (e.g. insecure context) — fail silently, no UI to break.
    }
  }

  async function handleCopyShareLink() {
    // TODO: once GoHighLevel lead-magnet integration lands, mint a short link server-side
    // instead of relying on raw query params so the URL stays clean for prospects.
    const url = new URL(window.location.href)
    url.searchParams.set('tab', activeTab)
    url.searchParams.set('scenario', scenario)
    url.searchParams.set('pricing', pricingMode)
    url.searchParams.set('preset', presetKey)
    try {
      await navigator.clipboard.writeText(url.toString())
      setCopiedLink(true)
      setTimeout(() => setCopiedLink(false), 2000)
    } catch {
      // Fall back to copying the bare page URL if query construction/clipboard fails.
      try {
        await navigator.clipboard.writeText(window.location.href)
        setCopiedLink(true)
        setTimeout(() => setCopiedLink(false), 2000)
      } catch {
        /* no-op — clipboard unavailable */
      }
    }
  }

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6 sm:py-12 lg:px-10">
      <div className="mx-auto max-w-6xl">
        {/* ---------- Hero / Header ---------- */}
        <header className="animate-rise text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-signal-blue/30 bg-signal-blue/10 px-3 py-1 text-xs font-medium text-signal-blue">
            <Sparkles size={13} /> AI Revenue Intelligence Tool
          </span>
          <h1 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-graphite-100">
            Aigentic Revenue Leak Diagnostic
          </h1>
          <p className="mt-3 max-w-2xl text-graphite-300 lg:mx-0 mx-auto">
            Calculate how much revenue your business may be losing from missed calls, slow follow-up,
            inactive leads, or manual admin — then see the estimated net return after automation.
          </p>
          <p className="mt-2 text-xs text-graphite-500">
            Built to help business owners turn operational leaks into measurable revenue opportunities.
          </p>
        </header>

        {/* ---------- Main grid: controls/inputs (left) + results (right) ---------- */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2 space-y-5">
            <div className="glass-card rounded-2xl p-5 space-y-5 animate-rise" style={{ animationDelay: '80ms' }}>
              <PricingModeSelector value={pricingMode} onChange={handlePricingModeChange} />
              <PresetSelector value={presetKey} onChange={handlePresetChange} />
              <ScenarioToggle value={scenario} onChange={setScenario} />
            </div>

            <div className="animate-rise" style={{ animationDelay: '140ms' }}>
              <TabBar value={activeTab} onChange={setActiveTab} />
            </div>

            <div className="glass-card rounded-2xl p-5 space-y-4 animate-rise" style={{ animationDelay: '180ms' }}>
              <div className="text-xs uppercase tracking-wider text-graphite-400">
                {TABS.find((t) => t.id === activeTab)?.label} Inputs
              </div>
              {FIELD_CONFIG[activeTab].map((f) => (
                <InputField
                  key={f.key}
                  label={f.label}
                  tooltip={f.tooltip}
                  prefix={f.prefix}
                  suffix={f.suffix}
                  step={f.step ?? 1}
                  value={activeInputs[f.key]}
                  onChange={(v) => handleInputChange(f.key, v)}
                />
              ))}
              <p className="text-xs text-graphite-500">
                Example assumptions based on the {BUSINESS_PRESETS[presetKey].label} preset. Adjust any field to match your business.
              </p>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-5">
            <div className="animate-rise" style={{ animationDelay: '100ms' }}>
              <ResultsDashboard results={results} campaignMode={campaignMode} />
            </div>

            <div className="animate-rise" style={{ animationDelay: '160ms' }}>
              <OpportunitySignal roiMultiple={results.roiMultiple} />
            </div>

            <div className="animate-rise" style={{ animationDelay: '220ms' }}>
              <ProjectionChart data={chartData} campaignMode={campaignMode} />
            </div>

            <div className="flex flex-wrap gap-3 animate-rise" style={{ animationDelay: '260ms' }}>
              <motion.button
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={handleCopySummary}
                className="flex items-center gap-2 rounded-xl border border-graphite-600 bg-graphite-900/60 px-4 py-2.5 text-sm font-medium text-graphite-100 hover:border-signal-blue/50"
              >
                {copiedSummary ? <Check size={16} className="text-signal-green" /> : <Copy size={16} />}
                {copiedSummary ? 'Copied' : 'Copy Summary'}
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={handleCopyShareLink}
                className="flex items-center gap-2 rounded-xl border border-graphite-600 bg-graphite-900/60 px-4 py-2.5 text-sm font-medium text-graphite-100 hover:border-signal-blue/50"
              >
                {copiedLink ? <Check size={16} className="text-signal-green" /> : <Link2 size={16} />}
                {copiedLink ? 'Copied' : 'Copy Share Link'}
              </motion.button>
            </div>
          </div>
        </div>

        {/* ---------- Lead Capture ---------- */}
        <div className="mt-8">
          <LeadCaptureForm />
        </div>

        {/* ---------- Disclaimer ---------- */}
        <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-relaxed text-graphite-500 lg:text-left lg:mx-0">
          These estimates are based on the numbers entered. Actual results depend on lead quality, offer
          strength, response speed, sales process, market demand, and implementation quality.
        </p>
      </div>
    </div>
  )
}

export default AigenticRevenueLeakDiagnostic
