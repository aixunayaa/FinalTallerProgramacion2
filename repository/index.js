const { DB_PROVIDER } = require('../config');

// Selecciona la implementación de persistencia según DB_PROVIDER (json | mongo).
// El resto de la aplicación no conoce qué proveedor se está usando.
module.exports =
  DB_PROVIDER === 'mongo'
    ? require('./habitacionRepositoryMongo')
    : require('./habitacionRepositoryJson');
