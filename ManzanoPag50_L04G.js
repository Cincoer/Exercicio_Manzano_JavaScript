//FACCAT - Pág. 50

//Questão 01

//g) Elaborar um programa que apresente como resultado o valor do
//fatorial dos valores ímpares situados na faixa numérica de 1 a 10.

console.log("\n========== Fatorial dos valores ímpares de 1 a 10 ==========\n");

let num = 1;

do{
    if(num % 2 !== 0){
        let fatorial = 1;
        let aux = 1;
        do{
            fatorial = fatorial * aux;
            aux++
        }while(aux <= num)
        console.log("Fatorial de", num, "=", fatorial);
    }
    num++;
}while(num <= 10)

console.log("");