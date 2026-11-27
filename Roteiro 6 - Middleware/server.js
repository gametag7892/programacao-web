const express = require('express');
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(cors());

// Exercício 3 
app.use((req, res, next) => {
  const dataHora = new Date().toISOString();
  console.log(`[${dataHora}] ${req.method} ${req.originalUrl}`);
  next();
});

let usuarios = [];
let produtos = [];

// Exercício 5
function validarId(idParam) {
  const id = Number(idParam);
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }
  return id;
}

app.post('/usuarios', (req, res) => {
  const { nome, idade } = req.body;

  if (!nome || typeof nome !== 'string' || nome.trim() === '' || typeof idade !== 'number' || idade < 0) {
    return res.status(400).json({
      sucesso: false,
      erro: 'Dados inválidos: informe um nome válido e idade numérica não negativa'
    });
  }

  const usuario = {
    id: usuarios.length + 1,
    nome: nome.trim(),
    idade
  };

  usuarios.push(usuario);
  return res.status(201).json({
    sucesso: true,
    dados: usuario
  });
});

app.get('/usuarios', (req, res) => {
  return res.json({
    sucesso: true,
    dados: usuarios
  });
});


app.get('/usuarios/:id', (req, res) => {
  const id = validarId(req.params.id);
  if (!id) {
    return res.status(400).json({
      sucesso: false,
      erro: 'ID inválido: deve ser um número inteiro positivo'
    });
  }

  const usuario = usuarios.find(u => u.id === id);
  if (!usuario) {
    return res.status(404).json({
      sucesso: false,
      erro: 'Usuário não encontrado'
    });
  }

  return res.json({
    sucesso: true,
    dados: usuario
  });
});


app.put('/usuarios/:id', (req, res) => {
  const id = validarId(req.params.id);
  if (!id) {
    return res.status(400).json({
      sucesso: false,
      erro: 'ID inválido: deve ser um número inteiro positivo'
    });
  }

  const usuario = usuarios.find(u => u.id === id);
  if (!usuario) {
    return res.status(404).json({
      sucesso: false,
      erro: 'Usuário não encontrado'
    });
  }

  const { nome, idade } = req.body;
  if (!nome || typeof nome !== 'string' || nome.trim() === '' || typeof idade !== 'number' || idade < 0) {
    return res.status(400).json({
      sucesso: false,
      erro: 'Dados inválidos: informe um nome válido e idade numérica não negativa'
    });
  }

  usuario.nome = nome.trim();
  usuario.idade = idade;

  return res.json({
    sucesso: true,
    dados: usuario
  });
});

app.delete('/usuarios/:id', (req, res) => {
  const id = validarId(req.params.id);
  if (!id) {
    return res.status(400).json({
      sucesso: false,
      erro: 'ID inválido: deve ser um número inteiro positivo'
    });
  }

  const index = usuarios.findIndex(u => u.id === id);
  if (index === -1) {
    return res.status(404).json({
      sucesso: false,
      erro: 'Usuário não encontrado'
    });
  }

  const [removido] = usuarios.splice(index, 1);
  return res.json({
    sucesso: true,
    dados: removido
  });
});

// Exercícios 1, 2 e 4
app.post('/produtos', (req, res) => {
  const { nome, preco } = req.body;

  if (!nome || typeof nome !== 'string' || nome.trim() === '') {
    return res.status(400).json({
      sucesso: false,
      erro: 'Nome do produto é obrigatório e não pode ser vazio'
    });
  }

  if (preco === undefined || typeof preco !== 'number' || Number.isNaN(preco) || preco <= 0) {
    return res.status(400).json({
      sucesso: false,
      erro: 'Preço inválido: deve ser um número maior que zero'
    });
  }

  const produto = {
    id: produtos.length + 1,
    nome: nome.trim(),
    preco
  };

  produtos.push(produto);
  return res.status(201).json({
    sucesso: true,
    dados: produto
  });
});

// Exercícios 1 e 4
app.get('/produtos', (req, res) => {
  return res.json({
    sucesso: true,
    dados: produtos
  });
});

// Exercícios 1, 4 e 5
app.get('/produtos/:id', (req, res) => {
  const id = validarId(req.params.id);
  if (!id) {
    return res.status(400).json({
      sucesso: false,
      erro: 'ID inválido: deve ser um número inteiro positivo'
    });
  }

  const produto = produtos.find(p => p.id === id);
  if (!produto) {
    return res.status(404).json({
      sucesso: false,
      erro: 'Produto não encontrado'
    });
  }

  return res.json({
    sucesso: true,
    dados: produto
  });
});

// Exercícios 1, 2, 4 e 5
app.put('/produtos/:id', (req, res) => {
  const id = validarId(req.params.id);
  if (!id) {
    return res.status(400).json({
      sucesso: false,
      erro: 'ID inválido: deve ser um número inteiro positivo'
    });
  }

  const produto = produtos.find(p => p.id === id);
  if (!produto) {
    return res.status(404).json({
      sucesso: false,
      erro: 'Produto não encontrado'
    });
  }

  const { nome, preco } = req.body;
  if (!nome || typeof nome !== 'string' || nome.trim() === '') {
    return res.status(400).json({
      sucesso: false,
      erro: 'Nome do produto é obrigatório e não pode ser vazio'
    });
  }

  if (preco === undefined || typeof preco !== 'number' || Number.isNaN(preco) || preco <= 0) {
    return res.status(400).json({
      sucesso: false,
      erro: 'Preço inválido: deve ser um número maior que zero'
    });
  }

  produto.nome = nome.trim();
  produto.preco = preco;

  return res.json({
    sucesso: true,
    dados: produto
  });
});

// Exercícios 1, 4 e 5
app.delete('/produtos/:id', (req, res) => {
  const id = validarId(req.params.id);
  if (!id) {
    return res.status(400).json({
      sucesso: false,
      erro: 'ID inválido: deve ser um número inteiro positivo'
    });
  }

  const index = produtos.findIndex(p => p.id === id);
  if (index === -1) {
    return res.status(404).json({
      sucesso: false,
      erro: 'Produto não encontrado'
    });
  }

  const [removido] = produtos.splice(index, 1);
  return res.json({
    sucesso: true,
    dados: removido
  });
});

app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});
