//Manzano - Pág. 46

//Questão 01

//d) Apresentar todos os valores numéricos inteiros ímpares situados na faixa
//de 0 a 20. Para verificar se o número é ímpar, efetuar dentro da malha a
//verificação lógica desta condição com a instrução se, perguntando se o
//número é ímpar; sendo, mostre-o; não sendo, passe para o próximo passo.

console.log("\n========== Apresenta todos os valores ímpares de 0 até 20 ==========\n");

let num = 0;

while(num <= 20) {
    if(num % 2 != 0){
        console.log(num,"é impar.");
    }
    num++;
}
console.log("");