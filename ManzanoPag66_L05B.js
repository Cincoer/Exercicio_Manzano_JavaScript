//FACCAT - Pág. 66

//Questão 01

//b) Apresentar os resultados de uma tabuada de multiplicar (de 1 até 10)
//de um número qualquer.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("\n========== Tabuada de multiplicar (de 1 até 10) ==========\n");

rl.question("Digite o número para a Tabuada: ", function(a){
    let num = parseInt(a);
    console.log("");
    for(let contador = 1; contador <= 10; contador++){
        console.log(num,"x",contador,"=", num * contador);
    }
    console.log("");
    rl.close();
});