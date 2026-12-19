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
/* Шапка: вместо надписи две лапки снегиря, меню прячется в бургер на телефоне. */
(function () {
  var top = document.querySelector('.top'); if (!top || top.dataset.menu) return; top.dataset.menu = 1;
  var logo = top.querySelector('.logo'), nav = top.querySelector('.nav');
  if (logo) {
    logo.setAttribute('aria-label', 'Новогодние затеи, на главную');
    logo.innerHTML = '<svg viewBox="0 0 64 44" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(2 8) scale(.85) rotate(-10 20 20)"><path d="M20 23V36"/><path d="M20 23L9 8"/><path d="M20 23L20 5"/><path d="M20 23L31 8"/></g><g transform="translate(30 0) scale(.85) rotate(10 20 20)"><path d="M20 23V36"/><path d="M20 23L9 8"/><path d="M20 23L20 5"/><path d="M20 23L31 8"/></g></g></svg>';
  }
  if (!nav) return;
  nav.id = nav.id || 'mainNav';
  var b = document.createElement('button');
  b.className = 'burger'; b.type = 'button'; b.setAttribute('aria-controls', nav.id); b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-label', 'Меню');
  b.innerHTML = '<i></i><i></i><i></i>';
  nav.parentNode.insertBefore(b, nav);
  function set(open) { top.classList.toggle('open', open); b.setAttribute('aria-expanded', open); }
  b.onclick = function () { set(!top.classList.contains('open')); };
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && top.classList.contains('open')) { set(false); b.focus(); } });
  document.addEventListener('click', function (e) { if (!top.contains(e.target)) set(false); });
})();
