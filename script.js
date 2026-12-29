// Número de WhatsApp do restaurante (fictício): alterar aqui
const WHATSAPP = "351900000000";

// Menu: [categoria, nome, preço, descrição, imagem]
const pratos = [
  ["Entradas","Caldo Verde",3.5,"Batata, couve-galega e chouriço.","caldo-verde"],
  ["Entradas","Tábua da Casa",9,"Queijo, enchidos da região e pão.","tabua"],
  ["Pratos principais","Francesinha Especial",14.5,"Pão de forma, bife, linguiça, fiambre, queijo, ovo e molho da casa.","francesinha"],
  ["Pratos principais","Bacalhau à Brás",13.5,"Bacalhau desfiado, batata palha, ovo e azeitonas.","bacalhau"],
  ["Pratos principais","Vitela à Lafões",15,"Vitela assada no forno com batata e arroz.","vitela"],
  ["Pratos principais","Prego no Pão",9.5,"Bife de vaca em pão caseiro, com alho.","prego"],
  ["Sobremesas","Leite-creme",3.5,"Queimado na hora.","leite-creme"],
  ["Sobremesas","Arroz Doce",3,"Com canela, à moda antiga.","arroz-doce"],
  ["Bebidas","Vinho do Dão (copo)",3,"Tinto ou branco.","vinho"],
  ["Bebidas","Água 0,75 L",1.5,"Lisa ou com gás.","agua"]
];
const $ = s => document.querySelector(s);
const euros = v => v.toLocaleString("pt-PT", {style:"currency", currency:"EUR"});
const foto = (img, nome) => `<img src="assets/${img}.jpg" alt="${nome}" loading="lazy" decoding="async" onerror="this.remove()">`;
const enviar = texto => window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
let categoria = "Entradas";
let pedido = [];

function mostrarPratos() {
  const termo = $("#procurar").value.trim().toLowerCase();
  // ao pesquisar, procura em todas as categorias
  const lista = pratos.filter(p => termo ? p[1].toLowerCase().includes(termo) : p[0] === categoria);
  $("#pratos").innerHTML = lista.map(([, nome, preco, desc, img]) => `
    <button class="prato" data-nome="${nome}">
      <span class="foto">${foto(img, nome)}</span>
      <span><h3>${nome}</h3><p>${desc}</p><span class="preco">${euros(preco)}</span></span>
    </button>`).join("") || "<p>Nenhum prato encontrado. Experimente outro nome.</p>";
}

$("#categorias").innerHTML = [...new Set(pratos.map(p => p[0]))]
  .map(c => `<button aria-pressed="${c === categoria}">${c}</button>`).join("");
$("#categorias").onclick = e => {
  if (e.target.tagName !== "BUTTON") return;
  categoria = e.target.textContent;
  $("#procurar").value = "";
  document.querySelectorAll("#categorias button").forEach(b => b.setAttribute("aria-pressed", b === e.target));
  mostrarPratos();
};
$("#procurar").oninput = mostrarPratos;

// Detalhe do prato
$("#pratos").onclick = e => {
  const botao = e.target.closest(".prato");
  if (!botao) return;
  const [, nome, preco, desc, img] = pratos.find(p => p[1] === botao.dataset.nome);
  const extras = nome === "Francesinha Especial" ? [["Extra queijo",2],["Batata frita extra",2]] : [];
  const j = $("#janelaPrato");
  j.innerHTML = `<div class="grande">${foto(img, nome)}</div><div class="corpo">
    <button class="fechar" aria-label="Fechar">×</button><h2>${nome}</h2><p>${desc}</p>
    ${extras.map(([n, v]) => `<label class="opcao"><input type="checkbox" value="${v}" data-extra="${n}"> ${n} (+ ${euros(v)})</label>`).join("")}
    <button class="botao" id="juntar"></button></div>`;
  const marcados = () => [...j.querySelectorAll("input:checked")];
  const total = () => preco + marcados().reduce((s, i) => s + Number(i.value), 0);
  const atualizar = () => $("#juntar").textContent = `Adicionar ao pedido: ${euros(total())}`;
  j.onchange = atualizar;
  j.querySelector(".fechar").onclick = () => j.close();
  $("#juntar").onclick = () => {
    pedido.push({nome: [nome, ...marcados().map(i => i.dataset.extra)].join(" + "), preco: total()});
    contar();
    j.close();
  };
  atualizar();
  j.showModal();
};

const contar = () => {
  const c = $("#contador");
  c.textContent = pedido.length;
  c.classList.remove("salta");
  void c.offsetWidth; // reinicia a animação
  c.classList.add("salta");
};

