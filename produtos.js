/* =========================================================================
   ESTE É O ÚNICO ARQUIVO QUE VOCÊ PRECISA EDITAR
   ========================================================================= */

const CONFIG = {
  nomeLoja: "Balaio",

  // Seu WhatsApp com código do país e DDD, só números. Ex.: "5563999998888"
  whatsapp: "",

  // Onde você está / como entrega (aparece no rodapé)
  entrega: "Retirada em mãos ou envio a combinar.",

  // Imagem do cabeçalho. Para usar uma foto sua: coloque em fotos/ e troque o caminho.
  capa: "fotos/capa.svg",

  // Seção "Sobre mim". Campos vazios não aparecem no site.
  sobre: {
    foto: "",        // ex.: "fotos/eu.jpg"
    nome: "[Seu nome]",
    texto: "[Conte em poucas linhas há quanto tempo você escala, onde costuma escalar e por que está vendendo.]",
    cidade: "[Sua cidade e estado]",
    procedencia: "[Onde os equipamentos foram comprados, como foram guardados e se há nota fiscal.]",
    instagram: "gil.pereiras",   // só o usuário, sem @
  },

  // Mude para false quando trocar os itens de exemplo pelos seus
  modoExemplo: true,
};

/*
  Cada item:
    id        -> identificador único, sem espaços
    nome      -> nome do equipamento
    categoria -> vira um botão de filtro automaticamente
    estado    -> "novo" ou "usado"
    preco     -> número, em reais (sem "R$")
    descricao -> texto livre
    detalhes  -> pares "rótulo": "valor" (tamanho, ano de fabricação, uso...)
    fotos     -> ex.: ["fotos/corda-1.jpg", "fotos/corda-2.jpg"]  (vazio = desenho)
    vendido   -> true para mostrar como vendido
*/
const PRODUTOS = [
  {
    id: "sapatilha-1",
    nome: "Sapatilha de escalada",
    categoria: "Sapatilhas",
    estado: "usado",
    preco: 250,
    descricao: "Exemplo: solado com boa borracha, sem furos.",
    detalhes: { Tamanho: "39 BR", Uso: "cerca de 1 ano", "Procedência": "Exemplo: loja e ano da compra" },
    fotos: [],
    vendido: false,
  },
  {
    id: "cadeirinha-1",
    nome: "Cadeirinha ajustável",
    categoria: "Cadeirinhas",
    estado: "novo",
    preco: 320,
    descricao: "Exemplo: nunca usada, com etiqueta.",
    detalhes: { Tamanho: "M", "Ano de fabricação": "2025" },
    fotos: [],
    vendido: false,
  },
  {
    id: "corda-1",
    nome: "Corda dinâmica 60 m",
    categoria: "Cordas",
    estado: "usado",
    preco: 450,
    descricao: "Exemplo: guardada em local seco, sem contato com químicos.",
    detalhes: { "Diâmetro": "9,8 mm", "Ano de fabricação": "2023", Uso: "poucos finais de semana" },
    fotos: [],
    vendido: false,
  },
  {
    id: "mosquetao-1",
    nome: "Kit 6 costuras",
    categoria: "Mosquetões e costuras",
    estado: "novo",
    preco: 540,
    descricao: "Exemplo: kit lacrado.",
    detalhes: { Quantidade: "6 unidades", "Ano de fabricação": "2025" },
    fotos: [],
    vendido: false,
  },
  {
    id: "capacete-1",
    nome: "Capacete",
    categoria: "Capacetes",
    estado: "novo",
    preco: 280,
    descricao: "Exemplo: na caixa.",
    detalhes: { Tamanho: "54–61 cm" },
    fotos: [],
    vendido: false,
  },
  {
    id: "freio-1",
    nome: "Freio assegurador",
    categoria: "Freios",
    estado: "usado",
    preco: 120,
    descricao: "Exemplo: marcas leves de uso.",
    detalhes: { "Compatível com": "cordas de 8,5 a 10,5 mm" },
    fotos: [],
    vendido: true,
  },
];
