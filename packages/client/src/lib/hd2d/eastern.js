// @ts-nocheck
// Fork: an eastern (wuxia) town's own temple and yamen, on the lots of the parish church and the town hall they stand in for
// (QC layouts r1: English churches and a guildhall painted red). Courtyard compounds: halls round open courts, entered on
// the axis through a gate hall. Same lot as the medieval building, so the town plan does not change under them.
import { spiral, R, door, plan, props, noStair } from './bkit.js';
import { planParish } from './church.js';
import { rngOf } from './interior.js';

// ---- a temple: the gate hall with its two guardian figures, the bell pavilion and the drum pavilion at the front corners,
// a paved court with the incense cauldron, image halls down both sides of the court, the main hall across the back with the
// great image; the monks' quarters and their latrine behind the west hall, the kitchen and refectory behind the east (QC r3).
export function planTemple(opt = {}) {
  // the lot is the parish church's (a village's is long and shallow, a town's deep): the court and the main hall share what depth
  // there is; a temple is either flanked by image halls down both sides of its court, or has an open court with a garden either side
  // (eastern panels r8-r20 2026-12-31: every compound had the same court ringed by halls, palace-sized in a village)
  const ref = planParish(opt), Wi = ref.Wi, Di = ref.Di, E = Wi - 1, N = Di - 1, c = Math.floor(Wi / 2), sw = Di >= 20 ? 5 : 4, gd = Di >= 20 ? 4 : 3;
  const rs = rngOf((opt.seed || 1) * 389 + 11), open0 = Di < 20 ? rs() < .6 : rs() < .35, wings = Di >= 14 && rs() < .45, open = open0 && !wings;
  const c0 = gd + 1, cy = Di >= 20 ? 14 : Math.max(c0 + 3, N - 6), cm = Math.floor((c0 + cy) / 2), ly = N - 3, mh = cy + 1;
  /* a third kind (eastern panels r20-r30 2026-12-31: eleven seeds with the same long north hall over a court and small halls along the south): long wings
     down both sides from the street to the main hall, a small gate hall between front gardens, the court closed on three sides by halls (a U) */
  const gw = wings ? 2 : 4;
  const gate = R(0, 'gatehall', c - gw, 0, c + gw, gd, { floor: 'pave' }), bell = wings ? R(1, 'sidehall', 0, 0, sw, cy, { floor: 'pave' }) : R(1, 'bellpav', 0, 0, sw, gd, { floor: 'pave' }), drum = wings ? R(2, 'sidehall', E - sw, 0, E, cy, { floor: 'pave' }) : R(2, 'drumpav', E - sw, 0, E, gd, { floor: 'pave' });
  const court = R(3, 'court', sw + 1, c0, E - sw - 1, cy, { open: 1, floor: 'pave' });
  const wh = wings ? R(4, 'garden', sw + 1, 0, c - gw - 1, gd, { open: 1, floor: 'grass' }) : R(4, open ? 'garden' : 'sidehall', 0, c0, sw, cy, open ? { open: 1, floor: 'grass' } : { floor: 'pave' }), eh = wings ? R(5, 'garden', c + gw + 1, 0, E - sw - 1, gd, { open: 1, floor: 'grass' }) : R(5, open ? 'garden' : 'sidehall', E - sw, c0, E, cy, open ? { open: 1, floor: 'grass' } : { floor: 'pave' });
  const main = R(6, 'mainhall', sw + 1, mh, E - sw - 1, N, { floor: 'tiles' });
  const monks = R(7, 'monkcells', 0, mh, sw, ly - 1, { floor: 'boards' }), lat = R(8, 'latrine', 0, ly, sw, N, { floor: 'earth' }), kit = R(9, 'kitchen', E - sw, mh, E, N, { floor: 'pave' });
  const rooms0 = [gate, bell, drum, court, wh, eh, main, monks, lat, kit];
  const d0 = wings ? [door(`h,${c},0`, -1, 0, { street: 1 }), door(`h,${c - 1},0`, -1, 0, { street: 1 }), door(`h,${c},${c0}`, 0, 3), door(`h,${c - 1},${c0}`, 0, 3), door(`h,${sw + 2},${c0}`, 4, 3), door(`h,${E - sw - 2},${c0}`, 5, 3),
    door(`v,${sw + 1},${cm}`, 1, 3), door(`v,${sw + 1},${cm + 1}`, 1, 3), door(`v,${E - sw},${cm}`, 3, 2), door(`v,${E - sw},${cm + 1}`, 3, 2),
    door(`h,${c},${mh}`, 3, 6), door(`h,${c - 1},${mh}`, 3, 6), door(`h,${c + 1},${mh}`, 3, 6),
    door(`h,2,${mh}`, 1, 7), door(`v,${sw + 1},${mh + 1}`, 7, 6), door(`h,2,${ly}`, 7, 8), door(`v,${sw + 1},${ly + 1}`, 6, 8), door(`h,${E - 3},${mh}`, 2, 9), door(`v,${E - sw},${mh + 1}`, 6, 9)]
  : [door(`h,${c},0`, -1, 0, { street: 1 }), door(`h,${c - 1},0`, -1, 0, { street: 1 }), door(`h,${c},${c0}`, 0, 3), door(`h,${c - 1},${c0}`, 0, 3), door(`h,3,${c0}`, 1, 4), door(`h,${E - 3},${c0}`, 2, 5),
    door(`v,${sw + 1},${cm}`, 4, 3), door(`v,${sw + 1},${cm + 1}`, 4, 3), door(`v,${E - sw},${cm}`, 3, 5), door(`v,${E - sw},${cm + 1}`, 3, 5),
    door(`h,${c},${mh}`, 3, 6), door(`h,${c - 1},${mh}`, 3, 6), door(`h,${c + 1},${mh}`, 3, 6),
    door(`h,2,${mh}`, 4, 7), door(`v,${sw + 1},${mh + 1}`, 7, 6), door(`h,2,${ly}`, 7, 8), door(`v,${sw + 1},${ly + 1}`, 6, 8), door(`h,${E - 3},${mh}`, 5, 9), door(`v,${E - sw},${mh + 1}`, 6, 9)];
  const A = props(rooms0), P = A.P;
  // the gate hall: a guardian either side of the way through
  P('guardian', c - gw, 1, 1, 2, 1); P('guardian', c + gw, 1, 1, 2, 3); P('candlestand', c - gw + 1, gd, 1, 1, 0); P('candlestand', c + gw - 1, gd, 1, 1, 0);
  // the pavilions: the great drum on its frame, the bell (its frame on the floor above in the bell pavilion)
  P('pulpit', E - 3, 2, 2, 1, 0); P('form', E - sw, gd, 2, 1, 0); P('chest', 0, gd, 1, 1, 1);
  // the court: the incense cauldron on the axis, lanterns, a pine either side, the well
  P('font', c, cm, 1, 1, 0); P('candlestand', c - 2, cm, 1, 1, 0); P('candlestand', c + 2, cm, 1, 1, 0); P('garden', sw + 2, c0 + 1, 2, 2, 0); P('garden', E - sw - 3, c0 + 1, 2, 2, 0); P('well', E - sw - 2, cy - 1, 1, 1, 0);
  if (E - 2 * sw - 1 >= 16 && cy - c0 >= 7) { P('tomb', sw + 3, cy - 3, 2, 2, 0); P('tomb', E - sw - 4, cy - 4, 2, 2, 0); }   // stelae on their tortoises down a wide court
  // the image halls: figures along the outer wall facing the court, an altar before them, kneeling cushions; or the side gardens' rockery and pines
  if (!open) { for (let y = c0 + 1; y <= cy; y += 2) { P('image', 0, y, 1, 1, 1); P('image', E, y, 1, 1, 3); }
    P('altar', 1, cm, 1, 2, 1); P('pew', 3, cm - 1, 1, 2, 1); P('altar', E - 1, cm, 1, 2, 3); P('pew', E - 3, cm - 1, 1, 2, 3); }
  else { P('garden', 1, c0 + 1, 2, 2, 0); P('garden', E - 2, cy - 2, 2, 2, 0); P('tomb', 2, cy - 1, 1, 1, 0); }
  // the main hall: the great image at the back, lamps either side, cushions in rows, the sutra table and banners
  P('greatimage', c - 1, N - 2, 3, 3, 0); P('candlestand', c - 2, N - 1, 1, 1, 0); P('candlestand', c + 2, N - 1, 1, 1, 0);
  for (const y of [N - 5, N - 7]) if (y > mh) for (let x = sw + 2; x <= E - sw - 3; x += 3) if (Math.abs(x - c) > 1 && Math.abs(x + 1 - c) > 1) P('pew', x, y, 2, 1, 0);
  P('image', sw + 1, N, 1, 1, 0); P('image', E - sw - 1, N, 1, 1, 0); P('lectern', c + 3, N - 3, 1, 1, 3); if (E - 2 * sw - 2 > 12) { P('hanging', sw + 2, N, 2, 1, 0); P('hanging', E - sw - 3, N, 2, 1, 0); }
  // the monks' quarters: sleeping mats along both walls, chests at their feet, a small shrine
  for (const y of [mh + 1, mh + 3]) if (y < ly) { P('pallet', 0, y, 2, 1, 1); P('pallet', sw - 1, y, 2, 1, 3); } P('chest', 0, ly - 1, 1, 1, 0); P('image', sw, ly - 1, 1, 1, 0);
  // the latrine: three commodes along the back wall, a wash bucket
  P('closestool', 0, N, 1, 1, 0); P('closestool', 2, N, 1, 1, 0); P('washstand', sw, ly + 2, 1, 1, 3); P('bucket', 0, ly, 1, 1, 0);
  // the kitchen and refectory: the stove, the water jar, the rice store, a long table with stools
  const ty = Math.min(mh + 3, N - 2);
  P('stove', E - 2, N, 2, 1, 0); P('tun', E, N - 2, 1, 1, 3); P('basket', E - sw, N, 1, 1, 0); P('sack', E - sw + 1, N, 1, 1, 0);
  P('table', E - 3, ty, 2, 1, 0); P('stool', E - 3, ty - 1, 1, 1, 2); P('stool', E - 2, ty - 1, 1, 1, 2); P('stool', E - 3, ty + 1, 1, 1, 0); P('stool', E - 2, ty + 1, 1, 1, 0);
  const st = [sw, 0], stair = spiral(st, 2, (x, y) => x <= sw && y <= gd);
  const f0 = { f: 0, rooms: rooms0, doors: d0, props: A.list, stair: stair(0), windows: [{ side: 'f', i: c - 3, kind: 'win' }, { side: 'f', i: c + 2, kind: 'win' }, { side: 'b', i: c - 4, kind: 'win' }, { side: 'b', i: c + 3, kind: 'win' }, { side: 'l', i: Math.min(N - 1, mh + 2), kind: 'win' }, { side: 'r', i: Math.min(N - 1, mh + 2), kind: 'win' }] };
  const loft = R(0, 'bellloft', 0, 0, sw, gd, { floor: 'boards' }), B = props([loft]); B.P('bellframe', 1, 1, 3, Math.min(3, gd), 0);
  const f1 = { f: 1, rooms: [loft], doors: [], props: B.list, stair: stair(1), windows: [{ side: 'f', i: 2, kind: 'win' }, { side: 'l', i: 2, kind: 'win' }] };
  const names = { gatehall: 'Gate hall', bellpav: 'Bell pavilion', drumpav: 'Drum pavilion', court: 'Temple court', sidehall: 'Image hall', garden: 'Side garden', mainhall: 'Main hall', bellloft: 'Bell loft', monkcells: "Monks' quarters", latrine: 'Latrine', kitchen: 'Kitchen and refectory' };
  return plan({ kind: 'temple', tier: 'church', Wi, Di, floors: [f0, f1], names, site: ref.site, doorX: c, posts: false, core: { kind: 'spiral', cells: [st] } });
}

