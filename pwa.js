/* Registers the offline service worker when the app is served from its own web address (not inside a preview frame). */
(function () {
  'use strict';
  try {
    if (window.top !== window.self) return;   // inside a preview frame: no offline install
    if (!('serviceWorker' in navigator)) return;
    if (!(location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) return;
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  } catch (e) { /* previews that block service workers just run without offline mode */ }
})();
