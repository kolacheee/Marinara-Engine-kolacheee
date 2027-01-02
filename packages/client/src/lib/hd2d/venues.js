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
  const doors = [...streets(...st), ...inner.map((e) => { const [k, x, y] = e.split(','); return door(e, k === 'h' ? at(+x, +y - 1) : at(+x - 1, +y), at(+x, +y)); })], A = props(rooms);
  // tidy: a piece that would stand on another, in a doorway or across a wall is left out (a company trade's plans draw their
  // rooms from shared parts in three layouts; what was left out is kept on the plan for checks)
  const dropped = [], P = !extra.tidy ? A.P : (() => { const taken = new Set([...st.map((x) => x + ',0'), ...inner.flatMap((e) => { const [k, x, y] = e.split(','); return k === 'h' ? [`${x},${y - 1}`, `${x},${y}`] : [`${x - 1},${y}`, `${x},${y}`]; })]);
    return (t, x, y, w = 1, h = 1, ...more) => { const cells = []; for (let i = x; i < x + w; i++) for (let j = y; j < y + h; j++) cells.push(i + ',' + j); const walk = more[1]?.walk, inOne = rooms.some((q) => x >= q.x0 && x + w - 1 <= q.x1 && y >= q.y0 && y + h - 1 <= q.y1);
      if (!inOne || (!walk && cells.some((c) => taken.has(c)))) { dropped.push(`${t}@${x},${y}`); return; } if (!walk) for (const c of cells) taken.add(c); return A.P(t, x, y, w, h, ...more); }; })();
  fill(P);
  const pl = plan({ kind, tier: extra.tier || 'civic', Wi, Di, floors: [{ f: 0, rooms, doors, props: A.list, stair: noStair(), windows }], names, site: null, doorX: st[0], posts: extra.posts ?? false, core: null }); pl.venue = kind; pl.roomNames = names; if (dropped.length) pl.dropped = dropped; return pl;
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
/** A garage in three plans (business panel r2: one building at every seed): bays with the office and parts store to one
 *  side; the office and parts counter across the street front with the bays behind and a door out the back; two bays
 *  either side of the office and stores, one of them a wash and paint bay. Extras by seed: a compressor, an engine on its
 *  stand, a diagnostic cart, a motorbike (a hover bike where there is power), chargers for the cars in cyber. */
