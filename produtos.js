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

  // true mostra o aviso de "itens de exemplo"
  modoExemplo: false,
};

/*
  Cada item:
    id        -> identificador único, sem espaços
    nome      -> nome do equipamento
    categoria -> vira um botão de filtro automaticamente
    estado    -> "novo", "usado" ou "" (não mostra o selo)
    quantidade -> unidades iguais disponíveis
    preco     -> número, em reais, por unidade (sem "R$"); 0 = "a combinar"
    descricao -> texto livre
    detalhes  -> pares "rótulo": "valor" (tamanho, ano de fabricação, uso...)
    fotos     -> ex.: ["fotos/corda-1.jpg", "fotos/corda-2.jpg"]  (vazio = desenho)
    vendido   -> true para mostrar como vendido
    destaque  -> true para aparecer como banner, acima dos demais
    fotoDestaque -> foto em pé (4:5) só para o banner (opcional)
    precoAnterior -> preço antigo, em reais. Se for maior que "preco",
                     aparece riscado em cima do preço atual
*/
const PRODUTOS = [
  {"id": "kid-comfort-3", "nome": "Baby Carrier Deuter Kid Comfort 3", "categoria": "Mochilas", "estado": "usado", "preco": 1600, "precoAnterior": 1750, "quantidade": 1, "descricao": "Baby Carrier Deuter Kid Comfort 3, perfeita para passeios com crianças, garantindo conforto, segurança e praticidade desde os primeiros anos.\n\nSegundo dono, seminova, extremamente conservada e totalmente ajustável para o adulto e para a criança. Sempre usada com cuidado e armazenada conforme recomendações do fabricante.\n\nA mochila é robusta, confortável e reconhecida mundialmente pela qualidade da marca alemã Deuter — referência em equipamentos outdoor. Acompanha cobertura para proteção solar, perfeito para dias de passeio ao ar livre.\n\nMotivo da venda: meu filho cresceu e não utilizamos mais.\nEstado geral: em perfeito estado de conservação (o elástico de um dos bolsos laterais apresenta desgaste natural pelo uso, mas não compromete a funcionalidade).\n\nCaracterísticas principais:\n✔️ Estrutura reforçada em alumínio\n✔️ Suportes acolchoados para a criança\n✔️ Ajustes ergonômicos\n✔️ Estribos reguláveis\n✔️ Cinto de segurança de 5 pontos\n✔️ Bolsos para acessórios\n✔️ Apoio firme para descanso no chão\n✔️ Toldo de proteção solar\n✔️ Compartimento para mochila de hidratação", "detalhes": {"Marca": "Deuter", "Peso": "3,5 kg", "Capacidade": "para crianças com até 18 kg", "Capacidade total": "22 kg"}, "fotos": ["fotos/kid-comfort-1.jpg", "fotos/kid-comfort-2.jpg", "fotos/kid-comfort-3.jpg", "fotos/kid-comfort-4.jpg", "fotos/kid-comfort-5.jpg", "fotos/kid-comfort-6.jpg"], "vendido": false, "destaque": true, "fotoDestaque": "fotos/kid-comfort-destaque.jpg"},
  {"id": "drago", "nome": "Sapatilha Scarpa Drago 43 EU", "categoria": "Sapatilhas", "estado": "novo", "preco": 850, "quantidade": 1, "descricao": "", "detalhes": {"Marca": "Scarpa", "Tamanho": "43 EU"}, "fotos": ["fotos/drago.jpg"], "vendido": false},
  {"id": "energy", "nome": "Cadeirinha Camp Energy L", "categoria": "Cadeirinhas", "estado": "novo", "preco": 300, "quantidade": 1, "descricao": "", "detalhes": {"Marca": "Camp", "Tamanho": "L"}, "fotos": ["fotos/energy.jpg"], "vendido": false},
  {"id": "vibora", "nome": "Cadeirinha Conquista Víbora M", "categoria": "Cadeirinhas", "estado": "novo", "preco": 250, "quantidade": 2, "descricao": "", "detalhes": {"Marca": "Conquista", "Tamanho": "M"}, "fotos": ["fotos/vibora.jpg"], "vendido": false},
  {"id": "reverso", "nome": "Freio Petzl Reverso 4", "categoria": "Freios e descensores", "estado": "novo", "preco": 230, "quantidade": 4, "descricao": "", "detalhes": {"Marca": "Petzl"}, "fotos": ["fotos/reverso.jpg"], "vendido": false},
  {"id": "freio-8", "nome": "Freio oito Camp 25 kN", "categoria": "Freios e descensores", "estado": "novo", "preco": 80, "quantidade": 3, "descricao": "", "detalhes": {"Marca": "Camp", "Resistência": "25 kN"}, "fotos": ["fotos/freio-8.jpg"], "vendido": false},
  {"id": "ok-triact", "nome": "Mosquetão Petzl OK Triact-Lock", "categoria": "Mosquetões", "estado": "novo", "preco": 140, "quantidade": 3, "descricao": "", "detalhes": {"Marca": "Petzl", "Trava": "automática (Triact-Lock)"}, "fotos": ["fotos/ok-triact.jpg"], "vendido": false},
  {"id": "smd", "nome": "Mosquetão Petzl Sm'D", "categoria": "Mosquetões", "estado": "novo", "preco": 130, "quantidade": 1, "descricao": "", "detalhes": {"Marca": "Petzl", "Trava": "rosca"}, "fotos": ["fotos/smd.jpg"], "vendido": false},
  {"id": "spirit", "nome": "Mosquetão Petzl Spirit", "categoria": "Mosquetões", "estado": "novo", "preco": 120, "quantidade": 2, "descricao": "", "detalhes": {"Marca": "Petzl", "Trava": "rosca"}, "fotos": ["fotos/spirit.jpg"], "vendido": false},
  {"id": "be-link-bi-matic", "nome": "Mosquetão Beal Be Link Bi Matic", "categoria": "Mosquetões", "estado": "novo", "preco": 120, "quantidade": 8, "descricao": "", "detalhes": {"Marca": "Beal", "Trava": "automática"}, "fotos": ["fotos/be-link-bi-matic.jpg"], "vendido": false},
  {"id": "be-lock", "nome": "Mosquetão Beal Be Lock", "categoria": "Mosquetões", "estado": "novo", "preco": 100, "quantidade": 4, "descricao": "", "detalhes": {"Marca": "Beal", "Trava": "rosca"}, "fotos": ["fotos/be-lock.jpg"], "vendido": false},
  {"id": "be-safe", "nome": "Mosquetão Beal Be Safe verde", "categoria": "Mosquetões", "estado": "novo", "preco": 100, "quantidade": 4, "descricao": "", "detalhes": {"Marca": "Beal", "Trava": "rosca"}, "fotos": ["fotos/be-safe.jpg"], "vendido": false},
  {"id": "be-link", "nome": "Mosquetão Beal Be Link", "categoria": "Mosquetões", "estado": "novo", "preco": 80, "quantidade": 5, "descricao": "", "detalhes": {"Marca": "Beal", "Trava": "rosca"}, "fotos": ["fotos/be-link.jpg"], "vendido": false},
  {"id": "be-quick", "nome": "Mosquetão Beal Be Quick D", "categoria": "Mosquetões", "estado": "novo", "preco": 80, "quantidade": 6, "descricao": "", "detalhes": {"Marca": "Beal", "Trava": "rosca"}, "fotos": ["fotos/be-quick.jpg"], "vendido": false},
  {"id": "litewire", "nome": "Mosquetão Black Diamond Litewire", "categoria": "Mosquetões", "estado": "novo", "preco": 80, "quantidade": 2, "descricao": "", "detalhes": {"Marca": "Black Diamond"}, "fotos": ["fotos/litewire.jpg"], "vendido": false},
  {"id": "hot-g3", "nome": "Mosquetão Salewa Hot G3", "categoria": "Mosquetões", "estado": "novo", "preco": 80, "quantidade": 2, "descricao": "", "detalhes": {"Marca": "Salewa", "Trava": "rosca"}, "fotos": ["fotos/hot-g3.jpg"], "vendido": false},
  {"id": "oval-aco", "nome": "Mosquetão oval de aço Steelflex", "categoria": "Mosquetões", "estado": "novo", "preco": 35, "quantidade": 20, "descricao": "", "detalhes": {"Marca": "Steelflex", "Material": "aço", "Trava": "rosca"}, "fotos": ["fotos/oval-aco.jpg"], "vendido": false},
  {"id": "fita-120", "nome": "Fita anel Beal Dyneema 10 mm x 120 cm", "categoria": "Fitas", "estado": "novo", "preco": 120, "quantidade": 5, "descricao": "", "detalhes": {"Marca": "Beal", "Largura": "10 mm", "Comprimento": "120 cm", "Fabricação na etiqueta": "02/2021"}, "fotos": ["fotos/fita-120.jpg"], "vendido": false},
  {"id": "fita-60", "nome": "Fita anel Beal Dyneema 10 mm x 60 cm", "categoria": "Fitas", "estado": "novo", "preco": 80, "quantidade": 3, "descricao": "", "detalhes": {"Marca": "Beal", "Largura": "10 mm", "Comprimento": "60 cm", "Fabricação na etiqueta": "06/2019"}, "fotos": ["fotos/fita-60.jpg"], "vendido": false},
  {"id": "saco-magnesio", "nome": "Saco de magnésio Conquista React", "categoria": "Acessórios", "estado": "novo", "preco": 30, "quantidade": 1, "descricao": "", "detalhes": {"Marca": "Conquista"}, "fotos": ["fotos/saco-magnesio.jpg"], "vendido": false},
  {"id": "grigri2", "nome": "Freio Petzl Grigri 2", "categoria": "Freios e descensores", "estado": "novo", "preco": 600, "quantidade": 1, "descricao": "", "detalhes": {"Marca": "Petzl"}, "fotos": ["fotos/grigri.jpg"], "vendido": false},
  {"id": "belay-glass", "nome": "Óculos de asseguração Y&Y Classic", "categoria": "Acessórios", "estado": "novo", "preco": 500, "quantidade": 1, "descricao": "", "detalhes": {"Marca": "Y&Y"}, "fotos": ["fotos/oculos.jpg"], "vendido": false},
  {"id": "polia-dupla", "nome": "Polia dupla oscilante Task 36 kN", "categoria": "Polias", "estado": "novo", "preco": 200, "quantidade": 8, "descricao": "", "detalhes": {"Marca": "Task", "Resistência": "36 kN", "Corda": "até 13 mm"}, "fotos": ["fotos/polia-dupla.jpg"], "vendido": false},
  {"id": "chalk-azul", "nome": "Saco de magnésio Black Diamond azul", "categoria": "Acessórios", "estado": "novo", "preco": 125, "quantidade": 1, "descricao": "", "detalhes": {"Marca": "Black Diamond"}, "fotos": ["fotos/saco-azul.jpg"], "vendido": false},
  {"id": "polia-fixa", "nome": "Polia fixa de alumínio USANG 22 kN", "categoria": "Polias", "estado": "novo", "preco": 85, "quantidade": 7, "descricao": "", "detalhes": {"Marca": "USANG", "Resistência": "22 kN", "Corda": "até 13 mm"}, "fotos": ["fotos/polia-fixa.jpg"], "vendido": false},
  {"id": "phantom", "nome": "Mosquetão Mammut Phantom", "categoria": "Mosquetões", "estado": "novo", "preco": 55, "quantidade": 1, "descricao": "", "detalhes": {"Marca": "Mammut"}, "fotos": ["fotos/phantom.jpg"], "vendido": false},
  {"id": "livro-escale-melhor", "nome": "Livro Escale Melhor e com Mais Segurança (4ª edição)", "categoria": "Livros", "estado": "usado", "preco": 50, "quantidade": 1, "descricao": "Imagem ilustrativa: a capa mostrada é da 5ª edição. O exemplar à venda é da 4ª edição.", "detalhes": {"Edição": "4ª"}, "fotos": ["fotos/livro-escale-melhor.jpg"], "vendido": false},
];
