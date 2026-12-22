/* «КАНИКУЛЫ АГЕНТА»: 10 заданий на зимние каникулы, по одному в день. За каждое задание взрослый выдаёт букву,
   из букв складывается пароль ВОЛШЕБСТВО и открывает удостоверение агента.
   Листы собираются на устройстве из имён в форме: имена никуда не уходят. */
var Kan = (function () {
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); };

  /* буквы выдаются не по порядку: слово угадывается только к 8-му дню */
  var KEY = [['С', 7], ['О', 2], ['В', 9], ['Ш', 4], ['В', 1], ['Т', 8], ['Л', 3], ['О', 10], ['Б', 6], ['Е', 5]];

  /* тайное имя: как на странице «Агентское имя» (imya.html) */
  var ADJ = {'А': 'Арктический', 'Б': 'Бесшумный', 'В': 'Вьюжный', 'Г': 'Главный', 'Д': 'Дозорный', 'Е': 'Ежевичный', 'Ё': 'Ёлочный', 'Ж': 'Жемчужный', 'З': 'Звёздный', 'И': 'Искристый', 'І': 'Искристый', 'К': 'Космический', 'Л': 'Ледяной', 'М': 'Морозный', 'Н': 'Ночной', 'О': 'Отважный', 'П': 'Пушистый', 'Р': 'Румяный', 'С': 'Серебряный', 'Т': 'Тайный', 'У': 'Уютный', 'Ф': 'Фантастический', 'Х': 'Хрустальный', 'Ц': 'Цветной', 'Ч': 'Честный', 'Ш': 'Шустрый', 'Щ': 'Щедрый', 'Э': 'Электрический', 'Ю': 'Юркий', 'Я': 'Янтарный'};
  var MONTHS = [['Январь', 'Снегирь'], ['Февраль', 'Ключ'], ['Март', 'Компас'], ['Апрель', 'Фонарь'], ['Май', 'Шифр'], ['Июнь', 'Маяк'], ['Июль', 'Вихрь'], ['Август', 'Филин'], ['Сентябрь', 'Барс'], ['Октябрь', 'Енот'], ['Ноябрь', 'Медведь'], ['Декабрь', 'Пингвин']];
  function secret(name, month) {
    var a = ADJ[String(name || '').trim().charAt(0).toUpperCase()];
    return a && month >= 0 && month < 12 ? a + ' ' + MONTHS[month][1] : '';
  }

  /* ---------- рисунки ---------- */
  function bear(w) { return '<svg class="art-s fig" viewBox="92 104 114 166" style="overflow:hidden;width:' + w + 'px" aria-hidden="true">' + figG('party') + '</svg>'; }
  function bird(w) { return '<svg class="art-s fig" viewBox="0 0 96 96" style="width:' + w + 'px" aria-hidden="true">' + figG('bird') + '</svg>'; }
  var SCENES = ['s1', 'walk', 's4', 's5', 's6', 's7', 's8', 's1', 'walk', 's6'];   // s3 не берём: там медведь зевает
  function scene(i) { return figSvg(SCENES[i]); }
  function svg(vb, w, body) { return '<svg viewBox="' + vb + '" style="width:' + w + 'px;flex:none" fill="#fff" stroke="#10262e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">' + body + '</svg>'; }
  var STAR = 'M50 6l13 28 30 3-23 20 7 30-27-16-27 16 7-30L7 37l30-3z';
  function lines(n, h) { var o = ''; for (var i = 0; i < n; i++) o += '<div class="kn-line" style="height:' + (h || 40) + 'px"></div>'; return o; }

  /* ---------- 10 дней ---------- */
  var DAYS = [
    {t: 'Штаб', time: '20–30 минут', need: 'одеяло, подушки, стулья',
      line: 'Каждому агенту нужен штаб. Без штаба даже я сижу на ветке и мёрзну.',
      task: 'Построй штаб из одеял и подушек. Придумай пароль для входа и скажи его взрослому шёпотом.',
      kid: 'Постройте со взрослым домик под столом. Пароль для входа — звук любого животного.',
      work: function () { return '<div class="kn-row kn-grow"><div class="kn-frame" style="flex:1"><span>Нарисуй свой штаб</span></div><div style="width:250px"><div class="kn-lab">Кто есть в штабе:</div>' + lines(5, 48) + '<div class="kn-hint">Пароль не пиши: он секретный.</div></div></div>'; }},
    {t: 'Память', time: '10 минут', need: 'ничего',
      line: 'Агент замечает всё. Даже если кто-то съел одну конфету из вазы.',
      task: 'Минуту смотри на комнату, потом закрой глаза и назови 10 предметов. Взрослый незаметно переставит одну вещь: найди, что изменилось.',
      kid: 'Взрослый ставит в ряд 5 игрушек и прячет одну, пока ты не смотришь. Какой не хватает?',
      work: function () { var o = ''; for (var i = 1; i <= 10; i++) o += '<div class="kn-num"><b>' + i + '</b><span></span></div>'; return '<div class="kn-lab">Что ты запомнил (можно записать после игры):</div><div class="kn-nums kn-grow">' + o + '</div><div class="kn-lab" style="margin-top:12px">Что переставил взрослый:</div>' + lines(2, 44); }},
    {t: 'Шифровка', time: '15–20 минут', need: 'ручка',
      line: 'Пишу тебе секретно. Медвежонок пробовал прочитать, но он путает буквы с цифрами.',
      task: 'Расшифруй записку Семёныча: А — это 1, Б — 2 и так далее. Под каждым числом напиши букву. Потом напиши Семёнычу ответ тем же шифром.',
      kid: 'Раскрась ёлку по коду: кружок — красный, треугольник — жёлтый, квадрат — синий, сама ёлка — зелёная.',
      work: function () {
        var key = 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ'.split('').map(function (c, i) { return '<span><b>' + c + '</b>' + (i + 1) + '</span>'; }).join('');
        var msg = [[20, 29], [14, 16, 13, 16, 5, 6, 24]].map(function (w) { return '<div class="kn-word">' + w.map(function (n) { return '<div><span>' + n + '</span><i></i></div>'; }).join('') + '</div>'; }).join('');
        return '<div class="kn-msg">' + msg + '</div><div class="kn-key">' + key + '</div><div class="kn-lab">Ответ Семёнычу шифром:</div>' + lines(3, 46);
      },
      kidArt: function () {
        return svg('0 0 160 200', 128, '<path d="M80 8L36 70h18L22 118h20L8 170h144l-34-52h20L106 70h18z"/><rect x="68" y="170" width="24" height="24"/><circle cx="70" cy="60" r="7"/><circle cx="98" cy="104" r="7"/><circle cx="52" cy="150" r="7"/><circle cx="116" cy="152" r="7"/><path d="M92 50l8 14h-16zM48 104l8 14h-16zM84 140l8 14h-16z"/><rect x="68" y="92" width="13" height="13"/><rect x="100" y="130" width="13" height="13"/><rect x="28" y="130" width="13" height="13"/>');
      }},
    {t: 'Следы', time: '15 минут', need: 'бумага и карандаш',
      line: 'Настоящий агент узнаёт своих по следам.',
      task: 'Обведи на бумаге тапки всех, кто живёт дома, и подпиши, где чьи. Потом взрослый спрячет один тапок, а ты угадай по рисункам, чей он.',
      kid: 'Обведи свою ладошку и ладошку взрослого. Чья больше и на сколько пальцев?',
      work: function () {
        var r = ''; for (var i = 1; i <= 6; i++) r += '<tr><td>' + i + '</td><td></td><td></td></tr>';
        return '<div class="kn-row kn-grow"><table class="kn-tab kn-tall"><tr><th>№</th><th>Чей тапок</th><th>Длина в ладошках</th></tr>' + r + '</table><div style="width:190px;text-align:center">' + svg('0 0 120 150', 150, '<path d="M60 8C30 8 22 40 24 70c2 30 8 70 36 72 28-2 34-42 36-72C98 40 90 8 60 8z"/><path d="M40 40q20-14 40 0" fill="none"/>') + '<div class="kn-hint">Тайный тапок был:</div>' + lines(1, 36) + '</div></div>';
      }},
    {t: 'Снежинка', time: '20 минут', need: 'бумага и ножницы, взрослый рядом',
      line: 'В штабе Деда Мороза нет ни одной одинаковой снежинки. Сделай свою.',
      task: 'Сложи квадратный листок, как на картинках, и вырежи снежинку. Приклей её туда, где её увидит вся семья.',
      kid: 'Порви белую бумагу на маленькие кусочки и сделайте со взрослым снегопад: наклейте его на синий лист.',
      work: function () {
        var st = [
          ['Квадрат', '<rect x="10" y="10" width="80" height="80"/>'],
          ['Пополам', '<path d="M10 10h80L10 90z"/><path d="M10 90L90 10" stroke-dasharray="6 6"/>'],
          ['Ещё раз', '<path d="M10 90V10l40 40z"/>'],
          ['И ещё', '<path d="M10 90V30l30 30z"/>'],
          ['Вырежи', '<path d="M10 90V30l30 30z"/><path d="M10 48q10 2 10 12M26 66l8 2M18 80q8-6 12 2" fill="none" stroke-dasharray="4 4"/>']
        ].map(function (s, i) { return '<div class="kn-step">' + svg('0 0 100 100', 104, s[1]) + '<span>' + (i + 1) + '. ' + s[0] + '</span></div>'; }).join('');
        return '<div class="kn-steps">' + st + '</div><div class="kn-row kn-grow" style="margin-top:14px"><div class="kn-frame" style="flex:1"><span>Нарисуй, какая получилась снежинка</span></div><div style="width:230px"><div class="kn-lab">Где она висит:</div>' + lines(2, 44) + '</div></div>';
      }},
    {t: 'Тайное добро', time: 'весь день', need: 'ножницы',
      line: 'Самое трудное задание: сделать доброе дело и не попасться.',
      task: 'Незаметно сделай доброе дело для кого-то из семьи и оставь на месте звёздочку. Звёздочки внизу: вырежи их заранее.',
      kid: 'Вместе со взрослым сделайте сюрприз другому члену семьи: заправьте ему кровать или нарисуйте открытку.',
      work: function () {
        var s = ''; for (var i = 0; i < 6; i++) s += '<div class="kn-starc">' + svg('0 0 100 100', 170, '<path d="' + STAR + '" stroke-dasharray="7 5"/>') + '<span>Агент<br>был здесь</span></div>';
        return '<div class="kn-stars kn-grow">' + s + '</div><div class="kn-hint">Режь по пунктиру. Звёздочку можно положить на подушку, на тарелку или в ботинок.</div>';
      }},
    {t: 'Тишина', time: '10 минут', need: 'один носок',
      line: 'Агенты ходят тихо. Медвежонок пока топает, он учится вместе с тобой.',
      task: 'Взрослый прячет носок. Найди его за 5 минут, передвигаясь бесшумно. Если взрослый тебя услышал, замри и начинай с того места, где стоишь.',
      kid: 'Игра «Медвежонок спит»: взрослый сидит с закрытыми глазами, а ты на цыпочках подходишь и касаешься его плеча.',
      work: function () {
        var r = ''; for (var i = 1; i <= 3; i++) r += '<tr><td style="white-space:nowrap">Попытка ' + i + '</td><td></td><td><span class="kn-box"></span> да</td></tr>';
        return '<table class="kn-tab kn-tall"><tr><th></th><th>Где был носок</th><th>Нашёл тихо?</th></tr>' + r + '</table><div class="kn-frame kn-grow" style="margin-top:14px"><span>Нарисуй самое хитрое место, где прятался носок</span></div>';
      }},
    {t: 'Карта', time: '20–30 минут', need: 'карандаш',
      line: 'У каждого агента есть тайник. Покажи мне свой, но только на карте.',
      task: 'Нарисуй в клетках план квартиры сверху, отметь крестиком тайник и спрячь туда что-нибудь. Взрослый ищет по твоей карте.',
      kid: 'Взрослый рисует план твоей комнаты и ставит крестик. Найди по крестику спрятанную игрушку.',
      work: function () { return '<div class="kn-grid kn-grow"><span class="kn-n">С</span></div><div class="kn-hint">Подпиши на карте: дверь, окно, диван. Тайник — крестиком.</div>'; }},
    {t: 'Интервью', time: '15 минут', need: 'ручка',
      line: 'Даже Дед Мороз когда-то был маленьким. Узнай у взрослых их секрет.',
      task: 'Спроси взрослого, какой подарок из детства он помнит лучше всего. Запиши, кого ты спросил, и три слова про этот подарок.',
      kid: 'Спроси бабушку, дедушку или маму про их детский подарок и нарисуй его.',
      work: function () { return '<div class="kn-row"><div style="flex:1"><div class="kn-lab">Кого я спросил:</div>' + lines(1, 40) + '</div><div style="flex:1"><div class="kn-lab">Сколько ему тогда было лет:</div>' + lines(1, 40) + '</div></div><div class="kn-lab" style="margin-top:12px">Три слова про подарок:</div><div class="kn-three"><i></i><i></i><i></i></div><div class="kn-frame kn-grow" style="margin-top:14px"><span>Нарисуй этот подарок</span></div>'; }},
    {t: 'Парад агента', time: '20 минут', need: 'всё, что ты сделал',
      line: 'Последнее испытание. Покажи семье, чему ты научился.',
      task: 'Нарисуй самое трудное задание этих каникул и проведи для семьи парад: покажи штаб, снежинку и карту. После парада скажи взрослому пароль!',
      kid: 'Проведи парад игрушек и покажи семье свою снежинку и домик.',
      work: function () {
        var c = ['Штаб', 'Снежинка', 'Карта', 'Звёздочка добра', 'Ответ шифром'].map(function (x) { return '<div><span class="kn-box"></span>' + x + '</div>'; }).join('');
        return '<div class="kn-row kn-grow"><div class="kn-frame" style="flex:1"><span>Самое трудное задание</span></div><div style="width:230px"><div class="kn-lab">Покажу на параде:</div><div class="kn-check">' + c + '</div><div class="kn-lab" style="margin-top:16px">Кто был на параде:</div>' + lines(3, 44) + '</div></div>';
      }}
  ];

  /* ---------- листы ---------- */
  function day(i) {
    var d = DAYS[i], left = 9 - i, k = KEY[i];
    var route = '<div class="route"><span class="rt">' + (left ? 'До удостоверения агента ещё ' + left + ' ' + (left === 1 ? 'испытание' : left < 5 ? 'испытания' : 'испытаний') : 'Последнее испытание') + '</span><span class="prog" aria-hidden="true"><i style="width:' + Math.round((i + 1) * 10) + '%"></i></span></div>';
    return '<div class="sheet kn"><article class="card"><div class="cin">' + ART.cap() +
      '<div class="chead"><div class="num">День ' + (i + 1) + '</div><div class="t">' + d.t + '</div><div class="stamp">Совершенно секретно</div></div>' + route +
      '<div class="cbody"><div class="joke">' + bird(58) + '<p class="line">' + d.line + ' <i>Семёныч</i></p></div>' +
      '<div class="kn-task">' + d.task + '</div><div class="kn-meta"><span>⏱ ' + d.time + '</span><span>Понадобится: ' + d.need + '</span></div>' +
      '<div class="kn-work">' + d.work() + '</div>' +
      '<div class="kn-foot"><div class="kn-kid">' + (d.kidArt ? d.kidArt() : '') + '<div><b>Малышам 3–6 лет, со взрослым.</b> ' + d.kid + '</div></div>' +
      '<div class="kn-day"><b>Буква дня</b><span>Получи у взрослого после испытания и впиши в клетку</span><em>' + k[1] + '</em><small>«Дело агента» — последний лист</small></div></div>' +
      '<div class="scenebox">' + scene(i) + '</div></div></div></article></div>';
  }

  function adults(kids) {
    var rows = DAYS.map(function (d, i) { return '<tr><td>' + (i + 1) + '</td><td><b>' + d.t + '</b></td><td>' + d.time + '</td><td>' + d.need + '</td></tr>'; }).join('');
    var many = kids.length > 1;
    return '<div class="sheet kn kn-ad"><div class="kn-adh"><div><div class="kn-small">Для взрослых · ' + esc(names(kids)) + '</div><h2>Каникулы агента</h2></div>' + bear(92) + '</div>' +
      '<p class="kn-big">Семёныч набирает новых агентов Деда Мороза. Каждый вечер — одно испытание. За каждое испытание вы выдаёте ' + (many ? 'детям' : 'ребёнку') + ' букву пароля. Когда соберутся все 10 букв, пароль откроет удостоверение агента.</p>' +
      '<ol class="kn-how"><li><b>Сегодня.</b> Вырежьте карточки с буквами (лист 2) и уберите туда, где их не найдут.</li><li><b>Последний лист</b> — «Дело агента». Отрежьте нижнюю часть с удостоверением, сложите её картинкой внутрь и заклейте скотчем. Верх с клетками повесьте на холодильник.</li><li><b>Каждый вечер</b> — лист одного дня. Задание для 7–12 лет вверху, для 3–6 лет внизу.</li><li><b>После испытания</b> отдайте карточку этого дня. Ребёнок вписывает букву в клетку, номер которой указан на листе дня.</li></ol>' +
      '<table class="kn-tab kn-plan"><tr><th>День</th><th>Испытание</th><th>Время</th><th>Понадобится</th></tr>' + rows + '</table>' +
      '<div class="kn-faq"><div><b>Пропустили день?</b> Ничего не теряется. Следующий день начинается, когда удобно, дат в заданиях нет.</div><div><b>Начали поздно?</b> Можно делать по два задания в день или закончить после каникул.</div><div><b>Не хочется сегодня?</b> Агент может взять отгул. Выдайте букву за любое другое доброе дело.</div><div><b>Угадал пароль раньше?</b> Хорошо! Удостоверение всё равно открывается после 10-го дня.</div><div><b>Нет принтера?</b> Задания можно читать с телефона. Напечатать нужно только последний лист, или перепишите клетки от руки.</div><div><b>' + (many ? 'Несколько детей' : 'Если детей несколько') + '?</b> Задания общие, делайте вместе. «Дело агента» у каждого своё.</div></div></div>';
  }

  function letters() {
    var c = KEY.map(function (k, i) { return '<div class="kn-card"><em>' + k[0] + '</em><div><b>После дня ' + (i + 1) + '</b><span>' + DAYS[i].t + '</span><span>в клетку ' + k[1] + '</span></div></div>'; }).join('');
    return '<div class="sheet kn kn-let"><div class="kn-adh"><div><div class="kn-small kn-red">Для взрослых. Не показывайте агенту!</div><h2>Буквы пароля</h2></div>' + bird(80) + '</div>' +
      '<p>Вырежьте карточки по пунктиру и спрячьте. После каждого испытания отдавайте одну карточку, по порядку дней. Если детей несколько, вырежьте этот лист для каждого.</p>' +
      '<div class="kn-cards">' + c + '</div></div>';
  }

  function delo(kid) {
    var cells = ''; for (var i = 1; i <= 10; i++) cells += '<div><i>' + i + '</i></div>';
    var sn = secret(kid.name, kid.month);
    return '<div class="sheet kn kn-delo"><div class="kn-dt"><div class="kn-small">Тайная почта Деда Мороза</div><h2>Дело агента</h2><div class="kn-name">' + esc(kid.name) + '</div>' +
      '<p>Каждый вечер вписывай букву дня в клетку с её номером. Когда все 10 клеток заполнены, скажи пароль взрослому.</p></div>' +
      '<div class="kn-cells">' + cells + '</div>' +
      '<div class="kn-dmid">' + bird(110) + '<p>Пароль откроет удостоверение агента. Не подглядывай: Семёныч заметит.</p>' + bear(104) + '</div>' +
      '<div class="cut"><span>✂ отрежьте здесь · удостоверение сложите картинкой внутрь и заклейте скотчем</span></div>' +
      '<div class="kn-cert"><div class="kn-photo">Нарисуй<br>свой портрет</div><div class="kn-cin"><div class="kn-cn">Удостоверение агента № 2027</div><div class="kn-cname">' + esc(kid.name) + '</div>' +
      '<div class="kn-cl">Агент Деда Мороза</div><div class="kn-cl">Тайное имя: ' + (sn ? '<b>' + esc(sn) + '</b>' : '<span class="kn-blank"></span>') + '</div><div class="kn-cl t">Принят на службу «<span class="kn-blank s"></span>» января 2027</div>' +
      '<div class="kn-sign"><span>Семёныч <span class="kn-foot1">' + ART.foot() + '</span></span><span>Медвежонок ' + bear(56) + '</span></div></div></div></div>';
  }

  function names(kids) { var n = kids.map(function (k) { return k.name; }); return n.length < 2 ? n[0] || '' : n.slice(0, -1).join(', ') + ' и ' + n[n.length - 1]; }

  /* весь файл: правила, буквы, 10 дней, «Дело агента» каждому */
  function sheets(kids) {
    var o = [adults(kids), letters()];
    for (var i = 0; i < 10; i++) o.push(day(i));
    kids.forEach(function (k) { o.push(delo(k)); });
    return o;
  }

  return {sheets: sheets, secret: secret, MONTHS: MONTHS, KEY: KEY};
})();

