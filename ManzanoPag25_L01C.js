//Manzano - Pág. 25

//Questão 07

//Calcular e apresentar o valor do volume de uma lata de óleo, utilizando a
//fórmula: Volume - PI * Raio² * Altura

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Apresenta volume de uma lata de óleo ==========\n");

rl.question("Digite o raio da lata: ", function(a){
    rl.question("Digite a altura da lata: ", function(b){
        let raio = parseFloat(a);
        let altura  = parseFloat(b);

        let pi = 3.14159;
        let volume = pi * (raio * raio) * altura;
        console.log("\nO volume da lata =", volume.toFixed(2),"\n");
        rl.close();
    });
});