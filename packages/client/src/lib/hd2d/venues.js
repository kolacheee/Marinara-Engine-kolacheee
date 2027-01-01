// @ts-nocheck
// The venues a town's story names that no other plan covers: a playhouse or cinema, a night club, a library, a café or
// teahouse, a garage, a factory, offices, a railway or maglev station, a barber's, a hall of arms, a mage's tower, a
// laboratory, a glasshouse, a shop floor, a gaming hall. venueOf() reads the building's words; VENUES draws its plan,
// the same shape as every other planner's (bkit.js). Its furniture is in venue-props.js.
import { plan, props, R, door, spiral, noStair, reach, rngOf } from './bkit.js';
import { vary } from './vary.js';

const MODERN = new Set(['modern', 'cyber', 'space', 'scrap']);
const old = (k) => !MODERN.has(k), powered = (k) => k === 'modern' || k === 'cyber' || k === 'space';
const streets = (...xs) => xs.map((x) => door(`h,${x},0`, -1, 0, { street: 1 }));
const front = (...is) => is.map((i) => ({ side: 'f', i, kind: 'win' })), back = (...is) => is.map((i) => ({ side: 'b', i, kind: 'win' })), left = (...is) => is.map((i) => ({ side: 'l', i, kind: 'win' })), right = (...is) => is.map((i) => ({ side: 'r', i, kind: 'win' }));
/** One storey: rooms [name, x0, y0, x1, y1, floor], inner doors 'h,x,y' / 'v,x,y', then fill(P) puts the furniture. */
// a seeded stream for a venue: neighbouring seeds' first draws are alike, so a few are thrown away first
const vr = (seed, salt) => { const r = rngOf(((seed || 1) * 7919 + salt * 104729) >>> 0); r(); r(); r(); return r; };
function one(kind, Wi, Di, rs, inner, st, windows, names, fill, extra = {}) {
  const rooms = rs.map(([t, x0, y0, x1, y1, floor], i) => R(i, t, x0, y0, x1, y1, floor ? { floor } : {})), at = (x, y) => rooms.find((q) => x >= q.x0 && x <= q.x1 && y >= q.y0 && y <= q.y1)?.id ?? -1;
  const doors = [...streets(...st), ...inner.map((e) => { const [k, x, y] = e.split(','); return door(e, k === 'h' ? at(+x, +y - 1) : at(+x - 1, +y), at(+x, +y)); })], A = props(rooms); fill(A.P);
  const pl = plan({ kind, tier: extra.tier || 'civic', Wi, Di, floors: [{ f: 0, rooms, doors, props: A.list, stair: noStair(), windows }], names, site: null, doorX: st[0], posts: extra.posts ?? false, core: null }); pl.venue = kind; pl.roomNames = names; return pl;
}
const wc = (P, x0, y0, x1, y1) => { P('closestool', x0, y1, 1, 1, 0); if (x1 - x0 > 1) P('closestool', x0 + 2, y1, 1, 1, 0); P('washstand', x1, y0, 1, 1, 3); };
const seat = (P, x, y, o = {}) => { P('cafetable', x, y, 1, 1, 0); P('chair', x - 1, y, 1, 1, 1); if (o.two !== false) P('chair', x + 1, y, 1, 1, 3); };
const card = (P, x, y) => { P('cardtable', x, y, 1, 1, 0); P('chair', x - 1, y, 1, 1, 1); P('chair', x + 1, y, 1, 1, 3); P('chair', x, y + 1, 1, 1, 0); };

function cinema(o) { const k = o.kit, live = o.live || old(k) || k === 'scrap';
  return one('cinema', 17, 14, [['lobby', 0, 0, 12, 3, 'tiles'], ['wc', 13, 0, 16, 3, 'tiles'], ['auditorium', 0, 4, 13, 13, 'floor'], ['wings', 14, 4, 16, 13, 'boards']], ['h,6,4', 'h,7,4', 'v,13,1', 'v,14,9'], [6, 7], front(2, 10, 14),
    { lobby: 'Foyer', wc: 'Washroom', auditorium: live ? 'Auditorium' : 'Screening hall', wings: live ? 'Dressing room' : 'Staff room' }, (P) => {
      P('till', 1, 3, 2, 1, 0); P('coffeebar', 9, 3, 3, 1, 0); P('ropeline', 3, 1, 2, 1, 1); P('planter', 0, 0, 1, 1, 0); P('planter', 12, 0, 1, 1, 0); P('settle', 9, 0, 2, 1, 2); wc(P, 13, 0, 16, 3);
      for (const y of [5, 7, 9]) { P('seatrow', 2, y, 4, 1, 2); P('seatrow', 8, y, 4, 1, 2); }
      if (live) P('stage', 3, 11, 8, 2, 0); else { P('speaker', 1, 13, 1, 1, 0); P('speaker', 12, 13, 1, 1, 0); P('projector', 13, 4, 1, 1, 2); } P('screenwall', 3, 13, 8, 1, 0);
      P('mirrorstation', 14, 13, 2, 1, 0); P('clothesrail', 14, 4, 2, 1, 2); P('wardrobe', 16, 10, 1, 1, 3); P('crate', 16, 6, 1, 1, 3); P('chair', 14, 12, 1, 1, 2); P('stool', 16, 13, 1, 1, 0); }); }
function club(o) { const k = o.kit, jazz = o.jazz || !powered(k);
  return one('club', 17, 13, [['floor', 0, 0, 12, 9, jazz ? 'floor' : 'boards'], ['cloaks', 13, 0, 16, 3, 'floor'], ['wc', 13, 4, 16, 8, 'tiles'], ['office', 0, 10, 5, 12, 'floor'], ['cellarage', 6, 10, 11, 12, 'boards'], ['backroom', 12, 10, 16, 12, 'floor']], ['v,13,2', 'v,13,6', 'h,3,10', 'h,10,10', 'v,12,11'], [6, 7], front(2, 10),
    { floor: jazz ? 'Club room' : 'Dance floor', cloaks: 'Cloakroom', wc: 'Washroom', office: "Owner's office", cellarage: 'Drink store', backroom: 'Card room' }, (P) => {
      P('barback', 0, 4, 1, 4, 1); P('bartop', 2, 4, 1, 4, 1); for (const y of [4, 6]) P('stool', 3, y, 1, 1, 3); P('stool', 3, 7, 1, 1, 3);
      if (jazz) { P('band', 5, 9, 2, 1, 0); P('piano', 7, 9, 2, 1, 0); P('dancefloor', 5, 5, 4, 3, 0, { walk: 1 }); seat(P, 1, 1, { two: false }); seat(P, 4, 2); seat(P, 9, 1); }
      else { const r = vr(o.seed, 2311), dx = 4 + Math.floor(r() * 3), dh = r() < .5 ? 5 : 4;   // the floor, the booth and the seating move by seed (QC panels 2026-12-30: one club at every seed)
        P('dancefloor', dx, 8 - dh, 4, dh, 0, { walk: 1 }); P('djbooth', dx + 1, 9, 2, 1, 0); P('speaker', dx - 1, 9, 1, 1, 0); P('speaker', dx + 4, 9, 1, 1, 0);
        if (r() < .5) { P('cafetable', 1, 1, 1, 1, 0); P('cafetable', 3, 1, 1, 1, 0); } else seat(P, 1, 1, { two: false }); if (r() < .4) P('cafetable', dx + 1, 1, 1, 1, 0); }
      for (const y of (jazz || vr(o.seed, 2312)() < .5 ? [0, 3, 7] : [0, 4])) P('booth', 11, y, 2, 2, 0); P('clothesrail', 14, 3, 2, 1, 0); P('till', 15, 1, 2, 1, 0); wc(P, 13, 4, 16, 8);
      P('desk', 1, 12, 1, 1, 0); P('chair', 1, 11, 1, 1, 2); P('chest', 5, 12, 1, 1, 3); P('cupboard', 3, 12, 1, 1, 0); P('settle', 0, 10, 2, 1, 2); for (const [x, y] of [[6, 12], [7, 12], [8, 12]]) P('barrel', x, y, 1, 1, 0); P('crate', 10, 12, 1, 1, 0); P('crate', 11, 12, 1, 1, 0); card(P, 14, 11); }); }
function library(o) { const k = o.kit, r = old(k) || k === 'scrap';
  return one('library', 17, 14, [['reading', 0, 0, 11, 5, 'floor'], ['stacks', 0, 6, 16, 13, 'floor'], ['study', 12, 0, 16, 5, 'floor']], ['h,5,6', 'h,6,6', 'v,12,3'], [5, 6], [...front(2, 9, 14), ...left(3, 9), ...back(4, 12)],
    { reading: 'Reading room', stacks: 'Stacks', study: r ? 'Scriptorium' : 'Archive' }, (P) => {
      P('readingdesk', 1, 3, 3, 1, 0); P('chair', 1, 4, 1, 1, 0); P('chair', 3, 4, 1, 1, 0); P('chair', 2, 2, 1, 1, 2); P('readingdesk', 8, 3, 3, 1, 0); P('chair', 8, 4, 1, 1, 0); P('chair', 10, 4, 1, 1, 0); P('chair', 9, 2, 1, 1, 2); P('till', 8, 0, 2, 1, 2); P('planter', 0, 0, 1, 1, 0); P('bookstack', 0, 5, 3, 1, 0); P('bookstack', 8, 5, 3, 1, 0);
      // the seed: book presses in rows, or (an old library) the books chained to lecterns with stools; an armillary only after the old days
      const rr = vr(o.seed, 131), lect = r && rr() < .5;
      for (const y of [8, 10]) for (const x of [1, 5, 9]) { if (lect) { P('readingdesk', x, y, 3, 1, 0); if (rr() < .7) P('stool', x + 1, y + 1, 1, 1, 2); } else if (rr() < .85) P('bookstack', x, y, 3, 1, 0); }
      for (const x of [0, 3, 6, 9]) P('bookstack', x, 13, 3, 1, 0); if (r) { P('chest', 14, 9, 1, 1, 0); P(rr() < .5 ? 'candlestand' : 'coffer', 15, 10, 1, 1, 0); } else P('orrery', 14, 9, 2, 2, 0); P('readingdesk', 13, 13, 3, 1, 0); P('chair', 14, 12, 1, 1, 2); P('settle', 14, 6, 2, 1, 2);
      P('desk', 13, 5, 1, 1, 0); P('chair', 13, 4, 1, 1, 2); P('desk', 15, 5, 1, 1, 0); P('chair', 15, 4, 1, 1, 2); P('bookstack', 16, 1, 1, 3, 3); P('chest', 13, 0, 1, 1, 2); }); }
