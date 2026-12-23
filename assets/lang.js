/* Корень meoraworld.com: первый из ru/en в языках браузера, иначе en — как в прежней сборке. Без JavaScript работают обе ссылки. */
(function () {
  'use strict';
  var langs = navigator.languages || [navigator.language || 'en'];
  var hit = 'en';
  for (var i = 0; i < langs.length; i++) {
    var l = String(langs[i]).slice(0, 2).toLowerCase();
    if (l === 'ru' || l === 'en') { hit = l; break; }
  }
  location.replace(hit + (location.protocol === 'file:' ? '/index.html' : '/')); // относительно: работает и с диска, и на хостинге
}());
