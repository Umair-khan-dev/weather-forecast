import React from 'react';
import { useWeather } from '../context/WeatherContext';
import {
  Sun, Moon, Cloud, CloudSun, CloudMoon, CloudRain, CloudLightning,
  CloudSnow, CloudFog, Wind, Droplets, Gauge, Eye, Bookmark, MapPin, Sparkles
} from 'lucide-react';

const renderWeatherIcon = (iconName, size = 64) => {
  switch (iconName) {
    case 'sun':
      return <Sun size={size} color="#fbbf24" style={{ filter: 'drop-shadow(0 0 15px rgba(251, 191, 36, 0.6))' }} />;
    case 'moon':
      return <Moon size={size} color="#c084fc" style={{ filter: 'drop-shadow(0 0 15px rgba(192, 132, 252, 0.6))' }} />;
    case 'sun-cloud':
    case 'cloud-sun':
      return <CloudSun size={size} color="#f59e0b" style={{ filter: 'drop-shadow(0 0 12px rgba(245, 158, 11, 0.5))' }} />;
    case 'moon-cloud':
      return <CloudMoon size={size} color="#a78bfa" style={{ filter: 'drop-shadow(0 0 12px rgba(167, 139, 250, 0.5))' }} />;
    case 'rain':
    case 'drizzle':
    case 'rain-shower':
    case 'rain-heavy':
      return <CloudRain size={size} color="#38bdf8" style={{ filter: 'drop-shadow(0 0 15px rgba(56, 189, 248, 0.6))' }} />;
    case 'snow':
    case 'snow-heavy':
      return <CloudSnow size={size} color="#e0f2fe" style={{ filter: 'drop-shadow(0 0 15px rgba(224, 242, 254, 0.6))' }} />;
    case 'thunderstorm':
    case 'thunderstorm-hail':
    case 'storm':
      return <CloudLightning size={size} color="#c084fc" style={{ filter: 'drop-shadow(0 0 18px rgba(192, 132, 252, 0.7))' }} />;
    case 'fog':
      return <CloudFog size={size} color="#94a3b8" />;
    default:
      return <Cloud size={size} color="#38bdf8" />;
  }
};

