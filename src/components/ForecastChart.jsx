import React, {useMemo} from 'react'
import ReactECharts from 'echarts-for-react'

function linearRegression(xs, ys){
  const n = xs.length
  const xMean = xs.reduce((a,b)=>a+b,0)/n
  const yMean = ys.reduce((a,b)=>a+b,0)/n
  let num=0, den=0
  for(let i=0;i<n;i++){ num += (xs[i]-xMean)*(ys[i]-yMean); den += (xs[i]-xMean)*(xs[i]-xMean) }
  const slope = den===0?0:num/den
  const intercept = yMean - slope*xMean
  // compute residual std error
  const residuals = ys.map((y,i)=> y - (slope*xs[i] + intercept))
  const rss = residuals.reduce((a,b)=>a+b*b,0)
  const se = Math.sqrt(rss/(n-2 || 1))
  return {slope, intercept, se}
}

function ForecastChart({series, name, color='#00b7ff', yearsToPredict=2}){
  // series: [{year, value}, ...]
  const option = useMemo(()=>{
    const xs = series.map(s=>s.year)
    const ys = series.map(s=>s.value)
    const {slope, intercept, se} = linearRegression(xs, ys)
    const lastYear = xs[xs.length-1]
    const preds = []
    for(let i=1;i<=yearsToPredict;i++){
      const y = Math.round((slope*(lastYear+i) + intercept)*100)/100
      preds.push({year: lastYear+i, value: y})
    }
    const allYears = series.map(s=>s.year).concat(preds.map(p=>p.year))
    const histValues = series.map(s=>s.value)
    const predValues = preds.map(p=>p.value)
    const ci = preds.map(p=> Math.round((1.96*se + 0.001)*100)/100)
    const upper = predValues.map((v,i)=> v + ci[i])
    const lower = predValues.map((v,i)=> Math.max(0, v - ci[i]))

    const xAxis = allYears
    const histSeries = {name:'Historical', type:'line', data: series.map(s=>s.value), smooth:true, lineStyle:{color:color}}
    const predSeries = {name:'Forecast', type:'line', data: preds.map(p=>p.value), smooth:true, lineStyle:{color:color, type:'dashed'}, symbol:'triangle'}

    const option = {
      tooltip:{trigger:'axis'},
      xAxis:{type:'category', data:xAxis, axisLine:{lineStyle:{color:'#445'}}},
      yAxis:{type:'value', axisLine:{lineStyle:{color:'#445'}}},
      grid:{left:40,right:20,top:20,bottom:30},
      series: [
        histSeries,
        // upper/lower dashed
        {name:'Upper',type:'line',data: Array(xs.length).fill(null).concat(upper), lineStyle:{color:'rgba(0,183,255,0.2)'}, symbol:'none'},
        {name:'Lower',type:'line',data: Array(xs.length).fill(null).concat(lower), lineStyle:{color:'rgba(0,183,255,0.02)'}, areaStyle:{color:'rgba(0,183,255,0.08)'}, symbol:'none'},
        predSeries
      ],
      visualMap:{show:false}
    }
    // mark area across forecast span
    if(preds.length>0){
      option.series.push({
        type:'custom',
        renderItem: ()=>null,
        markArea: {
          data: [[{
            xAxis: preds[0].year,
            yAxis: lower[0]
          },{
            xAxis: preds[preds.length-1].year,
            yAxis: upper[upper.length-1]
          }]],
          itemStyle:{color:'rgba(0,183,255,0.06)'}
        }
      })
    }

    return option
  },[series, name, color, yearsToPredict])

  return <ReactECharts option={option} style={{height:360}}/>
}

export default React.memo(ForecastChart)
