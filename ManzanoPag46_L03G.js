//Manzano - Pág. 46

//Questão 01

//g) Escreva um programa que apresente a série de Fibonacci até o décimo
//quinto termo. A série de Fibonacci é formada pela seqüência:
//1, 1, 2, 3, 5, 8, 13, 21, 34, ..., etc.
//Esta série se caracteriza pela soma de um termo atual com o seu anterior
//subseqüente, para que seja formado o próximo valor da seqüência.
//Portanto começando com os números 1, 1 o próximo termo é 1+1=2,
//o próximo é 1+2=3, o próximo é 2+3=5, o próximo 3+5=8, etc.

console.log("\n========== Operação da série de Fibonacci ==========\n");

let num = 1;
let num1 = 1;

let soma = 3;
console.log(num);
console.log(num1);

while(soma <= 15){
    let num2 = num + num1;
    console.log(num2)
    num = num1
    num1 = num2
    soma++;
}
console.log("");