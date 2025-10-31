import readline from "readline-sync";

function calcularOperacoesBasicas(){
    console.log("---Calculadora de Operações Básicas---");
    console.log("Escolha a operação que deseja realizar:");
    console.log("1 - Adição");
    console.log("2 - Subtração");
    console.log("3 - Multiplicação");
    console.log("4 - Divisão");

    const numero1 = readline.questionFloat("Digite o primeiro número: ");
    const numero2 = readline.questionFloat("Digite o segundo número: ");

    let codigo = readline.questionInt("Digite o código da operação (1-4): ");
    let resultado;

    switch(codigo){
        case 1:
             resultado = numero1 + numero2;
            console.log(`O resultado da adição entre ${numero1} e ${numero2} é: ${resultado}`);
            break;
        case 2:
             resultado = numero1 - numero2;
            console.log(`O resultado da subtração entre ${numero1} e ${numero2} é: ${resultado}`);
            break;
        case 3:
             resultado = numero1 * numero2;
            console.log(`O resultado da multiplicação entre ${numero1} e ${numero2} é: ${resultado}`);
            break;
        case 4:
            if(numero2 === 0){
                console.log("Erro: Divisão por zero não é permitida.");
            } else {
                  resultado = numero1 / numero2;
                console.log(`O resultado da divisão entre ${numero1} e ${numero2} é: ${resultado}`);
            }break
        default:
            console.log("Código de operação inválido. Por favor, tente novamente.");
        }
};
calcularOperacoesBasicas();