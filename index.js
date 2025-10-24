require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const mongoose = require('mongoose');

const authRoutes = require('./routes/auth');
const historyRoutes = require('./routes/history');
const progressRoutes = require('./routes/progress');

const app = express();
app.use(cors({ origin: process.env.CORS_ORIGIN || '*', credentials: true }));
app.use(express.json());
app.use(morgan('dev'));

app.get('/health', (_req, res) => res.json({ ok: true, service: 'auth-history', ts: Date.now() }));

app.use('/auth', authRoutes);
app.use('/history', historyRoutes);
app.use('/progress', progressRoutes);

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, { dbName: process.env.MONGODB_DB || 'cropapp' });
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`Auth/History API on :${PORT}`));
  } catch (e) {
    console.error('Mongo connect error', e);
    process.exit(1);
  }
}

start();


