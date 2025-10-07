//Manzano - Pág. 26

//Exercicio Extra 01

//a) Elaborar um programa de computador que efetue a leitura de quatro
//valores inteiros (variáveis A, B, C e  D). Ao final o programa deve
//apresentar o resultado do produto (variável P) do primeiro com o terceiro
//valor, e o resultado do produto (variável P) do primeiro com o terceiro
//valor, e o resultado da soma (variável S) do segundo com o quarto valor.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Leitura de quatro valores inteiros e cálculo de produtos e soma ==========\n");

rl.question("Digite o valor de A: ", function(num){
    rl.question("Digite o valor de B: ", function(num1){
        rl.question("Digite o valor de C: ", function(num2){
            rl.question("Digite o valor de D: ", function(num3){
              let A = parseFloat(num);
              let B = parseFloat(num1);
              let C = parseFloat(num2);
              let D = parseFloat(num3);

              let soma = B + D;
              let produto = A * C;
              console.log("\nProduto do primeiro com o terceiro valor (A*C):", produto);
              console.log("Soma do segundo com o quarto valor (B+D):", soma,"\n");
              rl.close();
            });  

        });
    });
});