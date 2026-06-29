import React, {useMemo} from 'react'
import { motion } from 'framer-motion'
import { tsmcTimeseries, intelTimeseries, rainfallTimeseries } from '../data/sampleData'

function regressAndPredict(series, yearsAhead=2){
  const xs = series.map(s=>s.year)
  const ys = series.map(s=>s.value)
  const n = xs.length
  const xMean = xs.reduce((a,b)=>a+b,0)/n
  const yMean = ys.reduce((a,b)=>a+b,0)/n
  let num=0, den=0
  for(let i=0;i<n;i++){ num+=(xs[i]-xMean)*(ys[i]-yMean); den+=(xs[i]-xMean)*(xs[i]-xMean) }
  const slope = den===0?0:num/den
  const intercept = yMean - slope*xMean
  const lastYear = xs[xs.length-1]
  const preds = []
  for(let i=1;i<=yearsAhead;i++){ preds.push(Math.round((slope*(lastYear+i)+intercept)*100)/100) }
  return preds
}

function Card({title, value, sub}){
  return (
    <motion.div className="pred-card glass" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:0.6}}>
      <div className="pred-title">{title}</div>
      <div className="pred-value neon">{value}</div>
      {sub && <div className="pred-sub">{sub}</div>}
    </motion.div>
  )
}

export default function PredictionCards(){
  const tsmcPred = regressAndPredict(tsmcTimeseries, 2)
  const intelPred = regressAndPredict(intelTimeseries, 2)
  const rainPred = regressAndPredict(rainfallTimeseries, 2)

  // simple probability heuristics
  const droughtProb = Math.min(95, Math.max(5, Math.round((1 - (rainPred[1]/rainfallTimeseries[rainfallTimeseries.length-1].value)) * 100)))
  const supplyProb = Math.min(95, Math.max(5, Math.round((100 - (intelPred[1]/intelTimeseries[intelTimeseries.length-1].value*100))/2)))

  return (
    <div className="pred-cards">
      <Card title="TSMC Forecast (2027)" value={`${tsmcPred[1] || '—'} ML`} sub="Water consumption" />
      <Card title="Intel Forecast (2027)" value={`${intelPred[1] || '—'} ML`} sub="Water consumption" />
      <Card title="Rainfall Prediction (2027)" value={`${rainPred[1] || '—'} mm`} sub="Annual rainfall" />
      <Card title="Drought Probability" value={`${droughtProb}%`} sub="Next 12 months" />
      <Card title="Supply Disruption Probability" value={`${supplyProb}%`} sub="Scenario risk" />
    </div>
  )
}
