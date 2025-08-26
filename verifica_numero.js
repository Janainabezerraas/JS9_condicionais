const leia = require('readline-sync');
let numA = leia.questionInt("Digite um numero: ");
let paridade;
let sinal;

if (numA % 2 == 0){
    paridade = "par";
} else {
    paridade = "impar";
}

if (numA >= 0){
    sinal = "positivo";
} else {
    sinal = "negativo"
}


console.log("O numero", numA, "é", paridade, "e",sinal);