const express = require('express')

const app = express()

app.get('/', (req, res) => {
    return res.sendFile("C:\\Users\\Eduardo\\Documents\\repo\\programacao-web\\TBL 3\\teste.html")
})

app.listen(5500, () => {
    console.log("http://localhost:5500")
})