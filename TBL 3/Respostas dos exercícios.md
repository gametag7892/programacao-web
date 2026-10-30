# Respostas dos exercícios

## Exercício 1

```JS
const express = require('express');
const cors = require('cors');
const app = express();
const port =  3000;

app.use(cors({
    origin: 'http://localhost:3000/',
    methods: ['GET', 'POST']
}))

app.get('/', (req, res) => {
    return res.json({
        "res": 200
    })
})

app.listen(port, () => {
    console.log(`App listening on port http://localhost:${port}`);
});
```

## Exercício 2

***Resposta:*** Porque o postman utiliza como endereço principal o ip local para realizar as requisições enquanto o navegador tem uma origem diferente e que não utiliza o mesmo endereço (que é o próprio ip da maquina) para realizar a requisição.

## Exercício 3

***Resposta:*** O código que tentar realizar requisição será recusada e apresentará o erro CORS.

## Exercício 4
***Resposta:*** 

![Minha imagem](Exercicio%204/Exercicio%204.png)

```HTML
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <title>Provocando Erro de CORS</title>
</head>
<body>
    <h1>Testando CORS</h1>
    <script>
        // Tentando acessar uma API a partir de um arquivo local
        fetch('http://localhost:3000/usuarios')
            .then(res => res.json())
            .then(data => console.log(data))
            .catch(err => console.error("Erro de CORS gerado:", err));
    </script>
</body>
</html>
});
```
```JS
//Exercício 4 - Servidor HTML

const express = require('express')

const app = express()

app.get('/', (req, res) => {
    return res.sendFile("C:\\Users\\Eduardo\\Documents\\repo\\programacao-web\\TBL 3\\teste.html")
})

app.listen(5500, () => {
    console.log("http://localhost:5500")
})
```

```JS
//Exercício 4 - Servidor Cors

const express = require('express');
const cors = require('cors');
const app = express();
const port =  3000;

app.use(cors({
    origin: 'http://localhost:5500',
    methods: ['GET']
}))

app.get('/usuarios', (req, res) => {
    return res.json({
        "res": 200
    })
})

app.listen(port, () => {
    console.log(`App listening on port http://localhost:${port}`);
});
```

## Exercício 5

```JS
//Exercício 5 - Servidor Cors

const express = require('express');
const cors = require('cors');
const app = express();
const port =  3000;

app.use(cors({
    origin: 'http://localhost:5500',
    methods: ['GET']
}))

app.get('/usuarios', (req, res) => {
    return res.json({
        "res": 200
    })
})

app.listen(port, () => {
    console.log(`App listening on port http://localhost:${port}`);
});
```

***Resposta:*** Para que o navegador ou usuário não tente realizar um método diferente dentro dos endpoints e acabe comprometendo o sistema (um ataque hacker, por exemplo) e também para limitar o acesso as informações (caso haja necessidade).





