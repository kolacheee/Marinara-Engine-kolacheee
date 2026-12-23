// @ts-nocheck
// Fork: a wasteland (scrap) town's own lodging, sick house, boss house and school, on the lots of the buildings they stand
// in for (QC layouts r2: the scrap kit got the modern hotel, clinic, villa and PC classrooms against its own signs
// "Flophouse", "Sick house" and "Boss house"). One storey, salvage-built: no lifts, no ensuites, no monitors.
import { R, door, plan, props, noStair } from './bkit.js';

const one = (kind, Wi, Di, rooms, doors, P, names, doorX, wins) => plan({ kind, tier: 'poor', Wi, Di, floors: [{ f: 0, rooms, doors, props: P, stair: noStair(), windows: wins }], names,
  site: { w: Math.round((Wi - 1) / 3), d: Math.round((Di - 1) / 3), storeys: 1, front: 'street', doors: [{ side: 'f', at: 1 }], needs: [], open: [], rank: '1+' }, doorX, posts: false, core: null });

// ---- the flophouse (16 x 22, the inn's lot): the pay hatch with the bouncer, a weapons lock-up, one long bunk room,
// the canteen with its drum stove and water barrels, the latrine behind a sheet-metal screen.
export function planFlophouse() {
  const Wi = 16, Di = 22, E = Wi - 1, N = Di - 1;
  const pay = R(0, 'payhall', 0, 0, 9, 3, { floor: 'worn' }), lock = R(1, 'lockup', 10, 0, E, 3, { floor: 'worn' }), bunks = R(2, 'bunkroom', 0, 4, E, 14, { floor: 'worn' });
  const can = R(3, 'canteen', 0, 15, 9, N, { floor: 'worn' }), lat = R(4, 'latrine', 10, 15, E, N, { floor: 'worn' });
  const rooms = [pay, lock, bunks, can, lat];
  const d = [door('h,4,0', -1, 0, { street: 1 }), door('h,5,0', -1, 0, { street: 1 }), door('v,10,2', 0, 1), door('h,3,4', 0, 2), door('h,4,15', 2, 3), door('h,12,15', 2, 4)];
  const A = props(rooms), P = A.P;
  P('counter', 7, 0, 1, 3, 3); P('chair', 8, 1, 1, 1, 1); P('coffer', 9, 3, 1, 1, 3); P('chair', 1, 1, 1, 1, 1); P('armsrack', 0, 3, 1, 1, 1); P('candlestand', 5, 3, 1, 1, 0);   // the pay hatch, the bouncer by the door
  for (const x of [11, 13]) P('armsrack', x, 0, 1, 1, 2); P('chest', E, 1, 1, 1, 3); P('crate', E, 3, 1, 1, 3); P('crate', 11, 3, 1, 1, 0);
  for (let y = 5; y <= 13; y += 2) { P('bunk', 0, y, 1, 2, 1); P('bunk', E, y, 1, 2, 3); }   // bunks down both walls and a double row up the middle
  for (let y = 6; y <= 12; y += 2) { P('bunk', 6, y, 1, 2, 1); P('bunk', 9, y, 1, 2, 3); } P('chest', 2, 14, 1, 1, 0); P('chest', 13, 14, 1, 1, 0); P('candlestand', 7, 5, 1, 1, 0); P('bucket', 4, 9, 1, 1, 0);
  P('stove', 0, 16, 1, 2, 1); P('longtable', 3, 18, 4, 1, 0, { nochair: 1 }); for (const x of [3, 4, 5, 6]) { P('stool', x, 17, 1, 1, 2); P('stool', x, 19, 1, 1, 0); } P('barrel', 8, N, 1, 1, 0); P('barrel', 9, N, 1, 1, 0); P('tub', 9, 16, 1, 1, 3); P('shelf', 0, N, 1, 1, 1);
  for (const x of [11, 12, 13, 14]) P('wcstall', x, N - 1, 1, 2, 0); P('washtub', E, 16, 1, 1, 3); P('bucket', 10, 17, 1, 1, 1);
  const names = { payhall: 'Pay hatch', lockup: 'Lock-up', bunkroom: 'Bunk room', canteen: 'Canteen', latrine: 'Latrine' };
  return one('flophouse', Wi, Di, rooms, d, A.list, names, 4, [{ side: 'f', i: 1, kind: 'grate' }, { side: 'f', i: 12, kind: 'grate' }, { side: 'l', i: 9, kind: 'grate' }, { side: 'r', i: 9, kind: 'grate' }]);
}

