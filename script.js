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

// Galeria "polaroids no estendal", adaptada para JavaScript puro
// do componente Polaroid Line Carousel de @kedhareswer (21st.dev)
{
  const fotos = [
    ["1517248135467-4c7edcad34c4", "A nossa sala", "Um lugar para ficar à conversa."],
    ["1556910103-1c02745aae4d", "Na cozinha", "Feito com tempo e com as mãos."],
    ["1414235077428-338989a2e8c0", "À mesa", "O prato chega, a conversa continua."],
    ["1504674900247-0877df9cc836", "Para partilhar", "Sabores que juntam a família."],
    ["1510812431401-41d2bd2722f3", "Um brinde", "Aos de sempre e aos que chegam."],
    ["1555396273-367ea4eb4db5", "Porta aberta", "Há sempre lugar para mais um."]
  ];
  const raiz = $("#varal"), corda = raiz.querySelector("path"), n = fotos.length;
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cartas = fotos.map(([id, titulo], i) => {
    const el = document.createElement("figure");
    el.dataset.i = i;
    el.innerHTML = `<div><img src="https://images.unsplash.com/photo-${id}?q=75&w=600&h=600&fit=crop&auto=format" alt="${titulo}" loading="lazy" draggable="false" onerror="this.remove()"></div><figcaption>${titulo}</figcaption>`;
    raiz.append(el);
    return el;
  });
  let largura, lado, passo, pos = 0, vel = 0, alvo = 0, atual = -1, arrasto, toque = 0, visivel = false, quadro, antes;
  const angulo = Array(n).fill(0), giro = Array(n).fill(0);
  const limitar = (v, a, b) => Math.min(b, Math.max(a, v));
  const ir = i => { alvo = limitar(i, 0, n - 1) * passo; };
  new ResizeObserver(() => {
    const i = Math.max(atual, 0);
    largura = raiz.clientWidth;
    lado = limitar(largura * .62, 170, 280);
    passo = lado * 1.08;
    raiz.style.setProperty("--lado", lado + "px");
    pos = alvo = i * passo;
  }).observe(raiz);

  function desenhar(agora) {
    const dt = Math.min(.033, (agora - antes) / 1000);
    antes = agora;
    const anterior = pos;
    if (!arrasto) { // mola que leva até à fotografia escolhida
      vel += (70 * (alvo - pos) - 16.7 * vel) * dt;
      pos = calmo ? alvo : pos + vel * dt;
    }
    const rapidez = (anterior - pos) / (dt || 1) + (arrasto ? arrasto.v : 0);
    const perto = limitar(Math.round(pos / passo), 0, n - 1);
    cartas.forEach((el, i) => {
      const x = largura / 2 + i * passo - pos;
      const t = limitar(x / largura, 0, 1);
      giro[i] += (-38 * angulo[i] - 4.2 * giro[i] + (calmo ? 0 : rapidez * .0034)) * dt;
      angulo[i] = limitar(angulo[i] + giro[i] * dt, -.6, .6);
      const brisa = calmo ? 0 : Math.sin(agora / 1300 + i * 1.7) * .012;
      el.style.transform = `translate(${x - lado / 2}px, ${34 + 184 * t * (1 - t)}px) rotate(${angulo[i] + brisa}rad)`;
      el.style.zIndex = n - Math.abs(i - perto);
    });
    corda.setAttribute("d", `M0 40 Q${largura / 2} 132 ${largura} 40`);
    if (perto !== atual) {
      atual = perto;
      cartas.forEach((el, i) => el.classList.toggle("ativa", i === perto));
      raiz.querySelector("strong").textContent = fotos[perto][1];
      raiz.querySelector("p span").textContent = fotos[perto][2];
    }
    quadro = visivel ? requestAnimationFrame(desenhar) : 0;
  }
  new IntersectionObserver(([e]) => {
    visivel = e.isIntersecting;
    if (visivel && !quadro) { antes = performance.now(); quadro = requestAnimationFrame(desenhar); }
  }).observe(raiz);

  raiz.onpointerdown = e => {
    if (e.target.closest(".varal-barra")) return;
    arrasto = {x: e.clientX, pos, ultimo: e.clientX, v: 0, mexeu: false};
  };
  raiz.onpointermove = e => {
    if (!arrasto) return;
    const dx = e.clientX - arrasto.x;
    if (!arrasto.mexeu && Math.abs(dx) > 5) { arrasto.mexeu = true; raiz.setPointerCapture(e.pointerId); }
    if (!arrasto.mexeu) return;
    arrasto.v = (e.clientX - arrasto.ultimo) * 30;
    arrasto.ultimo = e.clientX;
    pos = limitar(arrasto.pos - dx, -passo * .3, (n - .7) * passo);
  };
  raiz.onpointerup = raiz.onpointercancel = e => {
    if (!arrasto) return;
    const carta = e.target.closest("figure");
    if (arrasto.mexeu) ir(Math.round((pos - arrasto.v * .15) / passo));
    else if (carta && e.type === "pointerup") ir(Number(carta.dataset.i));
    arrasto = null;
    toque = performance.now();
  };
  const andar = d => { toque = performance.now(); ir(atual + d); };
  raiz.querySelectorAll("[data-passo]").forEach(b => b.onclick = () => andar(Number(b.dataset.passo)));
  raiz.onkeydown = e => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    andar(e.key === "ArrowRight" ? 1 : -1);
  };
  // passa sozinho, mas espera enquanto alguém está a mexer
  if (!calmo) setInterval(() => {
    if (visivel && !arrasto && !raiz.matches(":hover, :focus-within") && performance.now() - toque > 4500) ir((atual + 1) % n);
  }, 4500);
}