// ---- a yamen (22 x 16, the town hall's lot): the gate with the runners' rooms either side, the front court, then the
// court hall across the middle (the magistrate's bench on its dais under the plaque, the runners' staves either side)
// with the latrine and the cells west of it and the clerks' office and the magistrate's study east; behind the hall, reached
// only through the study, the magistrate's residence: his bedroom and the residence hall with its own stove (QC: no residence).
export function planYamen(opt = {}) {
  const Wi = 22, Di = 16, E = Wi - 1, N = Di - 1;
  const gate = R(0, 'ygate', 8, 0, 13, 3, { floor: 'pave' }), runL = R(1, 'runners', 3, 0, 7, 3, { floor: 'worn' }), runR = R(2, 'runners', 14, 0, 18, 3, { floor: 'worn' });
  const court = R(3, 'ycourt', 0, 4, E, 7, { open: 1, floor: 'pave' }), cells = R(4, 'cells', 0, 10, 4, N, { floor: 'earth' }), clerks = R(5, 'clerks', E - 4, 8, E, 10, { floor: 'floor' });
  const lat = R(7, 'latrine', 0, 8, 4, 9, { floor: 'earth' }), study = R(8, 'study', E - 4, 11, E, N, { floor: 'boards' });
  const hall = R(6, 'courthall', 5, 8, E - 5, 12, { floor: 'tiles' });
  const bed = R(9, 'resbed', 5, 13, 10, N, { floor: 'boards' }), home = R(10, 'reshall', 11, 13, E - 5, N, { floor: 'boards' });
  const rooms0 = [gate, runL, runR, court, cells, clerks, hall, lat, study, bed, home];
  const d0 = [door('h,10,0', -1, 0, { street: 1 }), door('h,11,0', -1, 0, { street: 1 }), door('h,10,4', 0, 3), door('h,11,4', 0, 3), door('v,8,2', 1, 0), door('v,14,2', 0, 2),
    door('h,2,8', 3, 7), door(`h,${E - 2},8`, 3, 5), door('h,9,8', 3, 6), door('h,10,8', 3, 6), door('h,11,8', 3, 6), door('h,12,8', 3, 6),
    door('v,5,10', 6, 4), door(`v,${E - 4},12`, 6, 8), door(`h,${E - 2},11`, 5, 8), door(`v,${E - 4},14`, 10, 8), door('v,11,14', 9, 10)];
  const A = props(rooms0), P = A.P;
  P('post', 8, 1, 1, 1, 1); P('post', 13, 1, 1, 1, 3); P('pulpit', 9, 1, 1, 1, 0);   // the complaint drum at the gate, on its frame
  for (const x0 of [3, 14]) { P('form', x0, 3, 3, 1, 0); P('armsrack', x0 + (x0 === 3 ? 0 : 4), 0, 1, 1, x0 === 3 ? 1 : 3); P('table', x0 + 2, 1, 1, 1, 0); }
  P('brazier', 10, 6, 1, 1, 0); P('garden', 2, 5, 2, 2, 0); P('garden', E - 3, 5, 2, 2, 0);
  // the court hall: the bench on its dais at the back under the plaque, the screen behind it, the staves and the clerks' tables
  P('dais', 8, 10, 6, 3, 0, { walk: 1 }); P('desk', 10, 11, 2, 1, 0); P('chairstate', 10, 12, 1, 1, 0); P('hallscreen', 8, 12, 1, 1, 0); P('hanging', 12, 12, 2, 1, 0);
  P('armsrack', 5, 11, 1, 2, 1); P('armsrack', E - 5, 10, 1, 2, 3); P('table', 6, 8, 1, 1, 0); P('stool', 6, 9, 1, 1, 0); P('table', E - 6, 8, 1, 1, 0); P('stool', E - 6, 9, 1, 1, 0); P('stocks', 10, 9, 2, 1, 0);
  // the cells: two barred wooden cages, the gaoler's chest and stool; the latrine; the clerks' office and the magistrate's study
  P('cage', 0, 11, 2, 3, 0); P('cage', 2, 11, 2, 3, 0); P('chest', 3, N, 1, 1, 0); P('stool', 4, N, 1, 1, 3); P('bucket', 0, 14, 1, 1, 0);
  P('closestool', 0, 9, 1, 1, 0); P('closestool', 4, 9, 1, 1, 0); P('bucket', 0, 8, 1, 1, 0); P('washstand', 4, 8, 1, 1, 3);
  P('desk', E, 9, 1, 1, 3); P('stool', E - 1, 9, 1, 1, 1); P('press', E, 10, 1, 1, 3, { books: 1 }); P('townchest', E - 4, 8, 1, 1, 0);
  P('desk', E - 2, N, 2, 1, 0); P('chair', E - 2, N - 1, 1, 1, 2); P('press', E, 12, 1, 2, 3, { books: 1 }); P('wallpaint', E, N, 1, 1, 0); P('image', E - 4, 13, 1, 1, 1);
  // the residence: the magistrate's bed, his chest and washstand; the residence hall with its stove, water jar and family table
  P('bed', 5, 14, 2, 2, 1); P('chest', 5, 13, 1, 1, 1); P('washstand', 8, 13, 1, 1, 0); P('press', 10, 13, 1, 1, 3); P('table', 8, N, 1, 1, 0); P('stool', 9, N, 1, 1, 3);
  P('stove', E - 6, N, 2, 1, 0); P('tun', E - 5, 13, 1, 1, 3); P('table', 12, 14, 2, 1, 0); P('chair', 12, 13, 1, 1, 2); P('chair', 13, 13, 1, 1, 2); P('basket', E - 6, 13, 1, 1, 0);
  const f0 = { f: 0, rooms: rooms0, doors: d0, props: A.list, stair: noStair(), windows: [{ side: 'f', i: 5, kind: 'win' }, { side: 'f', i: 16, kind: 'win' }, { side: 'l', i: 12, kind: 'grate' }, { side: 'r', i: 13, kind: 'win' }, { side: 'b', i: 7, kind: 'win' }, { side: 'b', i: 13, kind: 'win' }] };
  const names = { ygate: 'Yamen gate', runners: "Runners' room", ycourt: 'Front court', cells: 'Cells', clerks: "Clerks' office", courthall: 'Court hall', latrine: 'Latrine', study: "Magistrate's study",
    resbed: "Magistrate's bedroom", reshall: 'Residence hall' };
  return plan({ kind: 'yamen', tier: 'civic', Wi, Di, floors: [f0], names, site: { w: 7, d: 5, storeys: 1, front: 'street', doors: [{ side: 'f', at: 3 }], needs: [], open: [], rank: '1+' }, doorX: 10, posts: false, core: null });
}

