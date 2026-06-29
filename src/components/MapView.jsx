import React from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'

const sites = [
  {name: 'Hsinchu Science Park', coords: [24.8036,120.9686]},
  {name: 'Tainan Science Park', coords: [23.0000,120.2214]},
  {name: 'Chandler, Arizona', coords: [33.3062,-111.8413]},
  {name: 'Hillsboro, Oregon', coords: [45.4867,-122.9711]},
  {name: 'Kumamoto, Japan', coords: [32.8031,130.7079]}
]

export default function MapView(){
  return (
    <div className="map-card">
      <MapContainer center={[25, 120]} zoom={3} style={{height: '400px', borderRadius:12}}>
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {sites.map(s => (
          <Marker key={s.name} position={s.coords}>
            <Popup>{s.name}</Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