// ---- the sick house (25 x 19, the hospital's lot): triage at the door with the guard, the surgery with its table under the
// lamp, the boiler and the locked med cage, a ward of camp cots, the quarantine corner behind a partition.
export function planSickHouse() {
  const Wi = 25, Di = 19, E = Wi - 1, N = Di - 1;
  const tri = R(0, 'triage', 0, 0, 11, 8, { floor: 'worn' }), sur = R(1, 'surgery', 12, 0, E, 8, { floor: 'worn' }), cots = R(2, 'cots', 0, 9, 17, N, { floor: 'worn' }), qu = R(3, 'quarantine', 18, 9, E, 15, { floor: 'worn' }), lat = R(4, 'latrine', 18, 16, E, N, { floor: 'worn' });
  const rooms = [tri, sur, cots, qu, lat];
  const d = [door('h,5,0', -1, 0, { street: 1 }), door('h,6,0', -1, 0, { street: 1 }), door('v,12,4', 0, 1), door('h,6,9', 0, 2), door('h,20,9', 1, 3), door('v,18,17', 2, 4), door('h,20,16', 3, 4)];   // quarantine off the surgery with its own way to the latrine, not through the ward (QC r4)
  const A = props(rooms), P = A.P;
  P('sickbed', 5, 4, 2, 1, 0); P('candlestand', 7, 4, 1, 1, 0); P('chair', 4, 1, 1, 1, 1); P('armsrack', 3, 0, 1, 1, 2); for (const y of [2, 4, 6]) P('form', 0, y, 2, 1, 1); P('bucket', 9, 7, 1, 1, 0); P('crate', E - 13, 0, 1, 1, 2);
  P('sickbed', 17, 4, 2, 1, 0); P('candlestand', 19, 4, 1, 1, 0); P('workbench', 21, 8, 2, 1, 0); P('stove', E, 2, 1, 2, 3); P('washtub', E, 6, 1, 1, 3); P('bucket', 16, 4, 1, 1, 0);
  P('coffer', 13, 8, 1, 1, 0); P('rack', 14, 8, 1, 1, 0); P('crate', 15, 8, 1, 1, 0);   // the med cage: scavenged boxes under lock
  P('mortar', 13, 0, 2, 1, 2); P('drip', 18, 3, 1, 1, 0); P('shelf', 16, 0, 1, 1, 2); P('rack', 20, 0, 2, 1, 2); P('drip', 8, 4, 1, 1, 0);   // the dispensing bench, the drip by the table, the supplies, the lock-up for the drugs (QC r6: no medical gear)
  for (const x of [1, 4, 7, 10, 13]) { P('pallet', x, 10, 1, 2, 2); P('pallet', x, 16, 1, 2, 0); } P('chest', 16, 10, 1, 1, 2); P('barrel', 0, 13, 1, 1, 1); P('bucket', 16, 16, 1, 1, 0); for (const x of [2, 8, 14]) { P('drip', x, 10, 1, 1, 2); P('drip', x, 17, 1, 1, 0); } P('table', 8, 13, 1, 1, 0, { plain: 1 }); P('stool', 9, 13, 1, 1, 3); P('candlestand', 7, 13, 1, 1, 0);
  P('pallet', 20, 10, 1, 2, 2); P('pallet', 23, 10, 1, 2, 2); P('pallet', 21, 13, 1, 2, 0); P('screen', 22, 10, 1, 2, 0); P('drip', 19, 13, 1, 1, 0); P('bucket', E, 14, 1, 1, 3);
  for (const x of [21, 22, 23]) P('wcstall', x, 17, 1, 2, 0); P('bucket', E, 16, 1, 1, 3); P('washtub', 19, N, 1, 1, 0);
  const names = { triage: 'Triage', surgery: 'Surgery', cots: 'Ward', quarantine: 'Quarantine', latrine: 'Latrine' };
  return one('sickhouse', Wi, Di, rooms, d, A.list, names, 5, [{ side: 'f', i: 2, kind: 'grate' }, { side: 'f', i: 18, kind: 'grate' }, { side: 'l', i: 13, kind: 'grate' }, { side: 'r', i: 13, kind: 'grate' }]);
}

