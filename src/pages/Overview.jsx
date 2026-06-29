import React from 'react'
import KPICard from '../components/KPICard'
import MapView from '../components/MapView'
import RiskGauge from '../components/RiskGauge'
import Hero from '../components/Hero'
import AIRiskPanel from '../components/AIRiskPanel'

export default function Overview(){
  return (
    <div className="page overview-page">
      <Hero />
      <h1 className="page-title">Executive Overview</h1>
      <AIRiskPanel />
      <section className="kpi-row">
        <KPICard title="Total Water Consumption" value="4.6B L" color="#00b7ff" />
        <KPICard title="Water Recycling Rate" value="22%" color="#00ff9d" />
        <KPICard title="Drought Severity" value="High" color="#ff5b5b" />
        <KPICard title="Economic Risk Exposure" value="$873.6B" color="#00b7ff" />
        <KPICard title="Annual Rainfall" value="1,980 mm" color="#00ff9d" />
        <KPICard title="Supply Chain Risk Premium" value="14.2%" color="#00b7ff" />
      </section>

      <section className="map-and-gauges">
        <div className="map-col"><MapView/></div>
        <div className="gauge-col"><RiskGauge/></div>
      </section>

      <section className="exec-summary glass">
        <h2>Executive Summary</h2>
        <p>Advanced semiconductor manufacturing depends heavily on ultrapure water systems. Climate-induced droughts and water stress create major risks to global chip supply chains and economic stability.</p>
      </section>
    </div>
  )
}
