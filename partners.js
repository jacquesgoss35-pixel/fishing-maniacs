/* Sponsors, gear (affiliate links) and charters. Edit the arrays below, then republish. Empty arrays show "slot available" cards. */
(function () {
  'use strict';
  const CFG = {
    contact: '',          // optional: your email or WhatsApp number, shown as text
    tipUrl: '',           // optional: https:// link to a tip jar (Buy Me a Coffee, a bank-payment link, etc.)
    sponsorPrice: 'R___ per month',   // what a local business pays for a sponsor slot. Fill in.
    // Local businesses that sponsor the app: { name, what, url, note }
    sponsors: [],
    // Gear you recommend. url must be your affiliate link: { name, category, why, url }
    gear: [],
    // Charter skippers and guides: { name, boat, trips, area, url }
    charters: []
  };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const safe = u => /^https:\/\//.test(u || '') ? u : '';
  const contact = CFG.contact ? `<p class="small">Contact: <b>${esc(CFG.contact)}</b></p>` : '<p class="small muted">Owner: add your contact in <b>contact</b> at the top of partners.js.</p>';
  const open = (t, u) => safe(u) ? `<a class="btn primary" href="${esc(u)}" target="_blank" rel="noopener">${t}</a>` : '';

  function slot(title, text) {
    return `<div class="card slot"><h3>${esc(title)}</h3><p class="small muted" style="margin:6px 0 0">${esc(text)}</p></div>`;
  }

  function sponsors() {
    const list = CFG.sponsors.length ? CFG.sponsors.map(s => `<div class="card"><span class="pill">Sponsor</span><h3>${esc(s.name)}</h3><p style="margin:6px 0">${esc(s.what)}</p>${s.note ? `<p class="small muted">${esc(s.note)}</p>` : ''}${open('Visit', s.url)}</div>`).join('')
      : [slot('Tackle shop slot', 'Your shop here: your logo, address and a special offer for app users.'), slot('Bait supplier slot', 'Bait and prawn suppliers reach anglers on the day they need them.'), slot('Guesthouse or charter slot', 'Reach visitors planning a fishing trip.')].join('');
    return `<div class="stack"><h2>Sponsors</h2><p class="lead" style="margin:0">Local businesses that keep this guide free.</p>
      <div class="grid2">${list}</div>
      <div class="card"><h3>Sponsor the app</h3><ul class="baitlist"><li>Your name, a short line and a link on this page.</li><li>A "near you" feature next to the bait and spot pages.</li><li>${esc(CFG.sponsorPrice)}</li></ul>${contact}</div>
      <div class="card"><h3>Support the app</h3><p style="margin:0 0 8px">If this guide helped you land a fish, you can say thanks.</p>${safe(CFG.tipUrl) ? open('Say thanks', CFG.tipUrl) : '<span class="small muted">Tip jar link not set up yet. Owner: add it to <b>tipUrl</b> in partners.js.</span>'}</div></div>`;
  }

  function gear() {
    const cats = ['Rods and reels', 'Braid and mono', 'Hooks and swivels', 'Sinkers and rigs', 'Bait and bait tools', 'Safety: lifejacket and spikes'];
    const list = CFG.gear.length ? CFG.gear.map(g => `<div class="card"><span class="pill">${esc(g.category)}</span><h3>${esc(g.name)}</h3><p style="margin:6px 0">${esc(g.why)}</p>${open('See it', g.url)}</div>`).join('')
      : cats.map(c => slot(c, 'Recommended gear and links coming soon.')).join('');
    return `<div class="stack"><h2>Gear I use</h2><div class="note small"><b>Disclosure:</b> some links on this page are affiliate links. If you buy through one, the app owner may earn a small commission at no extra cost to you.</div>
      <div class="grid2">${list}</div></div>`;
  }

  function charters() {
    const list = CFG.charters.length ? CFG.charters.map(c => `<div class="card"><span class="pill">Charter</span><h3>${esc(c.name)}</h3><div class="small muted">${esc(c.boat || '')}</div><p style="margin:6px 0">${esc(c.trips)}</p><p class="small muted">${esc(c.area || '')}</p>${open('Enquire or book', c.url)}</div>`).join('')
      : [slot('Charter skipper slot', 'List your boat, trips and a booking link here.'), slot('Fishing guide slot', 'Guided shore and estuary trips for kob, grunter and garrick.')].join('');
    return `<div class="stack"><h2>Book a charter or guide</h2><p class="lead" style="margin:0">Check the Forecast tab the morning of the trip. Wind and swell decide whether a boat goes out.</p>
      <div class="grid2">${list}</div>
      <div class="card"><h3>List your charter</h3><ul class="baitlist"><li>A listing with your boat, trips, area and booking link.</li><li>Anglers see the best fishing days next to your listing.</li></ul>${contact}</div></div>`;
  }
  window.PARTNERS = { sponsors, gear, charters };
})();
