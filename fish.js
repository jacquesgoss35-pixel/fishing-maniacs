/* Fish scanner: identify (feature helper or optional AI scan), measure length from a photo, estimate weight, species stories, catch log. */
(function () {
  'use strict';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const $ = s => document.querySelector(s);

  /* a = grams per cm^3 for W = a * L^3 (L = total length in cm). Approximate. null = not estimated. */
  const FISH = [
    { id: 'kob', vb: [185, 0.09, -0.4], lifespan: 'Can live 40 years or more.', n: 'Dusky or silver kob (kabeljou)', sci: 'Argyrosomus japonicus / A. inodorus', a: 0.0105, shape: 'torp', col: 'silver', feat: ['ear'],
      look: 'Long, slightly rounded body, silvery with a darker bronze-grey back. Large head, a big rounded tail and a silvery lining to the mouth. The lateral line runs right to the tail.',
      size: 'Common 50\u2013100 cm. Dusky kob can pass 150 cm.', live: 'Estuary mouths, surf gullies and reefs. Dusky kob lean to estuaries and surf, silver kob to deeper reefs.', eat: 'Fish, squid, prawns and crabs. Big kob hunt mullet and sardine.',
      story: 'Kob grow slowly and spawn near river mouths and the surf zone. Young fish use estuaries as nurseries, so the big ones you catch are often decades old. They drum, which is how the family gets the name drum or croaker.', rule: 'Size and bag limits apply. Release large breeders where you can.' },
    { id: 'garrick', vb: [150, 0.15, -0.4], lifespan: 'Lives to about 15 years or more.', n: 'Garrick (leervis)', sci: 'Lichia amia', a: 0.0085, shape: 'torp', col: 'silver', feat: ['spines'],
      look: 'Long, flattened sides, silver-blue back, a forked tail and a row of short, separate spines in front of the long dorsal fin. Young fish show dark blotches.',
      size: 'Common 50\u2013100 cm. Over 130 cm is a big fish.', live: 'Estuary mouths, surf, rocky points and the edges of harbours.', eat: 'Mullet, sardine, small fish, squid.',
      story: 'Garrick are fast ambush hunters that herd mullet against the shore and then hit them from below. They leap when hooked and can strip line on the first run.', rule: 'Size and bag limits apply.' },
    { id: 'grunter', vb: [75, 0.28, -0.3], lifespan: 'Lives to about 10 to 12 years.', n: 'Spotted grunter', sci: 'Pomadasys commersonnii', a: 0.0150, shape: 'oval', col: 'silver', feat: ['spots', 'sound'],
      look: 'Silvery body with rows of small dark spots above the lateral line, also on the fins. A blunt snout and a small mouth.',
      size: 'Common 35\u201365 cm.', live: 'Estuaries and sandy shallows, over sandbanks and prawn beds.', eat: 'Sand and mud prawns, crabs, worms and small molluscs.',
      story: 'A grunter makes a grunting sound by grinding its throat teeth. Adults live in estuaries and go out to sea to spawn, so a healthy mouth with plenty of prawns is its home.', rule: 'Size and bag limits apply.' },
    { id: 'steenbras', vb: [130, 0.12, -0.3], lifespan: 'Can live 30 years or more, and matures late.', n: 'White steenbras', sci: 'Lithognathus lithognathus', a: 0.0115, shape: 'torp', col: 'silver', feat: ['blunt', 'lips'],
      look: 'Heavy, rounded body, silvery-white with a slightly darker back, a blunt snout and thick lips. No spots, no chin barbels. Often with faint dark bars on young fish.',
      size: 'Common 50\u201390 cm. Can exceed 120 cm.', live: 'Surf gullies, estuary mouths and sandy bays.', eat: 'Sand prawns, mussels, crabs and worms, crushed with strong teeth.',
      story: 'White steenbras take many years to mature, and heavy fishing has cut their numbers. The nursery water in estuaries is as important as the adults at sea.', rule: 'Heavily protected. Check the current rules and release carefully.' },
    { id: 'bronze', vb: [55, 0.15, -0.4], lifespan: 'Lives to about 20 years.', n: 'Bronze bream', sci: 'Pachymetopon grande', a: 0.0190, shape: 'oval', col: 'bronze', feat: ['bronze'],
      look: 'Deep, oval body with a bronze to coppery sheen and a steep forehead. Small mouth with strong teeth.',
      size: 'Common 30\u201345 cm. Rarely over 55 cm.', live: 'Rocky reefs and kelp edges.', eat: 'Mussels, redbait, crabs, small crustaceans and urchins.',
      story: 'Bronze bream stay close to the reef they live on and defend a home patch. They crush shellfish with their teeth, so redbait and mussel are the natural bait.', rule: 'Size and bag limits apply.' },
    { id: 'hottentot', vb: [40, 0.2, -0.4], lifespan: 'Lives to about 15 years.', n: 'Hottentot', sci: 'Pachymetopon blochii', a: 0.0200, shape: 'oval', col: 'dark', feat: [],
      look: 'Deep, steel-grey to dark body, rounded head and a lighter belly.', size: 'Common 25\u201335 cm.', live: 'Rocky reefs and kelp beds.', eat: 'Seaweed, small crustaceans and redbait.',
      story: 'Hottentot graze on seaweed and tackle small shellfish along rock faces. They are a common catch on a light rock rig.', rule: 'Check size and bag limits.' },
    { id: 'blacktail', vb: [38, 0.25, -0.3], lifespan: 'Lives to about 10 years.', n: 'Blacktail (dassie)', sci: 'Diplodus capensis', a: 0.0200, shape: 'oval', col: 'silver', feat: ['blotch', 'stripes'],
      look: 'Silvery oval body with faint dark vertical bars and a distinct dark saddle at the base of the tail.', size: 'Common 20\u201335 cm.', live: 'Rocky shore, estuaries and the surf zone.', eat: 'Mussels, barnacles, crabs and worms.',
      story: 'A fish of the shallow wash that spends its life close to rock and kelp. It nibbles off barnacles and mussels with strong front teeth.', rule: 'Check size and bag limits.' },
    { id: 'galjoen', vb: [50, 0.18, -0.4], lifespan: 'Lives to 15 years or more.', n: 'Galjoen', sci: 'Dichistius capensis', a: 0.0200, shape: 'oval', col: 'dark', feat: ['bars'],
      look: 'Deep, dark body with faint vertical bars, a tall dorsal fin and white edging on the lips.', size: 'Common 30\u201345 cm.', live: 'Surf zone and rocky gullies, only along southern Africa.', eat: 'Redbait, mussels, ribbon worm and small crustaceans.',
      story: 'The national fish of South Africa. It lives only along this coast and feeds in the white water. Strict rules apply because of past overfishing.', rule: 'Strict limits and a closed season apply. Check before you keep one.' },
    { id: 'elf', vb: [105, 0.25, -0.3], lifespan: 'Lives to about 10 years.', n: 'Shad (elf)', sci: 'Pomatomus saltatrix', a: 0.0100, shape: 'torp', col: 'silver', feat: ['teeth'],
      look: 'Streamlined, blue-green back, silvery sides, forked tail and a mouth full of sharp teeth.', size: 'Common 30\u201370 cm.', live: 'Surf zone and open coast, in schools.', eat: 'Sardine, mullet and other small fish.',
      story: 'Shad hunt in packs and slash into bait schools, leaving the water full of fish scales and oil. They are strong, aggressive fighters and an excellent kob bait.', rule: 'Check size and bag limits.' },
    { id: 'strepie', vb: [38, 0.3, -0.3], lifespan: 'Lives to about 6 years.', n: 'Strepie', sci: 'Sarpa salpa', a: 0.0140, shape: 'oval', col: 'silver', feat: ['stripes'],
      look: 'Silvery body with thin golden horizontal stripes and a small dark spot at the pectoral fin base.', size: 'Common 20\u201330 cm.', live: 'Kelp beds, reefs and estuaries, in schools.', eat: 'Seaweed and algae.',
      story: 'A grazer that cuts seaweed with sharp front teeth, so it is a plant-eater among many predators.', rule: 'Check size and bag limits.' },
    { id: 'stumpnose', vb: [33, 0.3, -0.3], lifespan: 'Lives to about 6 years.', n: 'Cape stumpnose', sci: 'Rhabdosargus holubi', a: 0.0190, shape: 'oval', col: 'silver', feat: [],
      look: 'Deep silver body, faint golden stripes, a short blunt head.', size: 'Common 20\u201330 cm.', live: 'Estuaries and sandy shallows.', eat: 'Worms, small crustaceans, molluscs and algae.',
      story: 'A common estuary fish, and a main food source for bigger predators such as kob and garrick.', rule: 'Check size and bag limits.' },
    { id: 'harder', vb: [50, 0.3, -0.3], lifespan: 'Lives to about 8 years.', n: 'Harder (mullet)', sci: 'Chelon richardsonii and relatives', a: 0.0090, shape: 'torp', col: 'silver', feat: ['nobarbel', 'smallmouth'],
      look: 'Long, silver, two short separate dorsal fins and a small mouth with no teeth.', size: 'Common 20\u201340 cm.', live: 'Estuaries, harbours and the surf zone, in schools.', eat: 'Algae, plant matter and detritus.',
      story: 'Mullet filter the sand and mud for food. They are the main food of garrick and kob, which is why live mullet is the best bait for both.', rule: 'Check limits.' },
    { id: 'redroman', vb: [45, 0.2, -0.4], lifespan: 'Can live 30 years.', n: 'Red roman', sci: 'Chrysoblephus laticeps', a: 0.0230, shape: 'oval', col: 'red', feat: ['red'],
      look: 'Deep, bright red body with a blue spot near the eye and a short snout.', size: 'Common 25\u201340 cm.', live: 'Rocky reefs, to about 50 m.', eat: 'Crabs, shrimps, small fish and redbait.',
      story: 'Red roman stay on their home reef for years. They change sex, starting life as females and turning into males as they grow.', rule: 'Check size and bag limits.' },
    { id: 'geelbek', vb: [120, 0.12, -0.4], lifespan: 'Lives to about 15 years.', n: 'Geelbek (Cape salmon)', sci: 'Atractoscion aequidens', a: 0.0090, shape: 'torp', col: 'silver', feat: ['yellow'],
      look: 'Silvery-bronze body with a yellow inside to the mouth and a slightly forked tail.', size: 'Common 50\u201380 cm.', live: 'Reef edges and open water, in schools.', eat: 'Sardine, squid and small fish.',
      story: 'The yellow mouth gives it the name geelbek. Large schools follow bait along the coast in cooler months.', rule: 'Check size and bag limits.' },
    { id: 'yellowtail', vb: [130, 0.25, -0.3], lifespan: 'Lives to about 10 years.', n: 'Yellowtail', sci: 'Seriola lalandi', a: 0.0100, shape: 'torp', col: 'silver', feat: ['yellow', 'stripe'],
      look: 'Torpedo-shaped, blue-silver with a yellow stripe along the flank and a yellow tail.', size: 'Common 60\u2013100 cm.', live: 'Open water near reefs and islands.', eat: 'Sardine, squid, mackerel.',
      story: 'Fast, powerful swimmers that roam in schools, chasing bait to the surface. A prized boat fish.', rule: 'Check size and bag limits.' },
    { id: 'snoek', vb: [120, 0.3, -0.3], lifespan: 'Lives to about 8 years.', n: 'Snoek', sci: 'Thyrsites atun', a: 0.0030, shape: 'torp', col: 'dark', feat: ['teeth', 'thin'],
      look: 'Very long and slim, steel-blue, with large sharp teeth.', size: 'Common 60\u2013100 cm.', live: 'Cool open water, in winter runs.', eat: 'Sardine, anchovy and squid.',
      story: 'A cold-water predator that runs along the coast in winter. The sharp teeth cut line, so use a short wire trace.', rule: 'Check size and bag limits.' },
    { id: 'gully', n: 'Spotted gully shark', sci: 'Triakis megalopterus', a: null, shape: 'shark', col: 'spotted', feat: ['spots'],
      look: 'A slender shark with a grey-brown back covered in dark spots and a blunt snout.', size: 'Common 80\u2013150 cm.', live: 'Surf gullies, kelp and rocky shores.', eat: 'Crabs, octopus and small fish.',
      story: 'A small shark of the wash and kelp. It gives birth to live young. Handle with care and keep your hands clear of the teeth.', rule: 'Check limits. Release sharks quickly and carefully.' },
    { id: 'smoothhound', n: 'Smoothhound shark', sci: 'Mustelus mustelus', a: null, shape: 'shark', col: 'dark', feat: ['flatteeth'],
      look: 'Slim grey shark with a pointed snout and flat crushing teeth. No spots, or few.', size: 'Common 80\u2013150 cm.', live: 'Sandy and muddy bays and surf.', eat: 'Crabs, prawns, worms and small fish.',
      story: 'Smoothhounds crush crabs and prawns with flat teeth rather than slicing. They use sheltered bays as nurseries.', rule: 'Check limits and release carefully.' },
    { id: 'raggie', n: 'Ragged-tooth shark', sci: 'Carcharias taurus', a: null, shape: 'shark', col: 'spotted', feat: ['teeth', 'spots'],
      look: 'A heavy grey shark with a flat snout, small dark spots and long, sharp teeth that stick out of the mouth.', size: 'Up to 3 m.', live: 'Surf, gullies and rocky reefs.', eat: 'Fish, rays and small sharks.',
      story: 'Looks fierce, but is slow and fairly gentle to people. A protected species.', rule: 'Protected. Release it at once without lifting it out of the water.' },
    { id: 'stingray', n: 'Blue stingray', sci: 'Dasyatis chrysonota', a: null, shape: 'flat', col: 'dark', feat: ['tail'],
      look: 'A flat, rounded disc, bluish-brown on top with a long whip tail and a venomous barb.', size: 'Disc width up to about 1 m.', live: 'Sandy bays and the surf.', eat: 'Shellfish, crabs and small fish.',
      story: 'Stingrays bury themselves in sand with only their eyes showing. The barb is for defence.', rule: 'Do not touch the tail. Cut the trace and release it. If stung, seek medical help.' },
    { id: 'eagleray', n: 'Eagle ray', sci: 'Myliobatis aquila', a: null, shape: 'flat', col: 'dark', feat: ['tail', 'diamond'],
      look: 'A diamond-shaped ray with a bulging, duck-bill head and a barb at the base of the whip tail.', size: 'Disc width up to about 1 m.', live: 'Sandy bays and reef edges.', eat: 'Shellfish and crabs.',
      story: 'Eagle rays swim with wing-like strokes and crush shellfish with plate-like teeth.', rule: 'Mind the barb. Release it quickly.' }
  ];
  function ageOf(f, L) {
    if (!f.vb || !L) return null; const [Linf, k, t0] = f.vb; const r = L / Linf;
    if (r >= 0.96) return { old: true };
    const t = t0 - Math.log(1 - r) / k; return { t, lo: t * 0.75, hi: t * 1.35 };
  }
  const BYID = Object.fromEntries(FISH.map(f => [f.id, f]));

  const QS = {
    shape: [['', 'Any'], ['torp', 'Long and torpedo-like'], ['oval', 'Deep and oval (bream-like)'], ['flat', 'Flat (ray or sole)'], ['shark', 'Shark-like']],
    col: [['', 'Any'], ['silver', 'Silver'], ['dark', 'Dark grey or steel'], ['bronze', 'Bronze or copper'], ['red', 'Red or orange'], ['spotted', 'Spotted']],
    feat: [['', 'None of these'], ['spots', 'Rows of dark spots'], ['teeth', 'Big sharp teeth'], ['stripes', 'Stripes along or across the body'], ['blotch', 'Dark patch at tail base'], ['yellow', 'Yellow mouth or tail'], ['blunt', 'Blunt snout and thick lips'], ['spines', 'Separate spines in front of the dorsal fin']]
  };

  const S = { img: null, step: 'ref1', pts: [], refCm: 30, species: 'kob', ai: null, aiMsg: '', aiOk: null, q: { shape: '', col: '', feat: '' }, text: '' };
  const LOG = 'mb-catch-log';
  const readLog = () => { try { return JSON.parse(localStorage.getItem(LOG) || '[]'); } catch (e) { return []; } };
  const writeLog = a => { try { localStorage.setItem(LOG, JSON.stringify(a.slice(-100))); } catch (e) { } };

  function view() {
    const opts = FISH.map(f => `<option value="${f.id}">${esc(f.n)}</option>`).join('');
    const sel = id => `<select id="${id}">`;
    const mk = (id, arr) => `<select id="${id}">${arr.map(([k, n]) => `<option value="${k}">${esc(n)}</option>`).join('')}</select>`;
    return `<div class="stack"><h2>Fish scanner</h2>
      <div class="note small">Take a photo, measure the length, estimate the weight and find out what you caught. The weight and age are estimates from the length. The weight can be 20 to 25 percent out, and age can be out by a third or more, because fish of the same length grow at different speeds. Your photo stays on your phone unless you use the AI scan.</div>
      <div class="card"><h3>1. Photo and length</h3>
        <ol class="steps small"><li>Lay the fish flat next to a ruler, a tape, or any object of known length. Keep the camera straight above both, at the same distance.</li><li>Choose the photo.</li><li>Tap both ends of the ruler or object, and type its real length.</li><li>Tap the tip of the nose, then the tip of the tail, with the tail pinched closed. That is the total length.</li></ol>
        <div class="row"><input type="file" id="fs-photo" accept="image/*" aria-label="Choose a fish photo"><button class="btn" id="fs-reset">Start measuring again</button></div>
        <div id="fs-steptxt" class="small" style="margin:8px 0;font-weight:600" aria-live="polite"></div>
        <div class="canvaswrap"><canvas id="fs-canvas" width="800" height="560" aria-label="Fish photo for measuring"></canvas><div id="fs-empty" class="small muted">No photo yet. Choose a photo above.</div></div>
        <div class="row" style="margin-top:8px"><label class="small">Length of ruler or reference (cm)<br><input type="number" id="fs-ref" value="30" min="1" max="300" step="0.5" style="width:140px"></label></div></div>
      <div class="card"><h3>2. What did you catch?</h3>
        <div class="row"><label class="small">Body shape<br>${mk('fs-shape', QS.shape)}</label><label class="small">Main colour<br>${mk('fs-col', QS.col)}</label><label class="small">Standout feature<br>${mk('fs-feat', QS.feat)}</label></div>
        <div id="fs-cands" style="margin-top:10px"></div>
        <div id="fs-ai" style="margin-top:10px"></div></div>
      <div class="card"><h3>3. Length, weight and the story</h3>
        <label class="small">Species<br><select id="fs-species">${opts}</select></label>
        <div id="fs-result" style="margin-top:10px"></div></div>
      <div class="card"><h3>My catch log</h3><div id="fs-log"></div><p class="small muted" style="margin:8px 0 0">Saved on this phone only.</p></div>
      <div class="card"><h3>Fish guide</h3><div class="row"><input type="search" id="fs-text" placeholder="Search by name" aria-label="Search fish" style="min-width:200px;padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:var(--surface)"></div><div id="fs-guide" style="margin-top:10px"></div></div></div>`;
  }

  /* ---------- canvas measuring ---------- */
  function draw() {
    const c = $('#fs-canvas'); if (!c) return; const g = c.getContext('2d');
    g.clearRect(0, 0, c.width, c.height);
    $('#fs-empty').style.display = S.img ? 'none' : 'block';
    if (S.img) {
      const r = Math.min(c.width / S.img.width, c.height / S.img.height); const w = S.img.width * r, h = S.img.height * r;
      S.box = { x: (c.width - w) / 2, y: (c.height - h) / 2, w, h };
      g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height); g.drawImage(S.img, S.box.x, S.box.y, w, h);
    }
    const col = ['#ffd23f', '#ffd23f', '#00e0a0', '#00e0a0'];
    S.pts.forEach((p, i) => { g.beginPath(); g.arc(p[0], p[1], 8, 0, 7); g.fillStyle = col[i]; g.fill(); g.lineWidth = 2; g.strokeStyle = '#000'; g.stroke(); });
    const line = (a, b, col2) => { if (a && b) { g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.lineWidth = 3; g.strokeStyle = col2; g.stroke(); } };
    line(S.pts[0], S.pts[1], '#ffd23f'); line(S.pts[2], S.pts[3], '#00e0a0');
    const t = { ref1: 'Tap one end of your ruler or reference.', ref2: 'Tap the other end of the ruler or reference.', fish1: 'Tap the tip of the fish\u2019s nose.', fish2: 'Tap the tip of the tail, with the tail closed.', done: 'Measured. See the result below. Tap Start measuring again to redo it.' }[S.step];
    $('#fs-steptxt').textContent = S.img ? t : 'Choose a photo to start.';
  }
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  function lengthCm() {
    if (S.pts.length < 4) return null; const ref = +S.refCm; if (!(ref > 0)) return null;
    return dist(S.pts[2], S.pts[3]) / dist(S.pts[0], S.pts[1]) * ref;
  }
  function tap(e) {
    if (!S.img || S.step === 'done') return; const c = $('#fs-canvas'), r = c.getBoundingClientRect();
    S.pts.push([(e.clientX - r.left) * c.width / r.width, (e.clientY - r.top) * c.height / r.height]);
    S.step = ['ref1', 'ref2', 'fish1', 'fish2', 'done'][S.pts.length]; draw(); result();
  }
  function reset() { S.pts = []; S.step = S.img ? 'ref1' : 'ref1'; draw(); result(); }

  /* ---------- panels ---------- */
  function card(f, extra) {
    return `<div class="card" style="margin:8px 0"><div class="row between"><b>${esc(f.n)}</b>${extra || ''}</div><div class="small muted">${esc(f.sci)}</div>
      <p class="small" style="margin:6px 0"><b>Look:</b> ${esc(f.look)}</p><p class="small" style="margin:6px 0"><b>Size:</b> ${esc(f.size)}</p>
      <p class="small" style="margin:6px 0"><b>Lives:</b> ${esc(f.live)}</p><p class="small" style="margin:6px 0"><b>Eats:</b> ${esc(f.eat)}</p>${f.lifespan ? `<p class="small" style="margin:6px 0"><b>Lifespan:</b> ${esc(f.lifespan)}</p>` : ''}
      <p style="margin:6px 0">${esc(f.story)}</p><p class="small" style="margin:6px 0"><b>Rules:</b> ${esc(f.rule)}</p></div>`;
  }
  function cands() {
    const q = S.q; let list = FISH.map(f => {
      let s = 0; if (q.shape) s += f.shape === q.shape ? 3 : -2; if (q.col) s += f.col === q.col ? 2 : 0;
      if (q.feat) s += f.feat.includes(q.feat) ? 3 : 0; return [f, s];
    });
    const any = q.shape || q.col || q.feat;
    list = any ? list.filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 4) : [];
    const el = $('#fs-cands');
    el.innerHTML = !any ? '<p class="small muted" style="margin:0">Pick what you can see. The matches show up here.</p>' : list.length ? list.map(([f]) => `<div class="row between" style="margin:4px 0"><div><b>${esc(f.n)}</b><div class="small muted">${esc(f.look)}</div></div><button class="btn" data-use="${f.id}">Use this</button></div>`).join('') : '<p class="small muted" style="margin:0">No match. Try fewer filters or search the fish guide below.</p>';
    el.querySelectorAll('[data-use]').forEach(b => b.addEventListener('click', () => { S.species = b.dataset.use; $('#fs-species').value = S.species; result(); $('#fs-result').scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
  }
  function result() {
    const f = BYID[S.species]; const L = lengthCm(); const el = $('#fs-result');
    let html = '';
    if (L) {
      const kg = f.a ? f.a * Math.pow(L, 3) / 1000 : null;
      html += `<div class="facts"><div class="fact"><div class="k">Length</div><div class="v num">${L.toFixed(0)} cm</div><div class="small muted">${(L / 2.54).toFixed(1)} in</div></div>` +
        (kg ? `<div class="fact"><div class="k">Estimated weight</div><div class="v num">${kg.toFixed(1)} kg</div><div class="small muted">${(kg * 2.2046).toFixed(1)} lb, roughly ${(kg * 0.78).toFixed(1)}\u2013${(kg * 1.25).toFixed(1)} kg</div></div>` : `<div class="fact"><div class="k">Estimated weight</div><div class="v">Not estimated</div><div class="small muted">Sharks and rays vary too much</div></div>`) + `</div>`;
      const ag = ageOf(f, L);
      html = html.replace(/<\/div>$/, '') + (ag ? `<div class="fact"><div class="k">Estimated age</div><div class="v num">${ag.old ? 'Very old' : 'about ' + (ag.t < 1.5 ? '1' : Math.round(ag.t)) + ' years'}</div><div class="small muted">${ag.old ? 'At this size the length no longer pins down the age.' : 'likely ' + Math.max(1, Math.round(ag.lo)) + '\u2013' + Math.round(ag.hi) + ' years'}</div></div>` : (f.vb ? '' : '<div class="fact"><div class="k">Estimated age</div><div class="v">Not estimated</div></div>')) + '</div>';
      html += `<div class="row" style="margin:10px 0"><button class="btn primary" id="fs-save">Save to my catch log</button></div>`;
    } else html += '<p class="small muted">Measure the fish in step 1 to get its length and weight.</p>';
    html += card(f);
    el.innerHTML = html;
    const sv = $('#fs-save'); if (sv) sv.addEventListener('click', () => { const l = readLog(); l.push({ t: new Date().toISOString().slice(0, 10), id: f.id, cm: Math.round(L), kg: f.a ? +(f.a * Math.pow(L, 3) / 1000).toFixed(1) : null }); writeLog(l); logv(); sv.textContent = 'Saved'; });
  }
  function logv() {
    const l = readLog().slice().reverse(); const el = $('#fs-log');
    el.innerHTML = l.length ? `<table class="t"><thead><tr><th>Date</th><th>Fish</th><th>Length</th><th>Weight est.</th><th></th></tr></thead><tbody>${l.map((r, i) => `<tr><td>${esc(r.t)}</td><td>${esc((BYID[r.id] || { n: r.id }).n)}</td><td class="num">${r.cm} cm</td><td class="num">${r.kg ? r.kg + ' kg' : '-'}</td><td><button class="btn" data-del="${readLog().length - 1 - i}" style="min-height:32px;padding:2px 10px">Delete</button></td></tr>`).join('')}</tbody></table>` : '<p class="small muted" style="margin:0">No catches saved yet.</p>';
    el.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', () => { const a = readLog(); a.splice(+b.dataset.del, 1); writeLog(a); logv(); }));
  }
  function guide() {
    const t = S.text.toLowerCase(); const list = FISH.filter(f => !t || (f.n + ' ' + f.sci).toLowerCase().includes(t));
    $('#fs-guide').innerHTML = list.map(f => `<details class="card knot" style="margin:6px 0"><summary><div class="row between"><b>${esc(f.n)}</b><span class="small muted">${esc(f.size)}</span></div></summary><div style="margin-top:6px">${card(f).replace('class="card"', '')}</div></details>`).join('') || '<p class="small muted">No fish found.</p>';
  }

  /* ---------- optional AI scan (hosted version only) ---------- */
  async function aiCheck() {
    if (!window.LIVE) { S.aiOk = false; aiPanel(); return; }
    try { const r = await fetch('api/capabilities', { cache: 'no-store' }); const j = await r.json(); S.aiOk = !!j.identify; } catch (e) { S.aiOk = false; }
    aiPanel();
  }
  function aiPanel() {
    const el = $('#fs-ai'); if (!el) return;
    if (S.aiOk === null) { el.innerHTML = ''; return; }
    if (!S.aiOk) { el.innerHTML = '<p class="small muted" style="margin:0">AI photo scan is available on the hosted version of the app. Use the questions above in the meantime.</p>'; return; }
    el.innerHTML = `<div class="row"><button class="btn primary" id="fs-scan" ${S.img ? '' : 'disabled'}>Scan this photo with AI</button><span class="small muted">The photo is sent to an AI service to suggest a species.</span></div><div id="fs-aires" class="small" style="margin-top:8px" aria-live="polite">${S.aiMsg}</div>`;
    const b = $('#fs-scan'); if (b) b.addEventListener('click', scan);
  }
  async function scan() {
    const b = $('#fs-scan'); b.disabled = true; $('#fs-aires').textContent = 'Looking at the photo...';
    try {
      const c = document.createElement('canvas'); const r = Math.min(1, 1024 / Math.max(S.img.width, S.img.height)); c.width = S.img.width * r; c.height = S.img.height * r;
      c.getContext('2d').drawImage(S.img, 0, 0, c.width, c.height);
      const data = c.toDataURL('image/jpeg', 0.82).split(',')[1];
      const res = await fetch('api/identify', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ image: data }) });
      const j = await res.json(); if (!res.ok) throw new Error(j.error || 'The scan failed.');
      S.aiMsg = (j.candidates || []).map(x => { const f = BYID[x.id]; return `<div style="margin:6px 0"><b>${esc(f ? f.n : x.name || x.id)}</b> <span class="muted">(${esc(x.confidence)})</span><div>${esc(x.why || '')}</div>${f ? `<button class="btn" data-use="${f.id}" style="min-height:32px;margin-top:4px">Use this</button>` : ''}</div>`; }).join('') + (j.note ? `<p class="muted">${esc(j.note)}</p>` : '') + '<p class="muted">An AI guess from one photo can be wrong. Check it against the description.</p>';
    } catch (e) { S.aiMsg = esc(e.message || 'The scan failed. Try again.'); }
    aiPanel(); document.querySelectorAll('#fs-aires [data-use]').forEach(x => x.addEventListener('click', () => { S.species = x.dataset.use; $('#fs-species').value = S.species; result(); }));
  }

  function mount() {
    $('#fs-species').value = S.species; $('#fs-ref').value = S.refCm; $('#fs-shape').value = S.q.shape; $('#fs-col').value = S.q.col; $('#fs-feat').value = S.q.feat; $('#fs-text').value = S.text;
    $('#fs-canvas').addEventListener('pointerdown', tap);
    $('#fs-photo').addEventListener('change', e => {
      const f = e.target.files && e.target.files[0]; if (!f) return; const url = URL.createObjectURL(f); const im = new Image();
      im.onload = () => { S.img = im; S.pts = []; S.step = 'ref1'; draw(); result(); aiPanel(); };
      im.onerror = () => { $('#fs-steptxt').textContent = 'That file could not be read as a photo.'; }; im.src = url;
    });
    $('#fs-reset').addEventListener('click', reset);
    $('#fs-ref').addEventListener('input', e => { S.refCm = e.target.value; result(); });
    $('#fs-species').addEventListener('change', e => { S.species = e.target.value; result(); });
    ['shape', 'col', 'feat'].forEach(k => $('#fs-' + k).addEventListener('change', e => { S.q[k] = e.target.value; cands(); }));
    $('#fs-text').addEventListener('input', e => { S.text = e.target.value; guide(); });
    draw(); cands(); result(); logv(); guide(); aiPanel(); if (S.aiOk === null) aiCheck();
  }
  window.FISHSCAN = { view, mount };
})();
