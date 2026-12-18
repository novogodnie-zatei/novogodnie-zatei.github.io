/* Общие страницы: цены из config.js, рисунки героев, почта и Telegram. */
(function () {
  var P = CONFIG.prices, fmt = function (n) { return String(n.toFixed(2)).replace('.', ',') + ' BYN'; };
  var map = {one: fmt(P.one), team: fmt(P.team), oneRub: P.oneRub + ' ₽', teamRub: P.teamRub + ' ₽', code: fmt(P.code)};
  [].forEach.call(document.querySelectorAll('[data-price]'), function (e) { e.textContent = map[e.dataset.price]; });
  [].forEach.call(document.querySelectorAll('[data-fig]'), function (e) { e.innerHTML = figSvg(e.dataset.fig); });
  var tg = 'https://t.me/' + CONFIG.feedback;
  [].forEach.call(document.querySelectorAll('[data-mail]'), function (e) { e.href = 'mailto:' + CONFIG.email; var s = e.querySelector('span') || e; s.textContent = CONFIG.email; });
  [].forEach.call(document.querySelectorAll('[data-tg]'), function (e) { e.href = tg; var s = e.querySelector('span') || e; s.textContent = '@' + CONFIG.feedback; });
})();
