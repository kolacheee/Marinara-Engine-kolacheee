// @ts-nocheck
// Fork: the modern settings' own civic buildings (town hall, clinic, school), each on the lot of the medieval building it
// stands in for (towngen reserves that lot), so the town plan does not change under it. QC layouts r1: the medieval plans
// re-dressed read as a guildhall almshouse, an infirmary hall and a one-room grammar school.
import { rngOf, spiral, R, door, ewin, plan, props, noStair } from './bkit.js';
import { planParish } from './church.js';

const winsF = (is) => is.map((i) => ({ side: 'f', i, kind: 'win' }));

// ---- town hall (22 x 16, the guildhall's lot): the public foyer with its counter, offices and the registry either side,
// the records store and staff room behind; the council chamber across the whole front upstairs, the mayor's office,
// a meeting room and an open office behind it. Lift and stair at the end of the corridor.
export function planTownHallModern(opt = {}) {
  const Wi = 22, Di = 16, E = Wi - 1, N = Di - 1, cx0 = 10, cx1 = 11, st = [cx1, N];
  const stair = spiral(st, 2, (x, y) => x >= cx0 && x <= cx1 && y >= 6);
  const foy = R(0, 'foyer', 6, 0, 15, 5, { floor: 'hall' }), cor = R(1, 'corridor', cx0, 6, cx1, N, { floor: 'floor' }), off = R(2, 'office', 0, 0, 5, 5, { floor: 'floor' }), reg = R(3, 'registry', 16, 0, E, 5, { floor: 'floor' });
  const rec = R(4, 'records', 0, 6, cx0 - 1, N, { floor: 'worn' }), stf = R(5, 'staffroom', cx1 + 1, 6, E, 10, { floor: 'floor' }), wc = R(6, 'washrooms', cx1 + 1, 11, E, N, { floor: 'worn' });
  const d0 = [door('h,10,0', -1, 0, { street: 1 }), door('h,11,0', -1, 0, { street: 1 }), door('h,10,6', 0, 1), door('h,11,6', 0, 1), door('v,6,3', 0, 2), door('v,16,3', 0, 3), door('v,10,9', 1, 4), door('v,12,8', 1, 5), door('v,12,13', 1, 6)];
  const A = props([foy, cor, off, reg, rec, stf, wc]), P = A.P;
  P('counter', 13, 1, 1, 4, 3); P('chair', 14, 2, 1, 1, 1); P('shelf', 15, 1, 1, 1, 3); P('shelf', 15, 5, 1, 1, 3);
  for (const y of [1, 2, 4]) P('chair', 6, y, 1, 1, 1); P('table', 7, 2, 1, 1, 0); P('sideboard', 7, 5, 2, 1, 0); P('candlestand', 12, 0, 1, 1, 2);
  for (const x of [1, 4]) { P('desk', x, 2, 1, 1, 2); P('chair', x, 3, 1, 1, 0); } P('shelf', 0, 5, 1, 1, 1); P('shelf', 5, 5, 1, 1, 3);
  for (const x of [17, 20]) { P('desk', x, 1, 1, 1, 2); P('chair', x, 2, 1, 1, 0); P('chair', x, 4, 1, 1, 2); } P('coffer', E, 5, 1, 1, 3);
  for (const x of [1, 3, 5, 7]) { P('rack', x, 7, 1, 3, 0); P('rack', x, 11, 1, 3, 0); } P('table', 8, N, 1, 1, 0); P('chair', 9, 14, 1, 1, 1);
  P('table', 15, 8, 2, 1, 0); P('chair', 15, 7, 1, 1, 2); P('chair', 16, 9, 1, 1, 0); P('worktop', 18, 10, 3, 1, 0); P('cupboard', E, 10, 1, 1, 3); P('settle', 13, 6, 2, 1, 2);
  for (const x of [17, 18, 19, 20, E]) P('wcstall', x, 14, 1, 2, 0); P('washstand', 13, 11, 1, 1, 2); P('washstand', 14, 11, 1, 1, 2);
  const lift = (Q) => Q('lift', cx0, N - 1, 1, 1, 1); lift(P);
  const f0 = { f: 0, rooms: [foy, cor, off, reg, rec, stf, wc], doors: d0, props: A.list, stair: stair(0), windows: [...winsF([1, 4, 7, 14, 17, 20]), { side: 'l', i: 3, kind: 'win' }, { side: 'r', i: 3, kind: 'win' }, { side: 'r', i: 8, kind: 'win' }] };
  const ch = R(0, 'chamber', 0, 0, E, 5, { floor: 'floor' }), cr = R(1, 'corridor', cx0, 6, cx1, N, { floor: 'floor' }), may = R(2, 'mayor', 0, 6, cx0 - 1, 10, { floor: 'floor' }), meet = R(3, 'meeting', 0, 11, cx0 - 1, N, { floor: 'floor' });
  const ops = R(4, 'openoffice', cx1 + 1, 6, E, 10, { floor: 'floor' }), wc1 = R(5, 'washrooms', cx1 + 1, 11, E, N, { floor: 'worn' });
  const d1 = [door('h,10,6', 0, 1), door('h,11,6', 0, 1), door('v,10,8', 1, 2), door('v,10,13', 1, 3), door('v,12,8', 1, 4), door('v,12,13', 1, 5)];
  const B = props([ch, cr, may, meet, ops, wc1]), Q = B.P;
  // the council chamber: the members' table, the mayor's seat at its head, rows of public seats behind a rail
  Q('longtable', 6, 2, 10, 1, 0, { nochair: 1 }); for (let x = 6; x <= 15; x += 2) { Q('chair', x, 1, 1, 1, 0); Q('chair', x, 3, 1, 1, 2); } Q('chairstate', 16, 2, 1, 1, 3);
  for (const y of [1, 3]) for (const x of [1, 2, 3]) Q('chair', x, y, 1, 1, 3);   // public seats facing the members (QC r2: forms read as coffee tables) Q('shelf', 19, 0, 1, 1, 2); Q('candlestand', 20, 4, 1, 1, 3);
  Q('desk', 4, 9, 2, 1, 0); Q('chair', 4, 8, 1, 1, 2); Q('settle', 0, 7, 1, 2, 1); Q('shelf', 1, 10, 1, 1, 0); Q('shelf', 8, 10, 1, 1, 0);
  Q('longtable', 3, 12, 4, 2, 0, { nochair: 1 }); for (let x = 3; x <= 6; x++) { Q('chair', x, 11, 1, 1, 2); Q('chair', x, 14, 1, 1, 0); } Q('shelf', 0, N, 1, 1, 1);
  for (const x of [14, 17, 20]) { Q('desk', x, 7, 1, 1, 2); Q('chair', x, 8, 1, 1, 0); } Q('shelf', 13, 10, 1, 1, 0); Q('rack', E, 10, 1, 1, 3);
  for (const x of [19, 20, E]) Q('wcstall', x, 14, 1, 2, 0); Q('washstand', 13, 11, 1, 1, 2);
  lift(Q);
  const f1 = { f: 1, rooms: [ch, cr, may, meet, ops, wc1], doors: d1, props: B.list, stair: stair(1), windows: [...winsF([1, 4, 7, 10, 14, 17, 20]), { side: 'l', i: 8, kind: 'win' }, { side: 'l', i: 13, kind: 'win' }, { side: 'r', i: 8, kind: 'win' }] };
  const names = { foyer: 'Public foyer', corridor: 'Corridor', office: 'Council office', registry: 'Registry', records: 'Records store', staffroom: 'Staff room', washrooms: 'Washrooms',
    chamber: 'Council chamber', mayor: "Mayor's office", meeting: 'Meeting room', openoffice: 'Open office' };
  return plan({ kind: 'townhallm', tier: 'civic', Wi, Di, floors: [f0, f1], names, site: { w: 7, d: 5, storeys: 2, front: 'street', doors: [{ side: 'f', at: 3 }], needs: [], open: [], rank: '1+' }, doorX: 10, posts: false, core: { kind: 'spiral', cells: [st] } });
}

