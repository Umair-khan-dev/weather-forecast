import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { ShieldAlert, Wind, Activity, CheckCircle, AlertTriangle } from 'lucide-react';

const AirQualityCard = () => {
  const { weatherData } = useWeather();

  if (!weatherData || !weatherData.aqi) return null;

  const { aqi } = weatherData;

  const getHealthAdvice = (value) => {
    if (value <= 50) return 'Air quality is considered satisfactory, and air pollution poses little or no risk.';
    if (value <= 100) return 'Air quality is acceptable; however, sensitive individuals should limit outdoor exertion.';
    if (value <= 150) return 'Members of sensitive groups may experience health effects. General public unlikely affected.';
    if (value <= 200) return 'Everyone may begin to experience health effects; members of sensitive groups may experience more serious health effects.';
    return 'Health warning of emergency conditions. Entire population is more likely to be affected.';
  };

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', height: '100%', display: 'flex', flexDirection: 'column' }}>
      
      {/* Title Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Activity size={18} color="#34d399" />
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f8fafc' }}>
            Air Quality Index (AQI)
          </h3>
        </div>
        <span className="badge" style={{ background: `${aqi.color}22`, color: aqi.color, border: `1px solid ${aqi.color}55` }}>
          US AQI Scale
        </span>
      </div>

      {/* AQI Score Hero */}
      <div className="glass-card" style={{ padding: '1.25rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Current Status</div>
          <div style={{ fontSize: '1.3rem', fontWeight: 800, color: aqi.color, marginTop: '0.2rem' }}>
            {aqi.label}
          </div>
        </div>
        <div style={{
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          border: `3px solid ${aqi.color}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 800,
          fontSize: '1.4rem',
          color: '#f8fafc',
          boxShadow: `0 0 20px ${aqi.color}44`
        }}>
          {aqi.value}
        </div>
      </div>

      {/* Health Advisory */}
      <div style={{
        padding: '0.75rem 1rem',
        borderRadius: '12px',
        background: 'rgba(255, 255, 255, 0.03)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        fontSize: '0.82rem',
        color: '#cbd5e1',
        marginBottom: '1rem',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '0.6rem'
      }}>
        <ShieldAlert size={16} color={aqi.color} style={{ shrink: 0, marginTop: '2px' }} />
        <span>{getHealthAdvice(aqi.value)}</span>
      </div>

      {/* Pollutant Matrix */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '0.6rem',
        marginTop: 'auto'
      }}>
        <div className="glass-card" style={{ padding: '0.6rem', textAlign: 'center' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>PM2.5</div>
          <div style={{ fontSize: '0.95rem', fontWeight: 700, marginTop: '0.1rem' }}>{aqi.pm2_5} <span style={{ fontSize: '0.65rem', fontWeight: 400 }}>µg/m³</span></div>
        </div>

        <div className="glass-card" style={{ padding: '0.6rem', textAlign: 'center' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>PM10</div>
          <div style={{ fontSize: '0.95rem', fontWeight: 700, marginTop: '0.1rem' }}>{aqi.pm10} <span style={{ fontSize: '0.65rem', fontWeight: 400 }}>µg/m³</span></div>
        </div>

        <div className="glass-card" style={{ padding: '0.6rem', textAlign: 'center' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>NO₂</div>
          <div style={{ fontSize: '0.95rem', fontWeight: 700, marginTop: '0.1rem' }}>{aqi.no2} <span style={{ fontSize: '0.65rem', fontWeight: 400 }}>µg/m³</span></div>
        </div>

        <div className="glass-card" style={{ padding: '0.6rem', textAlign: 'center' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>O₃</div>
          <div style={{ fontSize: '0.95rem', fontWeight: 700, marginTop: '0.1rem' }}>{aqi.o3} <span style={{ fontSize: '0.65rem', fontWeight: 400 }}>µg/m³</span></div>
        </div>

        <div className="glass-card" style={{ padding: '0.6rem', textAlign: 'center' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>CO</div>
          <div style={{ fontSize: '0.95rem', fontWeight: 700, marginTop: '0.1rem' }}>{aqi.co} <span style={{ fontSize: '0.65rem', fontWeight: 400 }}>µg/m³</span></div>
        </div>

        <div className="glass-card" style={{ padding: '0.6rem', textAlign: 'center' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>SO₂</div>
          <div style={{ fontSize: '0.95rem', fontWeight: 700, marginTop: '0.1rem' }}>{aqi.so2} <span style={{ fontSize: '0.65rem', fontWeight: 400 }}>µg/m³</span></div>
        </div>
      </div>

    </div>
  );
};

export default AirQualityCard;
