(function () {
  var d = document, body = d.body;
  var PITCH = +body.dataset.pitch || 3;   // segundos da VSL até liberar a oferta
  var KEY = 'offerShown' + PITCH;
  var shown = false;

  // Data de hoje (MM/DD/YYYY)
  var t = new Date();
  d.getElementById('today').textContent =
    ('0' + (t.getMonth() + 1)).slice(-2) + '/' + ('0' + t.getDate()).slice(-2) + '/' + t.getFullYear();

  // 2ª tabela de preços = cópia da 1ª
  d.getElementById('offer-2').appendChild(d.querySelector('#offer .pricing').cloneNode(true));

  var imgs = d.querySelectorAll('img[data-src]');
  function loadImgs() {
    for (var i = 0; i < imgs.length; i++) if (!imgs[i].src) imgs[i].src = imgs[i].dataset.src;
  }

  // Revela a oferta
  function reveal() {
    if (shown) return;
    shown = true;
    loadImgs();
    d.querySelectorAll('.delay').forEach(function (e) { e.classList.remove('delay'); });
    try { localStorage.setItem(KEY, 1); } catch (e) {}
    startCountdown();
  }

  // Contador (persistente na sessão)
  function startCountdown() {
    var el = d.getElementById('countdown');
    var p = el.dataset.time.split(':');
    var start;
    try { start = +sessionStorage.getItem('cdStart') || Date.now(); sessionStorage.setItem('cdStart', start); }
    catch (e) { start = Date.now(); }
    var end = start + (p[0] * 60 + +p[1]) * 1000;
    (function tick() {
      var s = Math.max(0, Math.round((end - Date.now()) / 1000));
      el.textContent = ('0' + Math.floor(s / 60)).slice(-2) + ':' + ('0' + s % 60).slice(-2);
      if (s) setTimeout(tick, 1000);
    })();
  }

  // Acompanha o tempo assistido do player VTurb
  function check(time, autoplay) {
    if (!autoplay && typeof time === 'number' && time >= PITCH) reveal();
  }
  function watch() {
    if (shown) return;
    var el = d.querySelector('vturb-smartplayer');
    if (el) {
      el.addEventListener('video:timeupdate', function (e) {
        var x = e.detail || {};
        check(typeof x === 'number' ? x : x.currentTime != null ? x.currentTime : x.time, x.smartAutoPlay);
      });
      return;
    }
    var sp = window.smartplayer && smartplayer.instances && smartplayer.instances[0];
    if (sp && sp.on) {
      sp.on('timeupdate', function () { check(sp.video && sp.video.currentTime, sp.smartAutoPlay); });
      return;
    }
    setTimeout(watch, 1000);
  }

  var seen = false;
  try { seen = localStorage.getItem(KEY); } catch (e) {}
  if (seen) reveal(); else watch();

  // Pré-carrega as imagens da oferta em segundo plano
  window.addEventListener('load', function () { setTimeout(loadImgs, 6000); });

  // Bloqueia clique direito, arrastar imagem e atalhos de inspeção
  d.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  d.addEventListener('dragstart', function (e) { if (e.target.tagName === 'IMG') e.preventDefault(); });
  d.addEventListener('keydown', function (e) {
    var c = e.code || '', k = c.indexOf('Key') === 0 ? c.slice(3).toLowerCase() : (e.key || '').toLowerCase(), m = e.ctrlKey || e.metaKey;
    if (k === 'f12' || (m && (e.shiftKey || e.altKey) && 'ijc'.indexOf(k) > -1) || (m && (k === 'u' || k === 's'))) e.preventDefault();
  });
})();
