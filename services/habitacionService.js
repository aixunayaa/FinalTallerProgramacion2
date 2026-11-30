const repository = require('../repository');
const HttpError = require('../utils/HttpError');

// Fecha actual (hora local) en formato YYYY-MM-DD
const today = () => {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

// Acepta fechas ISO8601: YYYY-MM-DD o YYYY-MM-DDTHH:mm(:ss(.sss))(Z|±HH:mm)
const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})?)?$/;

const validarFechaAlta = (fechaAlta) => {
  if (typeof fechaAlta !== 'string' || !ISO_DATE_REGEX.test(fechaAlta)) {
    throw new HttpError(400, 'fechaAlta debe ser una fecha ISO8601 válida (YYYY-MM-DD)');
  }
  const [y, m, d] = fechaAlta.slice(0, 10).split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== m - 1 || date.getUTCDate() !== d) {
    throw new HttpError(400, 'fechaAlta no es una fecha existente');
  }
  return fechaAlta.slice(0, 10);
};

const validarNombre = (nombre) => {
  if (typeof nombre !== 'string' || nombre.trim() === '') {
    throw new HttpError(400, 'nombre es requerido y no puede estar vacío');
  }
  return nombre.trim();
};

const validarPlazas = (plazas) => {
  if (!Number.isInteger(plazas) || plazas < 0) {
    throw new HttpError(400, 'plazasDisponibles es requerido y debe ser un entero mayor o igual a cero');
  }
  return plazas;
};

const validarBody = (body) => {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw new HttpError(400, 'El body debe ser un objeto JSON');
  }
};

const listar = () => repository.findAll();

const obtenerPorId = async (id) => {
  const habitacion = await repository.findById(id);
  if (!habitacion) throw new HttpError(404, `No existe una habitación con id ${id}`);
  return habitacion;
};

const crear = async (body) => {
  validarBody(body);
  const habitacion = {
    nombre: validarNombre(body.nombre),
    plazasDisponibles: validarPlazas(body.plazasDisponibles),
    fechaAlta: body.fechaAlta === undefined ? today() : validarFechaAlta(body.fechaAlta),
  };
  return repository.create(habitacion);
};

const actualizar = async (id, body) => {
  validarBody(body);
  const actual = await obtenerPorId(id);

  const { nombre, plazasDisponibles, fechaAlta } = body;
  if (nombre === undefined && plazasDisponibles === undefined && fechaAlta === undefined) {
    throw new HttpError(400, 'Debe enviar al menos uno de los campos: nombre, plazasDisponibles, fechaAlta');
  }

  const cambios = {};
  if (nombre !== undefined) cambios.nombre = validarNombre(nombre);
  if (fechaAlta !== undefined) cambios.fechaAlta = validarFechaAlta(fechaAlta);

  if (plazasDisponibles !== undefined) {
    validarPlazas(plazasDisponibles);
    // Regla de negocio: solo puede quedar igual o incrementarse exactamente en 1
    const valorActual = actual.plazasDisponibles;
    if (plazasDisponibles !== valorActual && plazasDisponibles !== valorActual + 1) {
      throw new HttpError(
        400,
        `plazasDisponibles solo puede permanecer igual (${valorActual}) o incrementarse en 1 (${valorActual + 1})`
      );
    }
    cambios.plazasDisponibles = plazasDisponibles;
  }

  return repository.update(id, cambios);
};

const eliminar = async (id) => {
  const eliminado = await repository.remove(id);
  if (!eliminado) throw new HttpError(404, `No existe una habitación con id ${id}`);
};

module.exports = { listar, obtenerPorId, crear, actualizar, eliminar };
