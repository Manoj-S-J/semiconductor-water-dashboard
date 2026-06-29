import React from 'react'

import { useFilters } from '../context/FilterContext'
import SustainabilityRadar from '../components/SustainabilityRadar'
import SustainabilityScorecard from '../components/SustainabilityScorecard'

export default function Sustainability(){
  const {company} = useFilters()
  const target = company === 'All' ? 'TSMC & Intel' : company

  return (
    <div className="page sustainability-page">
      <h1 className="page-title">Sustainability & Strategic Response</h1>
      <section className="compare-row">
        <div style={{flex:2}}>
          <SustainabilityRadar />
        </div>
        <div style={{flex:1}}>
          <SustainabilityScorecard />
        </div>
      </section>

      <section className="recommendations glass" style={{marginTop:16}}>
        <h3>Recommendations</h3>
        <ul>
          <li>Increase reclaimed water usage</li>
          <li>Expand desalination infrastructure</li>
          <li>Improve brine recovery systems</li>
          <li>Diversify semiconductor supply chains</li>
          <li>Implement AWS Platinum standards</li>
        </ul>
      </section>
    </div>
  )
}
