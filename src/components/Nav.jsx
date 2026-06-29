import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Nav(){
  return (
    <nav className="top-nav">
      <div className="brand">Semiconductor Water Footprint</div>
      <div className="links">
        <NavLink to="/">Overview</NavLink>
        <NavLink to="/water">Water</NavLink>
        <NavLink to="/supply">Supply Chain</NavLink>
        <NavLink to="/predictions">Predictions</NavLink>
        <NavLink to="/sustainability">Sustainability</NavLink>
      </div>
    </nav>
  )
}
