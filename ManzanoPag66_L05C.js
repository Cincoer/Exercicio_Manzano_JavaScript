//FACCAT - Pág. 66

//Questão 01

//c) Apresentar o total da soma obtida dos cem primeiros números inteiros
//(1+2+3+4+...+98+99+100)

console.log("\n========== Somatória dos cem primeiros números ==========\n");

let soma = 0;

for(let contador = 1; contador <= 100; contador++){
    soma = soma + contador;
}

console.log("Soma dos 100 primeiros números é", soma,"\n");