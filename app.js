// função que verifica a porcentagem da comissão
function verificaComissao(venda) {

    if (venda <= 5000) {
        return 0.05;
    }

    else if (venda <= 10000) {
        return 0.07;
    }

    else {
        return 0.10;
    }
}

// função que calcula a comissão
function calculaComissao(venda) {

    let porcentagem = verificaComissao(venda);

    let comissao = venda * porcentagem;

    return comissao;
}


// valor da venda
let valorVenda = 8000;

// calcula comissão
let valorComissao = calculaComissao(valorVenda);

// mostra resultados
console.log("Valor da venda: R$" + valorVenda);

console.log("Valor da comissão: R$" + valorComissao);