// Monta a página a partir de dados.js. Normalmente você não precisa editar este arquivo.

const $ = (id) => document.getElementById(id);
const zap = (texto) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- Textos gerais ----------
document.title = `${CONFIG.nome} | Bolos artesanais em ${CONFIG.cidade.split(" - ")[0]}`;
$("marca").textContent = CONFIG.nome;
document.querySelectorAll(".js-nome").forEach((el) => (el.textContent = CONFIG.nome));
(() => {
  const p = CONFIG.nome.split(" "); const ultimo = p.pop();
  $("hero-titulo").innerHTML = `${esc(p.join(" "))} <em>${esc(ultimo)}</em>`;
})();
$("hero-slogan").textContent = CONFIG.slogan;
$("rodape-slogan").textContent = CONFIG.slogan;
$("horario").textContent = CONFIG.horario;
$("rodape-cidade").textContent = CONFIG.cidade;
$("copy").textContent = `© ${new Date().getFullYear()} ${CONFIG.nome}. Todos os direitos reservados.`;
if (CONFIG.instagram) { $("insta").href = CONFIG.instagram; $("insta").hidden = false; }

// WhatsApp
const msgGeral = `Olá! Vim pelo site da ${CONFIG.nome} e gostaria de fazer uma encomenda.`;
["hero-botao", "flutuante", "nav-zap", "rodape-zap"].forEach((id) => ($(id).href = zap(msgGeral)));
(() => {
  const d = CONFIG.whatsapp.replace(/\D/g, "").replace(/^55/, "");
  $("rodape-zap").textContent = d.length >= 10 ? `WhatsApp (${d.slice(0, 2)}) ${d.slice(2, -4)}-${d.slice(-4)}` : "WhatsApp";
})();

// ---------- Topo: fotos flutuantes, confete e parallax ----------
$("hero-fotos").innerHTML = DESTAQUES.slice(0, 3).map((src, i) =>
  `<figure class="f f${i + 1}"><img src="${esc(src)}" alt="" loading="eager"></figure>`).join("");

(() => {
  if (reduzir) return;
  const cores = ["#e7c98a", "#c9a25c", "#913022", "#f5eadd", "#d46a57"];
  $("confete").innerHTML = Array.from({ length: 26 }, () => {
    const l = Math.random() * 100, dur = 12 + Math.random() * 16, atr = -Math.random() * 24;
    return `<span style="left:${l}%;background:${cores[Math.floor(Math.random() * cores.length)]};animation-duration:${dur}s;animation-delay:${atr}s;transform:rotate(${Math.random() * 360}deg)"></span>`;
  }).join("");

  const hero = $("inicio"), fotos = $("hero-fotos");
  if (window.matchMedia("(hover: hover)").matches) {
    hero.addEventListener("mousemove", (e) => {
      const r = hero.getBoundingClientRect();
      fotos.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5) * 2);
      fotos.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5) * 2);
    });
    hero.addEventListener("mouseleave", () => { fotos.style.setProperty("--px", 0); fotos.style.setProperty("--py", 0); });
  }
})();

// ---------- Faixa em movimento ----------
(() => {
  const itens = ["Bolos sob encomenda", "Tradição há 20 anos", CONFIG.cidade.split(" - ")[0], "Recheios para todos os gostos", "Peça pelo WhatsApp"];
  const grupo = itens.concat(itens).map((t) => `<span>${esc(t)}</span>`).join("");
  $("faixa").innerHTML = grupo + grupo;
})();

// ---------- Sobre: foto ----------
(() => {
  const foto = DESTAQUES[0] || (BOLOS[0] && BOLOS[0].foto);
  if (foto) document.querySelector(".moldura-img").style.backgroundImage = `url("${foto}")`;
})();

