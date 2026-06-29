const climateImageUrl = 'https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg'

const labelPositions = {
  Taiwan: { x: 70, y: 44 },
  Japan: { x: 79, y: 39 },
  'South Korea': { x: 76, y: 36 },
  Arizona: { x: 22, y: 54 },
  Oregon: { x: 17, y: 36 },
  Singapore: { x: 73, y: 63 },
}

const badgeToneClass = {
  'Critical': 'badge-critical',
  'High Risk': 'badge-highrisk',
  High: 'badge-high',
  Elevated: 'badge-elevated',
  Moderate: 'badge-moderate',
}

const metricBadges = [
  { region: 'Taiwan', label: 'High Risk', x: 66, y: 20 },
  { region: 'Arizona', label: 'Critical', x: 12, y: 66 },
  { region: 'Japan', label: 'Elevated', x: 76, y: 18 },
  { region: 'Oregon', label: 'Moderate', x: 8, y: 24 },
  { region: 'Singapore', label: 'High', x: 78, y: 72 },
]

function markerTitle(region){
  const stress = region.stress ?? region.risk ?? ''
  const dependency = region.reservoirDependency ?? region.dependency ?? ''
  return `${region.region} | Stress ${stress}${dependency ? ` | Reservoir dependency ${dependency}%` : ''}`
}

export default function StressImagePanel({ data, highlightedRegion }){
  return (
    <div className="stress-image-panel">
      <div className="stress-image-stage">
        <img
          className="stress-image-photo"
          src={climateImageUrl}
          alt="Global climate visualization showing Earth with a cool blue water-stress overlay"
        />
        <div className="stress-image-overlay" />
        <div className="stress-image-header">
          <div>
            <div className="stress-image-kicker">Climate-tech composite</div>
            <div className="stress-image-title">Global Water Stress Heatmap</div>
          </div>
          <div className="stress-image-caption">Satellite-style visualization with semiconductor region highlights</div>
        </div>

        {data.map(region => {
          const active = highlightedRegion === 'All' || highlightedRegion === region.region
          const position = labelPositions[region.region]
          if(!position) return null

          return (
            <button
              key={region.region}
              type="button"
              className={`stress-marker ${active ? 'is-active' : ''}`}
              style={{ left: `${position.x}%`, top: `${position.y}%` }}
              title={markerTitle(region)}
              aria-label={markerTitle(region)}
            >
              <span className="stress-marker-dot" />
              <span className="stress-marker-ring" />
              <span className="stress-marker-label">{region.region}</span>
            </button>
          )
        })}

        {metricBadges.map(badge => {
          const active = highlightedRegion === 'All' || highlightedRegion === badge.region
          return (
            <div
              key={badge.region}
              className={`stress-badge ${badgeToneClass[badge.label] || ''} ${active ? 'is-active' : ''}`}
              style={{ left: `${badge.x}%`, top: `${badge.y}%` }}
              title={`${badge.region}: ${badge.label}`}
            >
              <span>{badge.region}</span>
              <strong>{badge.label}</strong>
            </div>
          )
        })}

        <div className="stress-image-grid" />
        <div className="stress-image-corner stress-image-corner-left">Bloomberg-style analytics</div>
        <div className="stress-image-corner stress-image-corner-right">NASA-inspired climate composite</div>
      </div>
    </div>
  )
}
