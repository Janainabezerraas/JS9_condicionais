const leia = require('readline-sync');
let produto, quantidade, nomeProduto, valor, preco;
produto = leia.questionInt();
quantidade = leia.questionInt();

switch (produto){
    case 1:
        nomeProduto = "Cachorro Quente";
        valor = 10.00;
        preco = valor * quantidade;
        console.log("Produto:", nomeProduto);
        console.log("Valor total:" , preco.toLocaleString('pt-BR', { style: "currency", currency:'BRL' }));
        break;

    case 2:
        nomeProduto = "X-Salada";
        valor = 15.00;
        preco = valor * quantidade;
        console.log("Produto:", nomeProduto);
        console.log("Valor total:" , preco.toLocaleString('pt-BR', { style: "currency", currency:'BRL' }));
        break;

    case 3:
        nomeProduto = "X-Bacon";
        valor = 18.00;
        preco = valor * quantidade;
        console.log("Produto:", nomeProduto);
        console.log("Valor total:" , preco.toLocaleString('pt-BR', { style: "currency", currency:'BRL' }));
        break;

    case 4:
        nomeProduto = "Bauru";
        valor = 12.00;
        preco = valor * quantidade;
        console.log("Produto:", nomeProduto);
        console.log("Valor total:" , preco.toLocaleString('pt-BR', { style: "currency", currency:'BRL' }));
        break;

    case 5:
        nomeProduto = "Refrigerante";
        valor = 8.00;
        preco = valor * quantidade;
        console.log("Produto:", nomeProduto);
        console.log("Valor total:" , preco.toLocaleString('pt-BR', { style: "currency", currency:'BRL' }));
        break;

    case 6:
        nomeProduto = "Suco de laranja";
        valor = 13.00;
        preco = valor * quantidade;
        console.log("Produto:", nomeProduto);
        console.log("Valor total:" , preco.toLocaleString('pt-BR', { style: "currency", currency:'BRL' }));
        break;

    default:
        console.log("Opção invalida!");
}