// @ts-nocheck
// Buildings round courts, at their ideal shells (towngen will be rebuilt round them). England / Low Countries 1450-1550.
//   planCourtInn: a great inn. Street range with the carriage way through it, tap room and parlour either side; a galleried side range
//                 (kitchen and buttery below, guest chambers off the gallery above); stables and coach house across the back of the yard.
//   planFriary, planHospital, planSchool: see each function.
// Plan rows run from the street (y = 0) back; x left -> right as seen from the street. One unit = 3 cells (+1).
import { rngOf, spiral, flight, R, door, wins, ewin, plan, props, noStair } from './bkit.js';

const U = (c) => Math.ceil(c / 3);

export function planCourtInn(opt = {}) {
  const r = rngOf((opt.seed || 1) * 331 + 3), W = 5, Wi = 16, E = Wi - 1;
  const fy1 = 5, yy0 = 6, yy1 = 17, sy0 = 18, Di = 22, N = Di - 1, ax0 = 6, ax1 = 8, sw = 3;   // front range rows 0..5, yard 6..17 (four units deep), stables 18..21; carriage way x 6..8; side range x 0..3 (walk at x 3)
  // ---- ground floor
  const tap = R(0, 'tap', 0, 0, ax0 - 1, fy1, { floor: 'worn' }), arch = R(1, 'carriage', ax0, 0, ax1, fy1, { floor: 'cobble' }), parl = R(2, 'parlour', ax1 + 1, 0, 12, fy1, { floor: 'floor' }), off = R(3, 'office', 13, 0, E, fy1, { floor: 'floor' });
  const kit = R(4, 'kitchen', 0, yy0, sw - 1, 10, { floor: 'worn' }), but = R(5, 'buttery', 0, 11, sw - 1, yy1, { floor: 'worn' }), walk = R(6, 'walk', sw, yy0, sw, yy1, { floor: 'worn', arcade: 'timber' });
  const yard = R(7, 'yard', sw + 1, yy0, E, yy1, { open: 1, floor: 'cobble' }), stab = R(8, 'stable', 0, sy0, 10, N, { floor: 'earth' }), coach = R(9, 'coachhouse', 11, sy0, E, N, { floor: 'earth' });
  const rooms0 = [tap, arch, parl, off, kit, but, walk, yard, stab, coach];
  const d0 = [door('h,2,0', -1, 0, { street: 1 })]; for (let x = ax0; x <= ax1; x++) d0.push(door(`h,${x},0`, -1, 1, { street: 1 }), door(`h,${x},${yy0}`, 1, 7));
  d0.push(door(`v,${ax0},3`, 0, 1), door(`v,${ax1 + 1},3`, 1, 2), door('v,13,1', 2, 3), door(`h,1,${yy0}`, 0, 4), door(`h,${sw},${yy0}`, 0, 6), door('v,3,8', 4, 6), door('v,3,12', 5, 6));
  for (const y of [7, 10, 13, 16]) d0.push(door(`v,${sw + 1},${y}`, 6, 7));
  for (const x of [5, 6, 9]) d0.push(door(`h,${x},${sy0}`, 7, 8)); for (const x of [12, 13, 14]) d0.push(door(`h,${x},${sy0}`, 7, 9));
  const A = props(rooms0), P = A.P;
  // the tap room: the fire, settles and tables, a cask on its stillage
  P('fireplace', 0, 2, 1, 2, 1); P('settle', 1, 4, 2, 1, 2); P('table', 2, 1, 2, 1, 0); P('form', 2, 2, 2, 1, 2); P('table', 4, 4, 1, 2, 3); P('stillage', 4, 0, 1, 2, 3); P('form', 1, 0, 1, 1, 2);
  // the parlour for better guests: table and chairs, a cupboard of plate; the innholder's office with his book and coffer
  P('longtable', 10, 2, 2, 3, 1, { nochair: 1 }); P('chair', 10, 1, 1, 1, 0); P('form', 12, 2, 1, 3, 3); P('cupboard', 12, 0, 1, 1, 2); P('fireplace', 11, fy1, 2, 1, 0);
  P('desk', E, 1, 1, 1, 3); P('stool', E - 1, 1, 1, 1, 1); P('coffer', E, 4, 1, 1, 3); P('shelf', 14, fy1, 1, 1, 0);
  // the carriage way: mounting block, a lantern hook
  P('mountblock', ax0, 1, 1, 1, 1);
  // kitchen and buttery off the walk
  P('hoodhearth', 0, 7, 1, 2, 1); P('table', 1, 9, 1, 2, 1); P('dresser', 2, 10, 1, 1, 3); P('barrel', 2, yy0, 1, 1, 0); P('bucket', 0, 10, 1, 1, 1);
  P('stillage', 0, 12, 1, 2, 1); P('barrel', 0, yy1, 1, 1, 1); P('barrel', 2, yy1, 1, 1, 3); P('shelf', 2, 11, 1, 1, 3);
  // the yard: the well, the horse trough, a carrier's wagon, the dunghill by the stables
  P('well', 11, 9, 1, 1, 0); P('trough', 13, 10, 2, 1, 0); P('wagon', 6, 9, 2, 3, 0); P('dung', E, yy1 - 1, 1, 2, 0); if (r() < .6) P('cart', 11, yy0, 2, 1, 2); P('bucket', 10, 9, 1, 1, 0);
  // stables: a row of stalls along the back wall with horses in some, hay and harness; the coach house
  const coats = ['bay', 'bay', 'chestnut', 'grey', 'black'];
  for (let x = 0; x <= 9; x++) P('horsestall', x, N - 1, 1, 2, 0, r() < .6 ? { horse: coats[Math.floor(r() * coats.length)] } : {});   // travellers' horses stand in some stalls, rumps to the aisle
  P('sack', 10, N, 1, 1, 0); P('bale', 10, N - 1, 1, 1, 0); P('wagon', 12, sy0 + 1, 3, 2, 0); P('crate', E, N, 1, 1, 0);
  const stair = spiral([sw, yy1], 2, (x, y, f) => x === sw && y >= yy0 && y <= yy1);
  const f0 = { f: 0, rooms: rooms0, doors: d0, props: A.list, stair: stair(0),
    windows: [{ side: 'f', i: 1, kind: 'win' }, { side: 'f', i: 4, kind: 'win' }, { side: 'f', i: 10, kind: 'win' }, { side: 'f', i: 11, kind: 'win' }, { side: 'f', i: 14, kind: 'win' },
      ewin(`h,1,${fy1 + 1}`, 'win'), ewin(`h,11,${fy1 + 1}`, 'win'), ewin(`h,14,${fy1 + 1}`, 'win'), { side: 'l', i: 9, kind: 'win' }, { side: 'l', i: 15, kind: 'grate' }, ewin(`h,8,${sy0}`, 'grate'), ewin(`h,2,${sy0}`, 'grate')] };
  // ---- first floor: chambers over the street range, a gallery along the yard side of both ranges; the best chamber over the tap room
  const best = R(0, 'bestchamber', 0, 0, sw - 1 + 3, fy1 - 1), c1 = R(1, 'guest', sw + 3, 0, 9, fy1 - 1), c2 = R(2, 'guest', 10, 0, E, fy1 - 1);
  const gf = R(3, 'gallery', 0, fy1, E, fy1, { gallery: 1, floor: 'boards' }), gs = R(4, 'gallery', sw, yy0, sw, yy1, { gallery: 1, floor: 'boards' });
  const c3 = R(5, 'guest', 0, yy0, sw - 1, 10), c4 = R(6, 'guest', 0, 11, sw - 1, yy1);
  const rooms1 = [best, c1, c2, gf, gs, c3, c4], d1 = [door(`h,2,${fy1}`, 0, 3), door(`h,7,${fy1}`, 1, 3), door(`h,12,${fy1}`, 2, 3), door(`h,${sw},${yy0}`, 3, 4), door('v,3,8', 5, 4), door('v,3,12', 6, 4)];
  const B = props(rooms1), Q = B.P;
  Q('greatbed', 0, 0, 2, 2, 0); Q('fireplace', 0, 3, 1, 2, 1); Q('chest', 2, 0, 1, 1, 2); Q('chair', 3, 2, 1, 1, 0); Q('table', 4, 0, 2, 1, 2); Q('closestool', 5, 3, 1, 1, 3);
  Q('bed', 6, 0, 1, 2, 2); Q('bed', 8, 0, 1, 2, 2); Q('chest', 9, 3, 1, 1, 3); Q('stool', 7, 3, 1, 1, 0);
  Q('bed', 10, 0, 1, 2, 2); Q('bed', 12, 0, 1, 2, 2); Q('bed', 14, 0, 1, 2, 2); Q('chest', E, 3, 1, 1, 3); Q('washstand', 11, 3, 1, 1, 0);
  Q('bed', 0, yy0, 1, 2, 1); Q('bed', 0, 9, 1, 2, 1); Q('chest', 2, yy0, 1, 1, 0); Q('stool', 2, 10, 1, 1, 3);
  Q('bed', 0, 11, 1, 2, 1); Q('pallet', 0, 13, 1, 2, 1); Q('bed', 0, 15, 1, 2, 1); Q('chest', 2, yy1, 1, 1, 3);
  const f1 = { f: 1, rooms: rooms1, doors: d1, props: B.list, stair: stair(1),
    windows: [{ side: 'f', i: 1, kind: 'win' }, { side: 'f', i: 4, kind: 'win' }, { side: 'f', i: 7, kind: 'win' }, { side: 'f', i: 11, kind: 'win' }, { side: 'f', i: 14, kind: 'win' }, { side: 'l', i: 8, kind: 'win' }, { side: 'l', i: 12, kind: 'win' }, { side: 'l', i: 16, kind: 'win' }] };
  const names = { tap: 'Tap room', carriage: 'Carriage way', parlour: 'Parlour', office: "Innholder's room", kitchen: 'Kitchen', buttery: 'Buttery', walk: 'Covered walk', yard: 'Inn yard', stable: 'Stables', coachhouse: 'Coach house',
    bestchamber: 'Best chamber', guest: 'Guest chamber', gallery: 'Gallery' };
  const site = { w: W, d: U(Di), storeys: 2, front: 'street', doors: [{ side: 'f', at: 1 }, { side: 'f', at: 3, wide: 'carriage way, 1 unit' }], needs: ['main road or market place', 'back lane for the stable yard helps'],
    open: [{ x: 1, y: 2, w: 4, d: 4, what: 'inn yard' }], rank: '1+, 1-2 per town on the through road; ports and gate streets more' };
  return plan({ kind: 'courtinn', tier: 'merchant', Wi, Di, floors: [f0, f1], names, site, doorX: 7, core: { kind: 'spiral', cells: [[sw, yy1]] } });
}

