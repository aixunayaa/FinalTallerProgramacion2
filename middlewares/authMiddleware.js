const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config');
const HttpError = require('../utils/HttpError');

// Middleware reutilizable de autenticación JWT.
// Se aplica solo en las rutas que lo necesiten: router.put('/:id', authMiddleware, ...)
// Espera el header: Authorization: Bearer <token>
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return next(new HttpError(401, 'Token no proporcionado. Use el header Authorization: Bearer <token>'));
  }

  const [scheme, token] = authHeader.split(' ');
  if (scheme !== 'Bearer' || !token) {
    return next(new HttpError(401, 'Formato de token inválido. Use Authorization: Bearer <token>'));
  }

  try {
    req.user = jwt.verify(token, JWT_SECRET);
    return next();
  } catch (err) {
    const message = err.name === 'TokenExpiredError' ? 'Token expirado' : 'Token inválido';
    return next(new HttpError(403, message));
  }
};

module.exports = authMiddleware;
