const express = require('express');
const userRouter = express.Router();

userRouter.get('/', (req, res) => {
    res.send('Router save usuario.')
});

module.exports = userRouter;