import React from 'react'
import { motion } from 'framer-motion'

export default function AIRiskPanel(){
  return (
    <motion.div className="ai-panel glass" initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{duration:0.6}}>
      <h3>AI Risk Assessment</h3>
      <div className="ai-grid">
        <div className="ai-item"><div className="ai-title">Current Climate Risk</div><div className="ai-value high">High</div></div>
        <div className="ai-item"><div className="ai-title">Projected Water Stress</div><div className="ai-value medium">+11% by 2027</div></div>
        <div className="ai-item"><div className="ai-title">Semiconductor Supply Risk</div><div className="ai-value high">Elevated</div></div>
        <div className="ai-item"><div className="ai-title">Economic Exposure</div><div className="ai-value">$873.6B</div></div>
        <div className="ai-item"><div className="ai-title">Forecast Confidence</div><div className="ai-value">82%</div></div>
        <div className="ai-item"><div className="ai-title">Recommended Actions</div><div className="ai-value small">Increase reclaimed water, diversify supply, invest in desal.</div></div>
      </div>
    </motion.div>
  )
}
