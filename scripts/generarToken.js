// Genera un JWT de prueba firmado con JWT_SECRET (válido por 1 hora).
// Uso: npm run token
const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config');

const token = jwt.sign({ sub: 'usuario-prueba', rol: 'admin' }, JWT_SECRET, { expiresIn: '1h' });
console.log(token);