// ---- a friary (Franciscan or Dominican) at the edge of town: the church on the street with a preaching nave, the walking place under the
// tower through to the cloister, the friars' choir to the east; the cloister behind it with the chapter house and sacristy in the east range,
// the refectory across the north, kitchen and guest hall on the west; the dormitory and library upstairs in the east range.
export function planFriary(opt = {}) {
  // the cloister garth is four units square (a real friary's garth was 15-25 m across): the church along the street, the west range the guest
  // hall and kitchen, the east range sacristy, chapter house and warming room with the dormitory over, the refectory across the back
  const r = rngOf((opt.seed || 1) * 457 + 11), Wi = 28, Di = 31, E = Wi - 1, N = Di - 1;
  const nave = R(0, 'fnave', 0, 0, 15, 8, { floor: 'pave' }), wp = R(1, 'walkplace', 16, 0, 18, 8, { floor: 'pave' }), choir = R(2, 'fchoir', 19, 0, E, 8, { floor: 'tiles' });
  const sw = R(3, 'cwalk', 6, 9, 21, 10, { floor: 'pave', arcade: 1 }), ww = R(4, 'cwalk', 6, 11, 7, 22, { floor: 'pave', arcade: 1 }), ew = R(5, 'cwalk', 20, 11, 21, 22, { floor: 'pave', arcade: 1 }), nw = R(6, 'cwalk', 6, 23, 21, 24, { floor: 'pave', arcade: 1 });
  const garth = R(7, 'garth', 8, 11, 19, 22, { open: 1, floor: 'grass' });
  const guest = R(8, 'guesthall', 0, 9, 5, 24, { floor: 'worn' }), kit = R(9, 'kitchen', 0, 25, 5, N, { floor: 'worn' }), refec = R(10, 'refectory', 6, 25, 21, N, { floor: 'pave' });
  const sac = R(11, 'sacristy', 22, 9, E, 12, { floor: 'tiles' }), chap = R(12, 'chapterhouse', 22, 13, E, 20, { floor: 'tiles' }), warm = R(13, 'warming', 22, 21, E, N, { floor: 'worn' });
  const rooms0 = [nave, wp, choir, sw, ww, ew, nw, garth, guest, kit, refec, sac, chap, warm];
  const d0 = [door('h,17,0', -1, 1, { street: 1 }), door('h,4,0', -1, 0, { street: 1 })];
  for (let y = 1; y <= 7; y++) d0.push(door(`v,16,${y}`, 0, 1)); d0.push(door('v,19,4', 1, 2));         // the walking place: open arches to the nave, the pulpitum door into the choir
  d0.push(door('h,17,9', 1, 3), door('h,9,9', 0, 3));                                                       // into the cloister from the walking place, the processional door from the nave
  for (const x of [6, 7]) d0.push(door(`h,${x},11`, 3, 4), door(`h,${x},23`, 4, 6)); for (const x of [20, 21]) d0.push(door(`h,${x},11`, 3, 5), door(`h,${x},23`, 5, 6));
  d0.push(door('h,14,11', 3, 7), door('h,13,23', 7, 6), door('v,8,16', 4, 7), door('v,20,17', 7, 5));       // ways out into the garth
  d0.push(door('v,6,10', 8, 3), door('v,6,16', 8, 4), door('h,2,25', 8, 9), door('v,6,27', 9, 10), door('h,14,25', 6, 10), door('h,10,25', 6, 10));
  d0.push(door('h,24,9', 2, 11), door('v,22,10', 3, 11), door('v,22,15', 5, 12), door('v,22,16', 5, 12), door('v,22,30', 10, 13));
  const A = props(rooms0), P = A.P;
  // the preaching nave: a row of piers, the pulpit on one, a few forms for the old and the great; the people stand
  for (const x of [2, 5, 8, 11, 14]) P('pier', x, 5, 1, 1, 0); P('pulpit', 6, 6, 1, 1, 2); for (const x of [3, 9]) P('form', x, 7, 2, 1, 2); P('tomb', 0, 7, 2, 1, 0); P('image', 15, 0, 1, 1, 2);
  // the friars' choir: stalls both sides, the lectern, sedilia and the high altar on its footpace
  P('stall', 19, 0, 3, 1, 2); P('stall', 19, 8, 3, 1, 0); P('stall', 22, 8, 3, 1, 0); P('sedilia', 23, 0, 2, 1, 2); P('lectern', 22, 4, 1, 1, 1);
  P('highaltar', E, 3, 1, 3, 3); P('footpace', E - 1, 2, 1, 5, 3, { walk: 1 }); P('candlestand', E - 1, 1, 1, 1, 0); P('candlestand', E - 1, 7, 1, 1, 0);
  // the cloister: the laver for washing before meals by the refectory door, the well in the garth, carrel desks in the walks
  P('laver', 15, 24, 3, 1, 0); P('well', 13, 16, 1, 1, 0); P('desk', 6, 9, 1, 1, 2); P('desk', 6, 18, 1, 1, 1); P('desk', 6, 20, 1, 1, 1);
  // the chapter house: a stone bench round the walls, the prior's seat at the east end, a lectern for the chapter of the rule
  P('sbench', 23, 20, 4, 1, 0); P('sbench', 23, 13, 4, 1, 2); P('sbench', E, 15, 1, 4, 3); P('chair', E - 1, 16, 1, 1, 3); P('lectern', 24, 16, 1, 1, 3); P('image', E, 13, 1, 1, 2);
  // the sacristy: vestment press and the plate chest; the warming room's fire
  P('press', 25, 9, 2, 1, 2, { vest: 1 }); P('chest', E, 11, 1, 1, 3, { iron: 1 }); P('table', 22, 12, 2, 1, 0);
  P('fireplace', E, 24, 1, 2, 3); P('form', 24, 28, 2, 1, 0); P('form', 24, 22, 2, 1, 2);
  // the refectory: tables down the long walls, the high table across the east end, the reader's pulpit
  P('longtable', 7, 29, 4, 1, 0, { nochair: 1 }); P('form', 7, 28, 4, 1, 2); P('longtable', 13, 29, 4, 1, 0, { nochair: 1 }); P('form', 13, 28, 4, 1, 2);
  P('longtable', 7, 25, 2, 1, 2, { nochair: 1 }); P('longtable', 16, 25, 3, 1, 2, { nochair: 1 }); P('hightable', 21, 26, 1, 4, 3); P('pulpit', 12, N, 1, 1, 0); P('cupboard', 6, N, 1, 1, 0);
  // the kitchen: a great fireplace, the bread oven, tables, water and stores
  P('fireplace', 0, 27, 1, 2, 1); P('oven', 0, 29, 2, 2, 1); P('table', 2, 27, 2, 1, 0); P('dresser', 5, N, 1, 1, 3); P('barrel', 5, 25, 1, 1, 3); P('bucket', 3, N, 1, 1, 0); P('woodpile', 2, N, 1, 1, 0);
  // the guest hall (travellers, the poor at the gate): a fire, a table and forms, beds; the cellarer's stores at its end
  P('fireplace', 0, 12, 1, 2, 1); P('table', 2, 13, 2, 1, 0); P('form', 2, 12, 2, 1, 2); P('bed', 0, 9, 1, 2, 1); P('bed', 2, 9, 1, 2, 2); P('bed', 0, 17, 1, 2, 1); P('bed', 0, 19, 1, 2, 1);
  P('barrel', 0, 23, 1, 1, 1); P('sack', 0, 24, 1, 1, 1); P('sack', 1, 24, 1, 1, 0); P('barrel', 5, 24, 1, 1, 3);
  const stair = spiral([21, 24], 2, (x, y, f) => f === 0 ? x >= 6 && x <= 21 && y >= 23 && y <= 24 : x === 21 && y === 23);
  const win0 = []; for (const x of [1, 4, 8, 11, 14]) win0.push({ side: 'f', i: x, kind: 'lancet' }); for (const x of [21, 23, 25]) win0.push({ side: 'f', i: x, kind: 'lancet' }); for (const y of [3, 4, 5]) win0.push({ side: 'r', i: y, kind: 'lancet' });
  win0.push({ side: 'l', i: 4, kind: 'lancet' }, { side: 'r', i: 16, kind: 'lancet' }, { side: 'r', i: 18, kind: 'lancet' }, { side: 'r', i: 11, kind: 'win' }, { side: 'r', i: 27, kind: 'win' }, { side: 'b', i: 9, kind: 'win' }, { side: 'b', i: 14, kind: 'win' }, { side: 'b', i: 19, kind: 'win' },
    { side: 'b', i: 2, kind: 'win' }, { side: 'l', i: 11, kind: 'win' }, { side: 'l', i: 15, kind: 'win' }, { side: 'l', i: 21, kind: 'win' }, ewin('v,22,17', 'win'), ewin('v,22,19', 'win'), ewin('h,4,9', 'lancet'), ewin('h,12,9', 'lancet'));
  const f0 = { f: 0, rooms: rooms0, doors: d0, props: A.list, windows: win0, stair: stair(0) };
  // upstairs in the east range: the dormitory of the friars' cubicles, the library at its north end
  const land = R(0, 'landing', 21, 23, 21, 24, { floor: 'boards' }), dorm = R(1, 'dorter', 22, 9, E, 24, { floor: 'boards' }), lib = R(2, 'library', 22, 25, E, N, { floor: 'boards' });
  const rooms1 = [land, dorm, lib], d1 = [door('v,22,23', 0, 1), door('h,25,25', 1, 2)], B = props(rooms1), Q = B.P;
  for (let y = 9; y <= 21; y += 2) { Q('pallet', 22, y, 2, 1, 1); Q('pallet', E - 1, y, 2, 1, 3); Q('chest', 22, y + 1, 1, 1, 1); Q('chest', E, y + 1, 1, 1, 3); }
  Q('press', 22, N, 2, 1, 0, { books: 1 }); Q('press', 25, N, 2, 1, 0, { books: 1 }); Q('desk', 22, 26, 1, 1, 1); Q('desk', E, 26, 1, 1, 3); Q('lectern', 25, 27, 1, 1, 0); Q('chest', E, 25, 1, 1, 3);
  const f1 = { f: 1, rooms: rooms1, doors: d1, props: B.list, stair: stair(1), windows: [{ side: 'r', i: 10, kind: 'win' }, { side: 'r', i: 14, kind: 'win' }, { side: 'r', i: 18, kind: 'win' }, { side: 'r', i: 22, kind: 'win' }, { side: 'r', i: 28, kind: 'win' }, { side: 'b', i: 24, kind: 'win' }, ewin('v,22,11', 'win'), ewin('v,22,15', 'win'), ewin('v,22,19', 'win')] };
  const names = { fnave: 'Nave', walkplace: 'Walking place', fchoir: "Friars' choir", cwalk: 'Cloister walk', garth: 'Cloister garth', guesthall: 'Guest hall', kitchen: 'Kitchen', refectory: 'Refectory', sacristy: 'Sacristy',
    chapterhouse: 'Chapter house', warming: 'Warming room', landing: 'Stair head', dorter: 'Dormitory', library: 'Library' };
  const zone = (f, x, y) => f === 0 && y <= 8 ? [x < 16 ? 'Nave' : x < 19 ? 'Walking place' : "Friars' choir", 'Friary church'] : null;
  const site = { w: 9, d: 10, storeys: 2, front: 'street', doors: [{ side: 'f', at: 5, what: 'walking place' }, { side: 'f', at: 1, what: 'west door' }], needs: ['edge', 'open ground for preaching outside the west door helps'],
    open: [{ x: 3, y: 4, w: 4, d: 4, what: 'cloister garth' }], rank: '2+ (1-2 orders per town), city 3-6' };
  return plan({ kind: 'friary', tier: 'church', Wi, Di, floors: [f0, f1], names, zone, site, doorX: 17, posts: false, core: { kind: 'spiral', cells: [[21, 24]] } });
}

