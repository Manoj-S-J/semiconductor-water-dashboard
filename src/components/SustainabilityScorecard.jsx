import React from 'react'
import { motion } from 'framer-motion'
import { useFilters } from '../context/FilterContext'

const companyProfiles = {
  TSMC: {score:78, rating:'A-', risk:'Medium', highlights:['High AWS compliance','Strong recycling']},
  Intel: {score:75, rating:'B+', risk:'Medium', highlights:['Good diversification','Strong drought preparedness']}
}

function ScoreCard({comp, profile}){
  return (
    <motion.div className="sustain-card glass" whileHover={{scale:1.02}} transition={{type:'spring',stiffness:120}}>
      <div className="sustain-header">
        <div className="sustain-name">{comp}</div>
        <div className="sustain-score neon">{profile.score}</div>
      </div>
      <div className="sustain-meta">Rating: <strong>{profile.rating}</strong> &nbsp;•&nbsp; Risk: <span className={`risk ${profile.risk.toLowerCase()}`}>{profile.risk}</span></div>
      <ul className="sustain-highlights">
        {profile.highlights.map(h=> <li key={h}>{h}</li>)}
      </ul>
    </motion.div>
  )
}

export default function SustainabilityScorecard(){
  const {company} = useFilters()
  const comps = company === 'All' ? ['TSMC','Intel'] : [company]

  return (
    <div className="scorecard-row">
      {comps.map(c => <ScoreCard key={c} comp={c} profile={companyProfiles[c]} />)}
    </div>
  )
}
