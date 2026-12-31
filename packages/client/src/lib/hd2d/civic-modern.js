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
  for (const y of [1, 3]) for (const x of [1, 2, 3]) Q('chair', x, y, 1, 1, 3); Q('shelf', 19, 0, 1, 1, 2); Q('candlestand', 20, 4, 1, 1, 3);   // public seats facing the members (QC r2: forms read as coffee tables)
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
  const c2 = R(5, 'consult', cx1 + 1, 0, 17, 5, { floor: 'floor' }), ex = R(8, 'exam', 18, 0, E, 5, { floor: 'floor' }), ward = R(6, 'ward', cx1 + 1, 6, E, 13, { floor: 'floor' }), tr = R(7, 'treatment', cx1 + 1, 14, E - 3, N, { floor: 'worn' }), wwc = R(9, 'wardwc', E - 2, 14, E, N, { floor: 'worn' });   // a WC for the ward (QC r4)
  const rooms0 = [recF, wc, cor, c1, ph, c2, ward, tr, ex, wwc];
  const d0 = [door('h,3,0', -1, 0, { street: 1 }), door('h,4,0', -1, 0, { street: 1 }), door('v,10,16', 2, 1), door('v,10,6', 0, 2), door('v,10,10', 2, 3), door('v,10,14', 2, 4), door('v,12,3', 2, 5), door('v,12,9', 2, 6), door('v,12,16', 2, 7), door('v,18,3', 5, 8), door(`h,${E - 1},14`, 6, 9)]   // the exam room off the consulting room, treatment off the corridor (QC r2);
  const A = props(rooms0), P = A.P;
  P('counter', 7, 1, 1, 4, 3); P('chair', 8, 2, 1, 1, 1); P('shelf', 9, 0, 1, 1, 2); P('desk', 9, 4, 1, 1, 3);
  for (const x of [1, 2, 3]) { P('chair', x, 1, 1, 1, 0); P('chair', x, 3, 1, 1, 2); } P('table', 5, 2, 1, 1, 0); P('candlestand', 0, 0, 1, 1, 1); P('settle', 5, 6, 2, 1, 0);
  for (const x of [1, 2, 3, 4]) P('wcstall', x, 17, 1, 2, 0); P('washstand', 7, 16, 1, 1, 2); P('washstand', 8, 16, 1, 1, 2);
  const consult = (x0, y0, x1, y1) => { P('desk', x0, y0 + 1, 1, 1, 1); P('chair', x0 + 1, y0 + 1, 1, 1, 3); P('chair', x0 + 1, y0 + 3, 1, 1, 1); P('sickbed', x1 - 1, y0, 2, 1, 2); P('washstand', x1, y1, 1, 1, 0); P('cupboard', x0, y1, 1, 1, 1); };
  consult(0, 8, 9, 12); consult(12, 0, 17, 5); P('sickbed', 19, 2, 1, 2, 1); P('rack', E, 0, 1, 1, 3); P('desk', E, 3, 1, 1, 3); P('chair', 23, 3, 1, 1, 1); P('washstand', 18, 5, 1, 1, 0);
  for (const x of [1, 3, 6, 8]) P('rack', x, 15, 1, 1, 0); P('counter', 1, 13, 4, 1, 2); P('chest', 8, 13, 1, 1, 2);
  // the ward: beds in their bays down the back and the outer wall, the nurses' desk by the door, screens between
  for (const x of [14, 17, 20]) { P('sickbed', x, 12, 1, 2, 0); P('chest', x + 1, 13, 1, 1, 0); } P('sickbed', E - 1, 7, 2, 1, 3); P('sickbed', E - 1, 10, 2, 1, 3); for (const x of [16, 19]) P('screen', x, 12, 1, 2, 0); P('screen', E - 1, 9, 2, 1, 0);
  P('closestool', E, N, 1, 1, 3); P('washstand', E - 2, N, 1, 1, 0); P('rack', E, 16, 1, 1, 3);
  P('counter', 13, 6, 2, 1, 2); P('chair', 13, 7, 1, 1, 0); P('shelf', 16, 6, 1, 1, 2);
  P('sickbed', 17, 16, 2, 1, 0); P('shelf', E - 3, N, 1, 1, 3); P('washstand', 16, N, 1, 1, 0); P('cupboard', 13, N, 1, 1, 0); P('rack', 19, N, 2, 1, 0); P('desk', E - 3, 15, 1, 1, 3); P('candlestand', 15, 14, 1, 1, 1);
  P('lift', cx0, N - 1, 1, 1, 1);
  const f0 = { f: 0, rooms: rooms0, doors: d0, props: A.list, stair: stair(0), windows: [...winsF([1, 6, 14, 18, 22]), { side: 'l', i: 10, kind: 'win' }, { side: 'l', i: 16, kind: 'win' }, ...[2, 8, 11, 16].map((i) => ({ side: 'r', i, kind: 'win' }))] };
  const sr = R(0, 'staff', 0, 0, cx0 - 1, 7, { floor: 'floor' }), crr = R(1, 'corridor', cx0, 0, cx1, N, { floor: 'floor' }), of1 = R(2, 'office', 0, 8, cx0 - 1, 12, { floor: 'floor' }), oc = R(3, 'oncall', 0, 13, 6, N, { floor: 'floor' }), en1 = R(4, 'ensuite', 7, 13, cx0 - 1, N, { floor: 'worn' });   // the on-call room's own shower room (QC r3: an open toilet by the bed)
  const B = props([sr, crr, of1, oc, en1]), Q = B.P;
  Q('table', 3, 3, 2, 1, 0); Q('chair', 3, 2, 1, 1, 2); Q('chair', 4, 4, 1, 1, 0); Q('settle', 0, 1, 1, 2, 1); Q('worktop', 5, 7, 3, 1, 0); Q('cupboard', 8, 7, 1, 1, 0);
  Q('desk', 1, 9, 1, 1, 1); Q('chair', 2, 9, 1, 1, 3); Q('desk', 6, 9, 1, 1, 3); Q('chair', 5, 9, 1, 1, 1); Q('shelf', 0, 12, 1, 1, 1); Q('rack', 8, 12, 1, 1, 0);
  Q('bed', 0, 15, 2, 1, 1); Q('chest', 0, N, 1, 1, 1); Q('washstand', 7, 13, 1, 1, 2); Q('closestool', 9, N, 1, 1, 0); Q('shower', 7, 17, 1, 2, 0); Q('lift', cx0, N - 1, 1, 1, 1);
  const f1 = { f: 1, rooms: [sr, crr, of1, oc, en1], doors: [door('v,10,3', 1, 0), door('v,10,10', 1, 2), door('v,10,15', 1, 3), door('v,7,15', 3, 4), door('v,10,14', 1, 4)], props: B.list, stair: stair(1), windows: [...winsF([2, 6]), { side: 'l', i: 3, kind: 'win' }, { side: 'l', i: 10, kind: 'win' }, { side: 'l', i: 16, kind: 'win' }] };
  const names = { ensuite: 'Shower room', reception: 'Reception', washroom: 'Washroom', corridor: 'Corridor', consult: 'Consulting room', exam: 'Examination room', pharmacy: 'Pharmacy', ward: 'Ward', wardwc: 'WC', treatment: 'Treatment room', staff: 'Staff room', office: 'Office', oncall: 'On-call room' };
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
  const ref = planParish({ ...opt, aisles: true }), style = opt.style || 'modern', Wi = ref.Wi, Di = ref.Di, bx0 = 2, bx1 = Wi - 3, by1 = Di - 3, hx1 = bx1 - 7, c = Math.floor((bx0 + hx1) / 2), rx = hx1 + 1;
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
  // QC r4: the public desk now runs the full width of the front office with a staff gate, a public WC opens off the lobby,
  // custody opens straight into the cell block (the corridor reaches it only through a staff door), a lift by the stair
  const lob = R(0, 'frontoffice', 2, 0, lx, 4, { floor: 'hall' }), cus = R(1, 'custody', lx + 1, 0, E, 4, { floor: 'worn' }), cor = R(2, 'corridor', 0, 5, cb - 1, 6, { floor: 'worn' });
  const sts = R(3, 'stairs', 0, 7, 1, N, { floor: 'worn' }), wc = R(4, 'wc', 2, 7, 5, 9, { floor: 'worn' }), intv = R(5, 'interview', 2, 10, 5, N, { floor: 'floor' }), duty = R(6, 'dutyoffice', 6, 7, cb - 1, N, { floor: 'floor' });
  const ch = R(7, 'cellhall', cb, 5, E, N - 3, { floor: 'worn' }), pwc = R(99, 'publicwc', 0, 0, 1, 4, { floor: 'worn' }), rooms0 = [lob, cus, cor, sts, wc, intv, duty, ch, pwc];
  const d0 = [door('h,3,0', -1, 0, { street: 1 }), door('h,4,0', -1, 0, { street: 1 }), door(`h,${E - 1},0`, -1, 1, { street: 1 }), door('v,2,1', 0, 99), door(`h,${lx - 1},5`, 0, 2), door(`h,${E - 1},5`, 1, 7),
    door('h,1,7', 2, 3), door('h,3,7', 2, 4), door('v,2,12', 3, 5), door('h,7,7', 2, 6), door(`v,${cb},6`, 2, 7)];
  const A = props(rooms0), P = A.P;
  // the cells: three cells wide each along the back, a bench-bed and a pan in each, a barred door onto the cell corridor
  let id = 8; for (let x = cb; x + 2 <= E; x += 3) { const x1 = x + 5 > E ? E : x + 2, c = R(id, 'cell', x, N - 2, x1, N, { floor: 'worn' }); rooms0.push(c); d0.push(door(`h,${x + 1},${N - 2}`, 7, id)); id++; }
  for (const c of rooms0.filter((q) => q.t === 'cell')) { P('pallet', c.x0 + 1, c.y1, 2, 1, 0); P('closestool', c.x0, c.y1, 1, 1, 0); }
  // the front office: benches for those waiting, the desk across the room with the officer behind it, notices
  for (let x = 2; x <= lx - 2; x += 3) { const w = Math.min(3, lx - 1 - x); P('counter', x, 3, w, 1, 0); P('chair', x + Math.floor(w / 2), 4, 1, 1, 0); } P('parclose', lx, 3, 1, 1, 0);   // the gap at lx - 1 is the staff gate
  P('settle', lx, 1, 1, 2, 3); P('board', 4, 2, 2, 1, 2); P('closestool', 0, 4, 1, 1, 0); P('washstand', 0, 2, 1, 1, 1);
  // custody: the high booking desk, the sergeant's seat, the property lockers, a bench to wait on
  P('counter', lx + 3, 2, 3, 1, 0); P('chair', lx + 4, 3, 1, 1, 0); P('wardrobe', E, 2, 1, 1, 3); P('wardrobe', E, 3, 1, 1, 3); P('settle', lx + 1, 1, 1, 2, 1);
  // interview room, WC, duty office (desks, the briefing board, the radio), the cell corridor (a desk for the gaoler)
  P('table', 3, 13, 2, 1, 0, { plain: 1 }); P('chair', 3, 12, 1, 1, 2); P('chair', 4, 12, 1, 1, 2); P('chair', 3, 14, 1, 1, 0); P('chair', 4, 14, 1, 1, 0);
  P('wcstall', 4, 8, 1, 2, 0); P('wcstall', 5, 8, 1, 2, 0); P('washstand', 2, 9, 1, 1, 0); P('lift', 1, N, 1, 1, 0);
  P('board', 7, N, 3, 1, 0); for (const y of [9, 12]) if (y + 1 < N) { P('desk', 7, y, 2, 1, 0); P('chair', 7, y + 1, 1, 1, 0); } P('shelf', cb - 1, 8, 1, 1, 3); P('sideboard', 6, N, 1, 1, 0);
  P('desk', E, 9, 1, 2, 3); P('chair', E - 1, 9, 1, 1, 1);
  const f0 = { f: 0, rooms: rooms0, doors: d0, props: A.list, stair: stair(0), windows: [...winsF([1, lx - 2, lx + 2, E - 3]), { side: 'l', i: 3, kind: 'win' }, { side: 'r', i: 3, kind: 'win' }, { side: 'b', i: 7, kind: 'win' }] };
  const sts1 = R(0, 'stairs', 0, 7, 1, N, { floor: 'worn' }), cid = R(1, 'cid', 0, 0, lx, 4, { floor: 'floor' }), chf = R(2, 'chiefoffice', lx + 1, 0, E, 4, { floor: 'floor' }), cor1 = R(3, 'corridor', 0, 5, E, 6, { floor: 'worn' });
  const lck = R(4, 'lockers', 2, 7, 5, N, { floor: 'worn' }), brk = R(5, 'breakroom', 6, 7, cb - 1, N, { floor: 'floor' }), ev = R(6, 'evidence', cb, 7, E, N, { floor: 'worn' });
  const rooms1 = [sts1, cid, chf, cor1, lck, brk, ev], d1 = [door('h,1,7', 3, 0), door(`h,${lx - 1},5`, 3, 1), door(`h,${E - 1},5`, 3, 2), door('h,3,7', 3, 4), door('h,7,7', 3, 5), door(`h,${cb + 1},7`, 3, 6)];
  const B = props(rooms1), Q = B.P;
  for (let x = 0; x + 1 <= lx - 2; x += 3) { Q('desk', x, 2, 2, 1, 0); Q('chair', x, 3, 1, 1, 0); } Q('board', 0, 4, 2, 1, 2); Q('shelf', lx, 1, 1, 1, 3);
  Q('desk', lx + 3, 2, 2, 1, 0); Q('chair', lx + 3, 1, 1, 1, 2); Q('chair', lx + 3, 3, 1, 1, 0); Q('chair', lx + 4, 3, 1, 1, 0); Q('shelf', E, 1, 1, 1, 3); Q('settle', E, 3, 1, 1, 3);
  Q('lift', 1, N, 1, 1, 0); for (let y = 8; y <= N - 2; y++) Q('wardrobe', 5, y, 1, 1, 3); Q('settle', 3, 9, 1, 2, 1); Q('shower', 2, N, 1, 1, 0); Q('shower', 3, N, 1, 1, 0); Q('wcstall', 4, N, 1, 1, 0);
  Q('table', 7, 10, 2, 1, 0); Q('chair', 7, 9, 1, 1, 2); Q('chair', 8, 11, 1, 1, 0); Q('worktop', 6, N, 2, 1, 0); Q('cupboard', cb - 1, N, 1, 1, 0); Q('settle', cb - 1, 8, 1, 2, 3);
  for (let x = cb + 2; x <= E; x++) Q('rack', x, N, 1, 1, 0); Q('townchest', E, 8, 1, 1, 3); Q('armsrack', E, 10, 1, 2, 3); Q('desk', cb, 10, 1, 1, 1); Q('chair', cb + 1, 10, 1, 1, 3);
  const f1 = { f: 1, rooms: rooms1, doors: d1, props: B.list, stair: stair(1), windows: [...winsF([1, lx - 2, lx + 2, E - 3]), { side: 'l', i: 3, kind: 'win' }, { side: 'r', i: 3, kind: 'win' }, { side: 'b', i: 7, kind: 'win' }] };
  const names = { frontoffice: 'Front office', custody: 'Custody suite', corridor: 'Corridor', stairs: 'Stairs', interview: 'Interview room', wc: 'WC', dutyoffice: 'Duty office', cellhall: 'Cell block', cell: 'Cell',
    cid: "Detectives' office", chiefoffice: "Chief's office", lockers: 'Locker room', breakroom: 'Break room', evidence: 'Evidence store' };
  return plan({ kind: 'police', tier: 'civic', Wi, Di, floors: [f0, f1], names, site: { w: W, d: D, storeys: 2, front: 'street', doors: [{ side: 'f', at: 0 }], needs: [], open: [], rank: '2+, one' }, doorX: 3, posts: false, core: { kind: 'flight', cells: [[0, 9], [0, 10], [0, 11]] } });
}

