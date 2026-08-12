const axios = require('axios');

// WMO Weather Code Mapper
const getWeatherCondition = (code, isDay = 1) => {
  const map = {
    0: { text: isDay ? 'Clear Sky' : 'Clear Night', icon: isDay ? 'sun' : 'moon', theme: isDay ? 'sunny' : 'clear-night' },
    1: { text: 'Mainly Clear', icon: isDay ? 'sun-cloud' : 'moon-cloud', theme: isDay ? 'sunny' : 'clear-night' },
    2: { text: 'Partly Cloudy', icon: 'cloud-sun', theme: 'cloudy' },
    3: { text: 'Overcast', icon: 'cloud', theme: 'cloudy' },
    45: { text: 'Foggy', icon: 'fog', theme: 'foggy' },
    48: { text: 'Depositing Rime Fog', icon: 'fog', theme: 'foggy' },
    51: { text: 'Light Drizzle', icon: 'drizzle', theme: 'rainy' },
    53: { text: 'Moderate Drizzle', icon: 'drizzle', theme: 'rainy' },
    55: { text: 'Dense Drizzle', icon: 'drizzle', theme: 'rainy' },
    61: { text: 'Slight Rain', icon: 'rain', theme: 'rainy' },
    63: { text: 'Moderate Rain', icon: 'rain', theme: 'rainy' },
    65: { text: 'Heavy Rain', icon: 'rain-heavy', theme: 'rainy' },
    71: { text: 'Slight Snow', icon: 'snow', theme: 'snowy' },
    73: { text: 'Moderate Snow', icon: 'snow', theme: 'snowy' },
    75: { text: 'Heavy Snow', icon: 'snow-heavy', theme: 'snowy' },
    77: { text: 'Snow Grains', icon: 'snow', theme: 'snowy' },
    80: { text: 'Light Rain Showers', icon: 'rain-shower', theme: 'rainy' },
    81: { text: 'Moderate Rain Showers', icon: 'rain-shower', theme: 'rainy' },
    82: { text: 'Violent Rain Showers', icon: 'storm', theme: 'stormy' },
    85: { text: 'Slight Snow Showers', icon: 'snow', theme: 'snowy' },
    86: { text: 'Heavy Snow Showers', icon: 'snow-heavy', theme: 'snowy' },
    95: { text: 'Thunderstorm', icon: 'thunderstorm', theme: 'stormy' },
    96: { text: 'Thunderstorm with Light Hail', icon: 'thunderstorm-hail', theme: 'stormy' },
    99: { text: 'Thunderstorm with Heavy Hail', icon: 'thunderstorm-hail', theme: 'stormy' }
  };
  return map[code] || { text: 'Cloudy', icon: 'cloud', theme: 'cloudy' };
};

// Search Geocoding Locations
const searchLocations = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q || q.trim().length < 2) {
      return res.json({ results: [] });
    }

    const response = await axios.get(`https://geocoding-api.open-meteo.com/v1/search`, {
      params: {
        name: q.trim(),
        count: 10,
        language: 'en',
        format: 'json'
      }
    });

    const results = (response.data.results || []).map(loc => ({
      id: `${loc.latitude}_${loc.longitude}`,
      name: loc.name,
      country: loc.country || '',
      countryCode: loc.country_code || '',
      admin1: loc.admin1 || '',
      latitude: loc.latitude,
      longitude: loc.longitude,
      timezone: loc.timezone || 'UTC',
      population: loc.population || 0
    }));

    res.json({ results });
  } catch (error) {
    console.error('Geocoding search error:', error.message);
    res.status(500).json({ error: 'Failed to fetch location suggestions' });
  }
};

// Reverse Geocoding Helper
const getReverseGeocode = async (lat, lon) => {
  try {
    const response = await axios.get(`https://geocoding-api.open-meteo.com/v1/search`, {
      params: {
        latitude: lat,
        longitude: lon,
        count: 1,
        language: 'en'
      }
    });
    if (response.data.results && response.data.results.length > 0) {
      const loc = response.data.results[0];
      return {
        name: loc.name,
        country: loc.country || '',
        admin1: loc.admin1 || ''
      };
    }
  } catch (e) {
    console.warn('Reverse geocode warning:', e.message);
  }
  return { name: `Location (${lat.toFixed(2)}, ${lon.toFixed(2)})`, country: '', admin1: '' };
};

