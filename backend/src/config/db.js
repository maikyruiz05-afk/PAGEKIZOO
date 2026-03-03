require('dotenv').config();
const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.warn(
    '[DB] No se ha definido la variable de entorno MONGODB_URI. La conexión a MongoDB no se intentará.'
  );
}

const connectDB = async () => {
  if (!MONGODB_URI) return;

  try {
    await mongoose.connect(MONGODB_URI, {
      dbName: process.env.MONGODB_DB_NAME || undefined,
    });
    console.log('[DB] Conectado a MongoDB');
  } catch (error) {
    console.error('[DB] Error conectando a MongoDB', error);
    process.exit(1);
  }
};

module.exports = {
  connectDB,
};

