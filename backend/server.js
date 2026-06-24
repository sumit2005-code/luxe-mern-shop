const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// ── MongoDB: cache connection across serverless invocations ──
// Vercel serverless functions are stateless but the Node process
// can be reused. Caching the connection avoids reconnecting on
// every request, which would be slow and exhaust Atlas connections.
let isConnected = false;
const connectDB = async () => {
  if (isConnected) return;
  await mongoose.connect(process.env.MONGO_URI);
  isConnected = true;
  console.log('✅ MongoDB connected');
};

// ── Middleware ──
const allowedOrigins = [
  'http://localhost:3000',
  process.env.FRONTEND_URL,         // set this in Vercel env vars
].filter(Boolean);

app.use(cors({
  origin: (origin, cb) => {
    // Allow requests with no origin (curl, Postman) and listed origins
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
    cb(new Error('Not allowed by CORS'));
  },
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Connect DB before every request ──
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    res.status(500).json({ message: 'Database connection failed' });
  }
});

// ── Routes ──
app.use('/api/auth',       require('./routes/authRoutes'));
app.use('/api/products',   require('./routes/productRoutes'));
app.use('/api/orders',     require('./routes/orderRoutes'));
app.use('/api/users',      require('./routes/userRoutes'));
app.use('/api/cart',       require('./routes/cartRoutes'));
app.use('/api/payment',    require('./routes/paymentRoutes'));
app.use('/api/chat',       require('./routes/chatRoutes'));
app.use('/api/live-sales', require('./routes/liveSalesRoutes'));

// ── Health check ──
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date() });
});

// ── 404 handler ──
app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.originalUrl} not found` });
});

// ── Error handler ──
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: err.message || 'Internal server error' });
});

// ── Local dev: start server normally ──
// On Vercel this block is skipped; the file is imported as a module.
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 5000;
  mongoose.connect(process.env.MONGO_URI)
    .then(() => {
      isConnected = true;
      app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
    })
    .catch(err => { console.error(err); process.exit(1); });
}

module.exports = app;
