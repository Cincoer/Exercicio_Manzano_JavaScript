//Manzano - Pág. 25

//Questão 07

//l)Elaborar um programa que efetue a leitura de três valores (A, B e C)
//e apresente como resultado final à soma dos quadrados dos três valores
//lidos.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Conversão de Fahrenheit para Celsius ==========\n");

rl.question("Digite o valor de A: ", function(num){
    rl.question("Digite o valor de B: ", function(num1){
        rl.question("Digite o valor de C: ", function(num2){
            let A = parseFloat(num);
            let B = parseFloat(num1);
            let C = parseFloat(num2);

            let soma = (A * A) + (B * B) + (C * C);
            console.log("\nA soma dos quadrados é", soma,"\n");
            rl.close();
        });
    });
});