// ---- a bank (22 x 19, the exchange's lot; QC layouts r3: modern towns kept a merchants' bourse with arcades round a court).
// Ground: the banking hall, one room split by the tellers' counter (a staff gate at its end), the manager's office off the
// customers' side, the vault behind its grille lobby off the staff side; behind, a staff corridor to the staff room, the
// WC, the stair with the lift and the cash room. Upstairs: the open office, the boardroom, the records room, a kitchenette,
// the WC and the archive (QC layouts r4: tellers walled off from their counter, the vault off a corridor customers used).
export function planBank(opt = {}) {
  const Wi = 22, Di = 19, E = Wi - 1, N = Di - 1, hx = 14, sx = 9, cy = 4;
  const stair = flight([[sx, 12], [sx, 13], [sx, 14]], [sx, 11], [sx, 15], 2);
  const hall = R(0, 'bankhall', 0, 0, hx, 7, { floor: 'hall' }), man = R(1, 'manager', hx + 1, 0, E, cy, { floor: 'floor' }), lob = R(2, 'vaultlobby', hx + 1, cy + 1, E, 7, { floor: 'worn' });
  const vault = R(3, 'vault', hx + 1, 8, E, N, { floor: 'worn' }), cor = R(4, 'corridor', 0, 8, hx, 9, { floor: 'floor' });
  const stf = R(5, 'staffroom', 0, 10, 5, N, { floor: 'floor' }), wc = R(6, 'wc', 6, 10, 8, N, { floor: 'worn' }), sts = R(7, 'stairs', sx, 10, sx + 1, N, { floor: 'worn' }), cash = R(8, 'cashroom', 11, 10, hx, N, { floor: 'worn' });
  const rooms0 = [hall, man, lob, vault, cor, stf, wc, sts, cash];
  const d0 = [door('h,6,0', -1, 0, { street: 1 }), door('h,7,0', -1, 0, { street: 1 }), door(`v,${hx + 1},2`, 0, 1), door(`v,${hx + 1},6`, 0, 2), door('h,18,8', 2, 3), door('h,2,8', 0, 4),
    door('h,2,10', 4, 5), door('h,7,10', 4, 6), door(`h,${sx + 1},10`, 4, 7), door('h,12,10', 4, 8)];
  const A = props(rooms0), P = A.P;
  // the hall: benches and writing tables on the customers' side; the counter in four bays across the room, the staff gate at its end, a teller behind each bay
  P('settle', 0, 1, 1, 2, 1); P('table', 3, 1, 2, 1, 0, { plain: 1 }); P('table', 10, 1, 2, 1, 0, { plain: 1 }); P('candlestand', hx, 0, 1, 1, 3);
  for (const x of [0, 3, 6, 9]) { P('counter', x, cy, 3, 1, 0); P('chair', x + 1, cy + 1, 1, 1, 0); } P('parclose', 13, cy, 2, 1, 0);   // the gap at x 12 is the staff gate
  P('shelf', 0, 7, 1, 1, 0); P('townchest', 5, 7, 1, 1, 0); P('desk', 12, 7, 2, 1, 0); P('chair', 13, 6, 1, 1, 2); P('shelf', hx, 7, 1, 1, 3);
  // the manager's office (a desk facing the door, two chairs for customers); the grille lobby with its viewing table; the vault
  P('desk', 17, 2, 2, 1, 0); P('chair', 17, 1, 1, 1, 2); P('chair', 17, 3, 1, 1, 0); P('chair', 18, 3, 1, 1, 0); P('shelf', E, 1, 1, 1, 3); P('shelf', E, 3, 1, 1, 3);
  P('table', 19, 6, 2, 1, 0, { plain: 1 }); P('chair', 20, 5, 1, 1, 2); P('parclose', 16, 7, 2, 1, 0);
  for (let y = 9; y <= N; y++) { P('rack', hx + 1, y, 1, 1, 1); P('rack', E, y, 1, 1, 3); } P('townchest', 17, N, 1, 1, 0); P('townchest', 19, N, 1, 1, 0);
  // staff room, WC, the lift beside the stair, the cash room
  P('table', 2, 13, 2, 1, 0, { plain: 1 }); P('chair', 2, 12, 1, 1, 2); P('chair', 3, 14, 1, 1, 0); P('worktop', 0, N, 2, 1, 0); P('cupboard', 2, N, 1, 1, 0); P('stove', 3, N, 1, 1, 0); P('settle', 5, 12, 1, 2, 3);
  P('wcstall', 6, N - 1, 1, 2, 0); P('wcstall', 7, N - 1, 1, 2, 0); P('washstand', 8, 11, 1, 1, 3); P('lift', sx + 1, N, 1, 1, 0);
  P('townchest', 11, N, 1, 1, 0); P('townchest', hx, N, 1, 1, 0); P('table', 12, 13, 2, 1, 0, { plain: 1 }); P('chair', 12, 14, 1, 1, 2); P('shelf', hx, 11, 1, 1, 3);
  const f0 = { f: 0, rooms: rooms0, doors: d0, props: A.list, stair: stair(0), windows: winsF([2, 5, 9, 12, 16, 19]) };
  const off = R(0, 'office', 0, 0, hx, 7, { floor: 'floor' }), brd = R(1, 'boardroom', hx + 1, 0, E, 7, { floor: 'floor' }), rec = R(2, 'records', hx + 1, 8, E, N, { floor: 'worn' }), cor1 = R(3, 'corridor', 0, 8, hx, 9, { floor: 'floor' });
  const kn = R(4, 'kitchenette', 0, 10, 5, N, { floor: 'worn' }), wc1 = R(5, 'wc', 6, 10, 8, N, { floor: 'worn' }), sts1 = R(6, 'stairs', sx, 10, sx + 1, N, { floor: 'worn' }), arc = R(7, 'archive', 11, 10, hx, N, { floor: 'worn' });
  const rooms1 = [off, brd, rec, cor1, kn, wc1, sts1, arc], d1 = [door('h,6,8', 0, 3), door(`v,${hx + 1},3`, 0, 1), door(`v,${hx + 1},9`, 3, 2), door('h,2,10', 3, 4), door('h,7,10', 3, 5), door(`h,${sx + 1},10`, 3, 6), door('h,12,10', 3, 7)];
  const B = props(rooms1), Q = B.P;
  for (const y of [2, 5]) for (const x of [1, 4, 8, 11]) { Q('desk', x, y, 2, 1, 0); Q('chair', x, y + 1, 1, 1, 0); }
  Q('longtable', 17, 2, 3, 4, 0, { nochair: 1 }); for (const y of [2, 3, 4, 5]) { Q('chair', 16, y, 1, 1, 1); Q('chair', 20, y, 1, 1, 3); } Q('board', 17, 7, 3, 1, 0); Q('shelf', hx + 1, 7, 1, 1, 0);
  for (const x of [17, 19]) for (let y = 10; y <= N - 1; y++) Q('rack', x, y, 1, 1, 1);
  Q('worktop', 0, N, 2, 1, 0); Q('cupboard', 2, N, 1, 1, 0); Q('table', 2, 13, 1, 1, 0, { plain: 1 }); Q('chair', 2, 14, 1, 1, 0);
  Q('wcstall', 6, N - 1, 1, 2, 0); Q('wcstall', 7, N - 1, 1, 2, 0); Q('washstand', 8, 11, 1, 1, 3); Q('lift', sx + 1, N, 1, 1, 0);
  for (const y of [12, 14, 16]) Q('rack', 11, y, 1, 1, 1); Q('rack', hx, 12, 1, 1, 3); Q('rack', hx, 14, 1, 1, 3);
  const f1 = { f: 1, rooms: rooms1, doors: d1, props: B.list, stair: stair(1), windows: winsF([2, 5, 9, 12, 16, 19]) };
  const names = { bankhall: 'Banking hall', manager: "Manager's office", vaultlobby: 'Vault lobby', vault: 'Vault', corridor: 'Staff corridor', staffroom: 'Staff room', wc: 'WC', stairs: 'Stairs', cashroom: 'Cash room',
    office: 'Office', boardroom: 'Boardroom', records: 'Records', kitchenette: 'Kitchenette', archive: 'Archive' };
  return plan({ kind: 'bank', tier: 'civic', Wi, Di, floors: [f0, f1], names, site: { w: 7, d: 6, storeys: 2, front: 'street', doors: [{ side: 'f', at: 2 }], needs: [], open: [], rank: '2+' }, doorX: 6, posts: false, core: { kind: 'flight', cells: [[sx, 12], [sx, 13], [sx, 14]] } });
}

