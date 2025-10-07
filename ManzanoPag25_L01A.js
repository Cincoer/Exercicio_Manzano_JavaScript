//Manzano - Pág. 25

//Questão 07

//a) Ler uma temperatura em graus Celsius e apresentá-la convertida em graus
//Fahrenheit. A fórmula de conversão é F (9*C+160)/5, sendo F a temperatura
//em Fahrenheit e C a temperatura em Celsius.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Conversão de Celsius para Fahrenheit ==========\n");

  rl.question("Digite a temperatura em Celsius: ", function(a){
    let c = parseFloat(a);
    let f = (9 * c + 160)/ 5;

    console.log("\nTemperatura em Fahrenheit =", f,"ºF\n");
    rl.close(); 
  });