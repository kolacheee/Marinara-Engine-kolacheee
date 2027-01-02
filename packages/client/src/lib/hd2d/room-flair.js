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
export function flairOf(name, about = '') {
  const h = hash(name), found = TASTES.find(([, re]) => re.test(about));
  const taste = found ? found[0] : TASTES[h % TASTES.length][0];
  const second = TASTES[(TASTES.findIndex(([t]) => t === taste) + 1 + (h >>> 8) % (TASTES.length - 1)) % TASTES.length][0];
  return { colour: COLOURS[h % COLOURS.length], accent: COLOURS[(h >>> 4) % COLOURS.length === h % COLOURS.length ? (h + 3) % COLOURS.length : (h >>> 4) % COLOURS.length], taste, second };
}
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
    people.forEach((who, k) => { const fl = flairOf(who.name, who.about), bed = room.beds[k % room.beds.length];
      if (bed && (k < room.beds.length)) bed.cover = fl.colour;
      const by = bed ? [bed.x + Math.floor(bed.w / 2), bed.y + Math.floor(bed.h / 2)] : [r.x0, r.y0];
      if (!solo) { const c = take(by, false); if (c) F.props.push({ type: 'flairrug', room: r.id, x: c[0], y: c[1], w: 1, h: 1, rot: 0, colour: fl.colour, accent: fl.accent, walk: 1, flair: who.name }); }
      const t = take(by, true); if (t) F.props.push({ type: TASTE_PIECE[fl.taste], room: r.id, x: t[0], y: t[1], w: 1, h: 1, rot: 0, colour: fl.colour, accent: fl.accent, flair: who.name });
      if (solo) { const t2 = take(by, true); if (t2) F.props.push({ type: TASTE_PIECE[fl.second], room: r.id, x: t2[0], y: t2[1], w: 1, h: 1, rot: 0, colour: fl.accent, accent: fl.colour, flair: who.name });
        // repainted: a coloured dado round the walls and a rug in the middle of the floor
        F.props.push({ type: 'flairpaint', room: r.id, x: r.x0, y: r.y0, w: r.x1 - r.x0 + 1, h: r.y1 - r.y0 + 1, rot: 0, colour: fl.colour, walk: 1, flair: who.name });
        const w = Math.max(1, Math.min(3, r.x1 - r.x0 - 1)), h = Math.max(1, Math.min(2, r.y1 - r.y0 - 1));
        F.props.push({ type: 'flairrug', room: r.id, x: Math.floor((r.x0 + r.x1 + 1 - w) / 2), y: Math.floor((r.y0 + r.y1 + 1 - h) / 2), w, h, rot: 0, colour: fl.accent, accent: fl.colour, walk: 1, flair: who.name }); }
      out.push({ name: who.name, room: r.id, floor: F.f, taste: fl.taste, shared: !solo }); }); }
  return out;
}

/** The room's cells no piece stands on and no door opens onto: [x, y, beside a wall]. */
function freeCells(F, r) {
  const taken = new Set();
  for (const q of F.props || []) if (!q.walk) for (let x = q.x; x < q.x + (q.w || 1); x++) for (let y = q.y; y < q.y + (q.h || 1); y++) taken.add(x + ',' + y);
  for (const d of F.doors || []) { const [k, a, b] = String(d.e || d.edge || d).split(','), x = +a, y = +b; if (Number.isNaN(x)) continue; for (const [dx, dy] of k === 'h' ? [[0, 0], [0, -1], [0, 1], [0, -2]] : [[0, 0], [-1, 0], [1, 0], [-2, 0]]) taken.add((x + dx) + ',' + (y + dy)); }
  const out = []; for (let x = r.x0; x <= r.x1; x++) for (let y = r.y0; y <= r.y1; y++) if (!taken.has(x + ',' + y)) out.push([x, y, x === r.x0 || x === r.x1 || y === r.y0 || y === r.y1]);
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
      box(w - 2 * n, H, t, m, 0, H / 2 + .02, -d / 2 + n, g); box(w - 2 * n, .05, t * 1.8, rail, 0, H + .04, -d / 2 + n + .01, g);
      for (const sx of [-1, 1]) { box(t, H, d - 2 * n, m, sx * (w / 2 - n), H / 2 + .02, 0, g); box(t * 1.8, .05, d - 2 * n, rail, sx * (w / 2 - n - .01), H + .04, 0, g); } return g; },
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
    flairtools: (w, d, o) => { const g = G(); box(.56, .42, .34, wood, 0, .21, 0, g); box(.58, .04, .36, C(o), 0, .44, 0, g);
      box(.04, .04, .3, dark, -.12, .48, 0, g); box(.12, .07, .06, metal, -.12, .5, -.14, g); box(.24, .03, .05, metal, .1, .47, .06, g); box(.05, .16, .05, wood, .18, .54, -.08, g); return g; },
  };
}
