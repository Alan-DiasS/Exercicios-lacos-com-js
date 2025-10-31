import readline from "readline-sync";

function ClassificarValores() {
    console.log("---Classificação de Valores---");
    const valor = readline.question("Digite uma numero inteiro: ");

    let parOuImpar;
    let positivoOuNegativo;

    if (valor % 2 ===0) {
        parOuImpar = "par";
    } else {
        parOuImpar = "ímpar";
    }

    if (valor > 0) {
        positivoOuNegativo = "positivo";
    } else if (valor < 0) {
        positivoOuNegativo = "negativo";
    } else {
        parOuImpar = "par";
        positivoOuNegativo = "neutro";
    }

    if (valor == 0) {
        console.log(`O número ${valor} é ${positivoOuNegativo}.`);
    } else {
        console.log(`O número ${valor} é ${parOuImpar} e ${positivoOuNegativo}.`);
    }
}
ClassificarValores();