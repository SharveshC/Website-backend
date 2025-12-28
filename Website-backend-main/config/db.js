// config/db.js
import mongoose from 'mongoose';
import { ENV } from './env.js';

export async function connectDB() {
  // Check if using local MongoDB or Atlas
  const isLocalMongo = ENV.MONGO_URI.includes('localhost') || ENV.MONGO_URI.includes('127.0.0.1');

  try {
    // MongoDB connection options
    const options = {
      retryWrites: true,
      w: 'majority',
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
    };

    // For Atlas connections, try with explicit TLS settings
    if (!isLocalMongo) {
      // Try to disable strict SSL verification (development only)
      options.tls = true;
      options.tlsAllowInvalidCertificates = true;
      options.tlsAllowInvalidHostnames = true;
    }

    console.log('🔄 Connecting to MongoDB...');
    const conn = await mongoose.connect(ENV.MONGO_URI, options);
    console.log(`✅ MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err.message);
    console.error('\n📋 Troubleshooting steps:');
    console.error('1. Verify your MONGO_URI in .env file');
    console.error('2. Ensure your IP is whitelisted in MongoDB Atlas (Network Access)');
    console.error('3. Check if your connection string uses mongodb+srv:// format');
    console.error('4. Verify your MongoDB Atlas username/password are correct');
    console.error('5. Try using 0.0.0.0/0 in Network Access for testing\n');

    if (err.message.includes('SSL') || err.message.includes('TLS')) {
      console.error('⚠️  SSL/TLS Error detected. This usually means:');
      console.error('   - Your IP address is not whitelisted in MongoDB Atlas');
      console.error('   - Or there\'s a network/firewall issue\n');
    }

    process.exit(1);
  }
}
