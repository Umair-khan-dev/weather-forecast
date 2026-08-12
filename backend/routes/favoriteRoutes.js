const express = require('express');
const router = express.Router();
const {
  getFavorites,
  addFavorite,
  removeFavorite,
  addSearchHistory,
  getSearchHistory
} = require('../controllers/favoriteController');

router.get('/', getFavorites);
router.post('/', addFavorite);
router.delete('/:id', removeFavorite);

router.get('/history', getSearchHistory);
router.post('/history', addSearchHistory);

module.exports = router;
