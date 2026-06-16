const mongoose = require('mongoose');

mongoose.set('strictQuery', true);
mongoose.set('bufferCommands', false);

async function connectDB() {
  // MongoDB URI setting: change MONGO_URI in .env for local MongoDB or MongoDB Atlas.
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/boundless_moments';

  if (process.env.VERCEL && !process.env.MONGO_URI) {
    console.warn('MONGO_URI is not configured on Vercel. Database-backed admin APIs are disabled.');
    return false;
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    console.log('MongoDB connected');
    return true;
  } catch (error) {
    console.warn('MongoDB connection failed. Public frontend fallback data will still render.');
    console.warn(error.message);
    return false;
  }
}

module.exports = connectDB;
