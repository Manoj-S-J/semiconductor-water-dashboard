import React from 'react'

export default function Skeleton({height=220}){
  return (
    <div style={{height, borderRadius:12, background:'linear-gradient(90deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))', display:'flex',alignItems:'center',justifyContent:'center', color:'#bfefff', opacity:0.6}}>Loading...</div>
  )
}
