// Express application setup
const express = require('express');
const paymentRoutes = require('./routes/paymentRoutes');

const app = express();

// Parse incoming JSON request bodies
app.use(express.json());

// Mount payment routes
app.use('/payments', paymentRoutes);

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// General error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err.message);
  res.status(500).json({ error: 'Internal server error' });
});

module.exports = app;
