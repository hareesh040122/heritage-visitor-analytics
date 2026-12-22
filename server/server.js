
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const visitorRoutes = require('./routes/visitorRoutes');
const galleryRoutes = require('./routes/galleryRoutes');
const visitRoutes = require('./routes/visitRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/api/visitors', visitorRoutes);
app.use('/api/galleries', galleryRoutes);
app.use('/api/visits', visitRoutes);
app.use('/api/auth', authRoutes);

// Test API
app.get('/', (req, res) => {
  res.send('Heritage Visitor Analytics API is running');
});

// Connect to MongoDB and start server
const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Server startup failed:', error.message);
  }
};

startServer();
