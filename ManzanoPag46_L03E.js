//Manzano - Pág. 46

//Questão 01

//e) Apresentar os resultados das potências de 3, variando do expoente
//0 até o expoente 15. Deve ser considerado que qualquer número elevado
//a zero é 1, e elevado a 1 é ele próprio. Observe que neste exercício
//não pode ser utilizado o operador de exponenciação do portuguol (^).

console.log("\n========== Potências de 3 - expoente 0 ate o expoente 15 ==========\n");

let num = 0;

while(num <= 15){
    let potencia = 1;
    let num1 = 1;
    while(num1 <= num){
        potencia = potencia * 3;
        num1 = num1 + 1;
    }
    console.log("3 ^", num, "=", potencia);
    num++;
}
console.log("");