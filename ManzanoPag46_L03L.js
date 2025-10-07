//Manzano - Pág. 46

//Questão 01

//l) Elaborar um programa que efetue a leitura de valores positivos inteiros
//até que um valor negativo seja informado. Ao final devem ser apresentados
//o maior e o menor valores informados pelo usuário.

const readline = require('readline');
 
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});



// Função auxiliar para "esperar" a resposta do usuário
function perguntar(pergunta) {
    return new Promise((resolve) => {
        rl.question(pergunta, (resposta) => resolve(resposta));
    });
}

async function main() {
    console.log("\n========== Define o maior e menor valor até um número negativo ser dito ==========\n");

    let primeiro = true;
    let maior = 0;
    let menor = 0;
    let num = 0;

    num = parseInt(await perguntar("Digite um número positivo (ou negativo para parar): "));

    while (num >= 0) {
        if (primeiro) {
            maior = num;
            menor = num;
            primeiro = false;
        } else {
            if (num > maior) maior = num;
            if (num < menor) menor = num;
        }

        num = parseInt(await perguntar("Digite um número positivo (ou negativo para parar): "));
    }

    console.log("\nMaior valor informado =", maior);
    console.log("Menor valor informado =", menor, "\n");
    rl.close();
}
main();   