/* ---------- страница kanikuly.html ---------- */
(function () {
  var $ = function (s) { return document.querySelector(s); };
  if (!$('#kn-app')) return;
  var P = CONFIG.prices, MAX = 4, KEYS = 'kan1';
  var fmt = function (n) { return n.toFixed(2).replace('.', ',') + ' BYN'; };
  var st = {kids: [{name: '', month: -1}], paid: false};
  try { var s = JSON.parse(localStorage.getItem(KEYS)); if (s && s.kids && s.kids.length) st = s; } catch (e) {}
  if (CONFIG.free) { st.paid = true; if (st.plan === 'a1') st.plan = ''; var okp = $('#kn-get .kn-ok'); if (okp) okp.textContent = 'Сейчас бесплатно: все листы открыты.'; }   // бесплатный период
  var save = function () { try { localStorage.setItem(KEYS, JSON.stringify(st)); } catch (e) {} };
  var price = function () { return st.kids.length > 1 ? P.kanTeam : P.kan; };
  var rub = function () { return st.kids.length > 1 ? P.kanTeamRub : P.kanRub; };
  var ready = function () { return st.kids.filter(function (k) { return k.name.trim(); }); };
  var FREE = {0: 1, 2: 1};    // без оплаты видно правила и первый день
  var TG = !CONFIG.demo && window.Pay && Pay.on();   // оплата через Telegram и код; иначе демо-кнопка

  var box = $('#kn-kids');
  function form() {
    box.innerHTML = st.kids.map(function (k, i) {
      return '<fieldset class="kn-kidf"><legend class="pc-vh">Агент ' + (i + 1) + '</legend>' +
        '<label class="kn-f">Имя' + (st.kids.length > 1 ? ' ' + (i + 1) + '-го агента' : ' агента') + '<input data-i="' + i + '" data-k="name" maxlength="16" autocomplete="off" value="' + String(k.name).replace(/"/g, '&quot;') + '" placeholder="Например, Миша"></label>' +
        '<label class="kn-f">Месяц рождения <small>для тайного имени, можно пропустить</small><select data-i="' + i + '" data-k="month"><option value="-1">Не выбирать</option>' +
        Kan.MONTHS.map(function (m, j) { return '<option value="' + j + '"' + (+k.month === j ? ' selected' : '') + '>' + m[0] + '</option>'; }).join('') + '</select></label>' +
        (st.kids.length > 1 ? '<button type="button" class="pc-link" data-del="' + i + '">Убрать</button>' : '') + '</fieldset>';
    }).join('');
    $('#kn-add').hidden = st.kids.length >= (st.paid && st.plan === 'a1' ? 1 : MAX);
    sum();
  }
  function sum() {
    $('#kn-price').textContent = fmt(price()) + ' · ' + rub() + ' ₽';
    $('#kn-p1').textContent = fmt(P.kan); $('#kn-p2').textContent = fmt(P.kanTeam);
    if (!TG) $('#kn-pay').textContent = 'Оплатить ' + fmt(price()) + ' (демо)';
    else $('#kn-how').innerHTML = Pay.box('Здравствуйте! Хочу оплатить «Каникулы агента» для ' + ['одного ребёнка', 'двоих детей', 'троих детей', 'четверых детей'][st.kids.length - 1] + ': ' + fmt(price()) + ' (из России ' + rub() + ' ₽). Пришлите, пожалуйста, способ оплаты и код.');
    var sn = ready().map(function (k) { var s = Kan.secret(k.name, +k.month); return s ? k.name.trim() + ': ' + s : ''; }).filter(Boolean);
    $('#kn-secret').textContent = sn.length ? 'Тайное имя в удостоверении — ' + sn.join(', ') + '.' : '';
  }
  box.addEventListener('input', function (e) {
    var t = e.target; if (!t.dataset.k) return;
    st.kids[+t.dataset.i][t.dataset.k] = t.dataset.k === 'month' ? +t.value : t.value;
    save(); sum(); clearTimeout(form.t); form.t = setTimeout(preview, 400);
  });
  box.addEventListener('click', function (e) {
    var b = e.target.closest('[data-del]'); if (!b) return;
    st.kids.splice(+b.dataset.del, 1); save(); form(); preview();
  });
  $('#kn-add').onclick = function () { if (st.kids.length < MAX) { st.kids.push({name: '', month: -1}); save(); form(); box.querySelector('fieldset:last-child input').focus(); preview(); } };

  /* превью листов */
  var list = [];
  function kidsNow() { var r = ready(); return r.length ? r.map(function (k) { return {name: k.name.trim(), month: +k.month}; }) : [{name: 'Агент', month: -1}]; }
  function preview() {
    list = Kan.sheets(kidsNow());
    var g = $('#kn-sheets');
    g.innerHTML = list.map(function (h, i) {
      var lock = !st.paid && !FREE[i];
      return '<button type="button" class="kn-th' + (lock ? ' lock' : '') + '" data-n="' + i + '" aria-label="Лист ' + (i + 1) + (lock ? ', откроется после оплаты' : ', открыть крупно') + '"><div class="kn-host">' + h + '</div><span class="pc-n">' + (i + 1) + ' / ' + list.length + '</span>' + (lock ? '<span class="kn-lock">Откроется после оплаты</span>' : '') + '</button>';
    }).join('');
    fit();
    $('#kn-buy').hidden = st.paid; $('#kn-get').hidden = !st.paid;
  }
  function fit() {
    [].forEach.call(document.querySelectorAll('.kn-th'), function (c) {
      var w = c.clientWidth || 180; c.querySelector('.kn-host').style.transform = 'scale(' + (w / 794) + ')'; c.style.height = Math.round(1123 * w / 794) + 'px';
    });
  }
  addEventListener('resize', fit);

  /* крупно */
  var dlg = $('#kn-big'), cur = 0;
  function open(i) {
    var ok = function (j) { return st.paid || FREE[j]; };
    cur = i; var body = dlg.querySelector('.pc-big-body');
    body.innerHTML = '<div class="kn-host">' + list[i] + '</div>';
    if (!dlg.open) dlg.showModal();
    var w = Math.min(body.clientWidth || 794, 794);
    body.firstChild.style.transform = 'scale(' + (w / 794) + ')'; body.style.height = Math.round(1123 * w / 794) + 'px';
    dlg.querySelector('.pc-big-n').textContent = 'Лист ' + (i + 1) + ' из ' + list.length;
    var p = i - 1; while (p >= 0 && !ok(p)) p--;
    var n = i + 1; while (n < list.length && !ok(n)) n++;
    dlg.querySelector('.pc-prev').disabled = p < 0; dlg.querySelector('.pc-prev').onclick = function () { if (p >= 0) open(p); };
    dlg.querySelector('.pc-next').disabled = n >= list.length; dlg.querySelector('.pc-next').onclick = function () { if (n < list.length) open(n); };
  }
  $('#kn-sheets').addEventListener('click', function (e) {
    var b = e.target.closest('.kn-th'); if (!b) return;
    if (b.classList.contains('lock')) { $('#kn-buy').scrollIntoView({behavior: 'smooth', block: 'center'}); return; }
    open(+b.dataset.n);
  });
  dlg.querySelector('.pc-x').onclick = function () { dlg.close(); };
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

  /* оплата: пока демо, как в квесте */
  var warn = $('#kn-warn');
  $('#kn-pay').onclick = function () {
    if (!ready().length) { warn.textContent = 'Впишите имя агента: оно будет в удостоверении.'; box.querySelector('input').focus(); return; }
    warn.textContent = '';
    st.paid = true; save(); preview();
    $('#kn-get').scrollIntoView({behavior: 'smooth', block: 'center'});
  };
  $('#kn-pdf').onclick = async function () {
    var b = this; if (b.disabled) return;
    var label = b.textContent, note = $('#kn-note'); b.disabled = true; note.textContent = '';
    try {
      var blob = await Pdf.make(Kan.sheets(kidsNow()), function (i, n) { b.textContent = 'Готовим лист ' + i + ' из ' + n + '…'; });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'kanikuly-agenta.pdf';
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 30000);
      note.textContent = 'Готово: файл kanikuly-agenta.pdf скачан. Печатайте на A4, масштаб 100% («по размеру страницы»).';
    } catch (e) { note.textContent = 'Этот браузер не смог собрать PDF. Откройте страницу в Chrome или Safari.'; }
    finally { b.textContent = label; b.disabled = false; }
  };
  $('#kn-again').onclick = function () { st.paid = false; st.plan = ''; save(); form(); preview(); };
  if (TG) {
    $('#kn-codef').hidden = false;
    var cerr = $('#kn-cerr'), cin = $('#kn-code');
    $('#kn-apply').onclick = async function () {
      var b = this; if (b.disabled) return; cerr.textContent = '';
      if (!ready().length) { warn.textContent = 'Впишите имя агента: оно будет в удостоверении.'; box.querySelector('input').focus(); return; }
      b.disabled = true;
      try {
        var p = await Pay.product(cin.value);
        if (!p) cerr.textContent = 'Код не подошёл. Проверьте буквы и цифры: в кодах нет букв O, I, L и цифр 0, 1.';
        else if (p !== 'a1' && p !== 'a2') cerr.textContent = 'Это код на квест или «Новогоднее утро». Его вводят на странице квеста.';
        else if (p === 'a1' && st.kids.length > 1) cerr.textContent = 'Этот код на одного агента. Уберите лишних или напишите нам в Telegram, поменяем код.';
        else { st.paid = true; st.plan = p; save(); cin.value = ''; form(); preview(); $('#kn-get').scrollIntoView({behavior: 'smooth', block: 'center'}); }
      } finally { b.disabled = false; }
    };
    cin.addEventListener('keydown', function (e) { if (e.key === 'Enter') $('#kn-apply').click(); });
  } else $('#kn-again').hidden = false;

  form(); preview();
})();
