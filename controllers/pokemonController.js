const pokemonService = require('../services/pokemonService');

const descargarCsv = async (req, res, next) => {
  try {
    const csv = await pokemonService.generarCsv();
    res.status(200)
      .set('Content-Type', 'text/csv; charset=utf-8')
      .set('Content-Disposition', 'attachment; filename="pokemon_15.csv"')
      .send(csv);
  } catch (err) {
    next(err);
  }
};

module.exports = { descargarCsv };