function garage(o) { const k = o.kit, tw = o.period === 'twenties', carts = old(k), r = vr(o.seed, 2321), L = layOf(o.seed), cyber = k === 'cyber', tech = k === 'cyber' || k === 'space';
  const names = { bay: carts ? "Cartwright's yard" : k === 'space' ? 'Vehicle bay' : 'Workshop bays', wash: carts ? 'Wheel shed' : k === 'space' ? 'Decon bay' : 'Wash and paint bay', front: 'Front office', parts: carts ? 'Timber store' : 'Parts store' };
  const extras = (P, spots) => { const kinds = [carts ? 'workbench' : 'compressor', carts ? 'barrel' : 'enginestand', carts ? 'crate' : tw ? 'tyres' : 'diagterm']; spots.forEach(([x, y, rot], i) => { if (i < 3 && (i === 0 || r() < .75)) P(kinds[i], x, y, 1, 1, rot); }); };
  const bike = (P, x, y, rot) => { if (!carts && r() < .7) P('motorbike', x, y, 1, 2, rot); };
  const office = (P, x0, y0, x1, y1, tx, ty, narrow) => { P('till', tx, ty, 2, 1, 0); P('stool', tx, ty + 1, 1, 1, 2); if (!narrow) P('settle', x1 - 1, y0, 2, 1, 2); P('planter', x0, y0, 1, 1, 0); if (tech) P('diagterm', x0, y1, 1, 1, 1); else P('filing', x0, y1, 1, 1, 1); };
  const parts = (P, xs, y, rot) => { for (const x of xs) P(carts ? 'shelf' : 'shelving', x, y, 1, 1, rot); };   // metal parts racks, not the kit's bookcases (r3)
  if (L === 1) return tidy('garage', 17, 11, [['front', 0, 0, 9, 2, 'floor'], ['parts', 10, 0, 16, 2, 'earth'], ['bay', 0, 3, 16, 10, 'earth']], ['h,6,3', 'h,14,3', 'v,10,1'], [4, 5], [...front(2, 8, 13), ...back(3, 12)], names, (P) => {
    office(P, 0, 0, 9, 2, 1, 0); P('tyres', 9, 2, 1, 1, 0); parts(P, [11, 12, 13, 15, 16], 2, 0); P('crate', 16, 0, 1, 1, 0); P('tyres', 10, 0, 1, 1, 0);
    const lifts = [[1, 5], [4, 5], [8, 5], [11, 5]]; lifts.forEach(([x, y], i) => P(i === (Math.floor(r() * 4)) ? 'carfloor' : 'carlift', x, y, 2, 3, 0));
    P('toolwall', 1, 10, 3, 1, 0); P('toolwall', 8, 10, 3, 1, 0); P('workbench', 5, 10, 2, 1, 0); extras(P, [[14, 6, 3], [14, 8, 3], [15, 4, 3]]); bike(P, 16, 8, 3); P('tyres', 0, 9, 1, 1, 1); P('barrel', 16, 10, 1, 1, 0); P('tyres', 12, 10, 1, 1, 0);
    if (cyber) { P('charger', 3, 8, 1, 1, 0); P('charger', 10, 8, 1, 1, 0); } });
  if (L === 2) return tidy('garage', 17, 11, [['bay', 0, 0, 6, 10, 'earth'], ['front', 7, 0, 10, 4, 'floor'], ['parts', 7, 5, 10, 10, 'earth'], ['wash', 11, 0, 16, 10, k === 'space' ? 'floor' : 'earth']], ['v,7,2', 'v,11,2', 'h,9,5', 'v,7,8', 'v,11,8'], [8, 9], [...front(1, 5, 12, 15), ...left(5), ...right(5)], names, (P) => {
    office(P, 7, 0, 10, 4, 8, 3, true); parts(P, [8, 9], 10, 0); P(carts ? 'shelf' : 'shelving', 10, 7, 1, 1, 3); P('crate', 10, 10, 1, 1, 0); P('tyres', 7, 6, 1, 1, 1);
    P(r() < .5 ? 'carlift' : 'carfloor', 1, 2, 2, 3, 0); P('carlift', 4, 2, 2, 3, 0); P('toolwall', 1, 10, 3, 1, 0); P('tyres', 6, 10, 1, 1, 0); P('tyres', 0, 7, 1, 1, 1); extras(P, [[5, 7, 0], [2, 7, 0], [4, 9, 0]]);
    P('carfloor', 13, 3, 2, 3, 0); P('drain', 12, 7, 3, 1, 0, { walk: 1 }); P('barrel', 11, 0, 1, 1, 0); P('barrel', 16, 0, 1, 1, 0); P('crate', 16, 10, 1, 1, 0); P(carts ? 'workbench' : 'compressor', 11, 9, 1, 1, 1); P('tub', 16, 7, 1, 1, 3); bike(P, 12, 7, 0); P('hosereel', 16, 5, 1, 1, 3);
    if (!carts) P('fuelpump', 15, 0, 1, 1, 2); if (cyber) P('charger', 15, 4, 1, 1, 3); });
  return tidy('garage', 17, 11, [['bay', 0, 0, 11, 10, 'earth'], ['front', 12, 0, 16, 4, 'floor'], ['parts', 12, 5, 16, 10, 'earth']], ['v,12,2', 'v,12,8'], [4, 5], [...front(9, 14), ...back(4)], names, (P) => {
    { const bays = [[1, 4], [5, 4], [9, 3]].map(([x, y], i) => [x, y, i === 2 ? 'carfloor' : 'carlift']); if (r() < .5) [bays[0][2], bays[2][2]] = ['carfloor', 'carlift'];   // which bays hold a lift, which stand empty or hold a car on the floor (QC panels: two lifts and three cars at every seed)
      const empty = Math.floor(r() * 3); bays.forEach(([x, y, t], i) => { if (i === empty && r() < .6) { P('crate', x, y + 1, 1, 1, 0); P('tyres', x + 1, y + 2, 1, 1, 0); } else P(t, x, y, 2, 3, 0); }); }
    P('toolwall', 1, 10, 3, 1, 0); P('toolwall', 5, 10, 3, 1, 0); P('tyres', 11, 10, 1, 1, 0); P('barrel', 0, 0, 1, 1, 0); P('tyres', 0, 2, 1, 1, 0); P('crate', 7, 0, 1, 1, 0); if (!carts || k === 'scrap') P('fuelpump', 10, 0, 1, 1, 2);   // a pump at the bay door (business panel r1)
    extras(P, [[9, 10, 0], [8, 8, 0], [4, 8, 0]]); if (cyber) { P('charger', 3, 3, 1, 1, 0); P('charger', 11, 5, 1, 1, 3); }
    office(P, 12, 0, 16, 4, 14, 3); for (const x of [13, 15]) P(carts ? 'shelf' : 'shelving', x, 10, 1, 1, 0); P('crate', 16, 10, 1, 1, 0); P('tyres', 16, 6, 1, 1, 0); bike(P, 13, 6, 1); P('barrel', 12, 5, 1, 1, 0); }); }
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
const SHOP_TOOL = { music: ['workbench', 2, 1, 'crate', 1, 1], enchanter: ['enchantbench', 2, 1, 'crystals', 1, 1], baker: ['oven', 2, 2, 'trough', 2, 1], chandler: ['dipframe', 2, 1, 'tub', 1, 1], lamps: ['workbench', 2, 1, 'crate', 1, 1], tailor: ['cuttingtable', 2, 1, 'rack', 1, 1], shoemaker: ['lastbench', 2, 1, 'stool', 1, 1], cutler: ['grindstone', 1, 1, 'bench', 2, 1], ironmonger: ['workbench', 2, 1, 'crate', 1, 1], apothecary: ['workbench', 2, 1, 'tub', 1, 1], jewels: ['workbench', 2, 1, 'chest', 1, 1], flowers: ['workbench', 2, 1, 'tub', 1, 1], toys: ['workbench', 2, 1, 'basket', 1, 1], books: ['workbench', 2, 1, 'crate', 1, 1], post: ['desk', 1, 1, 'crate', 1, 1], grocer: ['scales', 1, 1, 'barrel', 1, 1], butcher: ['table', 2, 1, 'tub', 1, 1] };
function tradeshop(o) { const g = o.trade, [tool, tw, th, more, mw, mh] = SHOP_TOOL[g] || SHOP_TOOL.grocer, r = vr(o.seed, 5179), flip = r() < .5, Wi = 12, m = (x, w = 1) => (flip ? Wi - x - w : x), dx = flip ? 6 : 5;   // the counter to the left or the right, by the seed
  return one('tradeshop', Wi, 9, [['shop', 0, 0, 11, 4, 'floor'], ...(flip ? [['stock', 0, 5, 3, 8, 'boards'], ['workroom', 4, 5, 11, 8, 'worn']] : [['workroom', 0, 5, 7, 8, 'worn'], ['stock', 8, 5, 11, 8, 'boards']])], [`h,${m(1)},5`, `v,${flip ? 4 : 8},6`], [dx], [...front(2, 9), ...left(3), ...right(3), ...back(5)],
    { shop: o.room || 'Shop', workroom: o.work || 'Work room', stock: 'Stockroom' }, (P) => {
      P('counter', m(1, 3), 2, 3, 1, 0, { goods: g }); P('stool', m(3), 3, 1, 1, 0, { keep: 1 }); if (g === 'music') { for (const x of [2, 6, 9]) P('instrumentwall', m(x, 2), 4, 2, 1, 0, { style: o.music, keep: 1 }); P('shelf', m(4), 4, 1, 1, 0, { goods: g }); } else for (const x of [2, 3, 4, 6, 7, 9, 10]) P('shelf', m(x), 4, 1, 1, 0, { goods: g });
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
const STATION = { forge: [['forge', 2, 2], ['anvil', 1, 1]], stove: [['stove', 2, 1], ['worktop', 1, 1]], workbench: [['workbench', 2, 1], ['crate', 1, 1]], loom: [['loom', 2, 2], ['sack', 1, 1]], still: [['distillery', 2, 1], ['barrel', 1, 1]], enchanting: [['enchantbench', 2, 1], ['crystals', 1, 1]], tannery: [['rack', 2, 1], ['vat', 1, 1]], dairy: [['cheesepress', 2, 1], ['churn', 1, 1]], smokehouse: [['smoker', 2, 1], ['worktop', 1, 1]] };
// what the older settings have in place of a piece they never made
const STAND_IN = { medieval: { saunabench: 'form', stove: 'hearth', worktop: 'cupboard', wardrobe: 'cupboard', till: 'desk', planter: 'candlestand' }, eastern: { worktop: 'cupboard', wardrobe: 'cupboard', till: 'desk', planter: 'candlestand', bookstack: 'press', teatable: 'table' } };   // an eastern library keeps its books in closed presses
/** Company workshop: a bay along the back wall for each station it has (those not bought yet stand empty). */
function workshop(o) { const own = Object.keys(STATION).filter((s) => (o.stations || []).includes(s));
  return one('workshop', 20, 12, [['works', 0, 0, 19, 7, 'floor'], ['store', 0, 8, 6, 11, 'boards'], ['bunks', 7, 8, 13, 11, 'floor'], ['wc', 14, 8, 19, 11, 'tiles']], ['h,5,8', 'h,8,8', 'h,18,8'], [9, 10], [...front(2, 5, 14, 17), ...left(3), ...right(3), ...back(10)],
    { works: 'Workshop', store: 'Materials', bunks: 'Crew quarters', wc: 'Washroom' }, (P) => {
      // the bays: along the back wall between the doors, then the two side walls
      const bays = [[1, 7], [10, 7], [14, 7], [1, 3], [12, 3], [16, 3], [2, 1, 2], [12, 1, 2], [17, 7]]; /* the tannery and the dairy (low pieces) along the front wall facing in, clear of the door; the tall smoker in the back corner */ own.forEach((s) => { const [x, y, rot = 0] = bays[Object.keys(STATION).indexOf(s)], [[a, aw, ah], [b]] = STATION[s]; P(a, x, y - ah + 1, aw, ah, rot); P(b, x + aw, y, 1, 1, rot); });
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
/** Sets a piece of `type` (sw by sh cells) against a wall of a floor's room, best rooms by `rank` first, where it blocks no
 *  door, stair or way through; with `clear` a chest or a bench gives way to it. `more` is laid on the piece. */
function fitAgainstWall(pl, F, type, sw, sh, clear, rank, more = {}) {
  const wcs = /wc|bath|latrine|stair/;
  const over = (p, x, y, w, h) => p.x < x + w && p.x + p.w > x && p.y < y + h && p.y + p.h > y;
  const was = new Set(reach(pl));
  for (const q of [...F.rooms].filter((r) => !r.open && !wcs.test(r.t)).sort((a, b) => rank(a) - rank(b))) {
    // the back wall first, then the sides
    const at = []; for (let x = q.x0; x + sw - 1 <= q.x1; x++) at.push([x, q.y1 - sh + 1, sw, sh, 0]); for (let y = q.y0; y + sw - 1 <= q.y1; y++) at.push([q.x0, y, sh, sw, 1], [q.x1 - sh + 1, y, sh, sw, 3]);
    for (const [x, y, w, h, rot] of at) { const under = F.props.filter((p) => !p.walk && over(p, x, y, w, h)); if (under.length && !(clear && under.every((p) => SPARE.has(p.type) && !p.fixed))) continue;
      let ok = true; for (let i = 0; i < w && ok; i++) for (let j = 0; j < h && ok; j++) ok = F.rooms.find((r) => x + i >= r.x0 && x + i <= r.x1 && y + j >= r.y0 && y + j <= r.y1) === q; if (!ok) continue;
      if (F.doors.some((d) => { const v = d.e[0] === 'v', cs = v ? [[d.x - 1, d.y], [d.x, d.y]] : [[d.x, d.y - 1], [d.x, d.y]]; return cs.some(([a, b]) => a >= x && a < x + w && b >= y && b < y + h); })) continue;
      const c = [...((F.stair && F.stair.block) || []), ...((F.stair && F.stair.need) || []), ...((F.stair && F.stair.nbs) || [])]; if (c.some(([a, b]) => a >= x && a < x + w && b >= y && b < y + h)) continue;
      const keep = F.props; F.props = [...keep.filter((p) => !under.includes(p)), { type, room: q.id, x, y, w, h, rot, comp: [], ...(type === 'hearth' ? { cook: 1 } : {}), ...more }]; if (reach(pl).some((e) => !was.has(e))) { F.props = keep; continue; } return true; } }
  return false;
}
export function fitStations(pl, stations, kit = null) {
  const floors = (pl?.floors || []).filter((F) => F.f >= 0).sort((a, b) => a.f - b.f);
  const rank = (q) => (/work|shop|store|stock|goods|kitchen|back/.test(q.t) ? 0 : /hall|great|common|parlour|living/.test(q.t) ? 1 : 2);
  const put = (F, type, sw, sh, clear) => fitAgainstWall(pl, F, type, sw, sh, clear, rank);
  for (const s of stations || []) { const [t0, sw, sh] = STATION[s]?.[0] ?? [], type = STAND_IN[kit || 'medieval']?.[t0] ?? t0; if (!type || floors.some((F) => F.props.some((p) => p.type === type || s === 'stove' && /hearth|stove/.test(p.type)))) continue;
    for (const clear of [false, true]) { if (floors.some((F) => put(F, type, sw, sh, clear) || sh > 1 && put(F, type, sw, 1, clear))) break; } }
  return pl;
}

/** The pieces a building's captives are drawn in (held.ts): a cage with a creature standing in it, specimen jars, a
 *  dissection slab, a cell or wall chains for a held person; each in the room most like a store, a cell block or a lab's
 *  back room, against a wall where it blocks no way through. */
const HELD_PIECE = { cage: ['heldcage', 1, 1], tank: ['heldtank', 1, 1], slab: ['heldslab', 2, 1], cell: ['heldcell', 2, 2], chains: ['heldchains', 1, 1] };
export function fitHeld(pl, held, kit = null) {
  const floors = (pl?.floors || []).filter((F) => F.f >= 0).sort((a, b) => a.f - b.f);
  const rank = (q) => (/cold|contain|specimen|cell|vault|strong|cellar|lock/.test(q.t) ? 0 : /lab|store|stock|back|work|bunk/.test(q.t) ? 1 : /hall|great|common|parlour|living|shop|front/.test(q.t) ? 3 : 2);
  for (const h of held || []) { const [type, sw, sh] = HELD_PIECE[h.hold] ?? []; if (!type) continue;
    const n = h.hold === 'tank' ? Math.min(3, h.count || 1) : h.hold === 'cage' ? Math.min(3, h.count || 1) : 1;
    for (let k = 0; k < n; k++) { const more = { what: h.what, kind: h.kind, held: 1, fixed: 1, seed: k + 1, ...(h.person ? { who: h.what } : {}), kit };
      // (the ground floor first, a chest or bench moved aside for it, before a floor upstairs)
      floors.some((F) => [false, true].some((clear) => fitAgainstWall(pl, F, type, sw, sh, clear, rank, more) || (sh > 1 && fitAgainstWall(pl, F, type, sw, 1, clear, rank, more)))); } }
  return pl;
}

// ---------------------------------------------------------------- what a company's business needs that no town plan had (business plan asset step, 2027-01-01)
/** Which of a trade's floor plans a seed draws: seeds 1, 2, 3 are the three plans, and vary() mirrors every other seed, so
 *  neighbouring seeds (and two buildings of one trade) don't come out the same room (business panel r1 2027-01-01). */
const tidy = (kind, Wi, Di, rs, inner, st, windows, names, fill) => one(kind, Wi, Di, rs, inner, st, windows, names, fill, { tidy: 1 });
const layOf = (seed, n = 3) => (((seed || 1) - 1) % n + n) % n;
/** A gym (the modern company's "Gym and spa"): the front desk and juice bar, a sauna and two changing rooms, the training
 *  floor with a row of running machines, bikes and rowers, a free-weights corner on rubber, bags and mats. Cyber adds a VR
 *  pod, a limb-calibration chair and a fight ring. Three plans. */
function gym(o) { const k = o.kit, r = vr(o.seed, 6113), wide = r() < .5, L = layOf(o.seed), cy = k === 'cyber';
  const names = { reception: o.room || 'Reception', sauna: 'Sauna', changing: 'Changing room', hall: 'Training floor' };
  const cardio = (P, x, y, vert) => { const row = wide ? ['treadmill', 'treadmill', 'treadmill', 'bike', 'bike', 'rower', 'rower'] : ['treadmill', 'treadmill', 'bike', 'bike', 'bike', 'rower']; row.forEach((t, i) => vert ? P(t, x, y + i, t === 'bike' ? 1 : 2, 1, 1) : P(t, x + i, y, 1, t === 'bike' ? 1 : 2, 0)); };
  const weights = (P, x, y) => { P('gymfloor', x, y, 7, 5, 0, { walk: 1 }); P('mirrorwall', x, y + 4, 4, 1, 0, { walk: 1 }); P('dumbbells', x + 1, y + 3, 3, 1, 0); P('squatrack', x + 5, y + 3, 2, 2, 0); P('weightbench', x, y, 1, 2, 2); P('weightbench', x + 3, y, 1, 2, 2); if (r() < .6) P('squatrack', x + 5, y, 2, 2, 3); else P('weights', x + 5, y, 2, 1, 3); };
  const mats = (P, x, y) => { P('gymfloor', x, y, 6, 4, 0, { walk: 1 }); for (const yy of [y, y + 2]) P('punchbag', x, yy, 1, 1, 1); for (const xx of [x + 2, x + 3, x + 4]) if (xx < x + 4 || r() < .5) P('yogamat', xx, y + 1, 1, 2, 0, { walk: 1 }); P('kettlebells', x + 2, y + 3, 3, 1, 0); };
  const cyberKit = (P, x, y, mx = x + 3, my = y - 1) => { if (!cy) return; P('capsule', x, y, 1, 2, 0); P('ripperchair', x + 1, y, 1, 2, 0); P('mats', mx, my, 3, 3, 0, { walk: 1 }); };
  const desk = (P, x0) => { P('till', x0, 1, 2, 1, 1); P('coffeebar', x0 + 6, 0, 1, 2, 3); P('stool', x0 + 5, 1, 1, 1, 1); P('stool', x0 + 5, 2, 1, 1, 1); P('planter', x0, 0, 1, 1, 0); P('settle', x0 + 1, 3, 2, 1, 0); };
  const change = (P, x0, y0, w, h) => { P('lockers', x0, y0 + 1, 1, 2, 1); P('form', x0 + 1, y0 + 1, 1, 2, 1);   /* r6: lockers face in from a side wall (their backs on the street wall read as a black slab) */ P('shower', x0 + w - 1, y0 + h - 1, 1, 1, 3); };
  if (L === 1) return tidy('gym', 18, 14, [['reception', 0, 0, 6, 3, 'tiles'], ['changing', 7, 0, 9, 3, 'tiles'], ['changing', 10, 0, 12, 3, 'tiles'], ['sauna', 13, 0, 17, 3, 'boards'], ['hall', 0, 4, 17, 13, 'floor']], ['h,4,4', 'h,8,4', 'h,11,4', 'h,15,4'], [3], [...front(1, 5, 9, 13, 16), ...left(7, 11), ...right(7, 11)], names, (P) => {
    desk(P, 0); change(P, 7, 0, 3, 4); change(P, 10, 0, 3, 4); P('sweatbench', 13, 0, 5, 1, 2); P('sweatbench', 17, 2, 1, 2, 3); P('bucket', 13, 3, 1, 1, 0); P('stoneheater', 14, 3, 1, 1, 0);
    cardio(P, 0, 6, true); weights(P, 9, 9); mats(P, 3, 10); cyberKit(P, 11, 5); if (!cy) { P('bike', 17, 5, 1, 1, 3); P('bike', 17, 6, 1, 1, 3); } P('planter', 17, 13, 1, 1, 0); P('bin', 8, 13, 1, 1, 0); });
  if (L === 2) return tidy('gym', 18, 14, [['reception', 0, 0, 6, 3, 'tiles'], ['changing', 0, 4, 6, 7, 'tiles'], ['changing', 0, 8, 6, 10, 'tiles'], ['sauna', 0, 11, 6, 13, 'boards'], ['hall', 7, 0, 17, 13, 'floor']], ['v,7,2', 'v,7,6', 'v,7,9', 'v,7,12'], [3], [...front(1, 5, 9, 13, 16), ...left(5, 9, 12), ...right(7, 11)], names, (P) => {
    desk(P, 0); change(P, 0, 4, 3, 4); change(P, 0, 8, 3, 3); P('sweatbench', 0, 13, 5, 1, 0); P('sweatbench', 0, 11, 1, 2, 1); P('bucket', 5, 11, 1, 1, 0); P('stoneheater', 2, 11, 1, 1, 0);
    cardio(P, 8, 0, false); weights(P, 11, 9); mats(P, 8, 4); cyberKit(P, 14, 3, 14, 5); if (!cy) P('kettlebells', 15, 5, 2, 1, 3); P('planter', 17, 2, 1, 1, 0); P('bin', 8, 13, 1, 1, 0); });
  return tidy('gym', 18, 14, [['reception', 0, 0, 6, 3, 'tiles'], ['sauna', 7, 0, 11, 3, 'boards'], ['changing', 12, 0, 14, 3, 'tiles'], ['changing', 15, 0, 17, 3, 'tiles'], ['hall', 0, 4, 17, 13, 'floor']], ['h,4,4', 'h,9,4', 'h,13,4', 'h,16,4'], [3], [...front(1, 5, 9, 13, 16), ...left(7, 11), ...right(7, 11)], names, (P) => {
    desk(P, 0); P('sweatbench', 7, 0, 5, 1, 2); P('sweatbench', 7, 2, 1, 1, 1); P('bucket', 11, 3, 1, 1, 0); P('stoneheater', 10, 3, 1, 1, 0); change(P, 12, 0, 3, 4); change(P, 15, 0, 3, 4);
    // r4: a boxing gym, not the same building as plan 1: the ring on the right, the cardio row along the back wall in sight of the door, bags and free weights by the entrance
    P('boxring', 11, 7, 5, 5, 0, { keep: 1 }); cardio(P, 1, 12, false); mats(P, 0, 5); P('dumbbells', 7, 5, 3, 1, 0); P('weightbench', 7, 7, 1, 2, 0); P('weightbench', 9, 7, 1, 2, 0); P('squatrack', 8, 10, 2, 2, 0); P('punchbag', 17, 5, 1, 1, 3); P('punchbag', 17, 13, 1, 1, 3);
    if (cy) { P('capsule', 16, 8, 1, 2, 3); P('ripperchair', 16, 10, 1, 2, 3); } P('planter', 10, 13, 1, 1, 0); P('bin', 0, 9, 1, 1, 0); }); }
/** A livery stable (a post station in the east, a caravan yard in the wastes): a row of stalls, the tack and hay, the ostler's
 *  room, and along the aisle a trough, feed bins and the cart by the wide door. Three plans. */
function stable(o) { const k = o.kit, r = vr(o.seed, 6131), L = layOf(o.seed), coats = ['bay', 'bay', 'chestnut', 'black', 'grey'], east = k === 'eastern', bin = 'barrel';   /* feed barrels */
  const names = { office: east ? 'Post office' : "Ostler's room", tack: 'Tack and hay', aisle: east ? 'Post stables' : k === 'scrap' ? 'Pens' : 'Stables', bay: 'Cart bay' };
  const stalls = (P, x0, x1, y, rot = 0) => { for (let x = x0; x <= x1; x++) P('horsestall', x, y, 1, 2, rot, r() < .65 ? { horse: coats[Math.floor(r() * coats.length)] } : {}); };
  const office = (P, x0, y0) => { P('bed', x0, y0, 1, 2, 1); P('desk', x0 + 3, y0 + 3, 1, 1, 0); P('chair', x0 + 3, y0 + 2, 1, 1, 2); P('chest', x0 + 1, y0 + 3, 1, 1, 0); P('candlestand', x0 + 4, y0, 1, 1, 0); if (east) P('board', x0 + 2, y0, 1, 1, 2); };
  const tack = (P, x0, y0, w, h) => { for (let y = y0; y < y0 + h - 1; y += 2) P('rack', x0, y, 1, 2, 1); P(k === 'scrap' ? 'tyres' : 'hay', x0 + w - 2, y0 + h - 2, 2, 2, 0); P('sack', x0 + 2, y0 + h - 1, 1, 1, 0); P('chest', x0 + w - 1, y0, 1, 1, 3); if (east) P('armsrack', x0 + 2, y0, 1, 1, 2); };
  const farrier = (P, x, y) => { P('anvil', x, y, 1, 1, 0); P('tub', x + 1, y, 1, 1, 0); };
  if (L === 1) return tidy('stable', 18, 9, [['office', 0, 0, 4, 3, 'floor'], ['bay', 5, 0, 13, 3, 'earth'], ['tack', 14, 0, 17, 3, 'boards'], ['aisle', 0, 4, 17, 8, 'earth']], ['v,5,1', 'v,14,1', 'h,9,4', 'h,10,4'], [11, 12], [...front(2, 15), ...left(2, 6), ...right(2, 6), ...back(2, 15)], names, (P) => {
    office(P, 0, 0); P(r() < .6 ? 'openwagon' : 'wagon', 6, 0, 2, 3, 0); P('mountblock', 13, 3, 1, 1, 0); P(bin, 9, 0, 1, 1, 2); P(bin, 10, 0, 1, 1, 2);
    P('rack', 14, 2, 1, 2, 1); P(k === 'scrap' ? 'tyres' : 'hay', 16, 2, 2, 2, 0); P('chest', 17, 0, 1, 1, 3);
    stalls(P, 0, 17, 7); P('trough', 0, 4, 2, 1, 2); P('trough', 15, 4, 2, 1, 2); P('bucket', 4, 5, 1, 1, 0); if (r() < .5) farrier(P, 12, 5); else P(k === 'scrap' ? 'tyres' : 'hay', 12, 5, 2, 1, 0); });
  if (L === 2) return tidy('stable', 18, 9, [['office', 13, 0, 17, 3, 'floor'], ['tack', 13, 4, 17, 8, 'boards'], ['aisle', 0, 0, 12, 8, 'earth']], ['v,13,2', 'v,13,6'], [11, 12], [...front(15), ...left(2), ...right(2), ...back(2, 15)], names, (P) => {
    stalls(P, 2, 12, 7); for (let y = 1; y <= 5; y++) P('horsestall', 0, y, 2, 1, 1, r() < .6 ? { horse: coats[Math.floor(r() * coats.length)] } : {});
    P(r() < .6 ? 'openwagon' : 'cart', 11, 3, 2, 3, 0); P('trough', 3, 0, 2, 1, 2);   /* the cart against the wall, out of the aisle (business panel r2) */ P(bin, 5, 0, 1, 1, 2); P(bin, 6, 0, 1, 1, 2); P('bucket', 10, 5, 1, 1, 0); if (r() < .6) farrier(P, 4, 5);
    P('bed', 17, 0, 1, 2, 3); P('desk', 14, 3, 1, 1, 0); P('chair', 14, 2, 1, 1, 2); P('chest', 16, 3, 1, 1, 0); P('candlestand', 13, 0, 1, 1, 0); if (east) P('board', 15, 0, 1, 1, 2);
    for (const y of [4, 6]) P('rack', 17, y, 1, 2, 3); P(k === 'scrap' ? 'tyres' : 'hay', 13, 7, 2, 2, 0); P('sack', 15, 8, 1, 1, 0); });
  return tidy('stable', 18, 9, [['office', 0, 0, 4, 3, 'floor'], ['tack', 0, 4, 4, 8, 'boards'], ['aisle', 5, 0, 17, 8, 'earth']], ['v,5,2', 'v,5,6'], [11, 12], [...front(2), ...left(2), ...right(2), ...back(2, 15)], names, (P) => {
    stalls(P, 5, 16, 7); P('trough', 14, 0, 2, 1, 2); P(bin, 6, 0, 1, 1, 2); P(bin, 7, 0, 1, 1, 2); P('mountblock', 9, 0, 1, 1, 0); P(k === 'scrap' ? 'tyres' : 'hay', 16, 0, 2, 2, 0);
    P(r() < .6 ? 'openwagon' : 'cart', 16, 2, 2, 3, 0); P('tub', 6, 5, 1, 1, 0); P('bucket', 12, 5, 1, 1, 0); if (r() < .5) farrier(P, 14, 4);
    office(P, 0, 0); tack(P, 0, 4, 5, 5); }); }
/** A smithy (a machine shop after the old days): the forge with its bellows, anvil and quench tub, the grindstone and iron
 *  rack; a shop with its goods at the street; the smith's room. After the old days: lathes, a drill press, a welding bench, a
 *  parts counter, and the back room is a store. Three plans. */
function smithy(o) { const k = o.kit, machine = powered(k), r = vr(o.seed, 6151), L = layOf(o.seed), farrier = !machine && r() < .6;
  const names = { shop: machine ? 'Parts counter' : 'Shop', forge: machine ? 'Machine shop' : 'Forge', back: machine ? 'Stores' : "Smith's room", store: machine ? 'Stores' : 'Coal store' };
  const goods = machine ? 'ironmonger' : 'smith';
  const room = (P, x0, y0, x1, y1) => { if (machine) { P(machine ? 'shelving' : o.kit === 'eastern' ? 'armsrack' : 'shelf', x0, y1, 1, 1, 1, { goods }); P('crate', x1, y1, 1, 1, 0); P('barrel', x1, y0, 1, 1, 3); P('crate', x0 + 1, y1, 1, 1, 0); P('cupboard', x1, y0 + 2, 1, 1, 3); } else { P('bed', x1, y1 - 1, 1, 2, 0); P('chest', x0, y1, 1, 1, 0); P(machine ? 'shelving' : o.kit === 'eastern' ? 'armsrack' : 'shelf', x0, y0, 1, 1, 1); P('candlestand', x1, y0, 1, 1, 3); } };
  const forge = (P, x, y, rot) => { P('forge', x, y, 2, 2, rot); };
  if (L === 1) return tidy('smithy', 16, 11, [['shop', 0, 0, 9, 3, 'floor'], ['back', 10, 0, 15, 3, 'boards'], ['forge', 0, 4, 15, 10, machine ? (o.period === 'twenties' ? 'boards' : 'earth') : 'earth']], ['h,4,4', 'h,12,4'], [6, 7], [...front(2, 12), ...left(6), ...right(6), ...back(5, 10)], names, (P) => {
    P('counter', 2, 2, 3, 1, 0, { goods }); P('stool', 3, 3, 1, 1, 0); P(machine ? 'cupboard' : 'armsrack', 0, 0, 1, 1, 1); P(machine ? 'toolwall' : 'weaponwall', 0, 1, 1, 2, 1); for (const x of [8, 9]) P(machine ? 'shelving' : o.kit === 'eastern' ? 'armsrack' : 'shelf', x, 3, 1, 1, 0, { goods }); P(machine ? 'workbench' : 'table', 8, 0, 2, 1, 2, { goods: 'ironmonger' });
    room(P, 10, 0, 15, 3); forge(P, 14, 6, 3); P('tub', machine ? 13 : 13, machine ? 9 : 8, 1, 1, 0); P('grindstone', 1, 10, 1, 1, 0); P('ironrack', 3, 10, 2, 1, 0);
    if (machine) { P('welder', 0, 8, 1, 1, 1); P('lathe', 2, 6, 2, 1, 0); P('lathe', 2, 8, 2, 1, 0); P('stampress', 6, 6, 2, 2, 0); P('workbench', 9, 10, 2, 1, 0); P('hoist', 10, 6, 2, 2, 0); P('toolwall', 6, 10, 3, 1, 0); P('barrel', 15, 10, 1, 1, 3); P('crate', 0, 5, 1, 1, 1); }
    else { P('anvil', 12, 7, 1, 1, 0); P('bellows', 15, 8, 1, 1, 3); P('charcoal', 14, 4, 2, 2, 0); P('workbench', 6, 10, 2, 1, 0); P('toolwall', 9, 10, 3, 1, 0); P('choppingblock', 10, 7, 1, 1, 0); P('anvil', 11, 6, 1, 1, 0); P('ironrack', 5, 5, 2, 1, 2); P('crate', 2, 5, 1, 1, 0); if (farrier) { P('trough', 0, 5, 1, 2, 1); P('woodpile', 0, 8, 1, 1, 1); P('tub', 3, 8, 1, 1, 0); } else P('woodpile', 0, 5, 1, 1, 1); P('bucket', 12, 9, 1, 1, 0); } });   // the striker's anvil beside the smith's, both by the forge mouth (business panel r2)
  if (L === 2) return tidy('smithy', 16, 11, [['back', 0, 0, 3, 4, 'boards'], ['shop', 4, 0, 15, 2, 'floor'], ['store', 0, 5, 3, 10, 'earth'], ['forge', 4, 3, 15, 10, machine ? (o.period === 'twenties' ? 'boards' : 'earth') : 'earth']], ['v,4,1', 'h,11,3', 'v,4,8', 'h,1,5'], [6, 7], [...front(1, 12), ...left(7), ...right(6), ...back(9)], names, (P) => {
    P('counter', 12, 1, 3, 1, 0, { goods }); P('stool', 13, 0, 1, 1, 2); for (const x of [8, 9]) P(machine ? 'shelving' : o.kit === 'eastern' ? 'armsrack' : 'shelf', x, 2, 1, 1, 0, { goods }); P(machine ? 'toolwall' : 'weaponwall', 4, 2, 2, 1, 0); P(machine ? 'cupboard' : 'armsrack', 15, 2, 1, 1, 3); P(machine ? 'workbench' : 'table', 9, 0, 2, 1, 2, { goods: 'ironmonger' });
    room(P, 0, 0, 3, 4); forge(P, 8, 9, 0); P('tub', 7, 7, 1, 1, 0); P('grindstone', 14, 10, 1, 1, 0); P('ironrack', 12, 10, 2, 1, 0); P('workbench', 15, 5, 1, 2, 3); P('toolwall', 4, 4, 1, 3, 1);
    if (machine) { P('welder', 15, 9, 1, 1, 3); P('lathe', 11, 5, 2, 1, 0); P('lathe', 11, 7, 2, 1, 0); P('stampress', 5, 8, 2, 2, 0); P('crate', 0, 10, 1, 1, 0); P('hoist', 8, 5, 2, 2, 0); P('crate', 0, 9, 1, 1, 1); P('barrel', 3, 10, 1, 1, 0); P(machine ? 'shelving' : o.kit === 'eastern' ? 'armsrack' : 'shelf', 0, 6, 1, 1, 1, { goods }); }
    else { P('anvil', 9, 7, 1, 1, 0); P('bellows', 10, 10, 1, 1, 0); P('charcoal', 0, 9, 2, 2, 0); P('woodpile', 2, 10, 1, 1, 0); P('barrel', 0, 6, 1, 1, 1); P('crate', 3, 6, 1, 1, 3); P('choppingblock', 12, 6, 1, 1, 0); if (farrier) { P('trough', 5, 5, 2, 1, 0); P('anvil', 6, 7, 1, 1, 0); } P('bucket', 7, 9, 1, 1, 0); } });
  return tidy('smithy', 16, 11, [['shop', 0, 0, 15, 2, 'floor'], ['forge', 0, 3, 11, 10, machine ? (o.period === 'twenties' ? 'boards' : 'earth') : 'earth'], ['back', 12, 3, 15, 10, 'boards']], ['h,2,3', 'h,9,3', 'v,12,6'], [6, 7], [...front(2, 12), ...left(6), ...right(6), ...back(5)], names, (P) => {
    P('counter', 1, 1, 3, 1, 0, { goods }); P('stool', 2, 0, 1, 1, 2); P(machine ? 'toolwall' : 'weaponwall', 11, 2, 2, 1, 0); P(machine ? 'cupboard' : 'armsrack', 15, 0, 1, 1, 3); P(machine ? 'workbench' : 'table', 12, 0, 2, 1, 2, { goods: 'ironmonger' }); for (const x of [4, 5]) P(machine ? 'shelving' : o.kit === 'eastern' ? 'armsrack' : 'shelf', x, 2, 1, 1, 0, { goods }); P('chest', 0, 0, 1, 1, 1); P('barrel', 14, 2, 1, 1, 0);
    forge(P, 1, 9, 0); if (k !== 'space') P('anvil', 3, 7, 1, 1, 0); P('tub', 0, 7, 1, 1, 1); P('grindstone', 7, 10, 1, 1, 0); P('ironrack', 9, 10, 2, 1, 0); P('bucket', 2, 7, 1, 1, 0); P('toolwall', 3, 3, 3, 1, 2);
    if (machine) { P('welder', 11, 8, 1, 1, 3); P('lathe', 5, 5, 2, 1, 0); P('lathe', 5, 7, 2, 1, 0); P('workbench', 9, 5, 2, 1, 2); P('stampress', 9, 7, 2, 2, 0); P('barrel', 4, 10, 1, 1, 0); P('hoist', 7, 7, 2, 2, 0); P('crate', 5, 10, 1, 1, 0); }
    else { P('bellows', 0, 9, 1, 1, 1); P('charcoal', 4, 9, 2, 2, 0); P('workbench', 8, 5, 2, 1, 2); P('woodpile', 11, 4, 1, 1, 3); P('anvil', 5, 6, 1, 1, 0); P('choppingblock', 6, 7, 1, 1, 0); if (farrier) { P('trough', 9, 7, 2, 1, 0); P('anvil', 10, 8, 1, 1, 0); } }
    room(P, 12, 3, 15, 10); }); }
/** A bathhouse: the front room with its pegs and the keeper's counter, the great bath shared by all (owner 2027-01-01: one big
 *  bath, not a row of tubs), a sweating room and the furnace. The east rests after the bath with tea on couches; a station's
 *  baths are a soak pool with loungers, steam pods and a plant room; the 1920s keeps its barber. Three plans. */
function baths(o) { const own = o.bought ? new Set(o.bought) : null, has = (room) => !own || own.has(room), two = own ? own.has('second') || own.has('split') : true;   // a company's bathhouse shows the bath rooms it bought (game-business-baths.ts); a town's has them all
  const k = o.kit, r = vr(o.seed, 6197), tw = k === 'twenties' || o.barber, L = layOf(o.seed), sp = k === 'space', east = k === 'eastern', wet = !k || k === 'medieval' ? 'slate' : 'tiles';   /* r5: stone flags, the fantasy tile read as a rug */
  const names = { entry: tw ? 'Barber and baths' : east ? 'Tea and rest room' : sp ? 'Lounge' : 'Changing room', furnace: sp ? 'Plant room' : k === 'scrap' ? 'Fire room' : 'Furnace room', bathhall: sp ? 'Soak pool' : k === 'scrap' ? 'Wash house' : 'Great bath', sweat: sp ? 'Steam room' : 'Sweating room' };
  const entry = (P, x0, y0, x1, y1) => { const free = []; for (let x = x0 + 1; x < x1; x++) if (x !== 4 && x !== 5) free.push(x); const pairs = []; for (let i = 0; i + 1 < free.length; i++) if (free[i + 1] === free[i] + 1) { pairs.push(free[i]); i++; }
    for (let y = y0; y < Math.min(y1, y0 + 3); y++) P(k === 'scrap' ? 'crate' : sp ? 'lockers' : 'cupboard', x0, y, 1, 1, 1); P('candlestand', x1, y0, 1, 1, 3);
    const [c, a2, b2] = [pairs[pairs.length - 1], pairs[0], pairs[1]]; P('counter', c, y0 + 1, 2, 1, 2); P('stool', c, y0, 1, 1, 0);
    if (tw) { for (const x of [a2, b2]) if (x != null && x !== c) { P('mirrorstation', x, y0, 2, 1, 2); P('barberchair', x, y0 + 1, 1, 1, 2); P('barberchair', x + 1, y0 + 1, 1, 1, 2); } P('shoeshine', x1, y1 - 1, 1, 1, 3); P('hatstand', x1, y1, 1, 1, 3); }   // two chairs at each mirror, a shoeshine stand, a hat stand (business panel r2)
    else if (east) { for (const x of [a2, b2]) if (x != null && x !== c) { P('settle', x, y0, 2, 1, 2); P('teatable', x, y0 + 1, 2, 1, 0); } }
    else if (sp) { if (a2 !== c) P('massagebed', a2, y0, 1, 2, 2); if (b2 != null && b2 !== c) P('planter', b2, y0, 1, 1, 0); }
    else if (a2 !== c) P('form', a2, y0 + 1, 2, 1, 0); };
  // the bath changes by plan (business panel r2: one pool in one place): the great pool; a hot and a warm pool side by
  // side; a long pool set to the back of the hall with benches in front of it. Each bath is small, medium or large as the
  // owner built it (owner 2027-01-02: "Pick a size per bath"); separate baths are two walled rooms, each for men, women or
  // everyone (owner 2027-01-02: the screen between them looked sloppy).
  const sc = own?.has('scented') ? { scented: 1 } : {}, split = !!own?.has('split'), sizeOf = (pool) => ({ small: 'small', large: 'large' })[o.sizes?.[pool]] || 'medium';
  const forOf = (pool) => (['men', 'women', 'mixed'].includes(o.bathFor?.[pool]) ? o.bathFor[pool] : pool === 'main' ? 'men' : 'women');
  const WEIGHT = { small: 3, medium: 4, large: 5 }, DEEP = { small: 3, medium: 4, large: 5 };
  // pools side by side in one hall: widths share the room by size; `base`: a medium pool's width when it stands alone
  const lay = (P, x, y, room, base, deepest) => { const pools = two ? ['main', 'second'] : ['main'], sizes = pools.map(sizeOf);
    let ws = pools.length === 1 ? [Math.min(room, sizes[0] === 'small' ? base - 2 : sizes[0] === 'large' ? base + 2 : base)] : (() => { const all = WEIGHT[sizes[0]] + WEIGHT[sizes[1]], fit = room - 1; let a = Math.max(2, Math.round(fit * WEIGHT[sizes[0]] / all)), b = Math.max(2, fit - a); if (WEIGHT[sizes[0]] === WEIGHT[sizes[1]]) { a = Math.floor(fit / 2); b = a; } if (sizes.every((q) => q !== 'large')) { a = Math.min(a, sizes[0] === 'small' ? 3 : 4); b = Math.min(b, sizes[1] === 'small' ? 3 : 4); } return [a, b]; })();
    ws = ws.map((w) => Math.max(2, w)); let cx = x; const out = [];
    pools.forEach((pool, n) => { const d = Math.min(deepest, DEEP[sizes[n]]); P('pool', cx, typeof y === 'function' ? y(d) : y, ws[n], d, 0, pool === 'main' ? sc : {}); out.push([cx, ws[n], d]); cx += ws[n] + 1; });
    return out; };
  const pool = (P, x0, y0, x1, y1) => { if (L === 1) { const got = lay(P, x0 + 1, y0 + 2, x1 - x0, 4, 5), d = Math.max(...got.map((g) => g[2])); if (y0 + 3 + d <= y1) { P('form', x0 + 1, y0 + 3 + d, 3, 1, 0); P('form', x0 + 6, y0 + 3 + d, 3, 1, 0); } if (!sp) { P('bucket', x0, y0 + 2, 1, 1, 1); P('washstand', x0, y1, 1, 1, 1); } else P('planter', x0, y1, 1, 1, 0); P('candlestand', x1, y1, 1, 1, 3); return; }
    if (L === 2) { const pw = x1 - x0 - 2; lay(P, x0 + 2, (d) => y1 - d, pw, pw, 5); const py = y1 - 4; if (sp) { P('lounger', x0 + 2, py - 3, 1, 2, 2); P('lounger', x0 + 4, py - 3, 1, 2, 2); P('lounger', x0 + 6, py - 3, 1, 2, 2); } else { P('form', x0 + 2, py - 2, 3, 1, 2); P('form', x0 + 6, py - 2, 3, 1, 2); P('bucket', x0, py, 1, 1, 1); P('bucket', x0, py + 2, 1, 1, 1); } P('candlestand', x1, y0, 1, 1, 3); return; }
    const pw = Math.min(7, x1 - x0 - 3) - (r() < .5 ? 0 : 1), px = x0 + Math.floor((x1 - x0 + 1 - pw) / 2), py = y0 + 2; const got = lay(P, two ? x0 + 1 : px, py, two ? x1 - x0 - 1 : x1 - x0 - 2, pw, 5), d = Math.max(...got.map((g) => g[2]));
    if (sp) { P('lounger', px, py + d, 1, 2, 0); P('lounger', px + 2, py + d, 1, 2, 0); if (pw > 5) P('lounger', px + pw - 1, py + d, 1, 2, 0); } else if (py + d + 1 <= y1) { P('form', px, py + d + 1, 3, 1, 0); if (r() < .6) P('form', px + pw - 3, py + d + 1, 3, 1, 0); }
    if (!sp) { P('bucket', x0, py, 1, 1, 1); P('bucket', x0, py + 2, 1, 1, 1); P('washstand', x0, y1, 1, 1, 1); } else P('planter', x0, y1, 1, 1, 0); P('candlestand', x1, y1, 1, 1, 3); };
  // a walled bath room of its own: one pool sized as built, a bench, a bucket and a lamp; `pool`: main or second
  const room = (P, x0, y0, x1, y1, which) => { const w = x1 - x0 + 1, size = sizeOf(which), pw = Math.max(2, Math.min(w - 1, size === 'small' ? w - 3 : size === 'large' ? w - 1 : w - 2)), d = Math.min(y1 - y0 - 2, DEEP[size] + (size === 'large' ? 1 : 0));
    const ax = which === 'main' ? Math.max(x0 + 1, x1 - pw) : x0 + (w - pw > 1 ? 1 : 0);
    P('pool', ax, y0 + 2, pw, d, 0, { ...(which === 'main' ? sc : {}), for: forOf(which) });
    if (y0 + 3 + d <= y1) P(sp ? 'lounger' : 'form', ax, y0 + 3 + d, Math.min(3, pw), sp ? 2 : 1, 0);
    // the side walk stays clear from the door to the far end (a lamp or bucket there cut bathers off from the pool)
    const side = which === 'main' ? x0 : x1, far = which === 'main' ? x1 : x0; if (!sp) P('washstand', side, y1, 1, 1, which === 'main' ? 1 : 3); else P('planter', side, y1, 1, 1, 0);
    P('candlestand', far, y0, 1, 1, which === 'main' ? 3 : 1); if (!sp && ax + pw <= far) P('bucket', far, y0 + 2, 1, 1, which === 'main' ? 3 : 1); };
  const FOR = { men: "Men's bath", women: "Women's bath", mixed: 'Mixed bath' };
  if (split) { names.bathA = FOR[forOf('main')]; names.bathB = FOR[forOf('second')]; }
  // the bath hall, or with separate baths the two bath rooms side by side: [rooms, doors from the entry, fill]
  const hall = (x0, y0, x1, y1, doorsIn) => { if (!split) return [[['bathhall', x0, y0, x1, y1, wet]], doorsIn.all, (P) => pool(P, x0, y0, x1, y1)];
    const m = x0 + Math.floor((x1 - x0 + 1) / 2) - 1; return [[['bathA', x0, y0, m, y1, wet], ['bathB', m + 1, y0, x1, y1, wet]], doorsIn.split || [`h,${x0 + 2},${y0}`, `h,${Math.min(x1 - 1, m + 3)},${y0}`], (P) => { room(P, x0, y0, m, y1, 'main'); room(P, m + 1, y0, x1, y1, 'second'); }]; };
  const sweat = (P, x0, y0, x1, y1) => { if (!has('sauna')) { P('crate', x1, y0, 1, 1, 3); P('crate', x1, y0 + 1, 1, 1, 3); P('barrel', x1, y1, 1, 1, 3); P('bucket', x0, y1 - 1, 1, 1, 1); return; }   // no sauna built yet: a store room
    const bench = 'sweatbench'; P(bench, x0 + 1, y1, x1 - x0, 1, 0); P(bench, x1, y0 + 1, 1, 3, 3); P('stoneheater', x0 + 1, y0 + 2, 1, 1, 0);   /* r4: every sweat room gets the tiered benches and the hot stones (eastern and fantasy were bare) */ P('bucket', x0, y1 - 1, 1, 1, 1); };   // the 1920s: tiered slatted benches and a hot-stone heater (the kit swap made sofas and a floor lamp)
  const furnace = (P, x0, y0, x1, y1) => { if (own?.has('private')) { P('bathtub', x0, y0 + 1, 2, 1, 0); P('bathscreen', x0 + 2, y0, 1, 2, 1); P('bathtub', x1 - 1, y0 + 1, 2, 1, 0); P('bathscreen', x1 - 2, y0, 1, 2, 1); y0 += 2; }   // private baths: two tubs by the warm copper, a screen between them and the rest of the room
    if (sp) { P('exchanger', x0, y1 - 1, 2, 2, 0); P('steeltank', x1, y1, 1, 1, 3); P('crate', x1, y0, 1, 1, 3); return; } P('copper', x0, y1 - 1, 2, 2, 0); P('woodpile', x1, y1, 1, 1, 3); P('woodpile', x0 + 2, y1, 1, 1, 0); P('barrel', x1, y0, 1, 1, 3); P('tub', x0 + 2, y0, 1, 1, 2); };
  if (L === 1) { const [rs, dr, fill] = hall(0, 4, 9, 12, { all: ['h,2,4', 'h,7,4'] }); return tidy('baths', 16, 13, [['entry', 0, 0, 9, 3, 'floor'], ['sweat', 10, 0, 15, 5, wet], ...rs, ['furnace', 10, 6, 15, 12, 'earth']], [...dr, 'v,10,1', 'v,10,11'], [4, 5], [...front(1, 8, 13), ...left(7, 10), ...back(3, 8)], names, (P) => {
    entry(P, 0, 0, 9, 3); sweat(P, 10, 0, 15, 5); fill(P); furnace(P, 11, 6, 15, 12); }); }
  if (L === 2) { const [rs, dr, fill] = split ? hall(0, 3, 11, 12, { split: ['h,4,3', 'h,8,3'] }) : [[['bathhall', 0, 3, 11, 12, wet]], ['h,8,3'], (P) => pool(P, 0, 4, 11, 12)]; return tidy('baths', 16, 13, [['entry', 0, 0, 15, 2, 'floor'], ...rs, ['sweat', 12, 3, 15, 7, wet], ['furnace', 12, 8, 15, 12, 'earth']], [...dr, 'v,12,5', 'v,12,10'], [4, 5], [...front(1, 10, 14), ...left(7, 10), ...back(3, 8)], names, (P) => {
    entry(P, 9, 0, 15, 2); P('form', 0, 2, 3, 1, 0); P('cupboard', 0, 0, 1, 1, 1); fill(P); sweat(P, 12, 3, 15, 7); furnace(P, 12, 8, 15, 12); }); }
  { const [rs, dr, fill] = hall(0, 4, 11, 12, { all: ['h,2,4', 'h,7,4'] }); return tidy('baths', 16, 13, [['entry', 0, 0, 9, 3, 'floor'], ['furnace', 10, 0, 15, 3, 'earth'], ...rs, ['sweat', 12, 4, 15, 12, wet]], [...dr, 'v,12,8', 'v,10,1'], [4, 5], [...front(1, 8), ...left(7, 10), ...back(3, 8)], names, (P) => {
    entry(P, 0, 0, 9, 3); furnace(P, 11, 0, 15, 3); fill(P); sweat(P, 12, 8, 15, 12); }); } }
/** A hall of hired swords (an escort agency, a detective or security firm): a front room with the board of contracts and a
 *  bench for callers, a captain's room, an armoury, a common hall with its training corner, and bunks. Where there is power the
 *  bunks are a control room with its wall of monitors and the common hall a ready room with lockers. Three plans. */
function guardhall(o) { const k = o.kit === 'modern' && o.period === 'twenties' ? 'twenties' : o.kit, desk = powered(k) || k === 'twenties', tech = powered(k), r = vr(o.seed, 6173), L = layOf(o.seed), east = k === 'eastern';
  const names = { front: desk ? 'Front office' : 'Contract room', captain: desk ? "Chief's office" : "Captain's room", armoury: 'Armoury', common: tech ? 'Ready room' : desk ? 'Briefing room' : 'Common hall', bunks: tech ? 'Control room' : k === 'twenties' ? 'Wire room' : 'Bunk room', yard: 'Training yard' };
  const frontRoom = (P, x0, y0, x1, y1) => { P(desk ? 'till' : 'desk', x0 + 1, y1 - 1, 2, 1, 0); P('chair', x0 + 1, y1 - 2, 1, 1, 0); P('settle', x1 - 2, y0, 2, 1, 2); P('board', x1, y0, 1, 2, 3); P(desk ? 'planter' : 'candlestand', x0, y0, 1, 1, 0); P('coffer', x0, y1, 1, 1, 0); P(k === 'twenties' ? 'hatstand' : 'chair', x1, y1, 1, 1, 3); if (y1 - y0 >= 4) P(k === 'twenties' ? 'pinmap' : tech ? 'monitorwall' : 'board', x0 + 4, y1, 2, 1, 0); };   // a strongbox for the fees, a job board (business panel r2)
  const captain = (P, x0, y0, x1, y1) => { P('desk', x1 - 2, y1 - 1, 1, 1, 0); P('chair', x1 - 2, y1 - 2, 1, 1, 0); P('coffer', x1, y0, 1, 1, 3); P(desk ? 'cupboard' : 'chest', x0, y0, 1, 1, 1); P('bookstack', x0, y1, 2, 1, 0); if (east) P('image', x1, y1, 1, 1, 3); };
  const armoury = (P, x0, y0, x1, y1) => { P('weaponwall', x1 - 1, y1, 2, 1, 0); P('armsrack', x1, y0, 1, 1, 3); P(tech ? 'cupboard' : 'armsrack', x1, y0 + 2, 1, 1, 3); P(desk ? 'lockers' : 'chest', x0, y0, 2, 1, 2); };
  const bunks = (P, x0, y0, x1, y1) => { if (tech) { P('monitorwall', x0 + 1, y1, 3, 1, 0); P('chair', x0 + 1, y1 - 1, 1, 1, 0); P('chair', x0 + 3, y1 - 1, 1, 1, 0); P('serverrack', x1, y0, 1, 1, 3); P('desk', x1, y1 - 2, 1, 1, 3); P('chair', x1 - 1, y1 - 2, 1, 1, 1); return; }
    // the 1920s agency's wire room: the switchboard and its operator, the pinned city map, the files, one cot for the night man
    if (k === 'twenties') { P('switchboard', x0 + 1, y1, 2, 1, 0); P('chair', x0 + 1, y1 - 1, 1, 1, 0); P('pinmap', x1, y0, 1, 2, 3); P('filing', x0, y0, 1, 1, 1); P('filing', x0, y0 + 1, 1, 1, 1); P('desk', x1 - 1, y1 - 1, 1, 1, 3); P('chair', x1 - 2, y1 - 1, 1, 1, 1); P('bed', x1, y1 - 1, 1, 2, 0); return; }
    for (let x = x0 + 1; x <= x1; x += 2) P(k === 'twenties' && x > x0 + 1 ? 'chest' : desk ? 'bed' : 'bunk', x, y1 - 1, 1, 2, 0); P('chest', x0, y1, 1, 1, 0); P(desk ? 'lockers' : 'chest', x0 + 1, y0, 2, 1, 2); };
  const train = (P, x0, y0, big) => { P(tech ? 'gymfloor' : 'mats', x0, y0, 3, 3, 0, { walk: 1 }); P(tech ? 'punchbag' : 'dummy', x0 + 3, y0 + 1, 1, 1, 0); if (big) { P('dummy', x0 + 1, y0 + 3, 1, 1, 0); P('armsrack', x0 - 1, y0 + 2, 1, 1, 1); } };
  const hall = (P, x0, y0, tableAt) => { if (tech && r() < .7) { P('holotable', tableAt[0], tableAt[1], 3, 2, 0); P('chair', tableAt[0], tableAt[1] - 1, 1, 1, 2); P('chair', tableAt[0] + 2, tableAt[1] - 1, 1, 1, 2); P('chair', tableAt[0], tableAt[1] + 2, 1, 1, 0); P('chair', tableAt[0] + 2, tableAt[1] + 2, 1, 1, 0); }
    else { P('longtable', tableAt[0], tableAt[1], 5, 1, 0, { nochair: 1 }); P('form', tableAt[0], tableAt[1] - 1, 5, 1, 2); P('form', tableAt[0], tableAt[1] + 1, 5, 1, 0); } };
  if (L === 1) return tidy('guardhall', 17, 13, [['front', 0, 0, 7, 4, desk ? 'tiles' : 'floor'], ['yard', 8, 0, 16, 4, tech ? 'floor' : 'earth'], ['captain', 0, 5, 4, 8, 'floor'], ['armoury', 0, 9, 4, 12, 'boards'], ['common', 5, 5, 11, 12, 'floor'], ['bunks', 12, 5, 16, 12, 'boards']], ['v,8,2', 'h,2,5', 'h,6,5', 'v,5,10', 'v,12,8'], [3, 4], [...front(1, 6, 10, 15), ...left(7, 10), ...right(8), ...back(8)], names, (P) => {
    frontRoom(P, 0, 0, 7, 4); train(P, 10, 1, true); if (east) P('gong', 16, 0, 1, 1, 3); P('weaponwall', 14, 4, 2, 1, 0); captain(P, 0, 5, 4, 8); armoury(P, 0, 9, 4, 12);
    hall(P, 5, 5, [6, 8]); P('board', 11, 6, 1, 2, 3); P(desk ? 'coffeebar' : 'hearth', 7, 12, desk ? 3 : 2, 1, 0, desk ? {} : { cook: 1 }); P(tech ? 'lockers' : 'barrel', 5, 12, tech ? 2 : 1, 1, 0); bunks(P, 12, 5, 16, 12); });
  if (L === 2) return tidy('guardhall', 17, 13, [['front', 0, 0, 7, 3, desk ? 'tiles' : 'floor'], ['bunks', 8, 0, 16, 3, 'boards'], ['captain', 0, 4, 4, 7, 'floor'], ['armoury', 0, 8, 4, 12, 'boards'], ['common', 5, 4, 16, 12, 'floor']], ['h,6,4', 'h,12,4', 'h,2,4', 'v,5,10'], [3, 4], [...front(1, 6, 10, 15), ...left(6, 10), ...right(8), ...back(8, 13)], names, (P) => {
    frontRoom(P, 0, 0, 7, 3); bunks(P, 8, 0, 16, 3); captain(P, 0, 4, 4, 7); armoury(P, 0, 8, 4, 12);
    hall(P, 5, 4, [6, 9]); train(P, 13, 8, true); P('board', 5, 12, 2, 1, 0); P(desk ? 'coffeebar' : 'hearth', 8, 12, desk ? 3 : 2, 1, 0, desk ? {} : { cook: 1 }); P(tech ? 'lockers' : 'barrel', 16, 4, 1, 2, 3); P('weaponwall', 11, 12, 2, 1, 0); if (east) P('gong', 16, 7, 1, 1, 3); });
  return tidy('guardhall', 17, 13, [['front', 0, 0, 7, 4, desk ? 'tiles' : 'floor'], ['captain', 8, 0, 12, 4, 'floor'], ['armoury', 13, 0, 16, 4, 'boards'], ['common', 0, 5, 10, 12, 'floor'], ['bunks', 11, 5, 16, 12, 'boards']], ['h,3,5', 'v,8,2', 'v,13,2', 'h,14,5', 'v,11,9'], [3, 4], [...front(1, 6, 10, 15), ...left(8), ...right(8), ...back(4)], names, (P) => {
    frontRoom(P, 0, 0, 7, 4); captain(P, 8, 0, 12, 4); armoury(P, 13, 0, 16, 4);
    hall(P, 0, 5, [1, 8]); train(P, 7, 9, false); P('board', 0, 12, 1, 1, 0); P(desk ? 'coffeebar' : 'hearth', 2, 12, desk ? 3 : 2, 1, 0, desk ? {} : { cook: 1 }); P('weaponwall', 0, 6, 1, 2, 1); if (east) P('gong', 10, 5, 1, 1, 3); bunks(P, 11, 5, 16, 12); }); }
/** An enchanter's house, its own in every setting: the shop of charged goods at the street (cases of rings and blades, scrolls,
 *  crystals), and the working room made the centre: a circle on the floor, the working altar with a blade on it, a focus on its
 *  pillar, a lectern, candles about the circle. The 1920s is a spiritualist's parlour round a séance table, cyberpunk a firmware
 *  tuner's with a diagnostic chair and servers, space an attunement lab with containment vats, the wastes a charm-maker's shack
 *  with charms strung on wire and a brazier. Three plans. */
const ENCHANT = { medieval: ["Enchanter's shop", 'Enchanting room'], eastern: ['Talisman shop', 'Talisman hall'], twenties: ["Spiritualist's parlour", 'Séance room'], modern: ['Crystal shop', 'Ritual room'], cyber: ['Firmware tuner', 'Tuning bay'], space: ['Attunement lab', 'Containment room'], scrap: ["Charm-maker's shack", 'Charm room'] };
function enchanter(o) { const k0 = o.kit || 'medieval', k = k0 === 'modern' && o.period === 'twenties' ? 'twenties' : k0, r = vr(o.seed, 6211), L = layOf(o.seed), [shopName, workName] = ENCHANT[k] || ENCHANT.medieval;
  const cry = k === 'twenties' ? 'candlestand' : k === 'scrap' ? 'curio' : 'crystals';   /* r4: no fantasy crystal clusters in a 1920s parlour */
  const names = { shop: shopName, work: workName, study: k === 'cyber' || k === 'space' ? 'Server room' : 'Library' };
  const goods = k === 'cyber' || k === 'space' ? 'tech' : k === 'twenties' ? 'books' : 'enchanter';
  // business panel r2: no more than two bookcases in the 1920s and the wastes (they read as bookshops), none of paper where
  // there is power; display tables kit-swap into café tables, so the goods stand in glass cases there
  let shelvesLeft = 1; const books = (P, x, y, w, h, rot) => { const cells = w * h;
    if (k === 'cyber' || k === 'space') { for (let n = 0; n < cells; n++) P(n % 2 ? 'shelving' : 'serverrack', w > 1 ? x + n : x, w > 1 ? y : y + n, 1, 1, rot, { goods }); return; }
    if (k !== 'medieval' && shelvesLeft-- <= 0) { for (let n = 0; n < cells; n++) P(k === 'scrap' ? 'crate' : n === 0 ? (k === 'eastern' ? 'curio' : 'wardrobe') : 'candlestand', w > 1 ? x + n : x, w > 1 ? y : y + n, 1, 1, rot); return; }
    P('bookstack', x, y, w, h, rot); };
  const dtable = (P, x, y, w, h, rot) => P(k === 'medieval' ? 'table' : 'glowcase', x, y, w, h, rot, { goods });
  // the circle at (ax, ay) 3x3, the altar behind it at B [x, y, w, h, rot], two free cells S and a free wall run F [x, y, w, h, rot]
  const work = (P, ax, ay, B, S, F) => {
    if (k === 'twenties') { P('carpet', ax, ay, 3, 3, 0, { walk: 1 }); P('seance', ax, ay, 2, 2, 0); P('chair', ax + 2, ay, 1, 1, 3); P('chair', ax + 2, ay + 1, 1, 1, 3); P('chair', ax, ay + 2, 1, 1, 2); P('chair', ax + 1, ay + 2, 1, 1, 2); { const v = B[3] > 1; P('drape', B[0], B[1], 1, 1, B[4]); P('wardrobe', v ? B[0] : B[0] + 1, v ? B[1] + 1 : B[1], 1, 1, B[4]); P('drape', v ? B[0] : B[0] + 2, v ? B[1] + 2 : B[1], 1, 1, B[4]); } P('glowcase', ...S[0], 1, 1, 0); P('candlestand', ...S[1], 1, 1, 0); P('dresser', ...F); return; }   // a spirit cabinet behind, a crystal ball under glass
    P('arcane', ax, ay, 3, 3, 0, { walk: 1 });
    if (k === 'cyber') { P('ripperchair', ax + 1, ay + 1, 1, 2, 0, { walk: 1 }); P('serverrack', B[0], B[1], 1, 1, B[4]); P('shelving', B[3] === 1 ? B[0] + 1 : B[0], B[3] === 1 ? B[1] : B[1] + 1, 1, 1, B[4], { goods }); P('serverrack', ...S[0], 1, 1, 0); P('serverrack', ...S[1], 1, 1, 0); P('holotable', ...F); return; }   // the diagnostic chair in the sigil, wired to the racks
    if (k === 'space') { P('labbench', ...B); P('serverrack', ...S[0], 1, 1, 0); P('serverrack', ...S[1], 1, 1, 0); P('holotable', ...F); return; }   // the pods and scanner are the sigil itself
    P('workaltar', ...B);
    for (const [x, y] of [[ax - 1, ay - 1], [ax + 3, ay - 1], [ax - 1, ay + 3], [ax + 3, ay + 3]]) P('candlestand', x, y, 1, 1, 0);
    if (k === 'scrap') { P('brazier', ax + 1, ay + 1, 1, 1, 0, { walk: 1 }); P('charmline', ...F); P('charmline', ...S[0], 2, 1, 0); P('crate', ...S[1], 1, 1, 0); return; }   // the brazier in the middle of the charm room, charms strung about
    P('focus', ax + 1, ay + 1, 1, 1, 0, { walk: 1 }); P(cry, ...S[0], 1, 1, 0); P('lectern', ...S[1], 1, 1, 0); P('enchantbench', ...F); };   // the focus in the circle's heart
  const shelfKind = k === 'cyber' || k === 'space' ? 'shelving' : k === 'medieval' ? 'shelf' : 'curio';   /* r4: the curio rule everywhere but the old world (modern glass displays, eastern talisman racks) */   // r3: the kit's shelf is a bookcase in the 1920s and the wastes
  const shelves = (P, xs, y, rot) => { for (const x of xs) P(shelfKind, x, y, 1, 1, rot, { goods }); }, column = (P, x, ys, rot) => { for (const y of ys) P(shelfKind, x, y, 1, 1, rot, { goods }); };
  const cases = (P, x, y, w, h, rot) => P('glowcase', x, y, w, h, rot);
  if (L === 1) return tidy('enchanter', 12, 10, [['shop', 0, 0, 6, 9, 'floor'], ['work', 7, 0, 11, 9, k === 'scrap' ? 'earth' : 'boards']], ['v,7,7'], [5, 6], [...front(2, 9), ...left(3, 7), ...right(3, 7), ...back(3, 9)], names, (P) => {
    P('counter', 2, 6, 3, 1, 0, { goods }); P('stool', 3, 7, 1, 1, 0); cases(P, 0, 1, 1, 2, 1); cases(P, 0, 4, 1, 2, 1); shelves(P, [0, 1, 2, 3, 4], 9, 0); dtable(P, 3, 2, 2, 1, 0); P(cry, 6, 9, 1, 1, 3); P('candlestand', 6, 2, 1, 1, 3); dtable(P, 3, 4, 2, 1, 0); cases(P, 6, 4, 1, 2, 3);
    work(P, 8, 2, [11, 2, 1, 3, 3], [[8, 7], [10, 7]], [8, 9, 2, 1, 0]); books(P, 8, 0, 3, 1, 2); P(cry, 11, 0, 1, 1, 3); P('chest', 11, 9, 1, 1, 3); });
  if (L === 2) return tidy('enchanter', 12, 10, [['study', 0, 0, 2, 3, 'floor'], ['shop', 3, 0, 11, 3, 'floor'], ['work', 0, 4, 11, 9, k === 'scrap' ? 'earth' : 'boards']], ['v,3,1', 'h,9,4'], [5, 6], [...front(1, 9), ...left(6), ...right(2, 6), ...back(3, 9)], names, (P) => {
    books(P, 0, 0, 1, 3, 1); P('chair', 1, 2, 1, 1, 0); P('candlestand', 2, 0, 1, 1, 3); P('chest', 0, 3, 1, 1, 1); P('readingdesk', 1, 3, 2, 1, 0);
    P('counter', 8, 2, 3, 1, 0, { goods }); P('stool', 10, 3, 1, 1, 0); cases(P, 3, 3, 2, 1, 0); cases(P, 5, 3, 2, 1, 0); column(P, 11, [0, 1], 3); dtable(P, 7, 0, 2, 1, 2); P(cry, 3, 0, 1, 1, 1); dtable(P, 4, 1, 2, 1, 0);
    work(P, 2, 6, [2, 9, 3, 1, 0], [[7, 6], [6, 8]], [11, 5, 1, 2, 3]); books(P, 7, 9, 3, 1, 0); P(cry, 11, 9, 1, 1, 3); P('stool', 7, 7, 1, 1, 0); });
  return tidy('enchanter', 12, 10, [['shop', 0, 0, 11, 3, 'floor'], ['work', 0, 4, 11, 9, k === 'scrap' ? 'earth' : 'boards']], ['h,2,4'], [5, 6], [...front(2, 9), ...left(2, 6), ...right(2, 6), ...back(3, 9)], names, (P) => {
    P('counter', 8, 2, 3, 1, 0, { goods }); P('stool', 9, 3, 1, 1, 0); cases(P, 3, 1, 2, 1, 2); cases(P, 3, 2, 2, 1, 0); books(P, 5, 3, 3, 1, 0); column(P, 0, [0, 1, 2], 1); column(P, 11, [0, 1], 3); P(cry, 11, 3, 1, 1, 3); dtable(P, 6, 1, 2, 1, 0); P(cry, 1, 3, 1, 1, 0);
    work(P, 4, 6, [4, 9, 3, 1, 0], [[9, 6], [8, 8]], [0, 5, 1, 2, 1]); books(P, 9, 9, 3, 1, 0); P(cry, 11, 4, 1, 1, 3); P('stool', 1, 8, 1, 1, 0); }); }
/** A brewery laid out as the brewing goes, grain to cask (business panel r1: the old brewhouse was gear along the walls): the
 *  mill by the mash tun, the copper on its fire with the hop sacks, the cooler, the block of fermenting vessels in the middle,
 *  the casks (kegs, where there is power) by the door; a store and the brewer's room. The east makes rice wine: the steamer on
 *  its stove, the spreading mats, the qu racks, rows of sealed jars. The 1920s hides a barrel store behind a shelf; powered
 *  settings bottle. Three plans. */
function brewery(o) { const k0 = o.kit || 'medieval', tw = k0 === 'modern' && o.period === 'twenties', k = tw ? 'twenties' : k0, east = k === 'eastern', tech = powered(k0) && !tw, r = vr(o.seed, 6229), L = layOf(o.seed), bag = tech ? 'tote' : tw ? 'grainsack' : 'sack', cask = tw ? 'cask' : 'barrel';   // the 1920s brews as of old, in oak (r3: it had the modern steel kit)   // malt in bulk bags on pallets where there is power (r2: the kit's sacks read as bowling balls)
  const names = { brewing: east ? 'Wine hall' : tech ? 'Brew floor' : k === 'scrap' ? 'Brew shed' : 'Brewhouse', store: east ? 'Jar store' : tech ? 'Keg store' : 'Malt store', office: tw ? 'Back store' : east ? "Steward's room" : tech ? 'Office' : "Brewer's room" };
  // the line: mill [x,y], mash [x,y], copper [x,y] (2x2 each), cooler [x,y,w,h,rot], ferment block at [x,y] (2 rows of n), by the door [x,y]
  const line = (P, mill, mash, cop, cool, fer, n, hops = [[cop[0] + 2, cop[1]], [cop[0] + 2, cop[1] + 1]]) => {
    if (east) { P('steamer', ...cop, 2, 2, 0); P(bag, ...hops[1], 1, 1, 0); P('ricemat', cool[0], cool[1], 2, 2, 0); P('qurack', mash[0], mash[1] + 1, 2, 1, 0); P(bag, ...mill, 1, 1, 0); P(bag, mill[0], mill[1] - 1, 1, 1, 0);
      for (let j = 0; j < 3; j++) for (let i = 0; i < n + 2; i++) P('barrel', fer[0] + i, fer[1] + j, 1, 1, 0, { keep: 1 }); P('woodpile', cop[0] - 1, cop[1] + 1, 1, 1, 0); P('tub', cop[0] - 1, hops[1][0] === cop[0] - 1 && hops[1][1] === cop[1] ? cop[1] - 1 : cop[1], 1, 1, 0); return; }   // a dense grid of jars, steamed rice on the mat, a water vat (business panel r2)
    P('millstones', ...mill, 2, 2, 0, { keep: 1 }); P('mashtun', ...mash, 2, 2, 0, { keep: 1 }); P('copper', ...cop, 2, 2, 0, { keep: 1 }); for (const h of hops) P(bag, ...h, 1, 1, 0); P(tech ? 'exchanger' : 'cooler', ...cool, { keep: 1 });   /* r4: the seed shuffle swapped the mash tun with the mill or a vat, so the line is kept; the roller mill kit-swaps in where there is power */
    if (tech) { for (let j = 0; j < 2; j++) for (let i = 0; i < n + 1; i++) P('tun', fer[0] + i, fer[1] + j, 1, 1, 0); P('drain', fer[0], fer[1] + 2, n + 1, 1, 0, { walk: 1 }); } else { for (let j = 0; j < 2; j++) for (let i = 0; i < n; i++) P(tw ? 'oakvat' : 'tun', fer[0] + i * 2, fer[1] + j * 2, 2, 2, 0, { keep: 1 }); P('drain', fer[0], fer[1] + 4, n * 2, 1, 0, { walk: 1 }); }   /* steel tanks stand shoulder to shoulder (r2: scattered) */ if (!tech) P('woodpile', cop[0] - 1, cop[1] + 1, 1, 1, 0); };
  const casks = (P, x, y, w) => { if (tech) { P('kegs', x, y, 2, 1, 2); if (w > 3) P('kegs', x + 2, y, 2, 1, 2); if (k !== 'cyber' && k !== 'space') P('conveyor', x, y + 1, 3, 1, 0); else P('steeltank', x + w, y, 1, 1, 2); return; }   /* r7: beside the kegs in the same room (x + 4 reached the office) */ if (east) { for (let i = 0; i < w; i++) P('barrel', x + i, y, 1, 1, 2, { keep: 1 }); return; } if (tw) { for (let i = 0; i < w; i++) { P('cask', x + i, y, 1, 1, 2, { keep: 1 }); P('cask', x + i, y + 1, 1, 1, 2, { keep: 1 }); } return; } P('stillage', x, y, w, 1, 2); for (let i = 0; i < w; i++) P('barrel', x + i, y + 1, 1, 1, 2, { keep: 1 }); };
  const office = (P, x0, y0, x1, y1) => { if (tw) { P('bookstack', x0 + 1, y0, 2, 1, 2); for (let y = y0 + 1; y <= y1; y++) { P(cask, x1, y, 1, 1, 3, { keep: 1 }); P(cask, x1 - 1, y, 1, 1, 3, { keep: 1 }); } if (y1 - y0 > 3) P('workbench', x0 + 1, y1, 2, 1, 0, { goods: 'bottles' }); else P('workbench', x0, y0 + 1, 1, 2, 1, { goods: 'bottles' }); P('crate', x0, y1, 1, 1, 0); return; } /* the bookcase that is the hidden door, casks two deep, the bottle-capping bench (r2) */ P('desk', x1 - 1, y1, 1, 1, 0); P('chair', x1 - 1, y1 - 1, 1, 1, 2); P(tech ? 'cupboard' : 'chest', x0, y1, 1, 1, 0); P(tech ? 'planter' : 'candlestand', x1, y0, 1, 1, 3); P('shelf', x0, y0, 1, 1, 1); };
  const store = (P, x0, y0, x1, y1) => { for (let y = y0 + 1; y <= y1; y++) P(east ? 'barrel' : bag, x0, y, 1, 1, 1); for (let x = x0 + 1; x < x1; x++) P(east ? 'barrel' : bag, x, y1, 1, 1, 0); P(tech ? 'palletrack' : 'barrel', x1 - 1, y0, tech ? 2 : 1, 1, 2); P('crate', x1, y1, 1, 1, 3); if (!tech && !east) P('basket', x0 + 1, y0, 1, 1, 2); };
  if (L === 1) return tidy('brewery', 18, 12, [['office', 0, 0, 4, 3, 'floor'], ['brewing', 5, 0, 17, 11, tech || tw ? 'earth' : 'worn'], ['store', 0, 4, 4, 11, tech ? 'earth' : 'boards']], ['v,5,1', 'v,5,8'], [8, 9], [...front(2, 13), ...left(6, 9), ...right(3, 7, 10), ...back(8, 14)], names, (P) => {
    office(P, 0, 0, 4, 3); store(P, 0, 4, 4, 11);
    line(P, [16, 10], [16, 7], [16, 4], [14, 1, 3, 2, 2], [9, 6], 3, [[14, 4], [15, 4]]); casks(P, 11, 0, 3); if (tech) { for (const [x, y] of [[6, 10], [7, 10], [6, 11], [7, 11]]) P('tote', x, y, 1, 1, 0); P('kegs', 6, 3, 2, 1, 1); P('steeltank', 7, 5, 1, 1, 0); P('bucket', 7, 4, 1, 1, 0); } });   /* r3: the keg wash and malt pallets fill the left of the floor */   // the line comes forward down the right wall, the vessels in the middle, casks at the door
  // the brewhouse along the street with the line against its back wall, the fermenting room behind it, casks by the door
  if (L === 2) return tidy('brewery', 18, 12, [['brewing', 0, 0, 12, 5, tech || tw ? 'earth' : 'worn'], ['ferment', 0, 6, 12, 11, 'earth'], ['store', 13, 0, 17, 5, tech ? 'earth' : 'boards'], ['office', 13, 6, 17, 11, 'floor']], ['h,11,6', 'v,13,3', 'v,13,8'], [8, 9], [...front(3, 15), ...left(3, 9), ...right(3, 8), ...back(4, 10)], { ...names, brewing: east ? 'Steaming hall' : names.brewing, ferment: east ? 'Jar hall' : 'Fermenting room' }, (P) => {
    store(P, 13, 0, 17, 5); office(P, 13, 6, 17, 11);
    line(P, [1, 4], [3, 4], [6, 4], [9, 4, 2, 2, 0], [1, 7], 4, [[8, 4], [8, 5]]); if (east) casks(P, 1, 0, 4); else { casks(P, 14, 2, 3); P(bag, 1, 0, 1, 1, 2); P(bag, 2, 0, 1, 1, 2); P('crate', 3, 0, 1, 1, 2); }   /* r6: the casks stand in the store, not the brewhouse */ P('bucket', 12, 0, 1, 1, 0);
    if (!east) { casks(P, 9, 10, 3); P('tub', 12, 11, 1, 1, 0); } else { for (let i = 0; i < 4; i++) P('barrel', 8 + i, 11, 1, 1, 0); P('ricemat', 3, 2, 2, 2, 0, { keep: 1 }); P('qurack', 7, 2, 2, 1, 0, { keep: 1 }); P('tub', 10, 2, 1, 1, 0); } });   /* r4: the rice cools on a second mat, a second koji rack in the middle of the hall */
  return tidy('brewery', 18, 12, [['store', 0, 0, 5, 3, tech ? 'earth' : 'boards'], ['brewing', 0, 4, 17, 11, tech || tw ? 'earth' : 'worn'], ['entry', 6, 0, 13, 3, 'floor'], ['office', 14, 0, 17, 3, 'floor']], ['h,3,4', 'h,9,4', 'h,10,4', 'h,15,4'], [8, 9], [...front(2, 11, 15), ...left(7, 10), ...right(7, 10), ...back(4, 13)], { ...names, entry: tech ? 'Taproom' : 'Cask room' }, (P) => {
    store(P, 0, 0, 5, 3); office(P, 14, 0, 17, 3); casks(P, 6, 1, 3); if (!tech) { P('counter', 11, 1, 2, 1, 0); P('stool', 12, 0, 1, 1, 2); } else { P('counter', 11, 3, 2, 1, 0); P('stool', 13, 3, 1, 1, 3); }
    line(P, [0, 10], [0, 7], [3, 10], [6, 10, 3, 2, 0], [10, 6], 3); P('bucket', 16, 11, 1, 1, 0); }); }

/** Venue planners by kind; each takes { kit, ...variant } (a venueOf() answer spread in). */
export const VENUES = { cinema, club, library, cafe, garage, factory, office, station, barber, dojo, magetower, laboratory, glasshouse, shopfloor, tradeshop, gaming, workshop, depot, gym, stable, smithy, guardhall, baths, enchanter, brewery };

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
  [/\b(enchant\w*|talisman\w*|charm ?shop|rune ?(smith|shop)\w*)\b/, { kind: 'enchanter' }],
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
  [/\b(music(al)? ?(shop|store|dealer\w*|stall|instruments?( shop| store)?)|instrument ?(maker\w*|shop|store|seller\w*|stall)|luthier\w*|(piano|guitar|synth|record) ?(shop|store))\b/, { kind: 'tradeshop', trade: 'music', room: 'Music shop', work: 'Workshop' }],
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
/** One shop door in twelve sells instruments: what the party is told of it (town-index.js) and its room (town-scene.js). */
export function musicDoor(key) { let n = 2166136261; for (const c of String(key)) n = Math.imul(n ^ c.charCodeAt(0), 16777619) >>> 0; n = Math.imul(n ^ (n >>> 15), 2246822519) >>> 0; return ((n ^ (n >>> 13)) >>> 0) % 12 === 5; }
export const MUSIC_ROOM = { kind: 'tradeshop', trade: 'music', room: 'Music shop', work: 'Workshop' };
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
    case 'brewery': return { kind: 'brewery', ...(tw ? { period: 'twenties' } : {}) };
    case 'smithy': return { kind: 'smithy' };
    case 'apothecary': return venueOf('apothecary', kit);
    case 'outfitter': return venueOf('tailor', kit);
    case 'stable': return older ? { kind: 'stable' } : { kind: 'garage' };
    case 'bathhouse': return (kit === 'modern' || kit === 'cyber') && !tw ? { kind: 'gym' } : { kind: 'baths', ...(tw ? { barber: 1, period: 'twenties' } : {}) };   // one great bath everywhere: the east rests with tea, a station soaks in a pool (business panel r1)
    case 'gaming': return venueOf('gaming house', kit);
    case 'escort': return { kind: 'guardhall' };
    case 'enchanter': return { kind: 'enchanter', ...(tw ? { period: 'twenties' } : {}) };
    default: return null; } }
