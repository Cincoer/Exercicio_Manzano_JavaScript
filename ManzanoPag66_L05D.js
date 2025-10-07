//FACCAT - Pág. 66

//Questão 01

//d) Elaborar um programa que apresente no final o somatório dos
//valores pares existentes na faixa de 1 até 500.

console.log("\n========== Somatório dos valores pares de 1 até 500 ==========\n");

let soma = 0;

for(let contador = 2; contador <= 500; contador+= 2){
    soma = soma + contador;
}

console.log("Soma dos valores pares de 1 a 500 =", soma,"\n");