// ---- public baths / a spa (13 x 10, the bathhouse's lot; QC layouts r3: open wooden tubs in a modern town). Reception in
// the middle with the stair, a changing room either side of it (lockers, a bench, a shower), each opening onto the pool hall
// behind (QC r4: reception led straight to the pool, one shared changing room held the stair); the sauna and the plant room
// at the pool hall's ends. Upstairs the relaxation lounge and two treatment rooms.
export function planSpa(opt = {}) {
  const Wi = 13, Di = 10, E = Wi - 1, N = Di - 1, sx = 8, stair = flight([[sx, 1], [sx, 2], [sx, 3]], [sx, 0], [sx, 4], 2);
  const ca = R(0, 'changing', 0, 0, 3, 4, { floor: 'worn' }), rec = R(1, 'reception', 4, 0, sx, 4, { floor: 'hall' }), cb = R(2, 'changing', sx + 1, 0, E, 4, { floor: 'worn' });
  const pool = R(3, 'poolhall', 2, 5, E - 2, N, { floor: 'worn' }), sau = R(4, 'sauna', 0, 5, 1, N, { floor: 'boards' }), plant = R(5, 'plant', E - 1, 5, E, N, { floor: 'worn' });
  const rooms0 = [ca, rec, cb, pool, sau, plant], d0 = [door('h,6,0', -1, 1, { street: 1 }), door('v,4,2', 1, 0), door(`v,${sx + 1},4`, 1, 2), door('h,3,5', 0, 3), door(`h,${sx + 1},5`, 2, 3), door('v,2,7', 3, 4), door(`v,${E - 1},7`, 3, 5)];
  const A = props(rooms0), P = A.P;
  for (const y of [1, 2]) { P('wardrobe', 0, y, 1, 1, 1); P('wardrobe', E, y, 1, 1, 3); } P('settle', 2, 1, 1, 1, 0); P('settle', E - 2, 1, 1, 1, 0); P('wcstall', 3, 0, 1, 2, 2); P('wcstall', sx + 1, 0, 1, 2, 2);   // a WC in each changing room (QC r6) P('washstand', 0, 3, 1, 1, 1); P('shower', 0, 4, 1, 1, 0); P('washstand', E, 3, 1, 1, 3); P('shower', E, 4, 1, 1, 0);
  P('counter', 5, 3, 2, 1, 0); P('chair', 5, 4, 1, 1, 0); P('candlestand', 4, 0, 1, 1, 1); P('shelf', 7, 4, 1, 1, 0);
  P('pool', 4, 6, 5, 3, 0); P('lounger', 3, 8, 1, 2, 1); P('lounger', E - 3, 8, 1, 2, 3); P('candlestand', 2, 5, 1, 1, 1);
  P('saunabench', 0, N, 2, 1, 0); P('copper', E - 1, N - 1, 2, 2, 0); P('rack', E, 5, 1, 1, 3);
  const f0 = { f: 0, rooms: rooms0, doors: d0, props: A.list, stair: stair(0), windows: [{ side: 'f', i: 2, kind: 'win' }, { side: 'f', i: 10, kind: 'win' }, { side: 'b', i: 6, kind: 'win' }, { side: 'b', i: 4, kind: 'win' }] };
  const lng = R(0, 'lounge', 0, 0, sx, N, { floor: 'floor' }), t1 = R(1, 'treatment', sx + 1, 0, E, 4, { floor: 'floor' }), t2 = R(2, 'treatment', sx + 1, 5, E, N, { floor: 'floor' });
  const B = props([lng, t1, t2]), Q = B.P;
  Q('lounger', 0, 2, 1, 2, 1); Q('lounger', 0, 5, 1, 2, 1); Q('table', 2, 4, 1, 1, 0, { plain: 1 }); Q('settle', 2, N, 3, 1, 0); Q('shelf', 6, N, 1, 1, 0); Q('candlestand', 5, 1, 1, 1, 0); Q('lounger', 6, 6, 1, 2, 3);
  for (const y0 of [0, 5]) { Q('massagebed', 10, y0 + 1, 1, 3, 0); Q('stool', E, y0 + 2, 1, 1, 3); Q('shelf', E, y0 + (y0 ? 4 : 3), 1, 1, 3); Q('washstand', sx + 1, y0 + (y0 ? 4 : 3), 1, 1, 1); }
  const f1 = { f: 1, rooms: [lng, t1, t2], doors: [door(`v,${sx + 1},1`, 0, 1), door(`v,${sx + 1},7`, 0, 2)], props: B.list, stair: stair(1), windows: [{ side: 'f', i: 2, kind: 'win' }, { side: 'f', i: 10, kind: 'win' }, { side: 'l', i: 4, kind: 'win' }, { side: 'r', i: 7, kind: 'win' }] };
  const names = { reception: 'Reception', changing: 'Changing room', poolhall: 'Pool', sauna: 'Sauna', plant: 'Plant room', lounge: 'Relaxation lounge', treatment: 'Treatment room' };
  return plan({ kind: 'spa', tier: 'works', Wi, Di, floors: [f0, f1], names, site: { w: 4, d: 3, storeys: 2, front: 'street', doors: [{ side: 'f', at: 2 }], needs: [], open: [], rank: '2+' }, doorX: 6, posts: false, core: { kind: 'flight', cells: [[sx, 1], [sx, 2], [sx, 3]] } });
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
    // a flat (QC r4: the bathroom and the small bedroom opened only off the main bedroom; no cooker; no chairs at the table):
    // its own hall down the side next to the stair hall, the living room and kitchen in front, the bedroom, the bathroom and
    // the small bedroom behind, each off the flat's hall
    const flat = (fx0, fx1, s) => { const w = fx1 - fx0 + 1, hx = s > 0 ? fx1 + 1 : fx0, o = (dx) => (s > 0 ? fx0 + dx : fx1 - dx), ix = o(w - 1);
      const Pf = (t, dx, y, ww, h, rot, more) => P(t, s > 0 ? fx0 + dx : fx1 - dx - (ww - 1), y, ww, h, rot === 1 ? (s > 0 ? 1 : 3) : rot === 3 ? (s > 0 ? 3 : 1) : rot, more);
      const ox0 = s > 0 ? fx0 : fx0 + 1, ox1 = s > 0 ? fx1 - 1 : fx1;
      const liv = R(id++, 'living', fx0, 0, fx1, ly, { floor: 'floor' }), fh = R(id++, 'flathall', ix, ly + 1, ix, N, { floor: 'floor' });
      const bed = R(id++, 'bedroom', ox0, ly + 1, ox1, ly + 3, { floor: 'floor' }), bath = R(id++, 'bathroom', ox0, ly + 4, ox1, ly + 5, { floor: 'worn' }), b2 = R(id++, 'bedroom', ox0, ly + 6, ox1, N, { floor: 'floor' });
      rooms.push(liv, fh, bed, bath, b2); const iv = s > 0 ? ix : ix + 1;
      doors.push(door(`v,${hx},${ly + 2}`, 0, fh.id), door(`h,${ix},${ly + 1}`, fh.id, liv.id), door(`v,${iv},${ly + 2}`, fh.id, bed.id), door(`v,${iv},${ly + 4}`, fh.id, bath.id), door(`v,${iv},${ly + 7}`, fh.id, b2.id));
      Pf('sideboard', 0, 1, 1, 2, 1); Pf('settle', 3, 1, 1, 2, 3); Pf('table', 1, 4, 2, 1, 0, { plain: 1 }); for (const dx of [1, 2]) { Pf('chair', dx, 3, 1, 1, 2); Pf('chair', dx, 5, 1, 1, 0); }
      Pf('worktop', 0, ly, 3, 1, 0); Pf('stove', 3, ly, 1, 1, 0); Pf('cupboard', 4, ly, 1, 1, 0); Pf('candlestand', 0, 0, 1, 1, 1); Pf('rack', w - 1, N, 1, 1, 0);
      Pf('bed', 0, ly + 1, 2, 2, 1); Pf('wardrobe', w - 2, ly + 1, 1, 1, 3); Pf('chest', 0, ly + 3, 1, 1, 1);
      Pf('bathtub', 0, ly + 5, 2, 1, 0); Pf('closestool', 2, ly + 5, 1, 1, 0); Pf('washstand', 0, ly + 4, 1, 1, 1);
      Pf('bed', 0, N, 2, 1, 0); Pf('desk', 2, ly + 6, 1, 1, 0); Pf('chair', 2, ly + 7, 1, 1, 2); };
    if (f) flat(0, h0 - 1, 1);
    else { const bk = R(id++, 'bikestore', 0, 0, h0 - 1, ly, { floor: 'worn' }), bn = R(id++, 'binstore', 0, ly + 1, h0 - 1, N, { floor: 'worn' }); rooms.push(bk, bn); doors.push(door(`v,${h0},3`, 0, bk.id), door(`v,${h0},${ly + 3}`, 0, bn.id));
      for (let y = 1; y <= ly - 1; y += 2) P('bikerack', 0, y, 2, 1, 1); for (let y = ly + 2; y <= N; y += 2) P('bin', 0, y, 1, 1, 1); P('shelf', h1, 1, 1, 1, 3); P('candlestand', h0, 1, 1, 1, 1); }
    P('lift', h1, N, 1, 1, 0);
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
  P('worktop', 0, N, 2, 1, 0); P('cupboard', 2, N, 1, 1, 0); P('board', 3, N, 1, 1, 0); P('stove', 4, N, 1, 1, 0);
  for (let k = 0; k < n; k++) { const x0 = 5 + k * cw;
    P('settle', x0, 1, 1, 2, 1); P('bed', x0 + 3, 2, 2, 1, 3); P('chest', x0 + 4, 1, 1, 1, 3); P('sideboard', x0 + 2, 3, 1, 1, 0);
    P('worktop', x0, g0 - 1, 2, 1, 0); P('cupboard', x0, 4, 1, 1, 1); P('stove', x0, 5, 1, 1, 1); P('shower', x0 + 4, 4, 1, 1, 3); P('closestool', x0 + 4, g0 - 1, 1, 1, 3); P('washstand', x0 + 3, g0 - 1, 1, 1, 0); }
  for (const x of [8, 18]) P('settle', x, N, 2, 1, 0); P('candlestand', 13, N, 1, 1, 0);
  const win = [{ side: 'f', i: 0, kind: 'win' }, { side: 'l', i: 4, kind: 'win' }]; for (let k = 0; k < n; k++) win.push({ side: 'f', i: 5 + k * cw + 4, kind: 'win' }); for (let x = 7; x <= E; x += 6) win.push({ side: 'b', i: x, kind: 'win' });
  const f0 = { f: 0, rooms, doors, props: A.list, stair: noStair(), windows: win };
  return plan({ kind: 'sheltered', tier: 'civic', Wi, Di, floors: [f0], names: { commonroom: 'Common room', corridor: 'Corridor', bedsit: 'Bed-sitting room', kitchenette: 'Kitchenette', showerroom: 'Shower room' }, doorX: 2,
    site: { w: 8, d: 3, storeys: 1, front: 'street', doors: [{ side: 'f', at: 0, what: 'one door per flat' }], needs: [], open: [], rank: '1+' } });
}

