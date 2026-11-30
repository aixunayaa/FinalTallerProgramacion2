// Error de aplicación con código HTTP asociado.
// El middleware de errores lo transforma al formato estándar { statusCode, error }.
class HttpError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
}

module.exports = HttpError;
