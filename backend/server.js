const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { connectDB, getDBStatus } = require('./config/db');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
connectDB();

// API Routes
app.use('/api/weather', require('./routes/weatherRoutes'));
app.use('/api/favorites', require('./routes/favoriteRoutes'));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    timestamp: new Date(),
    dbConnected: getDBStatus()
  });
});

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'Atmosphere Pulse Weather API Backend is Running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('[Unhandled Error]:', err.stack);
  res.status(500).json({ error: 'Server Error occurred' });
});

app.listen(PORT, () => {
  console.log(`[Server Running]: Atmosphere Pulse Backend listening on port ${PORT}`);
});
