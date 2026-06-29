import React from 'react'
import ReactECharts from 'echarts-for-react'

export default function RiskGauge(){
  const option = {
    backgroundColor: 'transparent',
    tooltip: {show:false},
    series: [
      { type: 'gauge', name: 'Climate Risk', center:['20%','55%'], radius: '45%', min:0, max:100, detail:{formatter:'{value}%'}, data:[{value:72, name:'Climate Risk'}], axisLine:{lineStyle:{color:[[0.6,'#00b7ff'],[0.9,'#00ff9d'],[1,'#ff5b5b']]}} },
      { type: 'gauge', name: 'Water Stress', center:['50%','55%'], radius: '45%', min:0, max:100, detail:{formatter:'{value}%'}, data:[{value:58, name:'Water Stress'}], axisLine:{lineStyle:{color:[[0.6,'#00b7ff'],[0.9,'#00ff9d'],[1,'#ff5b5b']]}} },
      { type: 'gauge', name: 'Vulnerability', center:['80%','55%'], radius: '45%', min:0, max:100, detail:{formatter:'{value}%'}, data:[{value:65, name:'Vulnerability'}], axisLine:{lineStyle:{color:[[0.6,'#00b7ff'],[0.9,'#00ff9d'],[1,'#ff5b5b']]}} }
    ]
  }
  return <div className="gauge-card"><ReactECharts style={{height:300}} option={option}/></div>
}
