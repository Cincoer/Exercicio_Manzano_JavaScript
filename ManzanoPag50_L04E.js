//FACCAT - Pág. 50

//Questão 01

//e) Elaborar um programa que efetue a leitura de 15 valores numéricos
//inteiros e no final apresente o total do somatório da fatorial de cada
//valor lido.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Função para ler entrada com await

function perguntar(pergunta) {
  return new Promise((resolve) => rl.question(pergunta, resolve));
}

async function main() {
    console.log("\n========== Somatório da fatorial de cada valor lido ==========\n");

    let soma = 0;
    let contador = 1;

    do {
        let num = parseInt(await perguntar(`Digite o ${contador}º número: `));

        let fatorial = 1;
        let contador1 = 1;

        //Calculo do fatorial com do/while
        do {
            fatorial = fatorial * contador1;
            contador1++;
        }while(contador1 <= num)
        
        soma = soma + fatorial;
        contador++
    }while(contador <= 15)

    console.log("\nSoma dos fatoriais =", soma, "\n");
    rl.close();
}

main();