// ---- a gentry courtyard house (16 x 22, the town mansion's lot; QC layouts r3: the eastern mansion was the coaching inn).
// The gate on the axis with the guest hall and the scholar's study either side of it along the street, a spirit screen
// inside the gate, the court with its two wings (the sons' rooms west and east), the main hall across the court with the
// ancestral shrine, the master's bedroom and a second bedroom at its ends; behind, the kitchen, the back yard with the well,
// the latrine and the storeroom.
export function planSiheyuan(opt = {}) {
  const Wi = 16, Di = 22, E = Wi - 1, N = Di - 1, my0 = 13, my1 = 18;
  const gate = R(0, 'gatehall', 7, 0, 8, 3, { floor: 'pave' }), guest = R(1, 'guesthall', 0, 0, 6, 3, { floor: 'tiles' }), study = R(2, 'studyroom', 9, 0, E, 3, { floor: 'boards' });
  const court = R(3, 'court', 4, 4, 11, my0 - 1, { open: 1, floor: 'pave' }), ww = R(4, 'wingroom', 0, 4, 3, my0 - 1, { floor: 'boards' }), ew = R(5, 'wingroom', 12, 4, E, my0 - 1, { floor: 'boards' });
  const main = R(6, 'mainhall', 5, my0, 10, my1, { floor: 'tiles' }), mb = R(7, 'masterbed', 0, my0, 4, my1, { floor: 'boards' }), b2 = R(8, 'bedroom', 11, my0, E, my1, { floor: 'boards' });
  const kit = R(9, 'kitchen', 0, my1 + 1, 5, N, { floor: 'pave' }), by = R(10, 'backyard', 6, my1 + 1, 11, N, { open: 1, floor: 'pave' }), lat = R(11, 'latrine', 12, my1 + 1, E, my1 + 1, { floor: 'earth' }), sto = R(12, 'store', 12, my1 + 2, E, N, { floor: 'earth' });   // latrine and store off the yard (QC r4)
  const rooms0 = [gate, guest, study, court, ww, ew, main, mb, b2, kit, by, lat, sto];
  const d0 = [door('h,7,0', -1, 0, { street: 1 }), door('h,8,0', -1, 0, { street: 1 }), door('h,7,4', 0, 3), door('h,8,4', 0, 3), door('v,7,2', 1, 0), door('v,9,2', 0, 2),
    door('v,4,8', 4, 3), door('v,12,8', 3, 5), door(`h,7,${my0}`, 3, 6), door(`h,8,${my0}`, 3, 6), door(`v,5,${my0 + 2}`, 7, 6), door(`v,11,${my0 + 2}`, 6, 8),
    door(`h,7,${my1 + 1}`, 6, 10), door(`h,8,${my1 + 1}`, 6, 10), door(`v,6,${my1 + 2}`, 9, 10), door(`v,12,${my1 + 1}`, 10, 11), door(`v,12,${my1 + 2}`, 10, 12)];
  const A = props(rooms0), P = A.P;
  // along the street: the guest hall (a table with two chairs under a scroll, a cabinet), the study (the desk, the books, the qin)
  P('table', 2, 2, 2, 1, 0); P('chair', 2, 3, 1, 1, 0); P('chair', 3, 3, 1, 1, 0); P('wallpaint', 4, 3, 2, 1, 0); P('press', 0, 1, 1, 2, 1);
  P('desk', 12, 2, 2, 1, 0); P('chair', 12, 3, 1, 1, 0); P('press', E, 1, 1, 2, 3, { books: 1 }); P('wallpaint', 14, 3, 2, 1, 0); P('wheel', 10, 1, 1, 1, 0);
  // the court: the spirit screen, the fish jar, two beds of flowers and a tree
  P('screen', 6, 6, 4, 1, 0); P('tun', 10, 5, 1, 1, 0); P('garden', 4, my0 - 3, 2, 2, 0); P('garden', 10, my0 - 3, 2, 2, 0);
  // the wings: a bed, a chest, a table and stool, a cabinet each
  for (const [x0, s] of [[0, 1], [E, -1]]) { const xb = s > 0 ? 0 : E - 1; P('bed', xb, 5, 2, 1, s > 0 ? 1 : 3); P('chest', x0, 6, 1, 1, s > 0 ? 1 : 3); P('table', x0 + s, 9, 1, 1, 0); P('stool', x0 + 2 * s, 9, 1, 1, 0); P('press', x0, my0 - 2, 1, 2, s > 0 ? 1 : 3); }
  // the main hall: the ancestral shrine and a scroll on the back wall, the square table with an armchair either side, lanterns
  P('table', 7, my0 + 3, 2, 1, 0); P('chair', 6, my0 + 3, 1, 1, 1); P('chair', 9, my0 + 3, 1, 1, 3); P('image', 10, my1, 1, 1, 0); P('wallpaint', 5, my1, 1, 1, 0); P('candlestand', 5, my0, 1, 1, 0); P('candlestand', 10, my0, 1, 1, 0);
  // the bedrooms
  P('bed', 0, my0 + 3, 2, 2, 1); P('chest', 0, my0 + 2, 1, 1, 1); P('washstand', 2, my0, 1, 1, 0); P('press', 4, my1, 1, 1, 0); P('table', 3, my0 + 4, 1, 1, 0); P('stool', 3, my0 + 3, 1, 1, 0);
  P('bed', 14, my0 + 3, 2, 2, 3); P('chest', E, my0 + 2, 1, 1, 3); P('washstand', 12, my0, 1, 1, 0); P('press', 11, my1, 1, 1, 0);
  // behind: the kitchen (the stove, the water jar, the work table), the yard with the well, the latrine, the store
  P('stove', 1, N, 2, 1, 0); P('tun', 0, my1 + 1, 1, 1, 1); P('basket', 4, N, 1, 1, 0); P('table', 2, my1 + 1, 2, 1, 0); P('sack', 0, N, 1, 1, 0);
  P('well', 9, N, 1, 1, 0); P('tub', 7, N, 1, 1, 0); P('closestool', E, my1 + 1, 1, 1, 3);
  P('sack', 13, N, 1, 1, 0); P('sack', 14, N, 1, 1, 0); P('basket', E, N, 1, 1, 0);
  const f0 = { f: 0, rooms: rooms0, doors: d0, props: A.list, stair: noStair(),
    windows: [{ side: 'f', i: 3, kind: 'grate' }, { side: 'f', i: 12, kind: 'grate' }] };   // a blank street wall but for two small high grilles; the rooms look onto the court (QC r4)
  const names = { gatehall: 'Gate', guesthall: 'Guest hall', studyroom: 'Study', court: 'Court', wingroom: 'Wing room', mainhall: 'Main hall', masterbed: "Master's bedroom", bedroom: 'Bedroom',
    kitchen: 'Kitchen', backyard: 'Back yard', latrine: 'Latrine', store: 'Storeroom' };
  const site = { w: 5, d: 8, storeys: 1, front: 'street', doors: [{ side: 'f', at: 2 }], needs: ['a quiet street'], open: [{ x: 1, y: 1, w: 3, d: 3, what: 'court' }], rank: '2+' };
  return plan({ kind: 'siheyuan', tier: 'patrician', Wi, Di, floors: [f0], names, site, doorX: 7, posts: false, core: null });
}