// ---- the boss house (any lot: 22 x 16 on the town hall's, 16 x 22 on the great house's): the hall with the boss's seat on a
// platform of crates, the lieutenants' table and the ledger desk; behind it the boss's room, the armoury cage and the
// war-rig garage with its gate to the back lane.
export function planBossHouse(opt = {}) {
  const Wi = opt.Wi || 22, Di = opt.Di || 16, E = Wi - 1, N = Di - 1, hy = Math.floor(Di * .58), a = Math.floor(Wi / 3), b = Math.floor(Wi * 2 / 3), c = Math.floor(Wi / 2);
  // QC r4: the crew's kitchen, latrine and bunks along the hall's right side
  const k = E - 4, kit = R(4, 'crewkitchen', k, 0, E, 2, { floor: 'worn' }), lat = R(5, 'latrine', k, 3, E, 4, { floor: 'worn' }), crew = R(6, 'crewbunks', k, 5, E, hy - 1, { floor: 'worn' });
  // the rig garage on the street at the front left (QC: its gate used to open onto the back edge, where no lane is guaranteed); the scrap workshop behind
  const hall = R(0, 'bosshall', a, 0, k - 1, hy - 1, { floor: 'worn' }), room = R(1, 'bossroom', 0, hy, a - 1, N, { floor: 'worn' }), arm = R(2, 'armoury', a, hy, b - 1, N, { floor: 'worn' }), gar = R(3, 'riggarage', 0, 0, a - 1, hy - 1, { floor: 'worn' }), shop = R(7, 'scrapshop', b, hy, E, N, { floor: 'worn' });
  const rooms = [hall, room, arm, gar, kit, lat, crew, shop];
  const d = [door(`h,${c - 1},0`, -1, 0, { street: 1 }), door(`h,${c},0`, -1, 0, { street: 1 }), door(`v,${a},${hy + 2}`, 2, 1), door(`h,${a},${hy}`, 0, 2), door(`h,${b},${hy}`, 0, 7), door(`v,${a},${hy - 3}`, 0, 3), door(`v,${k},1`, 0, 4), door(`v,${k},3`, 0, 5), door(`v,${k},6`, 0, 6)];
  for (let x = 1; x <= a - 2; x++) d.push(door(`h,${x},0`, -1, 3, { street: 1 }));   // the rig's gate onto the street
  const A = props(rooms), P = A.P;
  P('dais', c - 2, hy - 3, 4, 3, 0, { walk: 1 }); P('chairstate', c - 1, hy - 1, 1, 1, 0); P('crate', c - 2, hy - 1, 1, 1, 0); P('crate', c + 1, hy - 1, 1, 1, 0);   // the seat on its crates, against the back wall
  P('longtable', c - 2, 4, 4, 1, 0, { nochair: 1 }); for (let x = c - 2; x <= c + 1; x++) { P('stool', x, 3, 1, 1, 2); P('stool', x, 5, 1, 1, 0); }   // the lieutenants' table clear of the street door (QC r3)
  P('desk', a, 0, 1, 1, 1); P('stool', a + 1, 0, 1, 1, 3); P('shelf', a, hy - 4, 1, 1, 1); P('brazier', k - 1, hy - 4, 1, 1, 0); P('armsrack', k - 1, 2, 1, 1, 3);
  P('kingbed', 0, N - 1, 2, 2, 1); P('chest', 0, hy + 1, 1, 1, 1); P('crate', a - 1, N, 1, 1, 3); P('hanging', a - 2, hy, 1, 1, 2);
  for (let x = a; x < b - 1; x += 2) P('armsrack', x, N, 1, 1, 0); P('coffer', b - 1, hy + 1, 1, 1, 3); P('crate', b - 1, N - 1, 1, 1, 3);
  P('wagon', 1, 2, 2, 3, 0); P('barrel', 0, hy - 1, 1, 1, 1); P('barrel', a - 1, 0, 1, 1, 3); P('workbench', 0, 6, 1, 2, 1);
  P('workbench', E, hy + 2, 1, 2, 3); P('barrel', E, N, 1, 1, 3); P('crate', b + 1, N, 1, 1, 0); P('anvil', b + 2, hy + 2, 1, 1, 0); P('dung', E, hy, 1, 1, 3);
  P('stove', E, 1, 1, 1, 3); P('table', k + 2, 1, 2, 1, 0, { plain: 1 }); P('barrel', E, 2, 1, 1, 3);
  P('wcstall', E, 3, 1, 2, 3); P('bucket', k + 1, 4, 1, 1, 0); P('washstand', k + 2, 4, 1, 1, 0);
  P('bunk', k + 1, hy - 1, 2, 1, 0); P('bunk', k + 3, hy - 1, 2, 1, 0); P('bunk', k + 3, 5, 2, 1, 2); P('chest', k, hy - 1, 1, 1, 1);
  const names = { bosshall: 'Boss hall', scrapshop: 'Scrap workshop', bossroom: "Boss's room", armoury: 'Armoury', riggarage: 'Rig garage', crewkitchen: 'Crew kitchen', latrine: 'Latrine', crewbunks: 'Crew bunks' };
  return one('bosshouse', Wi, Di, rooms, d, A.list, names, c - 1, [{ side: 'f', i: E - 2, kind: 'grate' }]);
}

