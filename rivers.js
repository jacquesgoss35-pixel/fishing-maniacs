/* Kleinbrak, Grootbrak and Hartenbos river (estuary) forecasts. Uses the calculated day data and shifts it for the estuary. */
(function () {
  'use strict';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const RIVERS = {
    klein: { name: 'Klein Brak River', short: 'Klein Brak', lag: 75, mod: 0, spot: 'Klein Brak',
      about: 'Your home water. Usually open to the sea, with a long tidal stretch above the mouth. Sandbanks and prawn beds near the mouth hold grunter and bream; the mouth channel and the deeper bends hold kob and garrick at dusk and after dark.',
      mouth: 'Normally open. It can close or shrink after a long dry spell, and a big flood changes the banks. Look at the mouth before you plan around the tide.',
      species: { kob: 'Good at the mouth channel', grunter: 'Excellent on the banks', steenbras: 'Possible in cooler months at the mouth', garrick: 'Good when mullet are in', bronze: 'Fair around rocks and bridge pilings' } },
    groot: { name: 'Groot Brak River', short: 'Groot Brak', lag: 75, mod: -3, spot: 'Groot Brak',
      about: 'The next river west. Same pattern as the Klein Brak: prawn banks for grunter, the deeper channel for kob. The beach either side of the mouth gives you a surf option on the same trip.',
      mouth: 'The mouth closes in dry spells and is opened again after rain or by the municipality. While it is closed there is no tide and the sea fish cannot get in. Check first.',
      species: { kob: 'Fair to good at the mouth', grunter: 'Good on the banks', steenbras: 'Possible at the mouth in cooler months', garrick: 'Occasional at the mouth', bronze: 'Fair' } },
    harten: { name: 'Hartenbos River', short: 'Hartenbos', lag: 90, mod: -6, spot: 'Hartenbos',
      about: 'A smaller estuary. Same prawn-bank grunter fishing as the other two. Garrick visit the mouth when mullet are in. Expect fewer big fish than the Klein Brak.',
      mouth: 'Often closed or only partly open. Treat it as a closed water unless you can see the water running in and out of the mouth.',
      species: { kob: 'Small fish mostly', grunter: 'Good on the banks', steenbras: 'Unlikely', garrick: 'Occasional at the mouth', bronze: 'Fair' } }
  };
  const BIAS = { grunter: 8, bronze: 4, garrick: 0, kob: -4, steenbras: -8 };
  const SEA_ONLY = { kob: 1, garrick: 1, steenbras: 1 };
  const V = { river: 'klein', sp: 'grunter', mouth: 'open' };
  try { Object.assign(V, JSON.parse(localStorage.getItem('mb-river') || '{}')); } catch (e) {}
  if (!RIVERS[V.river]) V.river = 'klein'; if (V.mouth !== 'open' && V.mouth !== 'closed') V.mouth = 'open';
  const fm = m => { m = ((Math.round(m) % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
  const tm = s => { const p = s.split(':'); return +p[0] * 60 + +p[1]; };
  const cls = s => s >= 80 ? 'e' : s >= 65 ? 'g' : s >= 50 ? 'f' : s >= 30 ? 'p' : 'v';
  const label = s => s >= 80 ? 'Excellent' : s >= 65 ? 'Good' : s >= 50 ? 'Fair' : s >= 30 ? 'Poor' : 'Very poor';
  const clamp = n => Math.max(0, Math.min(100, Math.round(n)));
  const save = () => { try { localStorage.setItem('mb-river', JSON.stringify(V)); } catch (e) {} };

  function calc(r, rv, sp, mouth) {
    const R = RIVERS[rv]; const base = r.sp[sp][0];
    let score = base + BIAS[sp] + R.mod, wins, why;
    if (mouth === 'open') {
      wins = r.sp[sp][1].map(w => [w[0] + R.lag, w[1] + R.lag]);
      why = 'Sea windows moved later by ' + R.lag + ' min for the tide inside the river.';
    } else {
      if (SEA_ONLY[sp]) score -= 20; else score -= 8;
      const sr = tm(r.sr), ss = tm(r.ss);
      wins = [[sr - 30, sr + 90], [ss - 60, ss + 60]];
      why = 'Mouth closed: no tide, so the windows are first and last light.';
    }
    return { score: clamp(score), wins, why, hw: r.ev.filter(e => e[0] === 'HW').map(e => fm(tm(e[1]) + R.lag)), lw: r.ev.filter(e => e[0] === 'LW').map(e => fm(tm(e[1]) + R.lag)) };
  }

  function view() {
    const MB = window.MB; const days = MB.days(); const r = days[MB.idx(MB.state.day)] || days[0]; const i = r.i; const R = RIVERS[V.river];
    const month = +r.d.slice(5, 7);
    const o = calc(r, V.river, V.sp, V.mouth);
    const bait = SP[V.sp].baits.find(b => b.months.includes(month)) || SP[V.sp].baits[0];
    const sel = (id, opts, cur) => `<select id="${id}">${opts.map(([k, n]) => `<option value="${k}" ${k === cur ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>`;
    const rows = days.slice(i, i + 7).map(d => { const c = calc(d, V.river, V.sp, V.mouth); return `<tr><td><button class="btn" data-day="${d.d}" style="min-height:30px;padding:3px 9px">${MB.short(d.d)}</button></td><td><span class="sc ${cls(c.score)}">${c.score}</span></td><td>${c.wins.map(w => `<span class="win">${fm(w[0])}\u2013${fm(w[1])}</span>`).join('')}</td><td class="small">${d.tt}</td></tr>`; }).join('');
    const L = window.GUIDE.leaders[SP_ORDER.indexOf(V.sp)];
    const slow = V.mouth === 'open' ? [r.w[0] + R.lag, r.w[1] + R.lag] : [r.w[0], r.w[1]];
    const spots = SPOTS.filter(s => s.name.indexOf(R.spot) === 0);
    return `<div class="stack"><h2>Rivers: Klein Brak, Groot Brak, Hartenbos</h2>
      <p class="lead" style="margin:0">Pick the river, the fish and the mouth state. The app shifts the tide, scores the day and gives you the times for that river.</p>
      <div class="card"><div class="row"><label class="small">River<br>${sel('rv-river', Object.keys(RIVERS).map(k => [k, RIVERS[k].name]), V.river)}</label>
        <label class="small">Fish<br>${sel('rv-sp', SP_ORDER.map(k => [k, SP[k].short]), V.sp)}</label>
        <label class="small">Mouth today<br>${sel('rv-mouth', [['open', 'Open (water moving)'], ['closed', 'Closed or nearly closed']], V.mouth)}</label></div>
        <div class="row" style="margin-top:10px"><button class="btn" data-day="${days[Math.max(0, i - 1)].d}" ${i === 0 ? 'disabled' : ''} aria-label="Previous day">\u2190</button><b>${esc(MB.long(r.d))}</b><button class="btn" data-day="${days[Math.min(days.length - 1, i + 1)].d}" ${i === days.length - 1 ? 'disabled' : ''} aria-label="Next day">\u2192</button></div></div>
      <div class="card"><div class="row between"><b>${esc(R.short)}: ${esc(SP[V.sp].short)}</b><span class="sc ${cls(o.score)}">${o.score}</span></div>
        <p style="margin:6px 0"><b>${label(o.score)}</b>. ${esc(R.species[V.sp])}.</p>
        <div class="grid2"><div class="fact"><div class="k">Best times in the river</div>${o.wins.map((w, k) => `<span class="win" ${k ? 'style="opacity:.7"' : ''}>${fm(w[0])}\u2013${fm(w[1])}</span>`).join('')}<div class="small muted">${esc(o.why)}</div></div>
          <div class="fact"><div class="k">${V.mouth === 'open' ? 'Tide in the river (approx.)' : 'Tide'}</div>${V.mouth === 'open' ? `High ${esc(o.hw.join(' and '))}<br>Low ${esc(o.lw.join(' and '))}<div class="small muted">Sea tide plus ${R.lag} min. ${esc(r.tt)}.</div>` : 'None while the mouth is closed. The water level follows rain and wind instead.'}</div>
          <div class="fact"><div class="k">Estuary water</div>${r.we.toFixed(1)}\u00B0C typical<div class="small muted">Sea ${r.wt.toFixed(1)}\u00B0C</div></div>
          <div class="fact"><div class="k">Slow period (worst)</div><span class="win" style="background:var(--bad)">${fm(slow[0])}\u2013${fm(slow[1])}</span><div class="small muted">Expect little feeding. Use it to move, change bait or rest.</div></div>
          <div class="fact"><div class="k">Moon and light</div>${esc(r.ph)} ${r.ill}%<div class="small muted">Sunrise ${r.sr}, sunset ${r.ss}</div></div></div></div>
      <div class="card"><h3>Mouth state</h3><p style="margin:4px 0">${esc(R.mouth)}</p></div>
      <div class="card"><h3>About the ${esc(R.name)}</h3><p style="margin:4px 0">${esc(R.about)}</p>${spots.map(s => `<p class="small" style="margin:6px 0"><b>Tip:</b> ${esc(s.notes)}</p>`).join('')}</div>
      <div class="card"><h3>Trace and rig for ${esc(SP[V.sp].short)} in a river</h3><table class="t"><tbody>
        <tr><th>Main line</th><td>${esc(L.main)}</td></tr><tr><th>Trace</th><td>${esc(L.trace)}</td></tr><tr><th>Hook</th><td>${esc(L.hookT)}</td></tr><tr><th>Sinker</th><td>${esc(L.sinkT)}</td></tr><tr><th>Swivel</th><td>${esc(L.swiv)}</td></tr><tr><th>Rig</th><td>${esc(L.rig)}</td></tr></tbody></table>
        <p class="small" style="margin:8px 0 0">Rivers are shallow and slow, so go light: a small sinker that just holds bottom. See <a href="#leaders" data-tab="leaders">Leaders and rigs</a>, <a href="#knots" data-tab="knots">Knots</a> and <a href="#present" data-tab="present">Bait presentation</a>.</p></div>
      <div class="card"><h3>Bait this month</h3><ol class="baitlist">${bait.list.slice(0, 4).map(b => `<li>${esc(b)}</li>`).join('')}</ol><p class="small">${esc(bait.note)}</p></div>
      <div class="card"><h3>Next 7 days</h3><div class="scroll"><table class="t"><thead><tr><th>Day</th><th>Score</th><th>Times</th><th>Tide</th></tr></thead><tbody>${rows}</tbody></table></div></div>
      <div class="note small"><b>How this is worked out:</b> the score starts from the sea score for that fish and day (moon, tide size, season, light). It is then adjusted for estuary fishing: grunter and bream score a little higher in a river, kob, garrick and white steenbras a little lower, and Groot Brak and Hartenbos a little lower again because they are smaller and close more often. The ${R.lag} minute delay is a typical value, not a measurement. Mouth state is something only you can see on the day, so set it above. Rivers are not covered by the live wind and swell panel; use the Forecast tab for the sea conditions. Check local rules on bait collecting and any closed areas. Water temperatures are typical values.</div></div>`;
  }
  function set(id, v) { if (id === 'rv-river' && RIVERS[v]) V.river = v; else if (id === 'rv-sp' && BIAS[v] !== undefined) V.sp = v; else if (id === 'rv-mouth' && (v === 'open' || v === 'closed')) V.mouth = v; save(); }
  window.RIVERS = { view, set, calc, RIVERS };
})();
