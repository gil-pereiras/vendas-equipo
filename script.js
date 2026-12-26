const $ = (s) => document.querySelector(s);
const reais = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const semMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Mochila: guardada no navegador do visitante
const CHAVE = "mochila-escalada";
let salva = [];
try { salva = JSON.parse(localStorage.getItem(CHAVE)) || []; } catch {}
const disponivel = (id) => PRODUTOS.some((p) => p.id === id && !p.vendido);
const estoque = (id) => PRODUTOS.find((p) => p.id === id)?.quantidade || 1;
// id -> quantidade escolhida
const mochila = new Map((Array.isArray(salva) ? salva : [])
  .filter((i) => Array.isArray(i) && disponivel(i[0]) && i[1] >= 1)
  .map(([id, n]) => [id, Math.min(Math.floor(n), estoque(id))]));

// Desenhos usados enquanto o item não tem foto
const DESENHOS = {
  "Sapatilhas": '<path d="M18 62c14-2 24-18 34-22l12 10c10 8 26 8 34 16 2 8-4 12-14 12H30c-9 0-14-6-12-16z"/><path d="M50 48l8-6m0 12 8-6"/>',
  "Cadeirinhas": '<path d="M30 30h60v12H30z"/><ellipse cx="44" cy="68" rx="14" ry="18"/><ellipse cx="76" cy="68" rx="14" ry="18"/><path d="M60 42v18"/>',
  "Acessórios": '<ellipse cx="60" cy="50" rx="32" ry="28"/><ellipse cx="60" cy="50" rx="24" ry="20"/><ellipse cx="60" cy="50" rx="16" ry="12"/><path d="M84 68c8 8 2 16 14 16"/>',
  "Mosquetões": '<rect x="46" y="10" width="28" height="30" rx="13"/><path d="M60 40v20"/><rect x="46" y="60" width="28" height="30" rx="13"/>',
  "Polias": '<circle cx="60" cy="52" r="24"/><circle cx="60" cy="52" r="5"/><path d="M60 28V10M36 52v36m48-36v36"/>',
  "Capacetes": '<path d="M24 62c0-48 72-48 72 0z"/><path d="M20 62h80M34 62l12 20h28l12-20M48 34l-6 14m30-14 6 14"/>',
  "Freios e descensores": '<rect x="40" y="20" width="40" height="48" rx="10"/><path d="M52 30v24M68 30v24M46 68c0 26 28 26 28 0"/>',
  padrao: '<path d="M14 80 48 24l16 26 10-14 32 44z"/>',
};

function imagem(p, i = 0) {
  if (p.fotos?.[i]) return `<img class="imagem" src="${esc(p.fotos[i])}" alt="${esc(p.nome)}" loading="lazy">`;
  return `<svg class="imagem" viewBox="0 0 120 100" role="img" aria-label="Sem foto" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${DESENHOS[p.categoria] || DESENHOS.padrao}</svg>`;
}
const selo = (p) => p.vendido || p.estado ? `<span class="selo ${p.estado === "novo" ? "novo" : ""}">${p.vendido ? "Vendido" : esc(p.estado)}</span>` : "";
const unidades = (p) => p.quantidade > 1 && !p.vendido ? `<span class="unidades">cada · ${p.quantidade} disponíveis</span>` : "";
const rotulo = (p) => p.vendido ? "Vendido" : mochila.has(p.id) ? "Tirar da mochila" : "Colocar na mochila";
const botao = (p) => `<button type="button" class="botao ${mochila.has(p.id) ? "na-mochila" : ""}" data-alternar="${esc(p.id)}" ${p.vendido ? "disabled" : ""}>${rotulo(p)}</button>`;

// preço anterior riscado, só quando o preço baixou
const precos = (p) => `${p.precoAnterior > p.preco ? `<s class="preco-antigo" aria-label="Preço anterior: ${reais(p.precoAnterior)}">${reais(p.precoAnterior)}</s>` : ""}<span class="preco">${p.preco ? reais(p.preco) : "Preço a combinar"}</span>`;
const emDestaque = (p) => p.destaque && !p.vendido;

