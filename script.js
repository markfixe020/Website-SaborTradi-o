:root{--laranja:#b84a00;--escuro:#2e1a10;--creme:#f3e6cc;--verde:#24713a}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;scroll-padding-top:5rem}
body{font:1rem/1.7 "Libre Caslon Text",Georgia,serif;color:var(--escuro);background:#f8efdc}
h1,h2,h3{font-family:Anton,Impact,sans-serif;font-weight:400;line-height:1.15}
h2{font-size:clamp(2rem,5vw,3rem);margin-bottom:1rem}
img{max-width:100%}
button,input,select,textarea{font:inherit;color:inherit}
button{cursor:pointer}
:focus-visible{outline:3px solid #ffb27a;outline-offset:2px}

.topo{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:1.5rem;background:var(--laranja);color:#fff;padding:.6rem max(1rem,4vw);padding-top:calc(.6rem + env(safe-area-inset-top))}
.topo a{color:#fff;text-decoration:none;font-weight:600}
.marca{display:flex;align-items:center;gap:.6rem;margin-right:auto}
.marca img{height:52px}
.marca span{font:400 1.35rem Anton,Impact,sans-serif}
nav{display:flex;gap:1.5rem}
.pedido-btn{border:2px solid #fff;background:none;color:#fff;border-radius:2rem;padding:.35rem .9rem}
.pedido-btn b{background:#fff;color:var(--laranja);border-radius:1rem;padding:0 .5rem}
.hamburguer{display:none;background:none;border:0;color:#fff;font-size:1.6rem}

.hero{min-height:78vh;display:flex;align-items:center;padding:3rem max(1rem,8vw);color:#fff;background:var(--escuro)}
.hero h1{font-size:clamp(3rem,9vw,6.5rem);max-width:11ch}
.hero p{font-size:1.2rem;margin:1rem 0 2rem;max-width:36ch}
.botao{display:inline-block;background:var(--laranja);color:#fff;border:2px solid var(--laranja);border-radius:.4rem;padding:.75rem 1.4rem;font-weight:700;text-decoration:none;margin:0 .5rem .5rem 0;text-align:center}
.botao.claro{background:none;border-color:#fff}

.faixa{padding:4.5rem max(1rem,8vw)}
.historia{background:var(--laranja);color:#fff;border-block:10px double #fff}
.historia p{max-width:62ch;font-size:1.15rem}

#procurar,form input,form select,form textarea{width:100%;padding:.7rem .9rem;border:1px solid #cbb5a6;border-radius:.4rem;background:#fff}
#procurar{max-width:420px}
.categorias{display:flex;gap:1.5rem;overflow-x:auto;margin:1.2rem 0;border-bottom:1px solid #e6d8ce}
.categorias button{background:none;border:0;border-bottom:4px solid transparent;padding:.5rem 0;white-space:nowrap;font-weight:600}
.categorias button[aria-pressed=true]{border-color:var(--laranja);color:var(--laranja)}
.pratos{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr));gap:0 3rem}
.prato{display:flex;gap:1rem;align-items:center;text-align:left;background:none;border:0;border-bottom:1px solid #e6d8ce;padding:1rem 0}
.foto{flex:none;width:100px;height:100px;border-radius:.5rem;background:#f3e3d6 center/cover}
.prato h3{font-size:1.3rem}
.prato p{font-size:.9rem;line-height:1.45}
.preco{color:var(--verde);font-weight:700}

.reservas{background:var(--creme)}
form{display:grid;grid-template-columns:1fr 1fr;gap:1rem;max-width:640px;margin-top:1.5rem}
label{font-weight:600}
.largo{grid-column:1/-1}

footer{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:2rem;background:var(--escuro);color:#fff;padding:3rem max(1rem,8vw) calc(2rem + env(safe-area-inset-bottom))}
footer img{height:130px}
footer a{color:#fff}
.nota{grid-column:1/-1;font-size:.85rem;opacity:.75}

dialog{margin:auto;width:min(94vw,480px);max-height:90dvh;border:0;border-radius:.8rem;color:var(--escuro)}
dialog::backdrop{background:#0009}
.corpo{padding:1.25rem}
.corpo .botao{width:100%;margin-top:1rem}
.grande{height:220px;background:#f3e3d6 center/cover}
.fechar{float:right;background:none;border:0;font-size:1.6rem}
.opcao{display:block;font-weight:400;padding:.35rem 0}
.linha{display:flex;justify-content:space-between;gap:1rem;padding:.6rem 0;border-bottom:1px solid #e6d8ce}

@media(max-width:760px){
  .hamburguer{display:block}
  .marca span{display:none}
  nav{display:none;position:absolute;top:100%;left:0;right:0;flex-direction:column;background:var(--laranja);padding:1rem}
  nav.aberto{display:flex}
  form{grid-template-columns:1fr}
}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}

/* Estilo vintage */
body::after{content:"";position:fixed;inset:0;pointer-events:none;z-index:20;opacity:.12;mix-blend-mode:multiply;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.8'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
h2{text-align:center}
h2::after{content:"❦";display:block;color:var(--laranja);font-size:1.6rem}
.historia h2::after{color:#fff}
.topo{border-bottom:6px double var(--creme);transition:padding .3s}
.topo.pequeno{padding-block:.25rem}
.topo img{transition:height .3s}.topo.pequeno img{height:40px}
.hero{position:relative;overflow:hidden;justify-content:center;text-align:center;isolation:isolate}
.hero::after{content:"";position:absolute;inset:1rem;border:6px double var(--creme);pointer-events:none}
.fundo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-1;opacity:.45;filter:sepia(.7);animation:aproximar 14s ease-out both}
.hero h1{margin-inline:auto;text-shadow:4px 4px 0 var(--laranja)}
.hero p{margin-inline:auto}.hero .selo{font-style:italic;margin-bottom:1rem}
.hero div>*{animation:entrar .9s both}
.hero h1{animation-delay:.15s}.hero h1~*{animation-delay:.4s}
.botao,.pedido-btn{transition:transform .2s,box-shadow .2s}
.botao:hover,.pedido-btn:hover{transform:translateY(-2px);box-shadow:0 4px 0 #0005}
.historia p{margin:auto;text-align:center}
.viagem,.colunas{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1.5rem;text-align:center}
.viagem{list-style:none;counter-reset:t}
.viagem li,.colunas article{border:4px double var(--laranja);padding:1.5rem;background:var(--creme)}
.viagem li::before{counter-increment:t;content:counter(t,upper-roman);font:2rem Anton,sans-serif;color:var(--laranja)}
.publico{background:var(--creme)}.publico article{background:#f8efdc}
.video{max-width:320px;margin:2.5rem auto 0;text-align:center}
.video{aspect-ratio:9/16;border:8px double var(--laranja);background:var(--escuro)}
.video button,.video iframe,.video img{display:block;width:100%;height:100%;border:0}
.video button{position:relative;padding:0;background:none}
.video img{object-fit:cover;filter:sepia(.4)}
.video span{position:absolute;inset:auto 1rem 1.5rem;background:var(--laranja);color:#fff;padding:.7rem;font-weight:700}
.ligacao{text-align:center;margin-top:1rem}.ligacao a{color:var(--laranja)}
.foto{overflow:hidden;border:3px solid var(--creme);box-shadow:0 0 0 1px var(--laranja)}
.foto img,.grande img{width:100%;height:100%;object-fit:cover;filter:sepia(.25);transition:transform .4s}
.prato:hover img{transform:scale(1.1)}
.grande{overflow:hidden}
.pratos .prato{animation:entrar .5s both}
dialog{background:#f8efdc}dialog[open]{animation:entrar .3s}
#contador{display:inline-block}#contador.salta{animation:saltar .4s}
.redes{text-align:center}.redes p{max-width:60ch;margin:0 auto 1rem}.hashtags{color:var(--laranja);font-weight:700;overflow-wrap:anywhere}
.js .surgir{opacity:0;transform:translateY(30px);transition:opacity .7s,transform .7s}
.js .surgir.visivel{opacity:1;transform:none}
@keyframes entrar{from{opacity:0;transform:translateY(24px)}}
@keyframes aproximar{from{transform:scale(1.15)}}
@keyframes saltar{50%{transform:scale(1.6)}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.js .surgir{opacity:1;transform:none}}

/* Vídeo de fundo na primeira secção */
.hero{min-height:88vh}
.fundo-video{position:absolute;inset:0;z-index:-1;overflow:hidden;container-type:size;pointer-events:none;opacity:0;transition:opacity 1s}
.fundo-video.ativo{opacity:1}
.fundo-video::after{content:"";position:absolute;inset:0;background:#2e1a1099}
/* 9/16 = vídeo vertical. Cobre toda a secção, cortando o que sobra */
.hero .fundo-video>iframe{position:absolute;top:50%;left:50%;translate:-50% -50%;width:max(100cqw,100cqh*9/16);aspect-ratio:9/16;border:0;scale:1.15;filter:sepia(.35);animation:none}
.pausa{position:absolute;right:1.75rem;bottom:1.75rem;z-index:1;background:#2e1a10cc;color:#fff;border:1px solid var(--creme);padding:.3rem .8rem;font-size:.85rem}
.pausa[hidden]{display:none}
