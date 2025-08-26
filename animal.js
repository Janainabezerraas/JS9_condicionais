const leia = require('readline-sync');
let primeiraPalavra, segundaPalavra, terceiraPalavra;
primeiraPalavra = leia.question();
segundaPalavra = leia.question();
terceiraPalavra = leia.question();

if (primeiraPalavra == "vertebrado"){
    if (segundaPalavra == "ave") {
        if (terceiraPalavra == "carnivoro"){
            console.log("Aguia");
        } else if (terceiraPalavra == "onivoro"){
            console.log("Pomba");
        }
    }else if (segundaPalavra == "mamifero"){
        if (terceiraPalavra == "onivoro") {
            console.log("Homem");
        } else if (terceiraPalavra == "herbivoro"){
            console.log("Vaca");
        }
    }
} else if (primeiraPalavra == "invertebrado"){
    if (segundaPalavra == "inseto"){
        if (terceiraPalavra == "hematofago"){
            console.log("Pulga");
        } else if (terceiraPalavra == "herbivoro"){
            console.log("Lagarta");
        }
    }else if (segundaPalavra == "anelideo"){
        if (terceiraPalavra == "hematofago"){
            console.log("Sanguessuga");
        } else if (terceiraPalavra == "onivoro"){
            console.log("Minhoca");
        }
    }
}