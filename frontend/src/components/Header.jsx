import React, { useState, useEffect } from 'react';
import { useWeather } from '../context/WeatherContext';
import { Sun, Navigation, Bookmark, Globe, Sparkles } from 'lucide-react';

const Header = ({ onOpenFavorites }) => {
  const { unit, toggleUnit, detectUserLocation, favorites } = useWeather();
  const [timeString, setTimeString] = useState('');
  const [dateString, setDateString] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeString(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      setDateString(now.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="glass-panel" style={{ padding: '1rem 1.5rem', marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        
        {/* Brand Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #38bdf8 0%, #818cf8 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 20px rgba(56, 189, 248, 0.4)'
          }}>
            <Sparkles size={24} color="#ffffff" />
          </div>
          <div>
            <h1 style={{ fontSize: '1.4rem', fontWeight: 800, letterSpacing: '-0.5px' }} className="text-gradient">
              Atmosphere<span style={{ color: '#38bdf8', fontWeight: 400 }}>Pulse</span>
            </h1>
            <div className="hide-on-mobile" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Globe size={12} />
              <span>Real-Time Global Weather Engine</span>
            </div>
          </div>
        </div>

        {/* Live Clock & Date */}
        <div style={{ textAlign: 'center', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div className="glass-card" style={{ padding: '0.4rem 0.9rem', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontWeight: 700, color: 'var(--accent-primary)' }}>{timeString}</span>
            <span style={{ color: 'rgba(255,255,255,0.3)' }}>|</span>
            <span style={{ color: 'var(--text-muted)' }}>{dateString}</span>
          </div>
        </div>

        {/* Quick Action Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          {/* Geolocation Button */}
          <button
            onClick={detectUserLocation}
            title="Auto-detect my current location"
            className="glass-card"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.5rem 0.8rem',
              cursor: 'pointer',
              color: 'var(--text-main)',
              fontSize: '0.85rem',
              fontWeight: 600,
              border: '1px solid rgba(255, 255, 255, 0.15)'
            }}
          >
            <Navigation size={16} color="#38bdf8" />
            <span className="hide-on-mobile">Locate Me</span>
          </button>

          {/* Unit Toggle Switcher */}
          <div
            className="glass-card"
            style={{
              display: 'flex',
              padding: '3px',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.15)'
            }}
          >
            <button
              onClick={() => unit !== 'C' && toggleUnit()}
              style={{
                padding: '0.3rem 0.7rem',
                borderRadius: '8px',
                border: 'none',
                background: unit === 'C' ? 'var(--accent-primary)' : 'transparent',
                color: unit === 'C' ? '#0f172a' : 'var(--text-muted)',
                fontWeight: 700,
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              °C
            </button>
            <button
              onClick={() => unit !== 'F' && toggleUnit()}
              style={{
                padding: '0.3rem 0.7rem',
                borderRadius: '8px',
                border: 'none',
                background: unit === 'F' ? 'var(--accent-primary)' : 'transparent',
                color: unit === 'F' ? '#0f172a' : 'var(--text-muted)',
                fontWeight: 700,
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              °F
            </button>
          </div>

          {/* Favorites Button */}
          <button
            onClick={onOpenFavorites}
            className="glass-card"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.5rem 0.9rem',
              cursor: 'pointer',
              color: 'var(--text-main)',
              fontSize: '0.85rem',
              fontWeight: 600,
              position: 'relative'
            }}
          >
            <Bookmark size={16} color="#fbbf24" />
            <span>Saved</span>
            {favorites.length > 0 && (
              <span style={{
                background: '#fbbf24',
                color: '#0f172a',
                fontSize: '0.7rem',
                fontWeight: 800,
                borderRadius: '999px',
                padding: '1px 6px'
              }}>
                {favorites.length}
              </span>
            )}
          </button>
        </div>

      </div>
    </header>
  );
};

export default Header;
