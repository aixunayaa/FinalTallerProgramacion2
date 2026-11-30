const { Router } = require('express');
const controller = require('../controllers/pokemonController');

const router = Router();

router.get('/csv', controller.descargarCsv);

module.exports = router;
