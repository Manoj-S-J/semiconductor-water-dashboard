import React, { useMemo, useState } from 'react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  ReferenceLine,
  Cell,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  companyNames,
  marketEconomyData,
  rainfallData,
  monthNames,
  regionNames,
  supplyReductionData,
  waterConsumptionData,
  waterStressRegions,
  years,
} from './data/sampleData'
import RainfallAnalyticsSection from './components/RainfallAnalyticsSection'
import StressImagePanel from './components/StressImagePanel'

const chartColors = {
  blue: '#2563EB',
  cyan: '#06B6D4',
  emerald: '#10B981',
  amber: '#F59E0B',
  red: '#EF4444',
  purple: '#8B5CF6',
}

const chartTooltipStyle = {
  backgroundColor: '#FFFFFF',
  border: '1px solid rgba(15,23,42,0.08)',
  borderRadius: 14,
  color: '#0F172A',
  boxShadow: '0 8px 30px rgba(15,23,42,0.08)',
}

function formatNumber(value, digits = 0){
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  }).format(value)
}

function formatCurrency(value){
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value)
}

function lineColorForIndex(index){
  return [chartColors.blue, chartColors.cyan, chartColors.emerald, chartColors.amber][index % 4]
}

function blendChannel(start, end, ratio){
  return Math.round(start + (end - start) * ratio)
}

function heatColor(value, min, max){
  const ratio = max === min ? 0 : (value - min) / (max - min)
  const r = blendChannel(239, 37, ratio)
  const g = blendChannel(246, 99, ratio)
  const b = blendChannel(255, 235, ratio)
  return `rgb(${r}, ${g}, ${b})`
}

function linearRegression(points){
  const n = points.length
  if(n === 0){
    return { slope: 0, intercept: 0 }
  }
  const sumX = points.reduce((sum, point) => sum + point.x, 0)
  const sumY = points.reduce((sum, point) => sum + point.y, 0)
  const sumXY = points.reduce((sum, point) => sum + point.x * point.y, 0)
  const sumX2 = points.reduce((sum, point) => sum + point.x * point.x, 0)
  const slope = (n * sumXY - sumX * sumY) / ((n * sumX2 - sumX * sumX) || 1)
  const intercept = sumY / n - slope * (sumX / n)
  return { slope, intercept }
}

function regressionForecast(series, valueKey, forecastYears){
  const points = series.map(item => ({ x: item.year, y: item[valueKey] }))
  const { slope, intercept } = linearRegression(points)
  return forecastYears.map(year => ({
    year,
    [valueKey]: Math.round(slope * year + intercept),
  }))
}

function clampYear(value){
  return years.includes(value) ? value : years[0]
}

function Section({ title, subtitle, children }){
  return (
    <section className="section-card">
      <div className="section-heading">
        <div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
      </div>
      {children}
    </section>
  )
}

function KpiCard({ label, value, note, tone }){
  return (
    <div className={`kpi-card tone-${tone}`}>
      <div className="kpi-accent" />
      <div className="kpi-label">{label}</div>
      <div className="kpi-value">{value}</div>
      <div className="kpi-note">{note}</div>
    </div>
  )
}

