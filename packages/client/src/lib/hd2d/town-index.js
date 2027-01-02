// @ts-nocheck
// ──────────────────────────────────────────────
// The town index (fork): what the Engine needs from a generated HD-2D town, and where the world's own town
// (its named places, hall, workplaces and homes, worldgen W8b) stands in it.
// A building is keyed town-wide: "b<id>" a planned building (church, inn, guildhall ...), "p<plot>" a house.
// The same spec and the same world town give the same placing on every visit: a city's wards round its
// main market are filled before the index is read, whatever the party walked through first.
// ──────────────────────────────────────────────
import { venueOf } from './venues.js';
import { isDwelling } from './dwellings.js';
import { townOf } from './gen2/adapt.js';
import { extKitFor } from './extkits.js';
import { MW, MH } from './gen2/grid.js';
import { landmarks, quarter } from './gen2/citynav.js';
import { realSpot } from './gen2/cityturn.js';
import { assetNamed } from '../asset-packs.js';
import { campLot, campNamed, CAMP_WORDS } from './camp-pieces.js';

/** What a world building's words ask of a planned building, by the planned building's type. */
const WANTS = [
  [/\bbig[ -]?top\b|\bcircus (?:tent|ring)\b/, /parish|church|chapel|hall|barn/],
  [/\b(manor|mansion|great house|estate)\b/, /mansion/],
  [/\bbarn\b/, /barn/],
  [/ossuar|crypt|charnel|mausoleum/, /chapel/],
  [/\b(?:inn|bar|club|night ?club|saloon|cantina|speakeasy|hotel)\b|inn$|tavern|alehouse|hostel|lodg|pub\b/, /courtinn|inn|brewhouse/],
  [/temple|church|chapel|shrine|cathedral|abbey|monaster|priory|friar|sanctuar|worship/, /cathedral|parish|abbey|friary|priory|chapel|monastery/],
  [/hospital|healer|infirm|apothec|clinic|alms/, /hospital|almshouse|leper/],
  [/school|library|college|academ|scholar|study/, /school|college/],
  [/barrack|garrison|watch|gaol|jail|prison|guard|keep|castle/, /castle|towerhouse|keep|gate/],
  [/warehouse|granary|godown|store/, /warehouse|barn/],
  [/tanner|leather/, /tannery/],
  [/miller|mill/, /windmill|mill/],
  [/baker|bakery/, /bakehouse/],
  [/butcher|shambles/, /shambles/],
  [/brewer|brewery/, /brewhouse/],
  [/dyer|dye/, /dyeworks/],
  [/weaver|cloth|draper/, /clothhall|tenter/],
  [/mint|coin|money/, /mint|bourse/],
  [/merchant|trader|exchange/, /bourse|clothhall|warehouse/],
  [/hall|council|mayor|guild|court|seat|elder|yamen|magistrate/, /guildhall|townhall|hall/],
];

/** A label in running text: lower case, but a saint's name keeps its capitals. */
const lc = (label) => label.replace(/^[A-Z][a-z]/, (m) => m.toLowerCase());
/** The plural of a label's head word: inns, tanneries, parish churches, hospitals of St John, shambles. */
const pluralWord = (w) => (/s$/.test(w) ? w : /[^aeiou]y$/.test(w) ? w.slice(0, -1) + 'ies' : /(ch|sh|x)$/.test(w) ? w + 'es' : w + 's');
const plural = (label) => (/ of /.test(label) ? label.replace(/^(.*?)([a-z]+)( of .*)$/, (m, a, w, b) => a + pluralWord(w) + b) : label.replace(/([a-z]+)$/, pluralWord));
/** A place boats come to: it stands by the water. */
const BOATS = /\b(ferry|landing|pier|jetty|wharf|quay|dock(?:s|yard)?|boat ?(?:house|shed|yard)|marina|harbou?r ?master)\b/;
const wordsOf = (b) => `${b.name || ''} ${b.role || ''} ${b.use || ''} ${b.kind === 'landmark' ? 'hall' : ''}`.toLowerCase();