// ---------- Cards do carrossel (sem descrição) ----------
$("galeria").innerHTML = BOLOS.map((b) => `
  <article class="card">
    <div class="foto" data-emoji="${esc(b.emoji || "🎂")}">
      <img src="${esc(b.foto)}" alt="${esc(b.nome)}" loading="lazy" style="object-position:${esc(b.pos || "center")}"
           onerror="this.remove()">
    </div>
    <div class="legenda">
      <h3>${esc(b.nome)}</h3>
      <a class="btn btn-ouro pequeno" target="_blank" rel="noopener"
         href="${zap(`Olá! Tenho interesse no ${b.nome}. Pode me passar mais informações?`)}">Encomendar</a>
    </div>
  </article>`).join("");

// ---------- Carrossel em loop ----------
// Os últimos bolos são clonados antes do primeiro e os primeiros depois do último.
// Ao parar em um clone, o carrossel salta (sem animação) para o bolo real equivalente.
(function () {
  const trilho = $("galeria");
  const reais = [...trilho.children];
  const n = reais.length;
  if (!n) return;

  const EXTRA = n > 1 ? Math.min(2, n) : 0;
  const clonar = (el) => {
    const c = el.cloneNode(true);
    c.setAttribute("aria-hidden", "true");
    c.querySelectorAll("a,button").forEach((x) => x.setAttribute("tabindex", "-1"));
    return c;
  };
  reais.slice(-EXTRA).forEach((el) => trilho.insertBefore(clonar(el), trilho.firstChild));
  reais.slice(0, EXTRA).forEach((el) => trilho.appendChild(clonar(el)));
  const cards = [...trilho.children];

  const pontos = $("pontos");
  pontos.innerHTML = reais.map((c, i) => `<button type="button" aria-label="Ir para o bolo ${i + 1}"></button>`).join("");
  const bolinhas = [...pontos.children];

  const indiceAtivo = () => {
    const box = trilho.getBoundingClientRect();
    const meio = box.left + box.width / 2;
    let melhor = 0, menor = Infinity;
    cards.forEach((el, i) => {
      const r = el.getBoundingClientRect();
      const d = Math.abs(r.left + r.width / 2 - meio);
      if (d < menor) { menor = d; melhor = i; }
    });
    return melhor;
  };
  const real = (i) => (((i - EXTRA) % n) + n) % n;
  const posicao = (i) => cards[i].offsetLeft - (trilho.clientWidth - cards[i].offsetWidth) / 2;

  const marcar = () => {
    const a = indiceAtivo();
    cards.forEach((c, i) => c.classList.toggle("ativo", i === a));
    bolinhas.forEach((b, i) => b.classList.toggle("ativo", i === real(a)));
  };

  const ir = (i) => trilho.scrollTo({ left: posicao(Math.max(0, Math.min(cards.length - 1, i))), behavior: "smooth" });

  let parar;
  const aoParar = () => {
    const a = indiceAtivo();
    if (EXTRA && (a < EXTRA || a >= n + EXTRA)) {
      trilho.scrollTo({ left: posicao(real(a) + EXTRA), behavior: "instant" });
      marcar();
    }
  };

  let espera = false;
  trilho.addEventListener("scroll", () => {
    clearTimeout(parar);
    parar = setTimeout(aoParar, 140);
    if (espera) return;
    espera = true;
    setTimeout(() => { marcar(); espera = false; }, 50);
  }, { passive: true });

  $("prev").addEventListener("click", () => ir(indiceAtivo() - 1));
  $("next").addEventListener("click", () => ir(indiceAtivo() + 1));
  bolinhas.forEach((b, i) => b.addEventListener("click", () => ir(i + EXTRA)));
  trilho.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); ir(indiceAtivo() - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); ir(indiceAtivo() + 1); }
  });

  // Passagem automática: pausa ao passar o mouse, tocar, ou quando o carrossel sai da tela
  let pausado = false, visivel = true;
  const area = $("carrossel");
  ["mouseenter", "focusin", "touchstart"].forEach((ev) => area.addEventListener(ev, () => (pausado = true), { passive: true }));
  ["mouseleave", "focusout"].forEach((ev) => area.addEventListener(ev, () => (pausado = false)));
  area.addEventListener("touchend", () => setTimeout(() => (pausado = false), 6000), { passive: true });
  new IntersectionObserver((e) => (visivel = e[0].isIntersecting), { threshold: 0.3 }).observe(area);
  if (!reduzir && n > 1) setInterval(() => { if (!pausado && visivel && !document.hidden) ir(indiceAtivo() + 1); }, 4500);

  // Começa no primeiro bolo real (e recentraliza se a janela mudar de tamanho)
  const inicio = () => { trilho.scrollTo({ left: posicao(EXTRA), behavior: "instant" }); marcar(); };
  inicio();
  window.addEventListener("load", inicio);
  window.addEventListener("resize", () => { clearTimeout(parar); parar = setTimeout(inicio, 150); });
})();