function cafe(o) { const k = o.kit, tea = k === 'eastern', bar = o.bar;
  return one('cafe', 14, 11, [['room', 0, 0, 13, 6, 'floor'], ['kitchen', 0, 7, 8, 10, 'tiles'], ['wc', 9, 7, 13, 10, 'tiles']], ['h,6,7', 'h,10,7'], [6, 7], [...front(1, 3, 10, 12), ...left(3), ...right(3), ...back(3)],
    { room: o.room || (tea ? 'Tea room' : 'Café'), kitchen: 'Kitchen', wc: 'Washroom' }, (P) => {
      // the teahouse: square tables with stools all through the room, the tea counter with its kettles on a stove, tea jars on the
      // shelves, and (by seed) a storyteller's platform; no bar with bottles, no low tables and cushions (QC eastern panel 2026-12-30)
      if (tea) { const r = vr(o.seed, 4423), left = r() < .5, story = r() < .7, cx0 = left ? 0 : 9;
        P('counter', cx0 + 1, 5, 3, 1, 0); P('stove', cx0 + 1, 6, 2, 1, 0); P('shelf', cx0 + 3, 6, 1, 1, 0); P('shelf', cx0 + 4, 6, 1, 1, 0); P('barrel', cx0, 6, 1, 1, 1);
        const tx = left ? [6, 9, 12] : [1, 4, 7], ty = story ? [1, 4] : [1, 3, 5]; if (story) { const sx = left ? 11 : 1; P('dais', sx, 5, 2, 2, 0, { walk: 1 }); P('table', sx, 6, 1, 1, 0); P('chair', sx + 1, 6, 1, 1, 0); }
        // each table is a set: one to four stools, on the sides that are free (the renderer tucks them in and turns them to the table)
        const used = new Set(), cells = []; for (const x of tx) for (const y of ty) { if (x + 1 > 13 || (story && y >= 4 && (left ? x >= 11 : x <= 2))) continue; if (r() < .15) continue; cells.push([x, y]); used.add(x + ',' + y); }
        for (let i = cx0; i <= cx0 + 4; i++) for (const j of [5, 6]) used.add(i + ',' + j);
        for (const [x, y] of cells) { P('table', x, y, 1, 1, 0); const sides = [[-1, 0], [1, 0], [0, 1], [0, -1]].sort(() => r() - .5), n = 1 + Math.floor(r() * 4); let k = 0;
          for (const [dx, dy] of sides) { if (k >= n) break; const sx = x + dx, sy = y + dy; if (sx < 0 || sx > 13 || sy < 0 || sy > 6 || used.has(sx + ',' + sy) || (story && sy >= 5 && Math.abs(sx - (left ? 11.5 : 1.5)) < 2)) continue; used.add(sx + ',' + sy); P('stool', sx, sy, 1, 1, 0); k++; } }
        P(r() < .5 ? 'image' : 'candlestand', left ? 13 : 0, 0, 1, 1, 0); }
      else if (bar && (old(k) || k === 'scrap')) { P('stillage', 1, 6, 2, 1, 0); P('barrel', 3, 6, 1, 1, 0); P('counter', 1, 4, 4, 1, 0); for (const x of [1, 3]) P('stool', x, 3, 1, 1, 2); }   /* a taproom: casks on their stillage behind a plain counter (no bottle bar before the bottle age) */ else { P('barback', 1, 6, 3, 1, 0); P(bar ? 'bartop' : 'coffeebar', 1, 4, 4, 1, 0); for (const x of [1, 3]) P('stool', x, 3, 1, 1, 2); }
      if (tea) { /* tables set above */ }
      else { seat(P, 2, 1); P('booth', 12, 0, 2, 2, 0); P('booth', 12, 3, 2, 2, 0); seat(P, 9, 2); seat(P, 9, 5); } if (!tea) { P('planter', 0, 0, 1, 1, 0); P('planter', 13, 6, 1, 1, 0); }
      if (powered(k)) { P('stove', 1, 10, 1, 1, 0); P('worktop', 2, 10, 3, 1, 0); P('fridges', 7, 10, 2, 1, 0); } else { P('hearth', 1, 10, 2, 1, 0, { cook: 1 }); P('dresser', 4, 10, 2, 1, 0); P('barrel', 7, 10, 1, 1, 0); } P('table', 2, 8, 2, 1, 0, { plain: 1 }); P('washstand', 0, 7, 1, 1, 1); wc(P, 9, 7, 13, 10); }); }
function garage(o) { const k = o.kit, carts = old(k);
  return one('garage', 17, 11, [['bay', 0, 0, 11, 10, 'earth'], ['front', 12, 0, 16, 4, 'floor'], ['parts', 12, 5, 16, 10, 'earth']], ['v,12,2', 'v,12,8'], [4, 5], [...front(9, 14), ...back(4)],
    { bay: carts ? "Cartwright's yard" : k === 'space' ? 'Vehicle bay' : 'Workshop bays', front: 'Front office', parts: carts ? 'Timber store' : 'Parts store' }, (P) => {
      { const r = vr(o.seed, 2321), bays = [[1, 4], [5, 4], [9, 3]].map(([x, y], i) => [x, y, i === 2 ? 'carfloor' : 'carlift']); if (r() < .5) [bays[0][2], bays[2][2]] = ['carfloor', 'carlift'];   // which bays hold a lift, which stand empty or hold a car on the floor (QC panels: two lifts and three cars at every seed)
        const empty = Math.floor(r() * 3); bays.forEach(([x, y, t], i) => { if (i === empty && r() < .6) { P('crate', x, y + 1, 1, 1, 0); P('tyres', x + 1, y + 2, 1, 1, 0); } else P(t, x, y, 2, 3, 0); }); } P('toolwall', 1, 10, 3, 1, 0); P('toolwall', 5, 10, 3, 1, 0); P('tyres', 11, 10, 1, 1, 0); P('tyres', 9, 10, 1, 1, 0); P('barrel', 0, 0, 1, 1, 0); P('tyres', 0, 2, 1, 1, 0); P('crate', 7, 0, 1, 1, 0); P('tyres', 8, 0, 1, 1, 0);
      P('till', 14, 3, 2, 1, 0); P('stool', 14, 4, 1, 1, 2); P('settle', 14, 0, 2, 1, 2); P('planter', 12, 0, 1, 1, 0); for (const x of [13, 15]) P('shelf', x, 10, 1, 1, 0); P('crate', 16, 10, 1, 1, 0); P('tyres', 16, 6, 1, 1, 0); P('tyres', 15, 6, 1, 1, 0); P('barrel', 13, 5, 1, 1, 0); }); }
function factory(o) { const k = o.kit;
  return one('factory', 21, 14, [['works', 0, 0, 15, 13, 'earth'], ['lockers', 16, 0, 20, 3, 'floor'], ['office', 16, 4, 20, 7, 'floor'], ['store', 16, 8, 20, 13, 'earth']], ['v,16,1', 'v,16,6', 'v,16,10'], [6, 7], [...front(2, 11), ...back(3, 7, 11), ...left(4, 9)],
    { works: old(k) ? 'Manufactory' : k === 'space' ? 'Fabrication deck' : 'Works floor', lockers: 'Locker room', office: "Foreman's office", store: 'Loading store' }, (P) => {
      for (const y of [4, 8]) for (const x of [1, 5, 9]) P('conveyor', x, y, 4, 1, 0); for (const x of [1, 5, 9]) P('stampress', x, 10, 2, 2, 0); P('boiler', 13, 12, 2, 2, 0); P('toolwall', 1, 13, 3, 1, 0); P('workbench', 6, 13, 2, 1, 0); P('crate', 14, 4, 1, 1, 0); P('crate', 14, 5, 1, 1, 0); P('barrel', 0, 0, 1, 1, 0); P('barrel', 1, 0, 1, 1, 0); P('crate', 14, 8, 1, 1, 0);
      for (const x of [17, 18, 19]) P('wardrobe', x, 3, 1, 1, 0); P('form', 17, 1, 2, 1, 0); P('desk', 18, 7, 1, 1, 0); P('chair', 18, 6, 1, 1, 2); P('cupboard', 20, 7, 1, 1, 0); P('shelf', 20, 5, 1, 1, 3);
      if (powered(k)) P('forklift', 18, 9, 1, 2, 0); for (const [x, y] of [[20, 13], [19, 13], [17, 13], [20, 9]]) P('crate', x, y, 1, 1, 0); P('barrel', 16, 13, 1, 1, 0); }); }
