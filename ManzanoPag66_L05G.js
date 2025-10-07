//FACCAT - Pág. 66

//Questão 01

//g) Apresentar os resultados das potências de 3, variando do expoente 0 até
//o expoente 15. Deve ser considerado que qualquer número elevado a zero é 1,
//e elevado a 1 é ele próprio. Observe que neste exercício não pode ser
//utilizado o operador de exponenciação do portuguol (^).

console.log("\n========== Apresenta os resultados das potências de 3 do expoente de 0 a 15 ==========\n");

let resultado;

for(let contador = 0; contador <= 15; contador++){
    resultado = 1;
    for(let aux = 1; aux <= contador; aux++){
        resultado = resultado * 3;   
    }
    console.log("3 ^", contador,"=",resultado);
}
console.log("");