// Revelar ao rolar
const observador = new IntersectionObserver((entradas) => {
  entradas.filter((e) => e.isIntersecting).forEach((e, i) => {
    e.target.style.transitionDelay = `${i * 80}ms`;
    e.target.classList.add("visivel");
    // o atraso não pode valer para o hover depois
    setTimeout(() => (e.target.style.transitionDelay = ""), 600 + i * 80);
    observador.unobserve(e.target);
  });
}, { threshold: 0.12 });
const observar = (raiz) => raiz.querySelectorAll(".revelar:not(.visivel)").forEach((el) => observador.observe(el));

const filtro = { estado: "todos", categoria: "todas" };

function desenharFiltros() {
  const grupos = {
    estado: [["todos", "Todos"], ["novo", "Novos"], ["usado", "Usados"]],
    categoria: [["todas", "Todas as categorias"], ...[...new Set(PRODUTOS.map((p) => p.categoria))].map((c) => [c, c])],
  };
  for (const [nome, opcoes] of Object.entries(grupos)) {
    const el = $(`#filtro-${nome}`);
    el.innerHTML = opcoes.map(([v, t]) => `<button type="button" class="chip" data-valor="${esc(v)}" aria-pressed="${filtro[nome] === v}">${esc(t)}</button>`).join("");
    el.addEventListener("click", (e) => {
      const b = e.target.closest(".chip");
      if (!b) return;
      filtro[nome] = b.dataset.valor;
      el.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", c === b));
      desenharGrade();
    });
  }
}

// banner do item em destaque: foto, começo da descrição e principais dados
function banner(p) {
  const foto = p.fotoDestaque ? `<img class="imagem" src="${esc(p.fotoDestaque)}" alt="${esc(p.nome)}">` : imagem(p);
  const dados = Object.entries(p.detalhes || {}).filter(([k]) => k !== "Marca")
    .map(([k, v]) => `<li><span>${esc(k)}</span>${esc(v)}</li>`).join("");
  return `<p class="faixa">★ Destaque</p>
    <button type="button" class="ver" data-ver="${esc(p.id)}" aria-label="Ver fotos de ${esc(p.nome)}">${foto}</button>
    <div class="info">
      ${selo(p)}<h3>${esc(p.nome)}</h3>${precos(p)}${unidades(p)}
      ${p.descricao ? `<p class="resumo">${esc(p.descricao.replace(/\n+/g, " "))}</p>` : ""}
      ${dados ? `<ul class="dados">${dados}</ul>` : ""}
      <div class="acoes">${botao(p)}<button type="button" class="botao contorno" data-ver="${esc(p.id)}">Ver descrição e fotos</button></div>
    </div>`;
}

function desenharGrade() {
  const itens = PRODUTOS
    .filter((p) => (filtro.estado === "todos" || p.estado === filtro.estado) && (filtro.categoria === "todas" || p.categoria === filtro.categoria))
    .sort((a, b) => !!a.vendido - !!b.vendido || !!emDestaque(b) - !!emDestaque(a));
  $("#grade").innerHTML = itens.map((p) => `
    <article class="cartao revelar ${mochila.has(p.id) ? "selecionado" : ""} ${p.vendido ? "vendido" : ""} ${emDestaque(p) ? "destaque" : ""}" data-id="${esc(p.id)}">
      ${emDestaque(p) ? banner(p) : `
      <button type="button" class="ver" data-ver="${esc(p.id)}">
        ${imagem(p)}
        <span class="info">${selo(p)}<h3>${esc(p.nome)}</h3>${precos(p)}${unidades(p)}</span>
      </button>
      ${botao(p)}`}
    </article>`).join("");
  $("#vazio").hidden = itens.length > 0;
  observar($("#grade"));
}

