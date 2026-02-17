/**
 * Database Configuration
 * Connects to MongoDB if MONGODB_URI is set, otherwise uses in-memory data
 */

const mongoose = require('mongoose');

const connectDB = async () => {
  const mongoURI = process.env.MONGODB_URI;

  if (!mongoURI) {
    console.log('⚠️  No MONGODB_URI set - running with in-memory mock data');
    console.log('   Set MONGODB_URI in .env to use MongoDB');
    return false;
  }

  try {
    const conn = await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    console.log('   Falling back to in-memory mock data');
    return false;
  }
};

module.exports = connectDB;
