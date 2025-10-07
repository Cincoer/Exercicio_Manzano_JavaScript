//Manzano - Pág. 41

//Questão 04

//j) Elaborar um programa que efetue a leitura de um valor que esteja entre
//a faixa de 1 a 9. Após a leitura do valor fornecido pelo usuário, o
//programa deverá indicar uma de duas mensagens:
//"O valor está na faixa permitida",
//caso o usuário forneça o valor nesta faixa, ou a mensagem
//"O valor está fora da faixa permitida",
//caso o usuário forneça valores menores que 1 ou maiores que 9.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Leitura de um valor que esteja entre a faixa de 1 a 9 ==========\n");

rl.question("Digite um número entre 1 e 9: ", function(a){
    let num = parseInt(a);

    (num >= 1 && num <= 9)
        ? console.log("\nO valor está na faixa permitida.\n")
        : console.log("\nO valor está fora da faixa permitida.\n");
    
    rl.close();
});