function office(o) { const k = o.kit, data = o.data && powered(k);
  return one('office', 19, 13, [['reception', 0, 0, 10, 3, 'tiles'], ['desks', 0, 4, 10, 12, 'floor'], ['meeting', 11, 0, 18, 4, 'floor'], ['boss', 11, 5, 18, 8, 'floor'], ['records', 11, 9, 15, 12, 'floor'], ['wc', 16, 9, 18, 12, 'tiles']], ['h,5,4', 'v,11,2', 'v,11,6', 'v,11,10', 'v,16,10'], [5, 6], [...front(2, 8, 13, 16), ...left(6, 10), ...right(6), ...back(3, 7)],
    { reception: 'Reception', desks: data ? 'Terminals' : old(k) ? 'Counting room' : 'Open office', meeting: 'Meeting room', boss: 'Private office', records: data ? 'Server room' : 'Records', wc: 'Washroom' }, (P) => {
      P('till', 1, 2, 3, 1, 0); P('stool', 2, 3, 1, 1, 2); P('settle', 8, 0, 2, 1, 2); P('planter', 0, 0, 1, 1, 0); P('planter', 10, 0, 1, 1, 0); P('cafetable', 8, 2, 1, 1, 0);
      if (old(k)) for (const y of [7, 10]) for (const x of [1, 4, 7]) { P('desk', x, y, 1, 1, 0); P('chair', x, y - 1, 1, 1, 2); } else { const r = vr(o.seed, 2331), lay = Math.floor(r() * 3);   // cubicles, bench desks in rows, or a mix with a break corner (QC panels: one office at every seed)
        if (lay === 0) for (const y of [7, 11]) for (const x of [0, 2, 6, 8]) P('cubicle', x, y, 2, 2, 0);
        else if (lay === 1) for (const y of [6, 9]) for (const x of [1, 3, 6, 8]) { P('desk', x, y, 1, 1, 0); P('chair', x, y + 1, 1, 1, 0); }
        else { for (const x of [0, 2]) for (const y of [7, 11]) P('cubicle', x, y, 2, 2, 0); P('table', 7, 7, 2, 1, 0); for (const x of [7, 8]) { P('chair', x, 6, 1, 1, 2); P('chair', x, 8, 1, 1, 0); } P('settle', 7, 11, 2, 1, 0); P('planter', 10, 11, 1, 1, 0); } }
      P('holotable', 14, 1, 2, 2, 0); for (const y of [1, 2]) { P('chair', 13, y, 1, 1, 1); P('chair', 16, y, 1, 1, 3); } P('cupboard', 18, 4, 1, 1, 0); P(powered(k) ? 'board' : 'shelf', 14, 4, 1, 1, 0);
      P('desk', 15, 8, 1, 1, 0); P('chair', 15, 7, 1, 1, 2); P('bookstack', 17, 8, 2, 1, 0); P('settle', 12, 8, 2, 1, 0); P('planter', 18, 5, 1, 1, 0); for (const x of [12, 13, 14]) P(powered(k) ? 'serverrack' : 'shelf', x, 12, 1, 1, 0); if (data) P('serverrack', 15, 12, 1, 1, 0); wc(P, 16, 9, 18, 12); }); }
function station(o) { const k = o.kit, port = k === 'space', coach = old(k);
  return one('station', 23, 13, [['concourse', 0, 0, 17, 6, 'tiles'], ['waiting', 18, 0, 22, 6, 'floor'], ['platform', 0, 7, 22, 12, coach ? 'earth' : 'pave']], ['h,8,7', 'h,9,7', 'h,10,7', 'h,11,7', 'v,18,2'], [9, 10], [...front(3, 14, 20), ...left(3), ...right(3)],
    { concourse: coach ? 'Booking hall' : port ? 'Terminal' : 'Concourse', waiting: 'Waiting room', platform: coach ? 'Coach yard' : port ? 'Boarding dock' : 'Platform' }, (P) => {
      P('ticketgate', 8, 6, 4, 1, 0, { walk: 1 }); P('departures', 4, 6, 3, 1, 0); P('till', 0, 6, 2, 1, 0); P('till', 2, 6, 2, 1, 0); P('ropeline', 1, 3, 2, 1, 1); P('coffeebar', 13, 6, 3, 1, 0); seat(P, 14, 3); P('seatrow', 4, 1, 3, 1, 0); P('planter', 0, 0, 1, 1, 0); P('planter', 17, 0, 1, 1, 0); P('crate', 17, 6, 1, 1, 0);
      P('seatrow', 19, 6, 3, 1, 0); P('seatrow', 19, 4, 3, 1, 0); P('settle', 19, 0, 2, 1, 2); P('planter', 22, 0, 1, 1, 0);
      if (coach) { P('openwagon', 3, 9, 2, 3, 0); P('openwagon', 15, 9, 2, 3, 0); P('trough', 9, 12, 2, 1, 0); P('bale', 0, 12, 1, 1, 0); P('bale', 1, 12, 1, 1, 0); P('barrel', 20, 12, 1, 1, 0); }
      else { P('train', 1, 11, 21, 2, 0); P('platformedge', 0, 10, 23, 1, 0, { walk: 1 }); } P('form', 4, 7, 2, 1, 2); P('form', 14, 7, 2, 1, 2); P('crate', 19, 7, 1, 1, 0); P('crate', 20, 7, 1, 1, 0); }); }
function barber(o) { return one('barber', 12, 10, [['salon', 0, 0, 11, 5, 'tiles'], ['back', 0, 6, 6, 9, 'floor'], ['wc', 7, 6, 11, 9, 'tiles']], ['h,2,6', 'h,10,6'], [5, 6], [...front(1, 3, 9), ...left(2), ...right(2)],
    { salon: o.room || (old(o.kit) ? 'Barber-surgeon' : 'Salon'), back: o.baths ? 'Baths' : 'Back room', wc: 'Washroom' }, (P) => {
      for (const x of [4, 6, 8].slice(0, 1 + Math.ceil(vr(o.seed, 2351)() * 2.99))) { P('mirrorstation', x, 5, 1, 1, 0); P('barberchair', x, 4, 1, 1, 2); }   /* one to three chairs by seed */ P('washstand', 0, 5, 1, 1, 0); P('barberchair', 0, 4, 1, 1, 2); P('settle', 1, 0, 2, 1, 2); P('cafetable', 0, 1, 1, 1, 0); P('till', 9, 1, 2, 1, 0); P('planter', 11, 0, 1, 1, 0); if (o.baths) { P('bathtub', 0, 9, 2, 1, 0); P('bathtub', 3, 9, 2, 1, 0); P('washstand', 6, 9, 1, 1, 0); P('wardrobe', 6, 6, 1, 1, 3); } else { P('shelf', 0, 9, 1, 1, 0); P('cupboard', 2, 9, 1, 1, 0); P('table', 4, 8, 2, 1, 0, { plain: 1 }); P('crate', 6, 6, 1, 1, 0); } wc(P, 7, 6, 11, 9); }); }
function dojo(o) { const k = o.kit, gym = k === 'modern' || k === 'cyber' || k === 'space';
  return one('dojo', 16, 14, [['hall', 0, 0, 15, 9, 'floor'], ['changing', 0, 10, 5, 13, 'floor'], ['master', 6, 10, 10, 13, 'floor'], ['wc', 11, 10, 15, 13, 'tiles']], ['h,2,10', 'h,7,10', 'h,13,10'], [7, 8], [...front(2, 5, 10, 13), ...left(4), ...right(4)],
    { hall: o.room || (k === 'eastern' ? 'Training hall' : gym ? 'Training floor' : 'Hall of arms'), changing: 'Changing room', master: k === 'eastern' ? "Master's room" : "Trainer's room", wc: 'Wash room' }, (P) => {
      // an eastern martial hall is a Chinese one: a bare swept floor, no mats, the patron's altar on the back wall, weapon racks,
      // wooden dummies down one side (the seed picks which), water jars (QC eastern panel 2026-12-30: it read as a judo dojo)
      if (k === 'eastern') { const r = vr(o.seed, 811), dl = r() < .5, dx = dl ? 1 : 14, ax = dl ? 14 : 0;
        P('ancestral', 9, 9, 2, 1, 0); P('weaponwall', 4, 9, 2, 1, 0); P('weaponwall', 11, 9, 2, 1, 0); for (const y of [2, 4, 6, 8].slice(0, 2 + Math.floor(r() * 3))) P('dummy', dx, y, 1, 1, dl ? 1 : 3);
        for (const y of [3, 6]) P('armsrack', ax, y, 1, 1, dl ? 3 : 1); P('barrel', ax, 8, 1, 1, dl ? 3 : 1); if (r() < .6) P('chair', 9, 8, 1, 1, 2); if (r() < .5) { P('form', 3, 0, 2, 1, 2); P('form', 11, 0, 2, 1, 2); } }
      else { P('mats', 3, 2, 10, 6, 0, { walk: 1 }); P('weaponwall', 4, 9, 2, 1, 0); P('weaponwall', 9, 9, 2, 1, 0); for (const y of [3, 5, 7]) P('dummy', 1, y, 1, 1, 1); } if (gym) { for (const y of [2, 4, 6]) P('punchbag', 14, y, 1, 1, 3); P('weights', 11, 9, 2, 1, 0); } else if (k !== 'eastern') { for (const y of [3, 6]) P('dummy', 14, y, 1, 1, 3); P('gong', 15, 9, 1, 1, 0); } else P('gong', 15, 9, 1, 1, 0); if (k !== 'eastern') { P('form', 3, 0, 2, 1, 2); P('form', 11, 0, 2, 1, 2); }
      for (const x of [0, 1, 4]) P('wardrobe', x, 13, 1, 1, 0); P('form', 3, 11, 2, 1, 0); P('bed', 10, 12, 1, 2, 0); P('desk', 7, 13, 1, 1, 0); P('chair', 7, 12, 1, 1, 2); P('chest', 9, 13, 1, 1, 0); P('tub', 12, 13, 1, 1, 0); P('tub', 14, 13, 1, 1, 0); P('washstand', 11, 11, 1, 1, 1); }); }
