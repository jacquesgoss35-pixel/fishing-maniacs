/* Rate the app: stars, comments, owner replies. Shared comments need the hosted server; otherwise the rating is kept on the phone. */
(function () {
  'use strict';
  const OWNER_CONTACT = '';   // optional: your WhatsApp number (digits only, with country code, e.g. 27821234567) or email, so the static site can send feedback to you
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const CATS = [['praise', 'Praise'], ['problem', 'Something is not working'], ['idea', 'Idea'], ['other', 'Other']];
  const AREAS = ['home', 'calendar', 'day', 'forecast', 'rivers', 'fish scanner', 'knots', 'rigs', 'baits', 'spots', 'share or install', 'other'];
  const AREA_NAMES = { home: 'Home page', calendar: 'Calendar', day: 'Day plan', forecast: 'Forecast', rivers: 'Rivers', 'fish scanner': 'Fish scanner', knots: 'Knots', rigs: 'Leaders and rigs', baits: 'Baits', spots: 'Spots', 'share or install': 'Share or install', other: 'Something else' };
  const STATUS = { new: 'Logged', open: 'Being looked at', fixed: 'Fixed', answered: 'Answered', closed: 'Closed' };
  const F = { stars: 0, hover: 0, cat: 'praise', area: 'other', text: '', name: '', busy: false, msg: '', err: false, data: null, sent: null, tok: '', admin: null, adminMsg: '' };
  try { F.sent = JSON.parse(localStorage.getItem('mb-rated') || 'null'); } catch (e) {}
  try { F.tok = sessionStorage.getItem('mb-admin') || ''; } catch (e) {}
  const live = () => !!window.LIVE;
  const when = iso => { try { return new Date(iso).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return ''; } };
  const stars = (n, big) => `<span class="stars${big ? ' big' : ''}" role="img" aria-label="${n} out of 5 stars">${[1, 2, 3, 4, 5].map(i => `<span class="${i <= Math.round(n) ? 'on' : ''}">\u2605</span>`).join('')}</span>`;

  function view() { return `<div class="stack"><h2>Rate Fishing Maniacs</h2>
    <p class="lead" style="margin:0">Tell us how the app is working for you. Good or bad, we read every comment. If something is broken, say where and what happened and it will be looked at and answered here.</p>
    <div id="fb">${inner()}</div></div>`; }

  function summary() {
    const d = F.data; if (!d) return '<div class="card"><span class="muted">' + (live() ? 'Loading ratings.' : 'Shared ratings are shown on the live site.') + '</span></div>';
    const max = Math.max(1, ...d.dist);
    return `<div class="card"><div class="row"><div style="text-align:center;min-width:90px"><div class="avg">${d.count ? d.avg.toFixed(1) : '\u2013'}</div>${stars(d.avg, true)}<div class="small muted">${d.count} rating${d.count === 1 ? '' : 's'}</div></div>
      <div style="flex:1;min-width:180px">${[5, 4, 3, 2, 1].map(n => `<div class="distrow"><span>${n}\u2605</span><span class="bar"><i style="width:${Math.round(d.dist[n - 1] / max * 100)}%"></i></span><span class="small muted">${d.dist[n - 1]}</span></div>`).join('')}</div></div></div>`;
  }

  function form() {
    if (F.sent && !F.again) return `<div class="card"><b>Thank you${F.sent.stars ? ': ' + stars(F.sent.stars) : ''}</b><p style="margin:6px 0">${esc(F.sent.reply || 'Your rating was saved.')}</p>${F.sent.mailto ? `<p><a class="btn primary" href="${esc(F.sent.mailto)}" target="_blank" rel="noopener">Send it to the owner</a></p>` : ''}<button class="btn" data-fb="again">Rate again or add a comment</button></div>`;
    const sel = (id, opts, cur) => `<select id="${id}">${opts.map(([k, n]) => `<option value="${esc(k)}" ${k === cur ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>`;
    const sh = F.hover || F.stars;
    return `<div class="card"><b>Your rating</b>
      <div class="starpick" role="radiogroup" aria-label="Rating out of 5 stars">${[1, 2, 3, 4, 5].map(i => `<button type="button" class="starbtn ${i <= sh ? 'on' : ''}" role="radio" aria-checked="${F.stars === i}" aria-label="${i} star${i > 1 ? 's' : ''}" data-star="${i}">\u2605</button>`).join('')}</div>
      <div class="small muted" id="fb-starlabel">${F.stars ? ['', 'Poor', 'Not great', 'OK', 'Good', 'Excellent'][F.stars] : 'Tap a star'}</div>
      <div class="row" style="margin-top:10px"><label class="small">This is<br>${sel('fb-cat', CATS, F.cat)}</label><label class="small">About<br>${sel('fb-area', AREAS.map(a => [a, AREA_NAMES[a]]), F.area)}</label></div>
      <label class="small" style="display:block;margin-top:10px">Your comment${F.stars && F.stars <= 2 ? ' (please say what went wrong)' : ' (optional)'}<br><textarea id="fb-text" rows="3" maxlength="500" style="width:100%;padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);font:inherit">${esc(F.text)}</textarea></label>
      <div class="row" style="margin-top:8px"><label class="small">Nickname (optional)<br><input type="text" id="fb-name" maxlength="20" value="${esc(F.name)}" style="width:160px;padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink)"></label></div>
      <input type="text" id="fb-web" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;opacity:0">
      <div class="row" style="margin-top:10px"><button class="btn primary" data-fb="send" ${F.busy ? 'disabled' : ''}>Send rating</button><span class="small ${F.err ? 'errtxt' : 'muted'}" role="status" aria-live="polite">${esc(F.msg)}</span></div>
      ${live() ? '<p class="small muted" style="margin:8px 0 0">Comments are public with your nickname. Do not put phone numbers or other personal details in them.</p>' : '<p class="small muted" style="margin:8px 0 0">On this copy the rating is saved on your phone. On the live site ratings and comments are shared and answered.</p>'}</div>`;
  }

  function list() {
    const d = F.data; if (!d || !d.items || !d.items.length) return '';
    const items = d.items.filter(x => x.text);
    if (!items.length) return '';
    return `<div class="card"><h3>What people say</h3>${items.slice(0, 30).map(x => `<div class="cmt"><div class="row between"><span>${stars(x.stars)} <b>${esc(x.name || 'Angler')}</b></span><span class="small muted">${esc(when(x.t))}</span></div>
      <div class="small muted">${esc(CATS.find(c => c[0] === x.cat) ? CATS.find(c => c[0] === x.cat)[1] : '')}${x.area && x.area !== 'other' ? ' \u00B7 ' + esc(AREA_NAMES[x.area] || x.area) : ''}${x.cat === 'problem' && x.status ? ' \u00B7 <b>' + esc(STATUS[x.status] || x.status) + '</b>' : ''}</div>
      <p style="margin:4px 0">${esc(x.text)}</p>${x.reply ? `<div class="reply"><b>${x.replyBy === 'team' ? 'Fishing Maniacs team' : 'Fishing Maniacs'}:</b> ${esc(x.reply)}</div>` : ''}</div>`).join('')}</div>`;
  }

  function owner() {
    if (!live()) return '';
    const a = F.admin;
    return `<details class="card"><summary><b>Owner: answer comments</b></summary>
      <div class="row" style="margin-top:8px"><label class="small">Admin token<br><input type="password" id="fb-tok" value="${esc(F.tok)}" autocomplete="off" style="width:200px;padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink)"></label><button class="btn" data-fb="load-admin">Load all comments</button></div>
      <div class="small ${F.adminMsg && F.adminMsg.indexOf('Not') === 0 ? 'errtxt' : 'muted'}" role="status">${esc(F.adminMsg)}</div>
      ${a ? `<p class="small">Problems waiting: <b>${a.filter(x => x.attention && x.status !== 'fixed' && x.status !== 'closed').length}</b>. Problems come first.</p>${a.slice().sort((x, y) => (y.attention && x.status !== 'fixed' && x.status !== 'closed') - (x.attention && y.status !== 'fixed' && y.status !== 'closed')).map(x => `<div class="cmt" data-id="${esc(x.id)}"><div class="row between"><span>${stars(x.stars)} <b>${esc(x.name || 'Angler')}</b> <span class="small muted">${esc(x.cat)} \u00B7 ${esc(AREA_NAMES[x.area] || x.area)} \u00B7 ${esc(when(x.t))}${x.hidden ? ' \u00B7 hidden' : ''}</span></span><b class="small">${esc(STATUS[x.status] || x.status)}</b></div>
        <p style="margin:4px 0">${esc(x.text) || '<i class="muted">(no comment)</i>'}</p><div class="small muted">Current reply: ${esc(x.reply || 'none')}</div>
        <textarea rows="2" maxlength="500" data-reply placeholder="Your reply (shown publicly)" style="width:100%;margin-top:4px;padding:6px 8px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);font:inherit"></textarea>
        <div class="row" style="margin-top:4px"><select data-status aria-label="Status">${Object.keys(STATUS).map(k => `<option value="${k}" ${x.status === k ? 'selected' : ''}>${STATUS[k]}</option>`).join('')}</select><button class="btn" data-fb="save-admin">Save reply and status</button><button class="btn" data-fb="hide">${x.hidden ? 'Show' : 'Hide'}</button></div></div>`).join('')}` : ''}
    </details>`;
  }

  function inner() { return summary() + form() + list() + owner(); }
  function paint() { const el = document.getElementById('fb'); if (el) { const open = el.querySelector('details') && el.querySelector('details').open; el.innerHTML = inner(); if (open) { const d = el.querySelector('details'); if (d) d.open = true; } } }

  async function api(path, opt) { const r = await fetch(path, opt); const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error || 'Something went wrong.'); return j; }
  async function load() { if (!live()) { paint(); return; } try { F.data = await api('/api/feedback'); } catch (e) { F.data = null; } paint(); }

  async function send() {
    const text = (document.getElementById('fb-text') || {}).value || ''; const name = (document.getElementById('fb-name') || {}).value || '';
    F.text = text; F.name = name;
    if (!F.stars) { F.msg = 'Tap a star first.'; F.err = true; paint(); return; }
    if ((F.stars <= 2 || F.cat === 'problem') && text.trim().length < 5) { F.msg = 'Please say what went wrong, in a few words.'; F.err = true; paint(); return; }
    F.busy = true; F.msg = 'Sending.'; F.err = false; paint();
    const body = { stars: F.stars, cat: F.cat, area: F.area, text, name, website: (document.getElementById('fb-web') || {}).value || '' };
    try {
      if (live()) {
        const j = await api('/api/feedback', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
        F.sent = { stars: F.stars, reply: j.item ? j.item.reply : 'Thank you.' };
        if (j.summary && F.data) { F.data.avg = j.summary.avg; F.data.count = j.summary.count; F.data.dist = j.summary.dist; }
        await load();
      } else {
        const msg = `Fishing Maniacs feedback: ${F.stars}/5 (${body.cat}, ${AREA_NAMES[body.area]}). ${text} ${name ? '- ' + name : ''}`.trim();
        let mailto = '';
        if (OWNER_CONTACT) mailto = OWNER_CONTACT.indexOf('@') > -1 ? 'mailto:' + OWNER_CONTACT + '?subject=' + encodeURIComponent('Fishing Maniacs feedback') + '&body=' + encodeURIComponent(msg) : 'https://wa.me/' + OWNER_CONTACT.replace(/\D/g, '') + '?text=' + encodeURIComponent(msg);
        F.sent = { stars: F.stars, reply: mailto ? 'Saved on your phone. Tap the button to send it to the owner.' : 'Saved on your phone. Thank you.', mailto };
      }
      try { localStorage.setItem('mb-rated', JSON.stringify({ stars: F.sent.stars, reply: F.sent.reply })); } catch (e) {}
      F.again = false; F.stars = 0; F.text = ''; F.msg = ''; F.err = false;
    } catch (e) { F.msg = e.message; F.err = true; }
    F.busy = false; paint();
  }

  async function adminCall(path, opt) { opt = opt || {}; opt.headers = Object.assign({ 'x-admin-token': F.tok }, opt.headers || {}); return api(path, opt); }
  async function loadAdmin() {
    const t = (document.getElementById('fb-tok') || {}).value || F.tok; F.tok = t; try { sessionStorage.setItem('mb-admin', t); } catch (e) {}
    try { const j = await adminCall('/api/feedback?all=1'); if (!j.admin) { F.admin = null; F.adminMsg = 'Not accepted: check the admin token.'; } else { F.admin = j.items; F.adminMsg = j.items.length + ' comments loaded.'; } } catch (e) { F.admin = null; F.adminMsg = 'Not loaded: ' + e.message; }
    paint();
  }

  function mount() {
    const el = document.getElementById('fb'); if (!el) return;
    load();
    el.addEventListener('click', async e => {
      const b = e.target.closest('[data-star],[data-fb]'); if (!b) return;
      if (b.dataset.star) { F.stars = +b.dataset.star; const t = document.getElementById('fb-text'); if (t) F.text = t.value; if (F.stars <= 2 && F.cat === 'praise') F.cat = 'problem'; if (F.stars >= 4 && F.cat === 'problem') F.cat = 'praise'; F.msg = ''; paint(); const k = el.querySelector('.starbtn[data-star="' + F.stars + '"]'); if (k) k.focus(); return; }
      const a = b.dataset.fb;
      if (a === 'again') { F.again = true; F.sent = null; paint(); }
      else if (a === 'send') send();
      else if (a === 'load-admin') loadAdmin();
      else if (a === 'save-admin' || a === 'hide') {
        const card = b.closest('[data-id]'); const id = card.dataset.id; const item = F.admin.find(x => x.id === id); const body = {};
        if (a === 'hide') body.hidden = !item.hidden; else { const r = card.querySelector('[data-reply]').value.trim(); if (r) body.reply = r; body.status = card.querySelector('[data-status]').value; }
        try { await adminCall('/api/feedback/' + id, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }); F.adminMsg = 'Saved.'; await loadAdmin(); F.adminMsg = 'Saved.'; paint(); await load(); } catch (er) { F.adminMsg = 'Not saved: ' + er.message; paint(); }
      }
    });
    el.addEventListener('change', e => { const id = e.target.id; if (id === 'fb-cat') F.cat = e.target.value; else if (id === 'fb-area') F.area = e.target.value; });
    el.addEventListener('input', e => { const id = e.target.id; if (id === 'fb-text') F.text = e.target.value; else if (id === 'fb-name') F.name = e.target.value; });
  }
  window.FEEDBACK = { view, mount };
})();
