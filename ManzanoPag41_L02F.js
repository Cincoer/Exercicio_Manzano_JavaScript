//Manzano - Pág. 41

//Questão 04

//f) Efetuar a leitura de três valores (variáveis A, B e C) e
//apresentá-los dispostos em ordem crescente.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Colocar os três valores em ordem crescente  ==========\n");

rl.question("Digite o valor A: ", function(num){
    rl.question("Digite o valor B: ", function(num1){
        rl.question("Digite o valor C: ", function(num2){
            let A = parseInt(num);
            let B = parseInt(num1);
            let C = parseInt(num2);

            (A < B && A < C)
            ? (B < C)
                ? console.log("\nOrdem crescente:", A, ",", B, ",", C,"\n")
                : console.log("\nOrdem crescente:", A, ",", C, ",", B,"\n")
            : (B < A && B < C)
                ? (A < C)
                    ? console.log("\nOrdem crescente:", B, ",", A, ",", C,"\n")
                    : console.log("\nOrdem crescente:", B, ",", C, ",", A,"\n")
                : (A < B)
                    ? console.log("\nOrdem crescente:", C, ",", A, ",", B,"\n")
                    : console.log("\nOrdem crescente:", C, ",", B, ",", A,"\n")
            rl.close()  
        });  
    });
});