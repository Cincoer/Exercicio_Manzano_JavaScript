//Manzano - Pág. 26

//Exercicio Extra 01

//c) Em uma eleição sindical concorreram ao cargo de presidente três
//candidatos (A, B e C). Durante a apuração dos votos foram computados
//votos nulos e votos em branco, além dos votos válidos para cada candidato.
//Deve ser criado um programa de computador que efetue a leitura da
//quantidade de votos válidos para cada candidato, além de efetuar também a
//leitura da quantidade de votos nulos e votos em branco. Ao final o programa
//deve apresentar o número total de eleitores, considerando votos válidos,
//nulos e em branco; o percentual correspondente de votos válidos em relação
//à quantidade de eleitores; o percentual correspondente de votos válidos do
//candidato A em relação à quantidade de eleitores; o percentual
//correspondente de votos válidos do candidato B em relação à quantidade de
//eleitores; o percentual correspondente de votos válidos do candidato C em
//relação à quantidade de eleitores; o percentual correspondente de votos
//nulos em relação à quantidade de eleitores; e por último o percentual
//correspondente de votos em branco em relação à quantidade de eleitores.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Programa para eleição sindical ==========\n");

rl.question("Digite o número de votos do candidato A: ", function(num){
    rl.question("Digite o número de votos do candidato B: ", function(num1){
        rl.question("Digite o número de votos do candidato C: ", function(num2){
            rl.question("Digite o número de votos nulos: ", function(num3){
                rl.question("Digite o número de votos em brancos: ", function(num4){
                    let A = parseInt(num);
                    let B = parseInt(num1);
                    let C = parseInt(num2);
                    let nulos = parseInt(num3);
                    let branco = parseInt(num4);

                    let total = A + B + C + nulos + branco;
                    let percValido = ((A + B + C)/total) * 100;
                    let percA = (A / total) * 100;
                    let percB = (B / total) * 100;
                    let percC = (C / total) * 100;
                    let percNulos = (nulos / total) * 100;
                    let percBranco = (branco / total) * 100;

                    console.log("\nTotal de eleitores:", total);
                    console.log("Percentual de votos válidos:", percValido.toFixed(2), "%")
                    console.log("Percentual de votos do candidato A:", percA.toFixed(2), "%")
                    console.log("Percentual de votos do candidato B:", percB.toFixed(2), "%")
                    console.log("Percentual de votos do candidato C:", percC.toFixed(2), "%")
                    console.log("Percentual de votos nulos:", percNulos.toFixed(2), "%")
                    console.log("Percentual de votos em branco:", percBranco.toFixed(2), "%\n")
                    rl.close();
                });
            });
        });
    });
});