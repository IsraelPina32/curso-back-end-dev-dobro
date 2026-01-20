const http = require('http');

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'text/plain');
    
    if(req.url === '/'){
        res.statusCode = 200;
        res.end('Seja bem-vindo ao nosso servidor HTTP, usando Node.js1');
    } else if (req.url === '/about') {
        res.statusCode = 200;
        res.end('Esta e a pagina sobre nos.');
    }
});

server.listen(3000,() => {
    console.log('Servidor em execução em http:/localhost:3000/');
    
});