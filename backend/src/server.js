const http = require('http');
require('dotenv').config();

const app = require('./app');
const { connectDB } = require('./config/db');

const PORT = process.env.PORT || 4000;

const server = http.createServer(app);

const start = async () => {
  await connectDB();

  server.listen(PORT, () => {
    console.log(`[Server] API escuchando en el puerto ${PORT}`);
  });
};

start().catch((error) => {
  console.error('[Server] Error al iniciar la aplicación', error);
  process.exit(1);
});

