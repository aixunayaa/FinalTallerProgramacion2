// Ruta no encontrada
const notFoundHandler = (req, res) => {
  res.status(404).json({
    statusCode: 404,
    error: `Ruta no encontrada: ${req.method} ${req.originalUrl}`,
  });
};

// Manejador centralizado: todas las respuestas de error usan { statusCode, error }
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  // JSON mal formado en el body
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ statusCode: 400, error: 'El body no es un JSON válido' });
  }

  const statusCode = err.statusCode || 500;
  if (statusCode === 500) console.error(err);

  return res.status(statusCode).json({
    statusCode,
    error: statusCode === 500 ? 'Error interno del servidor' : err.message,
  });
};

module.exports = { notFoundHandler, errorHandler };
