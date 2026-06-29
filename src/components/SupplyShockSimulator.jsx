import React, {useState, useEffect, useMemo, useRef} from 'react'
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { motion, useAnimation } from 'framer-motion'

function formatCurrency(v){
  return '$' + Intl.NumberFormat('en-US', {maximumFractionDigits:0}).format(v) + 'B'
}

function SupplyShockSimulator(){
  const [reduction, setReduction] = useState(10) // percent reduction
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const anim = useAnimation()

  const baselinePrice = 100
  const priceA = baselinePrice * (1 + 0.694) // 69.4% increase
  const priceB = baselinePrice * (1 + 1.868) // 186.8% increase
  const riskPremium = 873.6 // billion

  const data = useMemo(()=>{
    // build time series 0..20
    const arr = []
    for(let t=0;t<=20;t++){
      // simulate supply as 100 - reduction over time spike
      const shockFactor = t<5 ? 1 : (t<12 ? 1 - reduction/100 : 1 - reduction/100 + (t-12)*0.002)
      const supply = 100 * shockFactor
      // price increases nonlinearly with supply contraction
      const price = baselinePrice * (1 + Math.max(0, (100 - supply)/100 * (reduction<15?0.7:1.8)))
      arr.push({time: t, supply: +supply.toFixed(2), price: +price.toFixed(2)})
    }
    return arr
  },[reduction])

  useEffect(()=>{
    if(!playing) return
    const id = setInterval(()=>{
      setTime(t => { if(t>=20){ setPlaying(false); return 20 } ; return t+1 })
    }, 600)
    return ()=> clearInterval(id)
  },[playing])

  useEffect(()=>{
    anim.start({scale: playing ? 1.02 : 1, transition:{duration:0.4}})
  },[playing, anim])

  const current = data[Math.min(time, data.length-1)]
  const priceIncreasePct = Math.round((current.price - baselinePrice)/baselinePrice*100)

  return (
    <div className="supply-sim glass">
      <div className="sim-header">
        <div>
          <h3>Semiconductor Supply Shock Simulator</h3>
          <div className="sim-sub">Scenario: {reduction}% production reduction (climate-induced water shortages)</div>
        </div>
        <div className="sim-controls">
          <input type="range" min={1} max={30} value={reduction} onChange={e=>setReduction(+e.target.value)} />
          <button className="play-btn" onClick={()=>{ setPlaying(p=>!p); if(!playing) setTime(0)}}>{playing? 'Pause':'Play'}</button>
        </div>
      </div>

      <div className="sim-body">
        <div className="sim-charts">
          <div className="chart-glass">
            <h4>Supply (units)</h4>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={data} syncId="sim">
                <defs>
                  <linearGradient id="supplyGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#00b7ff" stopOpacity={0.6}/>
                    <stop offset="100%" stopColor="#00ff9d" stopOpacity={0.2}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.06}/>
                <XAxis dataKey="time" tick={{fill:'#bfefff'}}/>
                <YAxis tick={{fill:'#bfefff'}}/>
                <Tooltip />
                <Area type="monotone" dataKey="supply" stroke="#00b7ff" fill="url(#supplyGrad)" animationDuration={600} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-glass">
            <h4>Price (index)</h4>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={data} syncId="sim">
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.06}/>
                <XAxis dataKey="time" tick={{fill:'#bfefff'}}/>
                <YAxis tick={{fill:'#bfefff'}}/>
                <Tooltip />
                <Legend wrapperStyle={{color:'#bfefff'}}/>
                <Line type="monotone" dataKey="price" stroke="#00ff9d" strokeWidth={3} dot={false} animationDuration={700} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="sim-side">
          <motion.div className="counter-card glass" animate={anim}>
            <div className="counter-title">Price Spike</div>
            <div className="counter-value neon">{priceIncreasePct}%</div>
            <div className="counter-sub">Scenario A: 69.4% • Scenario B: 186.8%</div>
          </motion.div>

          <div className="risk-card glass">
            <div className="risk-title">Economic Risk Premium</div>
            <div className="risk-value neon">{formatCurrency(riskPremium)}</div>
            <div className="risk-note">Projected downstream loss: {formatCurrency(700)} • Consumer surplus loss: {formatCurrency(83.6)}</div>
          </div>

          <div className={`warning ${priceIncreasePct>150? 'severe': priceIncreasePct>50? 'elevated':'normal'}`}>
            <div className="warn-dot" />
            <div className="warn-text">{priceIncreasePct>150? 'Severe Shortage' : priceIncreasePct>50? 'High Risk' : 'Monitoring'}</div>
          </div>
        </div>
      </div>

    </div>
  )
}

export default React.memo(SupplyShockSimulator)
