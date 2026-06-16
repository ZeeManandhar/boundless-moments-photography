require('dotenv').config();
const cors = require('cors');
const express = require('express');
const path = require('path');
const connectDB = require('./config/db');
const { errorHandler, notFound } = require('./middleware/errorHandler');
const { seedDatabase } = require('./seed/seedData');

const app = express();
const port = process.env.PORT || 5000;
const uploadDir = process.env.VERCEL
  ? path.join('/tmp', 'boundless-moments-uploads')
  : path.join(__dirname, 'uploads');
let databaseReady;

async function initializeDatabase() {
  if (!databaseReady) {
    databaseReady = (async () => {
      const connected = await connectDB();
      if (connected && process.env.AUTO_SEED !== 'false') {
        try {
          await seedDatabase();
          console.log('Demo seed data checked');
        } catch (error) {
          console.warn(`Seed check skipped: ${error.message}`);
        }
      }
      return connected;
    })();
  }

  const connected = await databaseReady;
  if (!connected) {
    databaseReady = null;
  }
  return connected;
}

app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true
  })
);
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(uploadDir));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'Boundless Moments API' });
});

app.use('/api', async (req, res, next) => {
  try {
    await initializeDatabase();
    next();
  } catch (error) {
    next(error);
  }
});

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/portfolio', require('./routes/portfolioRoutes'));
app.use('/api/gallery', require('./routes/galleryRoutes'));
app.use('/api/contacts', require('./routes/contactRoutes'));
app.use('/api/bookings', require('./routes/bookingRoutes'));
app.use('/api/team', require('./routes/teamRoutes'));
app.use('/api/testimonials', require('./routes/testimonialRoutes'));
app.use('/api/services', require('./routes/serviceRoutes'));
app.use('/api/dashboard', require('./routes/dashboardRoutes'));

app.use(notFound);
app.use(errorHandler);

if (require.main === module) {
  initializeDatabase().finally(() => {
    app.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`);
    });
  });
}

module.exports = app;
