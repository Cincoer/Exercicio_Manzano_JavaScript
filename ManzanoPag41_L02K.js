//Manzano - Pág. 41

//Questão 04

//k) Elaborar um programa que efetue a leitura de um determinado
//valor inteiro, e efetue a sua apresentação, caso o valor não seja
//maior que três.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Leitura de um número onde não seja maior que 3 ==========\n");

rl.question("Digite um número inteiro: ", function(a){
    let num = parseInt(a);

    (num < 3)
      ? console.log("\nNúmero valido, o valor é menor que 3.\n")
      : console.log("\nNúmero invalido, o valor e maior que 3.\n");

    rl.close();
});