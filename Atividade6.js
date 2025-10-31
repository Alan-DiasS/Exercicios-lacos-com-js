import readline from "readline-sync";

function calculaReajusteSalarial() {
    console.log("--- Cálculo de Reajuste Salarial por Cargo ---");
    console.log("----------------------------------------------");
    console.log("Tabela de Reajustes:");
    console.log("1 - Gerente (10%)");
    console.log("2 - Vendedor (7%)");
    console.log("3 - Supervisor (9%)");
    console.log("4 - Motorista (6%)");
    console.log("5 - Estoquista (5%)");
    console.log("6 - Técnico de TI (8%)");
    console.log("----------------------------------------------");

    const nomeDoColaborador = readline.question("Digite o nome do colaborador: ");
    const cargo = readline.questionInt("Digite o código do cargo (1-6): ");
    const salarioAtual = readline.questionFloat("Digite o salário atual do colaborador: R$ ");  

    let percentualReajuste = 0.00;
    let codigoNome = "código inválido";

    switch (cargo) {
        case 1:
            percentualReajuste = 0.10;
            console.log(codigoNome = "Gerente");
            break;
        case 2:
            percentualReajuste = 0.07;
            console.log(codigoNome = "Vendedor");
            break;
        case 3:
            percentualReajuste = 0.09;
            console.log(codigoNome = "Supervisor");
            break;
        case 4:
            percentualReajuste = 0.06;
            console.log(codigoNome = "Motorista");
            break;
        case 5:
            percentualReajuste = 0.05;
            console.log(codigoNome = "Estoquista");
            break;
        case 6:
            percentualReajuste = 0.08;
            console.log(codigoNome = "Técnico de TI");
            break;

        default:
            console.log("Código de cargo inválido. Por favor, tente novamente.");
            return;
    }
    const novoSalario = salarioAtual + (salarioAtual * percentualReajuste);

    console.log(`O colaborador ${nomeDoColaborador}, com o cargo ${codigoNome}, terá um novo salário de R$ ${novoSalario.toFixed(2)} após o reajuste.`);
}
calculaReajusteSalarial();