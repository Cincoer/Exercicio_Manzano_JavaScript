//FACCAT - Pág. 50

//Questão 01

//h) Elaborar um programa que possibilite calcular a área total de uma
//residência (sala, cozinha, banheiro, quartos, área de serviço, quintal,
//garagem, etc.). O programa deve solicitar a entrada do nome, a largura
//e o comprimento de um determinado cômodo. Em seguida, deve apresentar
//a área do cômodo lido e também uma mensagem solicitando do usuário a
//confirmação de continuar calculando novos cômodos. Caso o usuário
//responda “NAO”, o programa deve apresentar o valor total acumulado da
//área residencial.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Função para ler entrada com await

function perguntar(pergunta) {
  return new Promise((resolve) => rl.question(pergunta, resolve));
}

async function main() {
    console.log("\n========== Calcula a área total de uma residência ==========");
    let total = 0;
    let continuar;
    do{
        let nome = await perguntar("\nDigite o nome do cômodo: ");
        let largura = parseFloat(await perguntar("Digite a largura: "));
        let comprimento = parseFloat(await perguntar("Digite o comprimento: "));

        let area = largura * comprimento;
        total+=area;
        console.log("\nÁrea do cômodo ", nome, " = ", area.toFixed(1));

        continuar = await perguntar("\nDeseja continuar (SIM/NAO)? ");
    }while(continuar.toUpperCase() === "SIM");
    console.log("\nÁrea total da residência =", total.toFixed(1),"\n");
    rl.close();
}

main();