import React from 'react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { rainfallData } from '../data/rainfallDataset'

const colors = {
  taiwan: '#2563EB',
  japan: '#F59E0B',
  oregon: '#10B981',
  arizona: '#06B6D4',
}

const tooltipStyle = {
  backgroundColor: '#FFFFFF',
  border: '1px solid rgba(15, 23, 42, 0.08)',
  borderRadius: 14,
  color: '#0F172A',
  boxShadow: '0 8px 30px rgba(15, 23, 42, 0.08)',
}

function VariabilityTooltip({ active, payload, label }){
  if(!active || !payload || !payload.length) return null
  const entries = payload.reduce((acc, p) => {
    if(p && typeof p.value === 'number') acc.push({ name: p.name, value: p.value, color: p.color || p.stroke })
    return acc
  }, [])

  return (
    <div style={{ background: '#fff', borderRadius: 12, padding: 12, boxShadow: '0 8px 30px rgba(15,23,42,0.08)', border: '1px solid rgba(15,23,42,0.06)', color: '#0F172A' }}>
      <div style={{ fontWeight: 700, marginBottom: 6 }}>{label}</div>
      {entries.map(e => (
        <div key={e.name} style={{ display: 'flex', justifyContent: 'space-between', minWidth: 180 }}>
          <div style={{ color: e.color, fontWeight: 700 }}>{e.name}:</div>
          <div style={{ textAlign: 'right' }}>{Math.round(e.value)} mm</div>
        </div>
      ))}
    </div>
  )
}

function ChartCard({ title, subtitle, children }){
  return (
    <div className="chart-shell rainfall-chart-card">
      <div className="chart-shell-head">
        <div>
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </div>
      </div>
      {children}
    </div>
  )
}

