//Manzano - Pág. 41

//Questão 04

//l) Elaborar um programa que efetue a leitura do nome e do sexo de uma
//pessoa, apresentando com saída uma das seguintes mensagens: "Ilmo Sr.",
//se o sexo informado como masculino, ou a mensagem "Ilma Sra.", para o
//sexo informado como feminino. Apresente também junto da mensagem de
//saudação o nome previamente informado.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Apresenta uma saudação com nome e sexo ==========\n");

rl.question("Digite seu nome: ", function(a){
    rl.question("Digite o sexo (M - Masculino/F - Feminino): ", function(b){
        let nome = a;
        let sexo = b;

        //IF Ternário
        (sexo === "M" || sexo === "m")
            ? console.log("\nBem-vindo ilustríssimo Sr.",nome,"\n")
            : (sexo === "F" || sexo === "f")
                ? console.log("\nBem-vinda ilustríssima Sra.",nome,"\n")
                : console.log("\nSexo inválido.\n");

        rl.close()
    });
});