// @ts-nocheck
// Fork: the modern settings' own civic buildings (town hall, clinic, school), each on the lot of the medieval building it
// stands in for (towngen reserves that lot), so the town plan does not change under it. QC layouts r1: the medieval plans
// re-dressed read as a guildhall almshouse, an infirmary hall and a one-room grammar school.
import { rngOf, spiral, flight, R, door, ewin, plan, props, noStair } from './bkit.js';
import { planParish } from './church.js';

const winsF = (is) => is.map((i) => ({ side: 'f', i, kind: 'win' }));

// ---- town hall (22 x 16, the guildhall's lot): the public foyer with its counter, offices and the registry either side,
// the records store and staff room behind; the council chamber across the whole front upstairs, the mayor's office,
// a meeting room and an open office behind it. Lift and stair at the end of the corridor.
export function planTownHallModern(opt = {}) {
  const Wi = 22, Di = 16, E = Wi - 1, N = Di - 1, cx0 = 10, cx1 = 11, st = [cx1, N];
  const stair = flight([[cx0, 10], [cx0, 11], [cx0, 12]], [cx0, 9], [cx0, 13], 2);   // a straight flight up the corridor (QC r3: a spiral)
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
  return plan({ kind: 'townhallm', tier: 'civic', Wi, Di, floors: [f0, f1], names, site: { w: 7, d: 5, storeys: 2, front: 'street', doors: [{ side: 'f', at: 3 }], needs: [], open: [], rank: '1+' }, doorX: 10, posts: false, core: { kind: 'flight', cells: [[cx0, 10], [cx0, 11], [cx0, 12]] } });
}

// ---- clinic (25 x 19, the hospital's lot): reception and waiting room with the washroom off it, a corridor back past two
// consulting rooms and the pharmacy to the ward and the treatment room; staff rooms upstairs over the front.
export function planClinic(opt = {}) {
  const Wi = 25, Di = 19, E = Wi - 1, N = Di - 1, cx0 = 10, cx1 = 11, st = [cx1, N];
  const stair = flight([[cx1, 11], [cx1, 12], [cx1, 13]], [cx1, 10], [cx1, 14], 2);   // a straight flight up the corridor (QC r3: a spiral)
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
  return plan({ kind: 'clinic', tier: 'civic', Wi, Di, floors: [f0, f1], names, site: { w: 8, d: 6, storeys: 2, front: 'street', doors: [{ side: 'f', at: 1 }], needs: [], open: [], rank: '1+' }, doorX: 3, posts: false, core: { kind: 'flight', cells: [[cx1, 11], [cx1, 12], [cx1, 13]] } });
}

