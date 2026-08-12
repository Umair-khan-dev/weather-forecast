import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { MapPin } from 'lucide-react';
import L from 'leaflet';

// Fix for default Leaflet icon paths in React Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Component to dynamically re-center map when location coordinates change
const MapRecenter = ({ lat, lon }) => {
  const map = useMap();
  React.useEffect(() => {
    if (lat && lon) {
      map.setView([lat, lon], 10, { animate: true });
    }
  }, [lat, lon, map]);
  return null;
};

const WeatherMap = () => {
  const { weatherData, convertTemp, unitSymbol } = useWeather();

  if (!weatherData || !weatherData.location) return null;

  const { location, current } = weatherData;
  const position = [location.latitude, location.longitude];

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
        <MapPin size={18} color="#38bdf8" />
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f8fafc' }}>
          Geographic Radar & Location Map
        </h3>
      </div>

      <div style={{ borderRadius: '16px', overflow: 'hidden', height: '280px', width: '100%', position: 'relative' }}>
        <MapContainer center={position} zoom={10} scrollWheelZoom={false} style={{ width: '100%', height: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          />
          <Marker position={position}>
            <Popup>
              <div style={{ textAlign: 'center' }}>
                <strong style={{ fontSize: '1rem', color: '#0f172a' }}>{location.name}</strong>
                <p style={{ margin: '4px 0 0 0', color: '#0284c7', fontWeight: 700 }}>
                  {convertTemp(current.temp)}{unitSymbol} — {current.condition.text}
                </p>
              </div>
            </Popup>
          </Marker>
          <MapRecenter lat={location.latitude} lon={location.longitude} />
        </MapContainer>
      </div>
    </div>
  );
};

export default WeatherMap;
