require('dotenv').config();      // 🔹 Load .env pertama
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const morgan = require('morgan');
const coursesRoutes = require('./routes/courses.routes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// ---------------- Security -------------------
app.use(helmet());

// CORS → izinkan frontend tertentu
app.use(cors({
  origin: process.env.FRONTEND_ORIGIN || '*'
}));

// Rate Limiter → 100 request / 15 menit
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: process.env.RATE_LIMIT || 5,
  message: { status: "fail", message: "Terlalu banyak request." }
});
app.use(limiter);

// ---------------- Logging -------------------
app.use(morgan('combined'));   // log lengkap

// ---------------- JSON Parser ----------------
app.use(express.json());

// ---------------- Routes ---------------------
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Welcome to Courses API (P7)' });
});

// CRUD utama (lanjutan UTS)
app.use('/api/courses', coursesRoutes);

// Discoverability endpoint
app.get('/api/info', (req, res) => {
  res.json({
    service: "P7 Hardening API - Courses",
    author: "230104040121 - Ghefira Nur Fatima",
    environment: process.env.NODE_ENV,
    features: [
      "Helmet",
      "CORS",
      "Rate Limit",
      "Morgan Logging",
      "Global Error Handler",
      "/api/health",
      "/api/metrics"
    ]
  });
});

// ---------------- Monitoring -----------------
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: "ok",
    uptime: process.uptime(),
    environment: process.env.NODE_ENV,
    timestamp: new Date().toISOString()
  });
});

app.get('/api/metrics', (req, res) => {
  res.json({
    memory: process.memoryUsage(),
    cpu: process.cpuUsage(),
    platform: process.platform
  });
});

// ---------------- Error Handler ----------------
app.use(errorHandler);

// ---------------- Start Server -----------------
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