// The mage tower: the seed picks the mage's school (what the middle floor is and what fills the top), which side the stair
// climbs and the whole floor mirrored, so two towers are not the same (QC panels 2026-12-30: one plan at every seed).
function magetower(o = {}) { const r = vr(o.seed, 977), mir = r() < .5, school = ['astral', 'alchemy', 'arcane'][Math.floor(r() * 3)];
  const S = spiral(mir ? [0, 8] : [8, 8], 3, (x, y) => x < 9 && y < 9), names = { hall: 'Entrance hall', laboratory: 'Laboratory', observatory: 'Observatory', study: 'Study', library: 'Library' };
  const fl = (f, t, floor, fill) => { const rooms = [R(0, t, 0, 0, 8, 8, { floor })], A = props(rooms), P = mir ? (type, x, y, w, h, rot, more) => A.P(type, 9 - x - w, y, w, h, rot === 1 ? 3 : rot === 3 ? 1 : rot, more) : A.P; fill(P); return { f, rooms, doors: f ? [] : streets(4), props: A.list, stair: S(f), windows: [...front(1, 7), ...left(4), ...right(3), ...(f ? back(4) : [])] }; };
  const lab = (P) => { P('alembics', 0, 8, 3, 1, 0); P('distillery', 4, 8, 2, 1, 0); P('enchantbench', 3, 4, 2, 1, 0); P('shelf', 0, 0, 1, 1, 1); P('cupboard', 2, 0, 1, 1, 2); P('barrel', 8, 0, 1, 1, 3); P('sack', 7, 0, 1, 1, 3); P('stool', 3, 5, 1, 1, 0); P('bookstack', 8, 2, 1, 3, 3); if (r() < .6) P('crystals', 0, 4, 1, 1, 1); else P('chest', 0, 4, 1, 1, 1); };
  const obs = (P) => { P('orrery', 3, 4, 3, 3, 0); P('telescope', 1, 7, 1, 1, 0); P('desk', 4, 8, 1, 1, 0); P('bookstack', 0, 2, 1, 3, 1); P('bed', 8, 1, 1, 2, 2); P('chest', 8, 4, 1, 1, 3); P('crystals', 0, 0, 1, 1, 0); P('settle', 3, 0, 2, 1, 2); };
  const libr = (P) => { for (const x of [0, 3]) P('bookstack', x, 8, 3, 1, 0); P('bookstack', 0, 2, 1, 3, 1); P('bookstack', 8, 2, 1, 3, 3); P('readingdesk', 3, 4, 3, 1, 0); P('chair', 4, 5, 1, 1, 0); P('candlestand', 2, 4, 1, 1, 0); P('chest', 8, 6, 1, 1, 3); P('crystals', 0, 0, 1, 1, 0); };
  const study = (P) => { P('bed', 8, 1, 1, 2, 2); P('chest', 8, 4, 1, 1, 3); P('desk', 3, 8, 1, 1, 0); P('chair', 3, 7, 1, 1, 2); P('bookstack', 0, 3, 1, 3, 1); P(r() < .5 ? 'telescope' : 'crystals', 1, 7, 1, 1, 0); P('settle', 3, 0, 2, 1, 2); P('candlestand', 5, 4, 1, 1, 0); };
  const mid = school === 'alchemy' ? ['laboratory', 'pave', lab] : school === 'arcane' ? ['library', 'floor', libr] : ['observatory', 'floor', obs];
  const top = school === 'astral' ? ['laboratory', 'pave', lab] : school === 'alchemy' ? ['observatory', 'floor', obs] : ['study', 'floor', study];
  const ax = 2 + Math.floor(r() * 3), ay = 2 + Math.floor(r() * 2);
  const pl = plan({ kind: 'magetower', Wi: 9, Di: 9, names, site: null, doorX: 4, posts: false, core: { kind: 'spiral' }, stone: true, floors: [
    fl(0, 'hall', 'pave', (P) => { P('bookstack', 0, 8, 3, 1, 0); P('bookstack', 3, 8, 3, 1, 0); P('arcane', ax, ay, 3, 3, 0, { walk: 1 }); P('crystals', 0, 0, 1, 1, 0); P(r() < .5 ? 'crystals' : 'chest', 8, 0, 1, 1, 0); P('settle', 0, 4, 1, 2, 1); P('readingdesk', 8, 3, 1, 3, 3); P('chest', 0, 2, 1, 1, 1); }),
    fl(1, mid[0], mid[1], mid[2]), fl(2, top[0], top[1], top[2])] });
  pl.venue = 'magetower'; pl.school = school; pl.roomNames = names; return pl; }
function laboratory(o) { const k = o.kit, arc = old(k), jar = k ? 'tank' : 'vat';
  return one('laboratory', 18, 12, [['lab', 0, 0, 11, 11, 'tiles'], ['office', 12, 0, 17, 4, 'floor'], ['cold', 12, 5, 17, 11, 'tiles']], ['v,12,2', 'v,12,8'], [5, 6], [...front(2, 9, 14), ...left(4, 8), ...back(3, 8)],
    { lab: arc ? 'Laboratory' : 'Main lab', office: 'Study', cold: arc ? 'Specimen store' : 'Containment' }, (P) => {
      P('labbench', 1, 3, 3, 1, 0); P('labbench', 7, 3, 3, 1, 0); P('labbench', 1, 7, 3, 1, 0); P('labbench', 7, 7, 3, 1, 0); for (const [x, y] of [[2, 4], [8, 4], [2, 8], [8, 8]]) P('stool', x, y, 1, 1, 0); P('labbench', 1, 11, 4, 1, 0); P('distillery', 6, 11, 2, 1, 0); P('cupboard', 9, 11, 1, 1, 0); P(jar, 11, 11, 1, 1, 0); P('washstand', 0, 0, 1, 1, 2); P('planter', 11, 0, 1, 1, 0);
      P('desk', 14, 4, 1, 1, 0); P('chair', 14, 3, 1, 1, 2); P('bookstack', 15, 4, 3, 1, 0); P('settle', 15, 0, 2, 1, 2); for (const x of [13, 15, 17]) P(jar, x, 11, 1, 1, 0); P('holotable', 14, 7, 2, 2, 0); P('crate', 17, 5, 1, 1, 0); if (powered(k)) { P('serverrack', 17, 8, 1, 1, 3); P('serverrack', 17, 7, 1, 1, 3); } }); }
function glasshouse(o) { const k = o.kit; return one('glasshouse', 18, 12, [['beds', 0, 0, 12, 11, 'earth'], ['packing', 13, 0, 17, 5, 'floor'], ['pumps', 13, 6, 17, 11, 'earth']], ['v,13,2', 'v,13,8'], [6], [...front(1, 3, 9, 11), ...left(2, 5, 8), ...back(1, 4, 7, 10)],
    { beds: old(k) ? 'Glasshouse' : 'Growing hall', packing: 'Packing room', pumps: old(k) ? 'Potting shed' : 'Pump room' }, (P) => { for (const y of [2, 4, 6, 8, 10]) for (const x of [1, 5, 9]) P('growrack', x, y, 3, 1, 0); P('table', 14, 5, 3, 1, 0, { plain: 1 }); P('scales', 17, 3, 1, 1, 3); for (const [x, y] of [[13, 0], [14, 0], [17, 0]]) P('crate', x, y, 1, 1, 0); P('sack', 16, 0, 1, 1, 0); P('vat', 14, 11, 1, 1, 0); P('vat', 16, 11, 1, 1, 0); P('barrel', 17, 7, 1, 1, 0); P('workbench', 14, 6, 2, 1, 2); P('planter', 17, 9, 1, 1, 0); }); }
function shopfloor(o) { const goods = o.goods || 'grocer', wear = goods === 'clothes', arms = goods === 'arms';
  return one('shopfloor', 16, 12, [['shop', 0, 0, 15, 7, 'tiles'], ['stock', 0, 8, 9, 11, 'boards'], ['office', 10, 8, 15, 11, 'floor']], ['h,5,8', 'h,11,8'], [6, 7], [...front(1, 3, 10, 13), ...right(3)],
    { shop: o.room || 'Shop floor', stock: 'Stockroom', office: 'Office' }, (P) => {
      P('till', 1, 1, 2, 1, 0); P('stool', 1, 2, 1, 1, 2); if (wear) { for (const [x, y] of [[4, 3], [8, 3], [12, 3], [4, 5], [8, 5], [12, 5]]) P('clothesrail', x, y, 2, 1, 0); for (const x of [9, 11, 14]) P('mannequin', x, 0, 1, 1, 0); P('mirrorstation', 1, 7, 2, 1, 0); P('aisle', 7, 7, 3, 1, 0, { goods }); P('settle', 13, 7, 2, 1, 0); }
      else { for (const [x, y] of [[4, 3], [8, 3], [12, 3], [4, 5], [8, 5], [12, 5]]) P('aisle', x, y, 3, 1, 0, { goods }); if (arms) { P('weaponwall', 1, 7, 2, 1, 0); P('weaponwall', 7, 7, 2, 1, 0); P('weaponwall', 13, 7, 2, 1, 0); P('mannequin', 9, 0, 1, 1, 0); P('mannequin', 14, 0, 1, 1, 0); } else { P(goods === 'books' ? 'bookstack' : 'fridges', 1, 7, 3, 1, 0); P(goods === 'books' ? 'bookstack' : 'fridges', 7, 7, 3, 1, 0); P('planter', 15, 0, 1, 1, 0); P('crate', 14, 7, 1, 1, 0); } }
      for (const [x, y] of [[0, 11], [1, 11], [8, 11], [9, 11]]) P('crate', x, y, 1, 1, 0); P('shelf', 3, 11, 1, 1, 0); P('shelf', 5, 11, 1, 1, 0); P('barrel', 9, 8, 1, 1, 0); P('desk', 12, 11, 1, 1, 0); P('chair', 12, 10, 1, 1, 2); P('chest', 15, 11, 1, 1, 0); P('cupboard', 14, 11, 1, 1, 0); }); }
// ---- a small shop of one trade in any setting: the counter and shelves with its own wares at the street, its work room behind
const SHOP_TOOL = { enchanter: ['enchantbench', 2, 1, 'crystals', 1, 1], baker: ['oven', 2, 2, 'trough', 2, 1], chandler: ['dipframe', 2, 1, 'tub', 1, 1], lamps: ['workbench', 2, 1, 'crate', 1, 1], tailor: ['cuttingtable', 2, 1, 'rack', 1, 1], shoemaker: ['lastbench', 2, 1, 'stool', 1, 1], cutler: ['grindstone', 1, 1, 'bench', 2, 1], ironmonger: ['workbench', 2, 1, 'crate', 1, 1], apothecary: ['workbench', 2, 1, 'tub', 1, 1], jewels: ['workbench', 2, 1, 'chest', 1, 1], flowers: ['workbench', 2, 1, 'tub', 1, 1], toys: ['workbench', 2, 1, 'basket', 1, 1], books: ['workbench', 2, 1, 'crate', 1, 1], post: ['desk', 1, 1, 'crate', 1, 1], grocer: ['scales', 1, 1, 'barrel', 1, 1], butcher: ['table', 2, 1, 'tub', 1, 1] };
function tradeshop(o) { const g = o.trade, [tool, tw, th, more, mw, mh] = SHOP_TOOL[g] || SHOP_TOOL.grocer, r = vr(o.seed, 5179), flip = r() < .5, Wi = 12, m = (x, w = 1) => (flip ? Wi - x - w : x), dx = flip ? 6 : 5;   // the counter to the left or the right, by the seed
  return one('tradeshop', Wi, 9, [['shop', 0, 0, 11, 4, 'floor'], ...(flip ? [['stock', 0, 5, 3, 8, 'boards'], ['workroom', 4, 5, 11, 8, 'worn']] : [['workroom', 0, 5, 7, 8, 'worn'], ['stock', 8, 5, 11, 8, 'boards']])], [`h,${m(1)},5`, `v,${flip ? 4 : 8},6`], [dx], [...front(2, 9), ...left(3), ...right(3), ...back(5)],
    { shop: o.room || 'Shop', workroom: o.work || 'Work room', stock: 'Stockroom' }, (P) => {
      P('counter', m(1, 3), 2, 3, 1, 0, { goods: g }); P('stool', m(3), 3, 1, 1, 0, { fixed: 1 }); for (const x of [2, 3, 4, 6, 7, 9, 10]) P('shelf', m(x), 4, 1, 1, 0, { goods: g });
      P('table', m(7, 2), 2, 2, 1, 0, { goods: g }); P('table', m(8, 2), 0, 2, 1, 2, { goods: g }); P('shelf', m(11), 2, 1, 1, flip ? 1 : 3, { goods: g }); P('shelf', m(11), 3, 1, 1, flip ? 1 : 3, { goods: g }); P(g === 'grocer' ? 'barrel' : g === 'baker' ? 'basket' : 'chest', m(0), 0, 1, 1, 2); if (g === 'grocer') P('sack', m(1), 0, 1, 1, 2);
      P(tool, m(2, tw), 9 - th, tw, th, 0, g === 'butcher' ? { plain: 1 } : {}); P(more, m(5, mw), 9 - mh, mw, mh, 0); P('table', m(4, 2), 6, 2, 1, 0, { plain: 1 }); P('shelf', m(7), 8, 1, 1, 0, { goods: g }); P('candlestand', m(0), 7, 1, 1, 0);
      for (const x of [8, 11]) P('crate', m(x), 8, 1, 1, 0); P(g === 'baker' ? 'sack' : 'barrel', m(9), 8, 1, 1, 0); P(g === 'baker' ? 'sack' : 'shelf', m(10), 8, 1, 1, 0); P('chest', m(11), 5, 1, 1, flip ? 1 : 3); }); }