// ---- a hospital of St John: the infirmary hall of beds open to its chapel at the east end, so the sick can see the altar from their beds;
// the master's lodging and the kitchen behind, with a herb garden.
export function planHospital(opt = {}) {
  const r = rngOf((opt.seed || 1) * 271 + 5), Wi = 25, Di = 19, E = Wi - 1, N = Di - 1, xc = 18;
  const hall = R(0, 'infirmary', 0, 0, xc - 1, 9, { floor: 'pave' }), chap = R(1, 'hchapel', xc, 0, E, 9, { floor: 'tiles' });
  const lodge = R(2, 'lodging', 0, 10, 5, N, { floor: 'floor' }), kit = R(3, 'kitchen', 6, 10, 11, 15, { floor: 'worn' }), gard = R(4, 'herbgarden', 6, 16, E, N, { open: 1, floor: 'grass' }), yd = R(5, 'kyard', 12, 10, E, 15, { open: 1, floor: 'yard' });
  const rooms0 = [hall, chap, lodge, kit, gard, yd];
  const d0 = [door('h,3,0', -1, 0, { street: 1 })]; for (let y = 0; y <= 9; y++) d0.push(door(`v,${xc},${y}`, 0, 1));
  d0.push(door('h,3,10', 0, 2), door('h,8,10', 0, 3), door('v,12,12', 3, 5), door('h,7,16', 3, 4));   // beside the first herb bed, not into it (QC r3)
  const A = props(rooms0), P = A.P;
  // beds down both long walls, each in its curtained bay; a hearth in the middle of the floor, a table for the sisters, chests at the bed feet
  for (let x = 1; x <= 15; x += 2) { if (x !== 3) P('sickbed', x, 0, 1, 2, 2); if (x !== 3) P('sickbed', x, 8, 1, 2, 0); }
  P('brazier', 8, 4, 1, 1, 0); P('table', 11, 4, 2, 1, 0); P('stool', 11, 5, 1, 1, 2); P('chest', 0, 4, 1, 1, 1); P('washtub', 15, 4, 1, 1, 0); P('bucket', 16, 5, 1, 1, 0); P('basket', 5, 5, 1, 1, 0);
  // the chapel: a screen with a wide door, the altar on the east wall, lights, an image of the Baptist
  for (let y = 0; y <= 9; y++) if (y < 3 || y > 6) P('parclose', xc, y, 1, 1, 1);
  P('altar', E, 4, 1, 2, 3); P('footpace', E - 1, 3, 1, 4, 3, { walk: 1 }); P('candlestand', E, 3, 1, 1, 3); P('candlestand', E, 6, 1, 1, 3); P('image', E, 0, 1, 1, 2); P('form', 20, 8, 2, 1, 0);
  // the master's lodging (hall below, chamber above), the kitchen with its hearth; the garden of herbs for the sick
  P('fireplace', 0, 12, 1, 2, 1); P('table', 2, 15, 2, 1, 0); P('chair', 2, 16, 1, 1, 2); P('desk', 5, N, 1, 1, 0); P('chest', 0, N, 1, 1, 1);
  P('hoodhearth', 6, 12, 1, 2, 1); P('table', 8, 13, 2, 1, 0); P('dresser', 11, 10, 1, 1, 2); P('barrel', 11, 15, 1, 1, 3); P('woodpile', 6, 15, 1, 1, 1);
  P('well', 15, 12, 1, 1, 0); P('washtub', 18, 11, 1, 1, 0); P('woodpile', E, 10, 1, 1, 3);
  for (const x of [8, 12, 16, 20]) P('garden', x, 16, 2, 2, 0); P('coop', E, N, 1, 1, 3);
  const stair = spiral([5, 10], 2, (x, y) => x >= 0 && x <= 5 && y >= 10 && y <= N);
  const f0 = { f: 0, rooms: rooms0, doors: d0, props: A.list, stair: stair(0), windows: [...[1, 6, 10, 14].map((i) => ({ side: 'f', i, kind: 'win' })), ...[19, 22].map((i) => ({ side: 'f', i, kind: 'lancet' })), { side: 'r', i: 4, kind: 'lancet' }, { side: 'r', i: 5, kind: 'lancet' },
    ewin('h,14,10', 'win'), ewin('h,1,10', 'grate'), ewin('h,20,10', 'lancet'), { side: 'l', i: 14, kind: 'win' }, ewin('v,6,17', 'win'), ewin('h,9,16', 'win')] };
  const ch = R(0, 'masterchamber', 0, 10, 5, N, { floor: 'boards' }), B = props([ch]), Q = B.P; Q('bed', 0, 16, 1, 2, 1); Q('chest', 0, 15, 1, 1, 1); Q('chair', 3, N, 1, 1, 0); Q('cupboard', 0, 11, 1, 1, 1);
  const f1 = { f: 1, rooms: [ch], doors: [], props: B.list, stair: stair(1), windows: [{ side: 'l', i: 13, kind: 'win' }, { side: 'b', i: 2, kind: 'win' }] };
  const names = { infirmary: 'Infirmary hall', hchapel: 'Chapel', lodging: "Master's lodging", kitchen: 'Kitchen', herbgarden: 'Herb garden', kyard: 'Kitchen yard', masterchamber: "Master's chamber" };
  const site = { w: 8, d: 6, storeys: 1, front: 'street', doors: [{ side: 'f', at: 1 }], needs: ['by a town gate or a bridge (travellers, the sick from outside)', 'garden behind'], open: [{ x: 2, y: 3, w: 6, d: 3, what: 'herb garden and kitchen yard' }], rank: '1+, one; walled towns may have a leper house outside the walls too' };
  return plan({ kind: 'hospital', tier: 'church', Wi, Di, floors: [f0, f1], names, site, doorX: 3, posts: false, core: { kind: 'spiral', cells: [[5, 10]] } });
}

