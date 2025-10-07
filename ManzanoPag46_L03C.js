//Manzano - Pág. 46

//Questão 01

//c) Elaborar um programa que apresente no final o somatório dos valores
//pares existentes na faixa de 1 até 500.

console.log("\n========== Somatório dos valores pares na faixa de 1 até 500 ==========\n");

let soma = 0;
let aux = 1;

while(aux <= 500){
    if(aux % 2 === 0){
        soma = soma + aux;
    }
    aux++;
}

console.log("Somatório dos pares de 1 a 500:", soma,"\n");