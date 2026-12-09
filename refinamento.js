/* ================================================================
   SANTA RITA — refinamento.js
   1) Topo (hero) sempre cabe inteiro na primeira tela
   2) Caixa de busca do menu (filtra a vitrine por texto)
   Roda depois de script.js e enhancements.js.
   ================================================================ */
(function () {
  'use strict';

  /* ---------- 1. Altura do hero = tela − (avisos + topbar + menu) ---------- */
  var ultimaLargura = 0;
  function ajustarHero() {
    var hero = document.querySelector('.hero');
    if (!hero) return;
    var topo = hero.getBoundingClientRect().top + window.pageYOffset;
    var alturaTela = window.innerHeight;
    var h = Math.max(alturaTela - topo, 380);
    document.documentElement.style.setProperty('--hero-h', Math.round(h) + 'px');
    ultimaLargura = window.innerWidth;
  }
  window.addEventListener('load', ajustarHero);
  window.addEventListener('orientationchange', function () { setTimeout(ajustarHero, 250); });
  var tRedim;
  window.addEventListener('resize', function () {
    // no celular a barra do navegador muda a altura ao rolar: só recalcula se a LARGURA mudou
    if (window.innerWidth === ultimaLargura) return;
    clearTimeout(tRedim); tRedim = setTimeout(ajustarHero, 120);
  });

  /* ---------- 2. Busca ---------- */
  // ?q=termo (vindo de outra página) precisa estar no State antes da 1ª renderização
  var params = new URLSearchParams(window.location.search);
  var termoUrl = (params.get('q') || '').trim();
  if (termoUrl && typeof State !== 'undefined') State.busca = termoUrl;

  document.addEventListener('DOMContentLoaded', function () {
    ajustarHero();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(ajustarHero);

    var form = document.getElementById('busca');
    var input = document.getElementById('busca-input');
    var toggle = document.getElementById('busca-toggle');
    if (!form || !input) return;

    function abrir(abrirPainel) {
      form.classList.toggle('busca--aberta', abrirPainel);
      toggle.setAttribute('aria-expanded', String(abrirPainel));
      if (abrirPainel) setTimeout(function () { input.focus(); }, 30);
    }

    toggle.addEventListener('click', function () {
      abrir(!form.classList.contains('busca--aberta'));
    });

    function buscar(termo) {
      termo = termo.trim().replace(/\s+/g, ' ');
      State.busca = termo;
      State.categoriaSelecionada = 'todos';
      var sel = document.getElementById('filtro-categoria');
      if (sel) sel.value = 'todos';
      document.querySelectorAll('.cat-card.ativa').forEach(function (c) {
        c.classList.remove('ativa'); c.setAttribute('aria-pressed', 'false');
      });
      renderizarVitrine();
      var vitrine = document.getElementById('vitrine');
      if (vitrine && termo) vitrine.scrollIntoView({ behavior: 'smooth', block: 'start' });
      abrir(false);
      input.blur();
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      buscar(input.value);
    });

    input.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (input.value) { input.value = ''; if (State.busca) buscar(''); }
        abrir(false);
      }
    });
    // apagar o texto pelo "x" do campo também limpa a busca
    input.addEventListener('search', function () {
      if (!input.value && State.busca) buscar('');
    });
    document.addEventListener('click', function (e) {
      if (form.classList.contains('busca--aberta') && !form.contains(e.target)) abrir(false);
    });

    if (termoUrl) {
      input.value = termoUrl;
      setTimeout(function () {
        var v = document.getElementById('vitrine');
        if (v) v.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 600);
    }
  });
})();
