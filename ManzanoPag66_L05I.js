//FACCAT - Pág. 66

//Questão 01

//i) Escreva um programa que apresente a série de Fibonacci até o
//décimo quinto termo. A série de Fibonacci é formada pela seqüência:
//1, 1, 2, 3, 5, 8, 13, 21, 34, ..., etc.
//Esta série se caracteriza pela soma de um termo atual com o seu
//anterior subseqüente, para que seja formado o próximo valor da seqüência.
//Portanto começando com os números 1, 1 o próximo termo é 1+1=2, o próximo
//é 1+2=3, o próximo é 2+3=5, o próximo 3+5=8, etc.

console.log("\n========== Série de Fibonacci até o 15º termo ==========\n");

let num1 = 1;
let num2 = 1;

console.log("Fibonacci: ", num1);
console.log(num2);

for(let contador = 3; contador <= 15; contador++){
    let proximo = num1 + num2;
    console.log(proximo);
    num1 = num2;
    num2 = proximo;
}
console.log("");