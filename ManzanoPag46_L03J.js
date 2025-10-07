//Manzano - Pág. 46

//Questão 01

//j) Elaborar um programa que apresente os resultados da soma e da
//média aritmética dos valores pares situados na faixa numérica de 50 a 70.

// título ou enunciado
console.log("\n========== Resultados da soma e da média artmétrica de 50 a 70 ==========\n");

let soma = 0;
let qtd = 0;

let contador = 50;

while(contador <= 70){
    if(contador % 2 === 0){
        soma = soma + contador;
        qtd++;
    }
    contador++
}

let media = soma / qtd;
console.log("Soma dos pares =", soma);
console.log("Média dos pares =", media,"\n");