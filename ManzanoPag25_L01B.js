//Manzano - Pág. 25

//Questão 07

//b)Ler uma temperatura em graus Fahrenheit e apresentá-la convertida em
//graus Celsius. A fórmula de conversão é C (F-32)* (5/9), sendo F a
//temperatura em Fahrenheit e C a temperatura em Celsius.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Conversão de Fahrenheit para Celsius ==========\n");

rl.question("Digite a temperatura em Fahrenheit: ", function(a){
    let f = parseFloat(a);
    let c = (f - 32) * (5/9);

    console.log("\nTemperatura em Celsius =", c.toFixed(2),"ºC\n");
    rl.close(); 
});