// ---- a grammar school: one long schoolroom (master's chair on a step at one end, the usher at the other, forms round the walls), boarders' loft above,
// the master's house joined to it.
export function planSchool(opt = {}) {
  const r = rngOf((opt.seed || 1) * 389 + 9), Wi = 19, Di = 10, E = Wi - 1, N = Di - 1, xs = 12;
  const sch = R(0, 'schoolroom', 0, 0, xs - 1, N, { floor: 'boards' }), mh = R(1, 'masterhall', xs, 0, E, N, { floor: 'worn' });
  const d0 = [door('h,5,0', -1, 0, { street: 1 }), door('h,15,0', -1, 1, { street: 1 }), door('v,12,6', 0, 1)], A = props([sch, mh]), P = A.P;
  P('dais', 9, 3, 3, 3, 3, { walk: 1 }); P('chairstate', 11, 4, 1, 1, 3); P('desk', 10, 4, 1, 1, 3); P('press', 11, 0, 1, 2, 3, { books: 1 }); P('desk', 0, 4, 1, 1, 1); P('stool', 1, 4, 1, 1, 1);
  for (const x of [1, 4, 6]) { P('form', x, N, 2, 1, 0); if (x !== 4) P('form', x, 0, 2, 1, 2); } P('form', 3, 3, 1, 2, 1); P('form', 7, 3, 1, 2, 3); P('form', 3, 6, 1, 2, 1); P('form', 7, 6, 1, 2, 3); P('chest', 0, N, 1, 1, 1);
  P('fireplace', E, 3, 1, 2, 3); P('table', 14, 4, 2, 1, 0); P('chair', 14, 5, 1, 1, 2); P('cupboard', E, N, 1, 1, 3); P('form', 14, 3, 2, 1, 2); P('chest', 12, N, 1, 1, 0);
  const stair = spiral([12, 0], 2, (x, y) => x >= xs && y <= N);
  const f0 = { f: 0, rooms: [sch, mh], doors: d0, props: A.list, stair: stair(0), windows: [...[1, 3, 8, 10].map((i) => ({ side: 'f', i, kind: 'win' })), ...[1, 4, 7, 10].map((i) => ({ side: 'b', i, kind: 'win' })), { side: 'l', i: 5, kind: 'win' }, { side: 'f', i: 17, kind: 'win' }, { side: 'b', i: 15, kind: 'win' }] };
  const loft = R(0, 'boarders', 0, 0, xs - 1, N, { floor: 'boards' }), mc = R(1, 'masterchamber', xs, 0, E, N, { floor: 'boards' }), B = props([loft, mc]), Q = B.P;
  for (const x of [0, 2, 4, 6, 8]) Q(x % 4 ? 'pallet' : 'bed', x, N - 1, 1, 2, 0); Q('chest', 10, N, 1, 1, 0); for (const x of [1, 5]) Q('chest', x, 0, 1, 1, 2);
  Q('greatbed', 16, 7, 2, 2, 0); Q('chest', 15, N, 1, 1, 0); Q('desk', E, 2, 1, 1, 3); Q('press', 15, 0, 2, 1, 2, { books: 1 }); Q('chair', 17, 2, 1, 1, 1);
  const f1 = { f: 1, rooms: [loft, mc], doors: [door('v,12,5', 0, 1)], props: B.list, stair: stair(1), windows: [...[2, 9].map((i) => ({ side: 'f', i, kind: 'win' })), { side: 'f', i: 16, kind: 'win' }, { side: 'l', i: 5, kind: 'win' }] };
  const names = { schoolroom: 'Schoolroom', masterhall: "Master's hall", boarders: "Boarders' loft", masterchamber: "Master's chamber" };
  const site = { w: 6, d: 3, storeys: 2, front: 'street', doors: [{ side: 'f', at: 2 }, { side: 'f', at: 5 }], needs: ['near the parish church or in its churchyard'], open: [], rank: '1+, one (chantry or guild school)' };
  return plan({ kind: 'school', tier: 'merchant', Wi, Di, floors: [f0, f1], names, site, doorX: 5, core: { kind: 'spiral', cells: [[12, 0]] } });
}

