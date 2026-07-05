// Pure calculation helpers for the Aigentic Revenue Leak Diagnostic.
// Kept free of React/UI concerns so the formulas stay easy to unit-test.

export const SCENARIOS = ['conservative', 'expected', 'aggressive']

export const SIGNAL_TIERS = {
  MODERATE: 'Moderate',
  STRONG: 'Strong',
  EXCEPTIONAL: 'Exceptional',
}

/** Adjusts a conversion/recovery-style assumption by scenario. */
export function applyScenario(value, scenario) {
  const n = Number(value) || 0
  if (scenario === 'conservative') return n * 0.75
  if (scenario === 'aggressive') return n * 1.25
  return n
}

function safeDiv(numerator, denominator) {
  if (!denominator || denominator <= 0) return null
  if (!numerator || numerator <= 0) return null
  return numerator / denominator
}

/** Shared net-ROI block used by every tab. */
export function computeNetRoi(grossMonthlyOpportunity, investment) {
  const gross = Number(grossMonthlyOpportunity) || 0
  const inv = Number(investment) || 0
  const netMonthlyGain = gross - inv
  const twelveMonthNetReturn = netMonthlyGain * 12
  const roiMultiple = safeDiv(gross, inv)
  const paybackPeriod = safeDiv(inv, gross)

  return {
    grossMonthlyOpportunity: gross,
    investment: inv,
    netMonthlyGain,
    twelveMonthNetReturn,
    roiMultiple,
    paybackPeriod,
  }
}

export function opportunitySignal(roiMultiple) {
  if (roiMultiple === null || roiMultiple === undefined || roiMultiple <= 0) {
    return { tier: SIGNAL_TIERS.MODERATE, progress: 0 }
  }
  if (roiMultiple >= 7) return { tier: SIGNAL_TIERS.EXCEPTIONAL, progress: 100 }
  if (roiMultiple >= 3) {
    return { tier: SIGNAL_TIERS.STRONG, progress: 40 + ((roiMultiple - 3) / 4) * 40 }
  }
  return { tier: SIGNAL_TIERS.MODERATE, progress: Math.min(40, (roiMultiple / 3) * 40) }
}

/** 12-month cumulative net return series for the chart. Flat monthly gain, compounding cumulative sum. */
export function monthlySeries(netMonthlyGain) {
  const gain = Number(netMonthlyGain) || 0
  const series = []
  let cumulative = 0
  for (let m = 1; m <= 12; m++) {
    cumulative += gain
    series.push({ month: `M${m}`, cumulative: Math.round(cumulative) })
  }
  return series
}

/** Campaign-style series: front-load recovered value across the first 3 months, then flat. */
export function campaignSeries(netCampaignGain) {
  const gain = Number(netCampaignGain) || 0
  const weights = [0.5, 0.3, 0.2]
  const series = []
  let cumulative = 0
  for (let m = 1; m <= 12; m++) {
    if (m <= 3) cumulative += gain * weights[m - 1]
    series.push({ month: `M${m}`, cumulative: Math.round(cumulative) })
  }
  return series
}

// ---------- Tab formulas ----------

export function calcMissedCalls(inputs, scenario) {
  const missedCalls = Number(inputs.missedCalls) || 0
  const recoveryRate = applyScenario(inputs.recoveryRate, scenario) / 100
  const avgCustomerValue = Number(inputs.avgCustomerValue) || 0
  const investment = Number(inputs.investment) || 0

  const recoveredCustomers = missedCalls * recoveryRate
  const grossMonthlyOpportunity = recoveredCustomers * avgCustomerValue

  return {
    recoveredCustomers,
    ...computeNetRoi(grossMonthlyOpportunity, investment),
  }
}

export function calcSpeedToLead(inputs, scenario) {
  const monthlyLeads = Number(inputs.monthlyLeads) || 0
  const currentCloseRate = Number(inputs.currentCloseRate) / 100 || 0
  const improvedCloseRate = applyScenario(inputs.improvedCloseRate, scenario) / 100
  const avgDealValue = Number(inputs.avgDealValue) || 0
  const investment = Number(inputs.investment) || 0

  const currentCustomers = monthlyLeads * currentCloseRate
  const improvedCustomers = monthlyLeads * improvedCloseRate
  const extraCustomers = Math.max(0, improvedCustomers - currentCustomers)
  const grossMonthlyOpportunity = extraCustomers * avgDealValue

  return {
    currentCustomers,
    improvedCustomers,
    extraCustomers,
    ...computeNetRoi(grossMonthlyOpportunity, investment),
  }
}

export function calcDatabaseReactivation(inputs, scenario) {
  const databaseSize = Number(inputs.databaseSize) || 0
  const reactivationRate = applyScenario(inputs.reactivationRate, scenario) / 100
  const avgCustomerValue = Number(inputs.avgCustomerValue) || 0
  const investment = Number(inputs.investment) || 0

  const recoveredCustomers = databaseSize * reactivationRate
  const grossCampaignOpportunity = recoveredCustomers * avgCustomerValue
  const netCampaignGain = grossCampaignOpportunity - investment
  const roiMultiple = grossCampaignOpportunity > 0 && investment > 0
    ? grossCampaignOpportunity / investment
    : null
  const paybackPeriod = grossCampaignOpportunity > 0 && investment > 0
    ? investment / grossCampaignOpportunity
    : null

  return {
    recoveredCustomers,
    grossMonthlyOpportunity: grossCampaignOpportunity,
    investment,
    netMonthlyGain: netCampaignGain,
    twelveMonthNetReturn: netCampaignGain,
    roiMultiple,
    paybackPeriod,
  }
}

export function calcAiReceptionist(inputs, scenario) {
  const monthlyCallVolume = Number(inputs.monthlyCallVolume) || 0
  const avgCallDuration = applyScenario(inputs.avgCallDuration, scenario)
  const humanHourlyCost = Number(inputs.humanHourlyCost) || 0
  const aiCostPerMinute = Number(inputs.aiCostPerMinute) || 0
  const investment = Number(inputs.investment) || 0

  const totalCallMinutes = monthlyCallVolume * avgCallDuration
  const humanMonthlyCost = (totalCallMinutes / 60) * humanHourlyCost
  const aiUsageCost = totalCallMinutes * aiCostPerMinute
  const grossMonthlySavings = Math.max(0, humanMonthlyCost - aiUsageCost)

  return {
    totalCallMinutes,
    humanMonthlyCost,
    aiUsageCost,
    ...computeNetRoi(grossMonthlySavings, investment),
  }
}

// ---------- Formatting ----------

export function formatCurrency(value) {
  if (value === null || value === undefined || Number.isNaN(value)) return 'N/A'
  const n = Number(value)
  const sign = n < 0 ? '-' : ''
  return `${sign}$${Math.abs(n).toLocaleString('en-US', { maximumFractionDigits: 0 })}`
}

export function formatMultiple(value) {
  if (value === null || value === undefined || Number.isNaN(value)) return 'N/A'
  return `${value.toFixed(1)}x`
}

export function formatMonths(value) {
  if (value === null || value === undefined || Number.isNaN(value)) return 'N/A'
  if (value < 1) return '< 1 month'
  return `${value.toFixed(1)} months`
}

export function formatPercent(value) {
  if (value === null || value === undefined || Number.isNaN(value)) return 'N/A'
  return `${Number(value).toLocaleString('en-US', { maximumFractionDigits: 1 })}%`
}
