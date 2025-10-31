import readline from "readline-sync";


let nota1, nota2, nota3, soma;

nota1 = readline.questionFloat("Digite a primeira nota: ");
nota2 = readline.questionFloat("Digite a segunda nota: ");
nota3 = readline.questionFloat("Digite a terceira nota: ");


soma = nota1 + nota2 + nota3;

if(nota1 + nota2 > nota3) {
    console.log(`A soma das duas primeiras notas é maior que a terceira nota.`);
} else if (nota1 + nota2 < nota3) {
    console.log(`A soma das duas primeiras notas é menor que a terceira nota.`);
}else {
    console.log(`A soma das duas primeiras notas é igual a terceira nota.`);
};