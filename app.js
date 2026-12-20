/* Mossel Bay and Kleinbrak fishing calendar. Reads days.json (built by build_data.py) and data.js. */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const FIRST = '2026-12-20';
  const GROUPS = [['plan', 'Plan'], ['water', 'Read the water'], ['bait', 'Baits'], ['tackle', 'Tackle and rigs'], ['partners', 'Sponsors and charters']];
  const TABS = [
    ['home', 'Home', 'plan'], ['calendar', 'Calendar', 'plan'], ['day', 'Day plan', 'plan'], ['forecast', 'Forecast', 'plan'], ['best', 'Best days', 'plan'], ['sheet', 'Spreadsheet', 'plan'], ['notes', 'Notes and rules', 'plan'],
    ['visitor', 'Visitors start here', 'water'], ['rivers', 'Rivers', 'water'], ['fish', 'Fish scanner', 'water'], ['water', 'Read the water', 'water'], ['where', 'Where to cast', 'water'], ['spots', 'Spots', 'water'], ['deepsea', 'Deep sea and boat', 'water'],
    ['baits', 'Baits and species', 'bait'], ['catchb', 'Catch your bait', 'bait'], ['present', 'Bait presentation', 'bait'],
    ['share', 'Share the app', 'partners'], ['rate', 'Rate the app', 'partners'], ['sponsors', 'Sponsors', 'partners'], ['gear', 'Gear I use', 'partners'], ['charters', 'Book a charter', 'partners'], ['knots', 'Knots', 'tackle'], ['leaders', 'Leaders and rigs', 'tackle'], ['live', 'Live bait', 'tackle']
  ];
  const groupOf = t => (TABS.find(x => x[0] === t) || [])[2] || 'plan';
  const state = { sp: 'all', tab: 'home', ym: '2026-12', day: FIRST, bm: 'next30', sortKey: 'd', sortDir: 1, sheetMonth: '2026-12', baitMonth: 12,
    cond: { wind: 'light', swell: 'small', clarity: 'clear', temp: '' } };
  let DAYS = [], IDX = {};
  window.MB = { state, render: () => render(), days: () => DAYS, idx: d => IDX[d], short: d => shortDate(d), long: d => longDate(d) };
  if (window.LIVE) TABS.splice(2, 0, ['reports', 'Angler reports', 'plan']);

  try { const c = JSON.parse(localStorage.getItem('mb-cond') || 'null'); if (c) Object.assign(state.cond, c); } catch (e) {}

  /* ---------- helpers ---------- */
  const fm = m => { m = ((Math.round(m) % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
  const tm = s => { const p = s.split(':'); return +p[0] * 60 + +p[1]; };
  const cls = s => s >= 80 ? 'e' : s >= 65 ? 'g' : s >= 50 ? 'f' : s >= 30 ? 'p' : 'v';
  const label = s => s >= 80 ? 'Excellent' : s >= 65 ? 'Good' : s >= 50 ? 'Fair' : s >= 30 ? 'Poor' : 'Very poor';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const dd = iso => { const [y, m, d] = iso.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); };
  const longDate = iso => { const d = dd(iso); return d.toLocaleDateString('en-ZA', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }); };
  const shortDate = iso => { const d = dd(iso); return d.toLocaleDateString('en-ZA', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }); };
  const ymOf = iso => iso.slice(0, 7);
  const bestOf = d => { let b = SP_ORDER[0]; for (const s of SP_ORDER) if (d.sp[s][0] > d.sp[b][0]) b = s; return b; };
  const score = (d, sp) => sp === 'all' ? d.sp[bestOf(d)][0] : d.sp[sp][0];

  function moonSVG(age, size) {
    const r = 7.2, cx = 8, cy = 8;
    const k = (1 - Math.cos(2 * Math.PI * age / 29.53)) / 2;
    const waxing = age < 14.77;
    const sign = waxing ? -1 : 1; // southern hemisphere: waxing is lit on the left
    const rx = Math.abs(1 - 2 * k) * r;
    let path;
    if (k < 0.02) path = '';
    else if (k > 0.98) path = `M${cx - r},${cy}a${r},${r} 0 1,0 ${2 * r},0a${r},${r} 0 1,0 ${-2 * r},0`;
    else {
      const outer = sign > 0 ? 1 : 0;
      const bulge = sign * (k < 0.5 ? 1 : -1);
      const termSweep = bulge < 0 ? 1 : 0;
      path = `M${cx},${cy - r}A${r},${r} 0 0,${outer} ${cx},${cy + r}A${rx},${r} 0 0,${termSweep} ${cx},${cy - r}Z`;
    }
    return `<svg class="moon" viewBox="0 0 16 16" width="${size || 16}" height="${size || 16}" role="img" aria-label="Moon ${Math.round(k * 100)}% lit"><circle cx="8" cy="8" r="7.2" fill="#2e4350" stroke="#8fa9b3" stroke-width=".6"/><path d="${path}" fill="#f4ecc2"/></svg>`;
  }

  function adjust(d, sp) {
    // rules of thumb applied on the day plan only. Returns [adjustedScore, [reasons]]
    const c = state.cond; let v = d.sp[sp][0]; const why = [];
    const add = (n, t) => { if (n) { v += n; why.push((n > 0 ? '+' : '') + n + ' ' + t); } };
    const wind = { light: 0, onshore: -8, strong: -25 }[c.wind] || 0; add(wind, c.wind === 'strong' ? 'strong wind' : 'onshore wind');
    const sw = { small: {}, medium: { kob: 6, steenbras: 6, garrick: 0, grunter: 0, bronze: -6 }, big: { kob: -5, steenbras: -8, garrick: -15, grunter: -5, bronze: -35 } }[c.swell] || {};
    add(sw[sp] || 0, c.swell + ' swell');
    const cl = { clear: { kob: 0, steenbras: 0, grunter: 0, garrick: 0, bronze: 0 }, stained: { kob: 8, steenbras: 8, grunter: 5, garrick: 2, bronze: 0 }, dirty: { kob: 2, steenbras: -5, grunter: -15, garrick: -15, bronze: -15 } }[c.clarity] || {};
    add(cl[sp] || 0, c.clarity + ' water');
    if (c.temp !== '' && !isNaN(+c.temp)) {
      const t = +c.temp, [lo, hi] = SP[sp].temp; const out = t < lo ? lo - t : t > hi ? t - hi : 0;
      add(-Math.min(20, Math.round(out * 3)), 'water ' + t + '\u00B0C outside ' + lo + '\u2013' + hi + '\u00B0C');
    }
    return [Math.max(0, Math.min(100, Math.round(v))), why];
  }

  function baitFor(sp, month) {
    const set = SP[sp].baits.find(b => b.months.includes(month)) || SP[sp].baits[0];
    return set;
  }

  /* ---------- load ---------- */
  fetch('days.json').then(r => r.json()).then(j => {
    DAYS = j; j.forEach((d, i) => { IDX[d.d] = i; d.i = i; });
    const h = (location.hash || '').slice(1);
    if (TABS.some(t => t[0] === h)) state.tab = h;
    // restore last state
    try { const s = JSON.parse(localStorage.getItem('mb-ui') || 'null'); if (s) { if (s.sp) state.sp = s.sp; if (s.day && IDX[s.day]) { state.day = s.day; state.ym = ymOf(s.day); } } } catch (e) {}
    boot();
  }).catch(e => { $('#app').innerHTML = '<div class="card note warn">The tide and moon data did not load. Refresh the page. If it keeps failing, the days.json file is missing from the page.</div>'; });

  function boot() {
    $('#spsel').addEventListener('click', e => {
      const b = e.target.closest('[data-sp]'); if (!b) return;
      state.sp = b.dataset.sp; save(); render();
    });
    $('#groups').addEventListener('click', e => {
      const b = e.target.closest('[data-tab]'); if (!b) return;
      go(b.dataset.tab);
    });
    $('#tabs').addEventListener('click', e => {
      const b = e.target.closest('[data-tab]'); if (!b) return;
      go(b.dataset.tab);
    });
    window.addEventListener('hashchange', () => { const h = location.hash.slice(1); if (TABS.some(t => t[0] === h) && h !== state.tab) { state.tab = h; render(); } });
    const bl = document.querySelector('.brandlogo'); if (bl) bl.addEventListener('click', e => { e.preventDefault(); go('home'); });
    $('#app').addEventListener('click', onClick);
    $('#app').addEventListener('change', onChange);
    render();
  }
  function save() { try { localStorage.setItem('mb-ui', JSON.stringify({ sp: state.sp, day: state.day })); } catch (e) {} }
  function go(tab, day) {
    state.tab = tab; if (day) { state.day = day; state.ym = ymOf(day); }
    save(); try { history.replaceState(null, '', '#' + tab); } catch (e) {}
    render(); window.scrollTo({ top: 0 });
  }

  function render() {
    $('#spsel').innerHTML = [['all', 'Best bet'], ...SP_ORDER.map(s => [s, SP[s].short])]
      .map(([k, n]) => `<button class="chip" data-sp="${k}" aria-pressed="${state.sp === k}">${esc(n)}</button>`).join('');
    const g = groupOf(state.tab);
    $('#groups').innerHTML = GROUPS.map(([k, n]) => `<button class="grp" data-tab="${TABS.find(t => t[2] === k)[0]}" aria-pressed="${g === k}">${n}</button>`).join('');
    $('#tabs').innerHTML = TABS.filter(t => t[2] === g).map(([k, n]) => `<button class="tab" role="tab" data-tab="${k}" aria-selected="${state.tab === k}">${n}</button>`).join('');
    const fn = Object.assign({ home: vHome, calendar: vCalendar, day: vDay, best: vBest, sheet: vSheet, baits: vBaits, spots: vSpots, notes: vNotes, forecast: window.CONDITIONS.view, share: window.SHARE.view, visitor: window.EXTRAS.visitor, rivers: window.RIVERS.view, rate: window.FEEDBACK.view, fish: window.FISHSCAN.view, deepsea: window.EXTRAS.deepsea, sponsors: window.PARTNERS.sponsors, gear: window.PARTNERS.gear, charters: window.PARTNERS.charters }, window.GUIDE.views, window.LIVE ? window.LIVE.views : {})[state.tab];
    document.body.classList.toggle('is-home', state.tab === 'home');
    $('#app').innerHTML = fn();
    if (state.tab === 'fish') window.FISHSCAN.mount();
    if (state.tab === 'rate') window.FEEDBACK.mount();
    if (window.LIVE && window.LIVE.after && window.LIVE.after[state.tab]) window.LIVE.after[state.tab]();
    if (state.tab === 'sheet') {/* nothing */}
  }

  /* ---------- views ---------- */
  function legend() {
    return `<div class="legend"><span class="muted">Activity score</span>` +
      [['e', '80+ Excellent'], ['g', '65\u201379 Good'], ['f', '50\u201364 Fair'], ['p', '30\u201349 Poor'], ['v', 'under 30 Very poor']]
        .map(([c, t]) => `<span class="i"><span class="sc ${c}" style="min-width:18px;padding:0 4px">&nbsp;</span>${t}</span>`).join('') +
      `<span class="i"><b style="color:var(--tide)">S</b> spring tide</span></div>`;
  }

  function ymList() { const out = []; for (let y = 2026, m = 12; y < 2027 || m <= 12; ) { out.push(`${y}-${String(m).padStart(2, '0')}`); if (y === 2027 && m === 12) break; m++; if (m > 12) { m = 1; y++; } } return out; }
  const ymName = ym => { const [y, m] = ym.split('-').map(Number); return MONTHS_LONG[m - 1] + ' ' + y; };

  function vCalendar() {
    const yms = ymList(); const ix = yms.indexOf(state.ym);
    const [y, m] = state.ym.split('-').map(Number);
    const first = new Date(Date.UTC(y, m - 1, 1)); const lead = (first.getUTCDay() + 6) % 7; const nd = new Date(Date.UTC(y, m, 0)).getUTCDate();
    let cells = ''; for (let i = 0; i < lead; i++) cells += '<div class="cell off"></div>';
    const inMonth = [];
    for (let d = 1; d <= nd; d++) {
      const iso = `${state.ym}-${String(d).padStart(2, '0')}`; const r = DAYS[IDX[iso]];
      if (!r) { cells += '<div class="cell past" aria-hidden="true"><div class="top"><span class="dn">' + d + '</span></div></div>'; continue; }
      inMonth.push(r);
      const s = score(r, state.sp); const best = bestOf(r);
      const spr = /springs/i.test(r.tt) ? `<span class="spr" title="${r.tt}">${/big/i.test(r.tt) ? 'SS' : 'S'}</span>` : '';
      cells += `<button class="cell ${iso === state.day ? 'sel' : ''}" data-day="${iso}" aria-label="${shortDate(iso)}, ${label(s)} ${s}">
        <div class="top"><span class="dn">${d}</span><span style="display:flex;gap:3px;align-items:center">${spr}${moonSVG(r.age, 16)}</span></div>
        <span class="sc ${cls(s)}">${s}</span>
        <div class="meta"><span>${state.sp === 'all' ? SP[best].abbr : r.wt.toFixed(0) + '\u00B0'}</span><span>${r.ev.find(e => e[0] === 'HW') ? 'HW ' + r.ev.find(e => e[0] === 'HW')[1] : ''}</span></div></button>`;
    }
    const avg = inMonth.length ? (inMonth.reduce((a, r) => a + r.wt, 0) / inMonth.length).toFixed(1) : '-';
    const est = inMonth.length ? (inMonth.reduce((a, r) => a + r.we, 0) / inMonth.length).toFixed(1) : '-';
    const good = inMonth.filter(r => score(r, state.sp) >= 65).length;
    const top = inMonth.slice().sort((a, b) => score(b, state.sp) - score(a, state.sp)).slice(0, 3);
    const moons = inMonth.filter(r => r.ph === 'New moon' || r.ph === 'Full moon');
    const moonTxt = [];
    let lastPh = ''; moons.forEach(r => { if (r.ph !== lastPh) { moonTxt.push(`${r.ph === 'New moon' ? 'New' : 'Full'} ${r.d.slice(8)} ${MONTHS[m - 1]}`); } lastPh = r.ph; });
    const mo = m;
    const lead2 = SP_ORDER.map(s => `${SP[s].short}: ${baitFor(s, mo).list[0]}`).join(' \u00B7 ');
    return `<div class="stack">
      <div class="row between"><div class="row"><button class="btn" data-ym="${yms[Math.max(0, ix - 1)]}" aria-label="Previous month" ${ix === 0 ? 'disabled' : ''}>\u2190</button>
      <h2>${ymName(state.ym)}</h2>
      <button class="btn" data-ym="${yms[Math.min(yms.length - 1, ix + 1)]}" aria-label="Next month" ${ix === yms.length - 1 ? 'disabled' : ''}>\u2192</button></div>
      <select id="ymsel" aria-label="Jump to month">${yms.map(v => `<option value="${v}" ${v === state.ym ? 'selected' : ''}>${ymName(v)}</option>`).join('')}</select></div>
      <div class="facts">
        <div class="fact"><div class="k">Sea temperature</div><div class="v num">${avg}\u00B0C typical</div></div>
        <div class="fact"><div class="k">Klein Brak estuary</div><div class="v num">${est}\u00B0C typical</div></div>
        <div class="fact"><div class="k">${state.sp === 'all' ? 'Good days (65+)' : SP[state.sp].short + ' good days'}</div><div class="v num">${good} of ${inMonth.length}</div></div>
        <div class="fact"><div class="k">Moon</div><div class="v">${moonTxt.join(', ') || '-'}</div></div>
      </div>
      <div class="card" style="padding:10px 14px"><div class="small muted">Top days</div>
        <div class="row" style="gap:8px;margin-top:4px">${top.map(r => `<button class="btn" data-day="${r.d}"><span class="sc ${cls(score(r, state.sp))}">${score(r, state.sp)}</span> ${shortDate(r.d)}</button>`).join('')}</div></div>
      <div class="cal">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => `<div class="dow">${d}</div>`).join('')}${cells}</div>
      ${legend()}
      <div class="note small"><b>What to use this month:</b> ${esc(lead2)}. ${state.sp === 'all' ? 'The number in each block is the best score of the five species that day, and the letter shows which one (K kob, G grunter, S white steenbras, Ga garrick, B bronze bream).' : ''}</div>
    </div>`;
  }

  function tideSVG(r, sp) {
    const W = 760, H = 270, L = 40, R = 14, T = 20, B = 30; const iw = W - L - R, ih = H - T - B;
    const x = mn => L + (mn / 1440) * iw; const yMin = -10, yMax = 230; const y = cm => T + ih - ((cm - yMin) / (yMax - yMin)) * ih;
    const pts = r.c.map((v, i) => [x(i * 30), y(v)]);
    let p = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      p += `C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
    }
    const area = p + `L${x(1440)},${y(yMin)}L${x(0)},${y(yMin)}Z`;
    const night = `<rect x="${x(0)}" y="${T}" width="${x(r.c0_m) - x(0)}" height="${ih}" fill="var(--night)"/><rect x="${x(r.c1_m)}" y="${T}" width="${x(1440) - x(r.c1_m)}" height="${ih}" fill="var(--night)"/>`;
    const sp2 = sp === 'all' ? bestOf(r) : sp;
    const wins = r.sp[sp2][1].map((w, i) => `<rect x="${x(w[0])}" y="${T}" width="${x(Math.min(1440, w[1])) - x(w[0])}" height="${ih}" fill="var(--s-e)" opacity="${i ? .16 : .3}"/>`).join('');
    const bad = `<rect x="${x(r.w[0])}" y="${T}" width="${x(r.w[1]) - x(r.w[0])}" height="${ih}" fill="var(--s-v)" opacity=".18"/>`;
    let grid = ''; for (let h = 0; h <= 24; h += 3) grid += `<line class="grid" x1="${x(h * 60)}" x2="${x(h * 60)}" y1="${T}" y2="${T + ih}"/><text class="ax" x="${x(h * 60)}" y="${H - 10}" text-anchor="middle">${String(h % 24).padStart(2, '0')}:00</text>`;
    for (let m = 0; m <= 2; m += 0.5) grid += `<line class="grid" x1="${L}" x2="${W - R}" y1="${y(m * 100)}" y2="${y(m * 100)}"/><text class="ax" x="${L - 6}" y="${y(m * 100) + 4}" text-anchor="end">${m.toFixed(1)}</text>`;
    const ev = r.ev.map(e => { const mx = x(tm(e[1])), my = y(e[2] * 100); const hw = e[0] === 'HW';
      return `<circle cx="${mx}" cy="${my}" r="4" fill="${hw ? 'var(--tide)' : 'var(--surface)'}" stroke="var(--tide)" stroke-width="2"/><text x="${mx}" y="${hw ? my - 10 : my + 18}" text-anchor="middle" font-weight="700">${e[0]} ${e[1]}</text>`; }).join('');
    const sun = `<line x1="${x(r.sr_m)}" x2="${x(r.sr_m)}" y1="${T}" y2="${T + ih}" stroke="var(--s-f)" stroke-width="2" stroke-dasharray="4 3"/><text x="${x(r.sr_m) + 4}" y="${T + 12}" style="fill:var(--muted)">sunrise ${r.sr}</text><line x1="${x(r.ss_m)}" x2="${x(r.ss_m)}" y1="${T}" y2="${T + ih}" stroke="var(--s-p)" stroke-width="2" stroke-dasharray="4 3"/><text x="${x(r.ss_m) - 4}" y="${T + 12}" text-anchor="end" style="fill:var(--muted)">sunset ${r.ss}</text>`;
    return `<svg class="tide" viewBox="0 0 ${W} ${H}" role="img" aria-label="Tide height through the day with best and worst windows">${night}${grid}${bad}${wins}<path d="${area}" fill="var(--tide)" opacity=".16"/><path d="${p}" fill="none" stroke="var(--tide)" stroke-width="2.5" stroke-linejoin="round"/>${sun}${ev}<text class="ax" x="${L}" y="12">metres above chart datum</text></svg>`;
  }


  function todayIso() { const n = new Date(); const z = n.toLocaleDateString('en-CA', { timeZone: 'Africa/Johannesburg' }); return IDX[z] != null ? z : (z < FIRST ? FIRST : DAYS[DAYS.length - 1].d); }
  function vHome() {
    const iso = todayIso(); const r = DAYS[IDX[iso]]; const b = bestOf(r); const sc = r.sp[b][0]; const w = r.sp[b][1][0];
    const hw = r.ev.filter(e => e[0] === 'HW').map(e => e[1]).join(' and ');
    const tile = (t, a, d, ic) => `<a class="hometile" href="#${t}" data-tab="${t}"><span class="ic">${ic}</span><b>${a}</b><span>${d}</span></a>`;
    return `<section class="hero"><img class="hero-logo" src="img/logo.webp" width="636" height="640" alt="Fishing Maniacs: a kob leaping out of the surf at sunset"><p class="hero-tag">Free fishing guide for Mossel Bay, Kleinbrak and beyond. Tides, moon, baits, rigs, knots, fish scanner and charters in one place.</p>
      <div class="hero-cta"><a class="btn primary big" href="#calendar" data-tab="calendar">Open the calendar</a><a class="btn big alt" href="#fish" data-tab="fish">Scan a fish</a></div></section>
      <div class="card todaycard"><div class="row between"><b>Today: ${esc(longDate(iso))}</b><span class="sc ${cls(sc)}">${sc}</span></div>
        <p>Best bet: <b>${esc(SP[b].name)}</b> (${label(sc)}). Best window ${fm(w[0])}\u2013${fm(w[1])}. High tide ${esc(hw || 'see day plan')}. Moon ${esc(r.ph)}.</p>
        <button class="btn" data-day="${iso}">Full plan for today</button></div>
      <div class="hometiles">
        ${tile('visitor', 'Visitors start here', 'New to the area? Start here.', '\u{1F9ED}')}
        ${tile('rivers', 'Rivers', 'Klein Brak, Groot Brak, Hartenbos.', '\u{1F3A3}')}
        ${tile('where', 'Where to cast', 'Pick the water and tide.', '\u{1F3AF}')}
        ${tile('baits', 'Baits and species', 'What to use this month.', '\u{1FAB1}')}
        ${tile('knots', 'Knots', 'Step by step.', '\u{1FAA2}')}
        ${tile('leaders', 'Leaders and rigs', 'Hooks, sinkers, swivels.', '\u{1F9F5}')}
        ${tile('charters', 'Book a charter', 'Deep sea and boat.', '\u{1F6A4}')}
        ${tile('forecast', 'Forecast', 'Wind, swell, go or no-go.', '\u{1F32C}\uFE0F')}
        ${tile('share', 'Share the app', 'Send it on WhatsApp.', '\u{1F4AC}')}
        ${tile('rate', 'Rate the app', 'Stars and comments.', '\u2B50')}
      </div>`;
  }
  function vDay() {
    const r = DAYS[IDX[state.day]] || DAYS[0]; const i = r.i;
    const sps = state.sp === 'all' ? SP_ORDER : [state.sp];
    const c = state.cond;
    const rows = SP_ORDER.map(s => {
      const [a, why] = adjust(r, s); const base = r.sp[s][0];
      const w = r.sp[s][1]; const b = baitFor(s, +r.d.slice(5, 7));
      const hi = (state.sp === 'all' || state.sp === s);
      return `<tr style="${hi ? '' : 'opacity:.45'}"><td><b>${esc(SP[s].short)}</b><div class="small muted">${label(a)}</div></td>
        <td><span class="sc ${cls(a)}">${a}</span>${a !== base ? `<div class="small muted">base ${base}</div>` : ''}</td>
        <td>${w.map((x, k) => `<span class="win" ${k ? 'style="opacity:.7"' : ''}>${fm(x[0])}\u2013${fm(x[1])}</span>`).join('')}${s === 'grunter' ? '<div class="small muted">Sea times. Inside the Klein Brak add about 1\u20131.5 h.</div>' : ''}${why.length ? `<div class="small muted">${esc(why.join(', '))}</div>` : ''}</td>
        <td class="small">${b.list.slice(0, 3).map(esc).join(', ')}</td></tr>`;
    }).join('');
    const tideRow = r.ev.map(e => `<span class="win">${e[0]} ${e[1]} <span class="muted">${e[2].toFixed(2)} m</span></span>`).join('');
    const worstTxt = `${fm(r.w[0])}\u2013${fm(r.w[1])}`;
    return `<div class="stack">
      <div class="dayhead"><div class="row"><button class="btn" data-day="${DAYS[Math.max(0, i - 1)].d}" aria-label="Previous day" ${i === 0 ? 'disabled' : ''}>\u2190</button>
        <div><h2>${longDate(r.d)}</h2><div class="sub">${r.ph}, ${r.ill}% lit \u00B7 ${r.tt} tide, range ${r.rng.toFixed(2)} m</div></div>
        <button class="btn" data-day="${DAYS[Math.min(DAYS.length - 1, i + 1)].d}" aria-label="Next day" ${i === DAYS.length - 1 ? 'disabled' : ''}>\u2192</button></div>
        <div class="row"><span class="small muted">Jump to</span><input type="date" id="daysel" min="${FIRST}" max="2027-12-31" value="${r.d}" aria-label="Pick a date"></div></div>
      <div class="facts">
        <div class="fact"><div class="k">Best target</div><div class="v">${esc(SP[bestOf(r)].short)} <span class="sc ${cls(r.sp[bestOf(r)][0])}">${r.sp[bestOf(r)][0]}</span></div></div>
        <div class="fact"><div class="k">Sea temperature</div><div class="v num">${r.wt.toFixed(1)}\u00B0C <span class="muted small">(${r.wlo.toFixed(0)}\u2013${r.whi.toFixed(0)} range)</span></div></div>
        <div class="fact"><div class="k">Klein Brak estuary</div><div class="v num">${r.we.toFixed(1)}\u00B0C</div></div>
        <div class="fact"><div class="k">Light</div><div class="v num">${r.ct0} first light \u00B7 ${r.sr} sunrise \u00B7 ${r.ss} sunset \u00B7 ${r.ct1} dark</div></div>
        <div class="fact"><div class="k">Moon</div><div class="v num" style="display:flex;gap:6px;align-items:center">${moonSVG(r.age, 20)} rise ${r.mr || '-'} \u00B7 set ${r.ms || '-'}</div></div>
      </div>
      <div class="note small"><b>${esc(r.ph)}:</b> ${esc(window.GUIDE.moonTip(r.ph))}</div>
      <div class="card"><div class="row between"><b>Tide through the day</b><span class="small muted">Green: best window for ${esc(state.sp === 'all' ? SP[bestOf(r)].short : SP[state.sp].short)} \u00B7 Red: worst window \u00B7 Shaded: night</span></div>
        ${tideSVG(r, state.sp)}
        <div style="margin-top:6px">${tideRow}</div>
        <div style="margin-top:8px"><span class="win winbad">Worst ${worstTxt}</span> <span class="small muted">${esc(r.w[2])}. Fish elsewhere, rig up, or sleep.</span></div></div>
      <div class="card"><div class="row between"><b>Targets for the day</b><span class="small muted">Best two windows per species, then the baits to start with</span></div>
        <div class="scroll"><table class="t"><thead><tr><th>Species</th><th>Score</th><th>Best windows</th><th>Bait this month</th></tr></thead><tbody>${rows}</tbody></table></div></div>
      <div class="card"><b>Conditions check</b> <span class="small muted">The calendar cannot forecast wind, swell or water colour months ahead. Enter what you see on the day and the scores above adjust. These are rules of thumb.</span>
        <div class="row" style="margin-top:8px">
          <label class="small">Wind<br><select id="c-wind"><option value="light" ${c.wind === 'light' ? 'selected' : ''}>Light or offshore</option><option value="onshore" ${c.wind === 'onshore' ? 'selected' : ''}>Moderate onshore (SE\u2013E)</option><option value="strong" ${c.wind === 'strong' ? 'selected' : ''}>Strong (25+ knots)</option></select></label>
          <label class="small">Swell<br><select id="c-swell"><option value="small" ${c.swell === 'small' ? 'selected' : ''}>Small (under 1.5 m)</option><option value="medium" ${c.swell === 'medium' ? 'selected' : ''}>Medium (1.5\u20132.5 m)</option><option value="big" ${c.swell === 'big' ? 'selected' : ''}>Big (over 2.5 m)</option></select></label>
          <label class="small">Water<br><select id="c-clarity"><option value="clear" ${c.clarity === 'clear' ? 'selected' : ''}>Clear</option><option value="stained" ${c.clarity === 'stained' ? 'selected' : ''}>Slightly stained</option><option value="dirty" ${c.clarity === 'dirty' ? 'selected' : ''}>Brown or flooded</option></select></label>
          <label class="small">Measured sea temp (\u00B0C)<br><input type="number" id="c-temp" step="0.5" min="8" max="30" value="${esc(c.temp)}" placeholder="optional" style="width:130px"></label>
        </div></div>
    </div>`;
  }

  function vBest() {
    const sp = state.sp; const yms = ymList();
    const opts = [['next30', 'Next 30 days'], ['all', 'Whole period'], ...yms.map(v => [v, ymName(v)])];
    let list = DAYS.slice();
    if (state.bm === 'next30') list = list.slice(0, 30); else if (state.bm !== 'all') list = list.filter(r => ymOf(r.d) === state.bm);
    list.sort((a, b) => score(b, sp) - score(a, sp) || a.i - b.i);
    const top = list.slice(0, 15);
    const rows = top.map((r, n) => { const s = sp === 'all' ? bestOf(r) : sp; const w = r.sp[s][1][0];
      return `<tr><td class="num">${n + 1}</td><td><button class="btn" data-day="${r.d}" style="min-height:34px;padding:4px 10px">${shortDate(r.d)}</button></td>
        <td><span class="sc ${cls(score(r, sp))}">${score(r, sp)}</span></td><td>${esc(SP[s].short)}</td><td><span class="win">${fm(w[0])}\u2013${fm(w[1])}</span></td>
        <td class="small">${r.tt}, HW ${r.ev.filter(e => e[0] === 'HW').map(e => e[1]).join(' / ')}</td><td class="small">${r.ph}</td><td class="num">${r.wt.toFixed(1)}\u00B0C</td></tr>`; }).join('');
    const strips = yms.map(v => { const [y, m] = v.split('-').map(Number); const nd = new Date(Date.UTC(y, m, 0)).getUTCDate();
      let cells = ''; for (let d = 1; d <= 31; d++) { if (d > nd) { cells += '<span class="d none"></span>'; continue; }
        const iso = `${v}-${String(d).padStart(2, '0')}`; const r = DAYS[IDX[iso]];
        cells += r ? `<button class="d ${cls(score(r, sp))}" data-day="${iso}" title="${shortDate(iso)}: ${score(r, sp)}" aria-label="${shortDate(iso)} ${score(r, sp)}"></button>` : '<span class="d none past"></span>'; }
      return `<div class="ym"><span class="small muted">${MONTHS[m - 1]} ${String(y).slice(2)}</span><div class="days">${cells}</div></div>`; }).join('');
    return `<div class="stack">
      <div class="card"><div class="row between"><h3>Year at a glance: ${sp === 'all' ? 'best bet each day' : esc(SP[sp].name)}</h3><span class="small muted">Each square is a day. Tap one to open it.</span></div>
        <div class="year" style="margin-top:10px">${strips}</div><div style="margin-top:10px">${legend()}</div></div>
      <div class="row between"><h3>Top days</h3><select id="bmsel" aria-label="Period">${opts.map(([v, n]) => `<option value="${v}" ${v === state.bm ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
      <div class="card scroll"><table class="t"><thead><tr><th>#</th><th>Day</th><th>Score</th><th>Target</th><th>Best window</th><th>Tide</th><th>Moon</th><th>Sea</th></tr></thead><tbody>${rows}</tbody></table></div>
    </div>`;
  }

  function sheetRows() {
    let list = state.sheetMonth === 'all' ? DAYS.slice() : DAYS.filter(r => ymOf(r.d) === state.sheetMonth);
    const k = state.sortKey, dir = state.sortDir;
    const val = r => k === 'd' ? r.i : k === 'rng' ? r.rng : k === 'wt' ? r.wt : k === 'best' ? Math.max(...SP_ORDER.map(s => r.sp[s][0])) : SP_ORDER.includes(k) ? r.sp[k][0] : r.i;
    list.sort((a, b) => (val(a) - val(b)) * dir || a.i - b.i);
    return list;
  }
  function csv(list) {
    const head = ['Date', 'Day', 'Moon', 'Moon lit %', 'Tide type', 'Range m', 'Tides (HW/LW time height m)', 'First light', 'Sunrise', 'Sunset', 'Sea temp C', 'Estuary temp C', 'Kob', 'Spotted grunter', 'White steenbras', 'Garrick', 'Bronze bream', 'Best target', 'Best window (best target)', 'Worst window', 'Worst reason'];
    const q = v => '"' + String(v).replace(/"/g, '""') + '"';
    const rows = list.map(r => { const b = bestOf(r); const w = r.sp[b][1][0];
      return [r.d, r.dow, r.ph, r.ill, r.tt, r.rng.toFixed(2), r.ev.map(e => `${e[0]} ${e[1]} ${e[2].toFixed(2)}`).join('; '), r.ct0, r.sr, r.ss, r.wt.toFixed(1), r.we.toFixed(1), ...SP_ORDER.map(s => r.sp[s][0]), SP[b].short, `${fm(w[0])}-${fm(w[1])}`, `${fm(r.w[0])}-${fm(r.w[1])}`, r.w[2]].map(q).join(','); });
    return [head.map(q).join(','), ...rows].join('\n');
  }
  function vSheet() {
    const yms = ymList(); const list = sheetRows();
    const th = (k, n) => `<th data-sort="${k}" title="Sort">${n}${state.sortKey === k ? (state.sortDir > 0 ? ' \u25B2' : ' \u25BC') : ''}</th>`;
    const body = list.map(r => { const b = bestOf(r); const w = r.sp[b][1][0];
      const hw = r.ev.map(e => `${e[0]} ${e[1]}`).join(' \u00B7 ');
      return `<tr class="${/springs/i.test(r.tt) ? 'sp' : ''}"><td><button class="btn" data-day="${r.d}" style="min-height:28px;padding:2px 8px">${shortDate(r.d)}</button></td><td>${r.ph} ${r.ill}%</td><td>${r.tt}</td><td class="num">${r.rng.toFixed(2)}</td><td class="num">${hw}</td><td class="num">${r.sr}/${r.ss}</td><td class="num">${r.wt.toFixed(1)}/${r.we.toFixed(1)}</td>${SP_ORDER.map(s => `<td class="c"><span class="sc ${cls(r.sp[s][0])}">${r.sp[s][0]}</span></td>`).join('')}<td>${esc(SP[b].short)} ${fm(w[0])}\u2013${fm(w[1])}</td><td class="num">${fm(r.w[0])}\u2013${fm(r.w[1])}</td></tr>`; }).join('');
    return `<div class="stack"><div class="row between"><select id="sheetmonth" aria-label="Month">${[['all', 'Whole period'], ...yms.map(v => [v, ymName(v)])].map(([v, n]) => `<option value="${v}" ${v === state.sheetMonth ? 'selected' : ''}>${n}</option>`).join('')}</select>
      <div class="row"><button class="btn primary" data-act="copy-month">Copy this view as CSV</button><button class="btn" data-act="copy-all">Copy whole year as CSV</button></div></div>
      <div id="csvmsg" class="small muted" aria-live="polite">Click a column heading to sort. Paste the copied CSV into Excel or Google Sheets. Rows with a blue edge are spring tides.</div>
      <div class="sheetwrap"><table class="sheet"><thead><tr>${th('d', 'Date')}<th>Moon</th><th>Tide</th>${th('rng', 'Range m')}<th>Tides</th><th>Sunrise/set</th>${th('wt', 'Sea/estuary \u00B0C')}${SP_ORDER.map(s => th(s, SP[s].short)).join('')}${th('best', 'Best target and window')}<th>Worst window</th></tr></thead><tbody>${body}</tbody></table></div></div>`;
  }

  function vBaits() {
    const m = state.baitMonth;
    const mrow = SP_ORDER.map(s => `<div class="card"><h3>${esc(SP[s].name)}</h3>
      <div class="mgrid" style="margin-top:8px">${MONTHS.map((n, i) => { const v = SP[s].season[i]; const sc = Math.round(v * 100); return `<div class="sc ${cls(sc)}" style="border-radius:4px">${n}</div>`; }).join('')}</div>
      <div class="small muted" style="margin-top:4px">Seasonal fit by month</div></div>`).join('');
    const cards = SP_ORDER.map(s => { const b = baitFor(s, m); return `<div class="card"><div class="row between"><h3>${esc(SP[s].name)}</h3><span class="sc ${cls(Math.round(SP[s].season[m - 1] * 100))}">${Math.round(SP[s].season[m - 1] * 100)}</span></div>
      <div class="small muted">${esc(SP[s].latin)}. Water ${SP[s].temp[0]}\u2013${SP[s].temp[1]}\u00B0C.</div>
      <p style="margin:8px 0">${esc(SP[s].blurb)}</p>
      <b>Baits in ${MONTHS_LONG[m - 1]}, best first</b><ol class="baitlist">${b.list.map(x => `<li>${esc(x)}</li>`).join('')}</ol><p class="small">${esc(b.note)}</p>
      <p class="small"><b>Tide:</b> ${esc(SP[s].tide)}<br><b>Light:</b> ${esc(SP[s].light)}</p>
      <ul class="baitlist small">${SP[s].tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>`; }).join('');
    return `<div class="stack"><div class="row between"><h2>What they are eating</h2><label class="row small">Month <select id="baitm">${MONTHS_LONG.map((n, i) => `<option value="${i + 1}" ${i + 1 === m ? 'selected' : ''}>${n}</option>`).join('')}</select></label></div>
      <div class="note warn small"><b>Two names I want to confirm:</b> I read \u201Ccod\u201D as kob (cob), which is what anglers call the big silver and dusky kob here. I could not tell what \u201Csander\u201D means. Tell me the fish (a local name, an Afrikaans name or the species) and I will add it with its own season, tide and bait.</div>
      <div class="grid2">${cards}</div><h3>Season at a glance</h3><div class="grid2">${mrow}</div></div>`;
  }

  function vSpots() {
    const sp = state.sp; const list = SPOTS.filter(s => sp === 'all' || s.sp.includes(sp));
    return `<div class="stack"><div class="row between"><h2>Spots around Mossel Bay and Kleinbrak</h2><span class="small muted">${sp === 'all' ? 'All species' : 'Showing spots for ' + esc(SP[sp].name)}. Pick a species at the top to filter.</span></div>
      <div class="grid2">${list.map(s => `<div class="card"><h3>${esc(s.name)}</h3><div class="small muted">${esc(s.type)}</div>
        <div style="margin:6px 0">${s.sp.map(k => `<span class="pill">${esc(SP[k].short)}</span>`).join('')}</div>
        <p style="margin:6px 0"><b>Tide:</b> ${esc(s.tide)}</p><p style="margin:6px 0">${esc(s.notes)}</p>
        <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.q)}" target="_blank" rel="noopener">Open in Maps</a></div>`).join('')}</div>
      <div class="note warn small">Spot notes are general local knowledge, not a survey. Mouths open and close, banks move after floods, and some rock and estate land has access limits. Ask at a local tackle shop about the current state before you drive out.</div></div>`;
  }

  function vNotes() {
    return `<div class="stack"><h2>How this works, and what it cannot do</h2>
      <div class="grid2">
      <div class="card"><h3>What is exact</h3><ul class="baitlist"><li>Sunrise, sunset, first light, moonrise, moonset and moon phase are computed for Mossel Bay (34.18\u00B0S, 22.14\u00B0E), South African time.</li><li>The spring and neap cycle is real and follows the actual moon and sun position for each date.</li></ul></div>
      <div class="card"><h3>What is modelled</h3><ul class="baitlist"><li><b>Tide times and heights</b> come from a harmonic model of the main semi-diurnal tide, tuned to Mossel Bay\u2019s typical range (about 0.8 m at neaps to 1.8 m at springs) and a high water about 4 hours after the moon passes overhead. Expect them to be within roughly 30\u201345 minutes and 0.2 m. Check the official South African tide tables for the day you plan to fish, and shift the windows by the difference. Wind and pressure can move real tides too.</li></ul></div>
      <div class="card"><h3>What is typical, not forecast</h3><ul class="baitlist"><li><b>Water temperature</b> is the usual value for the date. Upwelling from east and south-east winds can drop Mossel Bay water by 4\u20136\u00B0C in a day or two. Use the measured temperature box on the day plan.</li><li><b>Wind, swell, rain and water colour</b> cannot be known a year ahead. Use the conditions check on the day plan the morning you go.</li></ul></div>
      <div class="card"><h3>How the score is built</h3><ul class="baitlist"><li>40% how well the month suits the species.</li><li>35% how well the best 2-hour window lines up tide stage and light for that species.</li><li>15% tide size: springs give more movement.</li><li>15% moon: dark nights favour kob, steenbras and garrick.</li><li>It ranks days against each other. It is not a promise of fish.</li></ul></div></div>
      <div class="card"><h3>Rules and safety</h3><ul class="baitlist">${REGS.map(r => `<li>${esc(r)}</li>`).join('')}<li>Rock fishing at springs and in a swell kills anglers every year. Watch the sets for 15 minutes first, wear a lifejacket, tell someone where you are and never fish a ledge alone at night.</li><li>Do not wade across an estuary mouth on a running tide.</li></ul></div>
      <div class="card"><h3>Data checks to do before a big trip</h3><ul class="baitlist"><li>Official tide tables for Mossel Bay for the day.</li><li>A sea temperature and swell forecast (Windy, Surf-Forecast or the Copernicus ocean temperature map).</li><li>The state of the Klein Brak mouth and recent river flow.</li><li>The latest catch reports from a Mossel Bay tackle shop.</li></ul></div>
      </div>`;
  }

  /* ---------- events ---------- */
  function onClick(e) {
    const lk = e.target.closest('a[data-tab]'); if (lk) { e.preventDefault(); go(lk.dataset.tab); return; }
    const t = e.target.closest('[data-day],[data-ym],[data-sort],[data-act]'); if (!t) return;
    if (t.dataset.day) { if (state.tab === 'calendar') { go('day', t.dataset.day); } else if (state.tab === 'day' || state.tab === 'rivers') { state.day = t.dataset.day; state.ym = ymOf(state.day); save(); render(); } else go('day', t.dataset.day); }
    else if (t.dataset.ym) { state.ym = t.dataset.ym; render(); }
    else if (t.dataset.sort) { const k = t.dataset.sort; if (state.sortKey === k) state.sortDir *= -1; else { state.sortKey = k; state.sortDir = SP_ORDER.includes(k) || k === 'best' ? -1 : 1; } render(); }
    else if (t.dataset.act === 'send-report') { window.LIVE.send(); }
    else if (t.dataset.act === 'copy-link' || t.dataset.act === 'native-share') { window.SHARE.act(t.dataset.act); }
    else if (t.dataset.act) {
      const list = t.dataset.act === 'copy-all' ? DAYS : sheetRows(); const text = csv(list);
      const msg = $('#csvmsg');
      const fallback = () => { msg.innerHTML = 'Your browser blocked copying. Select all of this text and copy it:<textarea readonly style="width:100%;height:140px;margin-top:6px">' + esc(text) + '</textarea>'; const ta = msg.querySelector('textarea'); ta.focus(); ta.select(); };
      try { navigator.clipboard.writeText(text).then(() => { msg.textContent = `Copied ${list.length} rows as CSV. Paste into Excel or Google Sheets.`; }, fallback); } catch (err) { fallback(); }
    }
  }
  function onChange(e) {
    const id = e.target.id;
    if (id === 'ymsel') { state.ym = e.target.value; render(); }
    else if (id === 'daysel') { const v = e.target.value; if (IDX[v] !== undefined) { state.day = v; state.ym = ymOf(v); save(); render(); } }
    else if (id === 'bmsel') { state.bm = e.target.value; render(); }
    else if (id === 'sheetmonth') { state.sheetMonth = e.target.value; render(); }
    else if (id === 'baitm') { state.baitMonth = +e.target.value; render(); }
    else if (id && id.indexOf('lv-') === 0) { window.LIVE.set(id, e.target.value); setTimeout(() => { render(); }, 0); }
    else if (id && id.indexOf('rv-') === 0) { window.RIVERS.set(id, e.target.value); setTimeout(() => { render(); const f = document.getElementById(id); if (f) f.focus(); }, 0); }
    else if (id && id.indexOf('vs-') === 0) { window.EXTRAS.set(id, e.target.value); setTimeout(() => { render(); const f = document.getElementById(id); if (f) f.focus(); }, 0); }
    else if (id && id.indexOf('gn-') === 0) { window.CONDITIONS.set(id, e.target.value); setTimeout(() => { render(); const f = document.getElementById(id); if (f) f.focus(); }, 0); }
    else if (id && id.indexOf('cp-') === 0) { window.GUIDE.cp[id.slice(3)] = e.target.value; setTimeout(() => { render(); const f = document.getElementById(id); if (f) f.focus(); }, 0); }
    else if (id && id.indexOf('c-') === 0) { state.cond[id.slice(2)] = e.target.value; try { localStorage.setItem('mb-cond', JSON.stringify(state.cond)); } catch (er) {} setTimeout(() => { render(); const f = document.getElementById(id); if (f) f.focus(); }, 0); }
  }
})();
