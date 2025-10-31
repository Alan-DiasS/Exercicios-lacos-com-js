import readline from "readline-sync";

function Pedidos() {
    console.log("---Sistema de Pedidos---");
    console.log("--- Tabela de Produtos ---");
    console.log("1 - Cachorro Quente (R$ 10.00)");
    console.log("2 - X-Salada (R$ 15.00)");
    console.log("3 - X-Bacon (R$ 18.00)");
    console.log("4 - Bauru (R$ 12.00)");
    console.log("5 - Refrigerante (R$ 8.00)");
    console.log("6 - Suco de Laranja (R$ 13.00)");
    console.log("0 - Sair");

    const pedido = readline.questionInt("Digite o código do pedido (1-6) ou 0 para sair: ");
    let codigoProduto, quantidade, total;

    switch (pedido) {
        case 1:
            codigoProduto = "Cachorro Quente";
            quantidade = readline.questionInt("Digite a quantidade desejada: ");
            total = quantidade * 10.00;
            console.log(`Pedido: ${quantidade} x ${codigoProduto} - Total: R$ ${total.toFixed(2)}`);
            break;

        case 2:
            codigoProduto = "X-Salada";
            quantidade = readline.questionInt("Digite a quantidade desejada: ");
            total = quantidade * 15.00;
            console.log(`Pedido: ${quantidade} x ${codigoProduto} - Total: R$ ${total.toFixed(2)}`);
            break;
        
        case 3:
            codigoProduto = "X-Bacon";
            quantidade = readline.questionInt("Digite a quantidade desejada: ");
            total = quantidade * 18.00;
            console.log(`Pedido: ${quantidade} x ${codigoProduto} - Total: R$ ${total.toFixed(2)}`);
            break;

        case 4:
            codigoProduto = "Bauru";
            quantidade = readline.questionInt("Digite a quantidade desejada: ");
            total = quantidade * 12.00;
            console.log(`Pedido: ${quantidade} x ${codigoProduto} - Total: R$ ${total.toFixed(2)}`);
            break;

        case 5:
            codigoProduto = "Refrigerante";
            quantidade = readline.questionInt("Digite a quantidade desejada: ");
            total = quantidade * 8.00;
            console.log(`Pedido: ${quantidade} x ${codigoProduto} - Total: R$ ${total.toFixed(2)}`);
            break;

        case 6:
            codigoProduto = "Suco de Laranja";
            quantidade = readline.questionInt("Digite a quantidade desejada: ");
            total = quantidade * 13.00;
            console.log(`Pedido: ${quantidade} x ${codigoProduto} - Total: R$ ${total.toFixed(2)}`);
            break;

        case 0:
            console.log("Saindo do sistema de pedidos.");
            break;

        default:
            console.log("Código inválido. Por favor, tente novamente.");
            break;

    }
}
Pedidos();