function gaming(o) { const k = o.kit, cas = o.casino || !powered(k);
  return one('gaming', 17, 13, [['hall', 0, 0, 16, 9, 'floor'], ['office', 0, 10, 5, 12, 'floor'], ['store', 6, 10, 10, 12, 'boards'], ['wc', 11, 10, 16, 12, 'tiles']], ['h,3,10', 'h,8,10', 'h,13,10'], [7, 8], [...front(2, 5, 11, 14), ...left(3)],
    { hall: o.room || (cas ? 'Gaming hall' : 'Arcade'), office: 'House office', store: 'Store', wc: 'Washroom' }, (P) => {
      if (cas) { P('roulette', 7, 4, 3, 1, 0); P('roulette', 7, 7, 3, 1, 0); card(P, 3, 2); card(P, 3, 6); card(P, 13, 2); card(P, 13, 6); P('barback', 5, 9, 3, 1, 0); P('band', 14, 9, 2, 1, 0); if (powered(k)) for (const y of [2, 3, 4, 5]) P('arcade', 0, y, 1, 1, 1); }
      else { const r = vr(o.seed, 2341), back = r() < .6, side = r() < .7, two = r() < .5;   // cabinets on the back wall, the side wall or both; one pool table or two (QC panels: the same arcade at every seed)
        if (back || !side) for (const x of [0, 1, 2, 4, 5, 6]) P('arcade', x, 9, 1, 1, 0); if (side) for (const y of [2, 3, 4, 5, 6]) P('arcade', 0, y, 1, 1, 1);
        if (two) { P('pooltable', 3, 4, 3, 2, 0); P('pooltable', 9, 4, 3, 2, 0); } else { P('pooltable', 6, 4, 3, 2, 0); for (const x of [3, 11]) P('cafetable', x, 2, 1, 1, 0); } P('jukebox', 10, 9, 1, 1, 0); P('fridges', 14, 9, 2, 1, 0); P('till', 13, 7, 2, 1, 0); P('booth', 15, 0, 2, 2, 0); P('booth', 15, 3, 2, 2, 0); }
      P('planter', 0, 0, 1, 1, 0); P('desk', 1, 12, 1, 1, 0); P('chair', 1, 11, 1, 1, 2); P('chest', 4, 12, 1, 1, 0); P('cupboard', 5, 12, 1, 1, 0); for (const x of [6, 7, 10]) P('crate', x, 12, 1, 1, 0); P('barrel', 9, 12, 1, 1, 0); wc(P, 11, 10, 16, 12); }); }

// ---------------------------------------------------------------- what a company buys: a workshop, a warehouse, and its stations
const STATION = { forge: [['forge', 2, 2], ['anvil', 1, 1]], stove: [['stove', 2, 1], ['worktop', 1, 1]], workbench: [['workbench', 2, 1], ['crate', 1, 1]], loom: [['loom', 2, 2], ['sack', 1, 1]], still: [['distillery', 2, 1], ['barrel', 1, 1]], enchanting: [['enchantbench', 2, 1], ['crystals', 1, 1]], tannery: [['rack', 2, 1], ['vat', 1, 1]] };
// what the older settings have in place of a piece they never made
const STAND_IN = { medieval: { saunabench: 'form', stove: 'hearth', worktop: 'cupboard', wardrobe: 'cupboard', till: 'desk', planter: 'candlestand' }, eastern: { worktop: 'cupboard', wardrobe: 'cupboard', till: 'desk', planter: 'candlestand', bookstack: 'press', teatable: 'table' } };   // an eastern library keeps its books in closed presses
/** Company workshop: a bay along the back wall for each station it has (those not bought yet stand empty). */
function workshop(o) { const own = Object.keys(STATION).filter((s) => (o.stations || []).includes(s));
  return one('workshop', 20, 12, [['works', 0, 0, 19, 7, 'floor'], ['store', 0, 8, 6, 11, 'boards'], ['bunks', 7, 8, 13, 11, 'floor'], ['wc', 14, 8, 19, 11, 'tiles']], ['h,5,8', 'h,8,8', 'h,18,8'], [9, 10], [...front(2, 5, 14, 17), ...left(3), ...right(3), ...back(10)],
    { works: 'Workshop', store: 'Materials', bunks: 'Crew quarters', wc: 'Washroom' }, (P) => {
      // the bays: along the back wall between the doors, then the two side walls
      const bays = [[1, 7], [10, 7], [14, 7], [1, 3], [12, 3], [16, 3]]; own.forEach((s) => { const [x, y] = bays[Object.keys(STATION).indexOf(s)], [[a, aw, ah], [b]] = STATION[s]; P(a, x, y - ah + 1, aw, ah, 0); P(b, x + aw, y, 1, 1, 0); });
      P('table', 5, 4, 2, 1, 0, { plain: 1 }); P('stool', 5, 5, 1, 1, 0); P('stool', 6, 3, 1, 1, 2); P('toolwall', 0, 5, 1, 2, 1); P('shelf', 19, 5, 1, 1, 3); P('shelf', 19, 6, 1, 1, 3); P('crate', 0, 0, 1, 1, 0); P('barrel', 1, 0, 1, 1, 0); P('sack', 19, 0, 1, 1, 0); P('crate', 18, 0, 1, 1, 0);
      for (const x of [0, 1, 3]) P('shelf', x, 11, 1, 1, 0); P('crate', 4, 11, 1, 1, 0); P('barrel', 6, 11, 1, 1, 0); P('sack', 0, 9, 1, 1, 1); P('crate', 6, 9, 1, 1, 0); P('bed', 10, 10, 1, 2, 0); P('bed', 12, 10, 1, 2, 0); P('chest', 11, 11, 1, 1, 0); P('wardrobe', 13, 11, 1, 1, 0); P('desk', 7, 11, 1, 1, 0); P('chair', 7, 10, 1, 1, 2); wc(P, 14, 8, 19, 11); }); }
/** Company warehouse: ranks of goods, a loading floor, a watchman's room. */
function depot(o) { const k = o.kit, racks = powered(k);
  return one('depot', 21, 13, [['store', 0, 0, 15, 12, 'earth'], ['watch', 16, 0, 20, 5, 'floor'], ['cold', 16, 6, 20, 12, 'earth']], ['v,16,2', 'v,16,8'], [6, 7], [...front(2, 11, 18), ...left(4, 9), ...back(8)],
    { store: racks ? 'Warehouse floor' : 'Storehouse', watch: "Watchman's room", cold: 'Strong room' }, (P) => {
      for (const x of [1, 4, 10, 13]) for (const y of [3, 8]) P(racks ? 'palletrack' : 'aisle', x, y, 1, 3, 1, { goods: 'grocer' }); for (const [x, y] of [[0, 12], [1, 12], [5, 12], [6, 12], [9, 12], [15, 12], [15, 11], [0, 0], [15, 0]]) P('crate', x, y, 1, 1, 0); for (const [x, y] of [[3, 12], [4, 12], [1, 0], [14, 0]]) P('barrel', x, y, 1, 1, 0); for (const [x, y] of [[10, 12], [11, 12], [13, 0]]) P('sack', x, y, 1, 1, 0);
      if (racks) P('forklift', 7, 9, 1, 2, 0); else P('openwagon', 6, 8, 2, 3, 0); P('scales', 9, 1, 1, 1, 0);
      P('bed', 19, 4, 1, 2, 0); P('chest', 18, 5, 1, 1, 0); P('desk', 17, 5, 1, 1, 0); P('chair', 17, 4, 1, 1, 2); P('settle', 18, 0, 2, 1, 2); for (const [x, y] of [[17, 12], [18, 12], [20, 12], [20, 9]]) P('chest', x, y, 1, 1, 0); P('crate', 20, 6, 1, 1, 0); P('shelf', 19, 12, 1, 1, 0); }); }
/** Stations bought for a building with other rooms of its own (a home, a storefront): each set against a ground-floor
 *  wall where it blocks no way through. */
