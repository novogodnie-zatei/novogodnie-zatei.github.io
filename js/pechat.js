/* Страница «Бесплатно распечатать»: превью листов и PDF прямо в браузере. Листы рисует js/pz.js. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var G = PZ.GEN;
  var AGES = ['3–6', '7–10', '11–14'];
  var fontsCss = null;

  /* шрифты для PDF: внутрь SVG картинки можно положить только встроенные (data:) шрифты */
  function fonts() {
    if (fontsCss) return fontsCss;
    fontsCss = Promise.all(['css/fonts.css', 'css/pechat-fonts.css'].map(function (u) {
      return fetch(u).then(function (r) { return r.ok ? r.text() : ''; }).catch(function () { return ''; });
    })).then(function (a) { return a.join('\n'); });
    return fontsCss;
  }
  function style(kind) { return PZ.CSS + '\n' + G[kind].css; }

  /* ---------- превью: листы в Shadow DOM, чтобы стили листов и сайта не мешали друг другу ---------- */
  function preview(box, kind, sheets) {
    box.innerHTML = '';
    sheets.forEach(function (html, i) {
      var cell = document.createElement('button');
      cell.type = 'button'; cell.className = 'pc-th';
      cell.setAttribute('aria-label', 'Лист ' + (i + 1) + ' из ' + sheets.length + ', открыть крупно');
      var host = document.createElement('div'); host.className = 'pc-host';
      var root = host.attachShadow({mode: 'open'});
      root.innerHTML = '<style>' + style(kind) + ':host{display:block;width:794px;height:1123px;background:#fff}</style><div class="pzr">' + html + '</div>';
      cell.appendChild(host);
      var n = document.createElement('span'); n.className = 'pc-n'; n.textContent = (i + 1) + ' / ' + sheets.length;
      cell.appendChild(n);
      cell.onclick = function () { zoom(kind, sheets, i); };
      box.appendChild(cell);
    });
    fit(box);
  }
  function fit(box) {
    $$('.pc-th', box).forEach(function (c) {
      var w = c.clientWidth || 180, h = $('.pc-host', c);
      h.style.transform = 'scale(' + (w / 794) + ')';
      c.style.height = Math.round(1123 * w / 794) + 'px';
    });
  }
  addEventListener('resize', function () { $$('.pc-sheets').forEach(fit); });

  /* крупный просмотр одного листа */
  var dlg = $('#pc-big');
  function zoom(kind, sheets, i) {
    var body = $('.pc-big-body', dlg);
    var show = function () {
      body.innerHTML = '';
      var host = document.createElement('div'); host.className = 'pc-host';
      host.attachShadow({mode: 'open'}).innerHTML = '<style>' + style(kind) + ':host{display:block;width:794px;height:1123px;background:#fff}</style><div class="pzr">' + sheets[i] + '</div>';
      body.appendChild(host);
      var w = Math.min(body.clientWidth || 794, 794);
      host.style.transform = 'scale(' + (w / 794) + ')';
      body.style.height = Math.round(1123 * w / 794) + 'px';
      $('.pc-big-n', dlg).textContent = 'Лист ' + (i + 1) + ' из ' + sheets.length;
      $('.pc-prev', dlg).disabled = i === 0; $('.pc-next', dlg).disabled = i === sheets.length - 1;
    };
    $('.pc-prev', dlg).onclick = function () { if (i > 0) { i--; show(); } };
    $('.pc-next', dlg).onclick = function () { if (i < sheets.length - 1) { i++; show(); } };
    if (!dlg.open) dlg.showModal();
    show();
  }
  $('.pc-x', dlg).onclick = function () { dlg.close(); };
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

  /* ---------- печать: листы в скрытом iframe, браузер печатает их векторно ---------- */
  function print(kind, sheets) {
    var f = document.createElement('iframe');
    f.className = 'pc-print'; f.setAttribute('aria-hidden', 'true'); f.tabIndex = -1;
    document.body.appendChild(f);
    var d = f.contentDocument;
    d.open();
    d.write('<!DOCTYPE html><html lang="ru"><head><meta charset="utf-8"><base href="' + location.href.replace(/[#?].*$/, '') + '"><link rel="stylesheet" href="css/fonts.css"><link rel="stylesheet" href="css/pechat-fonts.css"><style>' + style(kind) + '</style></head><body>' + sheets.join('') + '</body></html>');
    d.close();
    var go = function () {
      (f.contentDocument.fonts ? f.contentDocument.fonts.ready : Promise.resolve()).then(function () {
        setTimeout(function () { f.contentWindow.focus(); f.contentWindow.print(); setTimeout(function () { f.remove(); }, 60000); }, 150);
      });
    };
    if (d.readyState === 'complete') go(); else f.onload = go;
  }

  /* ---------- PDF: каждый лист в картинку A4, картинки в файл (как в квесте) ---------- */
  function load(src) { return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { no(new Error('лист не нарисовался')); }; i.src = src; }); }
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  async function page(html, css) {
    var d = document.createElement('div'); d.className = 'pzr'; d.innerHTML = html;
    var x = new XMLSerializer().serializeToString(d);
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="794" height="1123"><foreignObject width="794" height="1123"><style xmlns="http://www.w3.org/1999/xhtml">' + css.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</style>' + x + '</foreignObject></svg>';
    var src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    var img = await load(src); await wait(80);          // Safari подхватывает встроенный шрифт со второго раза
    img = await load(src);
    var c = document.createElement('canvas'), k = 2.5; c.width = 794 * k; c.height = 1123 * k;
    var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
    var b = atob(c.toDataURL('image/jpeg', .92).split(',')[1]), u = new Uint8Array(b.length);
    for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
    return {u: u, w: c.width, h: c.height};
  }
  function join(pages) {
    var enc = new TextEncoder(), out = [], len = 0, off = [];
    var put = function (x) { var u = typeof x === 'string' ? enc.encode(x) : x; out.push(u); len += u.length; };
    var obj = function (n, f) { off[n] = len; put(n + ' 0 obj\n'); f(); put('\nendobj\n'); };
    put('%PDF-1.4\n');
    obj(1, function () { put('<</Type/Catalog/Pages 2 0 R>>'); });
    obj(2, function () { put('<</Type/Pages/Count ' + pages.length + '/Kids[' + pages.map(function (p, i) { return (3 + i * 3) + ' 0 R'; }).join(' ') + ']>>'); });
    pages.forEach(function (p, i) {
      var n = 3 + i * 3, s = 'q 595 0 0 842 0 0 cm /I Do Q';
      obj(n, function () { put('<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</I ' + (n + 1) + ' 0 R>>>>/Contents ' + (n + 2) + ' 0 R>>'); });
      obj(n + 1, function () { put('<</Type/XObject/Subtype/Image/Width ' + p.w + '/Height ' + p.h + '/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ' + p.u.length + '>>stream\n'); put(p.u); put('\nendstream'); });
      obj(n + 2, function () { put('<</Length ' + s.length + '>>stream\n' + s + '\nendstream'); });
    });
    var x = len, N = off.length;
    put('xref\n0 ' + N + '\n0000000000 65535 f \n');
    for (var i = 1; i < N; i++) put(String(off[i]).padStart(10, '0') + ' 00000 n \n');
    put('trailer<</Size ' + N + '/Root 1 0 R>>\nstartxref\n' + x + '\n%%EOF');
    return new Blob(out, {type: 'application/pdf'});
  }
  function save(blob, name) {
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 30000);
  }
  async function pdf(btn, kind, sheets, name, note) {
    if (btn.disabled) return;
    var label = btn.textContent; btn.disabled = true;
    try {
      var css = (await fonts()) + '\n' + style(kind), pages = [];
      for (var i = 0; i < sheets.length; i++) { btn.textContent = 'Рисуем лист ' + (i + 1) + ' из ' + sheets.length + '…'; pages.push(await page(sheets[i], css)); }
      save(join(pages), name);
      note.textContent = 'Готово: файл ' + name + ' скачан. Печатайте на A4, масштаб 100% («по размеру страницы»).';
    } catch (e) {
      note.textContent = 'Этот браузер не смог собрать PDF. Нажмите «Распечатать» и выберите «Сохранить как PDF».';
    } finally { btn.textContent = label; btn.disabled = false; }
  }
  async function picture(btn, kind, html, name, note) {
    if (btn.disabled) return;
    var label = btn.textContent; btn.disabled = true; btn.textContent = 'Рисуем…';
    try {
      var p = await page(html, (await fonts()) + '\n' + style(kind));
      save(new Blob([p.u], {type: 'image/jpeg'}), name);
      note.textContent = 'Картинка ' + name + ' скачана. Её удобно отправить в мессенджер.';
    } catch (e) { note.textContent = 'Картинку собрать не вышло. Попробуйте PDF или печать.'; }
    finally { btn.textContent = label; btn.disabled = false; }
  }
  var TR = {а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'e',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'h',ц:'ts',ч:'ch',ш:'sh',щ:'sch',ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya',і:'i',ў:'u'};
  function slug(s) { return String(s || '').trim().toLowerCase().replace(/./g, function (c) { return c in TR ? TR[c] : c; }).replace(/[^a-z0-9-]+/g, '-').replace(/^-|-$/g, '') || 'list'; }

  /* переключатель возраста */
  function seg(el, onchange) {
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-v]'); if (!b) return;
      $$('button', el).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      onchange(b.dataset.v);
    });
    var on = $('button[aria-pressed="true"]', el);
    return on ? on.dataset.v : null;
  }

  /* ---------- 1. Диплом ---------- */
  var kidsBox = $('#d-kids'), dNote = $('#d-note'), dWarn = $('#d-warn');
  var MAX = 4;
  function kidRow(data) {
    var row = document.createElement('fieldset'); row.className = 'pc-kid';
    var age = data.age || '7–10';
    row.innerHTML = '<legend class="pc-vh">Ребёнок</legend>' +
      '<label class="pc-f pc-f-name"><span>Имя на дипломе</span><input type="text" maxlength="24" autocomplete="off" placeholder="Например, Миша" class="k-name"></label>' +
      '<label class="pc-f"><span>Возраст</span><select class="k-age">' + AGES.map(function (a) { return '<option' + (a === age ? ' selected' : '') + '>' + a + '</option>'; }).join('') + '</select></label>' +
      '<label class="pc-f pc-f-nom"><span>Звание</span><select class="k-nom"></select></label>' +
      '<label class="pc-f pc-f-own" hidden><span>Своё звание</span><input type="text" maxlength="40" autocomplete="off" placeholder="Например, Мастер снежных ангелов" class="k-own"></label>' +
      '<div class="pc-kid-acts"><button type="button" class="pc-link k-rand">Выбрать за меня</button><button type="button" class="pc-link k-del">Убрать</button></div>';
    $('.k-name', row).value = data.name || '';
    fillNom(row, data.nom);
    $('.k-age', row).onchange = function () { fillNom(row); changed(); };
    $('.k-nom', row).onchange = function () { $('.pc-f-own', row).hidden = $('.k-nom', row).value !== '*'; changed(); };
    $('.k-rand', row).onclick = function () {
      var list = G.diplom.NOM[$('.k-age', row).value], used = taken(row), cur = $('.k-nom', row).value;
      var free = list.filter(function (n) { return n !== cur && used.indexOf(n) < 0; });
      if (!free.length) free = list.filter(function (n) { return n !== cur; });
      $('.k-nom', row).value = free[Math.floor(Math.random() * free.length)];
      $('.pc-f-own', row).hidden = true; changed();
    };
    $('.k-del', row).onclick = function () { row.remove(); changed(); };
    $('.k-name', row).addEventListener('input', changedSoon);
    $('.k-own', row).addEventListener('input', changedSoon);
    return row;
  }
  function fillNom(row, want) {
    var list = G.diplom.NOM[$('.k-age', row).value];
    var s = $('.k-nom', row);
    s.innerHTML = list.map(function (n) { return '<option>' + n + '</option>'; }).join('') + '<option value="*">Своё звание…</option>';
    if (want && list.indexOf(want) >= 0) s.value = want;
    else if (want) { s.value = '*'; $('.k-own', row).value = want; }
    else { var used = taken(row), f = list.filter(function (n) { return used.indexOf(n) < 0; }); s.value = (f[0] || list[0]); }
    $('.pc-f-own', row).hidden = s.value !== '*';
  }
  function nomOf(row) { var v = $('.k-nom', row).value; return v === '*' ? $('.k-own', row).value.trim() : v; }
  function taken(except) { return $$('.pc-kid', kidsBox).filter(function (r) { return r !== except; }).map(nomOf); }
  function kids() {
    var k = $$('.pc-kid', kidsBox).map(function (r) { return {name: $('.k-name', r).value.trim(), nom: nomOf(r)}; });
    if ($('#d-blank').checked) k.push({blank: true});
    return k;
  }
  var tmr;
  function changedSoon() { clearTimeout(tmr); tmr = setTimeout(changed, 350); }
  function changed() {
    var rows = $$('.pc-kid', kidsBox);
    $('#d-add').hidden = rows.length >= MAX;
    rows.forEach(function (r) { $('.k-del', r).hidden = rows.length < 2; });
    var noms = rows.map(nomOf), dup = noms.filter(function (n, i) { return n && noms.indexOf(n) !== i; });
    dWarn.textContent = dup.length ? 'У двоих одинаковое звание «' + dup[0] + '». Так тоже можно, но дети любят, когда у каждого своё. Нажмите «Выбрать за меня».' : '';
    var empty = rows.filter(function (r) { return !$('.k-name', r).value.trim(); }).length;
    dNote.textContent = empty ? 'Без имени получится бланк: имя можно вписать от руки.' : '';
    preview($('#d-sheets'), 'diplom', G.diplom.build(kids()));
  }
  $('#d-add').onclick = function () {
    var last = $$('.pc-kid', kidsBox).pop(), row = kidRow({age: last ? $('.k-age', last).value : '7–10'});
    kidsBox.appendChild(row); changed(); $('.k-name', row).focus();
  };
  $('#d-blank').onchange = changed;
  $('#d-pdf').onclick = function () {
    var k = kids(), first = k[0] && k[0].name;
    pdf(this, 'diplom', G.diplom.build(k), 'diplom-' + slug(first || 'blank') + '.pdf', dNote);
  };
  $('#d-print').onclick = function () { print('diplom', G.diplom.build(kids())); };
  $('#d-pic').onclick = function () {
    var k = kids().filter(function (x) { return !x.blank; })[0] || {blank: true};
    picture(this, 'diplom', G.diplom.build([k])[0], 'diplom-' + slug(k.name || 'blank') + '.jpg', dNote);
  };
  kidsBox.appendChild(kidRow({}));

  /* ---------- 2. Набор агента ---------- */
  var kitYoung = seg($('#n-age'), function (v) { kitYoung = v; kit(); }), kitSheets = G.kit.build(kitYoung === 'young');
  function kit() { kitSheets = G.kit.build(kitYoung === 'young'); preview($('#n-sheets'), 'kit', kitSheets); }
  $('#n-pdf').onclick = function () { pdf(this, 'kit', kitSheets, 'nabor-agenta-' + (kitYoung === 'young' ? '3-6' : '7-14') + '.pdf', $('#n-note')); };
  $('#n-print').onclick = function () { print('kit', kitSheets); };

  /* ---------- 3. Раскраски ---------- */
  var colSheets = G.color.build(), colAll = colSheets;
  $('#r-ans').onchange = function () { colSheets = this.checked ? colAll : colAll.slice(0, -1); preview($('#r-sheets'), 'color', colSheets); };
  $('#r-pdf').onclick = function () { pdf(this, 'color', colSheets, 'raskraski-zima-s-semenychem.pdf', $('#r-note')); };
  $('#r-print').onclick = function () { print('color', colSheets); };

  /* ---------- 4. Бланк письма ---------- */
  var blankYoung = seg($('#p-age'), function (v) { blankYoung = v; blank(); }), blankSheets = G.blank.build(blankYoung === 'young');
  function blank() { blankSheets = G.blank.build(blankYoung === 'young'); preview($('#p-sheets'), 'blank', blankSheets); }
  $('#p-pdf').onclick = function () { pdf(this, 'blank', blankSheets, 'pismo-dedu-morozu-' + (blankYoung === 'young' ? '3-6' : '7-14') + '.pdf', $('#p-note')); };
  $('#p-print').onclick = function () { print('blank', blankSheets); };

  /* превью рисуем, когда раздел близко к экрану: так страница открывается быстрее */
  var todo = {diplom: changed, nabor: kit, raskraski: function () { preview($('#r-sheets'), 'color', colSheets); }, pismo: blank};
  var once = {};
  function run(id) { if (!once[id] && todo[id]) { once[id] = 1; todo[id](); } }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { run(e.target.id); io.unobserve(e.target); } }); }, {rootMargin: '400px'});
    Object.keys(todo).forEach(function (id) { io.observe(document.getElementById(id)); });
  } else Object.keys(todo).forEach(run);
  fonts();
})();
