//FACCAT - Pág. 50

//Questão 01

//c) Apresentar todos os números divisíveis por 4 que sejam menores que 200.
//Para verificar se o número é divisível por 4, efetuar dentro da malha a
//verificação lógica desta condição com a instrução se, perguntando se o
//número é divisível; sendo, mostre-o; não sendo, passe para o próximo passo.
//A variável que controlará o contador deve ser iniciada com o valor 1

console.log("\n========== Apresenta todos os números divisíveis por 4 ==========\n");

let num = 1;

do{
    if(num % 4 == 0){
        console.log(num,"é divisível por 4.");
    }
    num++
}while(num <= 200)

console.log("");