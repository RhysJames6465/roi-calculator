import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { formatCurrency } from '../lib/calculations'

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="glass-card rounded-lg px-3 py-2 text-xs">
      <div className="text-graphite-400">{label}</div>
      <div className="tabular mt-0.5 font-medium text-graphite-100">
        {formatCurrency(payload[0].value)}
      </div>
    </div>
  )
}

export default function ProjectionChart({ data, campaignMode }) {
  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="mb-1 text-xs uppercase tracking-wider text-graphite-400">
        {campaignMode ? '12-Month Campaign Projection' : '12-Month Net Return Projection'}
      </div>
      <div className="mb-3 text-sm text-graphite-300">Cumulative net return, month 1 through month 12</div>
      <div className="h-56 sm:h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="netReturnFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-signal-blue)" stopOpacity={0.35} />
                <stop offset="100%" stopColor="var(--color-signal-blue)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fill: 'var(--color-graphite-400)', fontSize: 11 }}
              axisLine={{ stroke: 'rgba(255,255,255,0.08)' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: 'var(--color-graphite-400)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={56}
              tickFormatter={(v) => `$${Math.round(v / 1000)}k`}
            />
            <Tooltip content={<ChartTooltip />} cursor={{ stroke: 'var(--color-signal-blue)', strokeOpacity: 0.3 }} />
            <Area
              type="monotone"
              dataKey="cumulative"
              stroke="var(--color-signal-blue)"
              strokeWidth={2}
              fill="url(#netReturnFill)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
