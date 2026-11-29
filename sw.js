// Lets the app open with no internet, once it has been opened online.
//
// Network first: while online the tablet always gets the newest version (so there is no version
// number to remember to change), and every file fetched is kept. Offline - or if the network takes
// too long - the kept copy is used instead.
'use strict';

const CACHE = 'sunny-games';
const SLOW_MS = 3000;

// Everything the app needs, fetched up front so it works offline even before every game is opened.
// tests/playtest.mjs checks that every file index.html loads is listed here.
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/style.css',
  'fonts/Baloo2-latin.woff2',
  'fonts/Baloo2-devanagari.woff2',
  'fonts/BalooPaaji2-gurmukhi.woff2',
  'fonts/BalooThambi2-tamil.woff2',
  'fonts/BalooBhaijaan2-arabic.woff2',
  'fonts/BalooDa2-bengali.woff2',
  'fonts/BalooBhai2-gujarati.woff2',
  'fonts/BalooTammudu2-telugu.woff2',
  'js/util.js',
  'js/levels.js',
  'js/help.js',
  'js/i18n.js',
  'js/scripts.js',
  'js/lang/en.js',
  'js/lang/hi.js',
  'js/lang/pa.js',
  'js/lang/ta.js',
  'js/lang/ur.js',
  'js/lang/bn.js',
  'js/lang/mr.js',
  'js/lang/gu.js',
  'js/lang/te.js',
  'js/sound.js',
  'js/photo.js',
  'js/analytics.js',
  'js/words.js',
  'js/wordsearch.js',
  'js/levels/wordsearch.js',
  'js/tilematch.js',
  'js/levels/tilematch.js',
  'js/numbers.js',
  'js/levels/numbers.js',
  'js/pattern.js',
  'js/levels/pattern.js',
  'js/sorting.js',
  'js/levels/sorting.js',
  'js/colouring.js',
  'js/levels/colouring.js',
  'js/harmonium.js',
  'js/levels/harmonium.js',
  'js/rangoli.js',
  'js/levels/rangoli.js',
  'js/diya.js',
  'js/levels/diya.js',
  'js/chai.js',
  'js/levels/chai.js',
  'js/app.js',
  'icons/sun.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/apple-touch-icon.png'
];

self.addEventListener('install', function (event) {
  // One file failing to download must not stop the others being kept.
  event.waitUntil(caches.open(CACHE).then(function (cache) {
    return Promise.all(FILES.map(function (file) { return cache.add(file).catch(function () {}); }));
  }));
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', function (event) {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  event.respondWith(caches.open(CACHE).then(function (cache) {
    const fromNetwork = fetch(request).then(function (response) {
      if (response.ok) cache.put(request, response.clone());
      return response;
    });
    const fromCache = function () {
      return cache.match(request, { ignoreSearch: true }).then(function (kept) {
        return kept || fromNetwork;
      });
    };
    let timer;
    const slow = new Promise(function (resolve) { timer = setTimeout(resolve, SLOW_MS); }).then(fromCache);
    return Promise.race([fromNetwork.catch(fromCache), slow]).finally(function () { clearTimeout(timer); });
  }));
});
