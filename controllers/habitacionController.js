const habitacionService = require('../services/habitacionService');

// Express 4 no captura errores de funciones async: se reenvían a next() para el errorHandler.
const listar = async (req, res, next) => {
  try {
    res.status(200).json(await habitacionService.listar());
  } catch (err) {
    next(err);
  }
};

const obtener = async (req, res, next) => {
  try {
    res.status(200).json(await habitacionService.obtenerPorId(req.params.id));
  } catch (err) {
    next(err);
  }
};

const crear = async (req, res, next) => {
  try {
    res.status(201).json(await habitacionService.crear(req.body));
  } catch (err) {
    next(err);
  }
};

const actualizar = async (req, res, next) => {
  try {
    res.status(200).json(await habitacionService.actualizar(req.params.id, req.body));
  } catch (err) {
    next(err);
  }
};

const eliminar = async (req, res, next) => {
  try {
    await habitacionService.eliminar(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

module.exports = { listar, obtener, crear, actualizar, eliminar };
