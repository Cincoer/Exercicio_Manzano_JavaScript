//Manzano - Pág. 25

//Questão 07

//j) Elaborar um programa que efetue a apresentação do valor da
//conversão em real de um valor lido em dólar. O programa deve
//solicitar o valor da cotação do dólar e também a quantidade de
//dólares disponível com o usuário, para que seja apresentado o
//valor em moeda brasileira.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Conversão de Dólar para Real ==========\n");
console.log("\nCotação esta em R$ 5,31 em 04/10/2025.\n");

rl.question("Digite a cotação do dólar: ", function(a){
    rl.question("Digite a quantidade de dólares: ", function(b){
        let dolar = parseFloat(b);
        let cotacao = parseFloat(a);

        let reais = dolar * cotacao;
        console.log("\nValor em reais é R$", reais.toFixed(2),"\n");
        rl.close();
    });
});