// ---- a megachurch (cyber; on the parish lot, inside the churchyard like the modern church; QC layouts r3: the modern
// parish church with screens). The foyer across the front with the café, the info desk and the bookshop; the auditorium
// with the stage across the back (screens either side, lights, the lectern), rows of seats either side of the aisle, the
// sound desk at the back; the side wing with the children's room, the toilets and the green room behind the stage.
export function planMegachurch(opt = {}) {
  const ref = planParish({ ...opt, aisles: true }), Wi = ref.Wi, Di = ref.Di, bx0 = 2, bx1 = Wi - 3, by1 = Di - 3, ax1 = bx1 - 7, c = Math.floor((bx0 + ax1) / 2), wx = ax1 + 1;
  const foy = R(0, 'foyer', bx0, 0, bx1, 4, { floor: 'hall' }), aud = R(1, 'auditorium', bx0, 5, ax1, by1, { floor: 'floor' });
  const kids = R(2, 'kidsroom', wx, 5, bx1, 10, { floor: 'floor' }), wc = R(3, 'toilets', wx, 11, bx1, 13, { floor: 'worn' }), grn = R(4, 'greenroom', wx, 14, bx1, by1, { floor: 'floor' });
  const rooms = [foy, aud, kids, wc, grn];
  const d = [door(`h,${c},0`, -1, 0, { street: 1 }), door(`h,${c + 1},0`, -1, 0, { street: 1 }), door(`h,${c},5`, 0, 1), door(`h,${c + 1},5`, 0, 1), door(`h,${wx + 2},5`, 0, 2), door(`v,${wx},12`, 1, 3), door(`v,${wx},${by1 - 1}`, 1, 4)];
  const A = props(rooms), P = A.P;
  // the foyer: the café counter and its tables, the info desk, the bookshop shelves, a sofa
  P('counter', bx0, 2, 1, 3, 1); P('table', bx0 + 3, 2, 1, 1, 0, { plain: 1 }); P('chair', bx0 + 2, 2, 1, 1, 1); P('chair', bx0 + 4, 2, 1, 1, 3); P('settle', c - 3, 1, 2, 1, 0);
  P('counter', c + 3, 2, 2, 1, 0); P('chair', c + 3, 3, 1, 1, 0); for (let y = 1; y <= 3; y++) P('shelf', bx1, y, 1, 1, 3); P('table', bx1 - 2, 2, 1, 1, 0, { books: 1 });   // the bookshop: shelves and a table of books P('candlestand', bx1, 0, 1, 1, 3);
  // the stage and its screens, lights and lectern; the seats; the sound desk at the back
  P('footpace', c - 5, by1 - 3, 11, 4, 0, { walk: 1 }); P('lectern', c, by1 - 2, 1, 1, 0); P('board', bx0, by1, 3, 1, 0); P('board', ax1 - 2, by1, 3, 1, 0);
  for (const x of [c - 5, c + 5]) P('candlestand', x, by1 - 3, 1, 1, 0); P('rack', c - 4, by1, 1, 1, 0); P('rack', c + 4, by1, 1, 1, 0); P('board', c - 1, by1, 3, 1, 0);   // the big screen over the stage
  for (let y = 7; y <= by1 - 5; y += 4) { P('candlestand', bx0, y, 1, 1, 1); P('candlestand', ax1, y, 1, 1, 3); }   // wall lights down both side aisles (QC r5: too dark to read)
  for (let y = 9; y <= by1 - 6; y += 2) { for (let x = bx0 + 1; x + 2 <= c - 1; x += 3) P('pew', x, y, 3, 1, 2); for (let x = c + 2; x + 2 <= ax1 - 1; x += 3) P('pew', x, y, 3, 1, 2); }
  P('desk', c, 7, 2, 1, 2); P('chair', c, 6, 1, 1, 2);
  // the children's room, the toilets, the green room
  P('table', wx + 2, 7, 2, 1, 0, { plain: 1 }); for (const x of [wx + 2, wx + 3]) { P('chair', x, 6, 1, 1, 2); P('chair', x, 8, 1, 1, 0); } P('shelf', bx1, 6, 1, 1, 3); P('shelf', bx1, 8, 1, 1, 3); P('board', wx + 4, 10, 2, 1, 0); P('chest', wx, 10, 1, 1, 1); P('basket', wx + 1, 10, 1, 1, 0); P('cradle', bx1, 10, 1, 1, 3); P('basket', bx1, 5, 1, 1, 3);   // toy box, toys, a cot for the babies (QC r5)
  for (let x = wx + 2; x <= bx1 - 1; x++) P('wcstall', x, 11, 1, 2, 2); P('washstand', bx1, 13, 1, 1, 3); P('washstand', wx + 1, 11, 1, 1, 0);
  P('settle', bx1, 15, 1, 2, 3); P('table', wx + 2, 16, 2, 1, 0, { plain: 1 }); P('chair', wx + 2, 17, 1, 1, 0); P('wardrobe', bx1, 19, 1, 1, 3); P('washstand', bx1, by1, 1, 1, 3); P('rack', wx, 15, 1, 1, 1);   // mirror and basin, the clothes rail (QC r5) P('worktop', wx + 1, by1, 3, 1, 0); P('cupboard', wx + 4, by1, 1, 1, 0);
  const names = { foyer: 'Foyer and café', auditorium: 'Auditorium', kidsroom: "Children's room", toilets: 'Toilets', greenroom: 'Green room' };
  return plan({ kind: 'churchm', tier: 'church', Wi, Di, floors: [{ f: 0, rooms, doors: d, props: A.list, stair: noStair(), windows: [...[bx0 + 2, c - 4, c + 5, bx1 - 2].map((i) => ({ side: 'f', i, kind: 'win' }))] }],
    names, site: ref.site, doorX: c, posts: false, core: null });
}

