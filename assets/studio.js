/* meoraworld.com v5: переключатель «День / Перед сном». Без трекеров и без хранения данных. */
(function () {
  'use strict';
  var hero = document.querySelector('.hero');
  if (!hero) return;
  var caps = hero.querySelectorAll('[data-caption]');
  hero.addEventListener('click', function (e) {
    var b = e.target.closest('[data-mood-set]');
    if (!b) return;
    var mood = b.getAttribute('data-mood-set');
    hero.setAttribute('data-mood', mood);
    hero.querySelectorAll('[data-mood-set]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    caps.forEach(function (c) { c.hidden = c.getAttribute('data-caption') !== mood; });
    var night = hero.querySelector('img.night[data-src]');
    if (night) { night.src = night.getAttribute('data-src'); night.removeAttribute('data-src'); }
  });
}());
