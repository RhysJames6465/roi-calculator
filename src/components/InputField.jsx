import { useEffect, useState } from 'react'
import Tooltip from './Tooltip'

export default function InputField({ label, tooltip, value, onChange, suffix, prefix, step = 1, min = 0 }) {
  const [text, setText] = useState(Number.isFinite(value) ? value.toString() : '')

  // Sync when the value changes from outside (preset / pricing mode / scenario),
  // but not while the user is mid-edit typing an equivalent number (e.g. "1." === 1),
  // so partial decimals aren't clobbered on each keystroke.
  useEffect(() => {
    if (Number(text) !== Number(value)) {
      setText(Number.isFinite(value) ? value.toString() : '')
    }
  }, [value]) // eslint-disable-line react-hooks/exhaustive-deps

  function handleChange(e) {
    const raw = e.target.value
    setText(raw)
    onChange(raw === '' ? 0 : Number(raw))
  }

  return (
    <label className="block">
      <span className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-graphite-200">
        {label}
        {tooltip && <Tooltip text={tooltip} />}
      </span>
      <div className="flex items-center rounded-xl border border-graphite-600 bg-graphite-900/60 px-3 py-2.5 transition-colors focus-within:border-signal-blue/70 focus-within:ring-1 focus-within:ring-signal-blue/40">
        {prefix && <span className="mr-1 text-graphite-400 text-sm">{prefix}</span>}
        <input
          type="number"
          inputMode="decimal"
          step={step}
          min={min}
          value={text}
          onChange={handleChange}
          className="tabular w-full bg-transparent text-graphite-100 placeholder-graphite-500 outline-none"
        />
        {suffix && <span className="ml-1 text-graphite-400 text-sm">{suffix}</span>}
      </div>
    </label>
  )
}
