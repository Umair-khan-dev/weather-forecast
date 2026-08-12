import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { Bookmark, X, Trash2, MapPin, ExternalLink } from 'lucide-react';

const FavoritesDrawer = ({ isOpen, onClose }) => {
  const { favorites, fetchByCoords, toggleFavorite, searchCity } = useWeather();

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.7)',
      backdropFilter: 'blur(8px)',
      zIndex: 1000,
      display: 'flex',
      justifyContent: 'flex-end',
      animation: 'fadeIn 0.3s'
    }}>
      <div className="glass-panel" style={{
        width: '100%',
        maxWidth: '420px',
        height: '100%',
        borderRadius: 0,
        padding: '1.75rem',
        display: 'flex',
        flexDirection: 'column',
        background: 'rgba(15, 23, 42, 0.96)',
        borderLeft: '1px solid rgba(255, 255, 255, 0.15)'
      }}>
        
        {/* Drawer Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Bookmark size={22} color="#fbbf24" />
            <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#f8fafc' }}>
              Saved Locations
            </h2>
          </div>

          <button
            onClick={onClose}
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              border: 'none',
              color: '#94a3b8',
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Favorites List */}
        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {favorites.length === 0 ? (
            <div style={{ textAlign: 'center', margin: 'auto 0', color: 'var(--text-muted)' }}>
              <Bookmark size={48} color="rgba(255, 255, 255, 0.15)" style={{ marginBottom: '1rem' }} />
              <p style={{ fontWeight: 600, fontSize: '1rem' }}>No saved cities yet</p>
              <p style={{ fontSize: '0.85rem', marginTop: '0.3rem' }}>
                Click the bookmark button on any city card to save it for instant quick access.
              </p>
            </div>
          ) : (
            favorites.map((fav) => (
              <div
                key={fav._id || fav.name}
                className="glass-card"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '1rem',
                  cursor: 'pointer',
                  border: '1px solid rgba(255, 255, 255, 0.1)'
                }}
                onClick={() => {
                  if (fav.latitude && fav.longitude) {
                    fetchByCoords(fav.latitude, fav.longitude);
                  } else {
                    searchCity(fav.name);
                  }
                  onClose();
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <MapPin size={20} color="#38bdf8" />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '1.05rem', color: '#f8fafc' }}>
                      {fav.name}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {[fav.admin1, fav.country].filter(Boolean).join(', ')}
                    </div>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(fav);
                  }}
                  title="Remove from saved"
                  style={{
                    background: 'rgba(244, 63, 94, 0.15)',
                    border: '1px solid rgba(244, 63, 94, 0.3)',
                    color: '#f43f5e',
                    borderRadius: '10px',
                    padding: '0.4rem 0.6rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem'
                  }}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};

export default FavoritesDrawer;
