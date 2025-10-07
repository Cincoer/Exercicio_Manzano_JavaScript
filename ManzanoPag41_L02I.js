//Manzano - Pág. 41

//Questão 04

//i) Elaborar um programa que efetue a leitura de um número inteiro e
//apresentar uma mensagem informando se o número é par ou ímpar.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Programa informa se o número é par ou ímpar ==========\n");

rl.question("Digite um número inteiro: ", function(a){
    let num = parseInt(a);

    (num % 2 === 0)
        ? console.log("\nO número", num, "é par.\n")
        : console.log("\nO número", num, "é impar.\n");

    rl.close();
});