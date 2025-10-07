//Manzano - Pág. 25

//Questão 07

//h) Elaborar um programa que calcule e apresente o volume de uma caixa
//retangular, por meio da fórmula
//VOLUME <- COMPRIMENTO * LARGURA * ALTURA.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Conversão de Fahrenheit para Celsius ==========\n");

rl.question("Digite o comprimento da caixa: ", function(a){
    rl.question("Digite a largura da caixa: ", function(b){
        rl.question("Digite a altura da caixa: ", function(c){
            let comprimento = parseFloat(a);
            let largura = parseFloat(b);
            let altura = parseFloat(c);

            let volume = comprimento * largura * altura;
            console.log("\nO volume da caixa é", volume,"\n");
            rl.close();
        });
    });
});