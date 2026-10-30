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
    console.log(`App listening on port http://10.132.222.200:${port}`);
});


