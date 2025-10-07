//Manzano - Pág. 41

//Questão 04

//b) Efetuar a leitura de um valor inteiro positivo ou negativo e apresentar
//o número lido como sendo um valor positivo, ou seja, o programa deverá
//apresentar o módulo de um número fornecido. Lembre-se de verificar se o
//número fornecido é menor que zero; sendo, multiplique-o por -1.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Conversor de número negativo para positivo ==========\n");

rl.question("Digite um número (Negativo / Positivo): ", function(a){
    let num = parseInt(a);

    let verif = (num < 0)
    ? num * -1
    : num

    console.log("\nO valor positivo é", verif, "\n");
    rl.close();
});