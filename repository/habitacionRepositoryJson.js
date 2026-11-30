const fs = require('fs/promises');
const path = require('path');
const { randomUUID } = require('crypto');

// Repositorio sobre archivo local (DB_PROVIDER=json).
const DB_PATH = path.join(__dirname, '..', 'database', 'database.json');

const readDb = async () => {
  try {
    const content = await fs.readFile(DB_PATH, 'utf-8');
    const data = JSON.parse(content || '{}');
    return { habitaciones: Array.isArray(data.habitaciones) ? data.habitaciones : [] };
  } catch (err) {
    if (err.code === 'ENOENT') return { habitaciones: [] };
    throw err;
  }
};

// Las escrituras se encolan para evitar que dos requests simultáneas pisen el archivo.
let writeQueue = Promise.resolve();
const withLock = (fn) => {
  const result = writeQueue.then(fn);
  writeQueue = result.catch(() => {});
  return result;
};

const writeDb = async (data) => {
  await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
  await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
};

const findAll = async () => (await readDb()).habitaciones;

const findById = async (id) => (await readDb()).habitaciones.find((h) => h.id === id) || null;

const create = (data) =>
  withLock(async () => {
    const db = await readDb();
    const habitacion = { id: randomUUID(), ...data };
    db.habitaciones.push(habitacion);
    await writeDb(db);
    return habitacion;
  });

const update = (id, data) =>
  withLock(async () => {
    const db = await readDb();
    const index = db.habitaciones.findIndex((h) => h.id === id);
    if (index === -1) return null;
    db.habitaciones[index] = { ...db.habitaciones[index], ...data, id };
    await writeDb(db);
    return db.habitaciones[index];
  });

const remove = (id) =>
  withLock(async () => {
    const db = await readDb();
    const filtered = db.habitaciones.filter((h) => h.id !== id);
    if (filtered.length === db.habitaciones.length) return false;
    await writeDb({ habitaciones: filtered });
    return true;
  });

module.exports = { findAll, findById, create, update, remove };
