/* Monta o site a partir dos dados de js/catalogo.js.
   Para mudar cestas, preços, fotos ou WhatsApp, edite catalogo.js — não este arquivo. */

(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const valor = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const whats = String(LOJA.whatsapp || "").replace(/\D/g, "");

  function precoTexto(preco) {
    return typeof preco === "number" ? "R$ " + valor.format(preco) : "Sob consulta";
  }

  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") node.className = v;
      else if (k === "text") node.textContent = v;
      else node.setAttribute(k, v);
    }
    for (const child of [].concat(children)) if (child) node.append(child);
    return node;
  }

  function icone(id) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("aria-hidden", "true");
    const use = document.createElementNS(ns, "use");
    use.setAttribute("href", "#" + id);
    svg.append(use);
    return svg;
  }

  /* ---------- links de encomenda (WhatsApp ou Direct do Instagram) ---------- */

  function linkEncomenda(mensagem) {
    if (whats) return "https://wa.me/" + whats + "?text=" + encodeURIComponent(mensagem);
    return "https://ig.me/m/" + LOJA.instagram;
  }

  const MENSAGENS = {
    "": "Olá! Vim pelo site da Entrelaços e gostaria de fazer uma encomenda.",
    personalizada: "Olá! Vim pelo site e gostaria de um orçamento para uma cesta personalizada.",
  };

  function prepararLink(a, mensagem) {
    a.href = linkEncomenda(mensagem);
    a.target = "_blank";
    a.rel = "noopener";
  }

  $$("[data-encomenda]").forEach((a) => prepararLink(a, MENSAGENS[a.dataset.encomenda] || MENSAGENS[""]));

  $$("[data-instagram]").forEach((a) => (a.href = "https://www.instagram.com/" + LOJA.instagram + "/"));
  $$("[data-instagram-handle]").forEach((s) => (s.textContent = "@" + LOJA.instagram));
  $$("[data-cidade]").forEach((s) => (s.textContent = LOJA.cidade));

  if (whats) {
    const item = $("#contato-whats");
    const local = whats.replace(/^55/, "");
    const formatado = local.length >= 10
      ? "(" + local.slice(0, 2) + ") " + local.slice(2, -4) + "-" + local.slice(-4)
      : local;
    $("[data-whats-label]", item).textContent = formatado;
    item.hidden = false;
  } else {
    // sem WhatsApp configurado, o botão flutuante leva ao Instagram
    $(".float-btn use").setAttribute("href", "#i-insta");
  }

  /* ---------- catálogo ---------- */

  const lista = $("#lista-cestas");
  const filtros = $("#filtros");

  function areaFoto(src, alt, classe) {
    const box = el("div", { class: classe });
    const vazio = () => {
      box.querySelector("img")?.remove();
      box.prepend(el("div", { class: "photo-empty" }, [icone("i-basket"), el("span", { text: "foto em breve" })]));
    };
    if (src) {
      const img = el("img", { src, alt, loading: "lazy", decoding: "async" });
      img.addEventListener("error", vazio, { once: true });
      box.append(img);
    } else {
      vazio();
    }
    return box;
  }

  function cartao(cesta, ordem) {
    const disponivel = cesta.disponivel !== false;
    const foto = areaFoto(cesta.foto, "Cesta " + cesta.nome, "card-photo");

    const etiqueta = !disponivel ? "Indisponível" : cesta.selo;
    if (etiqueta) foto.append(el("span", { class: "card-tag", text: etiqueta }));

    // o espaço entre os itens permite a quebra de linha no meio da lista
    const itens = el("ul", { class: "card-items", "aria-label": "O que vem na cesta" });
    (cesta.itens || []).forEach((i, n) => itens.append(n ? " " : "", el("li", { text: i })));

    const preco = el("span", { class: "price", text: precoTexto(cesta.preco) });

    const acao = disponivel
      ? el("a", { class: "btn btn-small", text: "Encomendar" })
      : el("span", { class: "btn btn-small", "aria-disabled": "true", text: "Indisponível" });

    if (disponivel) {
      const msg = "Olá! Vim pelo site e gostaria de encomendar a cesta \"" + cesta.nome + "\" (" + precoTexto(cesta.preco) + ").";
      prepararLink(acao, msg);
      acao.setAttribute("aria-label", "Encomendar " + cesta.nome);
    }

    const card = el("article", { class: "card" + (disponivel ? "" : " is-off") }, [
      foto,
      el("div", { class: "card-body" }, [
        el("h3", { class: "card-title", text: cesta.nome }),
        itens,
        el("div", { class: "card-foot" }, [preco, acao]),
      ]),
    ]);
    card.style.animationDelay = Math.min(ordem, 8) * 60 + "ms";
    return card;
  }

  function mostrar(categoria) {
    const selecionadas = categoria ? CESTAS.filter((c) => c.categoria === categoria) : CESTAS;
    lista.replaceChildren(...selecionadas.map(cartao));
    if (!selecionadas.length) lista.append(el("p", { class: "empty-msg", text: "Nenhuma cesta nesta categoria por enquanto." }));
    $$(".chip", filtros).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === (categoria || ""))));
  }

  const usadas = new Set(CESTAS.map((c) => c.categoria));
  const botoes = [["", "Todas"]].concat(Object.entries(CATEGORIAS).filter(([k]) => usadas.has(k)));
  botoes.forEach(([chave, nome]) => {
    const b = el("button", { class: "chip", type: "button", "data-cat": chave, "aria-pressed": "false", text: nome });
    b.addEventListener("click", () => mostrar(chave));
    filtros.append(b);
  });

  mostrar("");

  /* ---------- adicionais ---------- */

  const extras = $("#lista-adicionais");
  ADICIONAIS.forEach((a) => {
    const filhos = [
      areaFoto(a.foto, a.nome, "extra-photo"),
      el("h4", { text: a.nome }),
      el("span", { class: "price", text: precoTexto(a.preco) }),
    ];
    if (a.obs) filhos.push(el("small", { text: a.obs }));
    extras.append(el("div", { class: "extra reveal" }, filhos));
  });
  if (!ADICIONAIS.length) $(".extras").hidden = true;

  /* ---------- fotos de capa e "quem somos" (só aparecem se o arquivo existir) ---------- */

  function fotoSeExistir(src, alvo, variavel) {
    if (!src || !alvo) return;
    // caminho absoluto: url() relativo dentro de variável CSS seria resolvido a partir de css/
    const absoluto = new URL(src, document.baseURI).href;
    const img = new Image();
    img.onload = () => {
      alvo.style.setProperty(variavel, "url(\"" + absoluto + "\")");
      alvo.classList.add("has-photo");
    };
    img.src = absoluto;
  }

  fotoSeExistir(LOJA.fotoCapa, $(".hero"), "--hero-photo");
  fotoSeExistir(LOJA.fotoSobre, $("#foto-sobre"), "--about-photo");

  /* ---------- menu, cabeçalho e animações ---------- */

  const toggle = $(".nav-toggle");
  const menu = $("#menu");

  function fecharMenu() {
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menu");
  }

  toggle.addEventListener("click", () => {
    const aberto = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(aberto));
    toggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  });
  $$("a", menu).forEach((a) => a.addEventListener("click", fecharMenu));
  document.addEventListener("keydown", (e) => e.key === "Escape" && fecharMenu());

  const header = $(".site-header");
  const flutuante = $(".float-btn");
  const aoRolar = () => {
    header.classList.toggle("scrolled", window.scrollY > 8);
    flutuante.classList.toggle("visible", window.scrollY > 480);
  };
  window.addEventListener("scroll", aoRolar, { passive: true });
  aoRolar();

  const revelar = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    revelar.forEach((n) => io.observe(n));
  } else {
    revelar.forEach((n) => n.classList.add("in"));
  }

  const ano = new Date().getFullYear();
  $("#ano").textContent = ano;
  $("#ano-catalogo").textContent = ano;
})();
