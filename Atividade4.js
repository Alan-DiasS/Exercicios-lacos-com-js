import readline from "readline-sync";

function checarAnimail() {
    console.log("---Checagem de Animal---");

    const dieta = readline.question("Digite a dieta do animal (carnivoro, onivoro, herbivoro, hematofago): ").toLowerCase();
    const tipo = readline.question("Digite o tipo do animal (ave, mamifero, inseto, anelideo): ").toLowerCase();
    const categoria = readline.question("Digite a categoria do animal (vertebrado, invertebrado): ").toLowerCase();

    let animalEcontrado = false;
    
    if (dieta === "carnivoro" && tipo === "ave" && categoria === "vertebrado") {
        console.log("O animal é uma Águia");
        animalEcontrado = true;
    } else if (dieta === "onivoro" && tipo === "ave" && categoria === "vertebrado") {
        console.log("O animal é uma pomba");
            animalEcontrado = true;
    }else if (dieta === "onivoro" && tipo === "mamifero" && categoria === "vertebrado") {
        console.log("O animal é o homem");
            animalEcontrado = true;
    } else if (dieta === "herbivoro" && tipo === "mamifero" && categoria === "vertebrado") {
        console.log("O animal é a vaca");
            animalEcontrado = true;
    } else if (dieta === "hematofago" && tipo === "inseto" && categoria === "invertebrado") {
        console.log("O animal é a pulga");
            animalEcontrado = true;
    } else if (dieta === "herbivoro" && tipo === "inseto" && categoria === "invertebrado") {
        console.log("O animal é a lagarta");
            animalEcontrado = true;
    } else if (dieta === "hematofago" && tipo === "anelideo" && categoria === "invertebrado") {
        console.log("O animal é a sanguessuga");
            animalEcontrado = true;
    } else if (dieta === "onivoro" && tipo === "anelideo" && categoria === "invertebrado") {
        console.log("O animal é a minhoca");
            animalEcontrado = true;
    }

    if (!animalEcontrado) {
        console.log("Animal não encontrado com as características fornecidas.");
    }
};
checarAnimail();