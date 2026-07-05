import { useId, useState } from 'react'
import { Info } from 'lucide-react'

export default function Tooltip({ text }) {
  const [open, setOpen] = useState(false)
  const id = useId()

  return (
    <span className="relative inline-flex">
      <button
        type="button"
        aria-label="More information"
        aria-describedby={id}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen((o) => !o)}
        className="text-graphite-400 hover:text-signal-blue transition-colors"
      >
        <Info size={14} strokeWidth={2} />
      </button>
      {open && (
        <span
          id={id}
          role="tooltip"
          className="absolute z-50 left-1/2 -translate-x-1/2 bottom-full mb-2 w-56 rounded-lg border border-graphite-600 bg-graphite-850 px-3 py-2 text-xs leading-relaxed text-graphite-200 shadow-2xl"
        >
          {text}
        </span>
      )}
    </span>
  )
}
