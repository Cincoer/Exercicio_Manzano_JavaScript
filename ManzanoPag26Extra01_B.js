//Manzano - Pág. 26

//Exercicio Extra 01

//b) Ler o valor correspondente ao salário mensal (variável SM) de um
//trabalhador e também o valor do percentual de reajuste (variável PR)
//a ser atribuído. Apresentar o valor do novo salário (variável NS).

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Programa para calcular salário reajustado ==========\n");

rl.question("Digite o salário mensal: ", function(a){
    rl. question("Digite o percentual de reajuste(%): ", function(b){
        let sm = parseFloat(a);
        let pr = parseFloat(b);

        let novo = sm + (sm * pr/100);
        console.log("\nO novo salário é R$", novo.toFixed(2),"\n");
        rl.close();
    });
});