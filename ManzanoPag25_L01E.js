//Manzano - Pág. 25

//Questão 07

//e)Efetuar o cálculo e a apresentação do valor de uma prestação em
//atraso, utilizando a fórmula

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Calculo para saber quanto a prestação esta atrasada ==========\n");

rl.question("Digite o valor da prestação: ", function(a){
    rl.question("Digite a taxa de juros (%): ", function(b){
        rl.question("Digite o tempo de atraso (meses): ", function(c){
            let valor = parseFloat(a);
            let taxa = parseFloat(b);
            let tempo = parseFloat(c);

            let pretacao = valor + (valor * taxa/100) * tempo;
            console.log("\nA prestação em atraso está em R$", pretacao.toFixed(2),"\n");
            rl.close();
        });
    });
});