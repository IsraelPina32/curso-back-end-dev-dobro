const express = require('express');
const postRouter = express.Router();

postRouter.get('/', (req, res) => {
    res.send('Router the origin usuario.')
});


postRouter.get('/save', (req, res) => {
    res.send('Router the save usuario.')
});


module.exports = postRouter;