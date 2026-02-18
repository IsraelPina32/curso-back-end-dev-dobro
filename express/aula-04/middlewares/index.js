const express = require('express');
const app = express();


app.use((req, res, next) => {
    const isLogged = false;

    if(isLogged) {
        next();
    } else {
        res.status(401).send("Usuário já está logado nesta página.")
    };
});
app.get('/', (req, res) => {
    console.log("Rota raiz");
    res.send("Rota raiz acessada com sucesso.");  
});


app.listen(3000, () => {
    console.log("Servidor iniciado http://localhost:3000/");
});