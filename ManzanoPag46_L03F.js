//Manzano - Pág. 46

//Questão 01

//f) Elaborar um programa que apresente como resultado o valor de
//uma potência de uma base qualquer elevada a um expoente qualquer,
//ou seja, de B^e, em que B é o valor da base e E o valor do expoente.
//Observe que neste exercício não pode ser utilizado o operador de
//exponenciação do portuguol (^).

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Determine o valor de uma potência e de uma base qualquer ==========\n");

rl.question("Digite a base: ", function(a){
    rl.question("Digite o expoente: ", function(b){
        let base = parseInt(a);
        let expoente = parseInt(b);

        let potencia = 1;
        let aux = 1;
        
        while( aux <= expoente){
            potencia = potencia * base;
            aux++;
        }

        console.log("\n",base,"^",expoente,"=", potencia,"\n")
        rl.close();
    });
});