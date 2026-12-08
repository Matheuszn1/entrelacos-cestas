/* Monta o site a partir dos dados de js/catalogo.js.
   Para mudar cestas, preços, fotos ou WhatsApp, edite catalogo.js — não este arquivo. */

(function () {
  "use strict";

  // Avisa o <head> que este script carregou (ele usa isso para não deixar a página escondida).
  window.__entrelacosOk = true;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Usado só se o catálogo falhar e não der para ler o catalogo.js.
  const INSTAGRAM_RESERVA = "entrelacos_cestass";

  const valor = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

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

  /* ---------- rodapé (não depende do catálogo) ---------- */

  const anoAtual = $("#ano");
  if (anoAtual) anoAtual.textContent = new Date().getFullYear();

  /* ---------- catálogo (depende do js/catalogo.js) ---------- */

  function iniciarCatalogo() {
    if (typeof LOJA === "undefined" || typeof CESTAS === "undefined" || typeof CATEGORIAS === "undefined") {
      throw new Error("js/catalogo.js não carregou. Procure por vírgula, aspas ou chave faltando no arquivo.");
    }

    const ADICIONAIS_LISTA = typeof ADICIONAIS === "undefined" ? [] : ADICIONAIS;
    const whats = String(LOJA.whatsapp || "").replace(/\D/g, "");

    /* --- confere os dados e avisa no console (F12) se algo estiver errado --- */

    function validarCatalogo() {
      const nomes = new Set();
      CESTAS.forEach((c, n) => {
        const id = c.nome ? "\"" + c.nome + "\"" : "cesta nº " + (n + 1);
        const avisar = (msg) => console.warn("[catálogo] " + id + ": " + msg);

        if (!c.nome) avisar("falta o campo nome.");
        else if (nomes.has(c.nome)) avisar("nome repetido.");
        nomes.add(c.nome);

        if (!Object.prototype.hasOwnProperty.call(CATEGORIAS, c.categoria)) {
          avisar("categoria \"" + c.categoria + "\" não existe em CATEGORIAS (a cesta só aparece em \"Todas\").");
        }
        if (c.preco !== null && typeof c.preco !== "number") {
          avisar("preco deve ser número com ponto (89.90) ou null. Valor atual: " + JSON.stringify(c.preco));
        }
        if (!Array.isArray(c.itens) || !c.itens.length) avisar("lista de itens vazia ou ausente.");
        if (!c.foto) avisar("sem foto definida.");
      });
    }

    validarCatalogo();

    /* --- links de encomenda (WhatsApp ou Direct do Instagram) --- */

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

    /* --- ano do catálogo (fixo em catalogo.js; se faltar, usa o ano atual) --- */

    $("#ano-catalogo").textContent = LOJA.anoCatalogo || new Date().getFullYear();

    /* --- cartões --- */

    const lista = $("#lista-cestas");
    const filtros = $("#filtros");
    const status = $("#status-filtro");

    function areaFoto(src, alt, classe) {
      const box = el("div", { class: classe });
      const vazio = () => {
        box.querySelector("img")?.remove();
        box.prepend(el("div", { class: "photo-empty" }, [icone("i-basket"), el("span", { text: "foto em breve" })]));
      };
      if (src) {
        const img = el("img", { src, alt, loading: "lazy", decoding: "async" });
        img.addEventListener("error", () => {
          console.warn("[catálogo] foto não encontrada: " + src + " (confira o nome do arquivo e a pasta)");
          vazio();
        }, { once: true });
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

      // uma frase curta para leitores de tela, em vez de anunciar todos os cartões
      if (status) {
        const total = selecionadas.length;
        status.textContent = "Mostrando " + total + (total === 1 ? " cesta" : " cestas") + (categoria ? ": " + CATEGORIAS[categoria] : "") + ".";
      }
    }

    const usadas = new Set(CESTAS.map((c) => c.categoria));
    const botoes = [["", "Todas"]].concat(Object.entries(CATEGORIAS).filter(([k]) => usadas.has(k)));
    botoes.forEach(([chave, nome]) => {
      const b = el("button", { class: "chip", type: "button", "data-cat": chave, "aria-pressed": "false", text: nome });
      b.addEventListener("click", () => mostrar(chave));
      filtros.append(b);
    });

    mostrar("");

    /* --- adicionais --- */

    const extras = $("#lista-adicionais");
    ADICIONAIS_LISTA.forEach((a) => {
      const filhos = [
        areaFoto(a.foto, a.nome, "extra-photo"),
        el("h4", { text: a.nome }),
        el("span", { class: "price", text: precoTexto(a.preco) }),
      ];
      if (a.obs) filhos.push(el("small", { text: a.obs }));
      extras.append(el("div", { class: "extra" }, filhos));
    });
    if (!ADICIONAIS_LISTA.length) $(".extras").hidden = true;

    /* --- fotos de capa e "quem somos" (só aparecem se o arquivo existir) --- */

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
  }

  function avisarFalhaDoCatalogo(erro) {
    console.error("[catálogo] Não foi possível montar o catálogo:", erro);

    // os botões continuam úteis: levam ao Instagram
    $$("[data-encomenda]").forEach((a) => {
      a.href = "https://ig.me/m/" + INSTAGRAM_RESERVA;
      a.target = "_blank";
      a.rel = "noopener";
    });
    $$("[data-instagram]").forEach((a) => (a.href = "https://www.instagram.com/" + INSTAGRAM_RESERVA + "/"));

    const filtros = $("#filtros");
    const lista = $("#lista-cestas");
    if (filtros) filtros.replaceChildren();
    if (lista) {
      const link = el("a", {
        href: "https://www.instagram.com/" + INSTAGRAM_RESERVA + "/",
        target: "_blank",
        rel: "noopener",
        text: "Instagram",
      });
      lista.replaceChildren(
        el("p", { class: "empty-msg" }, ["O catálogo está indisponível no momento. Chame a gente no ", link, " para ver as cestas."])
      );
    }
  }

    /* ---------- dados: Supabase primeiro; se falhar, usa o catalogo.js ---------- */

  const SUPABASE_URL = "https://heshgzsxyebaytdqinuk.supabase.co";
  const SUPABASE_KEY = "sb_publishable_-jReewEJY_2tg1Wea-i8RA_tMnelDtP";

  async function lerTabela(nome, ordem) {
    const r = await fetch(SUPABASE_URL + "/rest/v1/" + nome + "?select=*&order=" + ordem, {
      headers: { apikey: SUPABASE_KEY },
      signal: AbortSignal.timeout(6000),
      cache: "no-store",
    });
    if (!r.ok) throw new Error(nome + ": erro " + r.status);
    return r.json();
  }

  async function carregarDoSupabase() {
    if (typeof LOJA === "undefined") return; // catalogo.js quebrado: deixa o aviso aparecer
    const [loja, cats, cestas, adicionais] = await Promise.all([
      lerTabela("loja", "id.asc"),
      lerTabela("categorias", "ordem.asc"),
      lerTabela("cestas", "ordem.asc,id.asc"),
      lerTabela("adicionais", "ordem.asc,id.asc"),
    ]);
    if (!cats.length || !cestas.length) throw new Error("catálogo vazio no Supabase");

    const numero = (p) => (p == null ? null : Number(p));

    Object.keys(CATEGORIAS).forEach((k) => delete CATEGORIAS[k]);
    cats.forEach((c) => (CATEGORIAS[c.chave] = c.nome));

    CESTAS.splice(0, CESTAS.length, ...cestas.map((c) => ({
      nome: c.nome, categoria: c.categoria, preco: numero(c.preco), itens: c.itens || [],
      foto: c.foto || "", disponivel: c.disponivel, selo: c.selo || "",
    })));

    ADICIONAIS.splice(0, ADICIONAIS.length, ...adicionais.map((a) => ({
      nome: a.nome, preco: numero(a.preco), obs: a.obs || "", foto: a.foto || "",
    })));

    if (loja[0]) {
      Object.assign(LOJA, {
        whatsapp: loja[0].whatsapp, instagram: loja[0].instagram, cidade: loja[0].cidade,
        anoCatalogo: loja[0].ano_catalogo, fotoCapa: loja[0].foto_capa, fotoSobre: loja[0].foto_sobre,
      });
    }
  }

  const areaLista = $("#lista-cestas");
  if (areaLista) areaLista.replaceChildren(el("p", { class: "empty-msg", text: "Carregando as cestas…" }));

  carregarDoSupabase()
    .catch((erro) => console.warn("[catálogo] usando o catalogo.js como reserva:", erro))
    .then(() => {
      try {
        iniciarCatalogo();
      } catch (erro) {
        avisarFalhaDoCatalogo(erro);
      }
    });

  /* ---------- menu, cabeçalho e animações (independentes do catálogo) ---------- */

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

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) {
      fecharMenu();
      toggle.focus();
    }
  });

  // clicar fora do menu também fecha
  document.addEventListener("click", (e) => {
    if (menu.classList.contains("open") && !menu.contains(e.target) && !toggle.contains(e.target)) fecharMenu();
  });

  const header = $(".site-header");
  const flutuante = $(".float-btn");
  const aoRolar = () => {
    header.classList.toggle("scrolled", window.scrollY > 8);
    flutuante.classList.toggle("visible", window.scrollY > 480);
  };
  window.addEventListener("scroll", aoRolar, { passive: true });
  aoRolar();

  // precisa vir depois do catálogo, porque os "adicionais" também usam .reveal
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
})();