const express = require('express');
const app = express();
var cookieParser = require('cookie-parser');

app.use(cookieParser());

app.post('/cookies',(req, res) => {
    res.cookie('nome', 'Israel Pina').send('Cookie criado com sucesso!');
});

app.get('/cookies', (req, res) => {
    console.log(req.cookies);
    res.send('Cookies lidos com sucesso!');
    
})


app.listen(3000, () => {
    console.log("Servidor iniciado http://localhost:3000/");
});