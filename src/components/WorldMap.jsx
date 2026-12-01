import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "../leaflet-icon-fix";

export default function WorldMap({ points = [], center = [32, 77], zoom = 5 }) {
  return (
    <div className="map-wrap">
      <MapContainer className="leaflet-map" center={center} zoom={zoom} scrollWheelZoom={false}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {points.map((p) => (
          <Marker key={p.id} position={[p.lat, p.lng]}>
            <Popup>{p.label}</Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
