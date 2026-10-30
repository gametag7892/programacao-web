const express = require('express');
const cors = require('cors');
const app = express();
const port =  3000;

app.use(cors())

app.get('/', (req, res) => {
    return res.json({
        "res": 200
    })
})

app.listen(port, () => {
    console.log(`App listening on port http://localhost:${port}`);
});


