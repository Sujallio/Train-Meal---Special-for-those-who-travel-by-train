/**
 * TrainMeal Backend Server
 * Entry point for the Express.js application
 */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

// Initialize Express app
const app = express();

// ============================================================
// Middleware Configuration
// ============================================================

// Security Middleware
app.use(helmet()); // Set security HTTP headers

// CORS Configuration
const corsOptions = {
  origin: process.env.NODE_ENV === 'production' 
    ? [process.env.CLIENT_URL, process.env.MOBILE_APP_URL]
    : ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:3002', 'http://localhost:3003'],
  credentials: true,
  optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

// Body Parser Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Logging Middleware
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// ============================================================
// Database Connection
// ============================================================
const connectDB = require('./src/config/database');
connectDB();

// ============================================================
// API Routes (To be implemented)
// ============================================================

// Favicon Handler
app.get('/favicon.ico', (req, res) => {
  res.status(204).send(); // No Content
});

// Health Check Endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'TrainMeal API is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// Root Endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'TrainMeal API',
    endpoints: {
      health: '/health',
      auth: '/api/v1/auth',
      restaurants: '/api/v1/restaurants',
      menu: '/api/v1/menu',
      orders: '/api/v1/orders',
      stations: '/api/v1/stations',
      admin: '/api/v1/admin',
      users: '/api/v1/users',
      earnings: '/api/v1/earnings'
    }
  });
});

// API v1 Routes
app.use('/api/v1/auth', require('./src/routes/auth'));
app.use('/api/v1/restaurants', require('./src/routes/restaurants'));
app.use('/api/v1/menu', require('./src/routes/menu'));
app.use('/api/v1/orders', require('./src/routes/orders'));
app.use('/api/v1/stations', require('./src/routes/stations'));
app.use('/api/v1/admin', require('./src/routes/admin'));
app.use('/api/v1/users', require('./src/routes/users'));
app.use('/api/v1/earnings', require('./src/routes/earnings'));

// ============================================================
// Error Handling Middleware (To be implemented)
// ============================================================

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'Route not found',
    path: req.originalUrl
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err);
  
  res.status(err.status || 500).json({
    status: 'error',
    message: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// ============================================================
// Server Startup
// ============================================================

const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || 'development';

const server = app.listen(PORT, () => {
  console.log(`
  ╔════════════════════════════════════════╗
  ║     TrainMeal Backend Server Started   ║
  ╠════════════════════════════════════════╣
  ║ Port:   ${PORT.toString().padEnd(30)} ║
  ║ Environment: ${NODE_ENV.padEnd(23)} ║
  ║ URL:    http://localhost:${PORT.toString().padEnd(24)} ║
  ╚════════════════════════════════════════╝
  `);
});

// Handle Graceful Shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });
});

module.exports = app;
