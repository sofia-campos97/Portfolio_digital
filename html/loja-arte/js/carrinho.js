console.log("Carrinho da", nomeLoja);


const elementoprecoGenshin =
    document.querySelector("#preco-genshin");
elementoprecoGenshin.textContent =
    (precoGenshin / 100)
        .toFixed(2)
        .replace(".", ",") + "€";

const elementoquantidadeGenshin =
    document.querySelector("#quantidade-genshin");
elementoquantidadeGenshin.textContent =
    (quantidadeGenshin)
        .toFixed(2)
        .replace(".", ",") + "€";

