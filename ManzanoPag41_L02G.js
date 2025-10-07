//Manzano - Pág. 41

//Questão 04

//g) Efetuar a leitura de quatro números inteiros e apresentar os números
//que são divisíveis por 2 e 3.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Quatro números divisíveis por 2 e 3 ==========\n");

rl.question("Digite o 1º valor: ", function(a){
    rl.question("Digite o 2º valor: ", function(b){
        rl.question("Digite o 3º valor: ", function(c){
            rl.question("Digite o 4º valor: ", function(d){
                let num1 = parseInt(a);
                let num2 = parseInt(b);
                let num3 = parseInt(c);
                let num4 = parseInt(d);
                console.log("");
                (num1 % 2 === 0 && num1 % 3 === 0)
                    ? console.log(num1,"é divisível por 2 e 3.")
                    : console.log(num1,"não e divisível por 2 e 3.");

                (num2 % 2 === 0 && num2 % 3 === 0)
                    ? console.log(num2,"é divisível por 2 e 3.")
                    : console.log(num2,"não e divisível por 2 e 3.");

                (num3 % 2 === 0 && num3 % 3 === 0)
                    ? console.log(num3,"é divisível por 2 e 3.")
                    : console.log(num3,"não e divisível por 2 e 3.");

                (num4 % 2 === 0 && num4 % 3 === 0)
                    ? console.log(num4,"é divisível por 2 e 3.\n")
                    : console.log(num4,"não e divisível por 2 e 3.\n");

                rl.close();
            });
        });
    });
});