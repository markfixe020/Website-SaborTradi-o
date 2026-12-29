// Número de WhatsApp do restaurante (fictício): alterar aqui
const WHATSAPP = "351900000000";
const $ = s => document.querySelector(s);

const carregamento = $("#carregamento");
let carregamentoTerminado = false;
carregamento.hidden = false;
const limiteCarregamento = setTimeout(esconderCarregamento, 1600);
window.addEventListener("load", () => setTimeout(esconderCarregamento, 450), {once:true});

function iniciarVideoHero() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const fundo = $("#heroVideo");
  const frame = document.createElement("iframe");
  frame.src = "https://www.youtube-nocookie.com/embed/7s1dqV8p1ss?autoplay=1&mute=1&controls=0&loop=1&playlist=7s1dqV8p1ss&playsinline=1&rel=0&modestbranding=1";
  frame.title = "Vídeo de fundo Sabor e Tradição";
  frame.allow = "autoplay; encrypted-media";
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  frame.tabIndex = -1;
  frame.addEventListener("load", () => fundo.classList.add("pronto"), {once:true});
  fundo.append(frame);
}

iniciarVideoHero();

function esconderCarregamento() {
  if (carregamentoTerminado) return;
  carregamentoTerminado = true;
  clearTimeout(limiteCarregamento);
  carregamento.classList.add("oculto");
  setTimeout(() => { carregamento.hidden = true; }, 400);
}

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
const euros = v => v.toLocaleString("pt-PT", {style:"currency", currency:"EUR"});
const foto = (img, nome) => `<img src="assets/${img}.jpg" alt="${nome}" loading="lazy" decoding="async" onerror="this.parentElement.classList.add('sem-foto'); this.remove()">`;
const enviar = texto => window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
let categoria = "Entradas";
let pedido = [];

const normalizar = texto => texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function mostrarPratos() {
  const termo = normalizar($("#procurar").value.trim());
  const lista = pratos.filter(p => termo
    ? normalizar(`${p[1]} ${p[3]}`).includes(termo)
    : p[0] === categoria);
  const resultados = $("#pratos");
  resultados.setAttribute("aria-busy", "true");
  resultados.innerHTML = lista.map(([, nome, preco, desc, img]) => `
    <button class="prato" data-nome="${nome}">
      <span class="foto" aria-hidden="true">${foto(img, nome)}</span>
      <span><h3>${nome}</h3><p>${desc}</p><span class="preco">${euros(preco)}</span></span>
    </button>`).join("") || `<p class="sem-resultados">Nenhum prato encontrado. Experimente outro nome.</p>`;
  requestAnimationFrame(() => resultados.setAttribute("aria-busy", "false"));
}

$("#categorias").innerHTML = [...new Set(pratos.map(p => p[0]))]
  .map(c => `<button type="button" aria-pressed="${c === categoria}">${c}</button>`).join("");
$("#categorias").onclick = e => {
  const botao = e.target.closest("button");
  if (!botao) return;
  categoria = botao.textContent;
  $("#procurar").value = "";
  document.querySelectorAll("#categorias button").forEach(b => b.setAttribute("aria-pressed", b === botao));
  mostrarPratos();
};
$("#procurar").oninput = mostrarPratos;