// ---- a hotel (fork, the modern settings' lodging): not an inn round a yard but a block. The lobby on the street with the
// front desk and a lounge; a corridor back through the ground floor to the lift and the stair, the bar and breakfast room
// off it, the kitchen behind; the manager's office, the luggage room and the washrooms across. Two floors of guest rooms
// above, each with its own bathroom, either side of a corridor ending at the lift and stair. Cars park outside.
// Same footprint as the coaching inn (towngen reserves that lot), so the town plan does not change under it.
export function planHotel(opt = {}) {
  const r = rngOf((opt.seed || 1) * 433 + 7), Wi = 16, Di = 22, E = Wi - 1, N = Di - 1, cx0 = 7, cx1 = 8, fy = 8, st = [cx1, N];
  const stair = flight([[cx0, 16], [cx0, 17], [cx0, 18]], [cx0, 15], [cx0, 19], 3);   // a straight flight up the corridor, climbing away from the street (QC r2: a 1-cell spiral at the dead end)
  // ---- ground floor
  const lob = R(0, 'lobby', 0, 0, E, fy - 1, { floor: 'hall' }), cor = R(1, 'corridor', cx0, fy, cx1, N, { floor: 'floor' });
  const bar = R(2, 'barroom', 0, fy, cx0 - 1, 15, { floor: 'floor' }), kit = R(3, 'kitchen', 0, 16, cx0 - 1, N, { floor: 'worn' });
  const off = R(4, 'office', cx1 + 1, fy, E, 11, { floor: 'floor' }), lug = R(5, 'luggage', cx1 + 1, 12, E, 16, { floor: 'worn' }), wc = R(6, 'washrooms', cx1 + 1, 17, E, N, { floor: 'worn' });
  const rooms0 = [lob, cor, bar, kit, off, lug, wc];
  const d0 = [door('h,7,0', -1, 0, { street: 1 }), door('h,8,0', -1, 0, { street: 1 }), door(`h,7,${fy}`, 0, 1), door(`h,8,${fy}`, 0, 1), door(`h,3,${fy}`, 0, 2), door(`h,13,${fy}`, 0, 4),
    door(`v,${cx0},12`, 2, 1), door(`v,${cx0},20`, 3, 1), door('h,6,16', 2, 3), door(`v,${cx1 + 1},14`, 1, 5), door(`v,${cx1 + 1},19`, 1, 6)];
  const A = props(rooms0), P = A.P;
  // the lobby: the front desk on the right with the key rack behind it, a lounge of sofas and low tables on the left, a luggage trolley by the door
  P('counter', 12, 2, 1, 4, 3); P('chair', 14, 3, 1, 1, 1); P('keyrack', E, 2, 1, 2, 3); P('shelf', E, 5, 1, 1, 3); P('desk', 13, 0, 2, 1, 2);
  P('settle', 0, 1, 1, 2, 1); P('table', 1, 1, 1, 2, 0, { plain: 1 }); P('chair', 2, 1, 1, 1, 3); P('chair', 2, 2, 1, 1, 3);
  P('settle', 0, 4, 1, 2, 1); P('table', 1, 4, 1, 2, 0, { plain: 1 }); P('settle', 10, 5, 2, 1, 2); P('sideboard', 10, 7, 2, 1, 0); P('trolley', 5, 0, 1, 1, 2);
  // the bar and breakfast room: the bar counter along the back, tables for two and four, the breakfast buffet on the wall
  P('counter', 1, 14, 4, 1, 0); P('shelf', 0, 15, 1, 1, 1); P('shelf', 3, 15, 1, 1, 0); for (const x of [2, 3]) P('stool', x, 13, 1, 1, 0);   // room behind the bar for the bartender (QC r2)
  for (const [x, y] of [[1, 9], [4, 9], [1, 11], [4, 11]]) { P('table', x, y, 1, 1, 0); P('chair', x + 1, y, 1, 1, 3); if (r() < .7) P('chair', x, y + 1, 1, 1, 2); }
  P('sideboard', 6, 8, 1, 2, 3);
  // the kitchen: stoves, the steel counter, the pass, cold store and racks
  P('stove', 0, 17, 1, 2, 1); P('worktop', 2, N, 3, 1, 0); P('table', 2, 18, 2, 1, 0); P('cupboard', 5, N, 1, 1, 0); P('rack', 0, 20, 1, 1, 1); P('crate', 5, 16, 1, 1, 2);
  // the back office, the luggage room, the washrooms
  P('desk', E, 9, 1, 2, 3); P('chair', 14, 9, 1, 1, 1); P('shelf', 10, fy, 1, 1, 2); P('coffer', E, 11, 1, 1, 3); P('shelf', 9, 11, 1, 1, 1);
  P('rack', E, 12, 1, 2, 3); P('chest', E, 15, 1, 1, 3); P('trolley', 10, 16, 1, 1, 0); P('chest', 11, 16, 1, 1, 0);
  for (const x of [12, 13, 14, E]) P('wcstall', x, N - 1, 1, 2, 0); P('washstand', 10, 17, 1, 1, 2); P('washstand', 12, 17, 1, 1, 2);
  // the lift beside the stair at the end of the corridor
  const lift = (Q) => Q('lift', cx1, N - 1, 1, 1, 3);   // in the corridor's side wall, the stair beyond it
  lift(P);
  const f0 = { f: 0, rooms: rooms0, doors: d0, props: A.list, stair: stair(0),
    windows: [...[1, 3, 5, 10, 12, 14].map((i) => ({ side: 'f', i, kind: 'win' })), ...[9, 11, 13].map((i) => ({ side: 'l', i, kind: 'win' })), { side: 'l', i: 18, kind: 'win' }, { side: 'r', i: 9, kind: 'win' }, { side: 'r', i: 14, kind: 'win' }] };
  // ---- the guest floors: a corridor from the stair to the front, two rooms across the front and three a side, each with its bathroom by the door
  // a guest room is three rooms: the little entry off the corridor, the bathroom beside it, the bedroom at the window
  const floor = (f) => {
    const rooms = [R(0, 'hallway', cx0, 4, cx1, N, { floor: 'floor' })], doors = [], wins = [], Q0 = { list: [] };
    const add = (t, x0, y0, x1, y1, fl) => { const id = rooms.length; rooms.push(R(id, t, x0, y0, x1, y1, { floor: fl })); return id; };
    const B = [];
    // the front pair (window wall at the street): bedroom on the outer side, entry and bathroom by the corridor
    { const bd = add('guestroom', 0, 0, 4, 3, 'floor'), ba = add('ensuite', 5, 0, cx0, 1, 'worn'), en = add('entry', 5, 2, cx0, 3, 'floor');
      doors.push(door('h,7,4', 0, en), door('h,6,2', en, ba), door('v,5,3', en, bd)); B.push({ bd, ba, front: 1, L: 1, bx: [5, cx0], by: [0, 1], room: [0, 0, 4, 3] }); }
    { const bd = add('guestroom', 11, 0, E, 3, 'floor'), ba = add('ensuite', cx1, 0, 10, 1, 'worn'), en = add('entry', cx1, 2, 10, 3, 'floor');
      doors.push(door('h,8,4', 0, en), door('h,9,2', en, ba), door('v,11,3', en, bd)); B.push({ bd, ba, front: 1, L: 0, bx: [cx1, 10], by: [0, 1], room: [11, 0, E, 3] }); }
    // three a side (window wall at the side): bathroom and entry by the corridor, bedroom against the outer wall
    for (const [y0, y1] of [[4, 9], [10, 15], [16, N]]) {
      { const bd = add('guestroom', 0, y0, 3, y1, 'floor'), ba = add('ensuite', 4, y0, cx0 - 1, y0 + 2, 'worn'), en = add('entry', 4, y0 + 3, cx0 - 1, y1, 'floor');
        doors.push(door(`v,${cx0},${y0 + 3}`, 0, en), door(`h,5,${y0 + 3}`, en, ba), door(`v,4,${y1}`, en, bd)); B.push({ bd, ba, L: 1, bx: [4, cx0 - 1], by: [y0, y0 + 2], room: [0, y0, 3, y1] }); }
      { const bd = add('guestroom', 12, y0, E, y1, 'floor'), ba = add('ensuite', cx1 + 1, y0, 11, y0 + 2, 'worn'), en = add('entry', cx1 + 1, y0 + 3, 11, y1, 'floor');
        doors.push(door(`v,${cx1 + 1},${y0 + 3}`, 0, en), door(`h,10,${y0 + 3}`, en, ba), door(`v,12,${y1}`, en, bd)); B.push({ bd, ba, L: 0, bx: [cx1 + 1, 11], by: [y0, y0 + 2], room: [12, y0, E, y1] }); }
      wins.push({ side: 'l', i: y0 + 1, kind: 'win' }, { side: 'l', i: y0 + 4, kind: 'win' }, { side: 'r', i: y0 + 1, kind: 'win' }, { side: 'r', i: y0 + 4, kind: 'win' });
    }
    const T = props(rooms), Q = T.P;
    for (const b of B) {
      const [x0, y0, x1, y1] = b.room, [bx0, bx1] = b.bx, [by0, by1] = b.by;
      // the bathroom: the bath along its far wall, the toilet and the basin by the door
      if (b.front) { Q('bathtub', b.L ? bx0 : bx0 + 1, by0, 2, 1, 2); Q('closestool', b.L ? bx1 : bx0, by0, 1, 1, 2); Q('washstand', b.L ? bx0 : bx1, by1, 1, 1, b.L ? 1 : 3); }
      else { Q('bathtub', bx0, by0, 3, 1, 2); Q('closestool', b.L ? bx0 : bx1, by1, 1, 1, b.L ? 1 : 3); Q('washstand', b.L ? bx1 : bx0, by1, 1, 1, b.L ? 3 : 1); }
      if (b.front) {   // bed head to the side wall, desk under the window
        Q(r() < .5 ? 'kingbed' : 'bed', b.L ? x0 : x1 - 1, 2, 2, 2, b.L ? 1 : 3); Q('chest', b.L ? x0 : x1, 1, 1, 1, b.L ? 1 : 3); Q('desk', b.L ? x0 + 2 : x1 - 2, 0, 1, 1, 2); Q('chair', b.L ? x0 + 3 : x1 - 3, 0, 1, 1, b.L ? 1 : 3);
      } else {   // bed head to the inner wall, night tables, the desk and the wardrobe at either end
        const bx = b.L ? x1 - 1 : x0, rot = b.L ? 3 : 1, wall = b.L ? x1 : x0;
        Q(r() < .5 ? 'kingbed' : 'bed', bx, y0 + 2, 2, 2, rot); Q('chest', wall, y0 + 1, 1, 1, rot);
        Q('desk', b.L ? x0 : x1, y0, 1, 1, b.L ? 1 : 3); Q('chair', b.L ? x0 + 1 : x1 - 1, y0, 1, 1, b.L ? 1 : 3); Q('settle', b.L ? x0 + 1 : x1 - 2, y1, 2, 1, 0);
      }
    }
    // the wardrobe and the luggage rack stand in the entry, by the corridor wall
    for (const q of rooms) if (q.t === 'entry') { const L = q.x0 < cx0, front = q.y0 < 4; if (front) Q('wardrobe', L ? q.x0 : q.x1, q.y0, 1, 1, 2); else { Q('wardrobe', L ? q.x1 : q.x0, q.y1, 1, 1, L ? 3 : 1); Q('bench', L ? q.x0 + 1 : q.x1 - 1, q.y1, 1, 1, 0); } }
    lift(Q);
    return { f, rooms, doors, props: T.list, stair: stair(f), windows: [...[1, 3, 12, 14].map((i) => ({ side: 'f', i, kind: 'win' })), ...wins] };
  };
  const f1 = floor(1), f2 = floor(2);
  const names = { lobby: 'Lobby', corridor: 'Corridor', barroom: 'Bar and breakfast room', kitchen: 'Kitchen', office: "Manager's office", luggage: 'Luggage room', washrooms: 'Washrooms',
    hallway: 'Corridor', guestroom: 'Guest room', ensuite: 'Bathroom', entry: 'Entry' };
  const site = { w: 5, d: U(Di), storeys: 3, front: 'street', doors: [{ side: 'f', at: 2 }], needs: ['main road or square', 'a car park beside or behind'], open: [], rank: '1+' };
  return plan({ kind: 'hotel', tier: 'merchant', Wi, Di, floors: [f0, f1, f2], names, site, doorX: 7, core: { kind: 'flight', cells: [[cx0, 16], [cx0, 17], [cx0, 18]] } });
}