const SPARE = new Set(['crate', 'sack', 'barrel', 'chest', 'settle', 'form', 'stool', 'chair', 'shelf', 'bench', 'cupboard', 'dresser', 'planter', 'tub', 'spinwheel', 'basket', 'cask', 'aumbry', 'press', 'cradle', 'bookstack']);
export function fitStations(pl, stations, kit = null) {
  const floors = (pl?.floors || []).filter((F) => F.f >= 0).sort((a, b) => a.f - b.f), wcs = /wc|bath|latrine|stair/;
  const rank = (q) => (/work|shop|store|stock|goods|kitchen|back/.test(q.t) ? 0 : /hall|great|common|parlour|living/.test(q.t) ? 1 : 2);
  const over = (p, x, y, w, h) => p.x < x + w && p.x + p.w > x && p.y < y + h && p.y + p.h > y;
  const put = (F, type, sw, sh, clear) => { const was = new Set(reach(pl));
    for (const q of [...F.rooms].filter((r) => !r.open && !wcs.test(r.t)).sort((a, b) => rank(a) - rank(b))) {
      // the back wall first, then the sides; with `clear` a chest or a bench gives way to it
      const at = []; for (let x = q.x0; x + sw - 1 <= q.x1; x++) at.push([x, q.y1 - sh + 1, sw, sh, 0]); for (let y = q.y0; y + sw - 1 <= q.y1; y++) at.push([q.x0, y, sh, sw, 1], [q.x1 - sh + 1, y, sh, sw, 3]);
      for (const [x, y, w, h, rot] of at) { const under = F.props.filter((p) => !p.walk && over(p, x, y, w, h)); if (under.length && !(clear && under.every((p) => SPARE.has(p.type) && !p.fixed))) continue;
        let ok = true; for (let i = 0; i < w && ok; i++) for (let j = 0; j < h && ok; j++) ok = F.rooms.find((r) => x + i >= r.x0 && x + i <= r.x1 && y + j >= r.y0 && y + j <= r.y1) === q; if (!ok) continue;
        if (F.doors.some((d) => { const v = d.e[0] === 'v', cs = v ? [[d.x - 1, d.y], [d.x, d.y]] : [[d.x, d.y - 1], [d.x, d.y]]; return cs.some(([a, b]) => a >= x && a < x + w && b >= y && b < y + h); })) continue;
        const c = [...((F.stair && F.stair.block) || []), ...((F.stair && F.stair.need) || []), ...((F.stair && F.stair.nbs) || [])]; if (c.some(([a, b]) => a >= x && a < x + w && b >= y && b < y + h)) continue;
        const keep = F.props; F.props = [...keep.filter((p) => !under.includes(p)), { type, room: q.id, x, y, w, h, rot, comp: [], ...(type === 'hearth' ? { cook: 1 } : {}) }]; if (reach(pl).some((e) => !was.has(e))) { F.props = keep; continue; } return true; } }
    return false; };
  for (const s of stations || []) { const [t0, sw, sh] = STATION[s]?.[0] ?? [], type = STAND_IN[kit || 'medieval']?.[t0] ?? t0; if (!type || floors.some((F) => F.props.some((p) => p.type === type || s === 'stove' && /hearth|stove/.test(p.type)))) continue;
    for (const clear of [false, true]) { if (floors.some((F) => put(F, type, sw, sh, clear) || sh > 1 && put(F, type, sw, 1, clear))) break; } }
  return pl;
}

// ---------------------------------------------------------------- what a company's business needs that no town plan had (business plan asset step, 2027-01-01)
/** A gym (the modern company's "Gym and spa"): the front desk and juice bar, a sauna and two changing rooms at the street, the
 *  training floor behind with a row of running machines, bikes and rowers, a free-weights corner on rubber, bags and mats. */
function gym(o) { const k = o.kit, r = vr(o.seed, 6113), wide = r() < .5;
  return one('gym', 18, 14, [['reception', 0, 0, 6, 3, 'tiles'], ['sauna', 7, 0, 11, 3, 'boards'], ['changing', 12, 0, 14, 3, 'tiles'], ['changing', 15, 0, 17, 3, 'tiles'], ['hall', 0, 4, 17, 13, 'floor']], ['h,4,4', 'h,9,4', 'h,13,4', 'h,16,4'], [3], [...front(1, 5, 9, 13, 16), ...left(7, 11), ...right(7, 11)],
    { reception: o.room || 'Reception', sauna: 'Sauna', changing: 'Changing room', hall: 'Training floor' }, (P) => {
      P('till', 0, 1, 2, 1, 1); P('coffeebar', 4, 3, 3, 1, 0); P('stool', 4, 2, 1, 1, 2); P('stool', 6, 2, 1, 1, 2); P('planter', 0, 0, 1, 1, 0); P('settle', 5, 0, 2, 1, 2);
      P('saunabench', 7, 0, 5, 1, 2); P('saunabench', 7, 2, 1, 1, 1); P('bucket', 11, 3, 1, 1, 0);
      for (const x0 of [12, 15]) { P('lockers', x0, 0, 3, 1, 2); P('form', x0, 2, 2, 1, 0); P('shower', x0 + 2, 3, 1, 1, 3); }
      // the cardio row faces the front wall; which machines and how many move by seed
      const row = wide ? ['treadmill', 'treadmill', 'treadmill', 'treadmill', 'bike', 'bike', 'rower', 'rower'] : ['treadmill', 'treadmill', 'treadmill', 'bike', 'bike', 'bike', 'rower'];
      row.forEach((t, i) => P(t, 1 + i, 5, 1, t === 'bike' ? 1 : 2, 0));
      P('gymfloor', 9, 8, 9, 6, 0, { walk: 1 }); P('mirrorwall', 9, 13, 5, 1, 0, { walk: 1 }); P('dumbbells', 10, 12, 3, 1, 0); P('squatrack', 15, 12, 2, 2, 0); if (r() < .6) P('squatrack', 15, 9, 2, 2, 3); else P('weights', 16, 9, 2, 1, 3);
      P('weightbench', 10, 8, 1, 2, 2); P('weightbench', 13, 8, 1, 2, 2); P('crate', 17, 8, 1, 1, 3);
      P('gymfloor', 0, 8, 9, 6, 0, { walk: 1 }); for (const y of [9, 11]) P('punchbag', 0, y, 1, 1, 1); for (const x of [3, 4, 5, 6]) if (x < 6 || r() < .5) P('yogamat', x, 10, 1, 2, 0, { walk: 1 }); P('kettlebells', 3, 13, 3, 1, 0); P('planter', 0, 13, 1, 1, 0); P('bin', 8, 13, 1, 1, 0);
      for (let y = 9; y <= 12; y += 3) P('bike', 17, y, 1, 1, 3); P('bench', 7, 8, 1, 1, 0); }); }
/** A livery stable (a post station in the east, a caravan yard in the wastes): a row of stalls along the back, the hay and the
 *  tack room at one end, the ostler's room at the street, a water trough and a cart or two in the aisle. */
function stable(o) { const k = o.kit, r = vr(o.seed, 6131), flip = false,   /* vary() mirrors it by seed */ m = (x, w = 1) => (flip ? 17 - x - w + 1 : x), coats = ['bay', 'bay', 'chestnut', 'black', 'grey'];
  const rooms = flip ? [['office', 13, 0, 17, 3, 'floor'], ['tack', 13, 4, 17, 8, 'boards'], ['aisle', 0, 0, 12, 8, 'earth']] : [['office', 0, 0, 4, 3, 'floor'], ['tack', 0, 4, 4, 8, 'boards'], ['aisle', 5, 0, 17, 8, 'earth']];
  return one('stable', 18, 9, rooms, [flip ? 'v,13,2' : 'v,5,2', flip ? 'v,13,6' : 'v,5,6'], [flip ? 6 : 11, flip ? 7 : 12], [...front(flip ? 15 : 2), ...left(2), ...right(2), ...back(2, 15)],
    { office: k === 'eastern' ? 'Post office' : "Ostler's room", tack: 'Tack and hay', aisle: k === 'eastern' ? 'Post stables' : k === 'scrap' ? 'Pens' : 'Stables' }, (P) => {
      for (let x = 5; x <= 16; x++) P('horsestall', m(x), 7, 1, 2, 0, r() < .65 ? { horse: coats[Math.floor(r() * coats.length)] } : {});
      P('hay', m(14), 1, 2, 2, 0); P('tub', m(6), 5, 1, 1, 0); P('mountblock', m(8), 1, 1, 1, 0);
      if (r() < .6) P('openwagon', m(11, 2), 2, 2, 3, 0); else P('cart', m(11, 2), 3, 2, 1, 0); P('bucket', m(10), 5, 1, 1, 0);
      P('bed', m(0), 0, 1, 2, flip ? 3 : 1); P('desk', m(3), 3, 1, 1, 0); P('chair', m(3), 2, 1, 1, 2); P('chest', m(1), 3, 1, 1, 0); P('candlestand', m(4), 0, 1, 1, 0);
      for (const y of [4, 6]) P('rack', m(0), y, 1, 2, flip ? 3 : 1); P('hay', m(3), 7, 2, 2, 0); P('sack', m(2), 8, 1, 1, 0); P('chest', m(3), 4, 1, 1, 2); }); }
/** A smithy (a machine shop after the old days): the forge on the back wall with its bellows and anvil, the quench tub, the
 *  grindstone and the iron rack; the counter and the wares at the street; the smith sleeps in the back. After the old days the
 *  same room holds lathes, benches and a tool wall, the forge a gas one (kits-works.js). */
