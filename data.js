/* Static fishing knowledge for Mossel Bay / Kleinbrak. Plain data, edit freely. */
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const MONTHS_LONG = ['January','February','March','April','May','June','July','August','September','October','November','December'];

const SP_ORDER = ['kob','grunter','steenbras','garrick','bronze'];

const SP = {
  kob: {
    name: 'Kob (cob)', short: 'Kob', abbr: 'K',
    latin: 'Dusky kob and silver kob',
    blurb: 'The big one. Dusky kob push into the Klein Brak, Groot Brak and Gouritz mouths and cruise the surf gullies. Most big fish come after dark on the flooding tide, up to about an hour after high water.',
    season: [0.80,0.78,0.72,0.62,0.55,0.50,0.50,0.58,0.72,0.88,0.95,0.92],
    temp: [16, 24],
    tide: 'Last 2 hours of the flood and the first hour of the ebb. Springs beat neaps.',
    light: 'Dusk, night and first light. Daytime only in stained water or under heavy cloud.',
    tips: [
      'Size the bait to the fish you want. A whole chokka or a thick harder (mullet) fillet filters out the small stuff.',
      'Slightly stained water after a swell or a river flush is when the biggest fish come on.',
      'The bite window is short. Be set up an hour before it and stay put through it.',
      'Fresh bait matters more than any other single thing. Freeze chokka flat, thaw slowly, never refreeze.'
    ],
    baits: [
      { months: [10,11,12,1,2,3], list: ['Live harder (mullet)','Whole fresh chokka or head and tentacles','Fresh slimy mackerel fillet','Pink or mud prawn (estuary, small to medium kob)','Whole sardine'], note: 'Spring and summer: warm water, baitfish in the mouths. Live and whole baits for the biggest fish.' },
      { months: [4,5,6,7,8,9], list: ['Fresh chokka','Fresh bonito or mackerel strip','Cut sardine','Live harder','Pink prawn (surf and estuary)'], note: 'Winter: slower, deeper gullies. Silver kob in the surf. Stay with the tide and fish fewer, fresher baits.' }
    ]
  },
  grunter: {
    name: 'Spotted grunter', short: 'Grunter', abbr: 'G',
    latin: 'Pomadasys commersonnii',
    blurb: 'An estuary fish. Grunter move up onto the sandbanks and prawn beds of the Klein Brak and Hartenbos on the flooding tide, and drop back down the channels on the ebb. Warm water is the trigger.',
    season: [0.90,0.88,0.82,0.65,0.40,0.20,0.12,0.15,0.35,0.65,0.85,0.92],
    temp: [18, 28],
    tide: 'Mid flood to just after high water. Springs push more water over the prawn banks.',
    light: 'Dawn and dusk are best. Daytime still works in an estuary.',
    tips: [
      'Estuary tides run later and weaker than the sea. Plan on the sea high water plus about 1 to 1.5 hours inside the Klein Brak, and check the mouth state first.',
      'Fish the edges of sandbanks and the drop into the channel, not the middle of the deep hole.',
      'Use a light running sinker and a short trace so the fish feels little resistance.',
      'Brown flood water shuts grunter down. Wait for it to clear.'
    ],
    baits: [
      { months: [10,11,12,1,2,3,4], list: ['Pink (sand) prawn','Mud prawn','Peeled prawn','Small soft crab or fiddler crab','White mussel'], note: 'Prawn is the bait. Fresh, live where you can. Crab as a second choice on the low light bites.' },
      { months: [5,6,7,8,9], list: ['Pink prawn','White mussel','Mud prawn'], note: 'Cold water and few fish. Not the time to target grunter. Fish the deeper holes, slowly, in the warmest part of the afternoon.' }
    ]
  },
  steenbras: {
    name: 'White steenbras', short: 'W. steenbras', abbr: 'S',
    latin: 'Lithognathus lithognathus',
    blurb: 'A cool-water surf and estuary fish that runs from autumn to spring. White steenbras feed in sandy gullies and river mouths, often at first light or after dark. Tightly protected, so check the current limits and release carefully.',
    season: [0.12,0.15,0.30,0.60,0.80,0.92,0.95,0.90,0.70,0.45,0.25,0.15],
    temp: [13, 19],
    tide: 'Last of the flood into high water. Springs and a clean, cool sea.',
    light: 'Dawn, dusk and night.',
    tips: [
      'Look for deep sandy gullies close in and the first channel inside a river mouth.',
      'Small, fresh prawn on a fine hook beats big baits. The bite is a soft tap.',
      'A clean, cool sea (14 to 18 degrees) is better than a warm, green one.',
      'This is a protected species. Know the bag and size limits and handle any release fish wet and quickly.'
    ],
    baits: [
      { months: [4,5,6,7,8,9], list: ['Pink (sand) prawn','White mussel','Cracker shrimp','Redbait (gullies)','Fresh sardine (small, cut)'], note: 'Prime time. Prawn first, mussel as the backup. Fish dawn, dusk and night.' },
      { months: [10,11,12,1,2,3], list: ['Pink prawn','White mussel'], note: 'Few fish in warm water. Fish early morning in the coolest water and expect small numbers.' }
    ]
  },
  garrick: {
    name: 'Garrick (leervis)', short: 'Garrick', abbr: 'Ga',
    latin: 'Lichia amia',
    blurb: 'A hard-fighting predator around the river mouths, rocky points and the harbour edges of Mossel Bay. Garrick follow mullet and sardine and are strongest in spring and early summer.',
    season: [0.75,0.65,0.55,0.50,0.45,0.40,0.42,0.55,0.80,0.95,0.95,0.85],
    temp: [16, 25],
    tide: 'Moving water either side of high water. Dawn and dusk springs are the best.',
    light: 'First and last light, then night. Dead midday is poor.',
    tips: [
      'Live bait is the standard. A live harder or small slimy mackerel under a float or on a free line.',
      'Watch for bait showering on the surface. Garrick hunt the same water.',
      'Lures work from the rocks at first light: a spoon or a surface plug cast across the current.',
      'Use a strong trace and a firm drag. They run hard for structure.'
    ],
    baits: [
      { months: [9,10,11,12,1,2], list: ['Live harder (mullet)','Live slimy mackerel','Live sardine','Fresh chokka strip','Spoon or plug (lure)'], note: 'Spring and early summer is the main run. Live bait at dawn and dusk.' },
      { months: [3,4,5,6,7,8], list: ['Live harder','Slimy mackerel','Fresh sardine','Fresh chokka'], note: 'Fewer fish, usually smaller. Fish the same dawn and dusk windows, and the river mouths.' }
    ]
  },
  bronze: {
    name: 'Bronze bream', short: 'Bronze bream', abbr: 'B',
    latin: 'Pachymetopon grande',
    blurb: 'A rock-ledge fish for cooler months. Bronze bream feed along kelp edges, gullies and reef at the base of the rocks and take crab, redbait and mussel. They suit light tackle and a rising tide.',
    season: [0.30,0.30,0.45,0.65,0.80,0.90,0.92,0.88,0.80,0.62,0.45,0.35],
    temp: [14, 20],
    tide: 'The rising tide, up to about an hour after high water. Neaps work too.',
    light: 'Morning and day. Less at night.',
    tips: [
      'Fish close in. Bream sit right at the base of the rocks, in the wash and along kelp edges.',
      'A light rig with a small sinker keeps the bait moving naturally in the wash.',
      'Chum with crushed mussel or redbait to hold them in range.',
      'Rocks are dangerous in a big swell. Watch the sets, wear a lifejacket and never fish alone.'
    ],
    baits: [
      { months: [4,5,6,7,8,9,10], list: ['Redbait','Brown mussel','Rock crab (red or hairy)','Cracker shrimp','Fresh chokka strip'], note: 'Main season. Redbait and crab are the standard baits at Cape St Blaize and the Pinnacle Point rocks.' },
      { months: [11,12,1,2,3], list: ['Redbait','Crab','Cracker shrimp','Mussel'], note: 'Slower in warm water. Fish early and look for cooler patches after an upwelling.' }
    ]
  }
};