// ---- a modern great house (fork; the setting kits' `mansion`): a detached villa on the inn's lot. Entrance hall with the stair,
// living room and dining room either side of it, kitchen and study behind, a back hall to the garden and the garage; four
// bedrooms upstairs (the main one with its own bathroom and dressing room) round a landing, and the family bathroom.
export function planVilla(opt = {}) {
  const r = rngOf((opt.seed || 1) * 457 + 11), Wi = 16, Di = 22, E = Wi - 1, N = Di - 1, hx0 = 6, hx1 = 9, by = 15, st = [hx1, 6];
  const stair = flight([[8, 10], [8, 11], [8, 12]], [8, 9], [8, 13], 2);   // a straight flight up the back hall (QC r3: a spiral)
  const hall = R(0, 'hallv', hx0, 0, hx1, 7, { floor: 'hall' }), liv = R(1, 'living', 0, 0, hx0 - 1, 9, { floor: 'floor' }), gar = R(8, 'garage', hx1 + 1, 0, E, 5, { floor: 'worn' });   // the garage on the street (QC: its car door used to open onto the back edge, where no lane is guaranteed)
  const back = R(3, 'backhall', hx0, 8, hx1, by, { floor: 'hall' }), kit = R(4, 'kitchen', 0, 10, hx0 - 1, by, { floor: 'worn' }), din = R(2, 'dining', hx1 + 1, 6, E, 12, { floor: 'floor' }), util = R(6, 'utility', hx1 + 1, 13, 13, by, { floor: 'worn' }), wc = R(9, 'wc', 14, 13, E, by, { floor: 'worn' });
  const gard = R(7, 'garden', 0, by + 1, 9, N, { open: 1, floor: 'grass' }), study = R(5, 'study', 10, by + 1, E, N, { floor: 'floor' });   // a garden office
  const rooms0 = [hall, liv, din, back, kit, study, util, gard, gar, wc];
  const d0 = [door('h,7,0', -1, 0, { street: 1 }), door('h,8,0', -1, 0, { street: 1 }), door('v,6,3', 0, 1), door('v,10,4', 0, 8), door('v,10,7', 0, 2), door('h,7,8', 0, 3), door('h,8,8', 0, 3),
    door('v,6,12', 3, 4), door('h,2,10', 1, 4), door('v,10,10', 3, 2), door('v,10,14', 3, 6), door('h,7,16', 3, 7), door('h,8,16', 3, 7), door('v,10,19', 7, 5), door('v,14,14', 6, 9)]; for (const x of [11, 12, 13]) d0.push(door(`h,${x},0`, -1, 8, { street: 1 }));   // the garage door onto the street
  const A = props(rooms0), P = A.P;
  P('table', hx0, 1, 1, 2, 1, { plain: 1 }); P('shelf', hx1, 1, 1, 1, 3); P('candlestand', hx0, 5, 1, 1, 1);   // a console table, not a television (QC r4)
  P('settle', 0, 3, 1, 3, 1); P('table', 2, 3, 1, 2, 0); P('chair', 2, 7, 1, 1, 2); P('chair', 4, 6, 1, 1, 3); P('fireplace', 0, 7, 1, 2, 1); P('shelf', 5, 9, 1, 1, 0); P('candlestand', 0, 0, 1, 1, 1); P('shelf', 3, 9, 1, 1, 0);
  P('longtable', 12, 8, 2, 3, 0, { nochair: 1 }); for (const y of [8, 9, 10]) { P('chair', 11, y, 1, 1, 1); P('chair', 14, y, 1, 1, 3); } P('dresser', 12, 12, 2, 1, 0); P('shelf', E, 6, 1, 1, 3); P('sideboard', 5, 4, 1, 2, 3);   // the television in the living room, facing the sofa
  P('stove', 0, 12, 1, 2, 1); P('worktop', 1, by, 3, 1, 0); P('dresser', 4, by, 1, 1, 0); P('table', 2, 12, 2, 1, 0); P('chair', 2, 13, 1, 1, 2); P('chair', 3, 13, 1, 1, 2); P('cupboard', 0, 10, 1, 1, 1);
  P('desk', E, 17, 1, 2, 3); P('chair', 14, 18, 1, 1, 1); P('shelf', 11, N, 1, 1, 0); P('shelf', 12, N, 1, 1, 0); P('settle', 12, 16, 2, 1, 2);
  P('washtub', 11, 13, 1, 1, 2); P('rack', 13, by, 1, 1, 0); P('closestool', E, by, 1, 1, 3); P('washstand', E, 13, 1, 1, 3);   // the downstairs WC walled off the utility room (QC r3)
  P('garden', 1, 18, 2, 2, 0); P('garden', 5, 18, 2, 2, 0); P('table', 2, 16, 2, 1, 0); P('chair', 1, 16, 1, 1, 1);
  P('wagon', 11, 1, 2, 3, 0); P('rack', E, 1, 1, 2, 3); P('crate', 14, 5, 1, 1, 3); P('bikerack', E, 4, 1, 1, 3);
  const f0 = { f: 0, rooms: rooms0, doors: d0, props: A.list, stair: stair(0),
    windows: [...[1, 3].map((i) => ({ side: 'f', i, kind: 'win' })), { side: 'l', i: 4, kind: 'win' }, { side: 'l', i: 12, kind: 'win' }, { side: 'r', i: 9, kind: 'win' }, { side: 'r', i: 18, kind: 'win' }, ewin('h,3,16', 'win'), ewin('h,14,16', 'win')] };
  // upstairs over the house (rows 0..by): the landing, four bedrooms, the main bathroom
  const land = R(0, 'landing', hx0, 0, hx1, by, { floor: 'floor' }), mb = R(1, 'mainbed', 0, 0, hx0 - 1, 7, { floor: 'floor' }), en = R(2, 'ensuite', 0, 8, 2, 10, { floor: 'worn' }), dr = R(3, 'dressing', 3, 8, hx0 - 1, 10, { floor: 'floor' });
  const b2 = R(4, 'bedroom', hx1 + 1, 0, E, 7, { floor: 'floor' }), bath = R(5, 'bathroom', hx1 + 1, 8, E, 10, { floor: 'worn' }), b3 = R(6, 'bedroom', 0, 11, hx0 - 1, by, { floor: 'floor' }), b4 = R(7, 'bedroom', hx1 + 1, 11, E, by, { floor: 'floor' });
  const rooms1 = [land, mb, en, dr, b2, bath, b3, b4];
  const d1 = [door('v,6,3', 0, 1), door('v,6,9', 0, 3), door('v,3,9', 3, 2), door('h,4,8', 1, 3), door('v,10,3', 0, 4), door('v,10,9', 0, 5), door('v,6,13', 0, 6), door('v,10,13', 0, 7)];
  const B = props(rooms1), Q = B.P;
  Q('kingbed', 0, 2, 2, 2, 1); Q('chest', 0, 1, 1, 1, 1); Q('chest', 0, 4, 1, 1, 1); Q('settle', 3, 0, 2, 1, 2); Q('desk', 5, 6, 1, 1, 3); Q('chair', 4, 6, 1, 1, 1);
  Q('bathtub', 0, 8, 2, 1, 2); Q('closestool', 0, 10, 1, 1, 1); Q('washstand', 2, 10, 1, 1, 0); Q('wardrobe', 5, 8, 1, 1, 3); Q('wardrobe', 5, 10, 1, 1, 3);
  Q(r() < .5 ? 'kingbed' : 'bed', 14, 2, 2, 2, 3); Q('chest', E, 1, 1, 1, 3); Q('wardrobe', 10, 0, 1, 1, 2); Q('desk', 12, 7, 1, 1, 0); Q('chair', 12, 6, 1, 1, 2);
  Q('bathtub', 13, 8, 3, 1, 2); Q('closestool', E, 10, 1, 1, 3); Q('washstand', 12, 10, 1, 1, 0);
  Q('bed', 0, 12, 2, 1, 1); Q('chest', 0, 14, 1, 1, 1); Q('desk', 4, by, 1, 1, 0); Q('chair', 4, 14, 1, 1, 2); Q('wardrobe', 5, 11, 1, 1, 3);
  Q('bed', 14, 12, 2, 1, 3); Q('chest', E, 14, 1, 1, 3); Q('desk', 11, by, 1, 1, 0); Q('chair', 11, 14, 1, 1, 2); Q('shelf', 10, 11, 1, 1, 1);
  Q('settle', hx0, by, 2, 1, 0); Q('shelf', hx1, 12, 1, 1, 3);
  const f1 = { f: 1, rooms: rooms1, doors: d1, props: B.list, stair: stair(1), windows: [...[1, 3, 12, 14].map((i) => ({ side: 'f', i, kind: 'win' })), { side: 'l', i: 4, kind: 'win' }, { side: 'l', i: 13, kind: 'win' }, { side: 'r', i: 4, kind: 'win' }, { side: 'r', i: 13, kind: 'win' }, ewin('h,8,16', 'win')] };
  const names = { hallv: 'Entrance hall', living: 'Living room', dining: 'Dining room', backhall: 'Back hall', kitchen: 'Kitchen', study: 'Study', utility: 'Utility room', wc: 'WC', garden: 'Garden', garage: 'Garage',
    landing: 'Landing', mainbed: 'Main bedroom', ensuite: 'Bathroom', dressing: 'Dressing room', bedroom: 'Bedroom', bathroom: 'Bathroom' };
  const site = { w: 5, d: U(Di), storeys: 2, front: 'street', doors: [{ side: 'f', at: 2 }], needs: ['a quiet street'], open: [{ x: 0, y: 5, w: 3, d: 2, what: 'back garden' }], rank: '2+' };
  return plan({ kind: 'villa', tier: 'patrician', Wi, Di, floors: [f0, f1], names, site, doorX: 7, core: { kind: 'flight', cells: [[8, 10], [8, 11], [8, 12]] } });
}

