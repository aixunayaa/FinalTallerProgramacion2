const mongoose = require('mongoose');
const Habitacion = require('../models/habitacion');

// Repositorio MongoDB (DB_PROVIDER=mongo). Devuelve objetos planos { id, nombre, plazasDisponibles, fechaAlta }.
const toPlain = (doc) => (doc ? doc.toJSON() : null);

const findAll = async () => {
  const docs = await Habitacion.find();
  return docs.map(toPlain);
};

const findById = async (id) => {
  if (!mongoose.isValidObjectId(id)) return null;
  return toPlain(await Habitacion.findById(id));
};

const create = async (data) => toPlain(await Habitacion.create(data));

const update = async (id, data) => {
  if (!mongoose.isValidObjectId(id)) return null;
  return toPlain(await Habitacion.findByIdAndUpdate(id, data, { new: true, runValidators: true }));
};

const remove = async (id) => {
  if (!mongoose.isValidObjectId(id)) return false;
  const deleted = await Habitacion.findByIdAndDelete(id);
  return Boolean(deleted);
};

module.exports = { findAll, findById, create, update, remove };
