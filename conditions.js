/* Forecast and conditions: live-forecast links, decoder tables and a go/no-go calculator. No live data is fetched by this page. */
(function () {
  'use strict';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const s = { wind: 10, swell: 1.5, period: 10, mode: 'shore', temp: '' };

  const LINKS = [
    ['Windy: wind, swell and sea temperature map', 'https://www.windy.com/-34.18/22.14?-34.18,22.14,9', 'Switch the layer to Waves for swell height and period, Wind for speed and direction, and Sea temp for the water.'],
    ['South African Weather Service', 'https://www.weathersa.co.za/', 'Official warnings, including strong wind and rough sea warnings for the coast.'],
    ['SA Navy Hydrographic Office tide tables', 'https://sanho.co.za/', 'The official tide tables. Use them to check the modelled tide times in this app.'],
    ['Search: Mossel Bay marine forecast', 'https://www.google.com/search?q=Mossel+Bay+marine+forecast+swell+wind', 'A quick look at the newest local forecasts.']
  ];

  function rate() {
    const w = +s.wind, h = +s.swell, p = +s.period;
    let shore = 100, boat = 100; const why = [];
    if (w > 25) { shore -= 55; boat -= 100; why.push('Wind over 25 knots: dangerous on rocks and no boat launch'); }
    else if (w > 18) { shore -= 30; boat -= 60; why.push('Wind 18\u201325 knots: rough, hard casting, boats stay in'); }
    else if (w > 12) { shore -= 12; boat -= 25; why.push('Wind 12\u201318 knots: choppy, boats marginal'); }
    else why.push('Light wind: comfortable');
    if (h > 3.5) { shore -= 50; boat -= 100; why.push('Swell over 3.5 m: stay off the rocks and in port'); }
    else if (h > 2.5) { shore -= 30; boat -= 65; why.push('Swell 2.5\u20133.5 m: rocks are dangerous, beach gullies are busy'); }
    else if (h > 1.5) { shore -= 8; boat -= 25; why.push('Swell 1.5\u20132.5 m: good surf fishing, boats need care'); }
    else why.push('Small swell: easy conditions');
    if (p >= 14 && h > 1.5) { shore -= 15; boat -= 20; why.push('Long period swell (14 s+): surges carry far up the rocks'); }
    if (p <= 7 && w > 12) why.push('Short period and wind: wind chop');
    shore = Math.max(0, shore); boat = Math.max(0, boat);
    const lab = v => v >= 80 ? ['Go', 'e'] : v >= 55 ? ['Go with care', 'f'] : v >= 30 ? ['Marginal', 'p'] : ['No-go', 'v'];
    return { shore, boat, why, ls: lab(shore), lb: lab(boat) };
  }

  function view() {
    const r = rate();
    const t = s.temp === '' ? null : +s.temp;
    const tempRows = Object.keys(SP).map(k => { const [lo, hi] = SP[k].temp; let m = '-'; if (t !== null && !isNaN(t)) m = t < lo ? 'Too cold' : t > hi ? 'Too warm' : 'In range'; return `<tr><td><b>${esc(SP[k].short)}</b></td><td class="num">${lo}\u2013${hi}\u00B0C</td><td>${m}</td></tr>`; }).join('');
    const num = (id, label, v, mn, mx, st) => `<label class="small">${label}<br><input type="number" id="${id}" value="${esc(v)}" min="${mn}" max="${mx}" step="${st}" style="width:110px"></label>`;
    return `<div class="stack"><h2>Forecast and conditions</h2>
      <div class="note small warn"><b>This page does not pull live data.</b> The links below open the live forecast for Mossel Bay in a new tab. A built-in live forecast needs a hosted version of the app with its own data feed, which can come later when you add a paid plan.</div>
      <div class="grid2">${LINKS.map(l => `<div class="card"><h3>${esc(l[0])}</h3><p class="small" style="margin:6px 0">${esc(l[2])}</p><a class="btn" href="${l[1]}" target="_blank" rel="noopener">Open forecast</a></div>`).join('')}</div>
      <div class="card"><h3>Go or no-go check</h3><p class="small muted" style="margin:4px 0 8px">Type in the forecast numbers. The result is a rule of thumb for shore fishing and for a small boat. The skipper or you must make the final call.</p>
        <div class="row">${num('gn-wind', 'Wind (knots)', s.wind, 0, 60, 1)}${num('gn-swell', 'Swell height (m)', s.swell, 0, 8, 0.1)}${num('gn-period', 'Swell period (s)', s.period, 3, 20, 1)}</div>
        <div class="row" style="margin-top:12px"><div class="card" style="flex:1;min-width:200px"><div class="small muted">Shore and rocks</div><div class="row"><span class="sc ${r.ls[1]}">${r.shore}</span><b>${r.ls[0]}</b></div></div>
        <div class="card" style="flex:1;min-width:200px"><div class="small muted">Charter or small boat</div><div class="row"><span class="sc ${r.lb[1]}">${r.boat}</span><b>${r.lb[0]}</b></div></div></div>
        <ul class="baitlist small">${r.why.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
      <div class="grid2">
        <div class="card scroll"><h3>Wind direction and the fishing</h3><table class="t" style="margin-top:6px"><thead><tr><th>Wind</th><th>What it usually does</th></tr></thead><tbody>
          <tr><td><b>North to north-west</b></td><td>Offshore on most of this coast. Flat sea, warm air, clear water. Good for estuaries, rocks and charters.</td></tr>
          <tr><td><b>West and south-west</b></td><td>Ahead of and behind cold fronts, mostly in winter. Builds swell and stirs the surf. Good for kob and steenbras on the beach. Rocks get dangerous.</td></tr>
          <tr><td><b>South-east and east</b></td><td>Pushes cold upwelling water in. The sea can drop 4\u20136\u00B0C in a day or two and the bite slows. Open beaches go onshore and messy.</td></tr>
          <tr><td><b>Light and variable</b></td><td>Stable water. Good all-round fishing.</td></tr></tbody></table>
          <p class="small muted" style="margin:8px 0 0">General patterns for the coast between Mossel Bay and Kleinbrak. Cape St Blaize gives the bay shelter from some south-westerly swell. Local shape matters, so check the forecast and the shore.</p></div>
        <div class="card scroll"><h3>Swell size and where to fish</h3><table class="t" style="margin-top:6px"><thead><tr><th>Swell</th><th>Fishing</th></tr></thead><tbody>
          <tr><td><b>Under 1 m</b></td><td>Calm. Rocks and estuaries are easy. Surf bites are quiet and clear water makes fish shy.</td></tr>
          <tr><td><b>1\u20131.5 m</b></td><td>Comfortable everywhere. Good bream and grunter conditions.</td></tr>
          <tr><td><b>1.5\u20132.5 m</b></td><td>Prime surf fishing for kob and steenbras. Rocks only at safe ledges. Estuary is the safe option.</td></tr>
          <tr><td><b>2.5\u20133.5 m</b></td><td>Beach gullies fish but are hard to read. Stay off the rocks.</td></tr>
          <tr><td><b>Over 3.5 m</b></td><td>Stay home or fish a sheltered estuary. Charter boats do not go.</td></tr></tbody></table></div></div>
      <div class="card"><h3>Water temperature and the fish</h3><div class="row" style="margin:6px 0">${num('gn-temp', 'Measured or forecast sea temp (\u00B0C)', s.temp, 8, 30, 0.5)}</div>
        <table class="t"><thead><tr><th>Fish</th><th>Comfortable range</th><th>Your reading</th></tr></thead><tbody>${tempRows}</tbody></table>
        <p class="small muted" style="margin:8px 0 0">A sudden drop of 3\u00B0C or more, usually from south-easterly wind, slows most fish for a day or two. A stable temperature, even a cool one, fishes better.</p></div>
      <div class="card"><h3>For charters: the morning checklist</h3><ul class="baitlist"><li>Wind forecast at launch time and at the return time.</li><li>Swell height and period for the whole trip.</li><li>Any weather service warning for the coast.</li><li>Sea temperature and the moon and tide windows from the Day plan.</li><li>The skipper makes the final decision, and no catch is worth the risk.</li></ul></div></div>`;
  }
  function set(id, v) { const k = id.slice(3); s[k] = v; }
  function fill(o) { ['wind', 'swell', 'period', 'temp'].forEach(k => { if (o[k] != null && !isNaN(+o[k])) s[k] = k === 'wind' ? Math.round(+o[k]) : +o[k]; }); }
  window.CONDITIONS = { view, set, fill };
})();
