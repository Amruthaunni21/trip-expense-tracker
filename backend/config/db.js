const mongoose = require('mongoose');

async function connectDB() {
  const mongoUri =
    process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/trip-expense-tracker';

  await mongoose.connect(mongoUri);
  console.log('Connected to MongoDB');
}

module.exports = connectDB;