function smithy(o) { const k = o.kit, machine = powered(k), r = vr(o.seed, 6151), flip = false,   /* vary() mirrors it by seed */ m = (x, w = 1) => (flip ? 15 - x - w + 1 : x);
  return one('smithy', 16, 11, [['shop', 0, 0, 15, 2, 'floor'], ['forge', 0, 3, 11, 10, machine ? 'floor' : 'earth'], ['back', 12, 3, 15, 10, 'boards']], [`h,${m(2)},3`, `h,${m(9)},3`, flip ? 'v,4,6' : 'v,12,6'], [m(6), m(7)], [...front(2, 12), ...left(6), ...right(6), ...back(5)],
    { shop: machine ? 'Front counter' : 'Shop', forge: machine ? 'Machine shop' : 'Forge', back: machine ? 'Stores' : "Smith's room" }, (P) => {
      P('counter', m(1, 3), 1, 3, 1, 0, { goods: 'smith' }); P('stool', m(2), 2, 1, 1, 0); P(machine ? 'toolwall' : 'weaponwall', m(8, 2), 2, 2, 1, 0); P('armsrack', m(15), 0, 1, 1, flip ? 1 : 3); P('table', m(11, 2), 0, 2, 1, 0, { goods: 'ironmonger' }); P('chest', m(0), -1, 1, 1, 2); for (const x of [5, 6, 12, 13, 14]) P('shelf', m(x), 2, 1, 1, 0, { goods: machine ? 'ironmonger' : 'smith' }); P('barrel', m(4), 2, 1, 1, 0); if (!machine) P('armsrack', m(15), 1, 1, 1, flip ? 1 : 3);
      P('forge', m(1, 2), 9, 2, 2, 0); if (k !== 'space') P('anvil', m(3), 7, 1, 1, 0); P('tub', m(0), 7, 1, 1, flip ? 3 : 1); P('grindstone', m(7), 10, 1, 1, 0); P('ironrack', m(9, 2), 10, 2, 1, 0); if (!machine) P('charcoal', m(4, 2), 9, 2, 2, 0); else { P('barrel', m(4), 10, 1, 1, 0); P('crate', m(5), 10, 1, 1, 0); }   /* an oil drum and parts where the old forge kept its fuel */ P('bucket', m(2), 7, 1, 1, 0);
      if (machine) { P('lathe', m(5, 2), 5, 2, 1, 0); P('lathe', m(5, 2), 7, 2, 1, 0); P('workbench', m(9, 2), 5, 2, 1, 2); P('workbench', m(9, 2), 7, 2, 1, 0); P('toolwall', m(3, 3), 3, 3, 1, 2); } else { P('bellows', m(0), 9, 1, 1, flip ? 3 : 1); P('workbench', m(8, 2), 5, 2, 1, 2); P('woodpile', m(11), 3, 1, 1, flip ? 1 : 3); P('anvil', m(5), 6, 1, 1, 0); P('choppingblock', m(6), 7, 1, 1, 0); P('toolwall', m(3, 3), 3, 3, 1, 2); }
      P('bed', m(14), 9, 1, 2, 0); P('chest', m(12), 10, 1, 1, 0); P('shelf', m(15), 5, 1, 1, flip ? 1 : 3); P('barrel', m(12), 3, 1, 1, 2); P('crate', m(13), 3, 1, 1, 2); }); }
/** A bathhouse (a wash house in the wastes, the 1920s' Turkish baths with a barber): the front room with its pegs and the
 *  keeper's counter, the great bath shared by all in the hall behind (owner 2027-01-01: one big bath, not a row of tubs), a
 *  sweating room, and the furnace that heats the water. */
function baths(o) { const k = o.kit, r = vr(o.seed, 6197), tw = k === 'twenties' || o.barber;
  return one('baths', 16, 13, [['entry', 0, 0, 9, 3, 'floor'], ['furnace', 10, 0, 15, 3, 'earth'], ['bathhall', 0, 4, 11, 12, 'tiles'], ['sweat', 12, 4, 15, 12, 'tiles']], ['h,2,4', 'h,7,4', 'v,12,8', 'v,10,1'], [4, 5], [...front(1, 8), ...left(7, 10), ...back(3, 8)],
    { entry: tw ? 'Barber and baths' : 'Changing room', furnace: k === 'scrap' ? 'Fire room' : 'Furnace room', bathhall: k === 'scrap' ? 'Wash house' : 'Great bath', sweat: 'Sweating room' }, (P) => {
      P('counter', 6, 1, 2, 1, 0); P('stool', 7, 2, 1, 1, 2); for (const y of [0, 1, 2]) P(k === 'scrap' ? 'crate' : 'cupboard', 0, y, 1, 1, 1); P('form', 1, 3, 3, 1, 0); P('candlestand', 9, 0, 1, 1, 3);
      if (tw) { P('barberchair', 3, 1, 1, 1, 2); P('mirrorstation', 3, 0, 2, 1, 2); }
      const pw = r() < .5 ? 7 : 6, px = Math.floor((12 - pw) / 2); P('pool', px, 7, pw, 4, 0); P('form', px, 5, 3, 1, 0); if (r() < .6) P('form', px + pw - 3, 5, 3, 1, 0); for (const y of [7, 9]) P('bucket', 0, y, 1, 1, 1); P('form', 11, 6, 1, 3, 3); P('washstand', 0, 12, 1, 1, 1); P('candlestand', 11, 12, 1, 1, 3);
      P('saunabench', 13, 12, 3, 1, 0); P('saunabench', 15, 5, 1, 3, 3); P('brazier', 13, 7, 1, 1, 0); P('bucket', 12, 11, 1, 1, 1);
      P('copper', 10, 2, 2, 2, 0); P('woodpile', 15, 3, 1, 1, 3); P('woodpile', 12, 3, 1, 1, 0); P('barrel', 15, 0, 1, 1, 3); P('tub', 13, 0, 1, 1, 2); }); }
/** A hall of hired swords (an escort agency, a detective or security firm): the front room where contracts are taken, the
 *  common hall with its long table and the board of jobs, an armoury, the captain's office and a bunk room. */
function guardhall(o) { const k = o.kit, desk = powered(k) || k === 'twenties', r = vr(o.seed, 6173);
  return one('guardhall', 17, 13, [['front', 0, 0, 7, 4, desk ? 'tiles' : 'floor'], ['captain', 8, 0, 12, 4, 'floor'], ['armoury', 13, 0, 16, 4, 'boards'], ['common', 0, 5, 10, 12, 'floor'], ['bunks', 11, 5, 16, 12, 'boards']], ['h,3,5', 'v,8,2', 'v,13,2', 'h,14,5', 'v,11,9'], [3, 4], [...front(1, 6, 10, 15), ...left(8), ...right(8), ...back(4)],
    { front: desk ? 'Front office' : 'Contract room', captain: desk ? "Chief's office" : "Captain's room", armoury: 'Armoury', common: desk ? 'Briefing room' : 'Common hall', bunks: 'Bunk room' }, (P) => {
      P(desk ? 'till' : 'desk', 1, 3, 2, 1, 0); P('chair', 1, 2, 1, 1, 0); P('settle', 5, 0, 2, 1, 2); P('board', 7, 2, 1, 1, 3); P(desk ? 'planter' : 'candlestand', 0, 0, 1, 1, 0);
      P('desk', 10, 3, 1, 1, 0); P('chair', 10, 2, 1, 1, 0); P('coffer', 12, 0, 1, 1, 3); P(desk ? 'cupboard' : 'chest', 8, 0, 1, 1, 1); P('bookstack', 11, 4, 2, 1, 0);
      P('weaponwall', 13, 4, 2, 1, 0); P('armsrack', 16, 1, 1, 1, 3); P('armsrack', 16, 3, 1, 1, 3); P(desk ? 'lockers' : 'chest', 13, 0, 2, 1, 2);
      if (desk && r() < .6) { P('holotable', 3, 8, 3, 2, 0); for (const x of [3, 5]) { P('chair', x, 7, 1, 1, 2); P('chair', x, 10, 1, 1, 0); } } else { P('longtable', 2, 8, 5, 1, 0, { nochair: 1 }); P('form', 2, 7, 5, 1, 2); P('form', 2, 9, 5, 1, 0); }
      P('board', 0, 12, 1, 1, 0); P(desk ? 'coffeebar' : 'barrel', 8, 12, desk ? 3 : 1, 1, 0); P(desk ? 'settle' : 'hearth', 4, 12, 2, 1, 0, desk ? {} : { cook: 1 }); P('weaponwall', 0, 6, 1, 2, 1);
      for (const x of [12, 14, 16]) P(desk ? 'bed' : 'bunk', x, 11, 1, 2, 0); P('chest', 13, 12, 1, 1, 0); P('chest', 15, 12, 1, 1, 0); P(desk ? 'lockers' : 'chest', 12, 5, 2, 1, 2); }); }

/** Venue planners by kind; each takes { kit, ...variant } (a venueOf() answer spread in). */
export const VENUES = { cinema, club, library, cafe, garage, factory, office, station, barber, dojo, magetower, laboratory, glasshouse, shopfloor, tradeshop, gaming, workshop, depot, gym, stable, smithy, guardhall, baths };

