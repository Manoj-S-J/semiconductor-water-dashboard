import React, {useState} from 'react'
import { exportElementToPDF, exportJSONToCSV } from '../utils/exportUtils'

export default function ExportModal({targetId='root', onClose}){
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  async function handlePDF(){
    setLoading(true); setMessage('Rendering PDF...')
    try{
      const el = document.getElementById(targetId)
      await exportElementToPDF(el, 'Executive_Dashboard_Report.pdf')
      setMessage('PDF download started')
    }catch(e){
      console.error(e); setMessage('PDF export failed')
    }
    setLoading(false)
  }

  function handleCSV(){
    setLoading(true); setMessage('Exporting CSV...')
    try{
      // sample demo: export empty dataset for now
      exportJSONToCSV([{note:'sample dataset'}], 'dashboard_data.csv')
      setMessage('CSV download started')
    }catch(e){ console.error(e); setMessage('CSV export failed') }
    setLoading(false)
  }

  return (
    <div className="modal-backdrop">
      <div className="modal glass">
        <h3>Export & Reporting</h3>
        <p>Download a snapshot or dataset for executive reports.</p>
        <div className="modal-actions">
          <button onClick={handlePDF} disabled={loading}>Export as PDF</button>
          <button onClick={handleCSV} disabled={loading}>Export Data (CSV)</button>
          <button onClick={onClose}>Close</button>
        </div>
        {message && <div className="modal-msg">{message}</div>}
      </div>
    </div>
  )
}
