const fs = require('fs/promises');
const path = require('path');
const { POKEAPI_URL } = require('../config');
const HttpError = require('../utils/HttpError');

const CSV_PATH = path.join(__dirname, '..', 'database', 'pokemon_15.csv');
const COLUMNAS = ['id', 'name', 'height', 'weight', 'base_experience'];
const DESDE = 1;
const HASTA = 15;

const obtenerPokemon = async (id) => {
  let response;
  try {
    response = await fetch(`${POKEAPI_URL}/${id}`);
  } catch {
    throw new HttpError(502, 'No se pudo conectar con la PokeAPI');
  }
  if (!response.ok) {
    throw new HttpError(502, `La PokeAPI respondió ${response.status} para el Pokémon ${id}`);
  }
  const data = await response.json();
  return {
    id: data.id,
    name: data.name,
    height: data.height,
    weight: data.weight,
    base_experience: data.base_experience,
  };
};

// Consulta secuencialmente los Pokémon del 1 al 15 (uno después del otro, con await).
const obtenerPokemons = async () => {
  const pokemons = [];
  for (let id = DESDE; id <= HASTA; id++) {
    pokemons.push(await obtenerPokemon(id));
  }
  return pokemons;
};

const escaparCsv = (valor) => {
  const texto = valor === null || valor === undefined ? '' : String(valor);
  return /[",\r\n]/.test(texto) ? `"${texto.replace(/"/g, '""')}"` : texto;
};

const aCsv = (registros) => {
  const filas = registros.map((r) => COLUMNAS.map((c) => escaparCsv(r[c])).join(','));
  return [COLUMNAS.join(','), ...filas].join('\n') + '\n';
};

// Genera el CSV, lo guarda en database/pokemon_15.csv y lo devuelve como texto.
const generarCsv = async () => {
  const pokemons = await obtenerPokemons();
  const csv = aCsv(pokemons);
  await fs.mkdir(path.dirname(CSV_PATH), { recursive: true });
  await fs.writeFile(CSV_PATH, csv, 'utf-8');
  return csv;
};

module.exports = { generarCsv };
