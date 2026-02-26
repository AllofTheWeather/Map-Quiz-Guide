import { useEffect } from 'react'
import { MapContainer, TileLayer, useMap } from 'react-leaflet'
import L from 'leaflet'
import styled from 'styled-components'
import { locations } from '../../data/locations'
import LocationMarker from './LocationMarker'

// Fix Leaflet default icon with Vite
import icon from 'leaflet/dist/images/marker-icon.png'
import iconRetina from 'leaflet/dist/images/marker-icon-2x.png'
import iconShadow from 'leaflet/dist/images/marker-shadow.png'

delete (L.Icon.Default.prototype as unknown as { _getIconUrl?: unknown })._getIconUrl
L.Icon.Default.mergeOptions({
  iconUrl: icon,
  iconRetinaUrl: iconRetina,
  shadowUrl: iconShadow,
})

const MapWrapper = styled.div`
  width: 100%;
  height: calc(100vh - 180px);
  min-height: 300px;
`

function MapBounds() {
  const map = useMap()
  useEffect(() => {
    if (locations.length > 0) {
      const bounds = L.latLngBounds(
        locations.map((loc) => [loc.lat, loc.lng] as [number, number])
      )
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 14 })
    }
  }, [map])
  return null
}

export default function MapSection() {
  return (
    <MapWrapper>
      <MapContainer
        center={[51.5074, -0.1278]}
        zoom={12}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapBounds />
        {locations.map((location) => (
          <LocationMarker key={location.id} location={location} />
        ))}
      </MapContainer>
    </MapWrapper>
  )
}
