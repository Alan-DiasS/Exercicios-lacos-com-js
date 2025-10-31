import readline from "readline-sync";

function simularContaBancaria() {
    console.log("---Simulação de Conta Bancária---");
    console.log("Escolha uma opção:");
    console.log("1 - Saldo");
    console.log("2 - Sacar");
    console.log("3 - Depositar");

    let saldo = 1000.00;
    const operacao = readline.questionInt("Digite o código da operação (1-3): ");

    let valorOperacao = 0;

    switch (operacao) {
        case 1:
            console.log("\n Operação - Saldo");
            console.log(`Saldo atual: R$ ${saldo.toFixed(2)}`);
            break;
        case 2:
            console.log("\n Operação - Sacar");
            const valorSaque = readline.questionFloat("Digite o valor a ser sacado: R$ ");
            if(valorOperacao > 0 && valorOperacao <= saldo) {
                saldo -= valorSaque;
                console.log(`Novo saldo: R$ ${saldo.toFixed(2)}`);
            }else if (valorOperacao > saldo) {
                console.log("Saldo insuficiente para realizar o saque.");
            }else {
                console.log("Valor de saque inválido.");
            }
            break;
        case 3:
            console.log("\n Operação - Deposito");
            valorOperacao = readline.questionFloat("Digite o valor a ser depositado: R$ ");
            if(valorOperacao > 0) {
                saldo += valorOperacao;
                console.log(`Novo saldo: R$ ${saldo.toFixed(2)}`);
            }else {
                console.log("Valor de depósito inválido.");
            }
            break;
        default:
            console.log("Código de operação inválido. Por favor, tente novamente.");
   };
};
simularContaBancaria();