// ---- a medicine hall (25 x 19, the hospital's lot; survey: the eastern town had a monastic infirmary with a chapel).
// The dispensary along the street with the hundred-drawer cabinets behind its counter and the physician's consulting room
// beside it; a court behind with the decoction kitchen west and the drying room east; a veranda across the back with the
// patients' rooms, the physician's quarters, the linen store and the latrine off it.
export function planMedicineHall(opt = {}) {
  const Wi = 25, Di = 19, E = Wi - 1, N = Di - 1;
  const shop = R(0, 'dispensary', 0, 0, 15, 5, { floor: 'boards' }), cons = R(1, 'consulting', 16, 0, E, 5, { floor: 'tiles' });
  const court = R(2, 'mcourt', 5, 6, 19, 11, { open: 1, floor: 'pave' }), kit = R(3, 'decoction', 0, 6, 4, 11, { floor: 'pave' }), dry = R(4, 'drying', 20, 6, E, 11, { floor: 'boards' });
  const ver = R(5, 'veranda', 0, 12, E, 12, { floor: 'boards' });
  const pr = [0, 5, 10].map((x0, i) => R(6 + i, 'patients', x0, 13, x0 + 4, N, { floor: 'boards' }));
  const qu = R(9, 'physician', 15, 13, 19, N, { floor: 'boards' }), lin = R(10, 'linen', 20, 13, 22, N, { floor: 'boards' }), lat = R(11, 'latrine', 23, 13, E, N, { floor: 'earth' });
  const rooms0 = [shop, cons, court, kit, dry, ver, ...pr, qu, lin, lat];
  const d0 = [door('h,7,0', -1, 0, { street: 1 }), door('h,8,0', -1, 0, { street: 1 }), door('v,16,3', 0, 1), door('h,7,6', 0, 2), door('h,8,6', 0, 2), door('v,5,8', 3, 2), door('v,20,8', 2, 4),
    door('h,11,12', 2, 5), door('h,12,12', 2, 5), door('h,2,13', 5, 6), door('h,7,13', 5, 7), door('h,12,13', 5, 8), door('h,17,13', 5, 9), door('h,21,13', 5, 10), door('h,23,13', 5, 11)];
  const A = props(rooms0), P = A.P;
  // the dispensary: two runs of counter with the way through between, the drawer cabinets on the back wall, the scales, a bench for those waiting
  P('counter', 2, 3, 5, 1, 0); P('counter', 9, 3, 5, 1, 0); for (const x of [0, 3, 10, 13]) P('medchest', x, 5, 3, 1, 0); P('scales', 12, 4, 1, 1, 0);
  P('settle', 0, 0, 1, 2, 1); P('settle', 15, 0, 1, 2, 3); P('candlestand', 5, 0, 1, 1, 2); P('candlestand', 10, 0, 1, 1, 2); P('wallpaint', 6, 5, 1, 1, 0);
  // the consulting room: the physician's table with the pulse cushion, a chair either side, the case books, a couch
  P('table', 19, 2, 2, 1, 0, { plain: 1 }); P('chair', 19, 3, 1, 1, 0); P('chair', 20, 1, 1, 1, 2); P('press', E, 1, 1, 2, 3, { books: 1 }); P('bed', 22, 4, 2, 1, 0); P('image', 17, 0, 1, 1, 2);
  // the decoction kitchen: the stoves with their pots, the water jar, the chopping table and the mortar
  P('stove', 0, 11, 2, 1, 0); P('stove', 2, 11, 2, 1, 0); P('tun', 0, 6, 1, 1, 1);   // stoves on the back wall, where they can be seen (QC r6) P('table', 1, 9, 2, 1, 0, { plain: 1 }); P('mortar', 0, 8, 1, 1, 1); P('basket', 4, 6, 1, 1, 0);
  // the court: herb beds, a water jar, baskets of roots set out to dry
  P('garden', 6, 7, 2, 2, 0); P('garden', 17, 7, 2, 2, 0); P('tun', 5, 11, 1, 1, 0); for (const x of [8, 9, 15, 16]) P('basket', x, 11, 1, 1, 0);
  // the drying room: racks of herbs, sacks and the store cabinets
  P('press', E, 7, 1, 2, 3); P('press', E, 10, 1, 2, 3); for (const x of [21, 22]) P('sack', x, 6, 1, 1, 0); P('rack', 22, 11, 1, 1, 0); P('basket', 20, 11, 1, 1, 0);
  // the patients' rooms: two beds, a stool and a chest each
  for (const x0 of [0, 5, 10]) { P('bed', x0, 15, 2, 1, 1); P('bed', x0, N - 1, 2, 1, 1); P('stool', x0 + 3, 16, 1, 1, 0); P('chest', x0 + 4, N, 1, 1, 3); P('bucket', x0 + 4, 14, 1, 1, 0); }
  // the physician's quarters, the linen store, the latrine
  P('bed', 15, 16, 2, 1, 1); P('desk', 19, 15, 1, 1, 3); P('stool', 18, 15, 1, 1, 1); P('press', 19, N - 1, 1, 2, 3, { books: 1 }); P('chest', 15, N, 1, 1, 1);
  P('chest', 20, 15, 1, 1, 1); P('chest', 22, 16, 1, 1, 3); P('sack', 20, N, 1, 1, 0); P('closestool', 23, N, 1, 1, 0); P('closestool', E, N, 1, 1, 0); P('bucket', E, 15, 1, 1, 3);
  const f0 = { f: 0, rooms: rooms0, doors: d0, props: A.list, stair: noStair(),
    windows: [...[2, 12, 19, 22].map((i) => ({ side: 'f', i, kind: 'win' })), { side: 'l', i: 9, kind: 'win' }, { side: 'r', i: 9, kind: 'win' }, ...[2, 7, 12, 17].map((i) => ({ side: 'b', i, kind: 'win' }))] };
  const names = { dispensary: 'Dispensary', consulting: "Physician's room", mcourt: 'Court', decoction: 'Decoction kitchen', drying: 'Drying room', veranda: 'Veranda', patients: "Patients' room",
    physician: "Physician's quarters", linen: 'Linen store', latrine: 'Latrine' };
  const site = { w: 8, d: 6, storeys: 1, front: 'street', doors: [{ side: 'f', at: 2 }], needs: [], open: [{ x: 2, y: 2, w: 5, d: 2, what: 'court' }], rank: '1+' };
  return plan({ kind: 'medhall', tier: 'civic', Wi, Di, floors: [f0], names, site, doorX: 7, posts: false, core: null });
}

