/* Общие страницы: цены из config.js, рисунки героев, почта и Telegram. */
(function () {
  var P = CONFIG.prices, fmt = function (n) { return String(n.toFixed(2)).replace('.', ',') + ' BYN'; };
  var map = {one: fmt(P.one), team: fmt(P.team), oneRub: P.oneRub + ' ₽', teamRub: P.teamRub + ' ₽', code: fmt(P.code)};
  [].forEach.call(document.querySelectorAll('[data-price]'), function (e) { e.textContent = map[e.dataset.price]; });
  if (CONFIG.free) [].forEach.call(document.querySelectorAll('[data-free]'), function (e) { e.textContent = e.dataset.free; });   /* бесплатный период: вместо цены */
  [].forEach.call(document.querySelectorAll('[data-fig]'), function (e) { e.innerHTML = figSvg(e.dataset.fig); });
  var tg = 'https://t.me/' + CONFIG.feedback;
  [].forEach.call(document.querySelectorAll('[data-mail]'), function (e) { e.href = 'mailto:' + CONFIG.email; var s = e.querySelector('span') || e; s.textContent = CONFIG.email; });
  [].forEach.call(document.querySelectorAll('[data-tg]'), function (e) { e.href = tg; var s = e.querySelector('span') || e; s.textContent = '@' + CONFIG.feedback; });
})();
/* Статистика для общих страниц: Яндекс Метрика, если в config.js указан номер счётчика. Вебвизор выключен. */
if (CONFIG.metrika) (function (m, e, t, r, i, k, a) { m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); }; m[i].l = 1 * new Date(); k = e.createElement(t); a = e.getElementsByTagName(t)[0]; k.async = 1; k.src = r; a.parentNode.insertBefore(k, a); })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js', 'ym'), ym(CONFIG.metrika, 'init', {clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: false});
