const mongoose = require('mongoose');

let lastConnectionError = null;

function isPlaceholderUri(uri) {
  if (!uri || typeof uri !== 'string') return true;
  const trimmed = uri.trim();
  return (
    trimmed.length === 0 ||
    trimmed.includes('<username>') ||
    trimmed.includes('<password>') ||
    trimmed.includes('<cluster-url>')
  );
}

async function connectDB() {
  const uri = process.env.MONGODB_URI;

  if (isPlaceholderUri(uri)) {
    lastConnectionError =
      'MONGODB_URI is not configured yet. Using persistent local disk store until MongoDB Atlas is configured.';
    console.warn('[DB] ' + lastConnectionError);
    return false;
  }

  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 6000,
    });
    lastConnectionError = null;
    console.log('[DB] Connected to MongoDB Atlas successfully');
    return true;
  } catch (err) {
    lastConnectionError = err.message || 'Failed to connect to MongoDB Atlas';
    console.error('[DB] Connection error:', lastConnectionError);
    return false;
  }
}

function isMongoReady() {
  return mongoose.connection.readyState === 1 && Boolean(mongoose.connection.db);
}

function getDbStatus() {
  const readyState = mongoose.connection.readyState;
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };
  return {
    connected: readyState === 1,
    mode: readyState === 1 ? 'mongodb-atlas' : 'local-disk',
    state: states[readyState] || 'unknown',
    configured: !isPlaceholderUri(process.env.MONGODB_URI),
    error: readyState === 1 ? null : lastConnectionError,
  };
}

module.exports = { connectDB, isMongoReady, getDbStatus, isPlaceholderUri };
