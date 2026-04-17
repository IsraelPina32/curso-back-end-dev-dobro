const express = require('express');
const app = express();
const userRouter = require('./userRouter');
const postRouter = require('./postRoutes');

app.use('/users', userRouter);
app.use('/posts', postRouter);

app.listen(3000, () => {
    console.log('Serve is online : http://localhost:3000/');
});