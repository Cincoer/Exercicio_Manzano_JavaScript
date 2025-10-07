//Manzano - Pág. 46

//Questão 01
//k) Elaborar um programa que possibilite calcular a área total de uma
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

function perguntar(pergunta) {
  return new Promise((resolve) => rl.question(pergunta, resolve));
}

async function main() {
    console.log("\n========== Operação de área total da residência ==========\n");

    let total = 0;
    let resposta = "SIM";

    while (resposta.toUpperCase() === "SIM") {
        let nome = await perguntar("Digite o nome do cômodo: ");
        let largura = parseFloat(await perguntar("Digite a largura do cômodo: "));
        let comprimento = parseFloat(await perguntar("Digite o comprimento do cômodo: "));
    
        let area = largura * comprimento;
        console.log("\nÁrea do",nome, "=",area.toFixed(1),"m².\n");

        total += area;

        resposta = await perguntar("Deseja continuar? (SIM/NAO): ");
    }

    console.log("\nÁrea total de residência é de", total.toFixed(1),"m².\n");

  //Fecha a interface no final, depois que tudo terminou
    rl.close();
}

main();