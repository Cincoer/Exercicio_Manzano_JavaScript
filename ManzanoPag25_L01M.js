//Manzano - Pág. 25

//Questão 07

//m) Elaborar um programa que efetue a leitura de três valores (A,B e C)
//e apresente como resultado final o quadrado da soma dos três valores lidos.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Quadrado da soma de 3 valores ==========\n");

rl.question("Digite o valor de A: ", function(num){
    rl.question("Digite o valor de B: ", function(num1){
        rl.question("Digite o valor de C: ", function(num2){
            let A = parseFloat(num);
            let B = parseFloat(num1);
            let C = parseFloat(num2);

            let soma = (A  + B + C) * (A + B + C);
            console.log("\nOquadrado da soma é", soma,"\n");
            rl.close();
        });
    });
});