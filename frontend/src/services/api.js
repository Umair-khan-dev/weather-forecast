import axios from 'axios';

const API_BASE = '/api';

export const weatherApi = {
  // Get weather forecast by city name
  getWeatherByCity: async (city) => {
    const response = await axios.get(`${API_BASE}/weather/forecast`, {
      params: { city }
    });
    return response.data;
  },

  // Get weather forecast by coordinates
  getWeatherByCoords: async (lat, lon) => {
    const response = await axios.get(`${API_BASE}/weather/forecast`, {
      params: { lat, lon }
    });
    return response.data;
  },

  // Live search location suggestions
  searchLocations: async (query) => {
    const response = await axios.get(`${API_BASE}/weather/search`, {
      params: { q: query }
    });
    return response.data.results || [];
  },

  // Favorites management
  getFavorites: async () => {
    const response = await axios.get(`${API_BASE}/favorites`);
    return response.data;
  },

  addFavorite: async (favData) => {
    const response = await axios.post(`${API_BASE}/favorites`, favData);
    return response.data;
  },

  removeFavorite: async (id) => {
    const response = await axios.delete(`${API_BASE}/favorites/${id}`);
    return response.data;
  },

  // Search History
  getSearchHistory: async () => {
    const response = await axios.get(`${API_BASE}/favorites/history`);
    return response.data;
  },

  logSearchHistory: async (historyData) => {
    const response = await axios.post(`${API_BASE}/favorites/history`, historyData);
    return response.data;
  }
};
