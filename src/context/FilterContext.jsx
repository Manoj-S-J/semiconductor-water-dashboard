import React, {createContext, useContext, useState, useMemo} from 'react'

const FilterContext = createContext(null)

export function FilterProvider({children}){
  const [year, setYear] = useState('All')
  const [company, setCompany] = useState('All')
  const [region, setRegion] = useState('All')
  const [risk, setRisk] = useState('All')

  const reset = () => { setYear('All'); setCompany('All'); setRegion('All'); setRisk('All') }

  const value = useMemo(()=>({year, setYear, company, setCompany, region, setRegion, risk, setRisk, reset}),[year,company,region,risk])

  return <FilterContext.Provider value={value}>{children}</FilterContext.Provider>
}

export function useFilters(){
  const ctx = useContext(FilterContext)
  if(!ctx) throw new Error('useFilters must be used within FilterProvider')
  return ctx
}
