/* «НОВОГОДНЕЕ УТРО»: допродажа к квесту. Записка «Подарки доставлены», бирки на подарки и раскраска с именем.
   Собирается на устройстве из имён в анкете, как и сам квест: имя никуда не уходит. */
var Utro = (function () {
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); };
  var UNTIL = new Date('2026-12-30T20:00:00+03:00').getTime();   // после этого «Утро» не предлагаем: не успеют распечатать
  function crop(vb, w) { return '<svg class="art-s fig" viewBox="' + vb + '" style="overflow:hidden;width:' + w + 'px" aria-hidden="true">' + figG('party') + '</svg>'; }
  function bear(w) { return crop('92 104 114 166', w); }
  function bird(w) { return '<svg class="art-s fig" viewBox="0 0 96 96" style="width:' + w + 'px" aria-hidden="true">' + figG('bird') + '</svg>'; }
  function ic(id, s) { return '<svg class="ic" viewBox="0 0 64 64" style="font-size:' + s + 'px" aria-hidden="true">' + (ICONS[id] || '') + '</svg>'; }
  function who(names) { return names.length === 1 ? names[0] : names.slice(0, -1).join(', ') + ' и ' + names[names.length - 1]; }
  function note(names) {
    var many = names.length > 1, tags = [];
    names.forEach(function (n) { tags.push(['bird', 'Агенту ' + esc(n) + '.<br>Лично в руки']); });
    [['gift', 'Проверено Семёнычем.<br>Не трясти!'], ['star', 'Открывать 1 января.<br>Можно с утра'], ['heart', 'Осторожно:<br>внутри радость']].forEach(function (t) { if (tags.length < 4) tags.push(t); });
    return '<div class="sheet utro"><article class="letter un"><div class="cin"><div class="cbody">' +
      '<div class="uhead"><div><div class="small">Тайная почта Деда Мороза</div><h3>' + esc(who(names)) + ', доброе утро!</h3></div>' + bird(96) + '</div>' +
      '<p>Подарки доставлены. Сани приземлились ровно в полночь, Семёныч лично проверил адрес и пересчитал коробки. Медвежонок хотел заглянуть внутрь, но мы его не пустили.</p>' +
      '<p><b>Хорошего ' + (many ? 'вам' : 'тебе') + ' года, ' + (many ? 'агенты' : 'агент') + '!</b></p>' +
      '<div class="ufoot"><p class="sign">Дед Мороз<br><span>Доставку подтверждаю. Агент Семёныч</span></p><div class="stampbig">ДОСТАВЛЕНО<br><span>01.01.2027</span></div>' + bear(104) + '</div>' +
      '</div></div></article><div class="cut"><span>✂ вырежьте бирки по пунктиру и привяжите к подаркам</span></div>' +
      '<div class="tags">' + tags.slice(0, 4).map(function (t) { return '<div class="tag">' + (t[0] === 'bird' ? bird(70) : ic(t[0], 62)) + '<div>' + t[1] + '</div></div>'; }).join('') + '</div></div>';
  }
  function paint(name) {
    var n = name.toUpperCase(), fs = n.length <= 5 ? 110 : n.length <= 8 ? 84 : n.length <= 11 ? 64 : 50;
    var fl = [[60, 330], [690, 320], [330, 300], [40, 880], [700, 860]].map(function (p) { return '<div class="fl" style="left:' + p[0] + 'px;top:' + p[1] + 'px">' + ic('flake', 44) + '</div>'; }).join('');
    return '<div class="sheet utro paint"><div class="ptop">Раскраска агента</div>' +
      '<svg class="banner" viewBox="0 0 700 220" aria-hidden="true"><path d="M20 60Q350 0 680 60L660 190Q350 140 40 190Z"/><path d="M20 60L-10 50 10 120-10 190H40"/><path d="M680 60L710 50 690 120 710 190H660"/>' +
      '<text x="350" y="' + (120 + fs * .3) + '" text-anchor="middle" style="font-size:' + fs + 'px">' + esc(n) + '</text></svg>' +
      '<div class="pscene">' + crop('0 15 600 270', 720) + '</div><div class="prow">' + ic('gift', 100) + ic('tree', 150) + ic('gift', 80) + '</div>' + fl +
      '<div class="ptask">Найди 5 снежинок и раскрась их синим</div></div>';
  }
  return {
    open: function () { return !!CONFIG.paid && Date.now() < UNTIL; },   // платное включается в config.js: paid: true
    /* q.kids: имена всех детей. Записка с бирками одна на семью, раскраска своя каждому */
    sheets: function (q) { var names = q.kids.map(function (k) { return k.name; }); return [note(names)].concat(names.map(paint)); }
  };
})();