/* Local spots. Notes are general local knowledge. Check access, mouth state and local reports before you go. */
const SPOTS = [
  { name: 'Klein Brak River mouth and estuary', type: 'Estuary', sp: ['grunter','kob','garrick','steenbras'],
    tide: 'Flooding tide to high water. Add 1 to 1.5 h for inside the estuary.',
    notes: 'Your home water. Sandbanks and prawn beds hold grunter in summer. Kob and garrick hunt the mouth channel at dusk and after dark. White steenbras use the first channel inside the mouth in cooler months. Check whether the mouth is open or closed before you plan a tide.',
    q: 'Klein Brak River mouth, Western Cape' },
  { name: 'Groot Brak River mouth', type: 'Estuary and beach', sp: ['kob','grunter','steenbras'],
    tide: 'Last 2 h of the flood. Springs.',
    notes: 'Next river west of the Klein Brak, same pattern: prawn banks for grunter, deep channel for kob. The beach either side of the mouth is a good gully-fishing option for kob and steenbras at night.',
    q: 'Groot Brak River mouth, Western Cape' },
  { name: 'Tergniet beach and points', type: 'Surf and rock', sp: ['steenbras','kob','garrick','bronze'],
    tide: 'Rising tide into high water.',
    notes: 'Sandy gullies close to the beach for steenbras and kob in winter and at night. The rocky sections hold bronze bream on a rising tide, and garrick at first light in spring.',
    q: 'Tergniet Beach, Western Cape' },
  { name: 'Hartenbos river mouth and beach', type: 'Estuary and surf', sp: ['grunter','kob','garrick'],
    tide: 'Mid flood to high water.',
    notes: 'A smaller estuary with the same prawn-bank grunter fishing. Garrick come around the mouth when mullet are in. Check the mouth state and any local closures.',
    q: 'Hartenbos River mouth, Western Cape' },
  { name: 'Santos beach and the Mossel Bay shore rocks', type: 'Beach and rock', sp: ['garrick','bronze','kob'],
    tide: 'Moving water around high water. Dawn and dusk.',
    notes: 'The bay shore is a busy beach, so fish it at dawn, dusk or after dark. Rocky edges hold bronze bream, and garrick cruise the shoreline at first light. The harbour area is restricted, so stay clear of it.',
    q: 'Santos Beach, Mossel Bay' },
  { name: 'Cape St Blaize and Pinnacle Point rocks', type: 'Rock', sp: ['bronze','garrick','kob'],
    tide: 'Rising tide, light swell only.',
    notes: 'Classic bronze bream rock fishing with redbait and crab. Garrick off the points at dawn. These are exposed ledges. Fish only in a small swell, know your escape route and check access with the local authority or estate, as some land is private.',
    q: 'Cape St Blaize, Mossel Bay' },
  { name: 'Dana Bay beach and points', type: 'Surf and rock', sp: ['kob','steenbras','garrick','bronze'],
    tide: 'Last of the flood into high water, at night.',
    notes: 'A long beach with defined gullies for kob and steenbras, and rocky points for bronze bream and garrick. A good option when the estuaries are muddy after rain.',
    q: 'Dana Bay, Western Cape' },
  { name: 'Gouritz River mouth (Gouritzmond)', type: 'Estuary and surf', sp: ['kob','grunter','steenbras','garrick'],
    tide: 'Flood into high water. Springs.',
    notes: 'A bigger system west of Mossel Bay with a long record for big kob and grunter. Check road and mouth access and local fishing rules before you drive out.',
    q: 'Gouritzmond, Western Cape' },
  { name: 'Boggomsbaai and Vleesbaai', type: 'Remote beach', sp: ['kob','steenbras'],
    tide: 'Last 2 h of the flood, after dark.',
    notes: 'Quiet sandy beaches west of town. Gully fishing at night for kob and steenbras. Remote, so go with a friend and carry everything you need.',
    q: 'Vleesbaai, Western Cape' }
];

const REGS = [
  'You need a valid recreational marine fishing permit (the one sold at the post office) to fish the sea and tidal estuaries.',
  'Bag limits, minimum sizes and closed seasons change. Dusky kob, garrick, spotted grunter, white steenbras and bronze bream each have their own limits. Look up the current DFFE recreational list before you keep anything.',
  'White steenbras is a heavily protected species. Treat any fish you catch as one to release unless the current rules clearly say otherwise.',
  'Some estuary and reserve areas have extra rules: closed zones, no-bait zones or night restrictions. Check local signs and the municipality.',
  'Use the minimum size gauge on every fish. If in doubt, release it.'
];
