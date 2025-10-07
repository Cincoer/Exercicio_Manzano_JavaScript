//Manzano - Pág. 25

//Questão 07

//k) Elaborar um programa que efetue a apresentação do valor da conversão
//em dólar de um valor lido em real. O programa deve solicitar o valor da
//cotação do dólar e também a quantidade de reais disponível com o
//usuário, para que seja apresentado o valor em moeda americana.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Conversão de Fahrenheit para Celsius ==========\n");

console.log("\nCotação esta em R$ 5.31 em 04/10/2025.\n");

rl.question("Digite a cotação do dólar: ", function(a){
    rl.question("Digite a quantidade em reais: ", function(b){
        let reais = parseFloat(b);
        let cotacao = parseFloat(a);

        let dolar = reais / cotacao;
        console.log("\nValor em dólares é R$", dolar.toFixed(2),"\n");
        rl.close();
    });
});