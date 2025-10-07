//Manzano - Pág. 25

//Questão 07

//g) Ler quatro números inteiros e apresentar o resultado da adição e
//multiplicação, baseando-se na utilização do conceito da propriedade
//distributiva. Ou seja, se forem lidas as variáveis A, B, C, e D, devem
//ser somadas e multiplicadas A com B, A com C e A com D.
//Depois B com C, B com D e por fim C com D. Perceba que será necessário
//efetuar seis operações de adição e seis operações de multiplicação e
//apresentar doze resultados de saída.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Operação de 4 números para adição e multiplicação ==========\n");

rl.question("Digite o valor de A: ", function(num){
    rl.question("Digite o valor de B: ", function(num1){
        rl.question("Digite o valor de C: ", function(num2){
            rl.question("Digite o valor de D: ", function(num3){
                let a = parseInt(num);
                let b = parseInt(num1);
                let c = parseInt(num2);
                let d = parseInt(num3);

                console.log("\nAdições");
                console.log("A + B =", a + b);
                console.log("A + C =", a + c);
                console.log("A + D =", a + d);
                console.log("B + C =", b + c);
                console.log("B + D =", b + d);
                console.log("C + D =", c + d);

                console.log("\nMultiplicações");
                console.log("A * B =", a * b);
                console.log("A * C =", a * c);
                console.log("A * D =", a * d);
                console.log("B * C =", b * c);
                console.log("B * D =", b * d);
                console.log("C * D =", c * d,"\n");

                rl.close();
            });
        });
    });
});