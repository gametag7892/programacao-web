// Exercício 2
const produtos = [
  { id: 1, nome: 'Teclado' },
  { id: 2, nome: 'Mouse' },
  { id: 3, nome: 'Monitor' }
];

// Exercícios 2, 3 e 5
function listarProdutos(req, res) {
  res.json({
    mensagem: 'Sucesso',
    dados: produtos
  });
}

// Exercício 6
function totalProdutos(req, res) {
  res.json({
    total: produtos.length
  });
}

// Exercícios 2, 3 e 4
function buscarProduto(req, res) {
  const id = Number(req.params.id);

  // Validação do ID (Exercício 4)
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      erro: 'ID deve ser um número inteiro positivo'
    });
  }

  const produto = produtos.find(p => p.id === id);

  // Exercício 4
  if (!produto) {
    return res.status(404).json({
      erro: 'Produto não encontrado'
    });
  }

  res.json(produto);
}

module.exports = {
  listarProdutos,
  totalProdutos,
  buscarProduto
};
