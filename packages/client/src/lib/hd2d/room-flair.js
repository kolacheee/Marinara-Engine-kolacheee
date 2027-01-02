// Members' own rooms (owner 2027-01-02, build mode design): a company member who sleeps in a room styles it to their own
// taste. Alone, they repaint it, lay a rug and bring two things of theirs; sharing, nobody repaints, but each dresses
// their own corner (their coverlet, a rug by their bed, one thing of theirs), so the room shows a bit of everyone in it.
// Tastes are read from the member's card (a scholar brings books, a soldier arms); colours from their name.
import * as THREE from 'three';
import { PROP } from './interior.js';
import { buildingRoomUseOf } from '@marinara-engine/shared';

const hash = (s) => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
/** Colours people like: each member has a main one and an accent. */
const COLOURS = [0x8e3b46, 0x3f6f8e, 0x4f7a4a, 0xb0813a, 0x6b4f8a, 0x2f6b6b, 0xa8553a, 0x5a5f7a, 0x9a6a8a, 0x7a6a3a];
const TASTES = [
  ['books', /scholar|mage|wizard|scribe|sage|librar|read|study|learn|alchem|professor|doctor|archiv|academ/i],
  ['arms', /soldier|knight|guard|warrior|fighter|mercenar|sword|veteran|samurai|duel|marine|officer|captain of the guard/i],
  ['faith', /cleric|priest|monk|nun|paladin|devout|pray|shrine|temple|faith|holy|acolyte/i],
  ['green', /druid|herb|farmer|ranger|garden|forest|botan|healer|flower|grower/i],
  ['music', /bard|music|singer|song|lute|perform|dancer|poet|minstrel/i],
  ['sea', /sailor|pirate|seaman|fisher|navigator|boatswain|helmsman|smuggler|ship/i],
  ['craft', /smith|tinker|artisan|craft|engineer|mechanic|carpenter|mason|builder|inventor/i],
];
/** What a member likes, from their name and the words of their card. */
/** A member's colours for their room: the ones chosen for their clothes and armour when their card has a made figure
 *  (owner 2027-01-02: the room palette follows what the player picked for the character), else drawn from the name. */
export function flairOf(name, about = '', wears = null) {
  const h = hash(name), found = TASTES.find(([, re]) => re.test(about));
  const hex = (v) => (typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v) ? parseInt(v.slice(1), 16) : null);
  const taste = found ? found[0] : TASTES[h % TASTES.length][0];
  const second = TASTES[(TASTES.findIndex(([t]) => t === taste) + 1 + (h >>> 8) % (TASTES.length - 1)) % TASTES.length][0];
  const worn = hex(wears?.colour), trim = hex(wears?.accent);
  const culture = cultureOf(wears?.people, about);
  if (worn !== null) return { colour: worn, accent: trim !== null && trim !== worn ? trim : COLOURS[(h >>> 4) % COLOURS.length], taste, second, culture };
  return { culture, colour: COLOURS[h % COLOURS.length], accent: COLOURS[(h >>> 4) % COLOURS.length === h % COLOURS.length ? (h + 3) % COLOURS.length : (h >>> 4) % COLOURS.length], taste, second };
}
/** A keepsake from a member's own people (owner 2027-01-02: a dwarf throws something dwarven into their room). From the
 *  people their made figure has, else from their card's words. */
