//Manzano - Pág. 41

//Questão 04

//c) Ler quatro valores referentes a quatro notas escolares de um aluno
//e imprimir uma mensagem dizendo que o aluno foi aprovado, se o valor
//da média escolar for maior ou igual a 5. Se o aluno não foi aprovado,
//indicar uma mensagem informando esta condição. Apresentar junto das
//mensagens o valor da média do aluno para qualquer condição.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Média escolar a partir de 4 notas ==========\n");

rl.question("Digite a primeira nota: ", function(a){
    rl.question("Digite a segunda nota: ", function(b){
        rl.question("Digite a terceira nota: ", function(c){
            rl.question("Digite a quarta nota: ", function(d){
                let nota1 = parseFloat(a);
                let nota2 = parseFloat(b);
                let nota3 = parseFloat(c);
                let nota4 = parseFloat(d);

                let media = (nota1 + nota2 + nota3 + nota4) / 4;
                (media >= 5)
                ? console.log("\nAprovado com média:", media.toFixed(1),"\n")
                : console.log("\nReprovado com média:", media.toFixed(1),"\n")

                rl.close();
            });
        });
    });
});
