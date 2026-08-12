const FavoriteModel = require('../models/Favorite');
const SearchHistoryModel = require('../models/SearchHistory');
const { getDBStatus } = require('../config/db');

// In-Memory fallback storage
let memoryFavorites = [
  { _id: 'fav-1', name: 'Tokyo', country: 'Japan', admin1: 'Tokyo', latitude: 35.6762, longitude: 139.6503, addedAt: new Date() },
  { _id: 'fav-2', name: 'New York', country: 'United States', admin1: 'New York', latitude: 40.7128, longitude: -74.0060, addedAt: new Date() },
  { _id: 'fav-3', name: 'Paris', country: 'France', admin1: 'Île-de-France', latitude: 48.8566, longitude: 2.3522, addedAt: new Date() },
  { _id: 'fav-4', name: 'London', country: 'United Kingdom', admin1: 'England', latitude: 51.5074, longitude: -0.1278, addedAt: new Date() }
];

let memoryHistory = [];

// Helper to get synchronized models if MySQL is connected
const getModels = async () => {
  if (!getDBStatus()) return null;
  const Favorite = FavoriteModel();
  const SearchHistory = SearchHistoryModel();
  await Favorite.sync();
  await SearchHistory.sync();
  return { Favorite, SearchHistory };
};

// Get all favorites
const getFavorites = async (req, res) => {
  try {
    const models = await getModels();
    if (models) {
      const favorites = await models.Favorite.findAll({
        order: [['addedAt', 'DESC']]
      });
      return res.json(favorites);
    }
    return res.json(memoryFavorites);
  } catch (error) {
    console.error('Error fetching favorites:', error.message);
    res.json(memoryFavorites);
  }
};

// Add to favorites
const addFavorite = async (req, res) => {
  try {
    const { name, country, admin1, latitude, longitude } = req.body;
    if (!name || latitude === undefined || longitude === undefined) {
      return res.status(400).json({ error: 'Name, latitude, and longitude are required' });
    }

    const models = await getModels();
    if (models) {
      const [favorite, created] = await models.Favorite.findOrCreate({
        where: { name },
        defaults: { country, admin1, latitude, longitude }
      });
      return res.status(201).json(favorite);
    }

    // Fallback in-memory
    const exists = memoryFavorites.find(f => f.name.toLowerCase() === name.toLowerCase());
    if (exists) return res.json(exists);

    const newFav = {
      _id: `fav-${Date.now()}`,
      name,
      country: country || '',
      admin1: admin1 || '',
      latitude,
      longitude,
      addedAt: new Date()
    };
    memoryFavorites.unshift(newFav);
    res.status(201).json(newFav);
  } catch (error) {
    console.error('Error adding favorite:', error.message);
    res.status(500).json({ error: error.message });
  }
};

// Delete favorite
const removeFavorite = async (req, res) => {
  try {
    const { id } = req.params;
    const models = await getModels();
    if (models) {
      await models.Favorite.destroy({
        where: {
          [require('sequelize').Op.or]: [
            { id: isNaN(id) ? -1 : Number(id) },
            { name: id }
          ]
        }
      });
      return res.json({ message: 'Favorite removed successfully from MySQL' });
    }

    memoryFavorites = memoryFavorites.filter(f => f._id !== id && f.name !== id && String(f.id) !== id);
    res.json({ message: 'Favorite removed successfully' });
  } catch (error) {
    console.error('Error removing favorite:', error.message);
    res.status(500).json({ error: error.message });
  }
};

// Log search history
const addSearchHistory = async (req, res) => {
  try {
    const { query, cityName, country, latitude, longitude } = req.body;
    if (!cityName) return res.status(400).json({ error: 'City name required' });

    const models = await getModels();
    if (models) {
      const historyItem = await models.SearchHistory.create({
        query: query || cityName,
        cityName,
        country: country || '',
        latitude,
        longitude
      });
      return res.status(201).json(historyItem);
    }

    const newHistory = {
      _id: `hist-${Date.now()}`,
      query: query || cityName,
      cityName,
      country: country || '',
      latitude,
      longitude,
      searchedAt: new Date()
    };
    memoryHistory.unshift(newHistory);
    if (memoryHistory.length > 20) memoryHistory.pop();
    res.status(201).json(newHistory);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get recent search history
const getSearchHistory = async (req, res) => {
  try {
    const models = await getModels();
    if (models) {
      const history = await models.SearchHistory.findAll({
        order: [['searchedAt', 'DESC']],
        limit: 10
      });
      return res.json(history);
    }
    res.json(memoryHistory.slice(0, 10));
  } catch (error) {
    res.json(memoryHistory.slice(0, 10));
  }
};

module.exports = {
  getFavorites,
  addFavorite,
  removeFavorite,
  addSearchHistory,
  getSearchHistory
};
