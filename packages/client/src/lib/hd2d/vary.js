// @ts-nocheck
// Seeded variation for hand-drawn plans (civic buildings and venues): loose stock dropped or swapped, furniture of one
// footprint trading places in a room, and the whole plan mirrored on every other seed when its street doors allow.
import { rngOf } from './interior.js';

const LOOSE = new Set(['barrel', 'crate', 'sack', 'basket', 'chest', 'coffer', 'stool', 'bale', 'bucket', 'tub', 'woodpile', 'candlestand', 'timber', 'staves', 'cart']);
const LIKE = { barrel: ['barrel', 'crate', 'sack'], crate: ['crate', 'barrel', 'sack'], sack: ['sack', 'crate', 'basket'], chest: ['chest', 'coffer'], coffer: ['coffer', 'chest'], basket: ['basket', 'sack'], bucket: ['bucket', 'tub'] };
// a hand-drawn plan mirrored left for right: rooms, doors, windows, props and the stair. Only when its street doors sit
// symmetrically, so the door the town draws outside (from seed 1) is still a door inside. (QC eastern panel 2026-12-30: the
// temple, yamen and courtyard houses were one plan at every seed.)
function mirror(pl) {
  const Wi = pl.Wi; if (!Wi || pl.yard) return false;
  const st = (pl.floors || []).flatMap((F) => (F.doors || []).filter((d) => d.street && d.e && d.e[0] === 'h').map((d) => d.x)).sort((a, b) => a - b), ms = st.map((x) => Wi - 1 - x).sort((a, b) => a - b);
  if (!st.length || ms.some((x) => !st.some((y) => Math.abs(x - y) <= 1))) return false;   // (a door pair either side of the middle may land a cell over)
  const mx = (x, w = 1) => Wi - x - w, pair = (c) => Array.isArray(c) && c.length === 2 && typeof c[0] === 'number' ? [Wi - 1 - c[0], c[1]] : c, pairs = (a) => Array.isArray(a) ? a.map(pair) : a;
  const flipRot = (r) => r === 1 ? 3 : r === 3 ? 1 : r;
  for (const F of pl.floors || []) {
    for (const q of F.rooms || []) { const x0 = Wi - 1 - q.x1, x1 = Wi - 1 - q.x0; q.x0 = x0; q.x1 = x1; }
    for (const d of F.doors || []) { if (!d.e) continue; const [k, a, b] = d.e.split(','), x = k === 'v' ? Wi - +a : Wi - 1 - +a; d.e = `${k},${x},${b}`; if (typeof d.x === 'number') d.x = k === 'v' ? x : x; if (d.p) d.p = pair(d.p); if (d.q) d.q = pair(d.q); }
    for (const w of F.windows || []) { if (w.side === 'l') w.side = 'r'; else if (w.side === 'r') w.side = 'l'; else w.i = Wi - 1 - w.i; }
    for (const p of F.props || []) { p.x = mx(p.x, p.w || 1); p.rot = flipRot(p.rot); if (p.front) p.front = pairs(p.front); }
    if (F.stair) for (const k of Object.keys(F.stair)) if (Array.isArray(F.stair[k])) F.stair[k] = pairs(F.stair[k]); }
  if (pl.core && pl.core.cells) pl.core.cells = pairs(pl.core.cells); if (typeof pl.doorX === 'number') pl.doorX = Wi - 1 - pl.doorX;
  if (pl.zone) { const z = pl.zone; pl.zone = (f, x, y) => z(f, Wi - 1 - x, y); }
  return true;
}
export function vary(pl, seed) {
  if (!seed || seed === 1) return;   // seed 1 is the plan as drawn (the town draws outsides from it)
  const r = rngOf(seed * 7907 + 3); r(); r();
  if (seed % 2 === 1) mirror(pl);   // every other seed, so neighbouring seeds always differ
  for (const F of [...(pl.floors || []), ...(pl.yard ? [pl.yard] : [])]) {
    // a table and the seats round it are one set: none of them is dropped, swapped or traded alone (owner 2026-12-30: stools
    // left standing about the teahouse away from any table)
    const bound = new Set(), tabs = (F.props || []).filter((t) => TBL.has(t.type));
    for (const c of F.props || []) if (SEAT.has(c.type)) for (const t of tabs) { const ox = Math.max(c.x, t.x) < Math.min(c.x + (c.w || 1), t.x + (t.w || 1)), oy = Math.max(c.y, t.y) < Math.min(c.y + (c.h || 1), t.y + (t.h || 1));
      if ((oy && (c.x + (c.w || 1) === t.x || t.x + (t.w || 1) === c.x)) || (ox && (c.y + (c.h || 1) === t.y || t.y + (t.h || 1) === c.y))) { bound.add(c); bound.add(t); } }
    F.props = (F.props || []).filter((p) => bound.has(p) || p.keep || !(LOOSE.has(p.type) && !p.goods && r() < .22));   // `keep`: stock that is the room's point (a brewery's jars and casks)
    for (const p of F.props) if (!bound.has(p) && !p.keep && LIKE[p.type] && p.w === 1 && p.h === 1 && !p.goods && r() < .4) { const L = LIKE[p.type]; p.type = L[Math.floor(r() * L.length)]; }
    // a run of three or more of one piece in a room (desks, cabinets, pods, lifts, chairs) loses one or two, so counts roll by seed
    // (QC cyber panel 2026-12-30: two pool tables, two lifts and four barber chairs at every seed)
    { const runs = new Map(); for (const p of F.props) { if (p.fixed || p.keep || p.walk || p.goods || STAY.has(p.type) || bound.has(p)) continue; const k = p.room + '|' + p.type; runs.set(k, (runs.get(k) || 0) + 1); }
      const cut = new Map(); for (const [k, n] of runs) if (n >= 3) cut.set(k, Math.min(n - 2, r() < .5 ? 0 : r() < .7 ? 1 : 2));
      F.props = F.props.filter((p) => { const k = p.room + '|' + p.type, c = cut.get(k); if (!c || p.fixed || p.keep || p.walk || p.goods || bound.has(p)) return true; if (r() < .5) { cut.set(k, c - 1); return false; } return true; }); }
    // furniture of the same footprint facing the same way in one room trades places, so a hand-drawn civic plan is arranged
    // differently at another seed (QC round 2, 2026-12-30: a keep at two seeds differed only in its rug)
    const groups = new Map(); for (const p of F.props) { if (p.fixed || p.keep || p.walk || STAY.has(p.type) || bound.has(p)) continue; const k = [p.room, p.w, p.h, p.rot].join(); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(p); }
    for (const g of groups.values()) { if (g.length < 2) continue; const xy = g.map((p) => [p.x, p.y, p.front]); for (let i = xy.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [xy[i], xy[j]] = [xy[j], xy[i]]; } g.forEach((p, i) => { [p.x, p.y] = xy[i]; if (xy[i][2]) p.front = xy[i][2]; }); } }
}
// what never moves: fires and flues, altars, daises, screens, stairs and the pieces built to a fixed place in a plan
const TBL = new Set(['table', 'longtable', 'cafetable', 'cardtable', 'teatable', 'desk', 'hightable', 'holotable', 'roulette']), SEAT = new Set(['chair', 'stool', 'bench', 'form', 'armchair']);
const STAY = new Set(['fireplace', 'hearth', 'hoodhearth', 'oven', 'forge', 'stack', 'altar', 'footpace', 'dais', 'hallscreen', 'hightable', 'chairstate', 'hanging', 'image', 'sedilia', 'font', 'pulpit', 'rood', 'bar', 'well', 'millstones', 'kiln', 'copper', 'stillage', 'hoist', 'counter']);