// ---- clinic (25 x 19, the hospital's lot): reception and waiting room with the washroom off it, a corridor back past two
// consulting rooms and the pharmacy to the ward and the treatment room; staff rooms upstairs over the front.
export function planClinic(opt = {}) {
  const Wi = 25, Di = 19, E = Wi - 1, N = Di - 1, cx0 = 10, cx1 = 11, st = [cx1, N];
  const stair = spiral(st, 2, (x, y) => x >= cx0 && x <= cx1);
  const recF = R(0, 'reception', 0, 0, cx0 - 1, 7, { floor: 'hall' }), wc = R(1, 'washroom', 0, 16, cx0 - 1, N, { floor: 'worn' });
  const cor = R(2, 'corridor', cx0, 0, cx1, N, { floor: 'floor' }), c1 = R(3, 'consult', 0, 8, cx0 - 1, 12, { floor: 'floor' }), ph = R(4, 'pharmacy', 0, 13, cx0 - 1, 15, { floor: 'worn' });
  const c2 = R(5, 'consult', cx1 + 1, 0, 17, 5, { floor: 'floor' }), ex = R(8, 'exam', 18, 0, E, 5, { floor: 'floor' }), ward = R(6, 'ward', cx1 + 1, 6, E, 13, { floor: 'floor' }), tr = R(7, 'treatment', cx1 + 1, 14, E, N, { floor: 'worn' });
  const rooms0 = [recF, wc, cor, c1, ph, c2, ward, tr, ex];
  const d0 = [door('h,3,0', -1, 0, { street: 1 }), door('h,4,0', -1, 0, { street: 1 }), door('v,10,16', 2, 1), door('v,10,6', 0, 2), door('v,10,10', 2, 3), door('v,10,14', 2, 4), door('v,12,3', 2, 5), door('v,12,9', 2, 6), door('v,12,16', 2, 7), door('v,18,3', 5, 8)]   // the exam room off the consulting room, treatment off the corridor (QC r2);
  const A = props(rooms0), P = A.P;
  P('counter', 7, 1, 1, 4, 3); P('chair', 8, 2, 1, 1, 1); P('shelf', 9, 0, 1, 1, 2); P('desk', 9, 4, 1, 1, 3);
  for (const x of [1, 2, 3]) { P('chair', x, 1, 1, 1, 0); P('chair', x, 3, 1, 1, 2); } P('table', 5, 2, 1, 1, 0); P('candlestand', 0, 0, 1, 1, 1); P('settle', 5, 6, 2, 1, 0);
  for (const x of [1, 2, 3, 4]) P('wcstall', x, 17, 1, 2, 0); P('washstand', 7, 16, 1, 1, 2); P('washstand', 8, 16, 1, 1, 2);
  const consult = (x0, y0, x1, y1) => { P('desk', x0, y0 + 1, 1, 1, 1); P('chair', x0 + 1, y0 + 1, 1, 1, 3); P('chair', x0 + 1, y0 + 3, 1, 1, 1); P('sickbed', x1 - 1, y0, 2, 1, 2); P('washstand', x1, y1, 1, 1, 0); P('cupboard', x0, y1, 1, 1, 1); };
  consult(0, 8, 9, 12); consult(12, 0, 17, 5); P('sickbed', 19, 2, 1, 2, 1); P('rack', E, 0, 1, 1, 3); P('desk', E, 3, 1, 1, 3); P('chair', 23, 3, 1, 1, 1); P('washstand', 18, 5, 1, 1, 0);
  for (const x of [1, 3, 6, 8]) P('rack', x, 15, 1, 1, 0); P('counter', 1, 13, 4, 1, 2); P('chest', 8, 13, 1, 1, 2);
  // the ward: beds in their bays down the back and the outer wall, the nurses' desk by the door, screens between
  for (const x of [14, 17, 20]) { P('sickbed', x, 12, 1, 2, 0); P('chest', x + 1, 13, 1, 1, 0); } P('sickbed', E - 1, 7, 2, 1, 3); P('sickbed', E - 1, 10, 2, 1, 3);
  P('counter', 13, 6, 2, 1, 2); P('chair', 13, 7, 1, 1, 0); P('shelf', 16, 6, 1, 1, 2);
  P('sickbed', 18, 16, 2, 1, 0); P('shelf', E, N, 1, 1, 3); P('washstand', 17, N, 1, 1, 0); P('cupboard', 13, N, 1, 1, 0); P('rack', 21, N, 2, 1, 0); P('desk', E, 15, 1, 1, 3); P('candlestand', 16, 14, 1, 1, 1);
  P('lift', cx0, N - 1, 1, 1, 1);
  const f0 = { f: 0, rooms: rooms0, doors: d0, props: A.list, stair: stair(0), windows: [...winsF([1, 6, 14, 18, 22]), { side: 'l', i: 10, kind: 'win' }, { side: 'l', i: 16, kind: 'win' }, ...[2, 8, 11, 16].map((i) => ({ side: 'r', i, kind: 'win' }))] };
  const sr = R(0, 'staff', 0, 0, cx0 - 1, 7, { floor: 'floor' }), crr = R(1, 'corridor', cx0, 0, cx1, N, { floor: 'floor' }), of1 = R(2, 'office', 0, 8, cx0 - 1, 12, { floor: 'floor' }), oc = R(3, 'oncall', 0, 13, 6, N, { floor: 'floor' }), en1 = R(4, 'ensuite', 7, 13, cx0 - 1, N, { floor: 'worn' });   // the on-call room's own shower room (QC r3: an open toilet by the bed)
  const B = props([sr, crr, of1, oc, en1]), Q = B.P;
  Q('table', 3, 3, 2, 1, 0); Q('chair', 3, 2, 1, 1, 2); Q('chair', 4, 4, 1, 1, 0); Q('settle', 0, 1, 1, 2, 1); Q('worktop', 5, 7, 3, 1, 0); Q('cupboard', 8, 7, 1, 1, 0);
  Q('desk', 1, 9, 1, 1, 1); Q('chair', 2, 9, 1, 1, 3); Q('desk', 6, 9, 1, 1, 3); Q('chair', 5, 9, 1, 1, 1); Q('shelf', 0, 12, 1, 1, 1); Q('rack', 8, 12, 1, 1, 0);
  Q('bed', 0, 15, 2, 1, 1); Q('chest', 0, N, 1, 1, 1); Q('washstand', 7, 13, 1, 1, 2); Q('closestool', 9, N, 1, 1, 0); Q('shower', 7, 17, 1, 2, 0); Q('lift', cx0, N - 1, 1, 1, 1);
  const f1 = { f: 1, rooms: [sr, crr, of1, oc, en1], doors: [door('v,10,3', 1, 0), door('v,10,10', 1, 2), door('v,10,15', 1, 3), door('v,7,15', 3, 4)], props: B.list, stair: stair(1), windows: [...winsF([2, 6]), { side: 'l', i: 3, kind: 'win' }, { side: 'l', i: 10, kind: 'win' }, { side: 'l', i: 16, kind: 'win' }] };
  const names = { ensuite: 'Shower room', reception: 'Reception', washroom: 'Washroom', corridor: 'Corridor', consult: 'Consulting room', exam: 'Examination room', pharmacy: 'Pharmacy', ward: 'Ward', treatment: 'Treatment room', staff: 'Staff room', office: 'Office', oncall: 'On-call room' };
  return plan({ kind: 'clinic', tier: 'civic', Wi, Di, floors: [f0, f1], names, site: { w: 8, d: 6, storeys: 2, front: 'street', doors: [{ side: 'f', at: 1 }], needs: [], open: [], rank: '1+' }, doorX: 3, posts: false, core: { kind: 'spiral', cells: [st] } });
}

