//FACCAT - Pág. 50

//Questão 01

//f) Elaborar um programa que efetue a leitura sucessiva de valores
//numéricos e apresente no final o total do somatório, a média aritmética
//e o total de valores lidos. O programa deve fazer as leituras dos valores
//enquanto o usuário estiver fornecendo valores positivos. Ou seja, o
//programa deve parar quando o usuário fornecer um valor negativo.
//Não se esqueça que o usuário pode entrar como primeiro número um número
//negativo, portanto, cuidado com a divisão por zero no cálculo da média.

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
    console.log("\n========== Apresenta somatório, média e total até número negativo ==========\n");

    let soma = 0;
    let contador = 0;
    let num = 0;

    do {
        num = parseInt(await perguntar("Digite um número positivo (negativo para sair): "));

        if(num >= 0){
            soma = soma + num;
            contador++;
        }
    }while(num >= 0)
    
    if(contador > 0){
        let media = soma / contador;
        console.log("\nSoma =", soma);
        console.log("Média = ", media.toFixed(1));
        console.log("Total de valores = ", contador,"\n");
    }else{
        console.log("\nNenhum valor positivo foi digitado.\n")
    }

    
    rl.close();
}

main();