function abrirItem(id) {
  const p = PRODUTOS.find((x) => x.id === id);
  const fotos = p.fotos?.length > 1
    ? `<div class="miniaturas">${p.fotos.map((_, i) => `<button type="button" data-foto="${i}" aria-pressed="${i === 0}" aria-label="Foto ${i + 1}">${imagem(p, i)}</button>`).join("")}</div>` : "";
  $("#item-conteudo").innerHTML = `
    <div id="foto-grande">${imagem(p)}</div>${fotos}
    <div class="corpo">
      ${selo(p)}<h2 id="item-nome">${esc(p.nome)}</h2>
      ${precos(p)}${unidades(p)}
      <p class="descricao">${esc(p.descricao || "")}</p>
      <dl>${Object.entries(p.detalhes || {}).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>
      ${botao(p)}
    </div>`;
  $("#item-conteudo").onclick = (e) => {
    const b = e.target.closest("[data-foto]");
    if (!b) return;
    $("#foto-grande").innerHTML = imagem(p, +b.dataset.foto);
    $("#item-conteudo").querySelectorAll("[data-foto]").forEach((m) => m.setAttribute("aria-pressed", m === b));
  };
  $("#modal-item").showModal();
}

const LIXEIRA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>';

const escolhidos = () => PRODUTOS.filter((p) => mochila.has(p.id));
const soma = () => escolhidos().reduce((t, p) => t + p.preco * mochila.get(p.id), 0);
const totalTexto = () => !escolhidos().some((p) => !p.preco) ? reais(soma()) : soma() ? `${reais(soma())} + a combinar` : "a combinar";
const passo = (p, d, sinal, texto, limite) => `<button type="button" data-quantidade="${esc(p.id)}" data-passo="${d}" aria-label="${texto} ${esc(p.nome)}" ${limite ? "disabled" : ""}>${sinal}</button>`;
const quantidade = (p) => {
  const n = mochila.get(p.id);
  return p.quantidade > 1 ? `<span class="qtd">${passo(p, -1, "−", "Menos um:", n <= 1)}<output>${n}</output>${passo(p, 1, "+", "Mais um:", n >= p.quantidade)}</span>` : "";
};

function atualizarMochila() {
  try { localStorage.setItem(CHAVE, JSON.stringify([...mochila])); } catch {}
  $("#abrir-mochila").hidden = mochila.size === 0;
  $("#contador").textContent = [...mochila.values()].reduce((t, n) => t + n, 0);
  $("#lista-mochila").innerHTML = escolhidos().map((p) => `<li><span>${esc(p.nome)}</span>${quantidade(p)}<strong>${p.preco ? reais(p.preco * mochila.get(p.id)) : "a combinar"}</strong><button type="button" class="remover" data-alternar="${esc(p.id)}" aria-label="Remover ${esc(p.nome)}" title="Remover">${LIXEIRA}</button></li>`).join("") || "<li>Sua mochila está vazia.</li>";
  $("#total").textContent = totalTexto();
  $("#finalizar").disabled = mochila.size === 0;
}

function alternar(id) {
  if (!disponivel(id)) return;
  mochila.has(id) ? mochila.delete(id) : mochila.set(id, 1);
  atualizarMochila();
  const p = PRODUTOS.find((x) => x.id === id);
  // atualiza sem redesenhar a grade, para não repetir a animação
  document.querySelectorAll(`[data-alternar="${CSS.escape(id)}"].botao`).forEach((b) => {
    b.textContent = rotulo(p);
    b.classList.toggle("na-mochila", mochila.has(id));
  });
  document.querySelector(`.cartao[data-id="${CSS.escape(id)}"]`)?.classList.toggle("selecionado", mochila.has(id));
  const c = $("#contador");
  c.classList.remove("pulo");
  void c.offsetWidth;
  c.classList.add("pulo");
}

function mudarQuantidade(id, d) {
  mochila.set(id, Math.max(1, Math.min(mochila.get(id) + d, estoque(id))));
  atualizarMochila();
  // a lista é redesenhada: devolve o foco ao botão usado
  const b = document.querySelector(`[data-quantidade="${CSS.escape(id)}"][data-passo="${d}"]`);
  (b.disabled ? b.parentElement.querySelector("button:enabled") : b)?.focus();
}

