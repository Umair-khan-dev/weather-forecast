const express = require('express');
const router = express.Router();
const { searchLocations, getWeatherData } = require('../controllers/weatherController');

router.get('/search', searchLocations);
router.get('/forecast', getWeatherData);

module.exports = router;
