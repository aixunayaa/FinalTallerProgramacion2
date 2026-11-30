const { Router } = require('express');
const controller = require('../controllers/habitacionController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = Router();

// Públicas
router.post('/', controller.crear);
router.get('/', controller.listar);
router.get('/:id', controller.obtener);

// Protegidas con JWT
router.put('/:id', authMiddleware, controller.actualizar);
router.delete('/:id', authMiddleware, controller.eliminar);

module.exports = router;