// A building's words, most particular first; `only` keeps a reading to the settings that have such a place.
const W = [
  [/\b(jazz|blues|speakeas\w*|cabaret|juke ?joint)\b/, { kind: 'club', jazz: 1 }], [/\b(night ?club|disco\w*|dance ?(club|hall)|rave|strip ?club)\b/, { kind: 'club' }], [/\bclub\b(?! ?house)/, { kind: 'club' }, 'new'],
  [/\b(theat(er|re)s?|playhouse|opera|music ?hall|auditorium|amphitheat\w+)\b/, { kind: 'cinema', live: 1 }], [/\b(cinema|movie\w*|picture ?(house|palace)|holo-?(theat\w+|cinema)|multiplex)\b/, { kind: 'cinema' }],
  [/\b(mage'?s?|wizard'?s?|sorcer\w+|arcan\w+|warlock'?s?|witch'?s?)\b.*\b(tower|sanctum|spire|academy|study|house|guild)\b|\b(sanctum|orrery|observatory)\b/, { kind: 'magetower' }],
  [/\b(alchem\w+|laborator\w+|\blabs?\b|research|bio-?tech|cloning)\b/, { kind: 'laboratory' }], [/\b(librar\w+|archives?|scriptorium|athenaeum)\b/, { kind: 'library' }], [/\b(book ?(shop|store|seller)\w*)\b/, { kind: 'shopfloor', goods: 'books', room: 'Bookshop' }, 'new'],
  [/\b(casino|gambling|gaming (den|hall|house)|card ?(room|house)|betting|roulette)\b/, { kind: 'gaming', casino: 1, room: 'Casino floor' }], [/\b(arcade|pool ?hall|billiard\w*|snooker|bowling|game ?cent(er|re))\b/, { kind: 'gaming' }, 'new'],
  [/\b(tea ?(house|room|shop)s?)\b/, { kind: 'cafe', room: 'Tea room' }], [/\b(noodle\w*|ramen|sushi|dumpling\w*)\b/, { kind: 'cafe', bar: 1, room: 'Noodle bar' }], [/\b(cafe|café|coffee\w*|espresso)\b/, { kind: 'cafe' }], [/\b(diner|restaurant|bistro|eatery|cantina|canteen|mess ?hall|cook ?shop|pizz\w+|burger\w*|grill)\b/, { kind: 'cafe', room: 'Dining room' }], [/\b(cocktail|dive|sports|wine|space|synth)[ -]?bar\b|\bbar\b/, { kind: 'cafe', bar: 1, room: 'Bar' }, 'new'],
  // a company's trades (business plan asset step 2027-01-01): hired swords, smiths, stables, a gym, an enchanter
  [/\b(sellswords?|mercenar\w*|escort ?(agency|company|hall|house)|detective ?agency|private ?(eye|investigat\w*)|security ?(firm|company|contractors?|agency)|guard ?hall|bodyguards?)\b/, { kind: 'guardhall' }],
  [/\b(smithy|smithies|black ?smith\w*|farrier\w*|forge|machine ?shop|repair ?shop|fab ?shop|metal ?works?)\b/, { kind: 'smithy' }],
  [/\b(livery|stables?|post ?station|caravan ?(yard|serai)|caravanserai|corral|paddock|horse ?yard)\b/, { kind: 'stable' }],
  [/\b(gym\w*|fitness|health ?club|weight ?room)\b/, { kind: 'gym' }, 'new'],
  [/\b(enchant\w*|talisman\w*|charm ?shop|rune ?(smith|shop)\w*)\b/, { kind: 'tradeshop', trade: 'enchanter', room: "Enchanter's shop", work: 'Enchanting room' }],
  [/\b(garage|mechanic\w*|auto ?(shop|body|repair)|chop ?shop|car ?(repair|dealer\w*)|body ?shop|motor ?pool|vehicle (bay|shop))\b/, { kind: 'garage' }], [/\b(cart ?wright|wain ?wright|wheel ?wright|coach ?(builder|maker))\w*\b/, { kind: 'garage' }],
  [/\b(bus|train|rail\w*|metro|subway|tram|maglev|monorail|coach|transit|shuttle|ferry) ?-?(station|terminal|depot|stop|hub)\b|\b(terminal|spaceport|starport|airport|departure\w*)\b/, { kind: 'station' }],
  [/\b(barber\w*|hair ?\w*|salon|beauty|tattoo\w*|nail ?(bar|studio)|piercing)\b/, { kind: 'barber' }], [/\b(dojo|sect|martial|kung ?fu|sword ?(school|hall)|training (hall|ground|yard)|fenc\w+ (school|hall)|hall of arms|gym\w*|boxing|fight ?(club|pit)|arena)\b/, { kind: 'dojo' }],
  [/\b(green ?house|glass ?house|hydroponic\w*|vertical farm|botanic\w*|conservatory|grow ?(house|op))\b/, { kind: 'glasshouse' }],
  [/\b(data ?(haven|cent(er|re))|server ?farm|net ?cafe|hacker\w*)\b/, { kind: 'office', data: 1 }], [/\b(factory|factories|manufactor\w*|assembly|fabricat\w+|foundry|cannery|steel ?works|plant)\b/, { kind: 'factory' }],
  [/\b(post|mail) ?(office|house|room|station)\b|\bparcels?\b/, { kind: 'tradeshop', trade: 'post', room: 'Post office', work: 'Sorting room' }],
  [/\b(baker(y|ies|'?s)?|bake ?(house|shop)|patisserie|confection\w*|cake ?shop|sweet ?shop|candy ?(shop|store))\b/, { kind: 'tradeshop', trade: 'baker', room: 'Bakery', work: 'Bakehouse' }],
  [/\b(butcher\w*|charcuterie)\b/, { kind: 'tradeshop', trade: 'butcher', room: 'Butcher\'s shop', work: 'Cutting room' }],
  [/\b(lanterns?|lamps?)\b(?! ?(light|lit|post|house))/, { kind: 'tradeshop', trade: 'lamps', room: 'Lamp shop' }],
  [/\b(candles?|chandler\w*)\b/, { kind: 'tradeshop', trade: 'chandler', room: 'Candle shop', work: 'Dipping room' }],
  [/\b(toys?|puppets?|dolls?)\b(?! ?(theat|show))/, { kind: 'tradeshop', trade: 'toys', room: 'Toy shop' }],
  [/\b(florist\w*|flower\w* ?(shop|stall|seller)?s?)\b(?= *$|.*shop)/, { kind: 'tradeshop', trade: 'flowers', room: 'Flower shop' }],
  [/\b(jewell?er\w*|goldsmith\w*|silversmith\w*|clock ?maker\w*|watch ?maker\w*)\b/, { kind: 'tradeshop', trade: 'jewels', room: 'Jewellery shop' }],
  [/\b(tailor\w*|draper\w*|mercer\w*|seamstress\w*|dress ?maker\w*|hatter\w*|milliner\w*|haberdasher\w*|yarn|wool ?shop)\b/, { kind: 'tradeshop', trade: 'tailor', room: 'Tailor\'s shop', work: 'Cutting room' }],
  [/\b(cobbler\w*|shoe\w*|cordwainer\w*|boot ?maker\w*)\b/, { kind: 'tradeshop', trade: 'shoemaker', room: 'Shoe shop' }],
  [/\b(apothecar\w*|herbalist\w*|potions?|remed(y|ies))\b(?!.*\b(hospital|clinic)\b)/, { kind: 'tradeshop', trade: 'apothecary', room: 'Apothecary\'s shop', work: 'Still room' }],
  [/\b(ironmonger\w*|hardware|tinker\w*)\b/, { kind: 'tradeshop', trade: 'ironmonger', room: 'Hardware shop' }],
  [/\b(boutique|fashion|clothes|clothing|couture|dress ?shop|department ?store|thrift)\b/, { kind: 'shopfloor', goods: 'clothes', room: 'Boutique' }], [/\b(gun ?\w*|arms ?dealer|armou?ry|weapon\w*)\b/, { kind: 'shopfloor', goods: 'arms', room: 'Arms shop' }, 'new'], [/\b(electronic\w*|cyber ?ware|tech ?shop|phone ?shop|parts ?shop|pawn\w*)\b/, { kind: 'shopfloor', goods: 'tech', room: 'Tech shop' }, 'new'],
  [/\b(super ?market|grocer\w*|convenience|corner ?(shop|store)|general ?store|mini ?mart|drug ?store|pharmac\w*|mall|provisions|commissary|trading ?post)\b/, { kind: 'shopfloor', goods: 'grocer' }, 'new'],
  [/\b(office\w*|corporat\w*|head ?quarters|agency|law ?firm|news ?paper|broker\w*|bureau|insur\w+|start-?up)\b/, { kind: 'office' }, 'new'],
  [/\b(shops?|stores?|locksmith\w*|stationer\w*)\b/, { kind: 'shopfloor', goods: 'tech', room: 'Shop' }, 'new'],
  [/\b(book\w*|stationer\w*|scriven\w*|map ?maker\w*)\b.*\b(shop|store)\b|\bbook ?(shop|store|seller)\w*/, { kind: 'tradeshop', trade: 'books', room: 'Bookshop', work: 'Bindery' }],
  [/\b(armou?rer\w*|weapon\w*|cutler\w*|blade ?smith\w*|sword ?smith\w*)\b/, { kind: 'tradeshop', trade: 'cutler', room: 'Arms shop', work: 'Grinding room' }],
  [/\b(grocer\w*|green ?grocer\w*|general ?(store|dealer)|provision\w*|trading ?post|market ?(shop|hall)|corner ?shop|spices?)\b/, { kind: 'tradeshop', trade: 'grocer', room: 'Shop', work: 'Packing room' }],
];
// Words that say a plan of its own already covers it (inn, hospital, hall, police...): those keep it.
const TAKEN = /\b(inn|tavern|hotel|hostel|hospital|clinic|school|college|temple|church|chapel|shrine|cathedral|town ?hall|city ?hall|police|bank|barracks|warehouse|bath ?house|mill)\b/;
/** What venue a building's words name, as { kind, ...variant }, or null. `kit`: the setting's interior kit (null: medieval). */
export function venueOf(words, kit = null, about = '') { return venueSaid(words, kit) ?? (about ? venueSaid(about, kit) : null); }
function venueSaid(words, kit) {
  const w = String(words || '').toLowerCase().replace(/[_\s]+/g, ' ');
  for (const [re, v, only] of W) { if (only === 'new' && old(kit)) continue; const m = re.exec(w); if (!m) continue; const t = TAKEN.exec(w); if (t && t.index < m.index) return null; return { ...v }; }
  return null;
}
export const planVenue = (v, kit) => { const f = VENUES[v?.kind], pl = f ? f({ ...v, kit }) : null, swap = pl && STAND_IN[kit || 'medieval']; if (swap) for (const F of pl.floors) for (const p of F.props) if (swap[p.type]) { p.type = swap[p.type]; if (p.type === 'hearth') p.cook = 1; } if (pl && v.kind !== 'magetower') vary(pl, v.seed); return pl; };   // (the mage tower varies itself) seeded mirror and swaps: a venue was one image at every seed (QC 1920s panel)

/** A company trade's room when the business's own name names none (game-business.ts COMPANY_TRADES): a venue plan, or a town
 *  building's planner (the brewhouse, the bathhouse, which the town's planOf() turns into the setting's own: a spa, an eastern
 *  bath hall); `front` is the sign over its door. `period`: 'twenties' over the modern kit. */
export function companyTradeRoom(trade, kit = null, period = null) { const tw = period === 'twenties', older = kit == null || kit === 'medieval' || kit === 'eastern' || kit === 'scrap';
  switch (trade) {
    case 'tavern': return { kind: 'cafe', bar: 1, room: older ? 'Taproom' : 'Bar' };
    case 'food': return venueOf('cafe', kit);
    case 'brewery': return { planner: 'brewhouse', front: 'brewery' };
    case 'smithy': return { kind: 'smithy' };
    case 'apothecary': return venueOf('apothecary', kit);
    case 'outfitter': return venueOf('tailor', kit);
    case 'stable': return older ? { kind: 'stable' } : { kind: 'garage' };
    case 'bathhouse': return (kit === 'modern' || kit === 'cyber') && !tw ? { kind: 'gym' } : kit === 'eastern' || kit === 'space' ? { planner: kit === 'eastern' ? 'bathe' : 'spa', front: 'bathhouse' } : { kind: 'baths', ...(tw ? { barber: 1 } : {}) };   // the eastern bath hall and the station spa have their own great baths
    case 'gaming': return venueOf('gaming house', kit);
    case 'escort': return { kind: 'guardhall' };
    case 'enchanter': return venueOf('enchanter', kit);
    default: return null; } }