/** The town generator's spec as the scene builds it (the same object shape, so one cached town serves both). */
/** kit: the setting's exterior kit name (hd2d/kits interiorKitFor), whose wall rule changes the plan */
export const g2specOf = (S, kit) => ({ ...(Array.isArray(S.wish) && S.wish.length ? { wish: S.wish } : {}), seed: +S.seed, ...(S.camp ? { camp: S.camp } : {}), basis: S.basis || 'market', rank: Math.min(2, +S.rank || 0), planted: !!S.planted, ground: S.ground || 'hill', gen: 2, multi: true, region: S.region || 'en', specs: S.trade ? [S.trade] : [], cpop: S.cpop || 0, csite: S.csite || 'river', lake: !!(S.lake || S.csite === 'lake'), cyear: S.cyear || 1500, plan: S.plan || '', city: S.city || '', cflags: S.cflags || '', ...(S.walled == null ? {} : { walled: S.walled }), ...(S.stilts ? { stilts: true, lake: true } : {}), ...(extKitFor(kit)?.walls && !S.cpop ? { wallMode: extKitFor(kit).walls, setting: extKitFor(kit).name } : {}) });

const wardFar = (w, mk) => Math.hypot((w.x0 + w.x1) / 2 - mk.x, (w.y0 + w.y1) / 2 - mk.y);
/** Which way from the market a part of the city lies ('' in the middle). */
function wayTo(w, mk) {
  const x = (w.x0 + w.x1) / 2 - mk.x, y = (w.y0 + w.y1) / 2 - mk.y; if (Math.hypot(x, y) < 40) return '';
  return ['east', 'south-east', 'south', 'south-west', 'west', 'north-west', 'north', 'north-east'][Math.round((Math.atan2(y, x) / Math.PI) * 4 + 8) % 8];
}

/** The town's index: its planned buildings and house lots town-wide, its quarters and landmarks. kit: the setting's
 *  exterior kit, whose words name them. */
export function townIndex(spec, kit = null) {
  const T = townOf(spec), { Q, gm } = T, city = !!T.L;
  const [mw, mh] = T.maps;
  const mk = Q.market ? { x: Q.market.cx, y: Q.market.cy } : { x: (mw * MW) / 2, y: (mh * MH) / 2 };
  if (city) T.L.ensure(Math.floor(mk.x - MW * 1.5), Math.floor(mk.y - MH * 1.5), Math.floor(mk.x + MW * 1.5), Math.floor(mk.y + MH * 1.5));
  const S = city ? Q.city.S : null;
  const quarters = new Map();
  const qOf = (w) => { if (!S || w == null || w < 0) return null; if (!quarters.has(w)) quarters.set(w, quarter(S, Q.city.cg, w, S.pf.flags)); return quarters.get(w); };
  const blds = city ? T.L.buildings : Q.buildings;
  const greats = [], lots = [], had = new Set();
  // everything planned so far, nearest the market first; again when more of a city has been planned
  const gather = () => { for (const b of blds) {
    if (had.has(b)) continue; had.add(b);
    if (b.role === 'gate' || b.role === 'walltower' || b.monument) continue;
    if (!b.doors || !b.doors.some((d) => !d.water)) continue;
    const sp = gm.spec(b.type, b.variant) || {};
    if (!sp.planner && !b.planner) continue;
    greats.push({ key: 'b' + b.id, type: b.type, role: b.role, label: sp.label || b.type, ruin: b.variant === 'R', x: b.cx, y: b.cy, ward: b.ward ?? -1, d: Math.hypot(b.cx - mk.x, b.cy - mk.y) });
  }
  for (const L of T.lots) { if (had.has(L)) continue; had.add(L); lots.push({ key: 'p' + L.plot, plot: L.plot, street: L.street, dist: L.dist, x: L.x + L.w / 2, y: L.y + L.d / 2, ward: L.ward ?? -1, d: Math.hypot(L.x + L.w / 2 - mk.x, L.y + L.d / 2 - mk.y) }); }
  greats.sort((a, b) => a.d - b.d || (a.key < b.key ? -1 : 1));
  lots.sort((a, b) => a.d - b.d || (a.key < b.key ? -1 : 1));
  };
  gather();
  const marks = S ? landmarks(S, T.L, Q.city.cg) : [];
  let shore;
  return {
    spec, kit, say: extKitFor(kit)?.rename ?? ((words) => words), city, maps: T.maps, market: mk, greats, lots, quarterOf: qOf,
    quarters: S ? (S.marks ? S.wards.slice().sort((a, b) => wardFar(a, mk) - wardFar(b, mk)) : S.wards).filter((w) => w.cells > 0).map((w) => { const q = qOf(w.id); return q && S.marks ? { ...q, way: wayTo(w, mk) } : q; }).filter(Boolean) : [],
    /** The spot of open water nearest the market that a boat can lie at, or null in a dry town. */
    shore: () => { if (shore !== undefined) return shore; shore = null; const G = Q.G; let bd = Infinity;
      for (let y = 1; y < G.H - 1; y++) for (let x = 1; x < G.W - 1; x++) { const k = G.k[G.I(x, y)]; if (k < 2 || k > 3) continue; const d = Math.hypot(x - mk.x, y - mk.y); if (d < bd) { bd = d; shore = { x, y }; } }
      return shore; },
    square: S?.markets[0]?.name ?? null, marks: S?.marks ? S.marks.map((m) => ({ name: m.name, way: wayTo({ x0: m.x, x1: m.x, y0: m.y, y1: m.y }, mk) })) : [],
    lines: S?.rails ? [...new Set(S.rails.map((l) => l.name))].map((name) => ({ name, stops: [...new Set(S.rails.filter((l) => l.name === name).flatMap((l) => l.stops.map((s) => s.name)))] })) : [],
    landmarks: marks, gates: S ? S.gates.length : Q.gates.filter((g) => !g.water).length,
    spotOf: S?.marks ? (words) => { const at = realSpot(S, words); if (at) { T.L.ensure(Math.floor(at.x) - 12, Math.floor(at.y) - 12, Math.floor(at.x) + 12, Math.floor(at.y) + 12); gather(); } return at; } : null,
    pop: city ? Q.pf.pop : Q.pf.pop, walled: !!Q.pf.walled, basis: Q.pf.basis,
  };
}