// ---- a capsule hotel (cyber) or a pod hostel (space) on the inn's lot (QC layouts r2: the setting's sign says "Capsule hotel"
// / "Hostel" over a four-star block). A small front desk and a vending lounge, the locker room and the shared showers and
// toilets, then halls of sleeping pods stacked two high in rows off an aisle; a lounge and two more pod halls upstairs.
export function planCapsule(opt = {}) {
  const Wi = 16, Di = 22, E = Wi - 1, N = Di - 1, cx0 = 7, cx1 = 8, st = [cx1, N], hostel = !!opt.hostel;
  const stair = flight([[cx1, 17], [cx1, 18], [cx1, 19]], [cx1, 16], [cx1, 20], 2);
  const podRow = (Q, x, y0, y1, rot) => { for (let y = y0; y <= y1; y++) Q('capsule', x, y, 2, 1, rot); };
  // ground floor
  const lob = R(0, 'lobby', 0, 0, E, 3, { floor: 'hall' }), cor = R(1, 'corridor', cx0, 4, cx1, N, { floor: 'floor' }), lock = R(2, 'lockers', 0, 4, cx0 - 1, 9, { floor: 'worn' });
  const wash = R(3, 'washroom', 0, 10, cx0 - 1, N, { floor: 'worn' }), pods = R(4, 'podhall', cx1 + 1, 4, E, N, { floor: 'floor' });
  const d0 = [door('h,7,0', -1, 0, { street: 1 }), door('h,8,0', -1, 0, { street: 1 }), door('h,7,4', 0, 1), door('h,8,4', 0, 1), door(`v,${cx0},6`, 1, 2), door(`v,${cx0},12`, 1, 3), door(`v,${cx1 + 1},6`, 1, 4), door(`v,${cx1 + 1},16`, 1, 4)];
  const A = props([lob, cor, lock, wash, pods]), P = A.P;
  P('counter', 12, 1, 3, 1, 2); P('chair', 13, 0, 1, 1, 0); P('shelf', E, 0, 1, 1, 3); P('cupboard', 0, 0, 1, 1, 1); P('cupboard', 1, 0, 1, 1, 2); P('settle', 3, 3, 2, 1, 0); P('table', 3, 2, 1, 1, 0); P('candlestand', 10, 3, 1, 1, 0);
  for (let y = 4; y <= 9; y++) if (y !== 6) P('rack', 0, y, 1, 1, 1); for (const y of [4, 5, 7, 8, 9]) P('rack', cx0 - 1, y, 1, 1, 3); P('form', 3, 6, 2, 1, 0);
  for (const x of [0, 1, 2]) P('shower', x, 10, 1, 2, 2); for (const x of [0, 1, 2, 3]) P('wcstall', x, N - 1, 1, 2, 0); P('washstand', cx0 - 1, 14, 1, 1, 3); P('washstand', cx0 - 1, 15, 1, 1, 3); P('washstand', cx0 - 1, 16, 1, 1, 3);
  podRow(P, E - 1, 4, N, 3); podRow(P, cx1 + 1, 8, 15, 1); podRow(P, cx1 + 1, 18, N, 1);
  const lift = (Q) => Q('lift', cx0, N - 1, 1, 1, 1); lift(P);
  const f0 = { f: 0, rooms: [lob, cor, lock, wash, pods], doors: d0, props: A.list, stair: stair(0), windows: [...[1, 3, 12, 14].map((i) => ({ side: 'f', i, kind: 'win' }))] };
  // upstairs: the lounge over the lobby, pod halls either side of the corridor
  const lo = R(0, 'lounge', 0, 0, E, 3, { floor: 'floor' }), c1 = R(1, 'corridor', cx0, 4, cx1, N, { floor: 'floor' }), pl1 = R(2, 'podhall', 0, 8, cx0 - 1, N, { floor: 'floor' }), pr1 = R(3, 'podhall', cx1 + 1, 4, E, N, { floor: 'floor' }), w1 = R(4, 'washroom', 0, 4, cx0 - 1, 7, { floor: 'worn' });
  const d1 = [door('h,7,4', 0, 1), door('h,8,4', 0, 1), door(`v,${cx0},6`, 1, 4), door(`v,${cx0},16`, 1, 2), door(`v,${cx1 + 1},6`, 1, 3), door(`v,${cx1 + 1},16`, 1, 3)];
  const B = props([lo, c1, pl1, pr1, w1]), Q = B.P;
  for (const x of [0, 1, 2]) Q('wcstall', x, 4, 1, 2, 2); for (const x of [4, 5]) Q('shower', x, 4, 1, 2, 2); Q('washstand', 0, 7, 1, 1, 1); Q('washstand', 2, 7, 1, 1, 0);   // a washroom on the pod floor too (QC r3)
  for (const x of [1, 4, 11, 14]) { Q('table', x, 1, 1, 1, 0); Q('chair', x, 2, 1, 1, 2); } Q('cupboard', 6, 0, 1, 1, 2); Q('cupboard', 9, 0, 1, 1, 2); Q('settle', 7, 0, 2, 1, 2);
  podRow(Q, 0, 8, N, 1); podRow(Q, cx0 - 2, 10, 15, 3); podRow(Q, cx0 - 2, 18, N, 3); podRow(Q, E - 1, 4, N, 3); podRow(Q, cx1 + 1, 8, 15, 1); podRow(Q, cx1 + 1, 18, N, 1); lift(Q);
  const f1 = { f: 1, rooms: [lo, c1, pl1, pr1, w1], doors: d1, props: B.list, stair: stair(1), windows: [...[1, 4, 11, 14].map((i) => ({ side: 'f', i, kind: 'win' }))] };
  const names = hostel ? { lobby: 'Front desk', corridor: 'Corridor', lockers: 'Locker room', washroom: 'Hygiene unit', podhall: 'Bunk pods', lounge: 'Lounge' }
    : { lobby: 'Front desk', corridor: 'Corridor', lockers: 'Locker room', washroom: 'Showers and toilets', podhall: 'Capsule hall', lounge: 'Lounge' };
  return plan({ kind: 'capsule', tier: 'merchant', Wi, Di, floors: [f0, f1], names, site: { w: 5, d: U(Di), storeys: 2, front: 'street', doors: [{ side: 'f', at: 2 }], needs: [], open: [], rank: '1+' }, doorX: 7, posts: false, core: { kind: 'flight', cells: [[cx1, 17], [cx1, 18], [cx1, 19]] } });
}