// ---------- Preços (cards) ----------
$("tabela").innerHTML = PRECOS.map((p, i) =>
  `<div class="preco-card rev" style="--i:${i % 3}"><span class="tam">${esc(p.item)}</span><span class="fatias">${esc(p.obs)}</span><span class="valor">${esc(p.preco)}</span></div>`).join("");

// ---------- Recheios ----------
$("lista-recheios").innerHTML = RECHEIOS.simples.map((r, i) => `<li class="rev" style="--i:${i % 6}">${esc(r)}</li>`).join("");
$("recheios-especiais").textContent = "✦ Recheios especiais: " + RECHEIOS.especiais;
$("recheios-nota").textContent = RECHEIOS.nota;

// ---------- Formulário de encomenda ----------
$("select-bolo").innerHTML =
  BOLOS.map((b) => `<option>${esc(b.nome)}</option>`).join("") + "<option>Outro modelo / personalizado</option>";
$("select-tamanho").innerHTML =
  PRECOS.map((p) => `<option>${esc(p.item)} (${esc(p.obs.toLowerCase())}) - ${esc(p.preco)}</option>`).join("") +
  "<option>Ainda não sei</option>";
$("select-recheio").innerHTML =
  RECHEIOS.simples.map((r) => `<option>${esc(r)}</option>`).join("") +
  "<option>Recheio especial (consultar valor)</option><option>Outro sabor</option>";

$("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const data = f.get("data") ? f.get("data").split("-").reverse().join("/") : "a combinar";
  const linhas = [
    `Olá! Sou ${f.get("nome")} e gostaria de encomendar um bolo.`,
    `Bolo: ${f.get("bolo")}`,
    `Tamanho: ${f.get("tamanho")}`,
    `Recheio: ${f.get("recheio")}`,
    `Data da entrega: ${data}`,
  ];
  if (f.get("obs")) linhas.push(`Observações: ${f.get("obs")}`);
  window.open(zap(linhas.join("\n")), "_blank", "noopener");
});

// ---------- Menu, progresso e efeito ao rolar ----------
(() => {
  const nav = $("nav"), menu = $("menu"), hamb = $("hamb"), barra = $("progresso");
  const aoRolar = () => {
    nav.classList.toggle("solido", window.scrollY > 40);
    const alt = document.documentElement.scrollHeight - window.innerHeight;
    barra.style.width = (alt > 0 ? (window.scrollY / alt) * 100 : 0) + "%";
  };
  window.addEventListener("scroll", aoRolar, { passive: true });
  aoRolar();

  const alternar = (abrir) => {
    menu.classList.toggle("aberto", abrir);
    nav.classList.toggle("menu-aberto", abrir);
    hamb.setAttribute("aria-expanded", String(abrir));
  };
  hamb.addEventListener("click", () => alternar(!menu.classList.contains("aberto")));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => alternar(false)));

  const itens = document.querySelectorAll(".rev");
  if (!("IntersectionObserver" in window) || reduzir) { itens.forEach((el) => el.classList.add("on")); return; }
  const obs = new IntersectionObserver((lista) => lista.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("on"); obs.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  itens.forEach((el) => obs.observe(el));
})();
