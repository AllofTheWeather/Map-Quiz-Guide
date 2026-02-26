import { Marker, Popup } from 'react-leaflet'
import type { Location } from '../../data/locations'
import MarkerPopup from './MarkerPopup'

interface LocationMarkerProps {
  location: Location
}

export default function LocationMarker({ location }: LocationMarkerProps) {
  return (
    <Marker position={[location.lat, location.lng]}>
      <Popup>
        <MarkerPopup location={location} />
      </Popup>
    </Marker>
  )
}
