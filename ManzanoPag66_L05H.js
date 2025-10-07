//FACCAT - Pág.66

//Questão 01

//h) Elaborar um programa que apresente como resultado o valor de uma
//potência de uma base qualquer elevada a um expoente qualquer, ou seja,
//de BE, em que B é o valor da base e E o valor do expoente. Observe que
//neste exercício não pode ser utilizado o operador de exponenciação do
//portuguol (^).

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("\n========== Apresenta a conte de uma potência com base e expoente qualquer ==========\n");

rl.question("Digite a base: ", function(a){
    rl.question("Digite o expoente: ", function(b){
        let base = parseInt(a);
        let expoente = parseInt(b);

        let resultado = 1

        for(let contador = 1; contador <= expoente; contador++){
            resultado = resultado * base;
        }
        console.log("");
        console.log(base,"^",expoente,"=", resultado,"\n");
        rl.close();
    });
});