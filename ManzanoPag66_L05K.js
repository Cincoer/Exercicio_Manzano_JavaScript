//FACCAT - Pág. 66

//Questão 01

//k) Elaborar um programa que apresente como resultado o valor
//do fatorial dos valores ímpares situados na faixa numérica de 1 a 10.

console.log("\n========== Fatorial dos valores ímpares de 1 a 10 ==========\n");

for(let contador = 1; contador <= 10; contador++){
    if(contador % 2 !== 0){
        let fatorial = 1;
        for(let aux = 1; aux <= contador; aux++){
            fatorial = fatorial * aux;
        }
        console.log("Fatorial de", contador,"=",fatorial);
    }
}
console.log("");