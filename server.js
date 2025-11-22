const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const path = require('path');
const dotenv = require('dotenv');
const authRoutes = require('./routes/auth');

dotenv.config();

const app = express();
app.use(bodyParser.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected successfully');
    // 🧹 remove old email index automatically (only runs once)
    mongoose.connection.collection('users').dropIndex('email_1')
      .then(() => console.log('🧹 Old email index removed!'))
      .catch(() => console.log('ℹ️ No email index found or already removed.'));
  })
  .catch(err => console.error('❌ MongoDB connection error:', err));

// API routes
app.use('/api', authRoutes);

// Serve frontend
const frontendPath = path.join(__dirname, 'public');
app.use(express.static(frontendPath));

app.get('/', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

// Start server
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));