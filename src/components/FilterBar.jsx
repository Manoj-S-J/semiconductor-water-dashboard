import React, {useState} from 'react'
import { useFilters } from '../context/FilterContext'

const Dropdown = ({label, options, value, onChange}) =>{
  const [open, setOpen] = useState(false)
  return (
    <div className="dropdown">
      <button className="drop-btn" onClick={()=>setOpen(s=>!s)}>{label}: <span className="drop-val">{value}</span></button>
      <div className={`drop-menu ${open? 'open':''}`}>
        {options.map(o=> (
          <div key={o} className={`drop-item ${o===value? 'active':''}`} onClick={()=>{onChange(o); setOpen(false)}}>{o}</div>
        ))}
      </div>
    </div>
  )
}

export default function FilterBar(){
  const {year,setYear,company,setCompany,region,setRegion,risk,setRisk,reset} = useFilters()

  const years = ['All','2014','2015','2016','2017','2018','2019','2020','2021','2022','2023','2024']
  const companies = ['All','TSMC','Intel']
  const regions = ['All','Taiwan','Arizona, USA','Oregon, USA','Japan']
  const risks = ['All','Low','Medium','High']

  const active = []
  if(year!=='All') active.push(year)
  if(company!=='All') active.push(company)
  if(region!=='All') active.push(region)
  if(risk!=='All') active.push(risk)

  return (
    <div className="filter-bar glass">
      <div className="filters">
        <Dropdown label="Year" options={years} value={year} onChange={v=>setYear(v)}/>
        <Dropdown label="Company" options={companies} value={company} onChange={v=>setCompany(v)}/>
        <Dropdown label="Region" options={regions} value={region} onChange={v=>setRegion(v)}/>
        <Dropdown label="Risk" options={risks} value={risk} onChange={v=>setRisk(v)}/>
      </div>

      <div className="filter-actions">
        <div className="badges">
          {active.length===0 ? <span className="badge muted">No filters</span> : active.map(a=> <span key={a} className="badge">{a}</span>)}
        </div>
        <button className="reset-btn" onClick={reset}>Reset Filters</button>
      </div>
    </div>
  )
}
