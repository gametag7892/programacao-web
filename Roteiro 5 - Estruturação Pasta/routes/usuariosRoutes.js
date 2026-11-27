const express = require('express');
const router = express.Router();

// Importa as funções do controller
const usuariosController = require('../controllers/usuariosController');


router.get('/', usuariosController.listarUsuarios);


router.get('/:id', usuariosController.buscarUsuario);

module.exports = router;