// ---- a station chapel (space; on the parish lot; QC layouts r3: a parish church re-dressed). A small foyer, the quiet room:
// benches in a ring round a planted bed under the big window onto the stars, the memorial wall; a garden atrium, the
// counselling room and the toilets beside it.
export function planChapelSpace(opt = {}) {
  const ref = planParish({ ...opt, aisles: true }), Wi = ref.Wi, Di = ref.Di, bx0 = 2, bx1 = Wi - 3, by1 = Di - 3, W = bx1 - bx0 + 1, cx1 = bx0 + Math.floor(W * .55), cc = Math.floor((bx0 + cx1) / 2), c = Math.floor((bx0 + bx1) / 2), gx = cx1 + 1;
  const foy = R(0, 'foyer', bx0, 0, bx1, 3, { floor: 'hall' }), ch = R(1, 'quietroom', bx0, 4, cx1, by1, { floor: 'floor' }), gar = R(2, 'atrium', gx, 4, bx1, 12, { floor: 'worn' });
  const cou = R(3, 'counselling', gx, 13, bx1, 17, { floor: 'floor' }), wc = R(4, 'toilets', gx, 18, bx1, by1, { floor: 'worn' }), rooms = [foy, ch, gar, cou, wc];
  const d = [door(`h,${c},0`, -1, 0, { street: 1 }), door(`h,${c + 1},0`, -1, 0, { street: 1 }), door(`h,${cc},4`, 0, 1), door(`h,${gx + 3},4`, 0, 2), door(`h,${gx + 3},13`, 2, 3), door(`v,${gx},${by1 - 1}`, 1, 4)];
  const A = props(rooms), P = A.P, my = Math.floor((4 + by1) / 2);
  P('settle', bx0, 1, 1, 2, 1); P('board', bx0, 3, 1, 1, 1); P('shelf', bx1, 1, 1, 1, 3); P('counter', c + 3, 1, 2, 1, 0); P('garden', bx1 - 2, 1, 1, 1, 0); P('settle', c - 4, 1, 2, 1, 0);   // the welcome desk, a plant, a sofa (QC r5: an empty strip) P('candlestand', c - 2, 0, 1, 1, 0);
  // the ring of benches round the planted bed, the memorial wall, lights, the reading stand
  P('garden', cc - 1, my - 1, 2, 2, 0); P('pew', cc - 2, my - 4, 4, 1, 2); P('pew', cc - 2, my + 3, 4, 1, 0); P('pew', cc - 4, my - 2, 1, 4, 1); P('pew', cc + 3, my - 2, 1, 4, 3);
  P('board', bx0, 7, 1, 3, 1); P('board', bx0, 12, 1, 3, 1); for (const y of [6, by1]) { P('candlestand', cx1, y, 1, 1, 3); } P('lectern', cc, by1, 1, 1, 0);
  // the atrium: planted beds and benches; counselling: two armchairs and a low table; toilets
  P('garden', gx + 1, 6, 2, 2, 0); P('garden', bx1 - 2, 6, 2, 2, 0); P('garden', gx + 1, 10, 2, 2, 0); P('settle', bx1, 9, 1, 2, 3); P('settle', gx + 5, 11, 2, 1, 0); P('pool', gx + 4, 7, 2, 2, 0); P('candlestand', gx, 5, 1, 1, 1);   // a still pond in the middle of the atrium (QC r5: no focal point)
  P('table', gx + 4, 15, 1, 1, 0, { plain: 1 }); P('settle', gx + 3, 15, 1, 1, 1); P('settle', gx + 5, 15, 1, 1, 3); P('shelf', bx1, 14, 1, 1, 3); P('candlestand', bx1, 17, 1, 1, 3);
  for (let x = gx + 3; x <= Math.min(gx + 6, bx1 - 2); x++) P('wcstall', x, 18, 1, 2, 2); P('washstand', bx1, by1, 1, 1, 3); P('washstand', bx1 - 1, by1, 1, 1, 0);
  const names = { foyer: 'Foyer', quietroom: 'Quiet room', atrium: 'Garden atrium', counselling: 'Counselling room', toilets: 'Toilets' };
  const wins = [...[bx0 + 2, bx1 - 2].map((i) => ({ side: 'f', i, kind: 'win' })), ...[cc - 3, cc - 1, cc + 1, cc + 3].map((i) => ({ e: `h,${i},${by1 + 1}`, side: 'b', i, kind: 'win' }))];
  return plan({ kind: 'churchm', tier: 'church', Wi, Di, floors: [{ f: 0, rooms, doors: d, props: A.list, stair: noStair(), windows: wins }], names, site: ref.site, doorX: c, posts: false, core: null });
}