/** Where each of the world town's buildings stands in the 3D town: key -> world building id, and back.
 *  Named places first, then the hall, the workplaces, the homes (the named people's first); each takes the
 *  nearest planned building its words ask for, else the nearest free house (places and work on the market
 *  and main streets first). A world building with no room left stays off the 3D map. */
/** What the town's chronicle did to a house lot: 'burnt', 'empty' or ''. The same rule as the scene's lotFate
 *  (town-scene.js), so a house the scene draws boarded up or burned is never given to the world's people. */
export function lotFate(seed, chron, lot) {
  if (!chron || (chron.owned || []).includes(lot.plot)) return '';
  const h01 = (k) => ((Math.imul(k + 1, 2654435761) ^ Math.imul(+seed + 977, 40503)) >>> 0) / 4294967296;
  const k = lot.plot * 3;
  if (lot.dist !== 'rich' && lot.dist !== 'ware' && h01(k + 1) < (chron.ruined || 0)) return 'burnt';
  if (['common', 'poor', 'craft', 'cottage', 'miner'].includes(lot.dist) && h01(k + 2) < (chron.empty || 0) / .85) return 'empty';
  return '';
}

export function placeWorldTown(index, worldTown, chron = null, holds = null, holdMaps = null) {
  const byKey = new Map(), byWorld = new Map();
  if (!worldTown) return { byKey, byWorld, anchors: {} };
  const named = new Set(worldTown.people.filter((p) => p.named).map((p) => p.id));
  const order = { place: 0, landmark: 1, work: 2, home: 3 };
  const sorted = [...worldTown.buildings].sort((a, b) => order[a.kind] - order[b.kind]
    || (b.people.some((id) => named.has(id)) ? 1 : 0) - (a.people.some((id) => named.has(id)) ? 1 : 0)
    || (a.id < b.id ? -1 : 1));
  // Those the story says stand beside something (fork, a `stands` fact) go after the rest, so what they stand
  // beside has its place first.
  const list = [...sorted.filter((b) => !b.near), ...sorted.filter((b) => b.near)];
  const used = new Set();
  const front = new Set(['square', 'main', 'market']);
  const at = (key) => index.greats.find((g) => g.key === key) ?? index.lots.find((l) => l.key === key);
  // A dead city (the owner 2027-01-02): only the houses inside the survivors' walls are lived in. A building of a group's people
  // (Haven's laboratory, its members' homes) takes a house inside that group's walls, else inside any group's, never out among the dead.
  const living = (holds || []).filter((c) => !c.empty), inHold = (c, p) => Math.abs(p.x - c.cx) <= c.r && Math.abs(p.y - c.cy) <= c.r;
  const anchored = [];
  // (one held captive by a group, Medic in the Snake Pit, is kept within its walls too)
  const crewNames = [...new Set([...living.map((c) => c.name), ...Object.keys(holdMaps || {})])];
  const crewOf = (p) => p.group ?? (p.held ? crewNames.find((n) => p.held.toLowerCase().includes(n.toLowerCase())) : undefined);
  const groupOf = (wb) => { const ids = new Set(wb.people); for (const p of worldTown.people) if (ids.has(p.id) && crewOf(p)) return crewOf(p); return undefined; };
  const held = (wb, list) => { if (!living.length) return list; const own = living.find((c) => c.name === groupOf(wb)); const mine = own ? list.filter((p) => inHold(own, p)) : []; if (mine.length) return mine; const any = list.filter((p) => living.some((c) => inHold(c, p))); return any.length ? any : list; };
  const gOK = (wb, g) => !living.length || !groupOf(wb) || living.some((c) => inHold(c, g));
  const free = () => index.lots.filter((l) => !used.has(l.key) && !lotFate(index.spec.seed, chron, l) && !(chron?.owned || []).includes(l.plot));
  // where a maker stood it, while the town still has that door (a city's further wards are not in the index)
  for (const wb of worldTown.buildings) if (wb.door3d && !used.has(wb.door3d) && (index.city || at(wb.door3d))) { used.add(wb.door3d); byKey.set(wb.door3d, wb.id); byWorld.set(wb.id, wb.door3d); }
  for (const wb of list) {
    if (byWorld.has(wb.id)) continue;
    const words = wordsOf(wb);
    const want = wb.kind !== 'home' ? WANTS.find(([w]) => w.test(words)) : null;
    let pick = null;
    // a group's building in a dead city: the free house inside its walls or nearest them (a market compound holds only the square)
    // (a group whose map is not drawn yet: on its map, round the first of its rooms, and that map's walls go round them; anchors below)
    const g = living.length || holdMaps ? groupOf(wb) : null, own = g ? living.find((c) => c.name === g) ?? anchored.find((c) => c.name === g) : null;
    if (own) { const d = (p) => Math.max(Math.abs(p.x - own.cx), Math.abs(p.y - own.cy)); pick = free().filter((l) => d(l) <= own.r + 14).sort((a, b) => d(a) - d(b))[0] ?? null; }
    else if (g && holdMaps?.[g]) { const [gx, gy, W, H] = holdMaps[g], mx = gx * W + W / 2, my = gy * H + H / 2, d = (p) => Math.max(Math.abs(p.x - mx), Math.abs(p.y - my));
      pick = free().filter((l) => d(l) <= Math.min(W, H) / 2 - 7).sort((a, b) => d(a) - d(b))[0] ?? null; if (pick) anchored.push({ name: g, cx: pick.x, cy: pick.y, r: 4 }); }
    const near = pick ? null : (wb.near ? anchorOf(index, worldTown, wb, byWorld, at) : null) ?? (index.spotOf && wb.kind !== 'home' && wb.name ? index.spotOf(wb.name) : null)
      ?? (!index.city && wb.kind === 'place' && BOATS.test(words) ? index.shore?.() : null);
    if (near && !pick) {
      // The free house nearest what it stands beside; a planned building of its own kind there if one is about as near.
      const d = (p) => Math.hypot(p.x - near.x, p.y - near.y);
      const lot = free().sort((a, b) => d(a) - d(b))[0] ?? null;
      const great = want ? index.greats.filter((g) => !used.has(g.key) && !g.ruin && gOK(wb, g) && want[1].test(g.type)).sort((a, b) => d(a) - d(b))[0] : null;
      pick = great && (!lot || d(great) <= d(lot) * 1.5 + 6) ? great : lot;
    }
    // the very kind of building first: a chapel stands in the town's chapel, not in its parish church
    const kind = wb.kind !== 'home' ? WISH.find(([re]) => re.test(words))?.[1] : null;
    if (!pick && want && kind) pick = index.greats.find((g) => !used.has(g.key) && !g.ruin && gOK(wb, g) && g.type === kind);
    if (!pick && want) pick = index.greats.find((g) => !used.has(g.key) && !g.ruin && gOK(wb, g) && want[1].test(g.type));
    if (!pick) {
      const lots = held(wb, free());
      pick = (wb.kind !== 'home' ? lots.find((l) => front.has(l.street)) : null) ?? (wb.kind === 'home' ? lots.find((l) => !front.has(l.street)) : null) ?? lots[0] ?? null;
    }
    if (!pick) continue;
    used.add(pick.key); byKey.set(pick.key, wb.id); byWorld.set(wb.id, pick.key);
  }
  return { byKey, byWorld, anchors: Object.fromEntries(anchored.map((c) => [c.name, [c.cx, c.cy]])) };
}

