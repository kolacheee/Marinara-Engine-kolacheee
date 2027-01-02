// Members' own rooms (owner 2027-01-02, build mode design): a company member who sleeps in a room styles it to their own
// taste. Alone, they repaint it, lay a rug and bring two things of theirs; sharing, nobody repaints, but each dresses
// their own corner (their coverlet, a rug by their bed, one thing of theirs), so the room shows a bit of everyone in it.
// Tastes are read from the member's card (a scholar brings books, a soldier arms); colours from their name.
import * as THREE from 'three';
import { PROP } from './interior.js';
import { buildingRoomUseOf, buildingPieceMovable } from '@marinara-engine/shared';
import { whyNot } from './build-mode.js';
import { styleOfPeople, STYLE_OF } from './peoples-pieces.js';
import { tintModel, wallFinish } from './tint.js';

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
  // the people whose own household pieces (peoples-pieces.js) their bed and things are made as: their made figure's,
  // else the first people their card names
  const people = wears?.people && styleOfPeople(wears.people) ? wears.people : Object.keys(STYLE_OF).find((k) => new RegExp(`\\b${k}`, 'i').test(about)) ?? null;
  if (worn !== null) return { colour: worn, accent: trim !== null && trim !== worn ? trim : COLOURS[(h >>> 4) % COLOURS.length], taste, second, culture, people };
  return { culture, people, colour: COLOURS[h % COLOURS.length], accent: COLOURS[(h >>> 4) % COLOURS.length === h % COLOURS.length ? (h + 3) % COLOURS.length : (h >>> 4) % COLOURS.length], taste, second };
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
// several keepsakes to a people, one chosen by each member, so no two dwarves dress their room alike (owner 2027-01-02)
const CULTURE_PIECE = { hold: ['flairhold', 'flairaxes', 'flairanvil'], grove: ['flairgrove', 'flairharp', 'flairsapling'], trophy: ['flairtrophy', 'flairdrum', 'flairtotem'], pantry: ['flairpantry', 'flairgarden'], gizmo: ['flairgizmo', 'flairorrery'], nest: ['flairnest', 'flairperch'], hoard: ['flairhoard', 'flairbask'] };
/** What build mode calls a member's pieces. */
export const FLAIR_LABELS = { flairrug: 'Rug', flairpaint: 'Painted wall', flairbooks: 'Bookcase', flairarms: 'Weapon stand', flairicon: 'Shrine', flairplant: 'Potted plant', flairlute: 'Lute on a stand', flairsea: 'Sea chest', flairtools: 'Tool chest', flairhold: 'Ancestor stone', flairgrove: 'Carved screen', flairtrophy: 'War banner', flairpantry: 'Pantry cupboard', flairgizmo: 'Tinkered clock', flairnest: 'Cushion basket', flairhoard: 'Warm stone hoard', flairaxes: 'Crossed axes and shield', flairanvil: 'Keepsake anvil', flairharp: 'Harp', flairsapling: 'Silver sapling', flairdrum: 'War drum', flairtotem: 'Carved totem', flairgarden: 'Herb box', flairorrery: 'Brass orrery', flairperch: 'Climbing post', flairbask: 'Basking stone' };
/** Everyday pieces a member may bring made in their own people's style (the set must have them: peoples-pieces.js). */
const OWN_PIECES = ['chest', 'candlestand', 'shelf'];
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
  // real bedrooms first (a pallet in the goods room is a last resort), then the ones that sleep the most
  const proper = (r) => (r.use ? r.use === 'bedroom' : buildingRoomUseOf(r.t) === 'bedroom') ? 1 : 0, sleeps = (beds) => beds.reduce((n, b) => n + (PROP[b.type]?.sleeps || 1), 0);
  bedrooms.sort((a, b) => proper(b.r) - proper(a.r) || sleeps(b.beds) - sleeps(a.beds) || a.F.f - b.F.f || a.r.id - b.r.id);
  if (!bedrooms.length) return out;
  rooms.forEach((group, i) => { const at = bedrooms[i % bedrooms.length]; (at.people ??= []).push(...group); });
  for (const room of bedrooms) { if (!room.people?.length) continue;
    const { F, r } = room, people = room.people, free = freeCells(F, r);
    // a thing of theirs goes against a wall near their bed, never in the walk at the bed's foot; a rug may lie anywhere free
    const foot = (c) => room.beds.some((b) => c[0] >= b.x - 0 && c[0] < b.x + b.w && c[1] >= b.y - 1 && c[1] <= b.y + b.h);
    const pick = (near, wall) => { let best = null, bd = 1e9; for (const c of free) { if (wall && (!c[2] || foot(c))) continue; const d = near ? Math.abs(c[0] - near[0]) + Math.abs(c[1] - near[1]) : 0; if (d < bd) { bd = d; best = c; } } return best; };
    // owner 2027-01-02: members rearrange what was there before them, and move an old piece out to another room to make
    // space rather than go without; their own beds, fixtures and others' things stay put
    const keeps = (q) => (/^(?:chest|coffer)$/.test(q.type) ? 1 : 0);
    const evict = (near) => { const cand = (F.props || []).filter((q) => q.room === r.id && !q.walk && !q.flair && !q.fresh && !SLEEPS(q.type) && buildingPieceMovable(q.type) && (q.w || 1) * (q.h || 1) <= 2 && (q.x === r.x0 || q.x + (q.w || 1) - 1 === r.x1 || q.y + (q.h || 1) - 1 === r.y1))
        .sort((a, b) => keeps(a) - keeps(b) || (Math.abs(b.x - near[0]) + Math.abs(b.y - near[1])) - (Math.abs(a.x - near[0]) + Math.abs(a.y - near[1])));   // a chest by the bed is theirs to keep; the farthest old piece goes first
      for (const q of cand) { const to = elsewhere(F, r, q); if (!to) continue; const was = []; for (let x = q.x; x < q.x + (q.w || 1); x++) for (let y = q.y; y < q.y + (q.h || 1); y++) was.push([x, y, x === r.x0 || x === r.x1 || y === r.y1]);
        Object.assign(q, to); free.push(...was.filter((c) => !foot(c))); moved.push({ type: q.type, to: to.room }); return true; }
      return false; };
    const take = (near, wall) => { let best = pick(near, wall); if (!best && wall && near && evict(near)) best = pick(near, wall); if (best) free.splice(free.indexOf(best), 1); return best; };
    // a chest or coffer across the room is carried over to a wall beside their bed
    const tidy = (bed, by) => { if (!bed) return; const box = (F.props || []).find((q) => q.room === r.id && !q.flair && /^(?:chest|coffer)$/.test(q.type) && Math.abs(q.x - by[0]) + Math.abs(q.y - by[1]) > 3); if (!box) return;
      const c = pick(by, true); if (!c || Math.abs(c[0] - by[0]) + Math.abs(c[1] - by[1]) >= Math.abs(box.x - by[0]) + Math.abs(box.y - by[1])) return; free.splice(free.indexOf(c), 1); free.push([box.x, box.y, box.x === r.x0 || box.x === r.x1 || box.y === r.y1]); box.x = c[0]; box.y = c[1]; moved.push({ type: box.type, to: r.id }); };
    const moved = [];
    const solo = people.length === 1;
    people.forEach((who, k) => { const fl = flairOf(who.name, who.about, who.wears), bed = room.beds[k % room.beds.length];
      const style = (hash(who.name) >>> 16) % 3;   // which version of their people's pieces, theirs alone
      if (bed && (k < room.beds.length)) { bed.cover = fl.colour; if (fl.people) Object.assign(bed, { people: fl.people, style }); }
      const by = bed ? [bed.x + Math.floor(bed.w / 2), bed.y + Math.floor(bed.h / 2)] : [r.x0, r.y0]; if (k < room.beds.length) tidy(bed, by);
      if (!solo) { const c = take(by, false); if (c) F.props.push({ type: 'flairrug', room: r.id, x: c[0], y: c[1], w: 1, h: 1, rot: 0, colour: fl.colour, accent: fl.accent, walk: 1, flair: who.name }); }
      const t = take(by, true); if (t) F.props.push({ type: TASTE_PIECE[fl.taste], room: r.id, x: t[0], y: t[1], w: 1, h: 1, rot: turnOf(t, r), colour: fl.colour, accent: fl.accent, flair: who.name });
      // one thing of their people's: a keepsake, or a chest, candle stand or shelf made as their people make them
      const pool = [...(fl.culture ? CULTURE_PIECE[fl.culture] : []), ...(fl.people ? OWN_PIECES : [])];
      if (pool.length) { const c = take(by, true), kind = pool[(hash(who.name) >>> 12) % pool.length]; if (c) F.props.push({ type: kind, ...(OWN_PIECES.includes(kind) ? { people: fl.people, style } : {}), room: r.id, x: c[0], y: c[1], w: 1, h: 1, rot: turnOf(c, r), colour: fl.colour, accent: fl.accent, flair: who.name }); }
      if (solo) { const t2 = pool.length ? null : take(by, true); if (t2) F.props.push({ type: TASTE_PIECE[fl.second], room: r.id, x: t2[0], y: t2[1], w: 1, h: 1, rot: turnOf(t2, r), colour: fl.accent, accent: fl.colour, flair: who.name });
        // repainted: a coloured dado round the walls and a rug in the middle of the floor
        F.props.push({ type: 'flairpaint', room: r.id, x: r.x0, y: r.y0, w: r.x1 - r.x0 + 1, h: r.y1 - r.y0 + 1, rot: 0, colour: fl.colour, walk: 1, flair: who.name, gaps: doorGaps(F, r) });
        const w = Math.max(1, Math.min(3, r.x1 - r.x0 - 1)), h = Math.max(1, Math.min(2, r.y1 - r.y0 - 1));
        F.props.push({ type: 'flairrug', room: r.id, x: Math.floor((r.x0 + r.x1 + 1 - w) / 2), y: Math.floor((r.y0 + r.y1 + 1 - h) / 2), w, h, rot: 0, colour: fl.accent, accent: fl.colour, walk: 1, flair: who.name }); }
      out.push({ name: who.name, room: r.id, floor: F.f, taste: fl.taste, culture: fl.culture, moved: moved.slice(), shared: !solo }); }); }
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

