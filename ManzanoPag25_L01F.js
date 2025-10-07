//Manzano - Pág. 25

//Questão 07

//f) Ler dois valores (inteiros, reais ou caracteres) para as variáveis
//A e B, e efetuar a troca dos valores de forma que a variável A passe a
//possuir o valor da variável B e a variável B passe a possuir o valor da
//variável A. Apresentar os valores trocados.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Apresenta os valores trocados ==========\n");

rl.question("Digite o valor de A: ", function(num){
    rl.question("Digite o valor de B: ", function(num1){
        let A = num;
        let B = num1;

        let aux = A;
        A = B;
        B = aux;
        console.log("\nNovo valor de A =",A);
        console.log("Novo valor de B =", B,"\n");
        rl.close();
    });
});