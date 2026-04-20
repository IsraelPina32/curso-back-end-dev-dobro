const express = require('express');
const app = express();
const asyncHandler = require('express-async-handler');

app.get('/users/:id', asyncHandler( async (req, res) => {
    throw new Error('User not found');
}));

app.use((err, req, res, next) => {
    res.status(500).json({ message: 'An unexpected error occurred.' });
})

app.listen(3000, () => {
    console.log('Server is online! in the port http://localhost:3000 ');
});

