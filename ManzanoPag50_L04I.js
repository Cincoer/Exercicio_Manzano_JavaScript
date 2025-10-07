//FACCAT - Pág.50

//Questão 01

//i) Elaborar um programa que efetue a leitura de valores positivos
//inteiros até que um valor negativo seja informado. Ao final devem
//ser apresentados o maior e o menor valores informados pelo usuário.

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
    console.log("\n========== Classifica numeros maior e menor até digitar número negativo ==========\n");
    let aux = true;
    let maior, menor;
    let num;

    do{
        num = parseInt(await perguntar("Digite um número positivo (negativo para sair): "));

        if(num >= 0){
            if(aux){
                maior = num;
                menor = num;
                aux = false;
            }else{
                if(num > maior){
                    maior = num;
                }
                if(num < menor){
                    menor = num;
                }
            }
        }
    }while(num >= 0);

    if(aux === false){
        console.log("\nMaior número =", maior);
        console.log("Menor número =", menor,"\n");
    }else{
        console.log("\nNenhum número positivo foi informado.\n");
    }

    rl.close();
}

main();