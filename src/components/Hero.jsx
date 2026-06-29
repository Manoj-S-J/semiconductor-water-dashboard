import React, {useEffect, useState} from 'react'
import { motion } from 'framer-motion'

function useTyping(text, speed=40){
  const [out,setOut] = useState('')
  useEffect(()=>{
    let i=0; setOut('')
    const id = setInterval(()=>{
      setOut(text.slice(0, ++i))
      if(i>=text.length) clearInterval(id)
    }, speed)
    return ()=> clearInterval(id)
  },[text,speed])
  return out
}

export default function Hero(){
  const subtitle = 'AI-powered climate intelligence and hydrological risk analytics for global semiconductor manufacturing.'
  const typed = useTyping(subtitle, 18)

  return (
    <div className="hero">
      <div className="hero-grid" />
      <motion.div className="hero-content" initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.9}}>
        <h1 className="hero-title">Semiconductor Water Footprint & Climate Risk Dashboard</h1>
        <p className="hero-sub">{typed}</p>
        <button className="hero-enter">Enter Dashboard</button>
      </motion.div>
    </div>
  )
}