const CULTURES = [
  ['hold', /\b(?:grey)?dwar(?:f|ves|ven)\b|^(?:grey)?dwarf$/i],
  ['grove', /\b(?:elf|elves|elven|elvish|fae|fey|dryad)\b|^(?:elf|fae|fairy|dryad)$/i],
  ['trophy', /\b(?:orcs?|orcish|goblins?|trolls?|half-orc)\b|^(?:orc|goblin|troll)$/i],
  ['pantry', /\b(?:halflings?|hobbits?)\b|^halfling$/i],
  ['gizmo', /\b(?:gnomes?|gnomish)\b|^gnome$/i],
  ['nest', /\b(?:cat|fox|rabbit|wolf|beast|bird)folk\b|^(?:catfolk|foxfolk|rabbitfolk|beastfolk|birdfolk)$/i],
  ['hoard', /\b(?:lizardfolk|dragonborn|kobolds?)\b|^(?:lizardfolk|dragonborn|kobold)$/i],
];
export const cultureOf = (race, about = '') => (CULTURES.find(([, re]) => race && re.test(race)) || CULTURES.find(([, re]) => re.test(about)) || [null])[0];
const CULTURE_PIECE = { hold: 'flairhold', grove: 'flairgrove', trophy: 'flairtrophy', pantry: 'flairpantry', gizmo: 'flairgizmo', nest: 'flairnest', hoard: 'flairhoard' };
/** What build mode calls a member's pieces. */
export const FLAIR_LABELS = { flairrug: 'Rug', flairpaint: 'Painted wall', flairbooks: 'Bookcase', flairarms: 'Weapon stand', flairicon: 'Shrine', flairplant: 'Potted plant', flairlute: 'Lute on a stand', flairsea: 'Sea chest', flairtools: 'Tool chest', flairhold: 'Ancestor stone', flairgrove: 'Carved screen', flairtrophy: 'War banner', flairpantry: 'Pantry cupboard', flairgizmo: 'Tinkered clock', flairnest: 'Cushion basket', flairhoard: 'Warm stone hoard' };
const TASTE_PIECE = { books: 'flairbooks', arms: 'flairarms', faith: 'flairicon', green: 'flairplant', music: 'flairlute', sea: 'flairsea', craft: 'flairtools' };

const SLEEPS = (t) => !!PROP[t]?.sleeps || /bed|bunk|pallet|cot\b|hammock|futon|berth|capsule/.test(t);
const isBedroom = (r, beds) => beds.length && (r.use ? r.use === 'bedroom' : buildingRoomUseOf(r.t) === 'bedroom' || beds.length > 0);

/**
 * Dresses the bedrooms of a plan for those who sleep in them. `rooms`: who sleeps together, as the berths have it, each an
 * array of { name, about }; rooms are filled in order, the largest bedrooms first, a room shared when there are more
 * groups than bedrooms. Adds pieces to the floors and colours the beds; returns who went where, for checks.
 */
export function styleBedrooms(pl, rooms) {
  const out = []; if (!pl?.floors || !rooms?.length) return out;
  const bedrooms = [];
  for (const F of pl.floors) for (const r of F.rooms || []) { const beds = (F.props || []).filter((q) => q.room === r.id && SLEEPS(q.type)); if (isBedroom(r, beds)) bedrooms.push({ F, r, beds }); }
  bedrooms.sort((a, b) => b.beds.length - a.beds.length || a.F.f - b.F.f || a.r.id - b.r.id);
  if (!bedrooms.length) return out;
  rooms.forEach((group, i) => { const at = bedrooms[i % bedrooms.length]; (at.people ??= []).push(...group); });
  for (const room of bedrooms) { if (!room.people?.length) continue;
    const { F, r } = room, people = room.people, free = freeCells(F, r);
    // a thing of theirs goes against a wall near their bed, never in the walk at the bed's foot; a rug may lie anywhere free
    const foot = (c) => room.beds.some((b) => c[0] >= b.x - 0 && c[0] < b.x + b.w && c[1] >= b.y - 1 && c[1] <= b.y + b.h);
    const take = (near, wall) => { let best = null, bd = 1e9; for (const c of free) { if (wall && (!c[2] || foot(c))) continue; const d = near ? Math.abs(c[0] - near[0]) + Math.abs(c[1] - near[1]) : 0; if (d < bd) { bd = d; best = c; } } if (best) free.splice(free.indexOf(best), 1); return best; };
    const solo = people.length === 1;
    people.forEach((who, k) => { const fl = flairOf(who.name, who.about, who.wears), bed = room.beds[k % room.beds.length];
      if (bed && (k < room.beds.length)) bed.cover = fl.colour;
      const by = bed ? [bed.x + Math.floor(bed.w / 2), bed.y + Math.floor(bed.h / 2)] : [r.x0, r.y0];
      if (!solo) { const c = take(by, false); if (c) F.props.push({ type: 'flairrug', room: r.id, x: c[0], y: c[1], w: 1, h: 1, rot: 0, colour: fl.colour, accent: fl.accent, walk: 1, flair: who.name }); }
      const t = take(by, true); if (t) F.props.push({ type: TASTE_PIECE[fl.taste], room: r.id, x: t[0], y: t[1], w: 1, h: 1, rot: turnOf(t, r), colour: fl.colour, accent: fl.accent, flair: who.name });
      if (fl.culture) { const c = take(by, true); if (c) F.props.push({ type: CULTURE_PIECE[fl.culture], room: r.id, x: c[0], y: c[1], w: 1, h: 1, rot: turnOf(c, r), colour: fl.colour, accent: fl.accent, flair: who.name }); }
      if (solo) { const t2 = fl.culture ? null : take(by, true); if (t2) F.props.push({ type: TASTE_PIECE[fl.second], room: r.id, x: t2[0], y: t2[1], w: 1, h: 1, rot: turnOf(t2, r), colour: fl.accent, accent: fl.colour, flair: who.name });
        // repainted: a coloured dado round the walls and a rug in the middle of the floor
        F.props.push({ type: 'flairpaint', room: r.id, x: r.x0, y: r.y0, w: r.x1 - r.x0 + 1, h: r.y1 - r.y0 + 1, rot: 0, colour: fl.colour, walk: 1, flair: who.name, gaps: doorGaps(F, r) });
        const w = Math.max(1, Math.min(3, r.x1 - r.x0 - 1)), h = Math.max(1, Math.min(2, r.y1 - r.y0 - 1));
        F.props.push({ type: 'flairrug', room: r.id, x: Math.floor((r.x0 + r.x1 + 1 - w) / 2), y: Math.floor((r.y0 + r.y1 + 1 - h) / 2), w, h, rot: 0, colour: fl.accent, accent: fl.colour, walk: 1, flair: who.name }); }
      out.push({ name: who.name, room: r.id, floor: F.f, taste: fl.taste, culture: fl.culture, shared: !solo }); }); }
  return out;
}

