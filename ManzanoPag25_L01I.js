//Manzano - Pág. 25

//Questão 07

//i) Ler dois inteiros (variáveis A e B) e imprimir o resultado do
//quadrado da diferença do primeiro valor pelo segundo.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== O quadrado da diferença do A valor pelo B ==========\n");

rl.question("Digite o valor de A: ", function(num){
    rl.question("Digite o valor de B: ", function(num1){
        let A = parseInt(num);
        let B = parseInt(num1);

        let aux = (A - B) * (A - B);
        console.log("\nO quadrado da diferença é", aux,"\n");
        rl.close();
    });
});