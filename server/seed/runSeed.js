require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const { seedDatabase } = require('./seedData');

(async () => {
  const connected = await connectDB();
  if (!connected) {
    process.exit(1);
  }

  await seedDatabase({ wipe: true });
  console.log('Demo data seeded');
  await mongoose.connection.close();
})();