// ---- a modern warehouse (the medieval warehouse's lot and storeys; QC survey: an undercroft of barrels behind glass doors).
// The loading bay at the street with the dock door, the goods-in office in the corner, aisles of pallet racking behind,
// a forklift; the upper floors are mezzanine stores with racking and the stair up the back wall.
export function planWarehouseModern(opt = {}) {
  const Wi = opt.W ? opt.W * 3 + 1 : 13, Di = opt.D ? opt.D * 3 + 1 : 19, E = Wi - 1, N = Di - 1, st = opt.storeys || 3, dx = Wi >> 1;
  const cells = [[E, N - 3], [E, N - 2], [E, N - 1]], stair = flight(cells, [E, N - 4], [E, N], st), floors = [];
  for (let f = 0; f < st; f++) {
    const top = f > 0 && f === st - 1, split = f === 0 || top;   // the ground floor and the top floor have an office at the front; the middle floors are open racking
    const main = R(0, f === 0 ? 'loadingbay' : 'mezzanine', 0, 0, split ? E - 4 : E, split ? 4 : N, { floor: 'worn' }), rooms = [main], doors = [];
    let off = null, racks = null;
    if (split) { off = R(1, f === 0 ? 'goodsin' : 'office', E - 3, 0, E, 4, { floor: 'floor' }); racks = R(2, 'racking', 0, 5, E, N, { floor: 'worn' }); rooms.push(off, racks);
      if (f === 0) doors.push(door(`h,${dx - 1},0`, -1, 0, { street: 1 }), door(`h,${dx},0`, -1, 0, { street: 1 }));
      doors.push(door(`v,${E - 3},2`, 0, 1), door(`h,${dx - 1},5`, 0, 2), door(`h,${dx},5`, 0, 2)); }
    const A = props(rooms), P = A.P, y0 = split ? 6 : 2;
    P('lift', 0, N, 1, 1, 1);   // the goods lift (QC r6)
    for (let x = 1; x <= E - 2; x += 3) if (!split || x < dx - 1 || x > dx) P('palletrack', x, y0, 1, N - 1 - y0, 1);   // long runs of racking, the aisle from the dock door kept clear
    if (f === 0) { P('forklift', E - 5, 1, 1, 1, 0); for (const x of [1, 2]) { P('crate', x, 1, 1, 1, 0); P('crate', x, 3, 1, 1, 0); } P('scales', E - 5, 3, 1, 1, 0); P('bin', 0, 4, 1, 1, 1);
      P('desk', E, 1, 1, 1, 3); P('chair', E - 1, 1, 1, 1, 1); P('shelf', E - 3, 0, 1, 1, 0); P('cupboard', E, 4, 1, 1, 3); P('board', E - 2, 4, 2, 1, 0); }
    else if (top) { P('crate', 0, 0, 1, 1, 1); P('crate', 1, 0, 1, 1, 0); P('desk', E, 1, 1, 1, 3); P('chair', E - 1, 1, 1, 1, 1); P('desk', E, 3, 1, 1, 3); P('chair', E - 1, 3, 1, 1, 1); P('shelf', E - 3, 0, 1, 1, 0); P('cupboard', E - 3, 4, 1, 1, 1); }
    else { P('crate', 0, 0, 1, 1, 1); P('crate', 1, 0, 1, 1, 0); P('bin', E, 0, 1, 1, 3); }
    floors.push({ f, rooms, doors, props: A.list, stair: stair(f), windows: f === 0 ? [{ side: 'f', i: E - 2, kind: 'win' }] : [{ side: 'f', i: 2, kind: 'win' }, { side: 'f', i: E - 2, kind: 'win' }] });
  }
  const names = { loadingbay: 'Loading bay', goodsin: 'Goods-in office', office: 'Office', racking: 'Racking', mezzanine: 'Mezzanine store' };
  return plan({ kind: 'warehousem', tier: 'civic', Wi, Di, floors, names, site: { w: Math.round(Wi / 3), d: Math.round(Di / 3), storeys: st, front: 'yard', doors: [{ side: 'f', at: Math.round(dx / 3) }], needs: [], open: [], rank: 'port and staple towns' },
    doorX: dx - 1, posts: false, core: { kind: 'flight', cells } });
}

