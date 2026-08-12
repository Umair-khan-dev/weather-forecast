import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { Clock, Droplets, Sun, Moon, CloudSun, CloudMoon, CloudRain, CloudLightning, CloudSnow, CloudFog, Cloud } from 'lucide-react';

const renderSmallIcon = (iconName) => {
  const props = { size: 28 };
  switch (iconName) {
    case 'sun': return <Sun {...props} color="#fbbf24" />;
    case 'moon': return <Moon {...props} color="#c084fc" />;
    case 'sun-cloud':
    case 'cloud-sun': return <CloudSun {...props} color="#f59e0b" />;
    case 'moon-cloud': return <CloudMoon {...props} color="#a78bfa" />;
    case 'rain':
    case 'drizzle':
    case 'rain-shower':
    case 'rain-heavy': return <CloudRain {...props} color="#38bdf8" />;
    case 'snow':
    case 'snow-heavy': return <CloudSnow {...props} color="#e0f2fe" />;
    case 'thunderstorm':
    case 'storm': return <CloudLightning {...props} color="#c084fc" />;
    case 'fog': return <CloudFog {...props} color="#94a3b8" />;
    default: return <Cloud {...props} color="#38bdf8" />;
  }
};

const HourlyForecast = () => {
  const { weatherData, convertTemp, unitSymbol } = useWeather();

  if (!weatherData || !weatherData.hourly) return null;

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', marginTop: '1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
        <Clock size={18} color="#38bdf8" />
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f8fafc' }}>
          Hourly Forecast (Next 24 Hours)
        </h3>
      </div>

      <div style={{
        display: 'flex',
        gap: '0.85rem',
        overflowX: 'auto',
        paddingBottom: '0.75rem',
        scrollSnapType: 'x mandatory'
      }}>
        {weatherData.hourly.map((item, idx) => {
          const dateObj = new Date(item.time);
          const timeFormatted = dateObj.toLocaleTimeString([], { hour: 'numeric', hour12: true });
          const isNow = idx === 0;

          return (
            <div
              key={idx}
              className="glass-card"
              style={{
                minWidth: '105px',
                padding: '1rem 0.75rem',
                textAlign: 'center',
                flexShrink: 0,
                scrollSnapAlign: 'start',
                border: isNow ? '1px solid rgba(56, 189, 248, 0.5)' : '1px solid rgba(255, 255, 255, 0.08)',
                background: isNow ? 'rgba(56, 189, 248, 0.12)' : 'rgba(255, 255, 255, 0.03)'
              }}
            >
              <div style={{ fontSize: '0.8rem', fontWeight: isNow ? 700 : 500, color: isNow ? '#38bdf8' : 'var(--text-muted)' }}>
                {isNow ? 'Now' : timeFormatted}
              </div>

              <div style={{ margin: '0.75rem 0', display: 'flex', justifyContent: 'center' }}>
                {renderSmallIcon(item.condition.icon)}
              </div>

              <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#f8fafc' }}>
                {convertTemp(item.temp)}{unitSymbol}
              </div>

              {item.pop > 0 && (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.2rem', marginTop: '0.4rem', fontSize: '0.75rem', color: '#60a5fa', fontWeight: 600 }}>
                  <Droplets size={12} />
                  <span>{item.pop}%</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HourlyForecast;
