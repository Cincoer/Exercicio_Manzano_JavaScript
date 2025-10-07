//FACCAT - Pág. 66

//Questão 01

//j) Elaborar um programa que apresente os valores de conversão de graus
//Celsius em Fahrenheit, de 10 em 10 graus, iniciando a contagem em
//10 graus Celsius e finalizando em 100 graus Celsius. O programa deve
//apresentar os valores das duas temperaturas. A fórmula de conversão é:
//F = 9C + 160 / 5, sendo F a temperatura em Fahrenheit e C a
//temperatura em Celsius.

console.log("\n========== Conversão Celsius para Fahrenheit de 10 em 10 graus ==========\n");

for(let c = 10; c <= 100; c+=10){
    let f = (c*9/5) + 32;
    console.log(c,"ºC =",f,"ºF");
}
console.log("");