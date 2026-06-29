# Semiconductor Water Footprint & Climate Risk Analysis

Lightweight React + Vite demo scaffold for an interactive analytics dashboard. Implements a dark, futuristic theme and pages for Executive Overview, Water Analytics, Climate Analysis, Supply Chain Modeling, and Sustainability.

Getting started

1. Install dependencies

```powershell
cd "c:\Projects\New folder"
npm install
```

2. Start dev server

```powershell
npm run dev
```

Notes

- This scaffold provides UI structure, sample datasets in `src/data/sampleData.js`, and placeholder visualizations using `echarts` and `react-leaflet`.
- For production-grade maps, consider adding map tile keys or Mapbox integration.
- Next steps: implement Sankey flows, radar charts, interactive filters, state management, and simulation controls.
- This scaffold provides UI structure, sample datasets in `src/data/sampleData.js`, and placeholder visualizations using `echarts`, `recharts`, and `react-leaflet`.
- Export & Reporting: PDF and CSV export are available via the Export button (uses `jspdf` + `html2canvas`).
- Performance: pages are lazy-loaded using React Suspense. Heavy components are memoized.
- Next steps: wire forecasts to real data, add production map tiles, and tune styling for brand requirements.
