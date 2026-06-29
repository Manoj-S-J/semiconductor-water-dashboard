import React from 'react'
import ReactECharts from 'echarts-for-react'
import { tsmcHistorical, intelMetrics } from '../data/sampleData'
import { useFilters } from '../context/FilterContext'
import WaterPurificationFlow from '../components/WaterPurificationFlow'

function TSMCChart(){
  const {year, company} = useFilters()
  const years = tsmcHistorical.map(d=>d.year)
  const selectedYear = year === 'All' ? null : parseInt(year,10)
  const option = {
    color:['#00b7ff','#00ff9d','#8bd3ff','#7effa6'],
    tooltip:{trigger:'axis'},
    legend:{data:['UPW Consumption','Tap Water','Recycled Water','Recycling Rate'], textStyle:{color:'#fff'}},
    xAxis:{type:'category',data:years, axisLine:{lineStyle:{color:'#445'}}},
    yAxis:[{type:'value',name:'Volume (ML)' ,axisLine:{lineStyle:{color:'#445'}}},{type:'value',name:'Rate (%)',axisLine:{lineStyle:{color:'#445'}}}],
    series:[
      {name:'UPW Consumption',type:'line',data:(selectedYear? tsmcHistorical.filter(d=>d.year===selectedYear).map(d=>d.upw): tsmcHistorical.map(d=>d.upw)), animationDuration:800},
      {name:'Tap Water',type:'line',data:(selectedYear? tsmcHistorical.filter(d=>d.year===selectedYear).map(d=>d.tap): tsmcHistorical.map(d=>d.tap)), animationDuration:800},
      {name:'Recycled Water',type:'line',data:(selectedYear? tsmcHistorical.filter(d=>d.year===selectedYear).map(d=>d.recycled): tsmcHistorical.map(d=>d.recycled)), animationDuration:800},
      {name:'Recycling Rate',type:'line',yAxisIndex:1,data:(selectedYear? tsmcHistorical.filter(d=>d.year===selectedYear).map(d=>Math.round(d.recycleRate*100)): tsmcHistorical.map(d=>Math.round(d.recycleRate*100))), animationDuration:800}
    ]
  }
  return <ReactECharts option={option} style={{height:360}}/>
}

function IntelChart(){
  const {year, company} = useFilters()
  const selectedYear = year === 'All' ? null : parseInt(year,10)
  const filtered = selectedYear ? intelMetrics.filter(d=>d.year===selectedYear) : intelMetrics
  const option = {
    tooltip:{},
    legend:{textStyle:{color:'#fff'}},
    xAxis:{type:'category', data:filtered.map(d=>d.year), axisLine:{lineStyle:{color:'#445'}}},
    yAxis:{type:'value', axisLine:{lineStyle:{color:'#445'}}},
    series:[
      {name:'Withdrawn',type:'bar',data:filtered.map(d=>d.withdrawn), animationDuration:800},
      {name:'Conserved',type:'bar',data:filtered.map(d=>d.conserved), animationDuration:800},
      {name:'Restoration',type:'bar',data:filtered.map(d=>d.restoration), animationDuration:800},
      {name:'Energy Usage',type:'bar',data:filtered.map(d=>d.energy), animationDuration:800}
    ]
  }
  return <ReactECharts option={option} style={{height:360}}/>
}

export default function Water(){
  return (
    <div className="page water-page">
      <h1 className="page-title">Water Consumption Analytics</h1>
      <section className="chart-row">
        <div className="chart-card glass"><h3>TSMC Historical Water Usage (2014–2018)</h3><TSMCChart/></div>
        <div className="chart-card glass"><h3>Intel Water Metrics (2020–2024)</h3><IntelChart/></div>
      </section>

      <section className="flow-row">
        <div className="chart-card glass">
          <h3>Water Purification Process</h3>
          <p>Flow from raw municipal water → UPW with recovery & loss indicators.</p>
          <div style={{marginTop:8}}>
            <WaterPurificationFlow width={820} height={320} />
          </div>
        </div>
        <div className="insights glass">
          <h3>Insights</h3>
          <p>Advanced semiconductor nodes below 7nm significantly increase water intensity due to repeated cleaning and lithography cycles.</p>
        </div>
      </section>
    </div>
  )
}
