//Manzano - Pág. 46

//Questão 01

//a) Apresentar os resultados de uma tabuada de multiplicar (de 1 até 10)
//de um número qualquer.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Tabuada de Multiplicação ==========\n");

rl.question("Digite um número: ", function(a){
    let num = parseInt(a);

    let aux = 1;
    while(aux <= 10){
        let resultado = num * aux;
        console.log(num,"x",aux,"=", resultado);
        aux++;
    }
    rl.close();
});