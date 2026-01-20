const {calculateAverage, sum} = require('./average');
const numbers = [2, 4, 6, 8, 8, 10];
const average = Math.round(calculateAverage(numbers));
console.log(`A média dos números ${numbers} é ${average}.`);
const resultNumbers = sum(19, 24);
console.log(`A soma de 19 e 24 é ${resultNumbers}.`);
