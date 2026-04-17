const express = require('express');
const userRouter = express.Router();

const router = userRouter.get('/', (req, res)  => {
    res.send('List of books');
}).post('/', function (req, res) {
    res.send('New book added')
});

module.exports =  router;