function mostrarPedido() {
  const total = pedido.reduce((s, p) => s + p.preco, 0);
  const j = $("#janelaPedido");
  j.innerHTML = `<div class="corpo"><button class="fechar" aria-label="Fechar">×</button><h2>O seu pedido</h2>
    ${pedido.map((p, i) => `<div class="linha"><span>${p.nome}</span><span>${euros(p.preco)} <button data-i="${i}" aria-label="Remover ${p.nome}">🗑</button></span></div>`).join("")}
    ${pedido.length ? `<p><b>Total: ${euros(total)}</b></p><button class="botao" id="enviar">Enviar pedido por WhatsApp</button>` : "<p>Ainda não escolheu nenhum prato. Toque num prato do menu para o adicionar.</p>"}</div>`;
  j.onclick = e => {
    if (e.target.matches(".fechar")) j.close();
    if (e.target.dataset.i) { pedido.splice(e.target.dataset.i, 1); contar(); mostrarPedido(); }
    if (e.target.id === "enviar") enviar(`Olá! Gostaria de pedir:\n${pedido.map(p => "- " + p.nome).join("\n")}\nTotal: ${euros(total)}`);
  };
  if (!j.open) j.showModal();
}
$("#abrirPedido").onclick = mostrarPedido;

// Reservas: não permite datas passadas
const hoje = new Date();
$("[name=data]").min = new Date(hoje - hoje.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
$("[name=data]").onchange = e => e.target.setCustomValidity(
  new Date(e.target.value + "T12:00").getDay() === 1 ? "Estamos fechados à segunda-feira." : "");
$("#formReserva").onsubmit = e => {
  e.preventDefault();
  const r = Object.fromEntries(new FormData(e.target));
  enviar(`Olá! Quero reservar mesa.\nNome: ${r.nome}\nTelefone: ${r.telefone}\nData: ${r.data.split("-").reverse().join("/")} às ${r.hora}\nPessoas: ${r.pessoas}\nNotas: ${r.notas || "-"}`);
};

// Navegação no telemóvel
const alternarNav = aberto => {
  $("#nav").classList.toggle("aberto", aberto);
  $("#abrirMenu").setAttribute("aria-expanded", aberto);
};
$("#abrirMenu").onclick = () => alternarNav(!$("#nav").classList.contains("aberto"));
$("#nav").onclick = () => alternarNav(false);

mostrarPratos();

// Animações ao surgir, vídeo com lazy loading e topo compacto
// O YouTube só é carregado quando o visitante carrega no botão
$("#verVideo").onclick = e => {
  e.currentTarget.outerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/7s1dqV8p1ss?autoplay=1&playsinline=1&cc_load_policy=1" title="Sente o sabor da tradição" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
};
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const observar = (alvos, acao, opcoes) => {
    const o = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { acao(e.target); o.unobserve(e.target); }
    }), opcoes);
    alvos.forEach(a => o.observe(a));
  };
  document.querySelectorAll("h2, .historia p, form, .redes p").forEach(el => el.classList.add("surgir"));
  observar(document.querySelectorAll(".surgir"), el => el.classList.add("visivel"), {threshold: .15});
}
addEventListener("scroll", () => $(".topo").classList.toggle("pequeno", scrollY > 60), {passive: true});

// Vídeo de fundo: sem som (obrigatório para arrancar sozinho) e em repetição.
// Não carrega se o visitante pedir menos animações ou poupança de dados.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches && !navigator.connection?.saveData) {
  addEventListener("load", () => {
    const id = "7s1dqV8p1ss";
    const leitor = document.createElement("iframe");
    leitor.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&playsinline=1&disablekb=1&rel=0&enablejsapi=1`;
    leitor.allow = "autoplay; encrypted-media";
    leitor.referrerPolicy = "strict-origin-when-cross-origin";
    leitor.title = "Vídeo de fundo";
    leitor.tabIndex = -1;
    const botao = $("#pausa");
    // espera um pouco para não mostrar o ecrã de carregamento do YouTube
    leitor.onload = () => setTimeout(() => { $("#fundoVideo").classList.add("ativo"); botao.hidden = false; }, 1500);
    $("#fundoVideo").append(leitor);
    let parado = false;
    botao.onclick = () => {
      parado = !parado;
      leitor.contentWindow.postMessage(JSON.stringify({event: "command", func: parado ? "pauseVideo" : "playVideo", args: []}), "*");
      botao.textContent = parado ? "Continuar vídeo" : "Pausar vídeo";
    };
  });
}