// ---- school (19 x 10, the grammar school's lot): two classrooms either side of the entrance hall below, a classroom,
// the staff room and the toilets above; a corridor along the back with the stair at its end.
export function planSchoolModern(opt = {}) {
  const r = rngOf((opt.seed || 1) * 389 + 9), Wi = 19, Di = 10, E = Wi - 1, N = Di - 1, st = [0, N];
  const stair = spiral(st, 2, (x, y) => y >= 8);
  const cA = R(0, 'classroom', 0, 0, 7, 7, { floor: 'floor' }), hall = R(1, 'entrance', 8, 0, 10, 7, { floor: 'hall' }), cB = R(2, 'classroom', 11, 0, E, 7, { floor: 'floor' }), cor = R(3, 'corridor', 0, 8, E - 3, N, { floor: 'worn' });
  const d0 = [door('h,9,0', -1, 1, { street: 1 }), door('h,9,8', 1, 3), door('h,6,8', 0, 3), door('h,12,8', 2, 3), door(`v,${E - 2},9`, 3, 4)];
  const gwc = R(4, 'wc', E - 2, 8, E, N, { floor: 'worn' });   // a ground-floor WC at the corridor's end (QC r3)
  const A = props([cA, hall, cB, cor, gwc]), P = A.P;
  // a classroom: the board on the back wall with the teacher's desk before it, eight pupils' tables in pairs either side of an aisle, facing it (QC r2: six PC desks)
  const room = (x0, x1, Px) => { Px('board', x0 + 2, 7, 3, 1, 0); Px('desk', x1 - 2, 6, 1, 1, 2); Px('chair', x1 - 2, 7, 1, 1, 0); Px('shelf', x0, 7, 1, 1, 1); Px('shelf', x1, 7, 1, 1, 3);
    for (const y of [2, 4]) for (const x of [x0 + 1, x0 + 2, x0 + 4, x0 + 5]) { Px('table', x, y, 1, 1, 0); Px('stool', x, y - 1, 1, 1, 0); } };
  room(0, 7, P); room(11, E, P); P('sideboard', 8, 1, 1, 2, 1); P('shelf', 10, 1, 1, 1, 3); P('candlestand', 10, 5, 1, 1, 3); for (const x of [4, 6, 13, 14]) P('rack', x, N, 1, 1, 0); P('wcstall', E, 8, 1, 2, 3); P('washstand', E - 1, 8, 1, 1, 0);
  const f0 = { f: 0, rooms: [cA, hall, cB, cor, gwc], doors: d0, props: A.list, stair: stair(0), windows: [...winsF([1, 3, 5, 12, 14, 16]), { side: 'l', i: 3, kind: 'win' }, { side: 'r', i: 3, kind: 'win' }] };
  const cC = R(0, 'classroom', 0, 0, 7, 7, { floor: 'floor' }), wc = R(1, 'toilets', 8, 0, 10, 7, { floor: 'worn' }), sr = R(2, 'staffroom', 11, 0, E, 7, { floor: 'floor' }), c1 = R(3, 'corridor', 0, 8, E, N, { floor: 'worn' });
  const B = props([cC, wc, sr, c1]), Q = B.P; room(0, 7, Q);
  for (const x of [8, 9, 10]) Q('wcstall', x, 0, 1, 2, 2); Q('washstand', 8, 4, 1, 1, 1); Q('washstand', 10, 4, 1, 1, 3);
  Q('longtable', 13, 3, 3, 2, 0, { nochair: 1 }); for (const x of [13, 14, 15]) { Q('chair', x, 2, 1, 1, 2); Q('chair', x, 5, 1, 1, 0); } Q('settle', 17, 0, 1, 2, 3); Q('worktop', 11, 7, 3, 1, 0); Q('cupboard', E, 7, 1, 1, 3); Q('shelf', 16, 7, 1, 1, 0);
  const f1 = { f: 1, rooms: [cC, wc, sr, c1], doors: [door('h,6,8', 0, 3), door('h,9,8', 1, 3), door('h,14,8', 2, 3)], props: B.list, stair: stair(1), windows: [...winsF([1, 3, 5, 12, 14, 16]), { side: 'l', i: 3, kind: 'win' }, { side: 'r', i: 3, kind: 'win' }] };
  const names = { classroom: 'Classroom', entrance: 'Entrance hall', corridor: 'Corridor', toilets: 'Toilets', staffroom: 'Staff room', wc: 'WC' };
  return plan({ kind: 'schoolm', tier: 'civic', Wi, Di, floors: [f0, f1], names, site: { w: 6, d: 3, storeys: 2, front: 'street', doors: [{ side: 'f', at: 3 }], needs: [], open: [], rank: '1+' }, doorX: 9, posts: false, core: { kind: 'spiral', cells: [st] } });
}

