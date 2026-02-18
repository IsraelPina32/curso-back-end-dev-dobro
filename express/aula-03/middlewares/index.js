const express = require('express');
const app = express();

app.use((req, res, next) => {
    console.log(`Requisição recebida em ${new Date()}`);
    next();
});

app.get('/users', (req, res) => {
    console.log("Rota de usuários");
    res.send("Rota de usuários acessada com sucesso!");  
});

app.get('/', (req, res) => {
    console.log("Rota raiz");
    res.send("Rota raiz acessada com sucesso!");  
});

app.listen(3000, () => {
    console.log("Servidor iniciado na porta http://localhost:3000/");
});