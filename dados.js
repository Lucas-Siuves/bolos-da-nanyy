// ============================================================
//  EDITE AQUI: é o único arquivo que você precisa mexer no dia a dia
// ============================================================

const CONFIG = {
  nome: "Bolos da Nanyy",                    // nome da confeitaria
  slogan: "Tradição há 20 anos em Belo Horizonte",
  whatsapp: "5531996926333",                 // 55 + DDD + número, só dígitos
  instagram: "https://instagram.com/bolosnanyy",
  cidade: "Belo Horizonte - MG",
  horario: "Encomendas com antecedência. Chame no WhatsApp para confirmar a data.",
};

// Cada bolo aparece no carrossel. As fotos ficam na pasta "img".
// "pos" (opcional) ajusta o enquadramento da foto, ex.: "center 12%".
const BOLOS = [
  { nome: "Bolo Naruto",       foto: "img/naruto.jpg",       emoji: "🍥" },
  { nome: "Bolo Cruzeiro",     foto: "img/cruzeiro.jpg",     emoji: "⚽" },
  { nome: "Bolo Galo",         foto: "img/galo.jpg",         emoji: "🐓", pos: "center 12%" },
  { nome: "Bolo Homem-Aranha", foto: "img/homem-aranha.jpg", emoji: "🕷️" },
  { nome: "Bolo de Natal",     foto: "img/natal.jpg",        emoji: "🎄" },
  { nome: "Bolo Borboletas",   foto: "img/borboletas.jpg",   emoji: "🦋" },
  { nome: "Bolo com Rosas",    foto: "img/rosas.jpg",        emoji: "🌹" },
  { nome: "Bolo Flores Amarelas",   foto: "img/flores-amarelas.jpg",   emoji: "🌼" },
  { nome: "Bolo Moana",             foto: "img/moana.jpg",             emoji: "🌺" },
  { nome: "Bolo Baby Looney Tunes", foto: "img/baby-looney-tunes.jpg", emoji: "🐰" },
];

// Fotos do topo da página (precisam existir em BOLOS acima)
const DESTAQUES = ["img/rosas.jpg", "img/cruzeiro.jpg", "img/borboletas.jpg"];

// Tabela de valores e tamanhos
const PRECOS = [
  { item: "15x10 cm", preco: "R$ 150,00", obs: "Até 10 fatias" },
  { item: "18x10 cm", preco: "R$ 180,00", obs: "Até 20 fatias" },
  { item: "20x10 cm", preco: "R$ 220,00", obs: "Até 25 fatias" },
  { item: "22x10 cm", preco: "R$ 250,00", obs: "Até 28 fatias" },
  { item: "24x10 cm", preco: "R$ 280,00", obs: "Até 35 fatias" },
  { item: "26x10 cm", preco: "R$ 300,00", obs: "Até 40 fatias" },
  { item: "28x10 cm", preco: "R$ 330,00", obs: "Até 50 fatias" },
  { item: "30x10 cm", preco: "R$ 390,00", obs: "Até 80 fatias" },
  { item: "35x10 cm", preco: "R$ 490,00", obs: "Até 120 fatias" },
];

const RECHEIOS = {
  simples: [
    "Mousse de Ninho", "Ninho com Morango", "Mousse de Limão", "Mousse de Maracujá",
    "Doce de leite c/ ameixa", "Ameixa", "Abacaxi com nozes", "Doce de leite c/ abacaxi",
    "Prestígio", "Brigadeiro", "Castanhas", "Sensação",
    "Chocolate", "Banana", "Flocos",
  ],
  especiais: "Nozes, Nutella e recheio tipo Rafaello (consultar valor)",
  nota: "E muitos outros sabores...",
};
