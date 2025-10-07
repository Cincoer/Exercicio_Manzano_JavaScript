//Manzano - Pág. 41

//Questão 04

//e) Efetuar a leitura de três valores (variáveis A, B e C) e efetuar o
//cálculo da equação completa de segundo grau, apresentando as duas raízes,
//se para os valores informados for possível efetuar o referido cálculo.
//Lembre-se de que a variável A deve ser diferente de zero.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Operação de Bhaskara - Equação de 2º grau ==========\n");

rl.question("Digite o valor de A: ", function(num){
    rl.question("Digite o valor de B: ", function(num1){
        rl.question("Digite o valor de C: ", function(num2){
            let A = parseFloat(num);
            let B = parseFloat(num1);
            let C = parseFloat(num2);

            if(A === 0){
                console.log("\nO valor A deve ser diferente de zero.\n");
                rl.close();
            }else{
                let delta = (B * B) - (4 * A * C);
                console.log("\nO valor de Delta é:", delta);
                
                if(delta < 0) {
                    console.log("\nNão existe reaízes reais.\n");
                    rl.close();
                }else{
                    let x1 = (-B + Math.sqrt(delta)) / (2 * A);
                    let x2 = (-B - Math.sqrt(delta)) / (2 * A);
                    console.log("\nAs raízes de delta são:",x1.toFixed(1),"e",x2.toFixed(1),"\n");
                    rl.close();
                }
            }
        });
    });
});