// ---- a butcher's (19 x 7, the shambles' lot; QC: the modern shambles was the medieval open shed re-dressed). The shop along the
// street with its chilled display cases and the till, the staff walk behind them; behind, the cutting room (the block, the bench,
// the sink, a rail of cuts) and the walk-in cold room; the office and the staff toilet at the end of the shop. Cyber and space
// sell vat meat from the same cases.
export function planButcher(opt = {}) {
  const Wi = 19, Di = 7, E = Wi - 1, N = Di - 1;
  const shop = R(0, 'butchershop', 0, 0, 12, 3, { floor: 'tiles' }), off = R(1, 'office', 13, 0, 16, 3, { floor: 'floor' }), wc = R(2, 'staffwc', 17, 0, E, 3, { floor: 'tiles' });
  const prep = R(3, 'cutting', 0, 4, 12, N, { floor: 'tiles' }), cold = R(4, 'coldroom', 13, 4, E, N, { floor: 'tiles' });
  const rooms = [shop, off, wc, prep, cold];
  const doors = [door('h,5,0', -1, 0, { street: 1 }), door('h,6,0', -1, 0, { street: 1 }), door('h,10,4', 0, 3), door('v,13,3', 0, 1), door('v,17,3', 1, 2), door('v,13,5', 3, 4)];
  const A = props(rooms), P = A.P;
  // the shop: two display cases and the till across it, the staff walk behind; a shelf of sauces and a fridge of drinks for the customers
  P('meatcase', 1, 2, 4, 1, 2); P('meatcase', 5, 2, 4, 1, 2); P('counter', 10, 2, 2, 1, 2); P('scales', 9, 2, 1, 1, 2); P('shelf', 0, 0, 1, 1, 1); P('cupboard', 12, 0, 1, 1, 3); P('bin', 0, 3, 1, 1, 1);
  // the cutting room: the block, the bench along the back wall, the sink, a rail of cuts; the cold room hung with sides
  P('choppingblock', 5, 5, 2, 1, 0); P('worktop', 1, N, 3, 1, 0); P('washstand', 0, 4, 1, 1, 1); P('meatrail', 8, N, 3, 1, 0); P('bin', 12, N, 1, 1, 3); P('scales', 4, N, 1, 1, 0);
  P('meatrail', 14, N, 4, 1, 0); P('meatrail', 14, 4, 3, 1, 2); P('crate', E, 4, 1, 1, 3);
  // the office (the desk, the lockers) and the staff toilet
  P('desk', 16, 1, 1, 1, 3); P('chair', 15, 1, 1, 1, 1); P('wardrobe', 13, 0, 1, 1, 2); P('board', 14, 0, 1, 1, 2); P('closestool', E, 0, 1, 1, 2); P('washstand', 17, 0, 1, 1, 2);
  const f0 = { f: 0, rooms, doors, props: A.list, stair: noStair(), windows: [{ side: 'f', i: 2, kind: 'win' }, { side: 'f', i: 9, kind: 'win' }, { side: 'f', i: 15, kind: 'win' }, { side: 'b', i: 3, kind: 'win' }] };
  const names = { butchershop: "Butcher's shop", office: 'Office', staffwc: 'Staff toilet', cutting: 'Cutting room', coldroom: 'Cold room' };
  return plan({ kind: 'butcherm', tier: 'works', Wi, Di, floors: [f0], names, site: { w: 6, d: 2, storeys: 1, front: 'street', doors: [{ side: 'f', at: 2 }], needs: [], open: [], rank: '1+' }, doorX: 5, posts: false, core: null });
}

