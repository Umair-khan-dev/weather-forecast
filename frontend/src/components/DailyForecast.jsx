import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { Calendar, Droplets, Sun, Moon, CloudSun, CloudMoon, CloudRain, CloudLightning, CloudSnow, CloudFog, Cloud } from 'lucide-react';

const renderDailyIcon = (iconName) => {
  const props = { size: 24 };
  switch (iconName) {
    case 'sun': return <Sun {...props} color="#fbbf24" />;
    case 'sun-cloud':
    case 'cloud-sun': return <CloudSun {...props} color="#f59e0b" />;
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

const DailyForecast = () => {
  const { weatherData, convertTemp, unitSymbol } = useWeather();

  if (!weatherData || !weatherData.daily) return null;

  // Find min and max for range bar scaling
  const allMins = weatherData.daily.map(d => convertTemp(d.tempMin));
  const allMaxs = weatherData.daily.map(d => convertTemp(d.tempMax));
  const globalMin = Math.min(...allMins);
  const globalMax = Math.max(...allMaxs);
  const totalRange = Math.max(1, globalMax - globalMin);

  return (
    <div className="glass-panel" style={{ padding: '1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
        <Calendar size={18} color="#38bdf8" />
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f8fafc' }}>
          7-Day Forecast
        </h3>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {weatherData.daily.map((day, idx) => {
          const dateObj = new Date(day.date + 'T00:00:00');
          const dayName = idx === 0 ? 'Today' : dateObj.toLocaleDateString([], { weekday: 'short' });
          const dateFormatted = dateObj.toLocaleDateString([], { month: 'short', day: 'numeric' });

          const minTemp = convertTemp(day.tempMin);
          const maxTemp = convertTemp(day.tempMax);

          // Bar offset calculations
          const leftPercent = Math.max(0, ((minTemp - globalMin) / totalRange) * 100);
          const widthPercent = Math.max(8, ((maxTemp - minTemp) / totalRange) * 100);

          return (
            <div
              key={idx}
              className="glass-card daily-row-item"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.75rem 1rem',
                gap: '0.75rem',
                flexWrap: 'wrap'
              }}
            >
              {/* Day & Date */}
              <div style={{ width: '80px', flexShrink: 0 }}>
                <div style={{ fontWeight: 700, fontSize: '0.95rem', color: idx === 0 ? '#38bdf8' : '#f8fafc' }}>
                  {dayName}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {dateFormatted}
                </div>
              </div>

              {/* Weather Icon & Status */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', minWidth: '110px', flex: 1 }}>
                {renderDailyIcon(day.condition.icon)}
                <span style={{ fontSize: '0.8rem', color: '#cbd5e1', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {day.condition.text}
                </span>
              </div>

              {/* Rain Chance */}
              <div style={{ width: '45px', textAlign: 'center', flexShrink: 0 }}>
                {day.pop > 0 ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', fontSize: '0.75rem', color: '#38bdf8', fontWeight: 600 }}>
                    <Droplets size={12} />
                    <span>{day.pop}%</span>
                  </div>
                ) : (
                  <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.2)' }}>—</span>
                )}
              </div>

              {/* Temperature Bar Visual */}
              <div className="daily-temp-bar" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1, minWidth: '130px' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#38bdf8', width: '28px', textAlign: 'right' }}>
                  {minTemp}°
                </span>

                <div style={{
                  flex: 1,
                  height: '6px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '10px',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    bottom: 0,
                    left: `${leftPercent}%`,
                    width: `${widthPercent}%`,
                    background: 'linear-gradient(90deg, #38bdf8 0%, #fbbf24 100%)',
                    borderRadius: '10px'
                  }} />
                </div>

                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#f43f5e', width: '28px' }}>
                  {maxTemp}°
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DailyForecast;