// ---- the shelter school (19 x 10, the school's lot): one room, benches and crates facing a painted board, a drum stove, water.
export function planShelterSchool() {
  // QC r6: one bare box. The schoolroom with desks facing the board, the kitchen store where the meal is cooked, the latrine
  const Wi = 19, Di = 10, E = Wi - 1, N = Di - 1, sx = 14;
  const rm = R(0, 'shelter', 0, 0, sx - 1, N, { floor: 'worn' }), st = R(1, 'store', sx, 0, E, 5, { floor: 'worn' }), lat = R(2, 'latrine', sx, 6, E, N, { floor: 'worn' });
  const A = props([rm, st, lat]), P = A.P;
  P('board', 4, N, 4, 1, 0); P('table', 10, N - 1, 1, 1, 2, { books: 1 }); P('stool', 11, N - 1, 1, 1, 3);
  for (const y of [3, 5]) for (const x of [2, 4, 7, 9]) { P('table', x, y + 1, 1, 1, 0, { books: 1 }); P('stool', x, y, 1, 1, 2); }
  P('stove', 0, 4, 1, 2, 1); P('bucket', 0, 1, 1, 1, 1); P('shelf', 0, N, 1, 1, 1); P('crate', sx - 1, 0, 1, 1, 3); P('basket', 1, N, 1, 1, 0);
  P('stove', E, 1, 1, 2, 3); P('barrel', E, 4, 1, 1, 3); P('shelf', sx, 0, 1, 1, 2); P('crate', sx, 4, 1, 1, 1); P('sack', E - 1, 0, 1, 1, 2);
  for (const x of [16, 17, E]) P('wcstall', x, N - 1, 1, 2, 0); P('bucket', sx, N, 1, 1, 1);
  const d = [door('h,6,0', -1, 0, { street: 1 }), door('v,14,2', 0, 1), door('v,14,7', 0, 2)];
  return one('shelterschool', Wi, Di, [rm, st, lat], d, A.list, { shelter: 'Schoolroom', store: 'Kitchen store', latrine: 'Latrine' }, 6, [{ side: 'f', i: 3, kind: 'grate' }, { side: 'f', i: 10, kind: 'grate' }, { side: 'r', i: 3, kind: 'grate' }]);
}