// Detalhe do prato
$("#pratos").onclick = e => {
  const botao = e.target.closest(".prato");
  if (!botao) return;
  const prato = pratos.find(p => p[1] === botao.dataset.nome);
  if (!prato) return;
  const [, nome, preco, desc, img] = prato;
  const extras = nome === "Francesinha Especial" ? [["Extra queijo",2],["Batata frita extra",2]] : [];
  const j = $("#janelaPrato");
  j.innerHTML = `<div class="grande" aria-hidden="true">${foto(img, nome)}</div><div class="corpo">
    <button class="fechar" aria-label="Fechar">×</button><h2>${nome}</h2><p>${desc}</p>
    ${extras.map(([n, v]) => `<label class="opcao"><input type="checkbox" value="${v}" data-extra="${n}"> ${n} (+ ${euros(v)})</label>`).join("")}
    <button type="button" class="botao" id="juntar"></button></div>`;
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
    ${pedido.map((p, i) => `<div class="linha"><span>${p.nome}</span><span>${euros(p.preco)} <button type="button" class="remover" data-i="${i}" aria-label="Remover ${p.nome}">×</button></span></div>`).join("")}
    ${pedido.length ? `<p><b>Total: ${euros(total)}</b></p><button type="button" class="botao" id="enviar">Enviar pedido por WhatsApp</button>` : "<p>Ainda não escolheu nenhum prato. Toque num prato do menu para o adicionar.</p>"}</div>`;
  j.onclick = e => {
    if (e.target.matches(".fechar")) j.close();
    if (e.target.matches(".remover")) {
      pedido.splice(Number(e.target.dataset.i), 1);
      contar();
      mostrarPedido();
    }
    if (e.target.id === "enviar") enviar(`Olá! Gostaria de pedir:\n${pedido.map(p => "- " + p.nome).join("\n")}\nTotal: ${euros(total)}`);
  };
  if (!j.open) j.showModal();
}
$("#abrirPedido").onclick = mostrarPedido;

// Reservas: não permite datas passadas
const hoje = new Date();
$("[name=data]").min = new Date(hoje - hoje.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
$("[name=data]").onchange = e => {
  const segunda = e.target.value && new Date(e.target.value + "T12:00").getDay() === 1;
  e.target.setCustomValidity(segunda ? "Estamos fechados à segunda-feira." : "");
};
$("#formReserva").onsubmit = e => {
  e.preventDefault();
  const r = Object.fromEntries(new FormData(e.target));
  enviar(`Olá! Quero reservar mesa.\nNome: ${r.nome}\nTelefone: ${r.telefone}\nData: ${r.data.split("-").reverse().join("/")} às ${r.hora}\nPessoas: ${r.pessoas}\nNotas: ${r.notas || "-"}`);
};

// Navegação no telemóvel
const alternarNav = aberto => {
  $("#nav").classList.toggle("aberto", aberto);
  $("#abrirMenu").setAttribute("aria-expanded", aberto);
  $("#abrirMenu").setAttribute("aria-label", aberto ? "Fechar navegação" : "Abrir navegação");
};
$("#abrirMenu").onclick = () => alternarNav(!$("#nav").classList.contains("aberto"));
$("#nav").onclick = e => {
  if (e.target.closest("a")) alternarNav(false);
};
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && $("#nav").classList.contains("aberto")) {
    alternarNav(false);
    $("#abrirMenu").focus();
  }
});

mostrarPratos();

// Carrossel Polaroid: arrastar, escolher uma fotografia, usar as setas ou esperar.
const carousel = $("#carouselMemorias");
if (carousel) {
  const cards = [...carousel.querySelectorAll(".polaroid-card")];
  const path = carousel.querySelector(".polaroid-cord path");
  const slides = [
    ["Sabores da casa", "Receitas de família, feitas com carinho."],
    ["À volta da mesa", "O melhor lugar é sempre junto de quem gostamos."],
    ["Feito com tempo", "A tradição sente-se em cada detalhe."],
    ["À mesa de todos", "Pratos generosos, conversa sem pressa."],
    ["Tradição servida", "O sabor de voltar a casa."],
    ["Histórias à mesa", "Memórias que ficam depois da última garfada."],
  ];
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let active = 0;
  let offset = 0;
  let spacing = 0;
  let cardWidth = 0;
  let drag = null;
  let ignoreClick = false;
  let pointerInside = false;
  let focusInside = false;
  let lastInteraction = performance.now();

  cards.forEach((card, index) => {
    card.querySelector(".polaroid-print").style.setProperty(
      "--polaroid-tilt",
      `${[-2.2, 1.8, -1.3, 2.4, -1.8, 1.2][index]}deg`,
    );
    card.querySelector("img").addEventListener("error", event => {
      const image = event.currentTarget;
      image.parentElement.classList.add("sem-imagem");
      image.remove();
    }, {once:true});
  });

  const atualizarLegenda = () => {
    $("#polaroidTitulo").textContent = slides[active][0];
    $("#polaroidSubtitulo").textContent = slides[active][1];
    $("#polaroidAtual").textContent = String(active + 1).padStart(2, "0");
  };

  const desenhar = () => {
    const width = carousel.clientWidth;
    const height = carousel.clientHeight;
    const cordY = Math.max(42, height * 0.17);
    const sag = Math.min(42, height * 0.09);
    path.setAttribute("d", `M 0 ${cordY} Q ${width / 2} ${cordY + sag * 2} ${width} ${cordY}`);
    cards.forEach((card, index) => {
      const x = width / 2 + index * spacing - offset;
      const t = Math.max(0, Math.min(1, x / width));
      const y = cordY + 4 * sag * t * (1 - t) - 13;
      const visible = x > -cardWidth * 1.5 && x < width + cardWidth * 1.5;
      const distance = Math.abs(index - active);
      card.style.visibility = visible ? "visible" : "hidden";
      card.style.transform = `translate(${x - cardWidth / 2}px, ${y}px)`;
      card.style.zIndex = String(cards.length - Math.min(distance, cards.length - 1));
      card.setAttribute("aria-pressed", String(index === active));
      card.setAttribute("aria-hidden", String(!visible));
      card.tabIndex = index === active && visible ? 0 : -1;
    });
  };

  const medir = () => {
    cardWidth = cards[0].getBoundingClientRect().width;
    spacing = cardWidth * 1.12;
    offset = active * spacing;
    desenhar();
  };

  const irPara = index => {
    active = (index + cards.length) % cards.length;
    offset = active * spacing;
    lastInteraction = performance.now();
    atualizarLegenda();
    desenhar();
  };

  const proxima = direcao => irPara(active + direcao);

  $("#polaroidAnterior").addEventListener("click", () => proxima(-1));
  $("#polaroidSeguinte").addEventListener("click", () => proxima(1));
  cards.forEach((card, index) => card.addEventListener("click", event => {
    if (ignoreClick) {
      event.preventDefault();
      ignoreClick = false;
      return;
    }
    irPara(index);
  }));

  carousel.addEventListener("keydown", event => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      proxima(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      proxima(-1);
    }
    if ((event.key === "ArrowRight" || event.key === "ArrowLeft") && event.target.closest(".polaroid-card")) {
      cards[active].focus({preventScroll:true});
    }
  });

  carousel.addEventListener("pointerdown", event => {
    if (event.target.closest(".polaroid-controls") || event.button !== 0) return;
    drag = {x:event.clientX, offset, moved:false};
    lastInteraction = performance.now();
  });
  carousel.addEventListener("pointermove", event => {
    if (!drag) return;
    const delta = event.clientX - drag.x;
    if (!drag.moved && Math.abs(delta) > 5) {
      drag.moved = true;
      carousel.classList.add("is-dragging");
      carousel.setPointerCapture(event.pointerId);
    }
    if (!drag.moved) return;
    const max = (cards.length - 1) * spacing;
    offset = Math.max(0, Math.min(max, drag.offset - delta));
    desenhar();
  });
  const terminarArrasto = () => {
    if (!drag) return;
    if (drag.moved) {
      active = Math.max(0, Math.min(cards.length - 1, Math.round(offset / spacing)));
      offset = active * spacing;
      ignoreClick = true;
      window.setTimeout(() => { ignoreClick = false; }, 0);
      carousel.classList.remove("is-dragging");
      atualizarLegenda();
      desenhar();
    }
    drag = null;
    lastInteraction = performance.now();
  };
  carousel.addEventListener("pointerup", terminarArrasto);
  carousel.addEventListener("pointercancel", terminarArrasto);

  carousel.addEventListener("pointerenter", () => {
    pointerInside = true;
    lastInteraction = performance.now();
  });
  carousel.addEventListener("pointerleave", () => {
    pointerInside = false;
    lastInteraction = performance.now();
  });
  carousel.addEventListener("focusin", () => {
    focusInside = true;
    lastInteraction = performance.now();
  });
  carousel.addEventListener("focusout", event => {
    if (!carousel.contains(event.relatedTarget)) {
      focusInside = false;
      lastInteraction = performance.now();
    }
  });
  window.addEventListener("resize", medir, {passive:true});
  if ("ResizeObserver" in window) new ResizeObserver(medir).observe(carousel);
  medir();

  if (!prefersReducedMotion.matches && cards.length > 1) {
    window.setInterval(() => {
      if (document.hidden || drag || pointerInside || focusInside || performance.now() - lastInteraction < 5200) return;
      proxima(1);
    }, 5600);
  }
}

// Animações ao surgir e topo compacto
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
window.addEventListener("scroll", () => $(".topo").classList.toggle("pequeno", window.scrollY > 60), {passive:true});
