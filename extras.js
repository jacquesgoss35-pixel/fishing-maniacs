/* Visitor start-here page and deep-sea (boat) section. */
(function () {
  'use strict';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const v = { sp: 'kob', month: 0 };

  function visitor() {
    const m = v.month || (new Date().getMonth() + 1);
    const sel = (id, opts, cur) => `<select id="${id}">${opts.map(([k, n]) => `<option value="${k}" ${String(k) === String(cur) ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>`;
    const sp = v.sp;
    const spots = SPOTS.filter(s => s.sp.includes(sp)).slice(0, 4);
    const bait = SP[sp].baits.find(b => b.months.includes(m)) || SP[sp].baits[0];
    const fit = Math.round(SP[sp].season[m - 1] * 100);
    const lab = fit >= 80 ? 'Excellent' : fit >= 65 ? 'Good' : fit >= 50 ? 'Fair' : fit >= 30 ? 'Poor' : 'Very poor';
    const cls = fit >= 80 ? 'e' : fit >= 65 ? 'g' : fit >= 50 ? 'f' : fit >= 30 ? 'p' : 'v';
    return `<div class="stack"><h2>Visiting Mossel Bay? Start here</h2>
      <p class="lead" style="margin:0">No boat needed. Tell the app what you want to catch and when you are here.</p>
      <div class="card"><div class="row"><label class="small">I want to catch<br>${sel('vs-sp', SP_ORDER.map(k => [k, SP[k].name]), sp)}</label>
        <label class="small">In<br>${sel('vs-month', MONTHS_LONG.map((n, i) => [i + 1, n]), m)}</label></div>
        <div class="row" style="margin-top:12px"><span class="sc ${cls}">${fit}</span><b>${esc(SP[sp].short)} in ${MONTHS_LONG[m - 1]}: ${lab} time of year</b></div>
        <p class="small muted" style="margin:6px 0 0">Seasonal fit only. Open the Calendar for the best days and tide windows on the dates you are here.</p></div>
      <div class="grid2"><div class="card"><h3>Where to go</h3>${spots.map(s => `<div style="margin:8px 0"><b>${esc(s.name)}</b><div class="small muted">${esc(s.type)}. Best tide: ${esc(s.tide)}</div></div>`).join('')}<p class="small"><a href="#spots" data-tab="spots">All spots</a></p></div>
        <div class="card"><h3>What to buy at the tackle shop</h3><ol class="baitlist">${bait.list.slice(0, 4).map(b => `<li>${esc(b)}</li>`).join('')}</ol><p class="small">${esc(bait.note)}</p></div></div>
      <div class="card"><h3>First-timer checklist</h3><ul class="baitlist"><li><b>Permit:</b> buy a recreational marine fishing permit at the post office before you fish the sea or tidal estuaries.</li><li><b>Rules:</b> look up the current bag and size limits. Carry a size gauge.</li><li><b>Tide:</b> open the Day plan for the day. Be on the spot an hour before the best window.</li><li><b>Safety:</b> never fish the rocks alone, watch the swell, and tell someone where you are.</li><li><b>Local help:</b> ask at a Mossel Bay tackle shop which spot is fishing and what bait is running.</li><li><b>Wind and swell:</b> check the Forecast tab the morning you go.</li></ul></div></div>`;
  }

  const BOAT = [
    ['Yellowtail', 'Warmer months, when the water is clean and bait is about', 'Live or fresh sardine and chokka, jigs, popper and trolled lures', 'Drift over bait and reefs'],
    ['Geelbek (Cape salmon)', 'Cooler months and spring', 'Live bait, whole sardine, chokka strips, jigs', 'Drift and slow troll over reefs and drop-offs'],
    ['Snoek', 'Winter', 'Strips of fish, small spoons and jigs', 'Troll or drift'],
    ['Silver kob', 'Most of the year, best on reefs', 'Chokka, fresh sardine and fish strips', 'Bottom fish or drift near reefs, often at dawn or dusk'],
    ['Reef fish (red roman, santer and similar)', 'Year-round', 'Chokka, sardine and fish strips', 'Bottom fish with a heavy sinker and two hooks'],
    ['Tuna and billfish', 'Summer and autumn, far offshore, with a lot of luck', 'Trolled lures and live bait', 'Long runs out to the shelf edge. Ask the skipper']
  ];
  function deepsea() {
    return `<div class="stack"><h2>Deep sea and boat fishing</h2>
      <div class="note small">Most Mossel Bay anglers fish from the shore, and the rest of this guide is built for them. If you go out on a charter or your own boat, this page is your starting point. The skipper's local knowledge always comes first.</div>
      <div class="card scroll"><h3>What you can catch offshore</h3><table class="t" style="margin-top:6px"><thead><tr><th>Fish</th><th>When</th><th>What it takes</th><th>How it is fished</th></tr></thead><tbody>${BOAT.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? '<b>' + esc(c) + '</b>' : esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>
        <p class="small muted" style="margin:8px 0 0">Seasons shift year to year with water temperature and bait. These are general patterns. Ask the skipper what is on.</p></div>
      <div class="grid2"><div class="card"><h3>Before you book</h3><ul class="baitlist"><li>Ask what is included: bait, tackle, fuel, fish cleaning.</li><li>Ask the trip length and the minimum number of anglers.</li><li>Ask the cancellation policy for bad weather.</li><li>Check that the skipper and boat are licensed and carry safety gear.</li></ul></div>
        <div class="card"><h3>What to bring</h3><ul class="baitlist"><li>Sunscreen, a hat, polarised sunglasses and a warm windproof layer.</li><li>Water, snacks, and seasickness tablets taken the night before and in the morning.</li><li>Non-slip shoes and a small cooler bag for fish.</li><li>Your fishing permit and ID.</li></ul></div></div>
      <div class="card"><h3>Wind, swell and the go or no-go call</h3><p style="margin:6px 0">Boat trips live and die on the forecast. Use the <a href="#forecast" data-tab="forecast">Forecast tab</a> the morning of the trip. As a rule of thumb, small boats stay in above about 15 to 18 knots of wind or 2.5 m of swell. The skipper decides, and a cancelled trip beats a dangerous one.</p></div>
      <div class="card"><h3>Offshore rules and protected fish</h3><ul class="baitlist"><li>Boat anglers need the same permit, and some boats need extra licences.</li><li>Some reef species are protected or have closed seasons. Check the current list, and release what you may not keep.</li><li>Follow the skipper's instructions on handling, gaffing and releasing fish.</li></ul></div></div>`;
  }
  function set(id, val) { if (id === 'vs-sp') v.sp = val; if (id === 'vs-month') v.month = +val; }
  window.EXTRAS = { visitor, deepsea, set };
})();
