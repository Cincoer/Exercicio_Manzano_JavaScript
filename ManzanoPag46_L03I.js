//Manzano - Pág. 46

//Questão 01

//i) Elaborar um programa que efetue a leitura de 10 valores numéricos
//e apresente no final o total do somatório e a média aritmética dos
//valores lidos

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("\n========== Leitura de 10 valores: Somatório e Média ==========\n");

let soma = 0;
let repeticao = 1;

function perguntar() {
  if (repeticao <= 10) {
    rl.question(`Digite o ${repeticao}º valor: `, function(valor) {
      soma += parseFloat(valor);
      repeticao++;

      perguntar();
    });
  } else {
    let media = soma / 10;
    console.log("\nSomatório =", soma.toFixed(1));
    console.log("Média =", media.toFixed(1), "\n");
    rl.close();
  }
}

perguntar();