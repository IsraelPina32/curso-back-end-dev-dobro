const express = require('express');
const app = express();

const users = [
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' },
    { id: 3, name: 'Charlie' }
];

app.get('/users/:id', (req, res) => {
    const id = req.params.id;
    const user = users.find(u => u.id === parseInt(id));

    if(!user){
        return res.status(404).send('User not found');
    }

    return res.json(user);
});

app.get('/download', (req, res) => {
    res.download('friren.jpg');
});

app.listen(3000, () => {
    console.log('Servidor em execução em http://localhost:3000/');
}); 