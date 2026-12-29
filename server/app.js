
require('dotenv').config();

const express = require('express');
const cors = require('cors');

const visitorRoutes = require('./routes/visitorRoutes');
const galleryRoutes = require('./routes/galleryRoutes');
const visitRoutes = require('./routes/visitRoutes');
const authRoutes = require('./routes/authRoutes');
const googleAuthRoutes = require('./routes/googleAuthRoutes');
const aiRoutes = require('./routes/aiRoutes');

const protect = require('./middleware/authMiddleware');
const passport = require('./config/passport');

const app = express();

app.use(cors());
app.use(express.json());
app.use(passport.initialize());

app.use('/uploads', express.static('uploads'));

app.use('/api/visitors', visitorRoutes);
app.use('/api/galleries', galleryRoutes);
app.use('/api/visits', visitRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/auth', googleAuthRoutes);
app.use('/api/ai', aiRoutes);

app.get('/', (req, res) => {
  res.send('Heritage Visitor Analytics API is running');
});

app.get('/api/protected', protect, (req, res) => {
  res.status(200).json({
    message: 'You accessed a protected route successfully',
    userId: req.user.userId
  });
});

module.exports = app;
