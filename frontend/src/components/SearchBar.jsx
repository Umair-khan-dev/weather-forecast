import React, { useState, useEffect, useRef } from 'react';
import { useWeather } from '../context/WeatherContext';
import { weatherApi } from '../services/api';
import { Search, MapPin, X, History, TrendingUp, Loader2 } from 'lucide-react';

const POPULAR_CITIES = [
  { name: 'Tokyo', country: 'Japan' },
  { name: 'New York', country: 'United States' },
  { name: 'London', country: 'United Kingdom' },
  { name: 'Paris', country: 'France' },
  { name: 'Delhi', country: 'India' },
  { name: 'Dubai', country: 'UAE' },
  { name: 'Sydney', country: 'Australia' },
  { name: 'Sao Paulo', country: 'Brazil' }
];

const SearchBar = () => {
  const { searchCity, fetchByCoords, searchHistory } = useWeather();
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  // Debounced autocomplete lookup
  useEffect(() => {
    if (!query.trim() || query.trim().length < 2) {
      setSuggestions([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const timer = setTimeout(async () => {
      try {
        const results = await weatherApi.searchLocations(query.trim());
        setSuggestions(results);
      } catch (err) {
        setSuggestions([]);
      } finally {
        setIsSearching(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  // Handle outside click to close dropdown
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectLocation = (loc) => {
    if (loc.latitude && loc.longitude) {
      fetchByCoords(loc.latitude, loc.longitude);
    } else {
      searchCity(loc.name);
    }
    setQuery('');
    setShowDropdown(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    if (suggestions.length > 0) {
      handleSelectLocation(suggestions[0]);
    } else {
      searchCity(query.trim());
    }
    setQuery('');
    setShowDropdown(false);
  };

  return (
    <div style={{ marginBottom: '1.5rem', position: 'relative' }} ref={dropdownRef}>
      
      {/* Search Form */}
      <form onSubmit={handleSubmit} style={{ position: 'relative', width: '100%' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          background: 'rgba(15, 23, 42, 0.75)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.18)',
          borderRadius: '20px',
          padding: '0.6rem 1.2rem',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
        }}>
          <Search size={20} color="#94a3b8" style={{ marginRight: '0.75rem', shrink: 0 }} />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowDropdown(true);
            }}
            onFocus={() => setShowDropdown(true)}
            placeholder="Search national or international cities (e.g. Tokyo, London, Paris, Delhi, New York)..."
            style={{
              width: '100%',
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: '#f8fafc',
              fontSize: '1.05rem',
              fontWeight: 500
            }}
          />

          {isSearching && (
            <Loader2 size={18} className="animate-spin" color="#38bdf8" style={{ marginLeft: '0.5rem' }} />
          )}

          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#94a3b8',
                cursor: 'pointer',
                padding: '0.2rem',
                display: 'flex',
                alignItems: 'center',
                marginLeft: '0.5rem'
              }}
            >
              <X size={18} />
            </button>
          )}

          <button
            type="submit"
            style={{
              background: 'linear-gradient(135deg, #38bdf8 0%, #3b82f6 100%)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '12px',
              padding: '0.5rem 1.25rem',
              fontWeight: 600,
              cursor: 'pointer',
              marginLeft: '0.75rem',
              boxShadow: '0 0 15px rgba(56, 189, 248, 0.4)',
              fontSize: '0.9rem',
              whiteSpace: 'nowrap'
            }}
          >
            Search
          </button>
        </div>
      </form>

      {/* Autocomplete & History Dropdown */}
      {showDropdown && (
        <div className="glass-panel" style={{
          position: 'absolute',
          top: 'calc(100% + 8px)',
          left: 0,
          right: 0,
          zIndex: 100,
          maxHeight: '380px',
          overflowY: 'auto',
          padding: '0.75rem',
          borderRadius: '16px',
          background: 'rgba(15, 23, 42, 0.95)',
          border: '1px solid rgba(255, 255, 255, 0.15)'
        }}>
          {/* Live Search Suggestions */}
          {suggestions.length > 0 ? (
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '0.5rem', fontWeight: 700 }}>
                Matching Locations
              </div>
              {suggestions.map((loc) => (
                <div
                  key={loc.id}
                  onClick={() => handleSelectLocation(loc)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.65rem 0.85rem',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    marginBottom: '0.2rem'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(56, 189, 248, 0.15)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <MapPin size={16} color="#38bdf8" />
                    <div>
                      <span style={{ fontWeight: 600, color: '#f8fafc' }}>{loc.name}</span>
                      {loc.admin1 && <span style={{ fontSize: '0.85rem', color: '#94a3b8', marginLeft: '0.4rem' }}>{loc.admin1}</span>}
                    </div>
                  </div>
                  <span style={{ fontSize: '0.8rem', color: '#cbd5e1', background: 'rgba(255, 255, 255, 0.08)', padding: '2px 8px', borderRadius: '6px' }}>
                    {loc.country}
                  </span>
                </div>
              ))}
            </div>
          ) : query.trim().length >= 2 && !isSearching ? (
            <div style={{ padding: '1rem', textAlign: 'center', color: '#94a3b8', fontSize: '0.9rem' }}>
              No matching cities found. Press enter to search directly.
            </div>
          ) : null}

          {/* Recent Search History */}
          {!query && searchHistory.length > 0 && (
            <div style={{ marginTop: suggestions.length > 0 ? '1rem' : 0 }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '0.5rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <History size={13} />
                Recent Searches
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {searchHistory.slice(0, 6).map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelectLocation({ name: item.cityName, latitude: item.latitude, longitude: item.longitude })}
                    style={{
                      background: 'rgba(255, 255, 255, 0.06)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      color: '#cbd5e1',
                      padding: '0.35rem 0.75rem',
                      borderRadius: '8px',
                      fontSize: '0.8rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem'
                    }}
                  >
                    <History size={12} color="#38bdf8" />
                    <span>{item.cityName}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Popular Global City Quick Chips */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.75rem', overflowX: 'auto', paddingBottom: '0.2rem' }}>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.3rem', whiteSpace: 'nowrap' }}>
          <TrendingUp size={13} color="#fbbf24" /> Popular:
        </span>
        {POPULAR_CITIES.map((c, i) => (
          <button
            key={i}
            onClick={() => searchCity(c.name)}
            className="glass-card"
            style={{
              padding: '0.3rem 0.75rem',
              borderRadius: '999px',
              fontSize: '0.78rem',
              color: 'var(--text-main)',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              border: '1px solid rgba(255, 255, 255, 0.12)'
            }}
          >
            {c.name}
          </button>
        ))}
      </div>

    </div>
  );
};

export default SearchBar;
