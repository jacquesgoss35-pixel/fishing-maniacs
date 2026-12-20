/* Skills library: knots, leaders and rigs, bait presentation, live bait, reading the water, casting plans, catching bait.
   Rules of thumb from common South African shore-angling practice. Adjust for your tackle and conditions. */
(function () {
  'use strict';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
  const clip = (q, t) => `<a class="btn clip" href="${yt(q)}" target="_blank" rel="noopener">\u25B6 ${esc(t || 'Watch a clip')}</a>`;
  const steps = a => `<ol class="steps">${a.map(s => `<li>${esc(s)}</li>`).join('')}</ol>`;
  const bar = (n, label) => `<span class="meter" title="${esc(label)}"><i style="width:${n}%"></i></span>`;

  /* ======================= KNOTS ======================= */
  const KNOTS = [
    { n: 'Improved clinch', use: 'Hook, swivel or lure to line up to about 30 lb mono', str: 90, lvl: 1, fish: 'Bronze bream, grunter, small baits',
      steps: ['Pass the line through the hook eye and pull about 15 cm through.', 'Twist the tag end around the standing line 5 to 7 times. Use fewer turns on heavy line.', 'Pass the tag end through the small gap next to the eye.', 'Pass the tag end back through the big loop you just made.', 'Wet the knot with spit, pull the standing line slowly until the coils snug down, then trim the tag.'],
      tip: 'Not for braid. Braid slips on a clinch. Use a Palomar instead.', q: 'how to tie improved clinch knot' },
    { n: 'Palomar', use: 'Hook, swivel or snap on braid or mono', str: 97, lvl: 1, fish: 'Garrick, kob, anything on braid',
      steps: ['Double about 15 cm of line to make a loop and pass the loop through the hook eye.', 'Tie a loose overhand knot with the doubled line. Do not twist the two strands.', 'Pull the loop open and slide it right over the whole hook.', 'Wet the line. Pull the standing line and the tag end together to tighten the loop up against the eye.', 'Trim the tag end to 3 mm.'],
      tip: 'One of the strongest hook knots. It is awkward on a big baited hook, so tie it before you bait up.', q: 'how to tie palomar knot' },
    { n: 'Uni knot', use: 'All-round: hooks, swivels, and the base for the double uni join', str: 92, lvl: 1, fish: 'Everything',
      steps: ['Pass the line through the eye and lay the tag end back alongside the standing line for 15 cm.', 'Make a loop with the tag end, lying over the two lines.', 'Wrap the tag end around both lines and through the loop 5 or 6 times.', 'Wet it, pull the tag end to tighten the turns.', 'Slide the knot down to the eye by pulling the standing line. Trim the tag.'],
      tip: 'Works on mono and braid (use 8 turns on braid). Easy to learn, so learn this first.', q: 'how to tie uni knot' },
    { n: 'Snell knot', use: 'Eyed hooks for straight-pull strength, especially live bait and baitholder hooks', str: 98, lvl: 2, fish: 'Kob, garrick, steenbras',
      steps: ['Thread about 15 cm of line through the eye, going in from the front, and pull it through.', 'Pass the line through the eye a second time, in the same direction, leaving a loop hanging below the hook.', 'Hold the loop flat against the hook shank with your thumb.', 'Wrap the tag end around the shank and both line strands 7 or 8 times, working down toward the hook bend.', 'Pass the tag end through the loop, pull the standing line to close the loop onto the wraps, then pull the tag end to snug the knot against the eye.', 'Pull steadily on the standing line so the line leaves the eye straight along the shank.'],
      tip: 'This one is easier to learn from a clip. Watch it once, then practise on a bare hook.', q: 'how to tie snell knot on hook' },
    { n: 'Double uni (line to line)', use: 'Join two lines of different diameters: main line to trace or shock leader', str: 85, lvl: 2, fish: 'Surf leaders',
      steps: ['Overlap the two line ends by about 20 cm.', 'With one tag end, tie a uni knot around the other line with 5 to 6 turns, and tighten it.', 'Do the same with the other tag end around the first line.', 'Wet both knots, pull the two standing lines apart so the knots slide together and lock.', 'Trim both tag ends close.'],
      tip: 'Smooth enough to pass through rod guides when you use short tags.', q: 'how to tie double uni knot' },
    { n: 'Blood knot', use: 'Join two mono lines of similar diameter', str: 88, lvl: 2, fish: 'Making a long trace from two pieces',
      steps: ['Overlap the line ends by 15 cm.', 'Wrap one tag end around the other line 5 times, then bring it back between the two lines at the centre.', 'Wrap the other tag end around the first line 5 times in the opposite direction.', 'Bring it back through the centre gap from the opposite side, so the two tags poke out in opposite directions.', 'Wet and pull both standing lines slowly. The coils close into a neat barrel.'],
      tip: 'Only join lines within about 0.1 mm of each other. Bigger gaps slip.', q: 'how to tie blood knot' },
    { n: 'Albright', use: 'Join braid to a heavier mono or fluoro leader', str: 90, lvl: 3, fish: 'Braid on a spinning or overhead outfit',
      steps: ['Form a loop in the end of the heavy leader and pinch it shut.', 'Pass 30 cm of braid through the loop and hold it against the leader.', 'Wrap the braid back over itself and over both leader strands, working toward the closed end of the loop, for 10 or more turns.', 'Pass the braid tag back through the loop, on the same side that it first entered.', 'Wet it. Pull the braid and the leader gently so the wraps snug up. Then pull hard on each side to set it. Trim the tags.'],
      tip: 'Finish with a half hitch around the leader if you fish heavy kob and use braid.', q: 'how to tie albright special knot' },
    { n: 'Dropper loop', use: 'Make a loop in the middle of the trace to hang a hook on: paternoster rigs', str: 80, lvl: 2, fish: 'Bronze bream, grunter, steenbras on bottom rigs',
      steps: ['Make a loop in the line where you want the dropper, about 15 cm across.', 'Hold the crossing point and twist the loop around it, 6 to 8 turns.', 'Pull the middle of the twisted section open and push one side of the loop through it.', 'Hold the loop with your teeth or a spike. Pull both ends of the line slowly in opposite directions.', 'The twists roll into a knot and the loop stands out at right angles to the line.'],
      tip: 'Wet it before tightening. Leave the loop 10 to 15 cm long and tie the hook trace on with a Uni or loop-to-loop.', q: 'how to tie dropper loop' },
    { n: 'Rapala (non-slip) loop', use: 'Lures that need free movement: garrick plugs and spoons', str: 85, lvl: 2, fish: 'Garrick and other lure fish',
      steps: ['Tie a loose overhand knot about 15 cm from the line end.', 'Pass the tag end through the lure eye, then back through the overhand knot, following the same path.', 'Wrap the tag end around the standing line 3 times.', 'Pass the tag end back through the overhand knot, from the same direction.', 'Wet and tighten, leaving a small loop at the lure.'],
      tip: 'The open loop lets a plug or spoon swim and wobble properly.', q: 'how to tie rapala loop knot' },
    { n: 'FG knot (braid to leader)', use: 'The slimmest, strongest braid-to-leader join. Passes through guides easily.', str: 98, lvl: 3, fish: 'Braid on a surf or spinning outfit',
      steps: ['Tie a loop in the end of the leader, or fix the leader end to something solid. Hold the braid in front of you.', 'Lay the braid across the leader. Weave the braid over and under the leader, wrapping around it, for 20 to 25 crossings. Keep tension all the time.', 'The braid wraps should look like a tight braided rope around the leader.', 'Finish with 2 half hitches of braid around the leader on one side and then the other, then 3 or 4 more half hitches around the braid itself.', 'Wet it, pull it tight, and trim the tag. Check it with a firm pull.'], tip: 'Practise this at home on a pole or a chair leg first. Hard to learn, but worth it for surf fishing with braid.', q: 'how to tie fg knot braid to leader' },
    { n: 'Double uni for braid (braid to mono)', use: 'Easy braid to mono leader join if you cannot tie the FG or Albright', str: 85, lvl: 2, fish: 'Braid main line with a mono leader',
      steps: ['Overlap the braid and the mono leader by 25 cm.', 'Tie a uni knot with the braid around the mono. Use 8 to 10 turns of braid.', 'Tie a uni knot with the mono around the braid. Use 5 to 6 turns of mono.', 'Wet both knots, and pull each one down to a firm snug position.', 'Pull the two standing lines apart so the knots slide together and lock. Trim the tags.'], tip: 'Use more turns in braid, because braid is slippery. Check with a firm pull.', q: 'how to tie double uni knot braid to mono' },
    { n: 'Double uni for braid (braid to braid)', use: 'Join two braided lines, or add braid when your spool runs low', str: 90, lvl: 2, fish: 'Splice backing or repair braid',
      steps: ['Overlap the two braids by 25 cm.', 'Tie a uni knot with one braid around the other, using 8 to 10 turns.', 'Tie another uni knot with the other braid around the first, using 8 to 10 turns.', 'Wet, snug each knot, and slide them together by pulling the standing lines.', 'Trim the tags to 3 mm.'], tip: 'Use at least 8 turns. Braid slips with fewer.', q: 'how to tie braid to braid knot double uni' },
    { n: 'Bimini twist', use: 'A double line to give a braid or mono shock a strong, 100% loop', str: 100, lvl: 3, fish: 'Heavy braid and shock leader',
      steps: ['Make a loop about 60 cm long, and twist it about 20 times.', 'Hold the twists tight with your foot or a hook, and spread the loop wide.', 'Wrap the tag end around the twisted section, down to the loop, in turns that lie neatly side by side.', 'Finish with a half hitch around one leg of the loop, and then 2 more half hitches over both legs.', 'Pull steadily, and trim the tag.'], tip: 'A difficult knot. Watch the clip a few times.', q: 'how to tie bimini twist' }
  ];

  function hookGuide() {
    const rows = [
      ['Kob', '5/0 to 8/0', 'Strong circle or live-bait hook for big baits', 'Match hook size to the bait'],
      ['Spotted grunter', '1/0 to 3/0', 'Baitholder or Aberdeen, long shank', 'Fine wire hides better'],
      ['White steenbras', '2/0 to 4/0', 'Long-shank baitholder or small circle', 'Strong enough for a strong fish, thin enough for a soft bite'],
      ['Garrick', '5/0 to 7/0', 'Circle or live-bait hook', 'Sharp and strong. Use a wire trace in toothy water'],
      ['Bronze bream', '1/0 to 3/0', 'Baitholder, small and strong', 'Rocky ground eats hooks, so tie spares']
    ];
    return `<div class="card scroll"><h3>Hook match</h3><table class="t" style="margin-top:6px"><thead><tr><th>Fish</th><th>Hook size</th><th>Style</th><th>Note</th></tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>
    <p class="small muted" style="margin:8px 0 0">Hook sizes are a starting point. Size them to the bait and the fish you expect.</p></div>`;
  }

  function vKnots() {
    return `<div class="stack"><div class="row between"><h2>Knots for hooks and joins</h2><span class="small muted">Tap a knot to open the steps</span></div>
      <div class="note small"><b>Always:</b> wet the knot before you tighten it, pull it down slowly, and test it with a firm tug before you cast. Friction heat weakens a dry knot.</div>
      <div class="stack">${KNOTS.map(k => `<details class="card knot"><summary><div class="row between"><b>${esc(k.n)}</b><span class="small muted">Strength ${bar(k.str, k.str + '%')} ${k.str}% \u00B7 ${['', 'Easy', 'Medium', 'Harder'][k.lvl]}</span></div><div class="small muted">${esc(k.use)}</div></summary>
        <div style="margin-top:8px">${steps(k.steps)}<p class="small"><b>Tip:</b> ${esc(k.tip)}</p><p class="small muted">Good for: ${esc(k.fish)}</p>${clip(k.q, 'Watch this knot')}</div></details>`).join('')}</div>
      ${hookGuide()}
      <div class="note small">Strength figures are typical values for well-tied knots in fresh mono. They vary with line, how you tie and how wet you keep the knot. Clip buttons open a video search in a new tab. Videos cannot play inside this app.</div></div>`;
  }

  /* ======================= LEADERS & RIGS ======================= */
  const LEADERS = [
    { hookT: 'Circle hook (live bait) or a strong baitholder/Kahle-style hook for dead bait. Mustad-type forged hooks are fine; keep them sharp.', sinkT: 'Grapnel (spiked) or plain bomb in the surf, 4–7 oz (115–200 g). Sand/flat sinker only in a gentle estuary, 1–3 oz.', swiv: 'Ball-bearing swivel, size 1–4/0 (about 90–150 lb). Use a snap-free tie for big fish.', sp: 'Kob', main: '20\u201330 lb mono, or 40\u201360 lb braid', shock: '60\u201380 lb mono, 5 turns on the reel plus the length of the rod', trace: '50\u201380 lb mono or fluoro, 60\u2013120 cm', hook: '5/0\u20138/0', rig: 'Running sinker rig (slider) for big baits, or a pulley rig for distance', sinker: 'Grapnel or plain, 100\u2013200 g in the surf; lighter in the estuary', note: 'Use a long trace so a big bait swims. Keep the drag light enough that a run does not pull the bait out.' },
    { hookT: 'Long-shank baitholder or a light Aberdeen. A small circle hook also works and hooks in the lip.', sinkT: 'Flat or pyramid sand sinker, 1–2 oz (30–60 g). Use a sliding sinker to a bead and swivel.', swiv: 'Small barrel swivel, size 8–4 (about 30–50 lb).', sp: 'Spotted grunter', main: '12\u201320 lb mono', shock: 'Not needed in the estuary. 40 lb if you cast hard.', trace: '15\u201325 lb mono, 60\u201390 cm', hook: '1/0\u20133/0', rig: 'Running ledger (sliding sinker to a bead and swivel)', sinker: 'Light: 20\u201360 g, just enough to hold in the current', note: 'Fish light. A heavy sinker feels wrong to a grunter and you see no bites.' },
    { hookT: 'Long-shank baitholder, or a small circle hook (size 2/0–4/0). Thin wire, very sharp.', sinkT: 'Plain bomb or grapnel in the surf, 3–5 oz (85–140 g). Flat or pyramid sinker, 1–3 oz, in the estuary.', swiv: 'Barrel or ball-bearing swivel, size 4–1 (about 50–70 lb).', sp: 'White steenbras', main: '15\u201325 lb mono', shock: '40\u201350 lb if surf casting', trace: '25\u201340 lb mono, 60\u2013100 cm', hook: '2/0\u20134/0', rig: 'Running ledger or a short paternoster with one hook', sinker: '60\u2013120 g in the surf; light in estuaries', note: 'Finer trace and a small hook get more bites. Use a strong enough hook for a strong fish.' },
    { hookT: 'Circle hook or a live-bait hook, strong forged. Do not strike with a circle hook.', sinkT: 'Free-line: none. Float rig: a small swivel sinker, 0.5–1 oz. Slider rig: bomb or sand sinker, 2–4 oz.', swiv: 'Ball-bearing swivel, size 1–4/0 (about 90–150 lb) if you use a heavy trace.', sp: 'Garrick', main: '20\u201330 lb mono, or 40\u201350 lb braid', shock: '40\u201360 lb leader', trace: '40\u201360 lb mono or fluoro, 1\u20131.5 m (wire if bluefish or sharks are about)', hook: '5/0\u20137/0 circle or live-bait hook', rig: 'Free-line, float rig, or slider rig with a live bait', sinker: 'None for free-line, a small swivel sinker to hold depth', note: 'Use a strong hook and a firm drag. Garrick run for structure.' },
    { hookT: 'Short-shank or standard baitholder hook, strong, 1/0–3/0. Not a circle hook.', sinkT: 'Plain bomb or sand sinker, 1–2.5 oz (30–70 g). Grapnel only if the wash is strong.', swiv: 'Small barrel swivel, size 6–2 (about 40–60 lb).', sp: 'Bronze bream', main: '15\u201320 lb mono', shock: 'Not needed', trace: '20\u201330 lb mono or fluoro, 40\u201360 cm', hook: '1/0\u20133/0', rig: 'Short paternoster or a rock rig (running sinker, short trace)', sinker: '30\u201380 g depending on the wash', note: 'Keep rigs short and tidy. A long trace tangles in the kelp.' }
  ];

  function rigSVG(type) {
    const W = 220, H = 200;
    const line = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--ink)" stroke-width="1.6"/>`;
    const txt = (x, y, t, a) => `<text x="${x}" y="${y}" text-anchor="${a || 'start'}" font-size="11" style="fill:var(--ink)">${esc(t)}</text>`;
    const hook = (x, y) => `<path d="M${x},${y} v10 a6,6 0 0,1 -12,0" fill="none" stroke="var(--accent)" stroke-width="2.4"/>`;
    const sinker = (x, y) => `<path d="M${x},${y - 7} l8,14 h-16 z" fill="var(--ink)"/>`;
    let g = '';
    if (type === 'ledger') {
      g = line(20, 20, 20, 150) + txt(26, 30, 'main line / shock leader') + line(20, 150, 20, 168) + sinker(20, 176) + txt(32, 180, 'sinker slides') + `<circle cx="20" cy="150" r="4" fill="none" stroke="var(--ink)"/>` + txt(28, 148, 'bead + swivel') + line(24, 150, 120, 150) + txt(60, 142, 'trace 60\u201390 cm') + hook(120, 150) + txt(128, 166, 'hook + bait');
    } else if (type === 'dropper') {
      g = line(20, 20, 20, 160) + txt(26, 30, 'main line') + line(20, 80, 70, 80) + txt(30, 72, 'dropper loop') + hook(70, 80) + line(20, 120, 70, 120) + hook(70, 120) + sinker(20, 170) + txt(32, 178, 'sinker at the end') + txt(80, 104, 'two hooks on short droppers');
    } else {
      g = `<circle cx="20" cy="40" r="9" fill="var(--s-p)"/>` + txt(36, 44, 'float (optional)') + line(20, 20, 20, 31) + line(20, 49, 20, 130) + txt(30, 100, 'free line or under float') + `<circle cx="20" cy="130" r="4" fill="none" stroke="var(--ink)"/>` + txt(28, 128, 'swivel') + line(20, 134, 60, 168) + txt(66, 166, 'trace 1\u20131.5 m') + hook(60, 168) + txt(78, 188, 'live bait hooked here');
    }
    return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:260px" role="img" aria-label="${esc(type)} rig sketch">${g}</svg>`;
  }


  function gearGuide() {
    const sinkers = [
      ['Grapnel (spiked) sinker', 'Surf with a current or heavy swell. The spikes hold the bottom.', '4\u20137 oz (115\u2013200 g)', 'Kob, steenbras in the surf'],
      ['Plain bomb or round sinker', 'Rocks, mixed ground and general surf. Rolls and holds less.', '2\u20135 oz (60\u2013140 g)', 'Bronze bream, garrick slider'],
      ['Flat or pyramid sand sinker', 'Estuaries, sandy bottoms and light current. It holds the sand without digging in.', '1\u20133 oz (30\u201385 g)', 'Grunter, steenbras in estuaries'],
      ['Running (slider) sinker', 'Any bait where you want the fish to run without feeling weight.', 'Match the current', 'All species'],
      ['Split shot or small swivel sinker', 'Free-line and float rigs where only a little depth is needed.', '0.25\u20131 oz (7\u201330 g)', 'Garrick, live bait']
    ];
    const sw = [
      ['Barrel swivel', 'Cheap and fine for light estuary rigs.', 'Size 8\u20134'],
      ['Ball-bearing swivel', 'Spins smoothly under load. Use it with live bait and big fish.', 'Size 1\u20134/0'],
      ['Three-way swivel', 'Paternoster and dropper rigs with a single sinker.', 'Size 2\u20134/0'],
      ['Snap swivel', 'Quick changes of trace. A weak point for big fish, so use it sparingly.', 'Match your breaking strain']
    ];
    return `<div class="card scroll"><h3>Sinkers</h3><table class="t" style="margin-top:6px"><thead><tr><th>Type</th><th>When to use it</th><th>Weight</th><th>Best for</th></tr></thead><tbody>${sinkers.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>
      <p class="small muted" style="margin:8px 0 0">Choose the lightest sinker that holds the bottom. Add weight in rough conditions and go lighter on calm days. 1 oz is about 28 g.</p></div>
      <div class="card scroll"><h3>Swivels</h3><table class="t" style="margin-top:6px"><thead><tr><th>Type</th><th>Use</th><th>Size</th></tr></thead><tbody>${sw.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>
      <p class="small muted" style="margin:8px 0 0">Make sure the swivel is rated at least as strong as your trace. Drop it for a clean rig when the water is clear.</p></div>
      <div class="card"><h3>Hook types</h3><ul class="baitlist"><li><b>Circle hook:</b> for live bait and for fish that swallow the bait. Let the fish load the rod. Do not strike.</li><li><b>Baitholder (barbed shank):</b> for prawn, worm, mussel, redbait. The barbs on the shank keep soft bait on.</li><li><b>Kahle or wide-gape forged hook:</b> for chokka and fish fillets and for big kob. Strong and sharp.</li><li><b>Mustad-type forged hook:</b> a strong hook that suits big fish and hard fighters. Sharpen it before you fish.</li><li><b>Aberdeen:</b> a light, fine-wire hook for delicate baits and for grunter.</li></ul></div>
      <div class="card"><h3>Using braid</h3><ul class="baitlist"><li>Use 30 to 50 lb braid for general work, and 50 to 65 lb for heavy kob and garrick.</li><li>Always add a leader of 40 to 80 lb mono or fluoro to absorb shock and avoid abrasion.</li><li>Tie braid knots wet and with more turns than mono. Braid is slippery.</li><li>Do not use a clinch knot on braid. Use a Palomar, FG or double uni.</li><li>Fill the spool fully and use a rod with good guides. Cheap guides cut braid.</li></ul></div>`;
  }

  function vLeaders() {
    return `<div class="stack"><h2>Leaders and rigs by fish</h2>
      <div class="note small"><b>Shock leader rule of thumb:</b> about 10 lb of leader strength for every ounce (28 g) of sinker you cast, plus a few extra turns for safety. The leader is the length of the rod plus 5 turns on the reel.</div>
      <div class="grid2">${LEADERS.map(l => `<div class="card"><h3>${esc(l.sp)}</h3><table class="t" style="margin-top:6px"><tbody>
        <tr><th>Main line</th><td>${esc(l.main)}</td></tr><tr><th>Shock leader</th><td>${esc(l.shock)}</td></tr><tr><th>Trace</th><td>${esc(l.trace)}</td></tr>
        <tr><th>Hook size</th><td>${esc(l.hook)}</td></tr><tr><th>Hook type</th><td>${esc(l.hookT)}</td></tr><tr><th>Rig</th><td>${esc(l.rig)}</td></tr><tr><th>Sinker (weight)</th><td>${esc(l.sinker)}</td></tr><tr><th>Sinker (type)</th><td>${esc(l.sinkT)}</td></tr><tr><th>Swivel</th><td>${esc(l.swiv)}</td></tr></tbody></table>
        <p class="small" style="margin:8px 0 0">${esc(l.note)}</p></div>`).join('')}</div>
      <h3>Sinkers, swivels, hooks and braid</h3><div class="stack">${gearGuide()}</div>
      <h3>Rig sketches</h3>
      <div class="grid2"><div class="card"><b>Running ledger</b><div class="small muted">Surf and estuary: kob, grunter, steenbras</div>${rigSVG('ledger')}${steps(['Slide the sinker on the main line.', 'Add a bead, then tie a swivel on.', 'Tie your trace to the swivel and your hook to the trace.', 'The fish runs with the bait and feels no weight.'])}</div>
      <div class="card"><b>Paternoster (dropper)</b><div class="small muted">Rocks and gullies: bronze bream</div>${rigSVG('dropper')}${steps(['Tie a dropper loop 40 cm above the sinker.', 'Add a second one 40 cm above the first.', 'Hang a short trace and a hook on each loop.', 'Keep the droppers 10\u201315 cm so they do not tangle.'])}</div>
      <div class="card"><b>Float or free-line live bait</b><div class="small muted">Garrick and kob: see Live bait</div>${rigSVG('float')}${steps(['Tie a swivel to the main line.', 'Add 1 to 1.5 m of strong trace and a circle or live-bait hook.', 'Hook the live bait gently, so it swims strongly.', 'Fish under a float or on a free line.'])}</div></div>
      <div class="note small warn">These are standard starting points from general shore-angling practice. Local rules or the water you fish can change them. Shorten a trace when the weed is bad, thicken it around rocks and kelp, and thin it when the water is clear.</div></div>`;
  }

  /* ======================= BAIT PRESENTATION ======================= */
  const PRESENT = [
    { n: 'Pink (sand) prawn', fish: 'White steenbras, grunter, kob (smaller)', how: ['Pin the prawn through the tail first, and thread the hook up along the body.', 'Push the point out near the head, so the tail end hangs free.', 'Bind the head and tail with bait elastic so it stays on in the cast.', 'Use a fresh prawn for every cast in the first hour. They lose scent fast.'], tip: 'Live is best. Keep them in damp sand or an aerated bucket.', q: 'how to rig a sand prawn on a hook steenbras' },
    { n: 'Mud prawn', fish: 'Grunter, steenbras, bronze bream', how: ['Hook through the tail section, once, and leave the head free to wriggle.', 'Or use the whole prawn. Push the hook up through the body and out the back.', 'Use two small prawns on a size 2/0 hook for a bigger display.'], tip: 'Keep them alive in a wet sack with mud, in shade.', q: 'how to bait mud prawn on hook for grunter' },
    { n: 'White mussel', fish: 'White steenbras, bronze bream, grunter', how: ['Open the shell with a knife and cut out the foot.', 'Thread the soft foot onto the hook, and then the body.', 'Bind with bait elastic, because mussel falls apart in a cast.', 'Use 2 or 3 mussels on one hook for steenbras.'], tip: 'Fresh from the sand is best. Salt them overnight if you must keep them.', q: 'how to bait white mussel on hook' },
    { n: 'Redbait', fish: 'Bronze bream, steenbras', how: ['Cut the tough orange flesh into strips the size of your thumb.', 'Hook through the toughest part, then wrap with bait elastic.', 'Leave a small flap loose so it flutters in the wash.', 'Use a few pieces to chum while you fish.'], tip: 'Keep it cool and out of the sun. It goes soft quickly.', q: 'how to rig redbait on a hook bronze bream' },
    { n: 'Chokka (squid)', fish: 'Kob', how: ['For big kob: thread the head and tentacles over the hook with the tentacles trailing.', 'For a strip: cut a 2 x 10 cm strip from the tube and hook it through one end.', 'For a whole bait: thread a small squid on a long-shank hook, tube first.', 'Peel the skin off the strip. It looks and smells fresher.'], tip: 'Fresh chokka beats frozen. If frozen, thaw it slowly, never in water.', q: 'how to bait squid on a hook for kob' },
    { n: 'Shad (elf) or mackerel fillet', fish: 'Kob', how: ['Cut a thick fillet or cutlet, with the skin on.', 'Hook it through the skin at the thick end, twice, with the point exposed.', 'Wrap the fillet with bait elastic so the cast does not tear it off.', 'Leave a tail flap to flutter and give scent in the current.'], tip: 'A fresh oily fillet leaves a scent trail kob follow. Your best kob bait is fresh.', q: 'how to rig fillet bait on a hook kob surf fishing' },
    { n: 'Whole sardine', fish: 'Kob, garrick', how: ['Hook once through the eye socket, or through the head and out the gill.', 'Add a second hook along the body for a long bait, bound with elastic thread.', 'Use frozen sardines straight from the freezer for a firmer cast.'], tip: 'Add a pinch of salt on a warm day to firm the flesh.', q: 'how to rig whole sardine for surf fishing' },
    { n: 'Crab (rock or soft)', fish: 'Bronze bream, grunter', how: ['Remove the top shell and legs.', 'Cut a rock crab into halves or quarters, one piece per hook.', 'Hook through the leg joint, and bind it.', 'Use soft (newly moulted) crabs whole. Grunter love them.'], tip: 'Pick small crabs. Anything bigger than your palm only suits a big fish.', q: 'how to bait crab on hook bronze bream' },
    { n: 'Cracker shrimp', fish: 'Bronze bream, steenbras', how: ['Hook through the tail section.', 'Put 3 or 4 on one hook, in a bunch, with the tails facing the same way.', 'Cast gently so they stay on the hook.'], tip: 'Catch them in rock pools and use them live.', q: 'how to bait cracker shrimp on hook' },
    { n: 'Bloodworm (where available)', fish: 'White steenbras, grunter', how: ['Thread the worm up the shank of a long-shank hook, like pulling a sock on.', 'Leave about 3 cm of tail free to wriggle.', 'Use a snell knot so the hook sits in line with the trace.'], tip: 'Worms are rarely found in Mossel Bay bait shops. Ask locally before you plan a trip around them.', q: 'how to bait bloodworm on a hook' }
  ];
  function vPresent() {
    return `<div class="stack"><h2>Bait presentation</h2>
      <div class="note small">A bait that looks natural, stays on the hook and leaves scent in the water wins. Tap a bait for the steps. Each has a clip button that opens a video search in a new tab.</div>
      <div class="stack">${PRESENT.map(b => `<details class="card knot"><summary><div class="row between"><b>${esc(b.n)}</b><span class="small muted">${esc(b.fish)}</span></div></summary>
        <div style="margin-top:8px">${steps(b.how)}<p class="small"><b>Tip:</b> ${esc(b.tip)}</p>${clip(b.q, 'Watch a clip')}</div></details>`).join('')}</div>
      <div class="card"><h3>The five rules</h3><ol class="steps"><li>Keep the point exposed.</li><li>Use bait elastic on anything soft.</li><li>Use the freshest bait for the best bite window.</li><li>Match bait size to the hook and the fish.</li><li>Re-bait often. Bait that has been in the water for 15 minutes is spent.</li></ol></div></div>`;
  }

  /* ======================= LIVE BAIT ======================= */
  function vLive() {
    const hook = [
      ['Back, just under the dorsal fin', 'Best all-round. Bait swims naturally and stays lively.', 'Free-line from rocks, float rig'],
      ['Upper lip or nose', 'Bait swims forward into the current and can be pulled along.', 'Estuary mouth, trolling the edge'],
      ['Near the tail', 'Bait swims down and away. Gets down to the bottom.', 'Deep gully, kob on slider rig'],
      ['Bridle (through the eye sockets, lightly)', 'Secure on a long cast. Does not damage the bait much.', 'Casting from the surf']
    ];
    return `<div class="stack"><h2>How to rig and cast live bait</h2>
      <div class="grid2">
        <div class="card"><h3>Best live baits here</h3><ul class="baitlist"><li><b>Harder (mullet)</b> in the Klein Brak and Hartenbos: the main live bait for kob and garrick.</li><li><b>Slimy mackerel</b> from the rocks or from a boat: strong swimmer, good for big garrick and kob.</li><li><b>Sardine</b> when they are in the bay: good but weak, so use them quickly.</li><li><b>Small elf (shad)</b> where you catch them: a hard-working live bait for kob.</li></ul></div>
        <div class="card"><h3>Keep them alive</h3><ul class="baitlist"><li>Use a big bucket with a battery aerator. Change a third of the water every 30 minutes.</li><li>Keep the bucket in the shade and the water cool.</li><li>Handle with wet hands. Never touch the gills.</li><li>Use circle hooks. They hook in the corner of the mouth and do less damage.</li></ul></div></div>
      <div class="card scroll"><h3>Where to hook the bait</h3><table class="t" style="margin-top:6px"><thead><tr><th>Position</th><th>What it does</th><th>Use it for</th></tr></thead><tbody>${hook.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      <div class="grid2">
        <div class="card"><h3>Three live bait rigs</h3><ol class="steps"><li><b>Free-line:</b> hook, trace, swivel, main line. No sinker. Garrick along rocks and in mouths.</li><li><b>Float:</b> same rig with a float 1 to 2 m up the line. Keeps the bait near the surface and shows you the take.</li><li><b>Slider:</b> a sinker slides on the main line to a swivel. Takes the bait to the bottom for kob in gullies.</li></ol></div>
        <div class="card"><h3>How to cast it</h3><ol class="steps"><li>Open the bail, hold the line, and swing the rod gently. Do not whip.</li><li>Lob the bait underarm, or with a slow pendulum. A hard cast kills it and tears it off the hook.</li><li>Cast up-current of the spot, and let the bait drift across it.</li><li>After the cast, keep the line fairly tight and watch the rod tip. You can feel the bait swim.</li></ol></div></div>
      <div class="card"><h3>Where to put it</h3><ul class="baitlist"><li><b>Kob:</b> the edge of a gully, a river mouth channel or the drop-off behind the sandbar. Hold the bait near the bottom, on a slider. Fish it last 2 hours of the flood and the first hour after high water, after dark.</li><li><b>Garrick:</b> along the edge of white water, beside rocks, in the mouth of an estuary, and where bait is skipping. Free-line or float. Dawn and dusk.</li><li><b>Where the bait panics:</b> if your live bait is jumping or hiding near your rod tip, a predator is close. Be ready.</li></ul></div>
      <div class="card"><h3>The take and the hook-up</h3><ul class="baitlist"><li>With a circle hook, do not strike. Let the fish load the rod and begin to turn, then lift smoothly.</li><li>With garrick, a first run is often a tap. Free-spool for 10 seconds, then close the bail and lift.</li><li>With kob, let the fish take line with the drag loose, then tighten and set the drag.</li></ul>
      <div style="margin-top:8px">${clip('how to rig live mullet harder for kob surf fishing', 'Live harder rigging clip')} ${clip('how to fish live bait for garrick leervis', 'Garrick live bait clip')}</div></div></div>`;
  }

  /* ======================= READ THE WATER ======================= */
  const MOON = {
    'New moon': { tip: 'Dark nights and big springs. Best for kob, steenbras and garrick after dark. Fish the edges of the flood.', k: 5 },
    'Waxing crescent': { tip: 'Tides build toward springs. Fishing improves each day. Evening bites on the flood.', k: 3 },
    'First quarter': { tip: 'Neap tides. Gentle current. Good for bronze bream on the rocks and for estuary grunter in daylight.', k: 2 },
    'Waxing gibbous': { tip: 'Tides growing again. Bright evenings. Dawn and dusk are your best windows.', k: 3 },
    'Full moon': { tip: 'Big springs and a bright night. Strong tides move bait. Fish dawn, dusk and the dark hours before moonrise.', k: 5 },
    'Waning gibbous': { tip: 'Springs fading. Bright late nights. The first light bite after full moon is often strong.', k: 3 },
    'Last quarter': { tip: 'Neap tides, a half moon in the morning sky. Quiet, easier water. Good for daytime rock fishing.', k: 2 },
    'Waning crescent': { tip: 'Tides build toward the new moon. Dark nights return. Good kob nights are coming.', k: 4 }
  };

  function surfSVG() {
    return `<svg viewBox="0 0 640 250" width="100%" role="img" aria-label="Cross-section of a surf beach with sandbar, gully and cast zones">
      <rect x="0" y="0" width="640" height="250" fill="var(--bg)"/>
      <path d="M0,70 L640,70" stroke="var(--tide)" stroke-width="2"/>
      <path d="M0,70 L640,70 L640,250 L0,250Z" fill="var(--tide)" opacity=".12"/>
      <path d="M0,170 C80,175 140,185 200,175 C240,150 280,120 310,118 C350,118 380,150 420,170 C470,185 520,175 560,140 C590,110 620,90 640,80 L640,250 L0,250Z" fill="#c9a96a" opacity=".85"/>
      <path d="M270,70 q15,-24 30,0 q15,-24 30,0" fill="none" stroke="var(--ink)" stroke-width="1.5"/>
      <text x="300" y="38" text-anchor="middle" font-size="12" style="fill:var(--ink)">waves break on the sandbar</text>
      <text x="320" y="108" text-anchor="middle" font-size="12" style="fill:var(--ink)">sandbar (white water)</text>
      <text x="130" y="160" text-anchor="middle" font-size="12" style="fill:var(--ink)">deep outer trough</text>
      <text x="480" y="160" text-anchor="middle" font-size="12" style="fill:var(--ink)">gully (inner trough)</text>
      <text x="600" y="62" text-anchor="middle" font-size="12" style="fill:var(--ink)">beach</text>
      <g font-size="12" font-weight="700"><circle cx="420" cy="92" r="10" fill="var(--s-e)"/><text x="420" y="96" text-anchor="middle" style="fill:#fff">1</text>
      <circle cx="205" cy="100" r="10" fill="var(--s-f)"/><text x="205" y="104" text-anchor="middle" style="fill:#000">2</text>
      <circle cx="540" cy="96" r="10" fill="var(--s-p)"/><text x="540" y="100" text-anchor="middle" style="fill:#000">3</text></g>
      <text x="320" y="238" text-anchor="middle" font-size="12" style="fill:var(--ink)">sea \u2190 \u2192 shore</text></svg>
      <ol class="steps small"><li><b>1. Gully edge, behind the bar:</b> the main kob and steenbras zone. Cast just past the white water so the bait settles in the trough.</li><li><b>2. Outer trough:</b> a long cast for big kob in calm conditions, or when the inner gully is quiet.</li><li><b>3. Close in, in the wash:</b> bronze bream, grunter and steenbras feed in the first 20 m at dusk and night.</li></ol>`;
  }
  function mouthSVG() {
    return `<svg viewBox="0 0 640 260" width="100%" role="img" aria-label="Plan view of an estuary mouth with channel, banks and cast targets">
      <rect width="640" height="260" fill="var(--bg)"/>
      <rect x="0" y="0" width="200" height="260" fill="var(--tide)" opacity=".18"/>
      <text x="100" y="30" text-anchor="middle" font-size="13" style="fill:var(--ink)">sea</text>
      <path d="M200,60 L640,60 L640,260 L560,260 C500,200 420,190 340,190 C280,190 230,200 200,230Z" fill="#c9a96a" opacity=".85"/>
      <path d="M200,95 C260,100 320,130 380,140 C440,150 500,130 640,125 L640,185 C500,185 440,195 380,190 C320,185 260,170 200,160Z" fill="var(--tide)" opacity=".4"/>
      <text x="420" y="168" text-anchor="middle" font-size="12" style="fill:var(--ink)">main channel</text>
      <text x="350" y="100" text-anchor="middle" font-size="12" style="fill:var(--ink)">sandbank (prawn bed)</text>
      <text x="350" y="228" text-anchor="middle" font-size="12" style="fill:var(--ink)">far bank and deep bend</text>
      <path d="M200,60 L200,95 M200,160 L200,230" stroke="var(--ink)" stroke-width="2"/>
      <text x="205" y="52" font-size="12" style="fill:var(--ink)">mouth bar</text>
      <g font-size="12" font-weight="700"><circle cx="230" cy="128" r="10" fill="var(--s-e)"/><text x="230" y="132" text-anchor="middle" style="fill:#fff">A</text>
      <circle cx="380" cy="116" r="10" fill="var(--s-f)"/><text x="380" y="120" text-anchor="middle" style="fill:#000">B</text>
      <circle cx="320" cy="198" r="10" fill="var(--s-p)"/><text x="320" y="202" text-anchor="middle" style="fill:#000">C</text></g></svg>
      <ol class="steps small"><li><b>A. The mouth channel:</b> kob and garrick pass through here on the tide. Fish the edges at dusk and after dark.</li><li><b>B. Sandbank edge:</b> where the bank drops into the channel. The prawn bed and the main grunter zone on the flooding tide.</li><li><b>C. The deep bend:</b> holds fish at low tide and at slack. Kob and steenbras wait here and the flood brings them up.</li></ol>`;
  }

  function vWater() {
    return `<div class="stack"><h2>How to read the water</h2>
      <div class="note small">Look for three things: where the bait is, where the water is moving, and where the fish can hide. A cast of 30 m to the right place beats 100 m to the wrong one.</div>
      <div class="grid2"><div class="card"><h3>Surf beach</h3><ul class="baitlist"><li><b>Gully:</b> darker, calmer green water between the bar and the beach. Cast into it.</li><li><b>Sandbar:</b> where waves break first in a line. Fish the back of it, not the top.</li><li><b>Rip:</b> a calm strip that cuts out through the breakers, often brown with foam going out. Bait gets pulled through it, so fish the edges of it.</li><li><b>Backwash:</b> the foam line near shore holds crabs and worms stirred up by the waves.</li><li><b>Scout at low tide.</b> Walk the beach and photograph the gullies, then fish them on the flood.</li></ul></div>
      <div class="card"><h3>Estuary and river mouth</h3><ul class="baitlist"><li><b>Channel edge:</b> the line where the shallow bank drops into deeper water.</li><li><b>Outside of a bend:</b> deeper water, deeper holes. Fish hold there at low tide.</li><li><b>The mouth bar:</b> a shallow sandbar across the mouth. Fish stack up at the break in it.</li><li><b>Current seams:</b> where fast and slow water meet. Bait gathers there.</li><li><b>Check the mouth state:</b> open means a real tidal flow. Closed means a still lagoon, and the fishing changes.</li></ul></div>
      <div class="card"><h3>Rocks</h3><ul class="baitlist"><li><b>The wash:</b> the white water at the base of the rocks. Bronze bream feed in it.</li><li><b>Kelp edges and gullies:</b> cast along them, not over them.</li><li><b>Points:</b> where current bends around a rock. Garrick and kob wait there for bait.</li><li><b>Never turn your back on the sea.</b> Watch for the set waves.</li></ul></div>
      <div class="card"><h3>Signs of life</h3><ul class="baitlist"><li><b>Birds diving:</b> bait fish are being pushed up. Predators are below.</li><li><b>Bait jumping or skipping:</b> garrick or kob are hunting them.</li><li><b>Dirty strip along the shore:</b> bait and worms are stirred up.</li><li><b>Slick on the surface:</b> oil from feeding fish or a crushed bait ball.</li></ul></div></div>
      <div class="grid2"><div class="card"><h3>Surf cross-section: where to cast</h3>${surfSVG()}</div><div class="card"><h3>Estuary mouth plan: where to cast</h3>${mouthSVG()}</div></div>
      <div class="card"><h3>Wind, swell and colour</h3><ul class="baitlist"><li><b>Offshore wind (light):</b> flat water and clear conditions. Good for estuaries and rocks.</li><li><b>South-easterly:</b> cold upwelling water at Mossel Bay. Fish slow down. Wait for the temperature to climb.</li><li><b>South-westerly swell:</b> stirs the beach and lights up the surf for kob and steenbras.</li><li><b>Slightly stained water:</b> best for kob and steenbras. Clear water suits bream and daytime grunter.</li><li><b>Brown river water:</b> grunter and garrick shut down. Move to the beach.</li></ul></div>
      <div class="card scroll"><h3>Moon phases and the fish</h3><table class="t" style="margin-top:6px"><thead><tr><th>Phase</th><th>What it does to the fishing</th></tr></thead><tbody>${Object.keys(MOON).map(k => `<tr><td><b>${esc(k)}</b></td><td>${esc(MOON[k].tip)}</td></tr>`).join('')}</tbody></table>
      <p class="small muted" style="margin:8px 0 0">The strongest tidal movement is on and just after new and full moon. Lunar phase is a guide, and the tide and the light still decide the exact bite time.</p></div></div>`;
  }

  /* ======================= WHERE TO CAST PLANNER ======================= */
  const WHERE = {
    kob: {
      surf: { stand: 'On a high spot over a gully. Stand where you can reach the drop-off behind the sandbar.', cast: 'Just past the white water of the bar, into the trough. Medium cast, 60\u2013100 m.', bait: 'Fresh chokka, harder fillet, shad fillet or live harder', rig: 'Slider or running ledger, 5/0\u20138/0 hook' },
      estuary: { stand: 'On the channel side of the mouth, on the outside of a bend.', cast: 'Across the channel to the far edge, and let the bait drift down along the drop.', bait: 'Live harder, whole sardine or prawn for small kob', rig: 'Running ledger or free-line' },
      rocks: { stand: 'On a ledge above a deep gully, in a small swell.', cast: 'Along the edge of the white water and into the gully mouth.', bait: 'Live harder or fresh chokka', rig: 'Slider or float rig' }
    },
    grunter: {
      surf: { stand: 'Not a typical grunter beach. Try the beach near a river mouth at dusk.', cast: 'Close in, into the first gully in the wash.', bait: 'Pink prawn, soft crab', rig: 'Running ledger, light sinker' },
      estuary: { stand: 'On the bank beside the sandbank edge, on the flooding tide.', cast: 'Across to the drop-off between the sandbank and the channel. Cast short and let the bait lie.', bait: 'Live pink prawn or mud prawn, soft crab', rig: 'Running ledger, 1/0\u20133/0 hook, light sinker' },
      rocks: { stand: 'Not a grunter spot.', cast: '', bait: '', rig: '' }
    },
    steenbras: {
      surf: { stand: 'Near a gully with a clear sand bottom and deep water close in.', cast: 'Into the gully, 40\u201380 m out, at dusk, dawn or after dark.', bait: 'Pink prawn, white mussel, redbait', rig: 'Running ledger, fine trace, 2/0\u20134/0 hook' },
      estuary: { stand: 'On the first channel inside the mouth.', cast: 'Along the edge of the channel, where the water is moving.', bait: 'Live pink prawn, white mussel', rig: 'Running ledger' },
      rocks: { stand: 'On a low ledge above a sandy gully, in a small swell.', cast: 'Into the sand patch between reefs.', bait: 'Redbait, prawn, white mussel', rig: 'Short paternoster' }
    },
    garrick: {
      surf: { stand: 'On a high point near a bait school.', cast: 'Along the edge of the white water and past the bait.', bait: 'Live harder, live mackerel', rig: 'Free-line or float' },
      estuary: { stand: 'At the mouth, on the side the current runs along.', cast: 'Up-current of the mouth channel, and let the bait drift out of the mouth.', bait: 'Live harder', rig: 'Free-line or float, circle hook' },
      rocks: { stand: 'On a ledge over a deep gully, with a clear escape route.', cast: 'Along the rock face and across the current seam.', bait: 'Live harder, mackerel, lures at first light', rig: 'Float rig, strong trace' }
    },
    bronze: {
      surf: { stand: 'On the rocky ends of a beach.', cast: 'Short, along the rocks.', bait: 'Redbait, crab, mussel', rig: 'Short paternoster' },
      estuary: { stand: 'Not a typical bronze bream spot.', cast: '', bait: '', rig: '' },
      rocks: { stand: 'On a ledge close to the wash, with a safe step back.', cast: 'Short, 10\u201330 m, into the wash and along the kelp edge.', bait: 'Redbait, crab, brown mussel, cracker shrimp', rig: 'Short paternoster, 1/0\u20133/0 hook' }
    }
  };
  const STAGE = {
    low: 'Low tide: scout. Walk and photograph the gullies, banks and holes. Fish the deep holes and the bend if you must fish.',
    flood: 'Flooding tide: the best stage. Fish move up onto the banks and into the gullies with the water. Start at mid-flood and stay for the last two hours.',
    high: 'High water: the slack. Fish the first hour after the top as well. Move to the deepest water as the ebb starts.',
    ebb: 'Ebbing tide: fish pull back to the channels and holes. Cast to the edge of the channel and the mouth. Garrick and kob feed the first hour of the ebb.'
  };
  const cp = { sp: 'kob', water: 'surf', stage: 'flood' };

  function vWhere() {
    const w = WHERE[cp.sp][cp.water];
    const na = !w.cast;
    const sel = (id, opts, v) => `<select id="${id}">${opts.map(([k, n]) => `<option value="${k}" ${k === v ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>`;
    return `<div class="stack"><h2>Where to stand and where to cast</h2>
      <div class="card"><div class="row">
        <label class="small">Fish<br>${sel('cp-sp', [['kob', 'Kob'], ['grunter', 'Spotted grunter'], ['steenbras', 'White steenbras'], ['garrick', 'Garrick'], ['bronze', 'Bronze bream']], cp.sp)}</label>
        <label class="small">Water<br>${sel('cp-water', [['surf', 'Surf beach'], ['estuary', 'Estuary or river mouth'], ['rocks', 'Rocks']], cp.water)}</label>
        <label class="small">Tide<br>${sel('cp-stage', [['low', 'Low'], ['flood', 'Flooding'], ['high', 'High'], ['ebb', 'Ebbing']], cp.stage)}</label></div>
        <div style="margin-top:12px">${na ? '<div class="note warn">This is not a normal way to catch this fish. Pick a different water type.</div>' : `<table class="t"><tbody>
          <tr><th>Stand</th><td>${esc(w.stand)}</td></tr><tr><th>Cast</th><td>${esc(w.cast)}</td></tr><tr><th>Bait</th><td>${esc(w.bait)}</td></tr><tr><th>Rig</th><td>${esc(w.rig)}</td></tr><tr><th>This tide stage</th><td>${esc(STAGE[cp.stage])}</td></tr></tbody></table>`}</div></div>
      <div class="grid2"><div class="card"><h3>Surf cross-section</h3>${surfSVG()}</div><div class="card"><h3>Estuary mouth plan</h3>${mouthSVG()}</div></div>
      <div class="card"><h3>Mossel Bay and Kleinbrak positions in one line each</h3><ul class="baitlist">
        <li><b>Klein Brak estuary:</b> grunter on the sandbank edges on the flood, kob and garrick in the mouth at dusk.</li>
        <li><b>Groot Brak mouth:</b> kob in the mouth channel and steenbras in the surf gullies on either side.</li>
        <li><b>Tergniet and Dana Bay beaches:</b> kob and steenbras in the gullies behind the bar at night. Bronze bream on the rocky ends.</li>
        <li><b>Hartenbos:</b> grunter in the estuary, garrick at the mouth when mullet are in.</li>
        <li><b>Cape St Blaize and Pinnacle Point:</b> bronze bream in the wash, garrick off the points at dawn.</li>
        <li><b>Gouritz mouth:</b> big kob and grunter on the flood. Check access and conditions first.</li></ul></div></div>`;
  }

  /* ======================= CATCH YOUR OWN BAIT ======================= */
  const CATCH = [
    { n: 'Harder (mullet)', for: 'Kob and garrick (live or fillet)', how: 'Bread or dough on a size 10\u201312 hook under a small float, or a cast net. Chum with bread and fish still, in the estuary channels.', where: 'Klein Brak and Hartenbos estuaries, tidal pools', when: 'Flooding tide and calm mornings', keep: 'Live in an aerated bucket. Freeze whole or in fillets for later.' },
    { n: 'Pink (sand) prawn', for: 'White steenbras, grunter, kob', how: 'Pump them from sandbanks with a prawn pump. Pump on a sandy spot with a little water over it, at low tide.', where: 'Sandbanks in the Klein Brak estuary', when: 'Low tide and spring tide lows', keep: 'Damp sand in a cooler, or a bucket with a little sea water.' },
    { n: 'Mud prawn', for: 'Grunter, steenbras, bronze bream', how: 'Use a mud prawn pump in the soft mud of the estuary. Pump slowly and pick them off the mud.', where: 'Muddy estuary banks', when: 'Low tide', keep: 'Wet mud or sacking, cool and shaded.' },
    { n: 'White mussel', for: 'Steenbras, bronze bream, grunter', how: 'Dig with your hands or toes in the wash zone at low tide. Look for small holes in wet sand.', where: 'Sandy beaches near the wash line', when: 'Low spring tide', keep: 'Fresh, in the shell, in a cool bucket.' },
    { n: 'Redbait', for: 'Bronze bream and steenbras', how: 'Cut off the lumpy orange pods from the rocks with a knife, at low tide, from safe ledges only.', where: 'Rocky shore at low tide', when: 'Low spring tide on a calm day', keep: 'Cool, in a bag, and freeze in strips.' },
    { n: 'Rock crab and soft crab', for: 'Bronze bream, grunter', how: 'Turn stones in rock pools and in the estuary edge, or use a drop net.', where: 'Rock pools and estuary edges', when: 'Low tide', keep: 'Live in a damp bucket, or freeze halves.' },
    { n: 'Cracker shrimp', for: 'Bronze bream, steenbras', how: 'Net them in rock pools, or scoop in weed with a small net.', where: 'Rock pools', when: 'Low tide', keep: 'Live in a bucket of sea water.' },
    { n: 'Chokka (squid)', for: 'Kob', how: 'Jig them at night with squid jigs under a light, from a jetty or from rocks where legal.', where: 'Near lights, where squid are known to run', when: 'Night, calm sea', keep: 'Freeze flat, in zip bags, in portions.' },
    { n: 'Sardine and slimy mackerel', for: 'Kob, garrick (live or cut)', how: 'Use sabiki rigs (a string of small hooks) from a jetty, a rock or a boat. Chum lightly with crushed sardine.', where: 'Rocky points and jetties where bait runs', when: 'Dawn and dusk', keep: 'Live in an aerated bucket or freeze quickly.' },
    { n: 'Shad (elf)', for: 'Kob (fillets, cutlets, live small ones)', how: 'Spin with a small silver spoon or fish with a cut bait on a wire trace.', where: 'Rocky points and the surf when bait is in', when: 'Dawn and dusk', keep: 'Fillet at once, freeze in portions. Check size limits.' },
    { n: 'Worms (bloodworm, wolf worm)', for: 'Steenbras, grunter', how: 'Dig at low tide in muddy or sandy estuary banks with a fork.', where: 'Muddy estuary banks, where they occur', when: 'Low tide', keep: 'Cool and damp, in a little of the same sand.' }
  ];
  const MATCH = [
    ['Kob', 'Live harder; shad (elf) fillet; fresh chokka; whole sardine', 'Harders caught in the estuary the same day are the best of all.'],
    ['Spotted grunter', 'Pink prawn; mud prawn; soft crab', 'Pump the prawn at low tide, then fish it on the flood. Fresh and live.'],
    ['White steenbras', 'Pink prawn; white mussel; redbait; worms', 'Prawn first, mussel second. Small portions.'],
    ['Garrick', 'Live harder; live slimy mackerel; live sardine', 'Keep the bait alive. Sabiki the mackerel at dawn.'],
    ['Bronze bream', 'Redbait; rock crab; brown mussel; cracker shrimp', 'Collect on the same rocks you fish.']
  ];
  function vCatch() {
    return `<div class="stack"><h2>Catching your own bait</h2>
      <div class="note small">Fresh local bait beats shop bait. It is also cheaper. Lindworm, bloodworm, crab, mussel and prawn all grow here, and each has its place. Match the bait to the fish first, and then work out where and when to collect it.</div>
      <div class="card scroll"><h3>The right bait for the right fish</h3><table class="t" style="margin-top:6px"><thead><tr><th>Fish</th><th>Best baits</th><th>Tip</th></tr></thead><tbody>${MATCH.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? '<b>' + esc(c) + '</b>' : esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      <div class="grid2">${CATCH.map(b => `<div class="card"><h3>${esc(b.n)}</h3><div class="small muted">For: ${esc(b.for)}</div>
        <table class="t" style="margin-top:6px"><tbody><tr><th>How</th><td>${esc(b.how)}</td></tr><tr><th>Where</th><td>${esc(b.where)}</td></tr><tr><th>When</th><td>${esc(b.when)}</td></tr><tr><th>Keep</th><td>${esc(b.keep)}</td></tr></tbody></table></div>`).join('')}</div>
      <div class="note small warn"><b>Check the rules before you collect.</b> Prawns, mussels, redbait, crabs and squid each have recreational bag limits, and the pump or net you use may need a permit or be restricted in some estuaries and reserves. Collect only what you need and fill in the holes you dig.</div></div>`;
  }

  window.GUIDE = {
    leaders: LEADERS,
    views: { knots: vKnots, leaders: vLeaders, present: vPresent, live: vLive, water: vWater, where: vWhere, catchb: vCatch },
    moonTip: name => (MOON[name] && MOON[name].tip) || '',
    cp
  };
})();
