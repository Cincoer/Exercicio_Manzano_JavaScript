//FACCAT - Pág. 50

//Questão 01

//b) Elaborar um programa que apresente no final o somatório dos
//valores pares existentes na faixa de 1 até 500.

console.log("\n========== Somatório dos valores pares de 1 até 500 ==========\n");

let num = 1;
let soma = 0;

do{
    if(num % 2 == 0){
        soma = soma + num;
    }
    num++
}while(num <= 500);

console.log("Somatório dos pares =", soma,"\n");