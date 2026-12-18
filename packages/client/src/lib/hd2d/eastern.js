// @ts-nocheck
// Fork: an eastern (wuxia) town's own temple and yamen, on the lots of the parish church and the town hall they stand in for
// (QC layouts r1: English churches and a guildhall painted red). Courtyard compounds: halls round open courts, entered on
// the axis through a gate hall. Same lot as the medieval building, so the town plan does not change under them.
import { spiral, R, door, plan, props, noStair } from './bkit.js';
import { planParish } from './church.js';

// ---- a temple: the gate hall with its two guardian images, the bell pavilion and the drum pavilion at the front corners,
// a paved court with the incense burner, side halls of images down both sides, the main hall across the back with the altar.
export function planTemple(opt = {}) {
  const ref = planParish(opt), Wi = ref.Wi, Di = ref.Di, E = Wi - 1, N = Di - 1, c = Math.floor(Wi / 2), sw = 5;
  const gate = R(0, 'gatehall', c - 4, 0, c + 4, 4, { floor: 'pave' }), bell = R(1, 'bellpav', 0, 0, sw, 4, { floor: 'pave' }), drum = R(2, 'drumpav', E - sw, 0, E, 4, { floor: 'pave' });
  const court = R(3, 'court', 0, 5, E, 14, { open: 1, floor: 'pave' }), wh = R(4, 'sidehall', 0, 15, sw, N, { floor: 'pave' }), eh = R(5, 'sidehall', E - sw, 15, E, N, { floor: 'pave' });
  const main = R(6, 'mainhall', sw + 1, 15, E - sw - 1, N, { floor: 'tiles' });
  const rooms0 = [gate, bell, drum, court, wh, eh, main];
  const d0 = [door(`h,${c},0`, -1, 0, { street: 1 }), door(`h,${c - 1},0`, -1, 0, { street: 1 }), door(`h,${c},5`, 0, 3), door(`h,${c - 1},5`, 0, 3), door('h,3,5', 1, 3), door(`h,${E - 3},5`, 2, 3),
    door(`h,${c},15`, 3, 6), door(`h,${c - 1},15`, 3, 6), door(`h,${c + 1},15`, 3, 6), door('h,3,15', 3, 4), door(`h,${E - 3},15`, 3, 5)];
  const A = props(rooms0), P = A.P;
  // the gate hall: a guardian image either side of the way through
  P('image', c - 4, 1, 1, 2, 1); P('image', c + 4, 1, 1, 2, 3); P('candlestand', c - 3, 4, 1, 1, 0); P('candlestand', c + 3, 4, 1, 1, 0);
  // the pavilions: the drum on its stand, the bell (its frame on the floor above in the bell pavilion)
  P('tun', E - 3, 2, 1, 1, 0); P('form', E - sw, 4, 2, 1, 0); P('chest', 0, 4, 1, 1, 1);
  // the court: the incense burner on the axis, braziers, a pine or two
  P('brazier', c, 9, 1, 1, 0); P('candlestand', c - 2, 9, 1, 1, 0); P('candlestand', c + 2, 9, 1, 1, 0); P('garden', 2, 8, 2, 2, 0); P('garden', E - 3, 8, 2, 2, 0); P('well', E - 2, 12, 1, 1, 0);
  // side halls: images along the back wall with an altar before them, kneeling cushions
  for (const [x0] of [[0], [E - sw]]) { for (let x = x0; x <= x0 + sw; x += 2) P('image', x, N, 1, 1, 0); P('altar', x0 + 2, N - 2, 2, 1, 0); P('pew', x0 + 2, N - 4, 2, 1, 0); }
  // the main hall: the great image on its altar at the back, offering tables, cushions in rows, the drum and the bowl-bell
  const mw = E - 2 * sw - 2; P('image', c - 1, N, 2, 1, 0); P('altar', c - 2, N - 2, 4, 1, 0); P('candlestand', c - 3, N - 2, 1, 1, 0); P('candlestand', c + 2, N - 2, 1, 1, 0);
  for (const y of [N - 4, N - 6]) for (let x = sw + 2; x <= E - sw - 3; x += 3) if (Math.abs(x - c) > 1) P('pew', x, y, 2, 1, 0);
  P('image', sw + 1, N, 1, 1, 0); P('image', E - sw - 1, N, 1, 1, 0); P('lectern', c + 4, N - 3, 1, 1, 3); if (mw > 12) { P('hanging', sw + 2, N, 2, 1, 0); P('hanging', E - sw - 3, N, 2, 1, 0); }
  const st = [sw, 0], stair = spiral(st, 2, (x, y) => x <= sw && y <= 4);
  const f0 = { f: 0, rooms: rooms0, doors: d0, props: A.list, stair: stair(0), windows: [{ side: 'f', i: c - 3, kind: 'win' }, { side: 'f', i: c + 2, kind: 'win' }, { side: 'b', i: c - 4, kind: 'win' }, { side: 'b', i: c + 3, kind: 'win' }] };
  const loft = R(0, 'bellloft', 0, 0, sw, 4, { floor: 'boards' }), B = props([loft]); B.P('bellframe', 1, 1, 3, 3, 0);
  const f1 = { f: 1, rooms: [loft], doors: [], props: B.list, stair: stair(1), windows: [{ side: 'f', i: 2, kind: 'win' }, { side: 'l', i: 2, kind: 'win' }] };
  const names = { gatehall: 'Gate hall', bellpav: 'Bell pavilion', drumpav: 'Drum pavilion', court: 'Temple court', sidehall: 'Side hall', mainhall: 'Main hall', bellloft: 'Bell loft' };
  return plan({ kind: 'temple', tier: 'church', Wi, Di, floors: [f0, f1], names, site: ref.site, doorX: c, posts: false, core: { kind: 'spiral', cells: [st] } });
}

