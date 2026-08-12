import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const CustomTooltip = ({ active, payload, label, unitSymbol }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div style={{
        background: 'rgba(15, 23, 42, 0.9)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        borderRadius: '12px',
        padding: '0.6rem 0.9rem',
        boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
        backdropFilter: 'blur(10px)'
      }}>
        <p style={{ color: '#94a3b8', fontSize: '0.8rem', fontWeight: 600 }}>{data.formattedTime}</p>
        <p style={{ color: '#38bdf8', fontSize: '1rem', fontWeight: 700, margin: '0.2rem 0' }}>
          Temp: {data.displayTemp}{unitSymbol}
        </p>
        <p style={{ color: '#818cf8', fontSize: '0.8rem' }}>
          Rain Prob: {data.pop}%
        </p>
        <p style={{ color: '#cbd5e1', fontSize: '0.8rem' }}>
          {data.condition.text}
        </p>
      </div>
    );
  }
  return null;
};

const WeatherChart = () => {
  const { weatherData, convertTemp, unitSymbol } = useWeather();

  if (!weatherData || !weatherData.hourly || weatherData.hourly.length === 0) return null;

  const chartData = weatherData.hourly.map(item => {
    const dateObj = new Date(item.time);
    const formattedTime = dateObj.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    return {
      ...item,
      formattedTime,
      displayTemp: convertTemp(item.temp)
    };
  });

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', marginTop: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f8fafc' }}>
          24-Hour Temperature & Rain Trend
        </h3>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          Hourly Curves
        </span>
      </div>

      <div style={{ width: '100%', height: 220 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
            <defs>
              <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.5} />
                <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="formattedTime"
              stroke="#64748b"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#64748b"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              domain={['dataMin - 2', 'dataMax + 2']}
            />
            <Tooltip content={<CustomTooltip unitSymbol={unitSymbol} />} />
            <Area
              type="monotone"
              dataKey="displayTemp"
              stroke="#38bdf8"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#tempGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default WeatherChart;
