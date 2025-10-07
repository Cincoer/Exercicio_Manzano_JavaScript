//Manzano - Pág. 41

//Questão 04

//d) Ler quatro valores referentes a quatro notas escolares de um aluno e
//imprimir uma mensagem dizendo que o aluno foi aprovado, se o valor da
//média escolar for maior ou igual a 7. Se o valor da média for menor que 7,
//solicitar a nota de exame, somar com o valor da média e obter nova média.
//Se a nova média for maior ou igual a 5, apresentar uma mensagem dizendo
//que o aluno foi aprovado em exame. Se o aluno não foi aprovado, indicar
//uma mensagem informando esta condição. Apresentar com as mensagens o
//valor da média do aluno, para qualquer condição.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Média escolar com nova media para reprovado ==========\n");

rl.question("Digite a primeira nota: ", function(a){
    rl.question("Digite a segunda nota: ", function(b){
        rl.question("Digite a terceira nota: ", function(c){
            rl.question("Digite a quarta nota: ", function(d){
                let nota1 = parseFloat(a);
                let nota2 = parseFloat(b);
                let nota3 = parseFloat(c);
                let nota4 = parseFloat(d);

                let media = (nota1 + nota2 + nota3 + nota4) / 4;
                if(media >= 5){
                    console.log("\nAluno aprovado com média:", media.toFixed(1),"\n")
                    rl.close();
                }else{
                    console.log("\nAluno reprovado, aguardando nota do exame de recuperação")
                    rl.question("Digite a nota do exame: ", function(e){
                        let exame = parseFloat(e);
                        let novaMedia = (media + exame) / 2;
                        (novaMedia >= 5)
                        ? console.log("\nAluno aprovado. Média final:", novaMedia.toFixed(1),"\n")
                        : console.log("\nAluno reprovado. Média final:", novaMedia.toFixed(1),"\n")
                        rl.close();
                    });
                }   
            });
        });
    });
});
