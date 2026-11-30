require('dotenv').config();

const config = {
  PORT: Number(process.env.PORT) || 3000,
  JWT_SECRET: process.env.JWT_SECRET || 'supersecret',
  DB_PROVIDER: (process.env.DB_PROVIDER || 'json').toLowerCase(),
  MONGO_URI: process.env.MONGO_URI || '',
  POKEAPI_URL: 'https://pokeapi.co/api/v2/pokemon',
};

if (!['json', 'mongo'].includes(config.DB_PROVIDER)) {
  throw new Error(`DB_PROVIDER inválido: "${config.DB_PROVIDER}". Valores permitidos: json | mongo`);
}

module.exports = config;
