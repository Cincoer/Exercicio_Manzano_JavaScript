//Manzano - Pág. 46

//Questão 01

//h) Elaborar um programa que apresente os valores de conversão de graus
//Celsius em Fahrenheit, de 10 em 10 graus, iniciando a contagem em 10 graus
//Celsius e finalizando em 100 graus Celsius. O programa deve apresentar os
//valores das duas temperaturas. A fórmula de conversão é:
//F = 9C + 160 / 5, sendo F a temperatura em Fahrenheit e C a temperatura
//em Celsius.

console.log("\n========== Conversão de Celsius em Fahrenheit de 10 em 10 graus ==========\n");

let c = 10;

while(c <= 100) {
    let f = (9 * c + 160)/ 5;
    console.log(c,"ºC =",f,"ºF");
    c = c + 10;
}
console.log("");