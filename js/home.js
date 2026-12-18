/* Главная: снег над ночным городком. Сам снегирь выпрыгивает и машет через CSS (site.css, .pop). */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var hero = document.querySelector('.hero'); if (!hero) return;
  var box = document.createElement('div'); box.className = 'zt-snow'; box.setAttribute('aria-hidden', 'true');
  for (var i = 0; i < 40; i++) {
    var s = document.createElement('i'), z = 3 + (i * 7) % 6;
    s.style.cssText = 'left:' + ((i * 37) % 100) + '%;width:' + z + 'px;height:' + z + 'px;animation-duration:' + (7 + (i * 13) % 9) + 's;animation-delay:-' + ((i * 17) % 12) + 's;opacity:' + (.35 + ((i * 11) % 6) / 10);
    box.appendChild(s);
  }
  hero.insertBefore(box, hero.firstChild.nextSibling);
})();