function rainfallLabel({ x, y, width, label, color }){
  if(!x || !y || !width) return null
  return (
    <g>
      <rect x={x + width / 2 - 54} y={y - 34} rx="999" ry="999" width="108" height="24" fill="#EFF6FF" stroke="rgba(37,99,235,0.16)" />
      <text x={x + width / 2} y={y - 18} textAnchor="middle" fill={color || '#0F172A'} fontSize="11" fontWeight="700">
        {label}
      </text>
    </g>
  )
}
export default function RainfallAnalyticsSection(){
  return (
    <section className="section-card rainfall-section-card">
      <div className="section-heading">
        <div>
          <h2>Rainfall Data (1990–2025)</h2>
          <p>Historical rainfall trends, variability, and regional comparison across Taiwan, Japan, Oregon, and Arizona.</p>
        </div>
      </div>

      <div className="section-grid two-up rainfall-grid">
        <ChartCard
          title="Historical Rainfall Trends"
          subtitle="Annual rainfall by semiconductor regions (1990–2025)"
        >
          <div className="chart-box rainfall-chart-box">
            <ResponsiveContainer width="100%" height={340}>
              <LineChart data={rainfallData} margin={{ top: 18, right: 20, bottom: 36, left: 0 }}>
                <defs>
                  <filter id="rainGlowTaiwan" x="-40%" y="-40%" width="180%" height="180%">
                    <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#2563EB" floodOpacity="0.25" />
                  </filter>
                  <filter id="rainGlowJapan" x="-40%" y="-40%" width="180%" height="180%">
                    <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#F59E0B" floodOpacity="0.22" />
                  </filter>
                  <filter id="rainGlowOregon" x="-40%" y="-40%" width="180%" height="180%">
                    <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#10B981" floodOpacity="0.24" />
                  </filter>
                  <filter id="rainGlowArizona" x="-40%" y="-40%" width="180%" height="180%">
                    <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#06B6D4" floodOpacity="0.24" />
                  </filter>
                </defs>
                <CartesianGrid strokeDasharray="4 4" stroke="#E2E8F0" />
                <XAxis dataKey="year" tick={{ fill: '#334155', fontSize: 12 }} />
                <YAxis tick={{ fill: '#334155', fontSize: 12 }} width={52} label={{ value: 'Rainfall (mm)', angle: -90, position: 'insideLeft', fill: '#334155', fontSize: 12 }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend verticalAlign="bottom" iconType="line" wrapperStyle={{ paddingTop: 16, color: '#334155' }} />
                <ReferenceLine x={2003} stroke="#94A3B8" strokeDasharray="5 5" label={{ value: 'Global Dip', position: 'top', fill: '#0F172A', fontSize: 12, fontWeight: 700 }} />
                <ReferenceLine x={2016} stroke="#94A3B8" strokeDasharray="5 5" label={{ value: 'Extreme Rainfall Peak', position: 'top', fill: '#0F172A', fontSize: 12, fontWeight: 700 }} />
                <Line
                  type="monotone"
                  dataKey="taiwan"
                  name="Taiwan"
                  stroke={colors.taiwan}
                  strokeWidth={3}
                  dot={false}
                  activeDot={{ r: 6 }}
                  filter="url(#rainGlowTaiwan)"
                  isAnimationActive
                  animationDuration={900}
                />
                <Line
                  type="monotone"
                  dataKey="japan"
                  name="Japan"
                  stroke={colors.japan}
                  strokeWidth={3}
                  dot={false}
                  activeDot={{ r: 6 }}
                  filter="url(#rainGlowJapan)"
                  isAnimationActive
                  animationDuration={900}
                />
                <Line
                  type="monotone"
                  dataKey="oregon"
                  name="Oregon"
                  stroke={colors.oregon}
                  strokeWidth={3}
                  dot={false}
                  activeDot={{ r: 6 }}
                  filter="url(#rainGlowOregon)"
                  isAnimationActive
                  animationDuration={900}
                />
                <Line
                  type="monotone"
                  dataKey="arizona"
                  name="Arizona"
                  stroke={colors.arizona}
                  strokeWidth={3}
                  dot={false}
                  activeDot={{ r: 6 }}
                  filter="url(#rainGlowArizona)"
                  isAnimationActive
                  animationDuration={900}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard
          title="Rainfall Variability"
            subtitle="Independent regional rainfall fluctuations and long-term climate variability"
        >
          <div className="chart-box rainfall-chart-box">
            <ResponsiveContainer width="100%" height={340}>
              <AreaChart data={rainfallData} margin={{ top: 18, right: 20, bottom: 36, left: 0 }}>
                {/* Custom tooltip renderer for independent region values */}
                
                <defs>
                  <linearGradient id="rainTaiwan" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={colors.taiwan} stopOpacity={0.42} />
                    <stop offset="95%" stopColor={colors.taiwan} stopOpacity={0.04} />
                  </linearGradient>
                  <linearGradient id="rainJapan" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={colors.japan} stopOpacity={0.38} />
                    <stop offset="95%" stopColor={colors.japan} stopOpacity={0.05} />
                  </linearGradient>
                  <linearGradient id="rainOregon" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={colors.oregon} stopOpacity={0.34} />
                    <stop offset="95%" stopColor={colors.oregon} stopOpacity={0.04} />
                  </linearGradient>
                  <linearGradient id="rainArizona" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={colors.arizona} stopOpacity={0.32} />
                    <stop offset="95%" stopColor={colors.arizona} stopOpacity={0.04} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(226,232,240,0.5)" strokeDasharray="2 2" />
                <XAxis dataKey="year" tick={{ fill: '#334155', fontSize: 12 }} />
                <YAxis tick={{ fill: '#334155', fontSize: 12 }} width={52} domain={[0, 3500]} label={{ value: 'Rainfall (mm)', angle: -90, position: 'insideLeft', fill: '#334155', fontSize: 12 }} />
                <ReferenceLine x={2003} stroke="#94A3B8" strokeDasharray="5 5" label={{ value: 'Global Dip', position: 'top', fill: '#0F172A', fontSize: 12, fontWeight: 700 }} />
                <ReferenceLine x={2016} stroke="#94A3B8" strokeDasharray="5 5" label={{ value: 'Extreme Rainfall Peak', position: 'top', fill: '#0F172A', fontSize: 12, fontWeight: 700 }} />
                <Tooltip content={<VariabilityTooltip />} wrapperStyle={tooltipStyle} />
                <Legend verticalAlign="bottom" iconType="circle" wrapperStyle={{ paddingTop: 16, color: '#334155' }} />
                <Area type="monotone" dataKey="taiwan" name="Taiwan" stroke={colors.taiwan} fill="url(#rainTaiwan)" strokeWidth={2.4} fillOpacity={0.32} isAnimationActive animationDuration={900} />
                <Area type="monotone" dataKey="japan" name="Japan" stroke={colors.japan} fill="url(#rainJapan)" strokeWidth={2.4} fillOpacity={0.28} isAnimationActive animationDuration={900} />
                <Area type="monotone" dataKey="oregon" name="Oregon" stroke={colors.oregon} fill="url(#rainOregon)" strokeWidth={2.4} fillOpacity={0.26} isAnimationActive animationDuration={900} />
                <Area type="monotone" dataKey="arizona" name="Arizona" stroke={colors.arizona} fill="url(#rainArizona)" strokeWidth={2.4} fillOpacity={0.24} isAnimationActive animationDuration={900} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>
    </section>
  )
}
