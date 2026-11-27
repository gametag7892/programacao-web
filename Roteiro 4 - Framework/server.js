const express = require('express');

const app = express();

// Exercicio 1 - Rotas basicas 

app.get('/', (req, res) => {
    res.send("Seja bem vindo ao meu site")
});

app.get('/sobre', (req, res) => {
    res.send("Esse sistema foi criado utilizando o framework Express.js")
});

app.get('/contato', (req, res) => {
    res.send("Telefone: (34)998151172 | Email: eduardosoaresmota3@gmail.com")
})


// Exercício 2 – API simples

const produto = {
    "nome": "Mouse Gamer",
    "preco": 190.00
}

app.get('/api/produto', (req, res) => {
    res.json(produto) 
})

// Exercício 3 – Parâmetro de rota

app.get('/produto/:id', (req, res) => {
    const id = req.params.id;

    res.json({
        "id": id,
        "mensagem": `O id que você colocou foi esse: ${id}`
    })
})

// Exercício 4 – Query string

app.get('/busca', (req, res) => {
    const valor = req.query.nome;
    res.json({
        "valor": valor 
    })
})


// Exercício 5 – Lista de dados

const alunos = ["Eduardo", "Igor", "Brenno", "Herison"]

app.get('/api/alunos', (req, res) => {
    for(i in alunos){
        res.json({...alunos})
    }
})

// Inicio do app

app.listen(3000, () => {
    console.log('Servidor funcionando')
})