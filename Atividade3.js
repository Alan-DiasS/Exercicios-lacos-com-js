import readline from "readline-sync";

function verifcacaoDoacoes() {
    console.log("---Verificação de Doações---");

    let nomeDoador, idadeDoador, primeiraDoacao;

    nomeDoador = readline.question("Digite o nome do doador: ");
    idadeDoador = readline.questionInt("Digite a idade do doador: ");
    primeiraDoacao = readline.question("É a primeira doação? (s/n): ").toLowerCase();

    if(idadeDoador >= 18 && idadeDoador <= 69 && primeiraDoacao === 's') {
        console.log(`O doador ${nomeDoador} está apto a realizar a doação de sangue.`);
    } else {
        console.log(`O doador ${nomeDoador} não está apto a realizar a doação de sangue.`);
    }
}
verifcacaoDoacoes();