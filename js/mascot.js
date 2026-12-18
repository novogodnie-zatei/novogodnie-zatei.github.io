/* Снегирь Семёныч: помощник в углу экрана. Отвечает на частые вопросы, свой вопрос ведёт в Telegram или на почту. */
(function () {
  if (window.Semyonych) return; window.Semyonych = 1;
  var tg = 'https://t.me/' + CONFIG.feedback, mail = 'mailto:' + CONFIG.email;
  var QA = [
    ['Что это за сайт?', 'Здесь новогодние затеи для детей 3–14 лет и всей семьи. Бесплатно: письмо от Деда Мороза с именем ребёнка. Платно: квест по дому для детей 3–12 лет, где загадки ведут к подарку.'],
    ['Как распечатать карточки?', 'Откройте готовый квест, вкладку «Печать», нажмите «Скачать PDF для печати». Это файл со всеми карточками: печатайте дома или в копицентре, хватит чёрно-белой печати.'],
    ['Можно без принтера?', 'Да. В анкете выберите «Играем с телефона»: загадки показывает телефон, а по дому лежат бумажки с номерами.'],
    ['Как оплатить?', 'Напишите нам в Telegram: пришлём способ оплаты и код доступа. Письмо и первые две карточки квеста бесплатно.'],
    ['Сайт не открывается', 'Если включён VPN или вы не в Беларуси, откройте запасной адрес novogodnie-zatei.github.io.']
  ];
  var bird = typeof figSvg === 'function' ? figSvg('bird') : '';
  var w = document.createElement('div'); w.className = 'sem';
  w.innerHTML = '<div class="sem-box" id="semBox" role="dialog" aria-label="Помощник Семёныч" hidden>' +
    '<div class="sem-head"><b>Семёныч</b><span>помощник Деда Мороза</span><button class="sem-x" aria-label="Закрыть">×</button></div>' +
    '<div class="sem-body"><p class="sem-say">Привет! Я снегирь Семёныч. С чем помочь?</p><div class="sem-q">' +
    QA.map(function (x, i) { return '<button data-q="' + i + '">' + x[0] + '</button>'; }).join('') + '</div><div class="sem-a" aria-live="polite"></div>' +
    '<p class="sem-own">Свой вопрос: <a href="' + tg + '" target="_blank" rel="noopener">Telegram</a> или <a href="' + mail + '">почта</a></p></div></div>' +
    '<button class="sem-btn" aria-expanded="false" aria-controls="semBox" aria-label="Задать вопрос Семёнычу">' + bird + '<span>Вопрос?</span></button>';
  document.body.appendChild(w);
  var box = w.querySelector('.sem-box'), btn = w.querySelector('.sem-btn'), ans = w.querySelector('.sem-a');
  function toggle(open) { box.hidden = !open; btn.setAttribute('aria-expanded', open); if (open) w.querySelector('.sem-q button').focus(); }
  btn.onclick = function () { toggle(box.hidden); };
  w.querySelector('.sem-x').onclick = function () { toggle(false); btn.focus(); };
  w.querySelector('.sem-q').onclick = function (e) { var i = e.target.dataset && e.target.dataset.q; if (i == null) return; ans.innerHTML = '<p class="sem-you">' + QA[i][0] + '</p><p class="sem-say">' + QA[i][1] + '</p>'; ans.scrollIntoView({block: 'nearest'}); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) { toggle(false); btn.focus(); } });
})();