// ---- a church for the modern settings (on the parish church's lot, the churchyard kept round it; QC layouts r1/r2: the
// medieval nave, chancel and west tower re-dressed). A foyer across the front, the worship hall with pews either side of an
// aisle facing the altar on its platform, and beside it the toilets, the church hall with its kitchen and the vestry.
// style: 'modern' a parish church, 'cyber' a megachurch (screens, a stage, more seats), 'space' a quiet multi-faith chapel.
export function planChurchModern(opt = {}) {
  const ref = planParish(opt), style = opt.style || 'modern', Wi = ref.Wi, Di = ref.Di, bx0 = 2, bx1 = Wi - 3, by1 = Di - 3, hx1 = bx1 - 7, c = Math.floor((bx0 + hx1) / 2), rx = hx1 + 1;
  const foy = R(0, 'foyer', bx0, 0, bx1, 3, { floor: 'hall' }), hall = R(1, 'worship', bx0, 4, hx1, by1, { floor: style === 'space' ? 'floor' : 'boards' });
  const wc = R(2, 'toilets', rx, 4, bx1, 6, { floor: 'worn' }), ch = R(3, 'churchhall', rx, 7, bx1, 16, { floor: 'floor' }), kit = R(4, 'kitchen', rx, 17, bx1, 19, { floor: 'worn' }), ves = R(5, 'vestry', rx, 20, bx1, by1, { floor: 'floor' });
  const rooms = [foy, hall, wc, ch, kit, ves];
  const d = [door(`h,${c},0`, -1, 0, { street: 1 }), door(`h,${c + 1},0`, -1, 0, { street: 1 }), door(`h,${c},4`, 0, 1), door(`h,${c + 1},4`, 0, 1), door(`h,${rx + 5},4`, 0, 2), door(`v,${rx},10`, 1, 3), door(`h,${rx + 3},17`, 3, 4), door(`v,${rx},${by1}`, 1, 5)];
  const A = props(rooms), P = A.P;
  // the foyer: notices, a welcome table, coats
  P('table', c - 3, 1, 2, 1, 0); P('shelf', bx0, 0, 1, 1, 1); P('rack', bx0, 3, 1, 1, 1); P('settle', c + 3, 3, 2, 1, 0); P('candlestand', bx1, 0, 1, 1, 3);
  // the worship hall: the platform and altar against the back wall, the lectern, pews in rows either side of the aisle
  P('footpace', c - 2, by1 - 2, 6, 2, 0, { walk: 1 }); P('altar', c, by1, 2, 1, 0); P('lectern', c - 2, by1 - 1, 1, 1, 2); P('candlestand', c - 1, by1, 1, 1, 0); P('candlestand', c + 2, by1, 1, 1, 0);
  if (style === 'cyber') { P('board', c - 6, by1, 3, 1, 0); P('board', c + 4, by1, 3, 1, 0); P('sideboard', hx1 - 2, by1 - 3, 2, 1, 2); }   // the screens either side of the stage, the sound desk
  const lastRow = by1 - 4, rowStep = style === 'space' ? 3 : 2;
  for (let y = 6; y <= lastRow; y += rowStep) { for (let x = bx0 + 1; x + 2 <= c - 1; x += 3) P('pew', x, y, 3, 1, 2); for (let x = c + 2; x + 2 <= hx1 - 1; x += 3) P('pew', x, y, 3, 1, 2); }
  // toilets, the church hall (stacked chairs, tables, a piano), the kitchen, the vestry
  for (let x = rx; x <= rx + 3; x++) P('wcstall', x, 4, 1, 2, 2); P('washstand', bx1, 5, 1, 1, 3); P('washstand', bx1 - 1, 6, 1, 1, 0);
  for (const y of [9, 13]) { P('table', rx + 1, y, 2, 1, 0); P('chair', rx + 1, y - 1, 1, 1, 2); P('chair', rx + 2, y + 1, 1, 1, 0); P('table', rx + 4, y, 2, 1, 0); P('chair', rx + 5, y - 1, 1, 1, 2); P('chair', rx + 4, y + 1, 1, 1, 0); }
  P('rack', bx1, 7, 1, 1, 3); P('shelf', bx1, 16, 1, 1, 3);
  P('worktop', rx, 19, 3, 1, 0); P('stove', bx1, 18, 1, 2, 3); P('cupboard', rx + 4, 19, 1, 1, 0);
  P('wardrobe', bx1, 20, 1, 1, 3); P('desk', bx1 - 2, by1, 1, 1, 0); P('chair', bx1 - 3, by1, 1, 1, 3); P('chest', rx, 20, 1, 1, 1);
  const names = style === 'cyber' ? { foyer: 'Foyer', worship: 'Auditorium', toilets: 'Toilets', churchhall: 'Fellowship hall', kitchen: 'Kitchen', vestry: 'Green room' }
    : style === 'space' ? { foyer: 'Foyer', worship: 'Multi-faith chapel', toilets: 'Toilets', churchhall: 'Meeting room', kitchen: 'Kitchenette', vestry: "Chaplain's office" }
    : { foyer: 'Foyer', worship: 'Church', toilets: 'Toilets', churchhall: 'Church hall', kitchen: 'Kitchen', vestry: 'Vestry' };
  return plan({ kind: 'churchm', tier: 'church', Wi, Di, floors: [{ f: 0, rooms, doors: d, props: A.list, stair: noStair(),
    windows: [...[bx0 + 2, c - 4, c + 5, bx1 - 2].map((i) => ({ side: 'f', i, kind: 'win' })), ...[7, 10, 13, 16].map((i) => ({ e: `v,${bx0},${i}`, side: 'l', i, kind: style === 'modern' ? 'lancet' : 'win' }))] },
  ], names, site: ref.site, doorX: c, posts: false, core: null });
}
