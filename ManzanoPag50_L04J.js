//FACCAT - Pág. 50

//Questão 01

//j) Elaborar um programa que apresente o resultado inteiro da divisão
//de dois números quaisquer. Para a elaboração do programa, não utilizar
//em hipótese alguma o conceito do operador aritmético DIV. A solução deve
//ser alcançada com a utilização de looping. Ou seja, o programa deve
//apresentar como resultado (quociente) quantas vezes o divisor cabe no
//dividendo.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("\n========== Calcula uma divisão inteira sem DIV ==========\n");

rl.question("Digite o dividendo: ", function(a){
    rl.question("Digite o divisor: ", function(b){
        let dividendo = parseInt(a);
        let divisor = parseInt(b);

        let quociente = 0;

        do{
            dividendo = dividendo - divisor;
            if(dividendo >= 0){
                quociente++;
            }
        }while(dividendo >= 0);
        
        console.log("\nQuociente =", quociente);
        console.log("Resto =", dividendo + divisor, "\n");
        rl.close();
    });
});