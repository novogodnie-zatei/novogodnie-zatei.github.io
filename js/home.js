/* Главная: интро на тёмном фоне (снегирь прыгает 2–3 секунды, один раз за визит) и снег над ночным городком. */
(function () {
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var seen = false; try { seen = sessionStorage.getItem('zt-intro') === '1'; sessionStorage.setItem('zt-intro', '1'); } catch (e) {}
  var hb = document.querySelector('.hero .bird');
  if (!calm && !seen && hb) {
    var o = document.createElement('div'); o.className = 'zt-intro'; o.setAttribute('aria-hidden', 'true');
    o.innerHTML = '<div class="zt-hop">' + hb.outerHTML.replace(/class="bird[^"]*"/, 'class="ib art-s"') + '</div><div class="zt-shadow"></div><div class="zt-name">Новогодние <span>затеи</span></div>';
    document.body.appendChild(o); document.documentElement.classList.add('intro-on');
    var done = function () { if (!o.parentNode) return; o.classList.add('out'); document.documentElement.classList.remove('intro-on'); setTimeout(function () { o.remove(); }, 500); };
    setTimeout(done, 2700); o.addEventListener('click', done);
  }
  if (calm) return;
  var hero = document.querySelector('.hero'); if (!hero) return;
  var box = document.createElement('div'); box.className = 'zt-snow'; box.setAttribute('aria-hidden', 'true');
  for (var i = 0; i < 40; i++) {
    var s = document.createElement('i'), z = 3 + (i * 7) % 6;
    s.style.cssText = 'left:' + ((i * 37) % 100) + '%;width:' + z + 'px;height:' + z + 'px;animation-duration:' + (7 + (i * 13) % 9) + 's;animation-delay:-' + ((i * 17) % 12) + 's;opacity:' + (.35 + ((i * 11) % 6) / 10);
    box.appendChild(s);
  }
  hero.insertBefore(box, hero.firstChild.nextSibling);
})();
