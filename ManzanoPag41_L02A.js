//Manzano - Pág. 41

//Questão 04

//a) Ler dois valores numéricos inteiros e apresentar o resultado da
//diferença do maior pelo menor valor.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Diferença do maior pelo menor valor ==========\n");

rl.question("Digite o primeiro valor: ", function(a){
    rl.question("Digite o segundo valor: ", function(b){
        let num1 = parseInt(a);
        let num2 = parseInt(b);

        let resultado = (num1 > num2)
        ? num1 - num2
        : num2 - num1

        console.log("\nA diferença do maior pelo menor é:", resultado,"\n");
        rl.close();
    });
});