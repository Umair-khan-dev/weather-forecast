import React, { useEffect } from 'react';
import { useWeather } from '../context/WeatherContext';

const DynamicBackground = () => {
  const { weatherData } = useWeather();

  const theme = weatherData?.current?.condition?.theme || 'cloudy';

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      zIndex: -1,
      pointerEvents: 'none',
      overflow: 'hidden'
    }}>
      {/* Sun Glow Orb for Sunny Theme */}
      {theme === 'sunny' && (
        <div style={{
          position: 'absolute',
          top: '-150px',
          right: '-100px',
          width: '550px',
          height: '550px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(251, 191, 36, 0.4) 0%, rgba(245, 158, 11, 0.1) 60%, transparent 80%)',
          filter: 'blur(40px)',
          animation: 'pulse-glow 6s ease-in-out infinite'
        }} />
      )}

      {/* Moon Glow for Clear Night */}
      {theme === 'clear-night' && (
        <div style={{
          position: 'absolute',
          top: '-100px',
          right: '10%',
          width: '450px',
          height: '450px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(192, 132, 252, 0.3) 0%, rgba(139, 92, 246, 0.08) 60%, transparent 80%)',
          filter: 'blur(50px)'
        }} />
      )}

      {/* Rain Glow for Rainy / Stormy */}
      {(theme === 'rainy' || theme === 'stormy') && (
        <div style={{
          position: 'absolute',
          bottom: '-100px',
          left: '10%',
          width: '600px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(56, 189, 248, 0.25) 0%, transparent 70%)',
          filter: 'blur(60px)'
        }} />
      )}

      {/* Ambient Backdrop Grid Line Overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
        backgroundSize: '32px 32px',
        opacity: 0.6
      }} />
    </div>
  );
};

export default DynamicBackground;
