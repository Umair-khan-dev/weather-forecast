import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { Sunrise, Sunset, Compass, Eye, CloudRain, Zap } from 'lucide-react';

const WeatherMetrics = () => {
  const { weatherData, convertSpeed, speedUnit } = useWeather();

  if (!weatherData) return null;

  const { current } = weatherData;

  const formatTime = (isoString) => {
    if (!isoString) return '--:--';
    const dateObj = new Date(isoString);
    return dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  // Calculate solar daylight progress %
  const calculateSunProgress = () => {
    if (!current.sunriseToday || !current.sunsetToday) return 50;
    const now = new Date().getTime();
    const rise = new Date(current.sunriseToday).getTime();
    const set = new Date(current.sunsetToday).getTime();
    if (now < rise) return 0;
    if (now > set) return 100;
    return Math.round(((now - rise) / (set - rise)) * 100);
  };

  const sunProgress = calculateSunProgress();

  return (
    <div className="glass-panel" style={{ padding: '1.5rem' }}>
      <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f8fafc', marginBottom: '1.25rem' }}>
        Detailed Environmental Metrics
      </h3>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
        
        {/* Sunrise & Sunset Solar Arc */}
        <div className="glass-card solar-card-span" style={{ minWidth: '240px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
              Solar Progress
            </span>
            <span style={{ fontSize: '0.8rem', color: '#fbbf24', fontWeight: 600 }}>
              Daylight Arc ({sunProgress}%)
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '0.5rem 0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sunrise size={22} color="#fbbf24" />
              <div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Sunrise</div>
                <div style={{ fontSize: '0.95rem', fontWeight: 700 }}>{formatTime(current.sunriseToday)}</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sunset size={22} color="#f97316" />
              <div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Sunset</div>
                <div style={{ fontSize: '0.95rem', fontWeight: 700 }}>{formatTime(current.sunsetToday)}</div>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div style={{
            height: '8px',
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '10px',
            position: 'relative',
            overflow: 'hidden',
            marginTop: '0.75rem'
          }}>
            <div style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: 0,
              width: `${sunProgress}%`,
              background: 'linear-gradient(90deg, #fbbf24 0%, #f97316 100%)',
              borderRadius: '10px'
            }} />
          </div>
        </div>

        {/* Wind Compass */}
        <div className="glass-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <Compass size={18} color="#38bdf8" />
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
              Wind Direction
            </span>
          </div>
          <div style={{ fontSize: '1.2rem', fontWeight: 700, margin: '0.2rem 0' }}>
            {current.windDirection}° Direction
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Gusts up to: <strong style={{ color: '#f8fafc' }}>{convertSpeed(current.windGusts)} {speedUnit}</strong>
          </div>
        </div>

        {/* Precipitation */}
        <div className="glass-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <CloudRain size={18} color="#60a5fa" />
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
              Precipitation
            </span>
          </div>
          <div style={{ fontSize: '1.2rem', fontWeight: 700, margin: '0.2rem 0' }}>
            {current.precipitation} mm
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Status: <strong style={{ color: '#f8fafc' }}>{current.precipitation > 0 ? 'Active Rain' : 'None Expected'}</strong>
          </div>
        </div>

      </div>
    </div>
  );
};

export default WeatherMetrics;