// ---- an academy (19 x 10, the grammar school's lot): the lecture hall with the master's dais under the sage's image and
// the pupils' desks in rows facing it; a side gate into a small court with the library and the master's room behind it.
export function planAcademy(opt = {}) {
  const Wi = 19, Di = 10, E = Wi - 1, N = Di - 1;
  const hall = R(0, 'lecture', 0, 0, 11, N, { floor: 'boards' }), porch = R(1, 'sidegate', 12, 0, 14, 1, { floor: 'pave' }), lat = R(2, 'latrine', 15, 0, E, 1, { floor: 'earth' });
  const court = R(3, 'acourt', 12, 2, E, 4, { open: 1, floor: 'pave' }), lib = R(4, 'library', 12, 5, 15, N, { floor: 'boards' }), mr = R(5, 'masterroom', 16, 5, E, N, { floor: 'boards' });
  const rooms0 = [hall, porch, lat, court, lib, mr];
  const d0 = [door('h,5,0', -1, 0, { street: 1 }), door('h,6,0', -1, 0, { street: 1 }), door('h,13,0', -1, 1, { street: 1 }), door('h,13,2', 1, 3), door('h,16,2', 3, 2), door('v,12,3', 0, 3), door('h,13,5', 3, 4), door('h,17,5', 3, 5)];
  const A = props(rooms0), P = A.P;
  // the hall: the master's dais with his desk and chair, the sage's image and a scroll on the back wall, the pupils' desks in two blocks
  P('dais', 3, 8, 6, 2, 0, { walk: 1 }); P('desk', 5, 8, 2, 1, 0); P('chairstate', 5, N, 1, 1, 0); P('image', 9, N, 1, 1, 0); P('wallpaint', 1, N, 2, 1, 0);
  for (const y of [3, 6]) for (const x of [1, 3, 8, 10]) { P('desk', x, y, 1, 1, 2); P('stool', x, y - 1, 1, 1, 2); }
  P('press', 0, 7, 1, 2, 1, { books: 1 }); P('candlestand', 0, 0, 1, 1, 1); P('candlestand', 11, 0, 1, 1, 3); P('brazier', 10, 8, 1, 1, 0);
  // the gate, the latrine, the court with its water jar and a flower bed; the library's cases; the master's bed, desk and chest
  P('candlestand', 12, 0, 1, 1, 1); P('closestool', E, 0, 1, 1, 3); P('bucket', 15, 0, 1, 1, 0); P('tun', E, 3, 1, 1, 3); P('garden', 15, 3, 1, 1, 0);
  P('press', 12, 7, 1, 2, 1, { books: 1 }); P('press', 15, 6, 1, 2, 3, { books: 1 }); P('press', 12, N, 2, 1, 0, { books: 1 }); P('table', 14, 8, 1, 1, 0, { plain: 1 }); P('stool', 14, 7, 1, 1, 2);
  P('bed', 17, N, 2, 1, 3); P('desk', E, 6, 1, 1, 3); P('stool', 17, 6, 1, 1, 1); P('chest', 16, N, 1, 1, 1);
  const f0 = { f: 0, rooms: rooms0, doors: d0, props: A.list, stair: noStair(),
    windows: [...[2, 9].map((i) => ({ side: 'f', i, kind: 'win' })), { side: 'l', i: 5, kind: 'win' }, { side: 'b', i: 13, kind: 'win' }, { side: 'r', i: 7, kind: 'win' }] };
  const names = { lecture: 'Lecture hall', sidegate: 'Side gate', latrine: 'Latrine', acourt: 'Court', library: 'Library', masterroom: "Master's room" };
  const site = { w: 6, d: 3, storeys: 1, front: 'street', doors: [{ side: 'f', at: 2 }, { side: 'f', at: 4 }], needs: [], open: [], rank: '1+' };
  return plan({ kind: 'academy', tier: 'civic', Wi, Di, floors: [f0], names, site, doorX: 5, posts: false, core: null });
}

