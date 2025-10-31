require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

// Middleware
app.use(express.json());
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));

// DB Connection
require('./config/db')();

// Import routes
const tripRoutes = require('./routes/tripRoutes');
const authRoutes = require('./routes/authRoutes');
const communityRoutes = require('./routes/communityRoutes');

// Sample test route
app.get('/api/test', (req, res) => {
  res.json({ message: 'API Working ✅' });
});

// Use routes under /api prefix
app.use('/api/trip', tripRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/community', communityRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
