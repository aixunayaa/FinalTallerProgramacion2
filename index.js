const mongoose = require('mongoose');
const app = require('./app');
const { PORT, DB_PROVIDER, MONGO_URI } = require('./config');

const start = async () => {
  if (DB_PROVIDER === 'mongo') {
    if (!MONGO_URI) {
      throw new Error('DB_PROVIDER=mongo requiere definir MONGO_URI en el archivo .env');
    }
    await mongoose.connect(MONGO_URI);
    console.log('Conectado a MongoDB');
  }

  app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT} (DB_PROVIDER=${DB_PROVIDER})`);
  });
};

start().catch((err) => {
  console.error('No se pudo iniciar el servidor:', err.message);
  process.exit(1);
});
