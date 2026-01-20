const fs = require('fs');
fs.readFile('meu-arquivo.txt', 'utf-8', (error, data) => {
    if (error) throw error;
    console.log(data);
})


const users = [
    { name: 'Israel', age: 27},
    { name: 'Maryane', age: 19},
];

fs.writeFile('users.json', JSON.stringify(users),{ encoding: 'utf-8', flag: 'a'}, (error) => {
    if (error) throw error;
    console.log('Deu tudo certo');
    
})