// ---- a bathhouse (13 x 10, the medieval bathhouse's lot; QC: open tubs in a row): the entry with the attendant's counter
// and the clothes cabinets, the resting room where bathers lie and take tea, the bath hall with the washing stools along
// the wall and the shared hot pool, the boiler room behind that heats it.
export function planBathEast(opt = {}) {
  const Wi = 13, Di = 10, E = Wi - 1, N = Di - 1;
  const ent = R(0, 'bathentry', 0, 0, 3, N, { floor: 'boards' }), rest = R(1, 'resting', 4, 0, E, 3, { floor: 'boards' }), hall = R(2, 'bathhall', 4, 4, 9, N, { floor: 'pave' }), boil = R(3, 'boiler', 10, 4, E, N, { floor: 'earth' });
  const rooms0 = [ent, rest, hall, boil];
  const d0 = [door('h,1,0', -1, 0, { street: 1 }), door('h,2,0', -1, 0, { street: 1 }), door('v,4,2', 0, 1), door('v,4,5', 0, 2), door('v,10,5', 2, 3)];
  const A = props(rooms0), P = A.P;
  P('counter', 3, 0, 1, 2, 3); P('stool', 2, 1, 1, 1, 1); for (const y of [2, 3, 4, 5, 6, 7]) P('cupboard', 0, y, 1, 1, 1); P('settle', 3, N - 1, 1, 2, 3); P('candlestand', 0, 0, 1, 1, 1);
  for (const x of [5, 8, 11]) P('bed', x, 0, 1, 2, 2); P('table', 6, 2, 1, 1, 0, { plain: 1 }); P('table', 10, 2, 1, 1, 0, { plain: 1 }); P('candlestand', E, 3, 1, 1, 3); P('basket', 4, 3, 1, 1, 1);
  P('pool', 6, 6, 4, 4, 0); for (const y of [6, 8]) P('stool', 4, y, 1, 1, 3); for (const y of [7, 9]) P('bucket', 4, y, 1, 1, 3); P('tun', 9, 4, 1, 1, 0);
  P('stove', 10, 6, 2, 1, 2); P('copper', 10, 7, 2, 1, 0); P('woodpile', E, N, 1, 1, 3); P('woodpile', 10, N, 1, 1, 0); P('tun', E, 4, 1, 1, 3);   // the fire box under the boiler (QC r5)
  const f0 = { f: 0, rooms: rooms0, doors: d0, props: A.list, stair: noStair(), windows: [{ side: 'f', i: 6, kind: 'win' }, { side: 'f', i: 10, kind: 'win' }, { side: 'r', i: 6, kind: 'grate' }, { side: 'b', i: 7, kind: 'grate' }] };
  const names = { bathentry: 'Entry', resting: 'Resting room', bathhall: 'Bath hall', boiler: 'Boiler room' };
  const site = { w: 4, d: 3, storeys: 1, front: 'street', doors: [{ side: 'f', at: 0 }], needs: [], open: [], rank: '2+' };
  return plan({ kind: 'bathe', tier: 'works', Wi, Di, floors: [f0], names, site, doorX: 1, posts: false, core: null });
}