// Get Full Weather Details
const getWeatherData = async (req, res) => {
  try {
    let { lat, lon, city } = req.query;
    let locationDetails = null;

    if (city && (!lat || !lon)) {
      // Lookup coordinates by city name
      const geoRes = await axios.get(`https://geocoding-api.open-meteo.com/v1/search`, {
        params: { name: city.trim(), count: 1, language: 'en' }
      });
      if (geoRes.data.results && geoRes.data.results.length > 0) {
        const match = geoRes.data.results[0];
        lat = match.latitude;
        lon = match.longitude;
        locationDetails = {
          name: match.name,
          country: match.country || '',
          admin1: match.admin1 || '',
          countryCode: match.country_code || ''
        };
      } else {
        return res.status(404).json({ error: `City '${city}' not found` });
      }
    }

    if (!lat || !lon) {
      // Default to London if nothing specified
      lat = 51.5074;
      lon = -0.1278;
      locationDetails = { name: 'London', country: 'United Kingdom', admin1: 'England' };
    }

    lat = parseFloat(lat);
    lon = parseFloat(lon);

    if (!locationDetails) {
      locationDetails = await getReverseGeocode(lat, lon);
    }

    // Parallel fetch: Open-Meteo Weather API + Air Quality API
    const [weatherRes, aqiRes] = await Promise.all([
      axios.get(`https://api.open-meteo.com/v1/forecast`, {
        params: {
          latitude: lat,
          longitude: lon,
          current: 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,pressure_msl,surface_pressure,wind_speed_10m,wind_direction_10m,wind_gusts_10m',
          hourly: 'temperature_2m,relative_humidity_2m,dew_point_2m,apparent_temperature,precipitation_probability,precipitation,weather_code,pressure_msl,cloud_cover,wind_speed_10m,uv_index',
          daily: 'weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum,rain_sum,showers_sum,snowfall_sum,precipitation_probability_max,wind_speed_10m_max',
          timezone: 'auto',
          forecast_days: 7
        }
      }),
      axios.get(`https://air-quality-api.open-meteo.com/v1/air-quality`, {
        params: {
          latitude: lat,
          longitude: lon,
          current: 'pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone,us_aqi,european_aqi',
          timezone: 'auto'
        }
      }).catch(err => ({ data: { current: {} } }))
    ]);

    const wData = weatherRes.data;
    const current = wData.current || {};
    const daily = wData.daily || {};
    const hourly = wData.hourly || {};
    const aqi = aqiRes.data.current || {};

    const condition = getWeatherCondition(current.weather_code, current.is_day);

    // Parse Hourly (Next 24 hours starting from current time index)
    const nowIso = new Date().toISOString();
    const currentHourIndex = hourly.time ? Math.max(0, hourly.time.findIndex(t => t >= nowIso.substring(0, 13))) : 0;
    const next24Hours = (hourly.time || []).slice(currentHourIndex, currentHourIndex + 24).map((time, idx) => {
      const actualIdx = currentHourIndex + idx;
      const hCode = hourly.weather_code ? hourly.weather_code[actualIdx] : 0;
      const hCond = getWeatherCondition(hCode, 1);
      return {
        time,
        temp: Math.round(hourly.temperature_2m ? hourly.temperature_2m[actualIdx] : 0),
        feelsLike: Math.round(hourly.apparent_temperature ? hourly.apparent_temperature[actualIdx] : 0),
        pop: hourly.precipitation_probability ? hourly.precipitation_probability[actualIdx] : 0,
        precip: hourly.precipitation ? hourly.precipitation[actualIdx] : 0,
        humidity: hourly.relative_humidity_2m ? hourly.relative_humidity_2m[actualIdx] : 0,
        uvIndex: hourly.uv_index ? hourly.uv_index[actualIdx] : 0,
        windSpeed: Math.round(hourly.wind_speed_10m ? hourly.wind_speed_10m[actualIdx] : 0),
        condition: hCond
      };
    });

    // Parse Daily 7 Days
    const next7Days = (daily.time || []).map((dateStr, idx) => {
      const dCode = daily.weather_code ? daily.weather_code[idx] : 0;
      const dCond = getWeatherCondition(dCode, 1);
      return {
        date: dateStr,
        tempMax: Math.round(daily.temperature_2m_max ? daily.temperature_2m_max[idx] : 0),
        tempMin: Math.round(daily.temperature_2m_min ? daily.temperature_2m_min[idx] : 0),
        pop: daily.precipitation_probability_max ? daily.precipitation_probability_max[idx] : 0,
        precip: daily.precipitation_sum ? daily.precipitation_sum[idx] : 0,
        uvMax: daily.uv_index_max ? daily.uv_index_max[idx] : 0,
        sunrise: daily.sunrise ? daily.sunrise[idx] : '',
        sunset: daily.sunset ? daily.sunset[idx] : '',
        windSpeedMax: Math.round(daily.wind_speed_10m_max ? daily.wind_speed_10m_max[idx] : 0),
        condition: dCond
      };
    });

    // Calculate US AQI advisory level
    const usAqiVal = aqi.us_aqi || 0;
    let aqiLabel = 'Good';
    let aqiColor = '#10b981'; // Green
    if (usAqiVal > 50 && usAqiVal <= 100) {
      aqiLabel = 'Moderate';
      aqiColor = '#f59e0b'; // Amber
    } else if (usAqiVal > 100 && usAqiVal <= 150) {
      aqiLabel = 'Unhealthy for Sensitive Groups';
      aqiColor = '#f97316'; // Orange
    } else if (usAqiVal > 150 && usAqiVal <= 200) {
      aqiLabel = 'Unhealthy';
      aqiColor = '#ef4444'; // Red
    } else if (usAqiVal > 200) {
      aqiLabel = 'Very Unhealthy / Hazardous';
      aqiColor = '#8b5cf6'; // Purple
    }

    const responseData = {
      location: {
        ...locationDetails,
        latitude: lat,
        longitude: lon,
        timezone: wData.timezone || 'UTC'
      },
      current: {
        temp: Math.round(current.temperature_2m || 0),
        feelsLike: Math.round(current.apparent_temperature || 0),
        humidity: current.relative_humidity_2m || 0,
        isDay: current.is_day !== undefined ? current.is_day : 1,
        precipitation: current.precipitation || 0,
        cloudCover: current.cloud_cover || 0,
        pressure: Math.round(current.pressure_msl || current.surface_pressure || 1013),
        windSpeed: Math.round(current.wind_speed_10m || 0),
        windDirection: current.wind_direction_10m || 0,
        windGusts: Math.round(current.wind_gusts_10m || 0),
        condition,
        uvIndex: daily.uv_index_max ? daily.uv_index_max[0] : 0,
        tempMaxToday: daily.temperature_2m_max ? Math.round(daily.temperature_2m_max[0]) : Math.round(current.temperature_2m || 0),
        tempMinToday: daily.temperature_2m_min ? Math.round(daily.temperature_2m_min[0]) : Math.round(current.temperature_2m || 0),
        sunriseToday: daily.sunrise ? daily.sunrise[0] : '',
        sunsetToday: daily.sunset ? daily.sunset[0] : ''
      },
      aqi: {
        value: usAqiVal,
        label: aqiLabel,
        color: aqiColor,
        pm2_5: aqi.pm2_5 ? aqi.pm2_5.toFixed(1) : 0,
        pm10: aqi.pm10 ? aqi.pm10.toFixed(1) : 0,
        co: aqi.carbon_monoxide ? aqi.carbon_monoxide.toFixed(1) : 0,
        no2: aqi.nitrogen_dioxide ? aqi.nitrogen_dioxide.toFixed(1) : 0,
        o3: aqi.ozone ? aqi.ozone.toFixed(1) : 0,
        so2: aqi.sulphur_dioxide ? aqi.sulphur_dioxide.toFixed(1) : 0
      },
      hourly: next24Hours,
      daily: next7Days
    };

    res.json(responseData);
  } catch (error) {
    console.error('Error fetching weather data:', error.message);
    res.status(500).json({ error: 'Failed to retrieve real-time weather details' });
  }
};

module.exports = {
  searchLocations,
  getWeatherData
};
