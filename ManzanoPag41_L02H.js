//Manzano - Pág. 41

//Questão 04

//h) Efetuar a leitura de cinco números inteiros e identificar o maior e o
//menor valores.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// transforma rl.question em promessa
function perguntar(pergunta) {
    return new Promise((resolve) => {
        rl.question(pergunta, (resposta) => resolve(resposta));
    });
}

// título ou enunciado
async function main() {
    console.log("\n========== Leitura de cinco números ==========\n");
    let num = parseInt(await perguntar("Digite o 1º número: "));
    let maior = num;
    let menor = num;

    for (let aux = 2; aux <= 5; aux++){
        let numAtual = parseInt(await perguntar(`Digite o ${aux}º número: `));
    
        if(numAtual > maior) maior = numAtual; 
        if(numAtual < menor) menor = numAtual;
    }
    console.log("\nMaior número:",maior);
    console.log("Menor número:", menor,"\n");
    rl.close();  
}
main();