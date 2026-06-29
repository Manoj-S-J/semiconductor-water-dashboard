import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import { saveAs } from 'file-saver'

export async function exportElementToPDF(element, fileName='dashboard-report.pdf'){
  const canvas = await html2canvas(element, {useCORS:true, scale:2, backgroundColor: null})
  const imgData = canvas.toDataURL('image/png')
  const pdf = new jsPDF({orientation:'landscape', unit:'pt', format:'a4'})
  const pdfWidth = pdf.internal.pageSize.getWidth()
  const pdfHeight = pdf.internal.pageSize.getHeight()
  const imgProps = {width: pdfWidth, height: (canvas.height * pdfWidth) / canvas.width}
  pdf.addImage(imgData, 'PNG', 0, 0, imgProps.width, imgProps.height)
  pdf.save(fileName)
}

export function exportJSONToCSV(data, filename='data-export.csv'){
  const replacer = (key, value) => value === null ? '' : value
  const header = Object.keys(data[0] || {})
  const csv = [header.join(',')].concat(data.map(row => header.map(fieldName => JSON.stringify(row[fieldName], replacer)).join(','))).join('\r\n')
  const blob = new Blob([csv], {type: 'text/csv;charset=utf-8;'})
  saveAs(blob, filename)
}
