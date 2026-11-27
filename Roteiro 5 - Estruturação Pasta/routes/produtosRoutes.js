const express = require('express');
const router = express.Router();


const produtosController = require('../controllers/produtosController');

// Exercícios 2, 3 e 5
router.get('/', produtosController.listarProdutos);

// Exercício 6
router.get('/total', produtosController.totalProdutos);

// Exercícios 2, 3 e 4
router.get('/:id', produtosController.buscarProduto);

module.exports = router;
