import React from 'react'

export default function KPICard({title, value, change, color}){
  return (
    <div className="kpi-card" style={{borderColor: color || 'rgba(255,255,255,0.06)'}}>
      <div className="kpi-title">{title}</div>
      <div className="kpi-value">{value}</div>
      {change && <div className="kpi-change">{change}</div>}
    </div>
  )
}
