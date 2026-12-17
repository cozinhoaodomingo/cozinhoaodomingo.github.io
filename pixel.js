/* Cozinho ao Domingo: Pixel da Meta só com consentimento (RGPD).
   Uso: cadTrack('Evento', {params}, {eventID:'...'}) em qualquer página. */
(function () {
  var PIXEL_ID = '2344200569699687';
  var KEY = 'cad_consent';
  var queue = [];
  var loaded = false;

  function loadPixel() {
    if (loaded) return;
    loaded = true;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', PIXEL_ID);
    fbq('track', 'PageView');
    queue.forEach(function (a) { fbq.apply(null, a); });
    queue = [];
  }

  window.cadTrack = function (name, params, opts) {
    var args = opts ? ['track', name, params || {}, opts] : ['track', name, params || {}];
    if (loaded && window.fbq) fbq.apply(null, args); else queue.push(args);
  };

  function choice() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function banner() {
    if (document.getElementById('cad-cookies')) return;
    var css = document.createElement('style');
    css.textContent =
      '#cad-cookies{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;background:#fff;color:#1d2433;border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.22);padding:18px 20px;font:15px/1.45 Figtree,system-ui,sans-serif}' +
      '#cad-cookies p{margin:0 0 12px}#cad-cookies a{color:#1f4fb5}' +
      '#cad-cookies .b{display:flex;gap:10px;flex-wrap:wrap}' +
      '#cad-cookies button{flex:1;min-width:130px;border:0;border-radius:10px;padding:11px 14px;font:700 15px Figtree,system-ui,sans-serif;cursor:pointer}' +
      '#cad-cookies .y{background:#1f4fb5;color:#fff}#cad-cookies .n{background:#eef1f7;color:#1d2433}';
    document.head.appendChild(css);
    var d = document.createElement('div');
    d.id = 'cad-cookies';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-label', 'Cookies');
    d.innerHTML = '<p>Usamos cookies da Meta para medir os nossos anúncios. Só os ativamos se aceitares. <a href="privacidade.html#cookies">Saber mais</a></p>' +
      '<div class="b"><button class="n" type="button">Recusar</button><button class="y" type="button">Aceitar</button></div>';
    document.body.appendChild(d);
    d.querySelector('.y').onclick = function () { save('yes'); d.remove(); loadPixel(); };
    d.querySelector('.n').onclick = function () { save('no'); d.remove(); queue = []; };
  }

  window.cadCookieSettings = function () {
    try { localStorage.removeItem(KEY); } catch (e) {}
    banner();
  };

  function start() {
    var c = choice();
    if (c === 'yes') loadPixel();
    else if (c !== 'no') banner();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