// ---- a leather works (13 x 13, the tannery's lot; QC: the modern tannery was the medieval tan yard re-dressed). Ground floor: the
// wet end along the lane (the tanning drums, the lime and tan tanks, the fleshing tables, hides on a horse), the chemical store, the
// washroom and lockers, the dispatch bay with the stair; upstairs the drying room (hides on rails, the dryer), the finishing room
// (the dye vats and the benches) and the office.
export function planLeatherWorks(opt = {}) {
  const Wi = 13, Di = 13, E = Wi - 1, N = Di - 1, cells = [[E, 8], [E, 9], [E, 10]], stair = flight(cells, [E, 7], [E, 11], 2);
  const wet = R(0, 'wetend', 0, 0, E, 6, { floor: 'worn' }), chem = R(1, 'chemstore', 0, 7, 4, N, { floor: 'worn' }), wc = R(2, 'staffwc', 5, 7, 7, N, { floor: 'tiles' }), dis = R(3, 'dispatch', 8, 7, E, N, { floor: 'worn' });
  const r0 = [wet, chem, wc, dis], d0 = [door('h,6,0', -1, 0, { street: 1 }), door('h,7,0', -1, 0, { street: 1 }), door('h,2,7', 0, 1), door('h,6,7', 0, 2), door('h,10,7', 0, 3)];
  const A = props(r0), P = A.P;
  P('barkmill', 1, 1, 2, 2, 0); P('barkmill', 4, 1, 2, 2, 0); P('pit', 8, 1, 2, 2, 0, { liquor: 'lime' }); P('pit', 8, 4, 2, 2, 0, { liquor: 'tan' }); P('hides', E, 1, 1, 2, 3, { flat: 1 });
  P('fleshbeam', 1, 5, 2, 1, 0); P('fleshbeam', 4, 5, 2, 1, 0); P('bin', 0, 0, 1, 1, 1); P('bucket', 8, 0, 1, 1, 0);
  P('barkheap', 0, 9, 3, 4, 0); P('bin', 4, 8, 1, 1, 3); P('crate', 4, N, 1, 1, 0);
  P('wcstall', 5, 11, 1, 2, 0); P('wcstall', 6, 11, 1, 2, 0); P('washstand', 7, 9, 1, 1, 3); P('wardrobe', 5, 8, 1, 1, 1);
  P('crate', 8, N, 1, 1, 0); P('crate', 9, N, 1, 1, 0); P('hides', 8, 9, 1, 2, 1, { flat: 1 }); P('scales', 10, N, 1, 1, 0); P('trolley', 9, 8, 1, 1, 0);
  const f0 = { f: 0, rooms: r0, doors: d0, props: A.list, stair: stair(0), windows: [{ side: 'f', i: 2, kind: 'win' }, { side: 'f', i: 10, kind: 'win' }, { side: 'l', i: 3, kind: 'win' }, { side: 'r', i: 4, kind: 'win' }] };
  const dry = R(0, 'dryroom', 0, 0, E, 6, { floor: 'worn' }), fin = R(1, 'finishing', 0, 7, 7, N, { floor: 'floor' }), off = R(2, 'office', 8, 7, E, N, { floor: 'floor' });
  const r1 = [dry, fin, off], d1 = [door('h,10,7', 0, 2), door('v,8,10', 1, 2), door('h,3,7', 0, 1)];
  const B = props(r1), Q = B.P;
  for (const x of [0, 4, 8]) { Q('hides', x, 1, 3, 1, 2); Q('hides', x, 4, 3, 1, 2); } Q('kiln', 11, 4, 2, 2, 3);
  Q('worktop', 0, N, 3, 1, 0); Q('worktop', 4, N, 3, 1, 0); Q('dyevat', 5, 8, 2, 2, 0); Q('shelf', 0, 8, 1, 1, 1); Q('bin', 0, 10, 1, 1, 1);
  Q('desk', 8, N, 2, 1, 0); Q('chair', 8, N - 1, 1, 1, 2); Q('shelf', 8, 7, 1, 1, 2); Q('cupboard', 11, 7, 1, 1, 2);
  const f1 = { f: 1, rooms: r1, doors: d1, props: B.list, stair: stair(1), windows: [{ side: 'f', i: 2, kind: 'win' }, { side: 'f', i: 6, kind: 'win' }, { side: 'f', i: 10, kind: 'win' }, { side: 'b', i: 10, kind: 'win' }] };
  const names = { wetend: 'Wet end', chemstore: 'Chemical store', staffwc: 'Washroom and lockers', dispatch: 'Dispatch', dryroom: 'Drying room', finishing: 'Finishing room', office: 'Office' };
  return plan({ kind: 'tannerym', tier: 'works', Wi, Di, floors: [f0, f1], names, site: { w: 4, d: 4, storeys: 2, front: 'lane', doors: [{ side: 'f', at: 2 }], needs: [], open: [], rank: '1+' }, doorX: 6, posts: false, core: { kind: 'flight', cells } });
}