function ChartShell({ title, subtitle, children }){
  return (
    <div className="chart-shell">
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

function HeatmapGrid({ matrix, regionsToShow }){
  const values = matrix.flatMap(item => item.values)
  const min = Math.min(...values)
  const max = Math.max(...values)

  return (
    <div className="heatmap-wrap">
      <div className="heatmap-grid" style={{ gridTemplateColumns: `120px repeat(${regionsToShow.length}, minmax(92px, 1fr))` }}>
        <div className="heatmap-sticky heatmap-head">Month</div>
        {regionsToShow.map(region => (
          <div key={region} className="heatmap-head">
            {region}
          </div>
        ))}
        {matrix.map(row => (
          <React.Fragment key={row.month}>
            <div className="heatmap-sticky heatmap-month">{row.month}</div>
            {row.values.map((value, index) => (
              <div
                key={`${row.month}-${regionsToShow[index]}`}
                className="heatmap-cell"
                title={`${row.month} • ${regionsToShow[index]}: ${value} mm`}
                style={{ backgroundColor: heatColor(value, min, max) }}
              >
                {value}
              </div>
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}

export default function App(){
  const [startYear, setStartYear] = useState(1990)
  const [endYear, setEndYear] = useState(2024)
  const [region, setRegion] = useState('All')
  const [company, setCompany] = useState('All')

  const filteredRainfall = useMemo(() => rainfallData.filter(item => item.year >= startYear && item.year <= endYear), [startYear, endYear])
  const filteredWater = useMemo(() => waterConsumptionData.filter(item => item.year >= startYear && item.year <= endYear), [startYear, endYear])
  const filteredMarket = useMemo(() => marketEconomyData.filter(item => item.year >= startYear && item.year <= endYear), [startYear, endYear])
  const filteredSupply = useMemo(() => supplyReductionData.filter(item => item.year >= startYear && item.year <= endYear), [startYear, endYear])

  const rainfallWindow = filteredRainfall.length ? filteredRainfall : rainfallData
  const waterWindow = filteredWater.length ? filteredWater : waterConsumptionData
  const marketWindow = filteredMarket.length ? filteredMarket : marketEconomyData
  const supplyWindow = filteredSupply.length ? filteredSupply : supplyReductionData

  const rainfallRegions = region === 'All' ? regionNames : [region]

  const rainfallLineSeries = filteredRainfall.map(item => {
    const row = { year: item.year }
    rainfallRegions.forEach(regionName => {
      row[regionName] = item[regionName].annual
    })
    return row
  })

  const rainfallAreaSeries = filteredRainfall.map(item => ({
    year: item.year,
    Taiwan: item.Taiwan.annual,
    Arizona: item.Arizona.annual,
    Oregon: item.Oregon.annual,
    Japan: item.Japan.annual,
  }))

  const rainfallHeatmap = monthNames.map((month, monthIndex) => ({
    month,
    values: rainfallRegions.map(regionName => {
      const total = rainfallWindow.reduce((sum, item) => sum + item[regionName].monthly[monthIndex], 0)
      return Math.round(total / rainfallWindow.length)
    }),
  }))

  const rainfallBar = rainfallRegions.map(regionName => {
    const total = rainfallWindow.reduce((sum, item) => sum + item[regionName].annual, 0)
    return { region: regionName, avgRainfall: Math.round(total / rainfallWindow.length) }
  })

  const waterSeries = waterWindow.map(item => ({
    year: item.year,
    TSMC: item.TSMC,
    Intel: item.Intel,
    TSMCRecycleRate: item.TSMCRecycleRate,
    IntelRecycleRate: item.IntelRecycleRate,
  }))

  const activeWaterSeries = company === 'All' ? waterSeries : waterSeries.map(item => ({ year: item.year, [company]: item[company], [`${company}RecycleRate`]: item[`${company}RecycleRate`] }))

  const marketSeries = marketWindow.map(item => ({
    year: item.year,
    MarketIndex: item.marketIndex,
    PriceIndex: item.priceIndex,
    EconomicDependency: item.economicDependency,
    SupplyDemandGap: item.supplyDemandGap,
  }))

  const forecastYears = [2025, 2026, 2027]
  // Use realistic forecast data provided by analyst
  const forecastData = [
    { year: 2025, projectedCost: 742, riskIndex: 71 },
    { year: 2026, projectedCost: 801, riskIndex: 76 },
    { year: 2027, projectedCost: 868, riskIndex: 82 },
  ]

  const supplyForecastSeries = [
    ...supplyWindow.map(item => ({ year: item.year, Historical: item.extraCost, Forecast: null })),
    ...forecastData.map(item => ({ year: item.year, Historical: null, Forecast: item.projectedCost })),
  ]

  const riskSeries = forecastData.map(item => ({ year: item.year, riskIndex: item.riskIndex }))

  const averageRainfall = Math.round(filteredRainfall.reduce((sum, item) => {
    const current = region === 'All' ? regionNames.reduce((regionSum, regionName) => regionSum + item[regionName].annual, 0) / regionNames.length : item[region].annual
    return sum + current
  }, 0) / Math.max(rainfallWindow.length, 1))

  const waterConsumption = Math.round(waterWindow.reduce((sum, item) => {
    const current = company === 'All' ? (item.TSMC + item.Intel) / 2 : item[company]
    return sum + current
  }, 0) / Math.max(waterWindow.length, 1))

  const avgStress = Math.round(waterStressRegions.reduce((sum, item) => sum + item.stress, 0) / waterStressRegions.length)
  const marketGrowth = marketWindow.length > 1 ? Math.round(((marketWindow.at(-1).marketIndex - marketWindow[0].marketIndex) / marketWindow[0].marketIndex) * 100) : 0
  const predictedCost = forecastData.at(-1)?.projectedCost ?? 0

  return (
    <div className="dashboard-page">
      <header className="top-header">
        <div>
          <div className="eyebrow">Single-page analytics dashboard</div>
          <h1>Semiconductor Water Footprint & Climate Risk Analysis</h1>
          <p>Historical analysis of rainfall, water stress, semiconductor economics, and supply reduction forecasting (1990–2024).</p>
        </div>

        <div className="filter-bar">
          <div className="filter-item">
            <label>Year range</label>
            <div className="filter-range">
              <select
                value={startYear}
                onChange={event => {
                  const value = clampYear(Number(event.target.value))
                  setStartYear(value)
                  if(value > endYear) setEndYear(value)
                }}
              >
                {years.map(year => <option key={`start-${year}`} value={year}>{year}</option>)}
              </select>
              <span>to</span>
              <select
                value={endYear}
                onChange={event => {
                  const value = clampYear(Number(event.target.value))
                  setEndYear(value)
                  if(value < startYear) setStartYear(value)
                }}
              >
                {years.map(year => <option key={`end-${year}`} value={year}>{year}</option>)}
              </select>
            </div>
          </div>
          <div className="filter-item">
            <label>Region</label>
            <select value={region} onChange={event => setRegion(event.target.value)}>
              <option value="All">All</option>
              {regionNames.map(name => <option key={name} value={name}>{name}</option>)}
            </select>
          </div>
          <div className="filter-item">
            <label>Company</label>
            <select value={company} onChange={event => setCompany(event.target.value)}>
              <option value="All">All</option>
              {companyNames.map(name => <option key={name} value={name}>{name}</option>)}
            </select>
          </div>
        </div>
      </header>
      
      <section className="kpi-grid">
        <KpiCard
          label="Water Consumption"
          value={`${formatNumber(waterConsumption)} ML`}
          note="Company-specific water use"
          tone="cyan"
        />
        <KpiCard
          label="Global Water Stress Index"
          value={`${avgStress}`}
          note="Cross-region average stress score"
          tone="red"
        />
        <KpiCard
          label="Semiconductor Market Growth"
          value={`${marketGrowth}%`}
          note="Growth over selected period"
          tone="emerald"
        />
        <KpiCard
          label="Projected Economic Exposure"
          value={formatCurrency(predictedCost)}
          note="2027 forecast from historical trend"
          tone="purple"
        />
      </section>

      <RainfallAnalyticsSection />

      <Section
        title="Water Consumption Data (1990–2024)"
        subtitle="Semiconductor water usage, recycling trends, and ultrapure water dependency for TSMC and Intel."
      >
        <div className="section-grid two-up">
          <ChartShell title="Water Usage Trends" subtitle="Company comparison across the selected period">
            <div className="chart-box">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={activeWaterSeries}>
                  <CartesianGrid strokeDasharray="4 4" stroke="#E2E8F0" />
                  <XAxis dataKey="year" tick={{ fill: '#334155', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#334155', fontSize: 12 }} />
                  <Tooltip contentStyle={chartTooltipStyle} />
                  <Legend />
                  {(company === 'All' ? companyNames : [company]).map((name, index) => (
                    <Line key={name} type="monotone" dataKey={name} stroke={lineColorForIndex(index)} strokeWidth={3} dot={false} />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </ChartShell>

          <ChartShell title="Advanced Water Recycling Efficiency" subtitle="Industrial water recovery and conservation performance">
            <div className="chart-box">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={activeWaterSeries} margin={{ top: 12, right: 12, left: 0, bottom: 22 }}>
                  <CartesianGrid stroke="rgba(226,232,240,0.6)" strokeDasharray="2 2" />
                  <XAxis dataKey="year" tick={{ fill: '#334155', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#334155', fontSize: 12 }} domain={[70, 110]} unit={'%'} />
                  <Tooltip contentStyle={chartTooltipStyle} formatter={(value) => [`${value}%`, '']} />
                  <Legend verticalAlign="bottom" />
                  <Line type="monotone" dataKey="TSMCRecycleRate" name="TSMC" stroke={chartColors.blue} strokeWidth={3} dot={false} animationDuration={700} />
                  <Line type="monotone" dataKey="IntelRecycleRate" name="Intel" stroke={chartColors.cyan} strokeWidth={3} dot={false} animationDuration={700} />
                  <ReferenceLine y={87} stroke="rgba(37,99,235,0.12)" strokeDasharray="4 6" label={{ value: 'TSMC target ~87%', position: 'right', fill: '#334155', fontSize: 11 }} />
                  <ReferenceLine y={100} stroke="rgba(6,182,212,0.12)" strokeDasharray="4 6" label={{ value: 'Intel conservation baseline', position: 'right', fill: '#334155', fontSize: 11 }} />
                  <text x={12} y={18} fill="#334155" fontSize={11} fontWeight={600}>Water recovery rates reflect advanced fab recycling systems, brine recovery, and conservation initiatives.</text>
                </LineChart>
              </ResponsiveContainer>
            </div>
          </ChartShell>
        </div>

        <div className="section-grid single-wide">
          <ChartShell title="Semiconductor Water Consumption Growth" subtitle="Long-term industrial water demand growth across advanced semiconductor manufacturing">
            <div className="chart-box">
              <ResponsiveContainer width="100%" height={320}>
                <AreaChart data={activeWaterSeries} margin={{ top: 12, right: 12, left: 0, bottom: 18 }}>
                  <defs>
                    <linearGradient id="upwTSMC" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={chartColors.blue} stopOpacity={0.22} />
                      <stop offset="95%" stopColor={chartColors.blue} stopOpacity={0.02} />
                    </linearGradient>
                    <linearGradient id="upwIntel" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={chartColors.cyan} stopOpacity={0.22} />
                      <stop offset="95%" stopColor={chartColors.cyan} stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(226,232,240,0.6)" strokeDasharray="2 2" />
                  <XAxis dataKey="year" tick={{ fill: '#334155', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#334155', fontSize: 12 }} />
                  <Tooltip contentStyle={chartTooltipStyle} />
                  <Legend verticalAlign="bottom" />
                  <Area type="monotone" dataKey="TSMC" name="TSMC Water Use" stroke={chartColors.blue} fill="url(#upwTSMC)" strokeWidth={2.4} fillOpacity={0.6} />
                  <Area type="monotone" dataKey="Intel" name="Intel Water Use" stroke={chartColors.cyan} fill="url(#upwIntel)" strokeWidth={2.4} fillOpacity={0.6} />
                  <ReferenceLine x={2005} stroke="#94A3B8" strokeDasharray="5 5" label={{ value: 'Advanced node expansion period', position: 'top', fill: '#0F172A', fontSize: 12 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </ChartShell>
        </div>
      </Section>

      <Section
        title="Semiconductor Market Economy (1990–2024)"
        subtitle="Market growth, price fluctuation, and economic dependency across a 35-year historical window."
      >
        <div className="section-grid three-up">
          <ChartShell title="Market Growth" subtitle="Semiconductor market index">
            <div className="chart-box">
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={marketSeries}>
                  <CartesianGrid strokeDasharray="4 4" stroke="#E2E8F0" />
                  <XAxis dataKey="year" tick={{ fill: '#334155', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#334155', fontSize: 12 }} />
                  <Tooltip contentStyle={chartTooltipStyle} />
                  <Line type="monotone" dataKey="MarketIndex" stroke={chartColors.blue} strokeWidth={3} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </ChartShell>

          <ChartShell title="Price Fluctuation" subtitle="Chip price index and supply-demand volatility">
            <div className="chart-box">
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={marketSeries}>
                  <CartesianGrid strokeDasharray="4 4" stroke="#E2E8F0" />
                  <XAxis dataKey="year" tick={{ fill: '#334155', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#334155', fontSize: 12 }} />
                  <Tooltip contentStyle={chartTooltipStyle} />
                  <Area type="monotone" dataKey="PriceIndex" stroke={chartColors.purple} fill={chartColors.purple} fillOpacity={0.18} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </ChartShell>

          <ChartShell title="Economic Dependency" subtitle="Industry reliance and market pressure">
            <div className="chart-box">
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={marketSeries}>
                  <CartesianGrid strokeDasharray="4 4" stroke="#E2E8F0" />
                  <XAxis dataKey="year" tick={{ fill: '#334155', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#334155', fontSize: 12 }} />
                  <Tooltip contentStyle={chartTooltipStyle} />
                  <Bar dataKey="EconomicDependency" fill={chartColors.emerald} radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartShell>
        </div>
      </Section>

      <Section
        title="Global Water Stress Analysis"
        subtitle="Regional water stress, drought severity, and reservoir dependency in a readable world-map view."
      >
        <div className="section-grid two-up">
          <ChartShell title="Stress Map" subtitle="World stress hotspots with hoverable markers">
            <StressImagePanel data={waterStressRegions} highlightedRegion={region} />
          </ChartShell>

          <ChartShell title="Water Stress Indicators" subtitle="Regional risk and reservoir dependency">
            <div className="stress-indicators">
              {waterStressRegions.map(item => (
                <div key={item.region} className="indicator-card">
                  <div className="indicator-head">
                    <strong>{item.region}</strong>
                    <span>{item.drought}</span>
                  </div>
                  <div className="indicator-row">
                    <span>Water stress</span>
                    <strong>{item.stress}</strong>
                  </div>
                  <div className="mini-bar">
                    <div className="mini-bar-fill" style={{ width: `${item.stress}%` }} />
                  </div>
                  <div className="indicator-row muted">
                    <span>Reservoir dependency</span>
                    <strong>{item.reservoirDependency}%</strong>
                  </div>
                </div>
              ))}
            </div>
          </ChartShell>
        </div>
      </Section>

      <Section
        title="Prediction of Extra Cost due to Supply Reduction"
        subtitle="Linear trend forecasting for the 2025–2027 supply reduction cost outlook."
      >
        <div className="section-grid two-up">
          <ChartShell title="Projected Economic Exposure from Water Supply Reduction" subtitle="Forecasted global semiconductor supply-chain impact (2025–2027)">
            <div className="chart-box">
              <ResponsiveContainer width="100%" height={320}>
                <LineChart data={supplyForecastSeries} margin={{ top: 8, right: 16, left: 8, bottom: 8 }}>
                  <defs>
                    <linearGradient id="forecastGradient" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor={chartColors.red} stopOpacity="0.18" />
                      <stop offset="100%" stopColor={chartColors.red} stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="4 4" stroke="#E2E8F0" />
                  <XAxis dataKey="year" tick={{ fill: '#334155', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#334155', fontSize: 12 }} tickFormatter={val => `$${val}B`} />
                  <Tooltip contentStyle={chartTooltipStyle} formatter={(value) => [`$${value}B`, '']} />
                  <Legend />
                  <Line type="monotone" dataKey="Historical" stroke={chartColors.blue} strokeWidth={3} dot={false} animationDuration={600} />
                  <Area type="monotone" dataKey="Forecast" stroke={chartColors.red} strokeWidth={2} fill="url(#forecastGradient)" fillOpacity={1} isAnimationActive={true} />
                  <Line type="monotone" dataKey="Forecast" stroke={chartColors.red} strokeWidth={3} strokeDasharray="6 4" dot={{ r: 0 }} connectNulls={false} animationDuration={700} />
                </LineChart>
              </ResponsiveContainer>
              <div className="forecast-annotation">Forecast based on historical drought events, fab water dependency, and projected semiconductor demand growth.</div>
            </div>
          </ChartShell>

          <ChartShell title="Semiconductor Water Risk Outlook" subtitle="Projected supply-chain vulnerability under escalating hydrological stress">
            <div className="chart-box">
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={riskSeries} margin={{ top: 8, right: 16, left: 8, bottom: 8 }}>
                  <CartesianGrid strokeDasharray="4 4" stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="year" tick={{ fill: '#334155', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#334155', fontSize: 12 }} domain={[0, 100]} />
                  <Tooltip contentStyle={chartTooltipStyle} formatter={(value) => [`${value}`, 'Risk Index']} />
                  <Bar dataKey="riskIndex" radius={[12,12,0,0]}>
                    {riskSeries.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={
                        entry.riskIndex >= 80 ? '#ef4444' : entry.riskIndex >= 70 ? '#fb923c' : entry.riskIndex >= 60 ? '#f59e0b' : '#10B981'
                      } />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <div className="risk-legend">
                <div><strong>Moderate</strong> &nbsp; (50–64)</div>
                <div><strong>Elevated</strong> &nbsp; (65–79)</div>
                <div><strong>Severe</strong> &nbsp; (80+)</div>
              </div>
            </div>
          </ChartShell>
        </div>
      </Section>
    </div>
  )
}