/** The cells of a room's back and side walls that hold a window, in doorGaps' terms (b<n>, l<n>, r<n>). */
export function windowGaps(F, r, pl) {
  const rows = pl?.Di ?? 0, Wi = pl?.Wi ?? 0;
  return doorGaps({ doors: (F.windows || []).map((w) => ({ e: w.e ? w.e : w.side === 'f' ? `h,${w.i},0` : w.side === 'b' ? `h,${w.i},${rows}` : w.side === 'l' ? `v,0,${w.i}` : `v,${Wi},${w.i}` })) }, r);
}

/** Pieces keep facing the camera even against a side wall: turned, the camera sees only their edge (checked 2027-01-02). */
const turnOf = () => 0;

/** Where an old piece can go in another room of the floor: against a wall of the nearest room it fits in, or null. */
function elsewhere(F, from, q) {
  const rooms = (F.rooms || []).filter((o) => o !== from && !/passage|lobby|yard/.test(o.t || '')).sort((a, b) => Math.abs(a.x0 - from.x0) + Math.abs(a.y0 - from.y0) - (Math.abs(b.x0 - from.x0) + Math.abs(b.y0 - from.y0)));
  for (const o of rooms) for (let y = o.y1; y >= o.y0; y--) for (let x = o.x0; x <= o.x1; x++) { const wall = x === o.x0 || x + (q.w || 1) - 1 === o.x1 || y + (q.h || 1) - 1 === o.y1; if (wall && !whyNot(F, q, x, y)) return { x, y, room: o.id }; }
  return null;
}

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
  const BUILD_PAINT = (w, d, o) => pieces._flairpaint(w, d, o);
  const pieces = {
    flairrug: (w, d, o) => { const g = G(); box(w * .92, .02, d * .9, C(o), 0, .012, 0, g); box(w * .72, .022, d * .66, C(o, 'accent', 0xd8c8a0), 0, .016, 0, g); box(w * .5, .024, d * .4, C(o), 0, .02, 0, g); return g; },
    flairpaint: (w, d, o) => BUILD_PAINT(w, d, o),
    _flairpaint: (w, d, o) => { const g = G(), m = C(o), H = 1.1, t = .03, n = .11;   // a painted dado on the room's back and side walls, inside the wall faces, below the line the camera keeps
      const rail = plain(0xf0e6d0, { rough: .8 });
      // a wall finish the player chose (plaster, wallpaper, panelling, brick, tiles) is drawn on it in the paint's colour
      const fin = wallFinish(o?.p?.finish), M = (L, h = H) => { if (!fin) return m; const tx = fin.clone(); tx.needsUpdate = true; tx.repeat.set(L, h); const q = m.clone(); q.map = tx; return q; };
      // each wall is painted in runs between its doorways (gaps: b<n> back, l<n>/r<n> sides, cells from the left or back)
      const gaps = new Set(o?.p?.gaps || []), runs = (side, n0, len) => { const out = []; let at = null; for (let i = 0; i <= len; i++) { const open = i < len && !gaps.has(side + i); if (open && at === null) at = i; if (!open && at !== null) { out.push([at, i]); at = null; } } return out.map(([a, b]) => [a === 0 ? n0 : a, b === len ? len - n0 : b]); };
      // a room the player painted is covered up to the ceiling, below its windows only up to the sill (playtest
      // 2027-01-02: a chosen wallpaper showed only as a low strip); a member's own paint stays a dado with a rail
      if (o?.p?.full) { const HF = 2.24, SILL = .86, win = new Set(o.p.win || []);
        const pieces = (side, a, b) => { const out = []; let s0 = a; for (let i = Math.floor(a); i < Math.ceil(b); i++) { const lo = Math.max(a, i), hi = Math.min(b, i + 1), wi = win.has(side + i); if (!wi) continue; if (lo > s0) out.push([s0, lo, HF]); out.push([lo, hi, SILL]); s0 = hi; } if (b > s0) out.push([s0, b, HF]); return out; };
        for (const [a0, b0] of runs('b', n, w)) for (const [a, b, h] of pieces('b', a0, b0)) { const L = b - a; box(L, h, t, M(L, h), -w / 2 + (a + b) / 2, h / 2 + .02, -d / 2 + n, g); }
        for (const sx of [-1, 1]) for (const [a0, b0] of runs(sx < 0 ? 'l' : 'r', n, d)) for (const [a, b, h] of pieces(sx < 0 ? 'l' : 'r', a0, b0)) { const L = b - a; box(t, h, L, M(L, h), sx * (w / 2 - n), h / 2 + .02, -d / 2 + (a + b) / 2, g); }
        return g; }
      for (const [a, b] of runs('b', n, w)) { const L = b - a, cx = -w / 2 + (a + b) / 2; box(L, H, t, M(L), cx, H / 2 + .02, -d / 2 + n, g); box(L, .05, t * 1.8, rail, cx, H + .04, -d / 2 + n + .01, g); }
      for (const sx of [-1, 1]) for (const [a, b] of runs(sx < 0 ? 'l' : 'r', n, d)) { const L = b - a, cz = -d / 2 + (a + b) / 2; box(t, H, L, M(L), sx * (w / 2 - n), H / 2 + .02, cz, g); box(t * 1.8, .05, L, rail, sx * (w / 2 - n - .01), H + .04, cz, g); }
      return g; },
    flairbooks: (w, d, o) => { const g = G(); box(.66, 1.12, .03, wood, 0, .56, -.34, g); for (const sx of [-1, 1]) box(.04, 1.12, .3, wood, sx * .31, .56, -.2, g); box(.66, .04, .3, wood, 0, 1.12, -.2, g);   // an open case: back, sides, shelves of coloured spines
      for (const y of [.3, .62, .94]) { box(.58, .03, .28, dark, 0, y - .14, -.2, g); for (let i = 0; i < 6; i++) box(.07, .24 - (i % 3) * .03, .2, i % 2 ? C(o) : C(o, 'accent'), -.22 + i * .09, y - .02 - (i % 3) * .015, -.16, g); } box(.2, .06, .14, paper, .12, .04, .16, g); box(.18, .05, .13, C(o), .12, .09, .16, g); return g; },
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
    // step 3: the paint and floor the player chose for a whole room (drawn from the room record, never saved as pieces)
    roompaint: (w, d, o) => BUILD_PAINT(w, d, o),
    roomfloor: (w, d, o) => { const g = G(), kind = o?.p?.floor, n = .06, W = w - 2 * n, D = d - 2 * n;
      const tone = (c, k = .9) => plain(c, { rough: k });
      if (kind === 'boards') { const a = tone(0x8a6240), b = tone(0x7a5436); for (let i = 0, k = Math.max(1, Math.round(W / .3)); i < k; i++) box(W / k - .01, .01, D, i % 2 ? a : b, -W / 2 + (i + .5) * W / k, .005, 0, g); }
      else if (kind === 'flagstone' || kind === 'tile') { const cols = kind === 'tile' ? [0xb85a3a, 0xe0d4bc] : [0x8a8680, 0x9a948a, 0x7e7a76], s2 = kind === 'tile' ? .5 : 1;
        for (let x = 0; x < W / s2 - 1e-6; x++) for (let z = 0; z < D / s2 - 1e-6; z++) { const sw = Math.min(s2, W - x * s2), sd = Math.min(s2, D - z * s2); box(sw - .02, .01, sd - .02, tone(cols[kind === 'tile' ? (x + z) % 2 : (x * 7 + z * 3) % 3], .85), -W / 2 + x * s2 + sw / 2, .005, -D / 2 + z * s2 + sd / 2, g); } }
      else if (kind === 'carpet') { box(W, .01, D, C(o, 'accent', 0x7a2f2f), 0, .005, 0, g); box(W - .24, .012, D - .24, C(o, 'colour', 0xa04040), 0, .006, 0, g); }
      else { box(W, .008, D, tone(0xc8b070, 1), 0, .004, 0, g); for (let i = 0; i < Math.round(W * D * 6); i++) { const r = ((i * 9301 + 49297) % 233280) / 233280, q = ((i * 4253 + 1931) % 1000) / 1000; box(.18, .012, .02, tone(i % 2 ? 0xa08850 : 0xd8c080, 1), -W / 2 + r * W, .006, -D / 2 + q * D, g).rotation.y = r * 3; } }
      return o?.p?.tint ? tintModel(g, o.p.tint) : g; },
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
    flairaxes: (w, d, o) => { const g = G(), iron = plain(0x5a5a62, { metal: .7, rough: .4 }), gold = plain(0xd0a040, { metal: .6, rough: .4 }), stone = plain(0x6a6462, { rough: .9 });   // a round shield and two crossed axes on a stone plinth
      box(.5, .16, .28, stone, 0, .08, -.2, g); box(.08, .9, .08, plain(0x4a3a2c), 0, .6, -.24, g); const sh = cyl(.26, .26, .05, C(o), 0, .78, -.19, g); sh.rotation.x = Math.PI / 2; const rim = new THREE.Mesh(new THREE.TorusGeometry(.26, .025, 6, 20), iron); rim.position.set(0, .78, -.16); g.add(rim); cyl(.06, .06, .06, gold, 0, .78, -.15, g).rotation.x = Math.PI / 2;
      for (const sx of [-1, 1]) { const a = G(); box(.04, .95, .04, plain(0x6b4a30), 0, 0, 0, a); box(.22, .1, .03, metal, -sx * .11, .4, 0, a); box(.07, .3, .03, metal, -sx * .23, .4, 0, a); a.position.set(0, .72, -.27); a.rotation.z = sx * .62; g.add(a); } return g; },
    flairanvil: (w, d, o) => { const g = G(), iron = plain(0x3e3e46, { metal: .7, rough: .35 }), stone = plain(0x7a7470, { rough: .9 });   // a small anvil kept from the family forge, a hammer on it, a banner behind
      box(.36, .34, .3, stone, 0, .17, 0, g); box(.3, .1, .14, iron, 0, .39, 0, g); box(.12, .08, .12, iron, 0, .3, 0, g); const horn = cyl(.02, .06, .14, iron, .2, .4, 0, g); horn.rotation.z = Math.PI / 2;
      box(.2, .04, .04, plain(0x6b4a30), -.02, .46, .03, g); box(.06, .06, .08, iron, -.11, .46, .03, g); box(.34, .5, .02, C(o), 0, .8, -.2, g); box(.36, .03, .03, plain(0xd0a040, { metal: .6 }), 0, 1.06, -.2, g); return g; },
    flairharp: (w, d, o) => { const g = G(), pale = plain(0xd8c49a, { rough: .6 }), str = plain(0xf0e8d0, { metal: .4, rough: .3 });   // a tall curved harp
      box(.34, .06, .22, pale, 0, .03, 0, g); box(.05, 1.0, .05, pale, -.12, .53, 0, g); const arm = cyl(.03, .03, .4, pale, .02, 1.02, 0, g); arm.rotation.z = 1.2; const neck = cyl(.035, .05, .9, C(o), .12, .56, 0, g); neck.rotation.z = -.2;
      for (let i = 0; i < 6; i++) box(.006, .75 - i * .09, .006, str, -.08 + i * .035, .5 + i * .04, 0, g); return g; },
    flairsapling: (w, d, o) => { const g = G(), bark = plain(0xc8c8c0, { rough: .6 }), leaf = plain(0xb8d0c0, { rough: .7, emissive: 0x304838, ei: .4 });   // a pale-barked sapling in a carved pot
      cyl(.16, .12, .24, C(o), 0, .12, 0, g); cyl(.025, .035, .7, bark, 0, .58, 0, g); for (let i = 0; i < 9; i++) { const a = i * 2.3, y = .72 + (i % 3) * .14, r = .1 + (i % 2) * .06; const l = box(.12, .02, .06, leaf, Math.cos(a) * r, y, Math.sin(a) * r, g); l.rotation.y = a; } return g; },
    flairdrum: (w, d, o) => { const g = G(), hide = plain(0xd8c09a, { rough: 1 }), bone = plain(0xe8dcc0, { rough: .8 });   // a hide war drum, two bone beaters
      cyl(.24, .2, .4, C(o), 0, .22, 0, g); cyl(.245, .245, .02, hide, 0, .43, 0, g); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, l = box(.015, .4, .015, dark, Math.cos(a) * .22, .22, Math.sin(a) * .22, g); l.rotation.x = Math.sin(a) * .1; }
      for (const sx of [-1, 1]) { const b = cyl(.015, .02, .34, bone, sx * .07, .47, .12, g); b.rotation.set(Math.PI / 2 - .2, 0, sx * .3); } return g; },
    flairtotem: (w, d, o) => { const g = G(), wood2 = plain(0x7a5434, { rough: .9 }), bone = plain(0xe0d4b8, { rough: .8 });   // a carved pole with faces, tusks and a painted band
      box(.34, .1, .34, dark, 0, .05, -.1, g); for (let i = 0; i < 3; i++) { const y = .3 + i * .36; box(.24, .32, .22, i === 1 ? C(o) : wood2, 0, y, -.1, g); box(.14, .04, .02, dark, 0, y + .05, .01, g); for (const sx of [-1, 1]) box(.04, .04, .02, bone, sx * .06, y + .09, .01, g); }
      for (const sx of [-1, 1]) { const t = cyl(.01, .03, .16, bone, sx * .1, .3, .03, g); t.rotation.set(-.4, 0, sx * .5); } return g; },
    flairgarden: (w, d, o) => { const g = G(), soil = plain(0x4a3424, { rough: 1 }), leaf = plain(0x5a9a48, { rough: .9 });   // a box of herbs and a watering can
      box(.6, .26, .32, C(o), 0, .13, -.1, g); box(.54, .04, .26, soil, 0, .26, -.1, g); for (let i = 0; i < 6; i++) { const l = box(.05, .16 + (i % 3) * .05, .02, leaf, -.22 + i * .09, .34, -.1 + (i % 2) * .06, g); l.rotation.y = i; }
      cyl(.07, .08, .14, metal, .2, .07, .16, g); const sp = cyl(.012, .02, .14, metal, .3, .12, .16, g); sp.rotation.z = -1; return g; },
    flairorrery: (w, d, o) => { const g = G(), brass = plain(0xc09040, { metal: .7, rough: .35 });   // brass spheres on arms over a little table
      box(.4, .5, .3, wood, 0, .25, 0, g); cyl(.02, .02, .3, brass, 0, .65, 0, g); const sun = new THREE.Mesh(new THREE.SphereGeometry(.06, 12, 8), plain(0xffd060, { emissive: 0xffa020, ei: 1 })); sun.position.set(0, .82, 0); g.add(sun);
      for (const [r, a, c] of [[.16, .4, 'colour'], [.24, 2.3, 'accent'], [.3, 4.4, 'colour']]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(r, .006, 4, 24), brass); ring.rotation.x = Math.PI / 2; ring.position.y = .8; g.add(ring); const pl = new THREE.Mesh(new THREE.SphereGeometry(.035, 8, 6), C(o, c)); pl.position.set(Math.cos(a) * r, .8, Math.sin(a) * r); g.add(pl); } return g; },
    flairperch: (w, d, o) => { const g = G(), rope = plain(0xc0a070, { rough: 1 });   // a rope-wound climbing post: a carpeted base, two perches at two heights, a dangling toy
      box(.62, .06, .5, C(o, 'accent'), 0, .03, 0, g); cyl(.06, .06, 1.1, rope, -.14, .6, -.06, g); cyl(.05, .05, .6, rope, .16, .35, .06, g);
      box(.36, .05, .3, wood, -.1, 1.15, -.06, g); box(.34, .05, .28, C(o), -.1, 1.19, -.06, g); box(.3, .05, .26, wood, .14, .66, .06, g); box(.28, .05, .24, C(o), .14, .7, .06, g);
      box(.005, .16, .005, rope, .2, 1.06, -.04, g); const toy = new THREE.Mesh(new THREE.SphereGeometry(.04, 8, 6), C(o, 'accent')); toy.position.set(.2, .97, -.04); g.add(toy); return g; },
    flairbask: (w, d, o) => { const g = G(), stone = plain(0x9a8a72, { rough: .9 }), stone2 = plain(0x7a6a5a, { rough: .9 });   // a broad flat basking stone under a hooded lamp that glows on it
      cyl(.4, .44, .1, stone2, 0, .05, .02, g); cyl(.34, .38, .08, stone, .02, .13, .02, g); box(.36, .012, .3, plain(0xffa050, { emissive: 0xff7020, ei: .35 }), .02, .175, .02, g);
      box(.04, 1.1, .04, dark, -.3, .55, -.3, g); box(.04, .04, .36, dark, -.3, 1.1, -.14, g); box(.32, .04, .04, dark, -.14, 1.1, .02, g);
      const hood = cyl(.05, .16, .14, C(o), .02, 1.0, .02, g); void hood; const bulb = new THREE.Mesh(new THREE.SphereGeometry(.06, 10, 8), plain(0xffd080, { emissive: 0xff9030, ei: 2 })); bulb.position.set(.02, .92, .02); g.add(bulb); return g; },
    flairtools: (w, d, o) => { const g = G(); box(.56, .42, .34, wood, 0, .21, 0, g); box(.58, .04, .36, C(o), 0, .44, 0, g);
      box(.04, .04, .3, dark, -.12, .48, 0, g); box(.12, .07, .06, metal, -.12, .5, -.14, g); box(.24, .03, .05, metal, .1, .47, .06, g); box(.05, .16, .05, wood, .18, .54, -.08, g); return g; },
  };
  const { _flairpaint, ...made } = pieces; void _flairpaint;
  return made;
}
