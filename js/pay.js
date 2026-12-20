/* ОПЛАТА ЧЕРЕЗ TELEGRAM, когда сервера нет. Покупатель пишет в канал поддержки, получает способ оплаты, платит
   и получает код. Код проверяется здесь, в браузере: в data/codes.js лежат только отпечатки кодов (SHA-256 с солью),
   самих кодов на сайте нет. Сервер не нужен, но и «погасить» код после первого ввода нельзя. */
var Pay = (function () {
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); };
  var tg = function () { return CONFIG.feedback || ''; };
  var norm = function (c) { return String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); };
  async function hash(s) {
    var b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
    return Array.from(new Uint8Array(b), function (x) { return x.toString(16).padStart(2, '0'); }).join('').slice(0, 16);
  }
  /* что открывает код: строка вида 'k1', 'a2', 'u' или null */
  async function product(code) {
    var c = norm(code); if (c.length < 8 || !window.CODES) return null;
    return CODES.h[await hash(CODES.s + c)] || null;
  }
  function copy(t) {
    try { if (navigator.clipboard) return navigator.clipboard.writeText(t).then(function () { return true; }, function () { return false; }); } catch (e) {}
    return Promise.resolve(false);
  }
  /* блок «как купить»: текст заказа, кнопка «Написать в Telegram» и шаги */
  function box(order) {
    return '<div class="tgpay"><b>Оплата через Telegram</b>' +
      '<ol><li>Нажмите кнопку: текст заказа скопируется, откроется наш канал.</li><li>В канале нажмите «Сообщение» и вставьте текст. Пришлём, как оплатить из Беларуси или из России.</li><li>После оплаты пришлём код. Введите его ниже, и всё откроется.</li></ol>' +
      '<p class="tgorder">' + esc(order) + '</p>' +
      '<button type="button" class="btn wide" data-tg="' + esc(order) + '">Написать в Telegram</button>' +
      '<p class="tgnote" role="status"></p></div>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-tg]'); if (!b) return;
    var note = b.parentNode.querySelector('.tgnote'), t = b.getAttribute('data-tg');
    window.open('https://t.me/' + tg(), '_blank', 'noopener');
    copy(t).then(function (ok) { if (note) note.textContent = ok ? 'Текст заказа скопирован. В Telegram нажмите «Сообщение» и вставьте его. Если Telegram не открылся, найдите канал @' + tg() + '.' : 'Скопируйте текст заказа выше и отправьте его в канал @' + tg() + ' (кнопка «Сообщение»).'; });
  });
  return {on: function () { return !!tg() && !!window.CODES; }, box: box, product: product, norm: norm};
})();