// ---- a yamen (22 x 16, the town hall's lot): the gate with the runners' rooms either side, the front court with the clerks'
// office and the cells down its sides, the court hall across the back (the magistrate's bench on its dais under the
// plaque, the runners' staves either side), the magistrate's study and his residence behind its ends.
export function planYamen(opt = {}) {
  const Wi = 22, Di = 16, E = Wi - 1, N = Di - 1;
  const gate = R(0, 'ygate', 8, 0, 13, 3, { floor: 'pave' }), runL = R(1, 'runners', 3, 0, 7, 3, { floor: 'worn' }), runR = R(2, 'runners', 14, 0, 18, 3, { floor: 'worn' });
  const court = R(3, 'ycourt', 0, 4, E, 8, { open: 1, floor: 'pave' }), cells = R(4, 'cells', 0, 9, 4, N, { floor: 'earth' }), clerks = R(5, 'clerks', E - 4, 9, E, N, { floor: 'floor' });
  const hall = R(6, 'courthall', 5, 9, E - 5, N, { floor: 'tiles' });
  const rooms0 = [gate, runL, runR, court, cells, clerks, hall];
  const d0 = [door('h,10,0', -1, 0, { street: 1 }), door('h,11,0', -1, 0, { street: 1 }), door('h,10,4', 0, 3), door('h,11,4', 0, 3), door('v,8,2', 1, 0), door('v,14,2', 0, 2),
    door('h,2,9', 3, 4), door(`h,${E - 2},9`, 3, 5), door('h,9,9', 3, 6), door('h,10,9', 3, 6), door('h,11,9', 3, 6), door('h,12,9', 3, 6)];
  const A = props(rooms0), P = A.P;
  P('post', 8, 1, 1, 1, 1); P('post', 13, 1, 1, 1, 3); P('tun', 9, 0, 1, 1, 2);   // the complaint drum at the gate
  for (const x0 of [3, 14]) { P('form', x0, 3, 3, 1, 0); P('armsrack', x0 + (x0 === 3 ? 0 : 4), 0, 1, 1, x0 === 3 ? 1 : 3); P('table', x0 + 2, 1, 1, 1, 0); }
  P('brazier', 10, 6, 1, 1, 0); P('garden', 2, 5, 2, 2, 0); P('garden', E - 3, 5, 2, 2, 0);
  // the court hall: the bench on its dais at the back under the plaque, the screen behind it, the staves and the clerks' tables
  P('dais', 8, 13, 6, 3, 0, { walk: 1 }); P('desk', 10, 14, 2, 1, 0); P('chairstate', 10, N, 1, 1, 0); P('hallscreen', 8, N, 1, 1, 0); P('hanging', 12, N, 2, 1, 0);
  P('armsrack', 5, 12, 1, 2, 1); P('armsrack', E - 5, 12, 1, 2, 3); P('table', 6, 10, 1, 1, 0); P('stool', 6, 11, 1, 1, 0); P('table', E - 6, 10, 1, 1, 0); P('stool', E - 6, 11, 1, 1, 0); P('stocks', 10, 11, 2, 1, 0);
  P('pallet', 0, 11, 1, 2, 1); P('pallet', 0, 14, 1, 2, 1); P('bucket', 4, N, 1, 1, 0); P('stocks', 3, 11, 2, 1, 3); P('chest', 4, 9, 1, 1, 0);
  P('desk', E, 10, 1, 1, 3); P('stool', E - 1, 10, 1, 1, 1); P('press', E, 13, 1, 2, 3, { books: 1 }); P('desk', E - 3, N, 1, 1, 0); P('townchest', E - 4, 12, 1, 1, 1);
  const f0 = { f: 0, rooms: rooms0, doors: d0, props: A.list, stair: noStair(), windows: [{ side: 'f', i: 5, kind: 'win' }, { side: 'f', i: 16, kind: 'win' }, { side: 'l', i: 12, kind: 'grate' }, { side: 'r', i: 11, kind: 'win' }, { side: 'b', i: 6, kind: 'win' }, { side: 'b', i: 15, kind: 'win' }] };
  const names = { ygate: 'Yamen gate', runners: "Runners' room", ycourt: 'Front court', cells: 'Cells', clerks: "Clerks' office", courthall: 'Court hall' };
  return plan({ kind: 'yamen', tier: 'civic', Wi, Di, floors: [f0], names, site: { w: 7, d: 5, storeys: 1, front: 'street', doors: [{ side: 'f', at: 3 }], needs: [], open: [], rank: '1+' }, doorX: 10, posts: false, core: null });
}
