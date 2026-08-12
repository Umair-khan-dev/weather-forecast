import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { weatherApi } from '../services/api';

const WeatherContext = createContext();

export const WeatherProvider = ({ children }) => {
  const [weatherData, setWeatherData] = useState(null);
  const [unit, setUnit] = useState('C'); // 'C' or 'F'
  const [favorites, setFavorites] = useState([]);
  const [searchHistory, setSearchHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Temperature unit converter helper
  const convertTemp = useCallback((celsiusTemp) => {
    if (celsiusTemp === undefined || celsiusTemp === null) return 0;
    if (unit === 'F') {
      return Math.round((celsiusTemp * 9) / 5 + 32);
    }
    return Math.round(celsiusTemp);
  }, [unit]);

  const unitSymbol = unit === 'C' ? '°C' : '°F';
  const speedUnit = unit === 'C' ? 'km/h' : 'mph';

  const convertSpeed = useCallback((kmhSpeed) => {
    if (!kmhSpeed) return 0;
    if (unit === 'F') {
      return Math.round(kmhSpeed * 0.621371);
    }
    return Math.round(kmhSpeed);
  }, [unit]);

  // Load initial favorites from backend
  const fetchFavorites = async () => {
    try {
      const data = await weatherApi.getFavorites();
      setFavorites(data);
    } catch (err) {
      console.warn('Failed to load favorites from backend, using local state.');
    }
  };

  // Load initial search history
  const fetchSearchHistory = async () => {
    try {
      const data = await weatherApi.getSearchHistory();
      setSearchHistory(data);
    } catch (err) {
      console.warn('Failed to load search history');
    }
  };

  // Search by city name
  const searchCity = async (cityName) => {
    setLoading(true);
    setError(null);
    try {
      const data = await weatherApi.getWeatherByCity(cityName);
      setWeatherData(data);
      // Log search history
      weatherApi.logSearchHistory({
        query: cityName,
        cityName: data.location.name,
        country: data.location.country,
        latitude: data.location.latitude,
        longitude: data.location.longitude
      }).then(fetchSearchHistory).catch(() => {});
    } catch (err) {
      setError(err.response?.data?.error || `Could not find weather data for "${cityName}"`);
    } finally {
      setLoading(false);
    }
  };

  // Fetch by coordinates
  const fetchByCoords = async (lat, lon) => {
    setLoading(true);
    setError(null);
    try {
      const data = await weatherApi.getWeatherByCoords(lat, lon);
      setWeatherData(data);
    } catch (err) {
      setError('Could not fetch weather data for specified coordinates');
    } finally {
      setLoading(false);
    }
  };

  // User Geolocation Auto Detect
  const detectUserLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        fetchByCoords(latitude, longitude);
      },
      (geoError) => {
        console.warn('Geolocation denied/error:', geoError.message);
        // Default to London fallback
        searchCity('London');
      },
      { timeout: 8000 }
    );
  };

  // Toggle favorite city
  const toggleFavorite = async (locationObj) => {
    if (!locationObj) return;
    const isFav = favorites.some(f => f.name.toLowerCase() === locationObj.name.toLowerCase());
    
    try {
      if (isFav) {
        const itemToRemove = favorites.find(f => f.name.toLowerCase() === locationObj.name.toLowerCase());
        if (itemToRemove) {
          await weatherApi.removeFavorite(itemToRemove._id || itemToRemove.name);
          setFavorites(prev => prev.filter(f => f.name.toLowerCase() !== locationObj.name.toLowerCase()));
        }
      } else {
        const favPayload = {
          name: locationObj.name,
          country: locationObj.country,
          admin1: locationObj.admin1,
          latitude: locationObj.latitude,
          longitude: locationObj.longitude
        };
        const savedItem = await weatherApi.addFavorite(favPayload);
        setFavorites(prev => [savedItem, ...prev]);
      }
    } catch (err) {
      console.error('Error toggling favorite:', err);
    }
  };

  const isFavorite = (cityName) => {
    if (!cityName) return false;
    return favorites.some(f => f.name.toLowerCase() === cityName.toLowerCase());
  };

  const toggleUnit = () => {
    setUnit(prev => (prev === 'C' ? 'F' : 'C'));
  };

  // Initial load
  useEffect(() => {
    fetchFavorites();
    fetchSearchHistory();
    // Default load London or user location
    detectUserLocation();
  }, []);

  return (
    <WeatherContext.Provider
      value={{
        weatherData,
        unit,
        unitSymbol,
        speedUnit,
        favorites,
        searchHistory,
        loading,
        error,
        searchCity,
        fetchByCoords,
        detectUserLocation,
        toggleFavorite,
        isFavorite,
        toggleUnit,
        convertTemp,
        convertSpeed,
        setError
      }}
    >
      {children}
    </WeatherContext.Provider>
  );
};

export const useWeather = () => {
  const context = useContext(WeatherContext);
  if (!context) {
    throw new Error('useWeather must be used within a WeatherProvider');
  }
  return context;
};
