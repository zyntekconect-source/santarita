/* ================================================================
   SANTA RITA — cookies.js
   Aviso de cookies (LGPD) + bloqueio do Google Maps até o visitante aceitar.

   - Essenciais (sempre ativos): carrinho, favoritos e a própria escolha
     de cookies, guardados no navegador (localStorage).
   - Terceiros (opcional): mapa do Google Maps no rodapé, que grava
     cookies do Google. Só carrega se o visitante aceitar.

   A escolha fica salva em localStorage, na chave "sr_consentimento".
   Para mostrar o aviso de novo, use um link com o atributo data-abrir-cookies.
   ================================================================ */
(function () {
  'use strict';

  var CHAVE = 'sr_consentimento';
  var VERSAO = 1; // aumente se mudar a política: todos verão o aviso de novo

  function lerEscolha() {
    try {
      var e = JSON.parse(localStorage.getItem(CHAVE) || 'null');
      return e && e.versao === VERSAO ? e : null;
    } catch (err) { return null; }
  }

  function salvarEscolha(terceiros) {
    var e = { versao: VERSAO, terceiros: !!terceiros, data: new Date().toISOString() };
    try { localStorage.setItem(CHAVE, JSON.stringify(e)); } catch (err) {}
    return e;
  }

  /* ---------- Conteúdo de terceiros (Google Maps) ---------- */
  function aplicarEscolha(escolha) {
    var liberado = !!(escolha && escolha.terceiros);
    document.querySelectorAll('[data-consent-src]').forEach(function (frame) {
      var aviso = frame.parentElement && frame.parentElement.querySelector('.mapa-bloqueado');
      if (liberado) {
        if (!frame.src) frame.src = frame.getAttribute('data-consent-src');
        frame.hidden = false;
        if (aviso) aviso.hidden = true;
      } else {
        frame.removeAttribute('src');
        frame.hidden = true;
        if (aviso) aviso.hidden = false;
      }
    });
  }

  /* ---------- Aviso ---------- */
  var banner;

  function criarBanner() {
    banner = document.createElement('div');
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-live', 'polite');
    banner.setAttribute('aria-label', 'Aviso de cookies');
    banner.innerHTML =
      '<div class="cookie-banner__txt">' +
        '<strong>Sua privacidade</strong>' +
        '<p>Usamos armazenamento no seu navegador para o carrinho e os favoritos funcionarem. ' +
        'Com a sua permissão, também carregamos o mapa do Google, que usa cookies próprios. ' +
        '<a href="politica-de-privacidade.html">Política de Privacidade</a></p>' +
      '</div>' +
      '<div class="cookie-banner__acoes">' +
        '<button type="button" class="btn btn--ghost btn--sm" data-cookie="essenciais">Somente essenciais</button>' +
        '<button type="button" class="btn btn--azul btn--sm" data-cookie="todos">Aceitar todos</button>' +
      '</div>';
    document.body.appendChild(banner);

    banner.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-cookie]');
      if (!btn) return;
      var escolha = salvarEscolha(btn.getAttribute('data-cookie') === 'todos');
      aplicarEscolha(escolha);
      fecharBanner();
    });
  }

  function abrirBanner() {
    if (!banner) criarBanner();
    banner.hidden = false;
    requestAnimationFrame(function () { banner.classList.add('aberto'); });
  }

  function fecharBanner() {
    if (!banner) return;
    banner.classList.remove('aberto');
    setTimeout(function () { banner.hidden = true; }, 300);
  }

  window.abrirPreferenciasCookies = abrirBanner;

  document.addEventListener('DOMContentLoaded', function () {
    var escolha = lerEscolha();
    aplicarEscolha(escolha);
    if (!escolha) abrirBanner();

    // links "Preferências de cookies"
    document.addEventListener('click', function (e) {
      var link = e.target.closest('[data-abrir-cookies]');
      if (link) { e.preventDefault(); abrirBanner(); }
    });

    // botão "Ver mapa" no lugar do mapa bloqueado = aceitar conteúdo de terceiros
    document.addEventListener('click', function (e) {
      if (!e.target.closest('[data-carregar-mapa]')) return;
      aplicarEscolha(salvarEscolha(true));
      fecharBanner();
    });
  });
})();
