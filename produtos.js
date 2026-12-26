/* =========================================================================
   ESTE É O ÚNICO ARQUIVO QUE VOCÊ PRECISA EDITAR
   ========================================================================= */

const CONFIG = {
  nomeLoja: "Balaio",

  // Seu WhatsApp com código do país e DDD, só números. Ex.: "5563999998888"
  whatsapp: "5563991337665",

  // Onde você está / como entrega (aparece no rodapé)
  entrega: "Retirada em mãos ou envio a combinar.",

  // Imagem do cabeçalho. Para usar uma foto sua: coloque em fotos/ e troque o caminho.
  capa: "fotos/capa.jpg",
  creditoCapa: "Foto: Bruno Schmidt", // aparece no canto do cabeçalho

  // Seção "Sobre mim". Campos vazios não aparecem no site.
  sobre: {
    foto: "fotos/eu.jpg",
    nome: "Gil Pereira",
    texto: "Sou escalador montanhista desde 2008. Nasci na Pampa, mas fui adotado pelo Cerrado e hoje atuo como condutor ambiental local no Jalapão, com foco no turismo de base comunitária e educação ao ar livre. Hoje eu sou guia de turismo nacional e Mercosul, formado como educador ao ar livre pela Outward Bound Brasil, consultor júnior em turismo de natureza, acadêmico de Engenharia Ambiental na UFT, onde também faço comunicação ambiental em um podcast, e sou também voluntário em Unidades de Conservação, desde 2015. Tenho certificação Wilderness First Responder (primeiros socorros avançados em ambientes naturais) e sou Leave No Trace Master Educator (atual L2 Instructor). Minha paixão é transformar a vida das pessoas, sendo a natureza a força motriz deste processo, sempre de forma ética, segura e inspiradora.",
    cidade: "Taquaruçu, TO",
    procedencia: "Alguns caminhos precisam de uma pausa, e os meus planos de trabalhar com turismo de aventura no estado do Tocantins precisaram ficar temporariamente em segundo plano. Por isso, decidi colocar à venda alguns equipamentos que fizeram parte desse plano. Alguns nunca foram usados (adquiridos em Genebra), outros já viveram boas histórias e seguem em boas condições de uso. Quero que estes equipamentos encontrem pessoas que façam bom uso deles, levando-os para novas montanhas, conquistas e aventuras.",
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
    destaque  -> true para aparecer como banner, acima dos demais
    precoAnterior -> preço antigo, em reais. Se for maior que "preco",
                     aparece riscado em cima do preço atual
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
