const leia = require('readline-sync');
let numA = leia.questionInt("Digite o numero: ");
let numB = leia.questionInt("Digite o numero: ");
let numC = leia.questionInt("Digite o numero: ");
let soma = (numA + numB);

if (numA + numB > numC) {
    console.log(numA, "+", numB, "=", soma, ">", numC);
    console.log("A soma de A + B e maior que C");
} else if (numA + numB < numC) {
    console.log(numA, "+", numB, "=", soma, "<", numC);
    console.log("A soma de A + B e menor que C");
} else {
    console.log(numA, "+", numB, "=", soma, "=", numC);
    console.log("A soma de A + B e igual a C");
}