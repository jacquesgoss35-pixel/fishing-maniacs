/* Share page: WhatsApp, copy link, native share sheet. Set SHARE_URL once you have the final web address. */
(function () {
  'use strict';
  const SHARE_URL = 'https://jacquesgoss35-pixel.github.io/fishing-maniacs/';   // owner: paste the final public web address of the app here, e.g. https://yourname.github.io/mossel-guide/
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const url = () => (/^https:\/\//.test(SHARE_URL) ? SHARE_URL : location.href.split('#')[0]);
  const text = () => 'Fishing Maniacs: free fishing guide with tides, best days and times, baits, knots and spots for Mossel Bay and Kleinbrak. Kob, grunter, steenbras, garrick and bronze bream. ' + url();
  const state = { msg: '' };

  function view() {
    const u = url(), t = text();
    const wa = 'https://wa.me/?text=' + encodeURIComponent(t);
    const fb = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(u);
    const em = 'mailto:?subject=' + encodeURIComponent('Fishing Maniacs') + '&body=' + encodeURIComponent(t);
    const native = typeof navigator.share === 'function';
    return `<div class="stack"><h2>Share the app</h2>
      <p class="lead" style="margin:0">Send it to your fishing mates and family. It is free and opens in any phone browser. No download is needed.</p>
      <div class="card"><div class="row"><a class="btn primary big" href="${wa}" target="_blank" rel="noopener">Share on WhatsApp</a>
        ${native ? '<button class="btn big" data-act="native-share">Share with other apps</button>' : ''}
        <button class="btn big" data-act="copy-link">Copy link</button></div>
        <p class="small" style="margin:10px 0 0" role="status" aria-live="polite">${esc(state.msg)}</p>
        <div class="fact" style="margin-top:10px"><div class="k">Link people will get</div><div class="v small" style="word-break:break-all">${esc(u)}</div></div></div>
      <div class="card"><h3>Other ways</h3><div class="row"><a class="btn" href="${fb}" target="_blank" rel="noopener">Facebook</a><a class="btn" href="${em}">Email</a></div>
        <p class="small muted" style="margin:8px 0 0">Tip: post the link in your local fishing group, at the tackle shop and at your fishing club.</p></div>
      <div class="card"><h3>Put it on your phone like an app</h3><ul class="baitlist"><li><b>iPhone:</b> open the link in Safari, tap the Share button, then Add to Home Screen.</li><li><b>Android:</b> open the link in Chrome, tap the three dots, then Install app or Add to Home screen.</li></ul>
        <p class="small muted" style="margin:6px 0 0">This works from the web address of the app. It does not work from inside a chat preview.</p></div></div>`;
  }
  async function act(a) {
    if (a === 'copy-link') {
      try { await navigator.clipboard.writeText(url()); state.msg = 'Link copied. Paste it into a chat.'; }
      catch (e) { state.msg = 'Could not copy. Press and hold the link above to copy it.'; }
    } else if (a === 'native-share') {
      try { await navigator.share({ title: 'Fishing Maniacs', text: text(), url: url() }); state.msg = 'Shared.'; }
      catch (e) { state.msg = e && e.name === 'AbortError' ? '' : 'Sharing was blocked. Use WhatsApp or Copy link instead.'; }
    }
    window.MB.render();
  }
  window.SHARE = { view, act };
})();
