console.log("O meu catálogo");

console.log("JavaScript carregado com sucesso.");

const nomeLoja = "Sophie's Gallery";


// ETAPA 1 —DADOS DOS PRODUTOS

// Dados de Chaveiro Genshin Impact
const nomeGenshin = "Chaveiro Genshin Impact";
const precoGenshin = 560;
const stockGenshin = 10;

let quantidadeGenshin = 1;


// Dados poster Tsaritsa
const nomePoster = "Poster Tsaritsa";
const precoPoster = 3000;
const stockPoster = 5;


// Dados Chaveiro 1 personagem
const nomePersonagem = "Chaveiro 1 Personagem";
const precoPersonagem = 1500;
const stockPersonagem = 8;

let quantidadePersonagem = 1;

// Dados Poster 1 personagem
const nomePosterPersonagem = "Poster 1 Personagem";
const precoPosterPersonagem = 4500;
const stockPosterPersonagem = 3;

//ETAPA 2 —CÁLCULOS DA ENCOMENDA

// Chaveiro Genshin Impact
let subtotalGenshin = precoGenshin * quantidadeGenshin; 

let stockSuficienteGenshin = quantidadeGenshin <= stockGenshin;

let saldoGenshin = stockGenshin - quantidadeGenshin;


// Chaveiro 1 personagem
let subtotalPersonagem = precoPersonagem * quantidadePersonagem;

let stocksuficientePersonagem = quantidadePersonagem <= stockPersonagem;

let saldoPersonagem = stockPersonagem - quantidadePersonagem;

// Valor total encomenda
let valortotal = subtotalGenshin + subtotalPersonagem; 

// ETAPA 3 —PROPOSTAS DE COMPRA

// Primeira proposta - Pack Snezhnaya (chaveiro + poster)

let valorPackSnezhnaya = precoGenshin + precoPoster; 

// Segunda proposta - Pack Pack A-Tua-Personagem-Aqui (chaveiro + poster)

let valorPackPersonagem = precoPersonagem + precoPosterPersonagem;

// Diferença entre os dois totais 

let diferenca = valorPackSnezhnaya - valorPackPersonagem;

// Determinar se a primeira proposta é mais económica que a segunda proposta

let maisEconomica = valorPackSnezhnaya < valorPackPersonagem;

// Determinar se as duas propostas tèm o mesmo preço

let mesmoPreco = valorPackPersonagem === valorPackSnezhnaya;

//ETAPA 4 —APRESENTAÇÃO NA CONSOLA

//Produtos
console.log("Produto:", nomeGenshin);
console.log("Preço:", precoGenshin / 100);
console.log("Quantidade:", quantidadeGenshin);
console.log("Stock disponivel:", stockGenshin);

console.log("Produto:", nomePoster);
console.log("Preço:", precoPoster / 100);
console.log("Stock disponivel:", stockPoster);

console.log("Produto:", nomePersonagem);
console.log("Preço:", precoPersonagem / 100);
console.log("Quantidade:", quantidadePersonagem);
console.log("Stock disponivel:", stockPersonagem);

console.log("Produto:", nomePosterPersonagem);
console.log("Preço:", precoPosterPersonagem / 100);
console.log("Stock disponivel:", stockPosterPersonagem);



//Encomenda

console.log("Subtotal:", subtotalGenshin / 100);
console.log("Total unidades:", quantidadeGenshin);
console.log("Verificação de stock:", stockSuficienteGenshin);

console.log("Subtotal:", subtotalPersonagem / 100);
console.log("Total unidades:", quantidadePersonagem);
console.log("Verificação de stock:", stocksuficientePersonagem);


console.log("Total encomenda:", valortotal / 100);



//Campanha

console.log("Total: ", valorPackSnezhnaya / 100);
console.log("Total: ", valorPackPersonagem / 100);

console.log("Diferença entre propostas: ", Math.abs(diferenca) / 100);

console.log("Proposta mais económica: ", maisEconomica);
console.log("Têm o mesmo preço?: ", mesmoPreco);












