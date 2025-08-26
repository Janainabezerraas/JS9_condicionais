const leia = require('readline-sync');
let nome = leia.question("Digite o nome do doador: ");
let idade = leia.questionInt("Digite a idade do doador: ");
let primeiraDoacao = leia.question("Primeira doacao de sangue? ")

if (idade >= 18 && idade < 60){
    console.log(nome, "esta apto para doar sangue!")
}else if (idade < 18){
    console.log(nome, "nao esta apto para doar sangue!")
}

if (idade >= 60 && idade <= 69 && primeiraDoacao == "false"){
    console.log(nome, "esta apto para doar sangue!")
}else if (idade >= 60 && idade <= 69 && primeiraDoacao == "true"){
    console.log(nome, "nao esta apto para doar sangue!")
}