import React from 'react'
import ReactECharts from 'echarts-for-react'
import { useFilters } from '../context/FilterContext'
import { motion } from 'framer-motion'

const metrics = ['Recycling efficiency','Water restoration','Climate resilience','Drought preparedness','Infrastructure diversification','AWS compliance']

const scores = {
  TSMC: [85,70,80,75,60,90],
  Intel: [75,65,70,80,85,78]
}

export default function SustainabilityRadar(){
  const {company} = useFilters()
  const showBoth = company === 'All'

  const series = []
  if(showBoth || company === 'TSMC') series.push({name:'TSMC', value: scores.TSMC, areaStyle:{opacity:0.12}})
  if(showBoth || company === 'Intel') series.push({name:'Intel', value: scores.Intel, areaStyle:{opacity:0.12}})

  const option = {
    tooltip:{},
    legend:{data: series.map(s=>s.name), textStyle:{color:'#e6f7ff'}},
    radar: {
      indicator: metrics.map(m=>({name:m, max:100})),
      name: {textStyle:{color:'#bfefff'}}
    },
    series: [{
      type:'radar',
      data: series,
      itemStyle:{borderColor:'#00b7ff'},
      lineStyle:{width:2}
    }]
  }

  return (
    <motion.div className="radar-card glass" initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} transition={{duration:0.6}}>
      <h3>Sustainability Radar</h3>
      <ReactECharts option={option} style={{height:340}}/>
    </motion.div>
  )
}
