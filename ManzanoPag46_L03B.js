//Manzano - Pág. 46

//Questão 01
//b) Apresentar o total da soma obtida dos cem primeiros números
//inteiros (1+2+3+4+...+98+99+100)

console.log("\n========== Apresenta a soma de 1 até 100 ==========\n");

let soma = 0;
let aux = 1;

while(aux <= 100){
    soma = soma + aux;
    aux++;
}

console.log("A soma dos 100 primeiros números é:", soma,"\n");