const CurrentWeather = () => {
  const { weatherData, unitSymbol, convertTemp, convertSpeed, speedUnit, toggleFavorite, isFavorite } = useWeather();

  if (!weatherData) return null;

  const { location, current } = weatherData;
  const isFav = isFavorite(location.name);

  return (
    <div className="glass-panel" style={{ padding: '2rem', position: 'relative', overflow: 'hidden' }}>
      
      {/* Background Ambient Glow */}
      <div style={{
        position: 'absolute',
        top: '-50px',
        right: '-50px',
        width: '250px',
        height: '250px',
        borderRadius: '50%',
        background: 'var(--accent-glow)',
        filter: 'blur(60px)',
        zIndex: 0,
        pointerEvents: 'none'
      }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        
        {/* Header Row: City Name & Favorite Toggle */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <MapPin size={22} color="#38bdf8" />
              <h2 style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.5px' }}>
                {location.name}
              </h2>
              {location.countryCode && (
                <span className="badge badge-primary">
                  {location.countryCode.toUpperCase()}
                </span>
              )}
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '0.2rem', marginLeft: '2rem' }}>
              {[location.admin1, location.country].filter(Boolean).join(', ')}
            </p>
          </div>

          {/* Bookmark Button */}
          <button
            onClick={() => toggleFavorite(location)}
            className="glass-card"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.6rem 1rem',
              borderRadius: '12px',
              cursor: 'pointer',
              color: isFav ? '#fbbf24' : 'var(--text-muted)',
              border: isFav ? '1px solid rgba(251, 191, 36, 0.4)' : '1px solid rgba(255, 255, 255, 0.12)',
              background: isFav ? 'rgba(251, 191, 36, 0.1)' : 'rgba(255, 255, 255, 0.04)'
            }}
          >
            <Bookmark size={18} fill={isFav ? '#fbbf24' : 'transparent'} />
            <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>
              {isFav ? 'Saved' : 'Save City'}
            </span>
          </button>
        </div>

        {/* Temperature & Visual Condition Row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '2rem',
          alignItems: 'center',
          margin: '2rem 0'
        }}>
          
          {/* Hero Temperature */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div className="animate-pulse-glow" style={{ padding: '0.5rem' }}>
              {renderWeatherIcon(current.condition.icon, 72)}
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'flex-start' }}>
                <span style={{
                  fontSize: '5rem',
                  fontWeight: 800,
                  lineHeight: 1,
                  fontFamily: 'var(--font-display)',
                  letterSpacing: '-2px'
                }}>
                  {convertTemp(current.temp)}
                </span>
                <span style={{ fontSize: '2rem', fontWeight: 600, color: 'var(--accent-primary)', marginTop: '0.3rem' }}>
                  {unitSymbol}
                </span>
              </div>
              <div style={{ color: 'var(--text-sub)', fontSize: '1.05rem', fontWeight: 500, marginTop: '0.3rem' }}>
                {current.condition.text}
              </div>
            </div>
          </div>

          {/* Range & Feels Like Summary */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', justifyContent: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Feels Like</span>
              <span style={{ fontWeight: 700, fontSize: '1.1rem', color: '#f8fafc' }}>
                {convertTemp(current.feelsLike)}{unitSymbol}
              </span>
            </div>
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '0.6rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Today's High / Low</span>
              <div style={{ fontWeight: 700, fontSize: '1rem', display: 'flex', gap: '0.5rem' }}>
                <span style={{ color: '#f43f5e' }}>↑ {convertTemp(current.tempMaxToday)}°</span>
                <span style={{ color: '#38bdf8' }}>↓ {convertTemp(current.tempMinToday)}°</span>
              </div>
            </div>
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '0.6rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Cloud Cover</span>
              <span style={{ fontWeight: 600, color: '#f8fafc' }}>{current.cloudCover}%</span>
            </div>
          </div>

        </div>

        {/* Quick Weather Metrics Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: '1rem'
        }}>
          {/* Wind */}
          <div className="glass-card" style={{ padding: '1rem', textAlign: 'center' }}>
            <Wind size={22} color="#38bdf8" style={{ marginBottom: '0.4rem' }} />
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Wind Speed</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 700, marginTop: '0.2rem' }}>
              {convertSpeed(current.windSpeed)} <span style={{ fontSize: '0.8rem', fontWeight: 400 }}>{speedUnit}</span>
            </div>
          </div>

          {/* Humidity */}
          <div className="glass-card" style={{ padding: '1rem', textAlign: 'center' }}>
            <Droplets size={22} color="#60a5fa" style={{ marginBottom: '0.4rem' }} />
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Humidity</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 700, marginTop: '0.2rem' }}>
              {current.humidity}%
            </div>
          </div>

          {/* Pressure */}
          <div className="glass-card" style={{ padding: '1rem', textAlign: 'center' }}>
            <Gauge size={22} color="#a78bfa" style={{ marginBottom: '0.4rem' }} />
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Pressure</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 700, marginTop: '0.2rem' }}>
              {current.pressure} <span style={{ fontSize: '0.75rem', fontWeight: 400 }}>hPa</span>
            </div>
          </div>

          {/* UV Index */}
          <div className="glass-card" style={{ padding: '1rem', textAlign: 'center' }}>
            <Sun size={22} color="#fbbf24" style={{ marginBottom: '0.4rem' }} />
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Max UV Index</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 700, marginTop: '0.2rem' }}>
              {current.uvIndex} <span style={{ fontSize: '0.75rem', color: current.uvIndex > 5 ? '#f43f5e' : '#34d399' }}>
                ({current.uvIndex > 7 ? 'Very High' : current.uvIndex > 5 ? 'High' : current.uvIndex > 2 ? 'Moderate' : 'Low'})
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CurrentWeather;
