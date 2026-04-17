const express = require('express');
const app = express();
const router = require('./routes');

app.use('/', router)

// app.get('/', (req, res) => {
//     res.send('Hello World!');
// });

app.listen(3000, () => {
    console.log('Serve is online : http://localhost:3000/');
});

// const mostrarOlaMundo = (req, res) => {
//     res.send('Hello World');
// };

// app.get('/', mostrarOlaMundo);


/// Criando um handler na propria rota e usar next() para passar para o proximo handler

// app.get('/', (req, res, next) => {
//     console.log('Primeiro handler');
//     next();
// }, (req, res) => {
//     res.send('Segundo Handler');
// });


// chamando uma função como arugmento de rota;

// function logRequest(req, res, next) {
//     console.log('Nova requisição recebida!');
//     next();
// };

// app.get('/', logRequest, (req, res) => {
//     res.send('olá, mundo!');
// });


// definindo um array de funções para executar uma sequencia de handlers

// const cb0 = function (req, res, next) {
//     console.log('CB0');
//     next();
// };

// const cb1 = function (req, res, next) {
//     console.log('CB1');
//     next();
// };

// const cb2 = function (req, res) {
//     res.send('CB2');
// };

// app.get('/', [cb0, cb1, cb2]);

// combinação de funcções e um array de funções

const cb0 = function (req, res, next) {
    console.log('CB0');
    next();
};

const cb1 = function (req, res, next) {
    console.log('CB1');
    next();
};

app.get('/', [cb0, cb1], (req, res, next) => {
    console.log('a resposta vai ser enviada para a próxima função ...');
    next();
}, (req, res) => {
    res.send('Resposta final');
});