document.addEventListener("click", (e) => {
  const q = e.target.closest("[data-quantidade]");
  if (q) return mudarQuantidade(q.dataset.quantidade, +q.dataset.passo);
  const alvo = e.target.closest("[data-ver], [data-alternar], .fechar, dialog");
  if (!alvo) return;
  if (alvo.dataset.ver) abrirItem(alvo.dataset.ver);
  else if (alvo.dataset.alternar) alternar(alvo.dataset.alternar);
  else if (alvo.matches(".fechar")) alvo.closest("dialog").close();
  else if (e.target === alvo) alvo.close(); // clique fora da janela
});

$("#abrir-mochila").addEventListener("click", () => {
  $("#erro-whatsapp").hidden = true;
  $("#modal-mochila").showModal();
});

$("#finalizar").addEventListener("click", () => {
  const numero = CONFIG.whatsapp.replace(/\D/g, "");
  if (!numero) return ($("#erro-whatsapp").hidden = false);
  const linhas = escolhidos().map((p) => `• ${mochila.get(p.id)}x ${p.nome}${p.estado ? ` (${p.estado})` : ""} - ${p.preco ? reais(p.preco * mochila.get(p.id)) : "preço a combinar"}`);
  const texto = `Olá! Tenho interesse nestes itens:\n\n${linhas.join("\n")}\n\nTotal: ${totalTexto()}\n\nAinda estão disponíveis?`;
  window.open(`https://wa.me/${numero}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
});

function montarSobre() {
  const s = CONFIG.sobre || {};
  if (!s.nome && !s.texto) return $('a[href="#sobre"]').remove();
  $("#sobre").hidden = false;
  for (const campo of ["nome", "texto", "cidade", "procedencia"]) $(`#sobre-${campo}`).textContent = s[campo] || "";
  for (const campo of ["cidade", "procedencia"]) $(`#rotulo-${campo}`).hidden = !s[campo];
  $("#sobre-foto").innerHTML = s.foto
    ? `<img src="${esc(s.foto)}" alt="Foto de ${esc(s.nome)}">`
    : '<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true"><circle cx="50" cy="39" r="17"/><path d="M18 92c2-42 62-42 64 0z"/></svg>';
  if (s.instagram) {
    $("#sobre-instagram").href = `https://instagram.com/${encodeURIComponent(s.instagram.replace("@", ""))}`;
    $("#sobre-instagram").textContent = `@${s.instagram.replace("@", "")}`;
    $("#sobre-instagram").hidden = false;
  }
}

// Efeitos de rolagem
function aoRolar() {
  const y = scrollY;
  const max = document.documentElement.scrollHeight - innerHeight;
  $(".progresso").style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  $(".topo").classList.toggle("rolado", y > 40);
  // a mochila sobe junto com o rodapé, para não cobrir o texto
  const sobra = Math.max(0, innerHeight - $(".rodape").getBoundingClientRect().top);
  $("#abrir-mochila").style.translate = `0 ${-sobra}px`;
  if (CONFIG.capa && !semMovimento && y < innerHeight) {
    $("#capa").style.transform = `translateY(${y * 0.25}px)`;
  }
}
addEventListener("scroll", aoRolar, { passive: true });

document.querySelectorAll("[data-loja]").forEach((el) => (el.textContent = CONFIG.nomeLoja));
document.title = `${CONFIG.nomeLoja} | Equipamentos de escalada à venda`;
$("#entrega").textContent = CONFIG.entrega;
document.querySelector("#equipamentos .aviso-exemplo").hidden = !CONFIG.modoExemplo;
if (CONFIG.capa) $("#capa").src = CONFIG.capa;
else $("#capa").remove();
$("#credito").textContent = CONFIG.capa ? CONFIG.creditoCapa || "" : "";
montarSobre();
desenharFiltros();
desenharGrade();
atualizarMochila();
observar(document);
aoRolar();
