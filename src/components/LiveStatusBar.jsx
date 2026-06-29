import React from 'react'
import { useFilters } from '../context/FilterContext'

export default function LiveStatusBar(){
  const {risk} = useFilters()
  return (
    <div className="live-status">
      <div className="status-left">Water Stress: <strong>High</strong></div>
      <div className="status-mid">Climate Alert: <strong style={{color:'#ff8b8b'}}>Elevated</strong></div>
      <div className="status-right">Forecast Confidence: <strong>82%</strong></div>
    </div>
  )
}
