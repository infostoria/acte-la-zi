/* Acte la Zi — service worker: funcționare offline + notificări */
importScripts('./core.js');

var VERSION = 'acte-la-zi-v2';
var STATE_CACHE = 'acte-la-zi-stare';
var SHELL = [
  './', './index.html', './style.css', './app.js', './core.js', './manifest.webmanifest',
  './icons/logo.svg', './icons/icon-192.png', './icons/icon-512.png', './icons/badge-96.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION && k !== STATE_CACHE; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

// Rețea întâi (ca să vină actualizările), cache dacă nu e internet
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(function (res) {
      var copy = res.clone();
      caches.open(VERSION).then(function (c) { c.put(e.request, copy); });
      return res;
    }).catch(function () {
      return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || caches.match('./index.html'); });
    })
  );
});

function readJSON(cache, key) {
  return cache.match(key).then(function (r) { return r ? r.json() : null; }).catch(function () { return null; });
}

// Verificare în fundal (Chrome pe Android, aplicație instalată)
function checkInBackground() {
  return caches.open(STATE_CACHE).then(function (cache) {
    return Promise.all([readJSON(cache, './__stare.json'), readJSON(cache, './__notificate.json')]).then(function (r) {
      var state = r[0], notified = r[1] || {};
      if (!state || !state.docs) return;
      var due = ActeCore.dueNotifications(state, notified);
      if (!due.length) return;
      due.forEach(function (n) { n.keys.forEach(function (k) { notified[k] = true; }); });
      return Promise.all(due.map(function (n) {
        return self.registration.showNotification(n.title, {
          body: n.body, icon: './icons/icon-192.png', badge: './icons/badge-96.png', tag: 'act-' + n.doc.id, data: { url: './' }
        });
      })).then(function () {
        return cache.put('./__notificate.json', new Response(JSON.stringify(notified), { headers: { 'Content-Type': 'application/json' } }));
      });
    });
  });
}

self.addEventListener('periodicsync', function (e) {
  if (e.tag === 'verifica-acte') e.waitUntil(checkInBackground());
});

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) { if ('focus' in list[i]) return list[i].focus(); }
    return self.clients.openWindow('./');
  }));
});