// ---- a town mansion (fork; the medieval `mansion`, until now the coaching inn's plan; QC layouts r3). A merchant's or a
// lord's town house on the inn's lot: the street range with the porter's lodge, the gate passage (the stair turret at its
// end) and the counting house; the court with the well; the great hall across the back (the high table on its dais, the
// hearth on the side wall) with the buttery and the kitchen beside it; the garden and the privy behind. Upstairs over the
// street range: the solar, the guest chamber, the garderobe and the wardrobe.
export function planManor(opt = {}) {
  const r = rngOf((opt.seed || 1) * 613 + 5), Wi = 16, Di = 22, E = Wi - 1, N = Di - 1, st = [9, 6], hy0 = 12, hy1 = 18;
  const stair = spiral(st, 2, (x, y) => x >= 6 && x <= 9 && y <= 7);
  const lodge = R(0, 'lodge', 0, 0, 5, 7, { floor: 'worn' }), pass = R(1, 'gatepass', 6, 0, 9, 7, { floor: 'pave' }), count = R(2, 'counting', 10, 0, E, 7, { floor: 'boards' });
  const court = R(3, 'mcourt', 0, 8, E, hy0 - 1, { open: 1, floor: 'yard' }), hall = R(4, 'greathall', 0, hy0, 10, hy1, { floor: 'hall' }), but = R(5, 'buttery', 11, hy0, E, 14, { floor: 'worn' });
  const kit = R(6, 'kitchen', 11, 15, E, N, { floor: 'worn' }), gard = R(7, 'garden', 2, hy1 + 1, 10, N, { open: 1, floor: 'grass' }), priv = R(8, 'privy', 0, hy1 + 1, 1, N, { floor: 'earth' });
  const rooms0 = [lodge, pass, count, court, hall, but, kit, gard, priv];
  const d0 = [door('h,7,0', -1, 1, { street: 1 }), door('h,8,0', -1, 1, { street: 1 }), door('v,6,3', 1, 0), door('v,10,3', 1, 2), door('h,7,8', 1, 3), door('h,8,8', 1, 3),
    door(`h,4,${hy0}`, 3, 4), door(`h,5,${hy0}`, 3, 4), door(`h,13,${hy0}`, 3, 5), door(`v,11,${hy0 + 1}`, 4, 5), door('h,13,15', 5, 6), door(`v,11,${hy1 + 1}`, 6, 7), door(`h,6,${hy1 + 1}`, 4, 7), door(`v,2,${hy1 + 2}`, 7, 8)];
  const A = props(rooms0), P = A.P;
  // the porter's lodge: his bed, chest and fire, a table by the door
  P('bed', 0, 1, 2, 1, 1); P('chest', 0, 2, 1, 1, 1); P('hearth', 0, 5, 1, 2, 1); P('table', 3, 5, 1, 1, 0); P('stool', 3, 6, 1, 1, 0); P('candlestand', 5, 7, 1, 1, 0);
  // the gate passage: a bench, a lantern; the counting house: the desk, the strongbox, the scales, the books
  P('settle', 6, 5, 1, 2, 1); P('candlestand', 6, 1, 1, 1, 1);
  P('desk', E, 2, 1, 2, 3); P('chair', 14, 2, 1, 1, 1); P('press', E, 5, 1, 2, 3, { books: 1 }); P('townchest', 10, 7, 1, 1, 0); P('scales', 12, 2, 1, 1, 0); P('shelf', 10, 6, 1, 1, 1);
  // the court: the well, the horse trough, a tree in a bed
  P('well', 2, 9, 1, 1, 0); P('trough', 11, 10, 2, 1, 0); P('garden', 14, 8, 2, 2, 0);
  // the great hall: the high table on the dais at the back, the lord's chair, the long table with its forms, the hearth, the plate cupboard
  P('dais', 1, hy1 - 1, 8, 2, 0, { walk: 1 }); P('longtable', 2, hy1 - 1, 4, 1, 0, { nochair: 1 }); P('chairstate', 3, hy1, 1, 1, 0); P('chair', 4, hy1, 1, 1, 0); P('chair', 2, hy1, 1, 1, 0);
  P('longtable', 2, hy0 + 2, 5, 1, 0, { nochair: 1 }); P('form', 2, hy0 + 1, 5, 1, 0); P('form', 2, hy0 + 3, 5, 1, 0); P('hearth', 0, hy0 + 1, 1, 2, 1); P('dresser', 10, hy0 + 4, 1, 1, 3); P('candlestand', 9, hy0 + 1, 1, 1, 0);
  P('hanging', 8, hy1, 2, 1, 0);
  // the buttery: ale and wine; the kitchen: the hooded hearth, the oven, the work table, the sink, the wood
  P('stillage', 14, hy0, 2, 1, 0); P('barrel', E, 14, 1, 1, 3); P('shelf', 11, hy0, 1, 1, 1);
  P('hoodhearth', E, 16, 1, 2, 3); P('oven', E, 19, 1, 1, 3); P('table', 12, 17, 2, 1, 0); P('trough', 12, N, 2, 1, 0); P('woodpile', E, N, 1, 1, 0); P('barrel', 14, N, 1, 1, 0); P('dresser', 11, 15, 1, 1, 1);
  // the garden: two beds and a hen coop; the privy
  P('garden', 4, hy1 + 2, 2, 2, 0); P('garden', 8, hy1 + 2, 2, 2, 0); P('coop', 10, N, 1, 1, 3); P('closestool', 0, hy1 + 2, 1, 1, 1); P('bucket', 1, N, 1, 1, 0);
  const f0 = { f: 0, rooms: rooms0, doors: d0, props: A.list, stair: stair(0),
    windows: [...[2, 4, 11, 13].map((i) => ({ side: 'f', i, kind: 'win' })), { side: 'l', i: 3, kind: 'win' }, { side: 'l', i: 15, kind: 'win' }, { side: 'r', i: 3, kind: 'win' }, { side: 'r', i: 18, kind: 'win' }, ewin(`h,2,${hy0}`, 'win'), ewin(`h,8,${hy0}`, 'win')] };
  // upstairs over the street range
  const land = R(0, 'landing', 6, 0, 9, 7, { floor: 'boards' }), sol = R(1, 'solar', 0, 0, 5, 7, { floor: 'boards' }), ch = R(2, 'chamber', 10, 0, E, 4, { floor: 'boards' });
  const gar = R(3, 'garderobe', 10, 5, 12, 7, { floor: 'boards' }), war = R(4, 'wardrobe', 13, 5, E, 7, { floor: 'boards' });
  const rooms1 = [land, sol, ch, gar, war], d1 = [door('v,6,3', 0, 1), door('v,10,2', 0, 2), door('v,10,7', 0, 3), door('h,14,5', 2, 4)];   // the garderobe off the landing (QC r4)
  const B = props(rooms1), Q = B.P;
  Q('kingbed', 0, 2, 2, 2, 1); Q('chest', 0, 4, 1, 1, 1); Q('hearth', 2, 7, 2, 1, 0); Q('settle', 2, 5, 2, 1, 2); Q('chest', 4, 1, 1, 1, 0); Q('hanging', 0, 7, 1, 1, 0);
  Q('bed', 14, 1, 2, 2, 3); Q('chest', E, 3, 1, 1, 3); Q('washstand', 12, 4, 1, 1, 0);
  Q('closestool', 12, 7, 1, 1, 3); Q('bucket', 12, 5, 1, 1, 0); Q('chest', 13, 7, 1, 1, 0); Q('chest', E, 7, 1, 1, 0); Q('press', E, 5, 1, 1, 3); Q('settle', 6, 1, 1, 2, 1);
  const f1 = { f: 1, rooms: rooms1, doors: d1, props: B.list, stair: stair(1), windows: [...[2, 4, 11, 13].map((i) => ({ side: 'f', i, kind: 'win' })), { side: 'l', i: 3, kind: 'win' }, { side: 'r', i: 2, kind: 'win' }] };
  const names = { lodge: "Porter's lodge", gatepass: 'Gate passage', counting: 'Counting house', mcourt: 'Court', greathall: 'Great hall', buttery: 'Buttery', kitchen: 'Kitchen', garden: 'Garden', privy: 'Privy',
    landing: 'Landing', solar: 'Solar', chamber: 'Guest chamber', garderobe: 'Garderobe', wardrobe: 'Wardrobe' };
  const site = { w: 5, d: U(Di), storeys: 2, front: 'street', doors: [{ side: 'f', at: 2 }], needs: ['a good street near the market or the castle'], open: [{ x: 0, y: 3, w: 5, d: 1, what: 'court' }, { x: 0, y: 6, w: 3, d: 1, what: 'garden' }], rank: '2+' };
  void r; return plan({ kind: 'manor', tier: 'patrician', Wi, Di, floors: [f0, f1], names, site, doorX: 7, core: { kind: 'spiral', cells: [st] } });
}