// ---- school (19 x 10, the grammar school's lot): two classrooms either side of the entrance hall below, a classroom,
// the staff room and the toilets above; a corridor along the back with the stair at its end.
export function planSchoolModern(opt = {}) {
  const r = rngOf((opt.seed || 1) * 389 + 9), Wi = 19, Di = 10, E = Wi - 1, N = Di - 1, st = [0, N];
  const stair = flight([[1, N], [2, N], [3, N]], [0, N], [4, N], 2);   // a straight flight along the corridor (QC r3: a spiral)
  const cA = R(0, 'classroom', 0, 0, 7, 7, { floor: 'floor' }), hall = R(1, 'entrance', 8, 0, 10, 7, { floor: 'hall' }), cB = R(2, 'classroom', 11, 0, E, 7, { floor: 'floor' }), cor = R(3, 'corridor', 0, 8, E - 3, N, { floor: 'worn' });
  const d0 = [door('h,9,0', -1, 1, { street: 1 }), door('h,9,8', 1, 3), door('h,6,8', 0, 3), door('h,12,8', 2, 3), door(`v,${E - 2},9`, 3, 4)];
  const gwc = R(4, 'wc', E - 2, 8, E, N, { floor: 'worn' });   // a ground-floor WC at the corridor's end (QC r3)
  const A = props([cA, hall, cB, cor, gwc]), P = A.P;
  // a classroom: the board on the back wall with the teacher's desk before it, eight pupils' tables in pairs either side of an aisle, facing it (QC r2: six PC desks)
  const room = (x0, x1, Px) => { Px('board', x0 + 2, 7, 3, 1, 0); Px('desk', x1 - 2, 6, 1, 1, 2); Px('chair', x1 - 2, 7, 1, 1, 0); Px('shelf', x0, 7, 1, 1, 1); Px('shelf', x1, 7, 1, 1, 3);
    for (const y of [2, 4]) for (const x of [x0 + 1, x0 + 2, x0 + 4, x0 + 5]) { Px('table', x, y, 1, 1, 0, { books: 1 }); Px('chair', x, y - 1, 1, 1, 0); } };
  room(0, 7, P); room(11, E, P); P('sideboard', 8, 1, 1, 2, 1); P('shelf', 10, 1, 1, 1, 3); P('candlestand', 10, 5, 1, 1, 3); for (const x of [4, 6, 13, 14]) P('rack', x, N, 1, 1, 0); P('wcstall', E, 8, 1, 2, 3); P('washstand', E - 1, 8, 1, 1, 0);
  const f0 = { f: 0, rooms: [cA, hall, cB, cor, gwc], doors: d0, props: A.list, stair: stair(0), windows: [...winsF([1, 3, 5, 12, 14, 16]), { side: 'l', i: 3, kind: 'win' }, { side: 'r', i: 3, kind: 'win' }] };
  const cC = R(0, 'classroom', 0, 0, 7, 7, { floor: 'floor' }), wc = R(1, 'toilets', 8, 0, 10, 7, { floor: 'worn' }), sr = R(2, 'staffroom', 11, 0, E, 7, { floor: 'floor' }), c1 = R(3, 'corridor', 0, 8, E, N, { floor: 'worn' });
  const B = props([cC, wc, sr, c1]), Q = B.P; room(0, 7, Q);
  for (const x of [8, 9, 10]) Q('wcstall', x, 0, 1, 2, 2); Q('washstand', 8, 4, 1, 1, 1); Q('washstand', 10, 4, 1, 1, 3);
  Q('longtable', 13, 3, 3, 2, 0, { nochair: 1 }); for (const x of [13, 14, 15]) { Q('chair', x, 2, 1, 1, 2); Q('chair', x, 5, 1, 1, 0); } Q('settle', 17, 0, 1, 2, 3); Q('worktop', 11, 7, 3, 1, 0); Q('cupboard', E, 7, 1, 1, 3); Q('shelf', 16, 7, 1, 1, 0);
  const f1 = { f: 1, rooms: [cC, wc, sr, c1], doors: [door('h,6,8', 0, 3), door('h,9,8', 1, 3), door('h,14,8', 2, 3)], props: B.list, stair: stair(1), windows: [...winsF([1, 3, 5, 12, 14, 16]), { side: 'l', i: 3, kind: 'win' }, { side: 'r', i: 3, kind: 'win' }] };
  const names = { classroom: 'Classroom', entrance: 'Entrance hall', corridor: 'Corridor', toilets: 'Toilets', staffroom: 'Staff room', wc: 'WC' };
  return plan({ kind: 'schoolm', tier: 'civic', Wi, Di, floors: [f0, f1], names, site: { w: 6, d: 3, storeys: 2, front: 'street', doors: [{ side: 'f', at: 3 }], needs: [], open: [], rank: '1+' }, doorX: 9, posts: false, core: { kind: 'flight', cells: [[1, N], [2, N], [3, N]] } });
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

// ---- a police station (on the keep's lot, its size: Wi 3W+1 x Di 3D+1; QC layouts r3: modern towns kept a stone keep).
// Ground: the public front office with its desk, the custody suite with the booking desk (the van door on the street), the
// corridor, an interview room, the duty office, the stair and the WC on the left, the cell block with its cells along the
// back. Upstairs: the detectives' open office, the chief's office, the locker room with showers, the break room and the
// evidence store with the gun safe. A straight stair, not a turret.
export function planPolice(opt = {}) {
  const W = opt.W || 6, D = opt.D || 6, Wi = 3 * W + 1, Di = 3 * D + 1, E = Wi - 1, N = Di - 1, lx = Math.floor(E / 2), cb = Math.max(10, lx + 1);
  const stair = flight([[0, 9], [0, 10], [0, 11]], [0, 8], [0, 12], 2);
  const lob = R(0, 'frontoffice', 0, 0, lx, 4, { floor: 'hall' }), cus = R(1, 'custody', lx + 1, 0, E, 4, { floor: 'worn' }), cor = R(2, 'corridor', 0, 5, E, 6, { floor: 'worn' });
  const sts = R(3, 'stairs', 0, 7, 1, N, { floor: 'worn' }), intv = R(4, 'interview', 2, 7, 5, 10, { floor: 'floor' }), wc = R(5, 'wc', 2, 11, 5, N, { floor: 'worn' }), duty = R(6, 'dutyoffice', 6, 7, cb - 1, N, { floor: 'floor' });
  const ch = R(7, 'cellhall', cb, 7, E, N - 3, { floor: 'worn' }), rooms0 = [lob, cus, cor, sts, intv, wc, duty, ch];
  const d0 = [door('h,2,0', -1, 0, { street: 1 }), door('h,3,0', -1, 0, { street: 1 }), door(`h,${E - 1},0`, -1, 1, { street: 1 }), door(`h,${lx - 1},5`, 0, 2), door(`h,${E - 1},5`, 1, 2),
    door('h,1,7', 2, 3), door('h,3,7', 2, 4), door('v,2,12', 3, 5), door('h,7,7', 2, 6), door(`h,${cb + 1},7`, 2, 7)];
  const A = props(rooms0), P = A.P;
  // the cells: three cells wide each along the back, a bench-bed and a pan in each, a barred door onto the cell corridor
  let id = 8; for (let x = cb; x + 2 <= E; x += 3) { const x1 = x + 5 > E ? E : x + 2, c = R(id, 'cell', x, N - 2, x1, N, { floor: 'worn' }); rooms0.push(c); d0.push(door(`h,${x + 1},${N - 2}`, 7, id)); id++; }
  for (const c of rooms0.filter((q) => q.t === 'cell')) { P('pallet', c.x0 + 1, c.y1, 2, 1, 0); P('closestool', c.x0, c.y1, 1, 1, 0); }
  // the front office: benches for those waiting, the desk across the room with the officer behind it, notices
  P('settle', 0, 1, 1, 2, 1); P('settle', lx, 1, 1, 2, 3); P('counter', lx - 4, 3, 3, 1, 0); P('chair', lx - 3, 4, 1, 1, 0); P('board', 2, 4, 2, 1, 0);
  // custody: the high booking desk, the sergeant's seat, the property lockers, a bench to wait on
  P('counter', lx + 3, 2, 3, 1, 0); P('chair', lx + 4, 3, 1, 1, 0); P('wardrobe', E, 2, 1, 1, 3); P('wardrobe', E, 3, 1, 1, 3); P('settle', lx + 1, 1, 1, 2, 1);
  // interview room, WC, duty office (desks, the briefing board, the radio), the cell corridor (a desk for the gaoler)
  P('table', 3, 9, 2, 1, 0, { plain: 1 }); P('chair', 3, 8, 1, 1, 2); P('chair', 4, 8, 1, 1, 2); P('chair', 3, 10, 1, 1, 0); P('chair', 4, 10, 1, 1, 0);
  P('wcstall', 4, N - 1, 1, 2, 0); P('wcstall', 5, N - 1, 1, 2, 0); P('washstand', 2, N, 1, 1, 0);
  P('board', 7, N, 3, 1, 0); for (const y of [9, 12]) if (y + 1 < N) { P('desk', 7, y, 2, 1, 0); P('chair', 7, y + 1, 1, 1, 0); } P('shelf', cb - 1, 8, 1, 1, 3); P('sideboard', 6, N, 1, 1, 0);
  P('desk', E, 9, 1, 2, 3); P('chair', E - 1, 9, 1, 1, 1);
  const f0 = { f: 0, rooms: rooms0, doors: d0, props: A.list, stair: stair(0), windows: [...winsF([1, lx - 2, lx + 2, E - 3]), { side: 'l', i: 3, kind: 'win' }, { side: 'r', i: 3, kind: 'win' }, { side: 'b', i: 7, kind: 'win' }] };
  const sts1 = R(0, 'stairs', 0, 7, 1, N, { floor: 'worn' }), cid = R(1, 'cid', 0, 0, lx, 4, { floor: 'floor' }), chf = R(2, 'chiefoffice', lx + 1, 0, E, 4, { floor: 'floor' }), cor1 = R(3, 'corridor', 0, 5, E, 6, { floor: 'worn' });
  const lck = R(4, 'lockers', 2, 7, 5, N, { floor: 'worn' }), brk = R(5, 'breakroom', 6, 7, cb - 1, N, { floor: 'floor' }), ev = R(6, 'evidence', cb, 7, E, N, { floor: 'worn' });
  const rooms1 = [sts1, cid, chf, cor1, lck, brk, ev], d1 = [door('h,1,7', 3, 0), door(`h,${lx - 1},5`, 3, 1), door(`h,${E - 1},5`, 3, 2), door('h,3,7', 3, 4), door('h,7,7', 3, 5), door(`h,${cb + 1},7`, 3, 6)];
  const B = props(rooms1), Q = B.P;
  for (let x = 0; x + 1 <= lx - 2; x += 3) { Q('desk', x, 2, 2, 1, 0); Q('chair', x, 3, 1, 1, 0); } Q('board', 0, 4, 2, 1, 2); Q('shelf', lx, 1, 1, 1, 3);
  Q('desk', lx + 3, 2, 2, 1, 0); Q('chair', lx + 3, 1, 1, 1, 2); Q('chair', lx + 3, 3, 1, 1, 0); Q('chair', lx + 4, 3, 1, 1, 0); Q('shelf', E, 1, 1, 1, 3); Q('settle', E, 3, 1, 1, 3);
  for (let y = 8; y <= N - 2; y++) Q('wardrobe', 5, y, 1, 1, 3); Q('settle', 3, 9, 1, 2, 1); Q('shower', 2, N, 1, 1, 0); Q('shower', 3, N, 1, 1, 0); Q('wcstall', 4, N, 1, 1, 0);
  Q('table', 7, 10, 2, 1, 0); Q('chair', 7, 9, 1, 1, 2); Q('chair', 8, 11, 1, 1, 0); Q('worktop', 6, N, 2, 1, 0); Q('cupboard', cb - 1, N, 1, 1, 0); Q('settle', cb - 1, 8, 1, 2, 3);
  for (let x = cb + 2; x <= E; x++) Q('rack', x, N, 1, 1, 0); Q('townchest', E, 8, 1, 1, 3); Q('armsrack', E, 10, 1, 2, 3); Q('desk', cb, 10, 1, 1, 1); Q('chair', cb + 1, 10, 1, 1, 3);
  const f1 = { f: 1, rooms: rooms1, doors: d1, props: B.list, stair: stair(1), windows: [...winsF([1, lx - 2, lx + 2, E - 3]), { side: 'l', i: 3, kind: 'win' }, { side: 'r', i: 3, kind: 'win' }, { side: 'b', i: 7, kind: 'win' }] };
  const names = { frontoffice: 'Front office', custody: 'Custody suite', corridor: 'Corridor', stairs: 'Stairs', interview: 'Interview room', wc: 'WC', dutyoffice: 'Duty office', cellhall: 'Cell block', cell: 'Cell',
    cid: "Detectives' office", chiefoffice: "Chief's office", lockers: 'Locker room', breakroom: 'Break room', evidence: 'Evidence store' };
  return plan({ kind: 'police', tier: 'civic', Wi, Di, floors: [f0, f1], names, site: { w: W, d: D, storeys: 2, front: 'street', doors: [{ side: 'f', at: 0 }], needs: [], open: [], rank: '2+, one' }, doorX: 2, posts: false, core: { kind: 'flight', cells: [[0, 9], [0, 10], [0, 11]] } });
}

// ---- a bank (22 x 19, the exchange's lot; QC layouts r3: modern towns kept a merchants' bourse with arcades round a court).
// Ground: the banking hall with the tellers' counter across it, the tellers behind, then the manager's office, the vault
// with its deposit boxes, the staff room, the stair and the WC off a corridor. Upstairs: the open office, the boardroom,
// the archive, a kitchenette and the WC.
export function planBank(opt = {}) {
  const Wi = 22, Di = 19, E = Wi - 1, N = Di - 1, sx = 17;
  const stair = flight([[sx, 13], [sx, 14], [sx, 15]], [sx, 12], [sx, 16], 2);
  const hall = R(0, 'bankhall', 0, 0, E, 5, { floor: 'hall' }), tel = R(1, 'tellers', 0, 6, E, 8, { floor: 'floor' }), cor = R(2, 'corridor', 0, 9, E, 10, { floor: 'floor' });
  const man = R(3, 'manager', 0, 11, 6, N, { floor: 'floor' }), vault = R(4, 'vault', 7, 11, 13, N, { floor: 'worn' }), stf = R(5, 'staffroom', 14, 11, 16, N, { floor: 'floor' }), sts = R(6, 'stairs', sx, 11, sx + 1, N, { floor: 'worn' }), wc = R(7, 'wc', 19, 11, E, N, { floor: 'worn' });
  const rooms0 = [hall, tel, cor, man, vault, stf, sts, wc];
  const d0 = [door('h,10,0', -1, 0, { street: 1 }), door('h,11,0', -1, 0, { street: 1 }), door(`h,${E - 1},6`, 0, 1), door(`h,${E - 2},9`, 1, 2), door('h,3,11', 2, 3), door('h,10,11', 2, 4), door('h,15,11', 2, 5), door(`h,${sx + 1},11`, 2, 6), door('h,20,11', 2, 7)];
  const A = props(rooms0), P = A.P;
  // the hall: benches, writing desks, the counter in five bays with a teller behind each
  P('settle', 0, 1, 1, 2, 1); P('settle', E, 1, 1, 2, 3); P('table', 5, 2, 2, 1, 0, { plain: 1 }); P('table', 14, 2, 2, 1, 0, { plain: 1 }); P('candlestand', 0, 4, 1, 1, 1);
  for (const x of [2, 5, 8, 11, 14]) { P('counter', x, 5, 3, 1, 0); P('chair', x + 1, 6, 1, 1, 2); } P('shelf', 2, 8, 1, 1, 0); P('shelf', 8, 8, 1, 1, 0); P('townchest', 13, 8, 1, 1, 0); P('desk', 17, 8, 2, 1, 0);
  // the manager's office, the vault (deposit boxes round the walls, the strongboxes, the viewing table), the staff room
  P('desk', 2, 14, 2, 1, 0); P('chair', 2, 15, 1, 1, 0); P('chair', 2, 13, 1, 1, 2); P('chair', 3, 13, 1, 1, 2); P('shelf', 0, N, 1, 1, 0); P('shelf', 1, N, 1, 1, 0); P('settle', 6, 16, 1, 2, 3);
  for (let y = 12; y <= N; y++) { P('rack', 7, y, 1, 1, 1); P('rack', 13, y, 1, 1, 3); } P('townchest', 9, N, 1, 1, 0); P('townchest', 11, N, 1, 1, 0); P('table', 9, 14, 3, 1, 0, { plain: 1 });
  P('table', 14, 14, 2, 1, 0); P('chair', 14, 15, 1, 1, 0); P('chair', 15, 13, 1, 1, 2); P('worktop', 14, N, 2, 1, 0); P('cupboard', 16, N, 1, 1, 0);
  P('wcstall', 19, N - 1, 1, 2, 0); P('wcstall', 20, N - 1, 1, 2, 0); P('washstand', E, 12, 1, 1, 3);
  const f0 = { f: 0, rooms: rooms0, doors: d0, props: A.list, stair: stair(0), windows: winsF([2, 5, 8, 13, 16, 19]) };
  const off = R(0, 'office', 0, 0, 13, 8, { floor: 'floor' }), brd = R(1, 'boardroom', 14, 0, E, 8, { floor: 'floor' }), cor1 = R(2, 'corridor', 0, 9, E, 10, { floor: 'floor' }), arc = R(3, 'archive', 0, 11, 13, N, { floor: 'worn' });
  const sts1 = R(4, 'stairs', sx, 11, sx + 1, N, { floor: 'worn' }), kn = R(5, 'kitchenette', 14, 11, 16, N, { floor: 'worn' }), wc1 = R(6, 'wc', 19, 11, E, N, { floor: 'worn' });
  const rooms1 = [off, brd, cor1, arc, sts1, kn, wc1], d1 = [door('h,6,9', 0, 2), door('h,17,9', 1, 2), door('h,6,11', 2, 3), door(`h,${sx + 1},11`, 2, 4), door('h,15,11', 2, 5), door('h,20,11', 2, 6)];
  const B = props(rooms1), Q = B.P;
  for (const y of [2, 5]) for (const x of [1, 4, 8, 11]) { Q('desk', x, y, 2, 1, 0); Q('chair', x, y + 1, 1, 1, 0); }
  Q('longtable', 16, 2, 3, 4, 0, { nochair: 1 }); for (const y of [2, 3, 4, 5]) { Q('chair', 15, y, 1, 1, 1); Q('chair', 19, y, 1, 1, 3); } Q('board', E, 2, 1, 3, 3); Q('sideboard', 14, 7, 2, 1, 0);
  for (const x of [1, 4, 8, 11]) for (let y = 13; y <= N - 1; y++) Q('rack', x, y, 1, 1, 1);
  Q('worktop', 14, N, 2, 1, 0); Q('cupboard', 16, N, 1, 1, 0); Q('table', 15, 14, 1, 1, 0); Q('chair', 15, 15, 1, 1, 0);
  Q('wcstall', 19, N - 1, 1, 2, 0); Q('wcstall', 20, N - 1, 1, 2, 0); Q('washstand', E, 12, 1, 1, 3);
  const f1 = { f: 1, rooms: rooms1, doors: d1, props: B.list, stair: stair(1), windows: winsF([2, 5, 8, 13, 16, 19]) };
  const names = { bankhall: 'Banking hall', tellers: "Tellers' counter", corridor: 'Corridor', manager: "Manager's office", vault: 'Vault', staffroom: 'Staff room', stairs: 'Stairs', wc: 'WC',
    office: 'Office', boardroom: 'Boardroom', archive: 'Archive', kitchenette: 'Kitchenette' };
  return plan({ kind: 'bank', tier: 'civic', Wi, Di, floors: [f0, f1], names, site: { w: 7, d: 6, storeys: 2, front: 'street', doors: [{ side: 'f', at: 3 }], needs: [], open: [], rank: '2+' }, doorX: 10, posts: false, core: { kind: 'flight', cells: [[sx, 13], [sx, 14], [sx, 15]] } });
}

// ---- public baths / a spa (13 x 10, the bathhouse's lot; QC layouts r3: open wooden tubs in a modern town). Reception,
// the changing room (lockers, showers, a WC) with the stair, the pool hall, the sauna, the plant room; upstairs a quiet
// lounge and two treatment rooms.
export function planSpa(opt = {}) {
  const Wi = 13, Di = 10, E = Wi - 1, N = Di - 1, stair = flight([[0, 6], [0, 7], [0, 8]], [0, 5], [0, 9], 2);
  const rec = R(0, 'reception', 0, 0, 3, 4, { floor: 'hall' }), chg = R(1, 'changing', 0, 5, 3, N, { floor: 'worn' }), pool = R(2, 'poolhall', 4, 0, E, 5, { floor: 'worn' }), sau = R(3, 'sauna', 4, 6, 7, N, { floor: 'boards' }), plant = R(4, 'plant', 8, 6, E, N, { floor: 'worn' });
  const rooms0 = [rec, chg, pool, sau, plant], d0 = [door('h,1,0', -1, 0, { street: 1 }), door('h,2,5', 0, 1), door('v,4,7', 1, 3), door('v,4,2', 0, 2), door('h,5,6', 2, 3), door('h,10,6', 2, 4)];
  const A = props(rooms0), P = A.P;
  P('counter', 0, 3, 2, 1, 0); P('chair', 0, 4, 1, 1, 0); P('settle', 0, 1, 1, 2, 1); P('shelf', 3, 4, 1, 1, 3);
  P('wardrobe', 3, 6, 1, 1, 3); P('wardrobe', 3, 8, 1, 1, 3); P('shower', 1, N, 1, 1, 0); P('wcstall', 2, N - 1, 1, 2, 0); P('settle', 2, 6, 1, 1, 0);
  P('pool', 6, 1, 5, 3, 0); P('settle', E, 1, 1, 2, 3); P('settle', E, 4, 1, 1, 3); P('shower', 4, 0, 1, 1, 0); P('candlestand', 4, 5, 1, 1, 0);
  P('saunabench', 5, N, 3, 1, 0); P('copper', 10, N - 1, 2, 2, 0); P('rack', 8, N, 1, 1, 0); P('shelf', E, 7, 1, 1, 3);
  const f0 = { f: 0, rooms: rooms0, doors: d0, props: A.list, stair: stair(0), windows: [{ side: 'f', i: 2, kind: 'win' }, { side: 'f', i: 6, kind: 'win' }, { side: 'f', i: 9, kind: 'win' }, { side: 'r', i: 2, kind: 'win' }] };
  const lng = R(0, 'lounge', 0, 0, 6, N, { floor: 'floor' }), t1 = R(1, 'treatment', 7, 0, E, 4, { floor: 'floor' }), t2 = R(2, 'treatment', 7, 5, E, N, { floor: 'floor' });
  const B = props([lng, t1, t2]), Q = B.P;
  Q('settle', 2, 2, 2, 1, 0); Q('settle', 2, 5, 2, 1, 2); Q('table', 2, 3, 2, 1, 0); Q('candlestand', 5, 1, 1, 1, 0); Q('shelf', 6, N, 1, 1, 0); Q('settle', 3, N, 2, 1, 0);
  for (const y0 of [0, 5]) { Q('table', 9, y0 + 2, 2, 1, 0, { plain: 1 }); Q('stool', 11, y0 + 1, 1, 1, 0); Q('shelf', E, y0 + 3, 1, 1, 3); Q('washstand', 8, y0 + (y0 ? 4 : 1), 1, 1, 0); }
  const f1 = { f: 1, rooms: [lng, t1, t2], doors: [door('v,7,2', 0, 1), door('v,7,7', 0, 2)], props: B.list, stair: stair(1), windows: [{ side: 'f', i: 2, kind: 'win' }, { side: 'f', i: 9, kind: 'win' }, { side: 'l', i: 4, kind: 'win' }, { side: 'r', i: 7, kind: 'win' }] };
  const names = { reception: 'Reception', changing: 'Changing room', poolhall: 'Pool', sauna: 'Sauna', plant: 'Plant room', lounge: 'Relaxation lounge', treatment: 'Treatment room' };
  return plan({ kind: 'spa', tier: 'works', Wi, Di, floors: [f0, f1], names, site: { w: 4, d: 3, storeys: 2, front: 'street', doors: [{ side: 'f', at: 0 }], needs: [], open: [], rank: '2+' }, doorX: 1, posts: false, core: { kind: 'flight', cells: [[0, 6], [0, 7], [0, 8]] } });
}

// ---- a block of flats (on the tower house's lot, its size and its four storeys; QC layouts r3: modern towns kept a
// fortified tower with a chapel and an armoury). The stair hall up the middle with a straight flight; on the ground floor
// the bike store and the bins on one side and a flat on the other; two flats on every floor above. Each flat: the living
// room with its kitchen run along the back wall, a bedroom, the bathroom and a small second bedroom.
export function planApartments(opt = {}) {
  const W = opt.W || 5, D = opt.D || 5, Wi = 3 * W + 1, Di = 3 * D + 1, E = Wi - 1, N = Di - 1, h0 = Math.floor(E / 2) - 1, h1 = h0 + 2, sx = h0 + 1, storeys = 4;
  const stair = flight([[sx, N - 5], [sx, N - 4], [sx, N - 3]], [sx, N - 6], [sx, N - 2], storeys), ly = Math.min(7, N - 8), by = ly + 5;
  const floors = [];
  for (let f = 0; f < storeys; f++) { const rooms = [], doors = [], hall = R(0, 'stairhall', h0, 0, h1, N, { floor: f ? 'floor' : 'hall' }); rooms.push(hall); let id = 1;
    const A = props(rooms), P = A.P;   // rooms are pushed into the same array, so props see them
    if (!f) doors.push(door(`h,${sx},0`, -1, 0, { street: 1 }));
    const flat = (fx0, fx1, s) => { const inner = s > 0 ? fx1 : fx0, hx = s > 0 ? fx1 + 1 : fx0, o = (dx) => (s > 0 ? fx0 + dx : fx1 - dx);
      const Pf = (t, dx, y, w, h, rot, more) => P(t, s > 0 ? fx0 + dx : fx1 - dx - (w - 1), y, w, h, rot === 1 ? (s > 0 ? 1 : 3) : rot === 3 ? (s > 0 ? 3 : 1) : rot, more);
      const liv = R(id++, 'living', fx0, 0, fx1, ly, { floor: 'floor' }), bed = R(id++, 'bedroom', fx0, ly + 1, fx1, by, { floor: 'floor' });
      const bx0 = s > 0 ? fx0 : fx1 - 2, bx1 = s > 0 ? fx0 + 2 : fx1, bath = R(id++, 'bathroom', bx0, by + 1, bx1, N, { floor: 'worn' }), b2 = R(id++, 'bedroom', s > 0 ? fx0 + 3 : fx0, by + 1, s > 0 ? fx1 : fx1 - 3, N, { floor: 'floor' });
      rooms.push(liv, bed, bath, b2); doors.push(door(`v,${hx},${ly - 1}`, 0, liv.id), door(`h,${o(4)},${ly + 1}`, liv.id, bed.id), door(`h,${o(1)},${by + 1}`, bed.id, bath.id), door(`h,${o(4)},${by + 1}`, bed.id, b2.id));
      Pf('sideboard', 0, 2, 1, 2, 1); Pf('settle', 3, 2, 1, 2, 3); Pf('table', 2, 5, 1, 1, 0, { plain: 1 }); Pf('worktop', 0, ly, 3, 1, 0); Pf('cupboard', 3, ly, 1, 1, 0); Pf('candlestand', 0, 1, 1, 1, 1);
      Pf('bed', 0, ly + 2, 2, 2, 1); Pf('wardrobe', 5, ly + 2, 1, 1, 3); Pf('chest', 0, by, 1, 1, 1);
      Pf('bathtub', 0, N, 2, 1, 0); Pf('closestool', 2, N, 1, 1, 0); Pf('washstand', 0, by + 1, 1, 1, 1);
      Pf('bed', 3, N, 2, 1, 0); Pf('desk', 5, by + 1, 1, 1, 3); void inner; };
    if (f) flat(0, h0 - 1, 1);
    else { const bk = R(id++, 'bikestore', 0, 0, h0 - 1, ly, { floor: 'worn' }), bn = R(id++, 'binstore', 0, ly + 1, h0 - 1, N, { floor: 'worn' }); rooms.push(bk, bn); doors.push(door(`v,${h0},3`, 0, bk.id), door(`v,${h0},${ly + 3}`, 0, bn.id));
      for (let y = 1; y <= ly - 1; y += 2) P('rack', 0, y, 1, 1, 1); for (let y = ly + 2; y <= N; y += 2) P('crate', 0, y, 1, 1, 1); P('shelf', h1, 1, 1, 1, 3); P('candlestand', h0, 1, 1, 1, 1); }
    flat(h1 + 1, E, -1);
    floors.push({ f, rooms, doors, props: A.list, stair: stair(f), windows: [...winsF([2, E - 2]), { side: 'l', i: 3, kind: 'win' }, { side: 'r', i: 3, kind: 'win' }, { side: 'l', i: N - 3, kind: 'win' }, { side: 'r', i: N - 3, kind: 'win' }] }); }
  const names = { stairhall: 'Stair hall', living: 'Living room', bedroom: 'Bedroom', bathroom: 'Bathroom', bikestore: 'Bike store', binstore: 'Bin store' };
  return plan({ kind: 'apartments', tier: 'merchant', Wi, Di, floors, names, site: { w: W, d: D, storeys, front: 'street', doors: [{ side: 'f', at: Math.floor(W / 2) }], needs: [], open: [], rank: '1+' }, doorX: sx, posts: false, core: { kind: 'flight', cells: [[sx, N - 5], [sx, N - 4], [sx, N - 3]] } });
}

// ---- sheltered housing (25 x 10, the almshouse's lot; QC layouts r3: an almshouse chapel and almsmen's rooms in a modern
// town). The common room where the chapel stood (tables, armchairs, a television, a tea kitchen, the notice board), four
// small flats along the street (a bed-sitting room, a kitchenette, a shower room), the corridor behind them.
export function planSheltered(opt = {}) {
  const Wi = 25, Di = 10, E = Wi - 1, N = Di - 1, n = 4, cw = 5, g0 = 7;
  const com = R(0, 'commonroom', 0, 0, 4, N, { floor: 'floor' }), cor = R(1, 'corridor', 5, g0, E, N, { floor: 'floor' }), rooms = [com, cor];
  const doors = [door('h,2,0', -1, 0, { street: 1 }), door(`v,5,${g0 + 1}`, 0, 1)]; let id = 2;
  for (let k = 0; k < n; k++) { const x0 = 5 + k * cw, bs = R(id++, 'bedsit', x0, 0, x0 + cw - 1, 3, { floor: 'floor' }), kn = R(id++, 'kitchenette', x0, 4, x0 + 2, g0 - 1, { floor: 'worn' }), sh = R(id++, 'showerroom', x0 + 3, 4, x0 + 4, g0 - 1, { floor: 'worn' });
    rooms.push(bs, kn, sh); doors.push(door(`h,${x0 + 2},0`, -1, bs.id, { street: 1 }), door(`h,${x0 + 1},4`, bs.id, kn.id), door(`v,${x0 + 3},5`, kn.id, sh.id), door(`h,${x0 + 2},${g0}`, kn.id, 1)); }
  const A = props(rooms), P = A.P;
  P('table', 1, 4, 2, 1, 0, { plain: 1 }); for (const x of [1, 2]) { P('chair', x, 3, 1, 1, 2); P('chair', x, 5, 1, 1, 0); } P('settle', 4, 4, 1, 2, 3); P('sideboard', 0, 1, 1, 1, 1); P('settle', 3, 1, 1, 1, 3);
  P('worktop', 0, N, 2, 1, 0); P('cupboard', 2, N, 1, 1, 0); P('board', 3, N, 1, 1, 0);
  for (let k = 0; k < n; k++) { const x0 = 5 + k * cw;
    P('settle', x0, 1, 1, 2, 1); P('bed', x0 + 3, 2, 2, 1, 3); P('chest', x0 + 4, 1, 1, 1, 3); P('sideboard', x0 + 2, 3, 1, 1, 0);
    P('worktop', x0, g0 - 1, 2, 1, 0); P('cupboard', x0, 4, 1, 1, 1); P('shower', x0 + 4, 4, 1, 1, 3); P('closestool', x0 + 4, g0 - 1, 1, 1, 3); P('washstand', x0 + 3, g0 - 1, 1, 1, 0); }
  for (const x of [8, 18]) P('settle', x, N, 2, 1, 0); P('candlestand', 13, N, 1, 1, 0);
  const win = [{ side: 'f', i: 0, kind: 'win' }, { side: 'l', i: 4, kind: 'win' }]; for (let k = 0; k < n; k++) win.push({ side: 'f', i: 5 + k * cw + 4, kind: 'win' }); for (let x = 7; x <= E; x += 6) win.push({ side: 'b', i: x, kind: 'win' });
  const f0 = { f: 0, rooms, doors, props: A.list, stair: noStair(), windows: win };
  return plan({ kind: 'sheltered', tier: 'civic', Wi, Di, floors: [f0], names: { commonroom: 'Common room', corridor: 'Corridor', bedsit: 'Bed-sitting room', kitchenette: 'Kitchenette', showerroom: 'Shower room' }, doorX: 2,
    site: { w: 8, d: 3, storeys: 1, front: 'street', doors: [{ side: 'f', at: 0, what: 'one door per flat' }], needs: [], open: [], rank: '1+' } });
}