/** The door openings in a room's back and side walls, as cells counted along each wall (b: from the left; l and r: from
 *  the back), so the painted dado stops at them instead of running across the doorway (owner 2027-01-02). */
export function doorGaps(F, r) {
  const out = [];
  for (const d of F.doors || []) { const [k, a, b] = String(d.e || d.edge || d).split(','), x = +a, y = +b; if (Number.isNaN(x) || Number.isNaN(y)) continue;
    if (k === 'h' && y === r.y1 + 1 && x >= r.x0 && x <= r.x1) out.push('b' + (x - r.x0));
    if (k === 'v' && y >= r.y0 && y <= r.y1) { if (x === r.x0) out.push('l' + (r.y1 - y)); if (x === r.x1 + 1) out.push('r' + (r.y1 - y)); } }
  return out;
}

/** Pieces keep facing the camera even against a side wall: turned, the camera sees only their edge (checked 2027-01-02). */
const turnOf = () => 0;

/** The room's cells no piece stands on and no door opens onto: [x, y, beside a wall]. */
function freeCells(F, r) {
  const taken = new Set();
  for (const q of F.props || []) if (!q.walk) for (let x = q.x; x < q.x + (q.w || 1); x++) for (let y = q.y; y < q.y + (q.h || 1); y++) taken.add(x + ',' + y);
  for (const d of F.doors || []) { const [k, a, b] = String(d.e || d.edge || d).split(','), x = +a, y = +b; if (Number.isNaN(x)) continue; for (const [dx, dy] of k === 'h' ? [[0, 0], [0, -1], [0, 1], [0, -2]] : [[0, 0], [-1, 0], [1, 0], [-2, 0]]) taken.add((x + dx) + ',' + (y + dy)); }
  const out = []; for (let x = r.x0; x <= r.x1; x++) for (let y = r.y0; y <= r.y1; y++) if (!taken.has(x + ',' + y)) out.push([x, y, x === r.x0 || x === r.x1 || y === r.y1]);   // the front wall is the one the camera looks through: nothing stands against it
  return out;
}

