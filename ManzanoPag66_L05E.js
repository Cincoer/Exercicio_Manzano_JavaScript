//FACCAT - Pág. 66

//Questão 01

//e) Apresentar todos os valores numéricos inteiros ímpares situados na
//faixa de 0 a 20. Para verificar se o número é ímpar, efetuar dentro
//da malha a verificação lógica desta condição com a instrução se,
//perguntando se o número é ímpar; sendo, mostre-o; não sendo, passe
//para o próximo passo.

console.log("\n========== Apresenta todos os valores ímpares situados de 0 a 20 ==========\n");

for(let contador = 0; contador <= 20; contador++){
    if(contador % 2 !== 0){
        console.log(contador);
    }
}
console.log("");