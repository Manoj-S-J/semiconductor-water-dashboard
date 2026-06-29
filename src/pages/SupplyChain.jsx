import React from 'react'
import ReactECharts from 'echarts-for-react'
import { useFilters } from '../context/FilterContext'
import SupplyShockSimulator from '../components/SupplyShockSimulator'

export default function SupplyChain(){
  const {company, year} = useFilters()

  // Base scenarios; adjust based on company filter
  const scenario = company === 'Intel' ? {priceA:50, priceB:120} : {priceA:169.4, priceB:286.8}

  const supplyDemandOpt = {
    tooltip:{},
    xAxis:{type:'category',data:['Baseline','Shock']},
    yAxis:{type:'value'},
    series:[{name:'Supply',type:'bar',data:[100,90], animationDuration:900},{name:'Price',type:'line',data:[100, scenario.priceA], animationDuration:900}]
  }

  const waterfallOpt = {
    tooltip:{},
    series:[{type:'pie',radius:['40%','60%'],data:[{name:'Downstream Loss',value:700},{name:'Consumer Surplus Loss',value:83.6},{name:'Mitigation Costs',value:140}], animationDuration:900}]
  }

  return (
    <div className="page supply-page">
      <h1 className="page-title">Supply Chain Risk Modeling</h1>
      <section className="supply-row">
        <div style={{flex:2}}>
          <SupplyShockSimulator />
        </div>
        <div style={{flex:1}} className="chart-card glass"><h3>Economic Impact</h3><ReactECharts option={waterfallOpt} style={{height:520}}/></div>
      </section>
    </div>
  )
}