/** The pieces members bring, for interior3d's makers. */
export function flairPieces({ box, cyl, plain }) {
  const G = () => new THREE.Group(), C = (o, k = 'colour', f = 0x8e3b46) => plain(o?.p?.[k] ?? f, { rough: .95 });
  const wood = plain(0x6b4a30, { rough: .85 }), dark = plain(0x3a2a20, { rough: .9 }), metal = plain(0xb8bcc4, { metal: .7, rough: .35 }), paper = plain(0xe8dcc0, { rough: 1 });
  return {
    flairrug: (w, d, o) => { const g = G(); box(w * .92, .02, d * .9, C(o), 0, .012, 0, g); box(w * .72, .022, d * .66, C(o, 'accent', 0xd8c8a0), 0, .016, 0, g); box(w * .5, .024, d * .4, C(o), 0, .02, 0, g); return g; },
    flairpaint: (w, d, o) => { const g = G(), m = C(o), H = 1.1, t = .03, n = .11;   // a painted dado on the room's back and side walls, inside the wall faces, below the line the camera keeps
      const rail = plain(0xf0e6d0, { rough: .8 });
      // each wall is painted in runs between its doorways (gaps: b<n> back, l<n>/r<n> sides, cells from the left or back)
      const gaps = new Set(o?.p?.gaps || []), runs = (side, n0, len) => { const out = []; let at = null; for (let i = 0; i <= len; i++) { const open = i < len && !gaps.has(side + i); if (open && at === null) at = i; if (!open && at !== null) { out.push([at, i]); at = null; } } return out.map(([a, b]) => [a === 0 ? n0 : a, b === len ? len - n0 : b]); };
      for (const [a, b] of runs('b', n, w)) { const L = b - a, cx = -w / 2 + (a + b) / 2; box(L, H, t, m, cx, H / 2 + .02, -d / 2 + n, g); box(L, .05, t * 1.8, rail, cx, H + .04, -d / 2 + n + .01, g); }
      for (const sx of [-1, 1]) for (const [a, b] of runs(sx < 0 ? 'l' : 'r', n, d)) { const L = b - a, cz = -d / 2 + (a + b) / 2; box(t, H, L, m, sx * (w / 2 - n), H / 2 + .02, cz, g); box(t * 1.8, .05, L, rail, sx * (w / 2 - n - .01), H + .04, cz, g); }
      return g; },
    flairbooks: (w, d, o) => { const g = G(); box(.62, 1.1, .3, wood, 0, .55, -.2, g); for (const y of [.3, .62, .94]) { box(.58, .03, .28, dark, 0, y - .14, -.2, g); for (let i = 0; i < 6; i++) box(.07, .24 - (i % 3) * .03, .2, i % 2 ? C(o) : C(o, 'accent'), -.22 + i * .09, y - .02, -.2, g); } box(.2, .06, .14, paper, .12, .04, .16, g); box(.18, .05, .13, C(o), .12, .09, .16, g); return g; },
    flairarms: (w, d, o) => { const g = G(); box(.5, .06, .3, wood, 0, .03, 0, g); box(.06, 1.05, .06, wood, 0, .55, -.08, g); box(.34, .05, .05, wood, 0, .9, -.08, g);
      box(.05, .9, .02, metal, -.1, .6, 0, g); box(.16, .04, .05, dark, -.1, .22, 0, g); const sh = cyl(.2, .2, .04, C(o), .1, .55, .02, g); sh.rotation.x = Math.PI / 2; const boss = cyl(.05, .05, .06, metal, .1, .55, .05, g); boss.rotation.x = Math.PI / 2; return g; },
    flairicon: (w, d, o) => { const g = G(); box(.5, .7, .32, wood, 0, .35, 0, g); box(.52, .03, .34, C(o), 0, .71, 0, g); box(.26, .34, .03, plain(0xc8a050, { metal: .4, rough: .5 }), 0, .9, -.1, g); box(.18, .26, .02, C(o, 'accent'), 0, .9, -.08, g);
      for (const x of [-.17, .17]) { cyl(.025, .025, .12, paper, x, .78, .06, g); box(.02, .03, .02, plain(0xffc860, { emissive: 0xffa030, ei: 2 }), x, .86, .06, g); } return g; },
    flairplant: (w, d, o) => { const g = G(); cyl(.16, .12, .28, C(o), 0, .14, 0, g); const leaf = plain(0x4f8a44, { rough: .9 }), leaf2 = plain(0x3f7038, { rough: .9 });
      for (let i = 0; i < 7; i++) { const a = i * 2.4, r = .06 + (i % 3) * .05; const s = box(.08, .34 + (i % 2) * .12, .02, i % 2 ? leaf : leaf2, Math.cos(a) * r, .45, Math.sin(a) * r, g); s.rotation.set(Math.sin(a) * .4, a, Math.cos(a) * .4); } return g; },
    flairlute: (w, d, o) => { const g = G(); box(.3, .05, .3, wood, 0, .025, 0, g); box(.04, .9, .04, wood, 0, .45, -.1, g);
      const body = new THREE.Mesh(new THREE.SphereGeometry(.17, 12, 8), plain(0xa0703c, { rough: .6 })); body.scale.set(1, 1.25, .45); body.position.set(0, .42, .02); g.add(body);
      box(.05, .45, .04, dark, 0, .82, .02, g); box(.09, .08, .04, dark, 0, 1.06, .02, g); cyl(.045, .045, .02, dark, 0, .44, .08, g).rotation.x = Math.PI / 2; box(.34, .02, .2, C(o), 0, .06, .08, g); return g; },
    flairsea: (w, d, o) => { const g = G(); box(.62, .34, .4, wood, 0, .17, 0, g); box(.64, .06, .42, C(o), 0, .37, 0, g); for (const x of [-.24, .24]) box(.04, .36, .43, dark, x, .18, 0, g);
      const map = cyl(.045, .045, .5, paper, 0, .44, 0, g); map.rotation.z = Math.PI / 2; const rope = new THREE.Mesh(new THREE.TorusGeometry(.09, .025, 6, 14), plain(0xc0a070, { rough: 1 })); rope.rotation.x = Math.PI / 2; rope.position.set(.2, .43, .08); g.add(rope); return g; },
    // keepsakes of a member's people, in the materials their own holds and halls are drawn in
    flairhold: (w, d, o) => { const g = G(), stone = plain(0x4e4a4c, { rough: .85 }), pale = plain(0x9a948c, { rough: .75 }), gold = plain(0xe0b040, { metal: .65, rough: .35, emissive: 0x3a2800, ei: .6 }), iron = plain(0x3a3a42, { metal: .6, rough: .5 });
      // an ancestor stone as the holds carve them: a dark slab in a pale frame, a gabled top, a gold rune knot; a banded keg and tankard beside it
      box(.56, .14, .3, pale, -.04, .07, -.2, g); box(.46, .94, .12, stone, -.04, .61, -.22, g); for (const sx of [-1, 1]) box(.06, .94, .14, pale, -.04 + sx * .24, .61, -.22, g);
      for (const sx of [-1, 1]) { const r = box(.3, .07, .14, pale, -.04 + sx * .12, 1.13, -.22, g); r.rotation.z = -sx * .5; }
      box(.05, .46, .02, gold, -.04, .66, -.155, g); for (const y of [.5, .82]) box(.26, .04, .02, gold, -.04, y, -.155, g); const knot = box(.13, .13, .02, gold, -.04, .66, -.153, g); knot.rotation.z = Math.PI / 4; box(.07, .07, .025, stone, -.04, .66, -.15, g).rotation.z = Math.PI / 4;
      cyl(.12, .12, .3, plain(0x7a5434, { rough: .85 }), .24, .15, .14, g); for (const y of [.05, .25]) cyl(.125, .125, .03, iron, .24, y, .14, g);
      cyl(.05, .045, .11, plain(0xb8a070, { metal: .5, rough: .4 }), .24, .36, .14, g); box(.02, .07, .04, iron, .3, .36, .14, g); return g; },
    flairgrove: (w, d, o) => { const g = G(), pale = plain(0xc8b48a, { rough: .8 }), leaf = plain(0x5a8a50, { rough: .9 });   // a carved screen, a moon lantern
      for (const x of [-.24, 0, .24]) { box(.22, 1.2, .04, pale, x, .6, -.3, g); const arch = cyl(.11, .11, .04, pale, x, 1.2, -.3, g); arch.rotation.x = Math.PI / 2; box(.12, .5, .05, C(o), x, .7, -.29, g); for (let i = 0; i < 3; i++) { const l = box(.05, .12, .06, leaf, x + (i - 1) * .04, .5 + i * .22, -.27, g); l.rotation.z = (i - 1) * .5; } }
      cyl(.02, .02, .5, plain(0x6b4a30), .2, .25, .05, g); const moon = new THREE.Mesh(new THREE.SphereGeometry(.09, 12, 8), plain(0xf0ecd8, { emissive: 0xd8e0ff, ei: 1.2 })); moon.position.set(.2, .58, .05); g.add(moon); return g; },
    flairtrophy: (w, d, o) => { const g = G(), bone = plain(0xe0d4b8, { rough: .8 }), hide = plain(0x7a5a3c, { rough: 1 });   // a war banner, a tusked skull
      box(.05, 1.5, .05, dark, -.18, .75, -.2, g); box(.5, .05, .04, dark, .05, 1.42, -.2, g); box(.42, .72, .02, C(o), .05, 1.04, -.19, g); box(.3, .34, .022, hide, .05, 1.04, -.18, g);
      box(.36, .24, .3, dark, .08, .12, .04, g); const sk = new THREE.Mesh(new THREE.SphereGeometry(.1, 10, 8), bone); sk.scale.set(1, .85, 1.1); sk.position.set(.08, .33, .06); g.add(sk);
      for (const sx of [-1, 1]) { const t = cyl(.012, .03, .16, bone, .08 + sx * .07, .33, .16, g); t.rotation.set(-.9, 0, sx * .4); } return g; },
    flairpantry: (w, d, o) => { const g = G(), jar = plain(0xc8d8d0, { rough: .2, metal: .1 });   // a round-topped cupboard of jars and a cheese
      box(.6, .9, .3, wood, 0, .45, -.18, g); const top = cyl(.3, .3, .3, wood, 0, .9, -.18, g); top.rotation.x = Math.PI / 2; top.scale.set(1, 1, .5);
      for (const y of [.18, .5]) { box(.54, .03, .26, dark, 0, y - .08, -.16, g); for (let i = 0; i < 4; i++) { cyl(.05, .05, .14, jar, -.19 + i * .13, y, -.14, g); cyl(.052, .052, .03, C(o, i % 2 ? 'accent' : 'colour'), -.19 + i * .13, y + .08, -.14, g); } }
      cyl(.12, .12, .1, plain(0xe0b850, { rough: .7 }), .12, .05, .16, g); return g; },
    flairgizmo: (w, d, o) => { const g = G(), brass = plain(0xc09040, { metal: .7, rough: .35 });   // a tinkered clock on a stand, gears turning nowhere
      box(.4, .6, .3, wood, 0, .3, 0, g); box(.34, .34, .2, brass, 0, .78, 0, g); const face = cyl(.13, .13, .02, paper, 0, .8, .11, g); face.rotation.x = Math.PI / 2;
      for (const [x, y, r] of [[-.2, .95, .07], [.2, .92, .09], [.17, .68, .05]]) { const gear = cyl(r, r, .03, brass, x, y, .06, g); gear.rotation.x = Math.PI / 2; } box(.02, .09, .01, dark, 0, .84, .125, g); box(.06, .02, .01, C(o), .03, .8, .125, g); return g; },
    flairnest: (w, d, o) => { const g = G(), weave = plain(0xb08a5a, { rough: 1 });   // a deep round basket of cushions
      const rim = new THREE.Mesh(new THREE.TorusGeometry(.3, .07, 8, 18), weave); rim.rotation.x = Math.PI / 2; rim.position.y = .16; g.add(rim); cyl(.32, .28, .14, weave, 0, .07, 0, g);
      const c1 = cyl(.26, .26, .08, C(o), 0, .17, 0, g); c1.scale.set(1, 1, .9); cyl(.12, .12, .07, C(o, 'accent'), .1, .24, .05, g); return g; },
    flairhoard: (w, d, o) => { const g = G(), gold = plain(0xd8b040, { metal: .7, rough: .35 }), stone = plain(0x6a625a, { rough: .9 });   // a warm stone with a little hoard and an egg
      cyl(.3, .34, .14, stone, 0, .07, 0, g); box(.2, .03, .2, plain(0xff8030, { emissive: 0xff5010, ei: .8 }), 0, .145, 0, g);
      for (let i = 0; i < 9; i++) { const a = i * 2.2, r = .08 + (i % 3) * .06; cyl(.04, .04, .015, gold, Math.cos(a) * r, .16 + (i % 4) * .012, Math.sin(a) * r, g); }
      const egg = new THREE.Mesh(new THREE.SphereGeometry(.08, 12, 8), C(o)); egg.scale.set(1, 1.35, 1); egg.position.set(-.08, .26, -.05); g.add(egg); return g; },
    flairtools: (w, d, o) => { const g = G(); box(.56, .42, .34, wood, 0, .21, 0, g); box(.58, .04, .36, C(o), 0, .44, 0, g);
      box(.04, .04, .3, dark, -.12, .48, 0, g); box(.12, .07, .06, metal, -.12, .5, -.14, g); box(.24, .03, .05, metal, .1, .47, .06, g); box(.05, .16, .05, wood, .18, .54, -.08, g); return g; },
  };
}
