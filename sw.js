/* Offline cache for the app shell. Data and live API calls are never served stale. */
const VERSION = 'mb-20261220115159';
const SHELL = ['./', 'index.html', 'style.css', 'app.js', 'data.js', 'guide.js', 'conditions.js', 'partners.js', 'extras.js', 'rivers.js', 'fish.js', 'share.js', 'feedback.js', 'pwa.js', 'days.json', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'img/logo.webp', 'img/logo-sm.webp', 'img/bg.jpg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL).catch(() => {})).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; const u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.indexOf('/api/') === 0) return;   // live data goes straight to the network
  e.respondWith(caches.open(VERSION).then(async c => {
    const hit = await c.match(r);
    const net = fetch(r).then(res => { if (res && res.ok) c.put(r, res.clone()); return res; }).catch(() => hit);
    return hit || net;     // show the cached copy at once and refresh it in the background
  }));
});
