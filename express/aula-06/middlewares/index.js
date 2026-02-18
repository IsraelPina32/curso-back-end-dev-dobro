const express = require('express');
const app = express();
var cookieParser = require('cookie-parser');


app.use(express.json());

app.use(cookieParser());

app.post('/json',(req, res) => {
     console.log(req.body);
     res.send('JSON recebido')
});


app.listen(3000, () => {
    console.log("Servidor iniciado http://localhost:3000/");
});