/** What the story's placings ask of the town generator (fork): for each world building the story says stands
 *  beside something, the generator's building type it is and the role (with a type of that role) of what it
 *  stands beside. Only what the generator can build (an inn, a hall, a school...) and stand by (the market, a
 *  church, the castle, a hall, an inn...); the rest are given the nearest house as placed. A named place is asked
 *  for even when nothing says where it stands. */
const WISH = [[/\b(manor|mansion|great house|estate)\b/, 'mansion'], [/\bbarn\b/, 'barn'], [/ossuar|crypt|charnel|mausoleum/, 'chapel'], [/inn|tavern|alehouse|hostel|lodg/, 'courtinn'], [/hospital|healer|infirm|clinic/, 'hospital'], [/alms/, 'almshouse'], [/school|college|academ|library|scholar/, 'school'],
  [/guild/, 'guildhall'], [/town ?hall|council|mayor|moot/, 'townhall'], [/chapel|shrine/, 'chapel'], [/brew/, 'brewhouse'], [/bake/, 'bakehouse'], [/bath/, 'bathhouse'],
  [/warehouse|granary/, 'warehouse'], [/butcher|shambles/, 'shambles'], [/tann/, 'tannery'], [/weigh/, 'weighhouse'], [/mint/, 'mint']];
const ANCHOR = [[/\b(square|market|plaza|bazaar|forum|green|crossroads?)\b/, 'market', null], [/church|temple|cathedral|abbey|priory|minster|kirk/, 'worship', 'parish'],
  [/chapel|shrine/, 'chapel', 'chapel'], [/castle|keep|palace|fort|citadel/, 'stronghold', 'keep'], [/guild|town ?hall|council|moot/, 'seat', 'guildhall'],
  [/inn|tavern|alehouse/, 'lodging', 'courtinn'], [/hospital|infirm/, 'care', 'hospital'], [/school|college/, 'learning', 'school'], [/friary|convent/, 'mendicant', 'friary']];
