import React, { useState } from 'react';
import { WeatherProvider, useWeather } from './context/WeatherContext';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import HourlyForecast from './components/HourlyForecast';
import WeatherChart from './components/WeatherChart';
import DailyForecast from './components/DailyForecast';
import AirQualityCard from './components/AirQualityCard';
import WeatherMetrics from './components/WeatherMetrics';
import WeatherMap from './components/WeatherMap';
import FavoritesDrawer from './components/FavoritesDrawer';
import DynamicBackground from './components/DynamicBackground';
import { AlertTriangle, Loader2, CloudOff, RefreshCw } from 'lucide-react';

const DashboardContent = () => {
  const { weatherData, loading, error, detectUserLocation } = useWeather();
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);

  return (
    <div className="app-container">
      <DynamicBackground />
      
      {/* Navigation Header */}
      <Header onOpenFavorites={() => setIsFavoritesOpen(true)} />

      {/* City Search Bar */}
      <SearchBar />

      {/* Error Alert Display */}
      {error && (
        <div className="glass-panel" style={{
          padding: '1rem 1.25rem',
          marginBottom: '1.5rem',
          border: '1px solid rgba(244, 63, 94, 0.4)',
          background: 'rgba(244, 63, 94, 0.12)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#f43f5e' }}>
            <AlertTriangle size={20} />
            <span style={{ fontWeight: 600, fontSize: '0.95rem', color: '#fecdd3' }}>{error}</span>
          </div>
          <button
            onClick={detectUserLocation}
            className="glass-card"
            style={{
              padding: '0.4rem 0.8rem',
              fontSize: '0.8rem',
              color: '#f8fafc',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}
          >
            <RefreshCw size={14} /> Retry Location
          </button>
        </div>
      )}

      {/* Main Content Dashboard */}
      {loading ? (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '400px',
          gap: '1rem',
          color: 'var(--text-muted)'
        }}>
          <Loader2 size={48} className="animate-spin" color="#38bdf8" />
          <p style={{ fontSize: '1.1rem', fontWeight: 600 }}>Fetching Live Global Weather Data...</p>
        </div>
      ) : weatherData ? (
        <div className="dashboard-grid">
          
          {/* Main Left Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <CurrentWeather />
            <HourlyForecast />
            <WeatherChart />
            <DailyForecast />
            <WeatherMetrics />
          </div>

          {/* Right Sidebar Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <AirQualityCard />
            <WeatherMap />
          </div>

        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--text-muted)' }}>
          <CloudOff size={64} style={{ marginBottom: '1rem', opacity: 0.4 }} />
          <h3>No Weather Data Available</h3>
          <p style={{ marginTop: '0.5rem' }}>Search for a city above or allow geolocation access.</p>
        </div>
      )}

      {/* Favorites Drawer Sidebar */}
      <FavoritesDrawer isOpen={isFavoritesOpen} onClose={() => setIsFavoritesOpen(false)} />

      {/* Footer */}
      <footer style={{
        marginTop: '3rem',
        padding: '1.5rem 0',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        textAlign: 'center',
        color: 'var(--text-muted)',
        fontSize: '0.85rem'
      }}>
        <p>© 2026 Atmosphere Pulse — Industry-Level MERN Weather Forecasting Engine.</p>
        <p style={{ marginTop: '0.3rem', fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)' }}>
          Powered by Node.js, Express, MongoDB, React, & Real-Time Meteorological Data Services.
        </p>
      </footer>
    </div>
  );
};

const App = () => {
  return (
    <WeatherProvider>
      <DashboardContent />
    </WeatherProvider>
  );
};

export default App;
