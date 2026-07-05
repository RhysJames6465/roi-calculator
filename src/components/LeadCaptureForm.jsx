import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

const REVENUE_RANGES = ['Under $10k/mo', '$10k–$50k/mo', '$50k–$150k/mo', '$150k+/mo']
const INTERESTS = [
  'Missed Call Text-Back',
  'Speed-to-Lead Automation',
  'Database Reactivation',
  'AI Receptionist',
  'Not Sure Yet',
]

const initialForm = {
  name: '',
  email: '',
  phone: '',
  businessType: '',
  revenueRange: REVENUE_RANGES[0],
  interest: INTERESTS[0],
}

export default function LeadCaptureForm() {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    // TODO: POST this payload to a GoHighLevel inbound webhook once the integration is wired up.
    // Kept in local component state only for this MVP — no backend call is made here.
    setSubmitted(true)
  }

  return (
    <div className="glass-card rounded-2xl p-5 sm:p-7">
      <h3 className="font-display text-xl sm:text-2xl font-medium text-graphite-100">
        Want a custom revenue leak report?
      </h3>
      <p className="mt-2 max-w-xl text-sm text-graphite-300">
        Send us your numbers and we'll review where automation could recover revenue, save time, or improve conversion.
      </p>

      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="success-glow mt-6 flex items-start gap-3 rounded-xl border border-signal-green/30 bg-signal-green/10 p-4"
          >
            <CheckCircle2 className="mt-0.5 shrink-0 text-signal-green" size={20} />
            <p className="text-sm text-graphite-100">
              Report request captured locally. GoHighLevel connection will be added next.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <Field label="Name">
              <input
                required
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
                className="field-input"
                placeholder="Jane Smith"
              />
            </Field>
            <Field label="Email">
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                className="field-input"
                placeholder="jane@business.com"
              />
            </Field>
            <Field label="Phone">
              <input
                value={form.phone}
                onChange={(e) => update('phone', e.target.value)}
                className="field-input"
                placeholder="(555) 000-0000"
              />
            </Field>
            <Field label="Business Type">
              <input
                value={form.businessType}
                onChange={(e) => update('businessType', e.target.value)}
                className="field-input"
                placeholder="e.g. HVAC, Dental Clinic"
              />
            </Field>
            <Field label="Monthly Revenue Range">
              <select
                value={form.revenueRange}
                onChange={(e) => update('revenueRange', e.target.value)}
                className="field-input"
              >
                {REVENUE_RANGES.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </Field>
            <Field label="Preferred Automation Interest">
              <select
                value={form.interest}
                onChange={(e) => update('interest', e.target.value)}
                className="field-input"
              >
                {INTERESTS.map((i) => (
                  <option key={i} value={i}>{i}</option>
                ))}
              </select>
            </Field>

            <button
              type="submit"
              className="sm:col-span-2 mt-2 rounded-xl bg-signal-blue px-5 py-3 font-medium text-graphite-950 transition-transform hover:scale-[1.01] active:scale-[0.99]"
            >
              Get My Custom Revenue Leak Report
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <label className="block text-sm">
      <span className="mb-1.5 block font-medium text-graphite-200">{label}</span>
      {children}
    </label>
  )
}