export function townWishes(worldTown) {
  const out = [];
  for (const wb of worldTown?.buildings || []) {
    if ((!wb.near && wb.kind !== 'place') || out.length >= 8) continue;
    const type = WISH.find(([re]) => re.test(wordsOf(wb)))?.[1]; if (!type) continue;
    // a named place nobody said where to stand: the town still gets a building of its kind
    if (!wb.near) { out.push({ type }); continue; }
    const want = bare(wb.near);
    const other = worldTown.buildings.find((b) => b !== wb && b.name && bare(b.name) === want);
    const said = other ? wordsOf(other) : want;
    const a = ANCHOR.find(([re]) => re.test(said)); if (!a || a[2] === type) { if (wb.kind === 'place') out.push({ type }); continue; }
    out.push({ type, role: a[1], ...(a[2] ? { anchor: a[2] } : {}) });
  }
  return out;
}

const bare = (t) => String(t || '').toLowerCase().replace(/[^\p{L}\p{N}\s'-]/gu, ' ').replace(/^\s*the\s+/u, '').replace(/\s+/g, ' ').trim();
/** Parts of town a building can stand beside, by the words for them. */
const PARTS = [
  [/\b(square|market|plaza|bazaar|forum|green|crossroads?)\b/, 'market'],
  [/\b(church|temple|chapel|shrine|cathedral|abbey|monastery|minster|priory)\b/, /church|temple|chapel|shrine|cathedral|parish|abbey|friary|priory|monaster|minster|pagoda/],
  [/\b(castle|keep|palace|fort|citadel)\b/, /castle|keep|palace|fort|citadel/],
  [/\b(hall|guildhall|town hall|council)\b/, /hall/],
  [/\b(harbou?r|port|docks?|quay|wharf|pier)\b/, /harbou?r|dock|quay|wharf|warehouse|ware/],
];
/** Where a building the story placed stands beside: the world building it names (where it was put), else a
 *  part of town its words name. Null when the town has nothing of the kind. */
function anchorOf(index, worldTown, wb, byWorld, at) {
  const want = bare(wb.near);
  const other = worldTown.buildings.find((b) => b !== wb && b.name && bare(b.name) === want)
    ?? worldTown.buildings.find((b) => b !== wb && b.kind !== 'home' && ` ${bare(`${b.name || ''} ${b.role || ''} ${b.use || ''}`)} `.includes(` ${want} `));
  const placed = other && byWorld.get(other.id);
  if (placed) return at(placed);
  for (const [words, kind] of PARTS) {
    if (!words.test(want)) continue;
    if (kind === 'market') return index.market;
    const g = index.greats.find((each) => !each.ruin && (kind.test(each.type) || kind.test(String(each.label).toLowerCase())));
    if (g) return g;
    if (kind.source.startsWith('harbou')) { const l = index.lots.find((each) => kind.test(each.dist)); if (l) return l; }
  }
  return null;
}

/** The town as the Game Master is told it: its size, market, quarters and landmarks, gates. */
/** ... `made`: only the places its maker made count, so the generator's own great buildings are left out. */
export function townBrief(index, people = 0, made = false) {
  // every name as the setting says it: the Game Master was told of a modern city's castle and fishmongers
  const parts = [], say = index.say, walls = !['modern', 'twenties', 'western', 'cyber', 'space'].includes(index.kit) && extKitFor(index.kit)?.walls !== 'none';
  // (Sonnet builder playtest, 2027-01-02: a circus on its field was told as a village with a tithe barn)
  if (index.spec.camp) return index.spec.camp === 'circus' ? 'A circus on its field: the big top, tents, painted living wagons and booths on trodden ground. Nobody here has a house; they sleep in the wagons and the tents.' : 'A camp: rows of tents and a few wagons on trodden ground. Nobody here has a house; they sleep in the tents.';
  const pop = Math.round((index.pop || 0) / 50) * 50;
  // a real city of millions is drawn as its middle, and told as what it is (Sonnet 1920s playtest, 2026-12-26)
  parts.push(index.city ? `A ${walls ? 'walled ' : ''}city of about ${(people > pop ? Number(people.toPrecision(2)) : pop).toLocaleString('en')} people.${people > pop * 1.5 ? ' The streets the party walks are its middle; the rest of it goes on around them.' : ''}` : `A ${index.walled && walls ? 'walled town' : index.basis === 'fishing' ? 'fishing village' : (index.pop || 0) < 400 ? 'village' : 'town'} of about ${pop} people.`);
  const kinds = new Map();
  for (const g of index.greats) if (!g.ruin) { const label = say(g.label); kinds.set(label, (kinds.get(label) || 0) + 1); }
  const ruins = index.greats.filter((g) => g.ruin).map((g) => say(g.label));
  const named = [...kinds].map(([label, n]) => (n > 1 ? `${n > 4 ? 'several' : n} ${plural(lc(label))}` : lc(label)));
  if (made) parts.push('Every other building is a home or a workshop with no part in the story: name no others.');
  if (named.length && !made) parts.push(`${index.city ? 'Round the main market' : 'In town'}: ${named.slice(0, 14).join(', ')}.`);
  if (ruins.length && !made) parts.push(`Ruins: ${[...new Set(ruins)].map(lc).join(', ')}.`);
  if (index.quarters.length && !made) parts.push(`Quarters: ${index.quarters.slice(0, index.marks.length ? 18 : 12).map((q) => `${say(q.name)} (${index.marks.length ? q.way || 'the middle' : say(q.trade)})`).join(', ')}.`);
  const marks = [...new Set(index.landmarks.filter((l) => l.h >= 1.4).map((l) => say(l.name)))];
  if (marks.length && !made) parts.push(`Landmarks seen across the city: ${marks.slice(0, 8).join(', ')}.`);
  if (index.square) parts.unshift(`The party's side of town centers on ${index.square}.`);
  if (index.marks.length) parts.push(`Known places by their way from the middle: ${index.marks.slice(0, 16).map((m) => m.name + (m.way ? ` (${m.way})` : '')).join(', ')}.`);
  // the elevated trains run overhead in the drawn streets: the Game Master may send the party to a station of theirs
  if (index.lines?.length) parts.push(`Elevated trains run over the streets on their own tracks: ${railWords(index.lines)}.`);
  if (index.gates && walls) parts.push(`${index.gates} gate${index.gates > 1 ? 's' : ''} in the walls.`);
  return parts.join(' ').slice(0, 1500);
}

const railWords = (lines) => { const said = lines.slice(0, 7).map((l, i) => l.name + (i < 5 && l.stops.length ? ` (${l.stops.filter((s, n, all) => all.length < 5 || n % Math.ceil(all.length / 4) === 0).slice(0, 4).join(', ')})` : '')); return said.join('; ') + (lines.length > 7 ? ` and ${lines.length - 7} more` : ''); };
/** The words for a building the party walks into, when the world never named it. */
/** What a shop outside the trade quarters deals in, by its door: a town of nothing but "Shop"s told the party apart by
 *  nothing (Sonnet modern playtest, 2026-12-23). The words also say what its counter has (ShopCounter's shopSells). */
const SHOP_KINDS = {
  medieval: ['a general dealer', "a provisioner's shop", "an ironmonger's shop", "a scrivener's shop"],
  modern: ['a convenience store', 'a grocery store', 'a hardware store', 'a bookshop'],
  twenties: ['a general store', "a grocer's shop", 'a hardware store', "a stationer's shop"],
  western: ['a general store', "a grocer's store", 'a hardware store', "a stationer's store"],
  cyber: ['a corner shop', 'a food counter', 'a hardware shop', 'a data shop'],
  space: ['a general store', 'a provisions counter', 'a hardware shop', 'a data shop'],
  scrap: ['a trading post', "a food trader's shop", "a tool trader's shop", "a paper trader's shop"],
  japanese: ['a general shop', 'a grain and food shop', 'an ironware shop', 'a bookshop'],
  eastern: ['a general shop', 'a grain and food shop', 'an ironware shop', 'a bookshop'],
};
export function shopKind(kit, key) {
  let n = 2166136261; for (const c of String(key)) n = Math.imul(n ^ c.charCodeAt(0), 16777619) >>> 0;
  n = (n ^ (n >>> 15)) >>> 0;
  return (SHOP_KINDS[kit || 'medieval'] ?? SHOP_KINDS.medieval)[[0, 0, 0, 0, 1, 1, 1, 2, 2, 3][n % 10]];
}

export function spotWords(index, key, info = {}) {
  const g = index.greats.find((each) => each.key === key), say = index.say;
  if (index.spec.camp) { const lot = index.lots.find((each) => each.key === key); return CAMP_WORDS[lot ? campLot(index.spec.camp, lot.plot, lot.street === 'square') : index.spec.camp === 'circus' ? 'camp:bigtop' : 'camp:tent'][0]; }
  const q = index.quarterOf(g ? g.ward : info.ward);
  const where = q ? ` in ${say(q.name)}` : info.street ? ` on ${say(info.street)}` : '';
  if (g) return `the ${lc(say(g.label))}${where}`;
  // "a goldsmith's shop", and of a trade already told as its shops: "a seafood shop", "a noodle bar", "a bakery"
  const an = (word) => (/^[aeiou]/i.test(word) ? 'an' : 'a');
  const trade = q ? say(q.trade) : '', one = trade.replace(/ies$/, 'y').replace(/s$/, '');
  // half a trade quarter's shops are its trade's, the rest everyday ones (Sonnet space playtest, 2026-12-24: all ten
  // shops on a small town's one square were jewelers)
  let odd = 5381; for (const c of String(key)) odd = (Math.imul(odd, 33) ^ c.charCodeAt(0)) >>> 0;
  const shop = !q || !one || (odd ^ (odd >>> 13)) % 2 ? shopKind(index.kit, key) : /(shop|stall|store|bar|garage|bakery|kitchen)$/.test(one) ? `${an(one)} ${one}` : `${an(one)} ${one}'s shop`;
  const kind = info.empty ? 'an empty house' : info.inn ? (index.kit ? 'an inn' : 'an alehouse') : info.shop ? shop : 'a house';
  return `${kind}${where}`.slice(0, 120);
}

/** Houses for the party's homes the town has no house for yet (a home from the start, told by the Game
 *  Master): each the house of its kind (rich, common, poor) its words hash to, among the lived-in houses
 *  off the market and main streets nobody else has. The same words always find the same house. */
export function homeLots(index, homes, chron = null, taken = []) {
  const kinds = { rich: ['rich', 'ware'], common: ['common', 'craft'], poor: ['poor', 'cottage', 'miner'] };
  const front = new Set(['square', 'main', 'market']);
  const used = new Set(taken);
  const hash = (text) => { let h = 2166136261; for (const c of text.toLowerCase()) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
  const out = [];
  for (const home of homes) {
    const want = kinds[home.status] ?? kinds.common;
    const free = (l) => !used.has(l.plot) && !lotFate(index.spec.seed, chron, l) && !front.has(l.street);
    const fits = index.lots.filter((l) => free(l) && want.includes(l.dist));
    const pool = fits.length ? fits : index.lots.filter(free);
    if (!pool.length) continue;
    const lot = pool[hash(home.words) % pool.length];
    used.add(lot.plot);
    out.push({ words: home.words, plot: lot.plot });
  }
  return out;
}

/** The doors the story gives a trade to, for the scene's venues (venues.js): door key -> the building's words. */
/** The door for a building the story goes to and the town didn't name (Sonnet post-apocalyptic playtest, 2026-12-24: a
 *  clinic and a council hall were told of and the party stayed on the street): the nearest planned building of its kind
 *  nobody else has, else a free house by the main streets, the same one for the same words. Whether the words mean a
 *  building at all is asked first (isToldBuilding, lib/town-told.ts). */
export function toldDoor(index, words, taken, chron = null) {
  const name = String(words).trim().toLowerCase();
  // somebody's cottage is a house where people live, off the main streets, and no shop or hall (Sonnet fantasy playtest,
  // 2026-12-25: a sick-room in a cottage had a counter)
  const lived = isDwelling(name);
  const want = !lived && WANTS.find(([w]) => w.test(name));
  const great = want && index.greats.find((g) => !taken.has(g.key) && !g.ruin && want[1].test(g.type));
  if (great) return great.key;
  const free = index.lots.filter((l) => !taken.has(l.key) && !lotFate(index.spec.seed, chron, l) && !(chron?.owned || []).includes(l.plot));
  const main = free.filter((l) => ['square', 'main', 'market'].includes(l.street));
  const homes = lived ? free.filter((l) => !['square', 'main', 'market'].includes(l.street) && ['common', 'poor', 'cottage'].includes(l.dist)) : [];
  const near = (homes.length ? homes : main.length ? main : free).slice(0, 12);
  let h = 5381; for (const c of name) h = (Math.imul(h, 33) ^ c.charCodeAt(0)) >>> 0;
  return near.length ? near[h % near.length].key : null;
}
export function venueDoors(worldTown, byKey, kit = null) {
  const all = new Map((worldTown?.buildings ?? []).map((b) => [b.id, b])), out = [];
  for (const [key, id] of byKey) { const b = all.get(id); if (b && b.kind !== 'home') out.push([key, `${b.name || ''} ${b.role || ''}`.trim() || wordsOf(b), { about: `${b.about || ''} ${b.kind === 'landmark' ? 'hall' : b.use && b.use !== 'store' ? b.use : ''}`.trim(), ...(b.name ? { name: b.name, sells: !!buildingShop(b, kit) } : {}) }]); }
  return out;
}
/** What a building of the world sells over a counter, or null: { room } when its rooms are one trade's shop ("Bakery"). What
 *  its maker listed, else what its name, its description or its people's trade say (Sonnet builder, 2026-12-31: a harbour
 *  office sold groceries, a bakery blades). */
export function buildingShop(b, kit = null) {
  const v = venueOf(`${b.name || ''} ${b.role || ''}`, kit, b.about), shop = v && (v.kind === 'tradeshop' || v.kind === 'shopfloor');
  if (b.sells || shop || b.use === 'shop') return { room: shop ? v.room : undefined };
  return (b.use === 'workshop' || b.use === 'clinic') && /\b(smith\w*|\w+smiths?|forge|armou?r\w*|apothecar\w*|herbal\w*|pharmac\w*|alchem\w*)\b/i.test(`${b.name || ''} ${b.role || ''} ${b.about || ''}`) ? {} : null;
}

/** The doors of the town's buildings the player's asset packs have a building for, by its name: [door key, the piece's name].
 *  The packs must be read (assetPacksReady). The town is only looked over when they hold such a building. */
export function ownBuildings({ spec, plainKit, kit }, town, chron = null, index = null) {
  if (!town) return [];
  const own = town.buildings.flatMap(({ id, kind, name }) => { const piece = name && (assetNamed('building', name) || (kind !== 'home' && campNamed(name))); return piece ? [[id, piece]] : []; }); if (!own.length) return [];
  const { byWorld } = placeWorldTown(index ?? townIndex(g2specOf(spec, kit ?? plainKit), kit), town, chron);
  return own.flatMap(([id, piece]) => (byWorld.has(id) ? [[byWorld.get(id), piece]] : []));
}
