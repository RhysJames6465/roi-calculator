export const TABS = [
  { id: 'missedCalls', label: 'Missed Calls' },
  { id: 'speedToLead', label: 'Speed to Lead' },
  { id: 'databaseReactivation', label: 'Database Reactivation' },
  { id: 'aiReceptionist', label: 'AI Receptionist' },
]

export const PRICING_MODES = {
  starter: { missedCalls: 497, speedToLead: 750, databaseReactivation: 750, aiReceptionist: 997 },
  growth: { missedCalls: 750, speedToLead: 997, databaseReactivation: 1250, aiReceptionist: 1497 },
  premium: { missedCalls: 997, speedToLead: 1497, databaseReactivation: 2000, aiReceptionist: 2497 },
  custom: { missedCalls: 497, speedToLead: 997, databaseReactivation: 750, aiReceptionist: 1497 },
}

export const PRICING_MODE_OPTIONS = [
  { id: 'starter', label: 'Starter' },
  { id: 'growth', label: 'Growth' },
  { id: 'premium', label: 'Premium' },
  { id: 'custom', label: 'Custom' },
]

export const BUSINESS_PRESETS = {
  localService: {
    label: 'Local Service Business',
    missedCalls: 60, recoveryRate: 20, avgCustomerValue: 450,
    monthlyLeads: 100, currentCloseRate: 12, improvedCloseRate: 18, avgDealValue: 750,
    databaseSize: 1500, reactivationRate: 2,
    monthlyCallVolume: 500, avgCallDuration: 4, humanHourlyCost: 30,
  },
  restaurant: {
    label: 'Restaurant / Hospitality',
    missedCalls: 80, recoveryRate: 15, avgCustomerValue: 85,
    monthlyLeads: 300, currentCloseRate: 8, improvedCloseRate: 12, avgDealValue: 120,
    databaseSize: 3000, reactivationRate: 3,
    monthlyCallVolume: 900, avgCallDuration: 2, humanHourlyCost: 28,
  },
  clinic: {
    label: 'Clinic / Appointment Business',
    missedCalls: 100, recoveryRate: 25, avgCustomerValue: 250,
    monthlyLeads: 180, currentCloseRate: 18, improvedCloseRate: 26, avgDealValue: 350,
    databaseSize: 2500, reactivationRate: 2,
    monthlyCallVolume: 1200, avgCallDuration: 3, humanHourlyCost: 35,
  },
  highTicket: {
    label: 'High-Ticket Service',
    missedCalls: 40, recoveryRate: 20, avgCustomerValue: 2500,
    monthlyLeads: 75, currentCloseRate: 10, improvedCloseRate: 16, avgDealValue: 5000,
    databaseSize: 1000, reactivationRate: 1.5,
    monthlyCallVolume: 400, avgCallDuration: 6, humanHourlyCost: 45,
  },
  realEstate: {
    label: 'Real Estate / Property',
    missedCalls: 70, recoveryRate: 18, avgCustomerValue: 3000,
    monthlyLeads: 150, currentCloseRate: 6, improvedCloseRate: 10, avgDealValue: 6000,
    databaseSize: 5000, reactivationRate: 1,
    monthlyCallVolume: 700, avgCallDuration: 5, humanHourlyCost: 40,
  },
}

export const DEFAULT_INVESTMENTS = {
  missedCalls: 497,
  speedToLead: 997,
  databaseReactivation: 750,
  aiReceptionist: 1497,
}

export const DEFAULT_AI_COST_PER_MINUTE = 0.09

export function buildDefaultInputs(presetKey = 'localService') {
  const p = BUSINESS_PRESETS[presetKey]
  return {
    missedCalls: {
      missedCalls: p.missedCalls,
      recoveryRate: p.recoveryRate,
      avgCustomerValue: p.avgCustomerValue,
      investment: DEFAULT_INVESTMENTS.missedCalls,
    },
    speedToLead: {
      monthlyLeads: p.monthlyLeads,
      currentCloseRate: p.currentCloseRate,
      improvedCloseRate: p.improvedCloseRate,
      avgDealValue: p.avgDealValue,
      investment: DEFAULT_INVESTMENTS.speedToLead,
    },
    databaseReactivation: {
      databaseSize: p.databaseSize,
      reactivationRate: p.reactivationRate,
      avgCustomerValue: p.avgCustomerValue,
      investment: DEFAULT_INVESTMENTS.databaseReactivation,
    },
    aiReceptionist: {
      monthlyCallVolume: p.monthlyCallVolume,
      avgCallDuration: p.avgCallDuration,
      humanHourlyCost: p.humanHourlyCost,
      aiCostPerMinute: DEFAULT_AI_COST_PER_MINUTE,
      investment: DEFAULT_INVESTMENTS.aiReceptionist,
    },
  }
}
