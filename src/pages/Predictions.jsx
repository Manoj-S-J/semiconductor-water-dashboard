import React from 'react'
import ForecastChart from '../components/ForecastChart'
import PredictionCards from '../components/PredictionCards'
import { tsmcTimeseries, intelTimeseries, rainfallTimeseries } from '../data/sampleData'

export default function Predictions(){
  return (
    <div className="page predictions-page">
      <h1 className="page-title">AI Forecasting & Predictions</h1>
      <section className="pred-top glass">
        <PredictionCards />
      </section>

      <section className="pred-charts">
        <div className="chart-card glass">
          <h3>TSMC Water Consumption Forecast (2026–2027)</h3>
          <ForecastChart series={tsmcTimeseries} name="TSMC" color="#00b7ff" yearsToPredict={2} />
        </div>

        <div className="chart-card glass">
          <h3>Intel Water Consumption Forecast (2026–2027)</h3>
          <ForecastChart series={intelTimeseries} name="Intel" color="#00ff9d" yearsToPredict={2} />
        </div>

        <div className="chart-card glass">
          <h3>Rainfall Prediction & Drought Probability</h3>
          <ForecastChart series={rainfallTimeseries} name="Rainfall" color="#7efea0" yearsToPredict={2} />
        </div>
      </section>

      <section className="pred-gauges glass">
        <h3>Future Risk Gauges</h3>
        <p>Placeholder gauges: Drought probability, Supply disruption probability, Economic loss estimates (AI indicators).</p>
      </section>
    </div>
  )
}
