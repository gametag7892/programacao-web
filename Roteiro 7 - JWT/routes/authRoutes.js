const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');
const { autenticarToken, autorizarRole } = require('../middlewares/authMiddleware');


router.post('/cadastro', authController.cadastrar);
router.post('/login', authController.login);

router.get('/me', autenticarToken, authController.me);

router.get('/admin', autenticarToken, autorizarRole('admin'), authController.areaAdmin);

module.exports = router;
