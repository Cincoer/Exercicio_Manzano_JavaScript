//Manzano - Pág. 25

//Questão 07

//d) Efetuar o cálculo da quantidade de litros de combustível gasta em uma
//viagem, utilizando um automóvel que faz 12 Km por litro. Para obter o
//cálculo, o usuário deve fornecer o tempo gasto (TEMPO) e a velocidade
//média (VELOCIDADE) durante a viagem. Desta forma, será possível obter a
//distância percorrida com a fórmula

//DISTANCIA <- TEMPO * VELOCIDADE.

//Possuindo o valor da distância, basta calcular a quantidade de litros de
//combustível utilizada na viagem com a fórmula

//LITROS_USADOS <- DISTANCIA / 12.

//Ao final, o programa deve apresentar os valores da velocidade média
//(VELOCIDADE), tempo gasto na viagem (TEMPO), a distancia percorrida
//(DISTANCIA) e a quantidade de litros (LITROS_USADOS) utilizada na viagem.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Consumo de Combustível ==========\n");

rl.question("Digite o tempo gasto na viagem (horas): ", function(a){
    rl.question("Digite a velocidade média (km/h): ", function(b){
        let tempo = parseFloat(a);
        let velocidade = parseFloat(b);

        let distancia = tempo * velocidade;
        let litro = distancia/12;
        console.log("\nDistância percorrida =", distancia);
        console.log("Litros usados =", litro.toFixed(1),"L\n")
        rl.close();
    });
});