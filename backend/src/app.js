const express = require('express');
const cors = require('cors');
require('dotenv').config();

const routes = require('./routes');

const app = express();

const allowedOrigins = (process.env.CORS_ORIGINS || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const corsOptions = {
  origin: (origin, callback) => {
    const isDev = process.env.NODE_ENV !== 'production';

    if (!origin) {
      return callback(null, true);
    }

    if (allowedOrigins.length === 0) {
      if (isDev) {
        return callback(null, true);
      }
      return callback(
        new Error('Origen no permitido por CORS. Configura CORS_ORIGINS.'),
        false
      );
    }

    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(
      new Error('Origen no permitido por CORS. Configura CORS_ORIGINS.'),
      false
    );
  },
  credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'pagepilot-backend',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api', routes);

app.use((req, res, next) => {
  const error = new Error('Recurso no encontrado');
  error.status = 404;
  next(error);
});

app.use((err, req, res, next) => {
  console.error('[Error] Middleware global', err);

  const status = err.status || 500;
  const isProd = process.env.NODE_ENV === 'production';

  const baseResponse = {
    message:
      err.message ||
      (status === 404
        ? 'Recurso no encontrado'
        : 'Error interno del servidor'),
  };

  if (!isProd) {
    baseResponse.stack = err.stack;
  }

  res.status(status).json(baseResponse);
});

module.exports = app;

