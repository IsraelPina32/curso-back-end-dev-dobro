const { log } = require('console');
const express = require('express');
const app = express();
const path = require('path');

const publicDirectoryPath = path.join(__dirname, 'public');
console.log(__dirname);
console.log(publicDirectoryPath);


app.use(express.static(publicDirectoryPath));
app.use('/assets',express.static('./files'));

app.listen(3000, () => {
    console.log('Server is online! in the port http://localhost:3000 ');
});