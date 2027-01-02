// @ts-nocheck
// Who is in a building while the party is: the people the town's hour puts there (rounds.js), at the furniture that suits
// what they are doing. They sleep in the beds, eat at the tables, stand at the counter or the fire, pray, learn, and get up
// and go about it; shoppers and guests come and go by the street door.
import * as THREE from 'three';
import { townFolk } from './folk3d/town-folk.js';
import { DOINGS, SEAT, SITS } from './folk3d/life.js';
import { lasts } from './folk3d/motion.js';
import { NEEDS } from './folk3d/tools.js';
import { onChair, playing } from './folk3d/instruments.js';
import { ACTS } from './folk3d/music.js';
import { tuckSeats } from './interior.js';

const TURN = [0, Math.PI / 2, Math.PI, -Math.PI / 2], BACK = [[0, 1], [-1, 0], [0, -1], [1, 0]];   // by a prop's rot: the way it faces in the world, the plan cell behind it
const bathing = (s) => !!s.bath;
const PACE = 1.15, knows = new Set(DOINGS), can = (...names) => names.find((n) => knows.has(n)) ?? null;
/** beds: how high the bedding lies, how many sleep there */
const BEDS = { greatbed: [.56, 2], kingbed: [.56, 2], bed: [.5, 1], pallet: [.16, 1], bunk: [.42, 1], sickbed: [.42, 1], lounger: [.4, 1] };
/** seats: how high, how many side by side */
const SEATS = { sweatbench: [.48, 3], chair: [.5, 1], stool: [.54, 1], settle: [.46, 2], form: [.45, 2], pew: [.45, 2], chairstate: [.52, 1], bench: null, seatrow: [.45, 3], couch: [.44, 2], sofa: [.44, 2], armchair: [.44, 1], booth: [.45, 2] };
const EATS = /table|counter|bar|booth/, COOK = new Set(['hearth', 'hoodhearth', 'stove', 'cooker', 'hob', 'range', 'oven', 'brazier', 'worktop', 'copper', 'firepit']);
const TRADES = { anvil: 'hammering', forge: 'hammering', workbench: 'hammering', sbench: 'hammering', bench: 'hammering', lastbench: 'hammering', lathe: 'hammering', stampress: 'hammering', cuttingtable: 'knead', trough: 'knead', dipframe: 'knead', dyevat: 'stir', vat: 'stir', tub: 'stir', loom: 'knead', wheel: 'knead', mortar: 'stir', labbench: 'knead', distillery: 'stir', furnace: 'hammering', grindstone: 'knead', choppingblock: 'hammering', toolwall: null, serverrack: null };
const SELLS = new Set(['counter', 'till', 'worktop', 'barback', 'coffeebar', 'hatch', 'wcstall', 'meatcase', 'stall']), GOODS = new Set(['shelf', 'clothshelf', 'ironrack', 'rack', 'cupboard', 'bookstack', 'fridges', 'clothesrail', 'bin', 'crate', 'sack', 'basket', 'stillage']);
const ALTARS = new Set(['altar', 'highaltar', 'lectern', 'pulpit', 'readingdesk', 'image', 'shrine', 'screenwall', 'board']);
// rooms people sit and eat in, and rooms they sleep in (some, like a one-room flat, are both)
const LIVING = { has: (t) => /^(hall|kitchen|parlour|tap|great|open|bedsit|bosshall|crewkitchen|refectory|foyer|lobby|atrium|canteen|dining|veranda|warming|solar|court|mcourt|garth|garden)$|lounge|living|barroom|staffroom|breakroom|commonroom|guesthall|greathall|mainhall|masterhall|undercover/.test(t) }, QUIET = { has: (t) => /chamber|^guest$|garret|loft|dorter|boarders|ward$|bed|bunk|podhall|cots|cell|lodging|infirmary|quarantine|oncall|kidsroom|masterroom|bossroom|solar|^great$/.test(t) };

/** What somebody plays at home of an evening: one of the setting's instruments that is played on a chair. r: 0..1. */
function homeInstrument(style, r, skirted) { const S = ACTS[style] ?? ACTS.medieval, list = [...new Set([...S.street, ...S.tavern].flat())].filter((k) => onChair(k, skirted) && !['gong', 'taepyeongso', 'suona', 'bugle', 'lur', 'horn'].includes(k)); return list[Math.floor(r * list.length) % list.length] ?? 'lute'; }
/** Chairs somebody of the party can sit down on to play: [{ x, z, h, turn, from }] on a floor, from: where they step up to it,
 *  which is the free floor before their knees. A stool or a bench at a table is sat on with the back to the table; a chair
 *  drawn up to one is left alone. */
export function chairsIn(I, W) { const L = I.levels.get(W.f), props = L?.F.props || [], tucked = tuckSeats(props), out = [];
  for (const p of props) { const S = SEATS[p.type]; if (!S || p.type === 'pew' || p.type === 'sweatbench' || p.type === 'booth') continue; const tk = tucked.get(p), loose = p.type === 'stool' || p.type === 'form'; if (tk && !loose) continue;
    const cx = p.x + p.w / 2 + (tk ? tk.dx : 0), cz = I.Di - (p.y + p.h / 2 + (tk ? tk.dy : 0)), along = p.rot % 2 === 0, wide = along ? p.w : p.h, m = Math.max(1, Math.round(wide)), base = TURN[p.rot] ?? 0;
    for (const turn of tk ? [(TURN[tk.rot] ?? 0) + Math.PI] : loose ? [0, 1, 2, 3].map((k) => TURN[k]) : [base]) { let any = false; for (let k = 0; k < m; k++) { const s = m > 1 ? ((k + .5) / m - .5) * wide * .86 : 0, x = cx + s * Math.cos(base), z = cz - s * Math.sin(base), fx = Math.floor(x + Math.sin(turn) * .95), fy = Math.floor(I.Di - z - Math.cos(turn) * .95);
      if (!W.cellOK(fx, fy) || L.roomAt(fx, fy) !== L.roomAt(p.x, p.y)) continue; any = true; out.push({ x, z, h: S[0], turn, from: [fx + .5, I.Di - fy - .5] }); } if (any) break; } }
  return out; }

/**
 * I: the built interior; W: the party's walk in it. people: [{ who (as townFolk drew them), seed, kid, job, doing, staff, lives:
 * they live here, brief: they came for a moment }]; waiting: the same, for whoever may come in later. most: how many at once.
 */
export function peopleIndoors(I, W, { people, waiting = [], set, seed = 1, most = 26, evening = false, tones, keep = [], band = [], music = null, day = 0 } = {}) {
  // the musicians (music.js bandIn) come last in the list: they keep to their places and have no part in the rest
  const { levels, Wi, Di, pl } = I, guests = people.length + waiting.length, all = [...people, ...waiting, ...band.map((q, k) => ({ seed: seed * 57 + k * 19 + 5, kid: false, job: 'musician', plays: q.k, doing: 'perform', staff: true, lives: false }))]; if (!all.length) return null;
  // of an evening somebody of the house may take out an instrument and play for the others (music: the setting's style)
  const homes = music && evening && !band.length ? people.filter((p) => p.lives && !p.kid && !p.staff && p.doing === 'family') : [], tune = (n) => { const v = Math.sin((seed + day * 7.3 + n) * 12.9898) * 43758.5453; return v - Math.floor(v); };
  const soloist = homes.length && tune(1) < .35 ? homes[Math.floor(tune(2) * homes.length)] : null; if (soloist) soloist.plays = homeInstrument(music, tune(3), soloist.who?.skirted);
  const F3 = townFolk(all.map((p) => ({ ...p, turn: 0, bath: p.doing === 'bathe' && !p.kid })), { set, seed, tools: 6, tones }); F3.group.userData.shared = true; I.scene.add(F3.group);
  const shade = new THREE.InstancedMesh(new THREE.CircleGeometry(.24, 16).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: .28, depthWrite: false }), all.length); shade.frustumCulled = false; I.scene.add(shade);
  let a = (seed * 2654435761) | 0; const rnd = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }, pick = (l) => l[Math.floor(rnd() * l.length)];

  // ---- the floors: where a foot can go, and what stands there
  const K = (x, y) => x + ',' + y, floors = new Map();
  for (const [f, L] of levels) { const Y = L.yard, shut = new Set();
    for (const [x0, z0, x1, z1] of Y ? L.segs.concat(Y.segs) : L.segs) { if (Math.abs(x0 - x1) < .3) { const X = Math.round((x0 + x1) / 2); for (let z = Math.min(z0, z1); z < Math.max(z0, z1) + .01; z += .25) shut.add('v' + X + ',' + Math.floor(Di - z)); } else { const Z = Math.round(Di - (z0 + z1) / 2); for (let x = Math.min(x0, x1); x < Math.max(x0, x1) + .01; x += .25) shut.add('h' + Math.floor(x) + ',' + Z); } }
    // an opening narrower than a cell still counts as shut above; a door's own cell edge is open again
    const room = (x, y) => (y >= Di ? Y?.roomAt(x, y - Di) : y >= 0 ? L.roomAt(x, y) : null) || null, open = (x, y) => !!room(x, y) && !(y >= Di ? Y.block.has(K(x, y)) : L.block.has(K(x, y)));
    const wall = (x, y, dx, dy) => { const mx = x + .5 + dx / 2, mz = Di - (y + .5 + dy / 2); return (Y ? L.segs.concat(Y.segs) : L.segs).some(([x0, z0, x1, z1]) => dx ? Math.abs((x0 + x1) / 2 - mx) < .3 && Math.abs(x0 - x1) < .3 && mz > Math.min(z0, z1) - .12 && mz < Math.max(z0, z1) + .12 : Math.abs((z0 + z1) / 2 - mz) < .3 && Math.abs(z0 - z1) < .3 && mx > Math.min(x0, x1) - .12 && mx < Math.max(x0, x1) + .12); };
    const ways = new Map(), step = (x, y, dx, dy) => { const k = x + ',' + y + ',' + dx + ',' + dy; let v = ways.get(k); if (v === undefined) ways.set(k, v = open(x + dx, y + dy) && !wall(x, y, dx, dy)); return v; };
    const props = [...(L.F.props || []).map((p) => ({ ...p, Y: p.y })), ...(Y ? (Y.F.props || []).map((p) => ({ ...p, Y: p.y + Di })) : [])];
    floors.set(f, { f, L, room, open, step, props, spots: [] }); }
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  /** the way over a floor, cell by cell, or null */
  const path = (fl, from, to) => { if (from[0] === to[0] && from[1] === to[1]) return []; const prev = new Map([[K(...from), null]]), q = [from]; for (let i = 0; i < q.length && i < 4000; i++) { const [x, y] = q[i]; if (x === to[0] && y === to[1]) { const way = []; for (let c = q[i]; prev.get(K(...c)); c = prev.get(K(...c))) way.unshift(c); return way; } for (const [dx, dy] of dirs) { const n = [x + dx, y + dy]; if (prev.has(K(...n)) || !fl.step(x, y, dx, dy)) continue; prev.set(K(...n), q[i]); q.push(n); } } return null; };
  const street = (levels.get(0)?.F.doors || []).find((d) => d.street && !d.steps), doorAt = [street?.x ?? pl.doorX ?? 0, 0];
  const depth = (x, y) => Math.hypot(x - doorAt[0], y - doorAt[1]);

  // ---- the spots: a bed, a seat, a work place, a bit of floor
  for (const fl of floors.values()) { const { props, spots, open, room } = fl, near = (x, y) => dirs.map(([dx, dy]) => [x + dx, y + dy]).filter(([X, Y]) => open(X, Y)), add = (s) => { s.f = fl.f; s.busy = -1; spots.push(s); return s; };
    const doorways = new Set((fl.L.F.doors || []).flatMap((d) => { const [way, x, y] = String(d.e || '').split(',').map((v, i) => (i ? +v : v)); return way === 'h' ? [K(x, y), K(x, y - 1)] : [K(x, y), K(x - 1, y)]; }));
    const beside = (p, prefer) => { const cs = []; for (let j = 0; j < p.h; j++) for (let i = 0; i < p.w; i++) for (const c of near(p.x + i, p.Y + j)) if (!room(p.x, p.Y) || room(...c) === room(p.x, p.Y)) cs.push(c); if (!cs.length) return null; return prefer ? cs.sort((c, d) => prefer(d) - prefer(c))[0] : cs[Math.floor(cs.length / 2)]; };
    const tucked = tuckSeats(props, (p) => p.Y);   // chairs drawn pushed in to their table: people sit where the chair is drawn, not in the plan cell
    for (const p of props) { const tk = tucked.get(p), one = p.w === 1 && p.h === 1, cx = p.x + p.w / 2 + (tk ? tk.dx : 0), cz = Di - (p.Y + p.h / 2 + (tk ? tk.dy : 0)), t = room(p.x, p.Y)?.t ?? '', turn = (tk && one ? TURN[tk.rot] : TURN[p.rot]) ?? 0, sin = Math.sin(turn), cos = Math.cos(turn), along = p.rot % 2 === 0, wide = along ? p.w : p.h;
      const local = (lx, lz) => [cx + lx * cos + lz * sin, cz - lx * sin + lz * cos];
      if (BEDS[p.type]) { const [h, n] = BEDS[p.type], c = beside(p); if (c) for (let k = 0; k < n; k++) { const [x, z] = local(n > 1 ? (k ? .36 : -.36) * wide / 2 : 0, .7); add({ kind: 'bed', t, x, z, h, turn, c, sick: p.type === 'sickbed' }); } continue; }
      if (SEATS[p.type]) { const [h, n] = SEATS[p.type]; let face = turn; const board = p.type === 'pew' ? null : props.filter((q) => EATS.test(q.type) || q.type === 'desk').map((q) => { const qx = Math.max(q.x + .3, Math.min(cx, q.x + q.w - .3)), qz = Math.max(Di - q.Y - q.h + .3, Math.min(cz, Di - q.Y - .3)); return [Math.hypot(qx - cx, qz - cz), qx, qz, q]; }).filter(([d]) => d < 1.5).sort((u, v) => u[0] - v[0])[0];
        if (board && (p.type === 'stool' || p.type === 'form')) face = Math.abs(board[1] - cx) > Math.abs(board[2] - cz) ? Math.sign(board[1] - cx) * Math.PI / 2 : board[2] > cz ? 0 : Math.PI;
        const m = Math.max(1, Math.min(n + (wide > 2 ? 1 : 0), Math.round(wide * 1.2)));
        for (let k = 0; k < m; k++) { const [x, z] = local(m > 1 ? ((k + .5) / m - .5) * wide * .86 : 0, .02), c = beside(p, (q) => -Math.hypot(q[0] + .5 - x, Di - q[1] - .5 - z)); if (c) add({ kind: 'seat', t, x, z, h, turn: face, c, loose: p.type === 'stool' || p.type === 'form', table: board ? (board[3].type === 'desk' ? 'desk' : 'table') : null, pew: p.type === 'pew', ...(p.type === 'sweatbench' ? { bath: 1 } : {}) }); } continue; }
      const face = (c) => { const dx = cx - c[0] - .5, dz = cz - (Di - c[1] - .5); return p.w > p.h ? (dz > 0 ? 0 : Math.PI) : p.h > p.w ? (dx > 0 ? Math.PI / 2 : -Math.PI / 2) : Math.atan2(dx, dz); }, stand = (kind, c, extra) => c && add({ kind, t, x: c[0] + .5, z: Di - c[1] - .5, h: 0, turn: face(c), c, prop: p.type, ...extra });
      // the great bath: places to sit in the water, spaced over the basin inside its rim; the figure sinks to the shoulders (pool models hold water .2-.36 up)
      if (p.type === 'pool') { const c = beside(p); if (c) for (let j = 0; j < p.h; j++) for (let i = 0; i < p.w; i++) { if ((i + j) % 2 || (p.w > 3 && (i === 0 || i === p.w - 1) && (j === 0 || j === p.h - 1))) continue; const x = p.x + i + .5, z = Di - (p.Y + j + .5);
          add({ kind: 'seat', t, x, z, h: -.12, turn: Math.atan2(cx - x, cz - z) + (i + j) % 3 - 1, c, bath: 1, ...(p.for === 'men' || p.for === 'women' ? { sex: p.for } : {}) }); } continue; }
      // a horse's stall: somebody at its door, holding out a hand to the horse
      if (p.type === 'horsestall' && p.horse) { stand('stall', beside(p, (q) => -depth(...q))); continue; }
      if (SELLS.has(p.type)) { const c = beside(p, (q) => depth(...q)), d = beside(p, (q) => -depth(...q)); stand('till', c); if (d && c && K(...d) !== K(...c)) stand('buy', d);
        // a long counter is worked from behind along its length too, on the side away from the street door: a cell apart, so more than one can stand there
        if (Math.max(p.w, p.h) > 1) { const long = p.w >= p.h, n = long ? p.w : p.h, side = (o) => Array.from({ length: n }, (_, k) => (long ? [p.x + k, o] : [o, p.Y + k])), sides = long ? [side(p.Y - 1), side(p.Y + p.h)] : [side(p.x - 1), side(p.x + p.w)];
          const mean = (cs) => cs.reduce((a, q) => a + depth(...q), 0) / cs.length, back = sides.sort((u, v) => mean(v) - mean(u))[0];
          back.forEach((q, k) => { if (k % 2 || !open(...q) || (room(p.x, p.Y) && room(...q) !== room(p.x, p.Y)) || (c && K(...q) === K(...c))) return; stand('till', q, { back: 1, mid: Math.abs(k - (n - 1) / 2) }); }); } }
      else if (COOK.has(p.type) || p.cook) stand('cook', beside(p));
      else if (p.type in TRADES) stand('trade', beside(p, (q) => (p.front || []).some((g) => g[0] === q[0] && g[1] === q[1]) ? 1 : 0), { doing: TRADES[p.type] });
      else if (ALTARS.has(p.type)) stand('altar', beside(p));
      else if (GOODS.has(p.type)) stand('goods', beside(p));
      else if (p.type === 'table' || p.type === 'longtable') { const c = beside(p), d = beside(p, (q) => (c ? Math.hypot(q[0] - c[0], q[1] - c[1]) : 0)); stand('board', c); if (d && K(...d) !== K(...c)) stand('board', d); } }
    // bits of open floor away from the doors, for talk, play, prayer and the broom
    const taken = new Set(spots.map((s) => K(...s.c))), stair = new Set([...(fl.L.F.stair?.need || []), ...(fl.L.F.stair?.block || [])].map((c) => K(...c))), cells = [];
    for (let y = 0; y < Di + (fl.L.yard ? fl.L.yard.F.rows ?? 0 : 0); y++) for (let x = 0; x < Wi; x++) if (open(x, y) && !taken.has(K(x, y)) && !doorways.has(K(x, y)) && !stair.has(K(x, y)) && near(x, y).length >= 3) cells.push([x, y]);
    while (cells.length) { const [x, y] = cells.splice(Math.floor(rnd() * cells.length), 1)[0]; if (spots.some((s) => s.kind === 'floor' && Math.hypot(s.c[0] - x, s.c[1] - y) < 1.3)) continue; add({ kind: 'floor', t: room(x, y).t, x: x + .5, z: Di - y - .5, h: 0, turn: rnd() * 6.28, c: [x, y] }); } }
  const spots = [...floors.values()].flatMap((fl) => fl.spots), reached = new Map();
  const altar = spots.filter((s) => s.kind === 'altar').sort((u, v) => depth(...v.c) - depth(...u.c))[0] || null;

  // ---- who does what, where: the first kind of spot that is free, best rooms first
  const talkers = (s) => all.some((_, j) => S[j]?.spot && S[j].spot !== s && S[j].spot.f === s.f && S[j].spot.kind === 'floor' && Math.hypot(S[j].spot.x - s.x, S[j].spot.z - s.z) < 2.2);
  // customers keep to the rooms that sell
  const sold = new Set(spots.filter((s) => s.f === 0 && (s.kind === 'till' || s.kind === 'buy')).map((s) => s.t)), shopfloor = (s) => s.f === 0 && (sold.size ? sold.has(s.t) : /shop|store|hall|floor/.test(s.t));
  const broom = () => S.some((q) => q?.act === 'sweep_floor');   // one broom to a house
  const wants = (p) => { const n = [], w = (kind, test, act) => n.push([kind, test, act]), living = (s) => LIVING.has(s.t), staffed = p.staff;
    switch (p.doing) {
      case 'sleep': w('bed', (s) => !s.sick && QUIET.has(s.t), 'sleep'); w('bed', (s) => !s.sick, 'sleep'); w('seat', living, 'doze'); return n;
      case 'cook': w('cook', () => true, 'stir'); w('board', () => true, 'knead'); if (!broom()) w('floor', living, 'sweep_floor'); break;
      case 'pray': if (staffed && altar) w('altar', (s) => s === altar, 'lecture'); w('seat', (s) => s.pew, 'sit'); w('floor', (s) => s.f === (altar?.f ?? 0) && s.t !== 'yard', 'pray'); break;
      case 'lessons': if (staffed) { w('altar', () => true, 'lecture'); w('floor', (s) => /schoolroom|classroom|lecture|shelter/.test(s.t), 'lecture'); } w('seat', (s) => /schoolroom|classroom|lecture|shelter/.test(s.t), 'sitread'); w('seat', () => true, 'sitread'); w('floor', () => true, 'listen'); break;
      case 'serve': if (rnd() < .55) w('till', () => true, 'tray'); w('floor', (s) => s.t === 'tap' || living(s), rnd() < .6 || broom() ? 'tray' : 'sweep_floor'); w('cook', () => true, 'stir'); w('till', () => true, 'offer'); break;
      case 'work': if (staffed) { if (p.job === 'keeper') w('till', () => true, 'offer'); w('trade', () => true, null); w('till', () => true, 'offer'); w('seat', (s) => s.table === 'desk', 'writing'); w('goods', () => true, 'offer'); w('seat', (s) => s.table, 'writing'); if (!broom()) w('floor', (s) => s.t !== 'yard' && !QUIET.has(s.t), 'sweep_floor'); } break;
      case 'bathe': w('seat', bathing, 'sit'); w('seat', (s) => s.t !== 'kitchen' && !s.table, 'sitdrink'); w('floor', (s) => s.t !== 'kitchen', 'talk'); return n;
      case 'gaming': w('seat', (s) => s.table && s.t !== 'kitchen', can('sitplay', 'sittalk')); w('seat', (s) => s.t !== 'kitchen', 'sitdrink'); w('floor', (s) => s.t !== 'kitchen', 'talk'); return n;
      case 'stable': w('stall', () => true, 'offer'); w('buy', () => true, 'talk'); w('floor', () => true, 'look'); return n;
      case 'shopping': w('buy', () => true, rnd() < .5 ? 'talk' : 'listen'); w('goods', shopfloor, 'look'); w('floor', shopfloor, 'look'); return n;
      // a café's or bar's guest room is plain "room": its tables first, never the kitchen's (business customers, 2027-01-02)
      case 'tavern': w('seat', (s) => s.table && (s.t === 'tap' || s.t === 'room' || (living(s) && s.t !== 'kitchen')), 'sitdrink'); w('seat', (s) => s.table && (s.t === 'tap' || living(s)), 'sitdrink'); w('seat', (s) => living(s) || s.t === 'open', 'sitdrink'); w('floor', (s) => s.t === 'tap' || s.t === 'room' || (living(s) && s.t !== 'kitchen'), 'talk'); break;
      case 'beat': w('floor', (s) => s.f === 0, 'armsfold'); break;
      case 'chores': case 'sweep': if (rnd() < .5) w('cook', () => true, 'stir'); if (!broom()) w('floor', (s) => s.t !== 'yard' && !QUIET.has(s.t), 'sweep_floor'); break;
      case 'meal': w('seat', (s) => s.table && living(s), can('siteat', 'sitdrink')); w('board', living, can('eat', 'offer')); break; }
    if (p === soloist) { const sat = playing(p.plays, true).name, calm = (s) => living(s) && !s.pew && !s.bath, chair = []; chair.push(['seat', (s) => calm(s) && !s.table, sat], ['seat', (s) => calm(s) && s.table && s.loose, sat], ['floor', living, playing(p.plays).name]); return [...chair, ...n]; }
    if (p.kid) { w('floor', (s) => living(s) || s.t === 'yard', rnd() < .5 ? 'squat' : 'hop'); }
    if (p.doing === 'family' && p.lives && !p.kid && !S.some((q) => q?.act === 'sitsew') && can('sitsew')) w('seat', (s) => living(s) && !s.pew, 'sitsew');   // someone mends by the fire of an evening
    w('seat', (s) => living(s), 'sit'); w('floor', (s) => (living(s) || !QUIET.has(s.t)) && s.t !== 'yard', 'talk'); w('seat', () => true, 'sit'); w('floor', () => true, 'talk'); return n; };
  // separate baths: a men's or women's bath takes only its own (owner 2027-01-02)
  const sexOf = (i) => { const w = F3.who(i); return (w?.fem ?? !!w?.face?.lashes) ? 'women' : 'men'; };
  const S = all.map(() => null);   // each one's state, or null while they are out
  const canReach = (s) => { let ok = reached.get(s); if (ok === undefined) { const F = floors.get(s.f), start = s.f === 0 ? doorAt : (F.L.F.stair?.need || [])[0]; ok = !start || !F.open(...start) || !!path(F, start, s.c); reached.set(s, ok); } return ok; };
  const find = (i, from) => { const p = all[i], fl = from && floors.get(from.f);
    for (const [kind, test, act] of wants(p)) { const list = spots.filter((s) => s.kind === kind && s.busy < 0 && (!s.bath || (test === bathing && !p.kid)) && (!s.sex || s.sex === sexOf(i)) && test(s) && (!from || s.f === from.f) && !(s.f === 0 && s.kind !== 'till' && depth(...s.c) < 1.6)); if (!list.length) continue;
      if (kind === 'floor' && (act === 'talk' || act === 'pray')) list.sort((u, v) => (talkers(v) ? 1 : 0) - (talkers(u) ? 1 : 0)); else for (let k = list.length - 1; k > 0; k--) { const j = Math.floor(rnd() * (k + 1)); [list[k], list[j]] = [list[j], list[k]]; }
      for (const s of list.slice(0, 5)) { if (from) { const way = path(fl, from.c, s.c); if (!way) continue; return { s, act, way }; }
        // someone who can't be walked to from the stairs or the street stands in a cut-off corner: not used
        if (canReach(s)) return { s, act, way: [] }; } }
    return null; };
  const acting = (p, s, act) => { if (act === 'look') return null; if (s.kind === 'trade') act = s.doing; const seated = s.kind === 'seat';
    const alt = { stir: can('stir', 'offer'), knead: can(seated ? 'sit' : 'knead', 'offer'), writing: can(seated ? 'writing' : 'offer', seated ? 'sitread' : 'offer'), tray: can('tray', 'offer'), lecture: can('lecture', 'tell'), armsfold: can('armsfold', 'listen'), sleep: can('sleep') }; act = act in alt ? alt[act] : can(act); if (seated && act && !SITS.has(act) && act !== 'sit' && !/^sit|writing|typing/.test(act)) act = 'sit'; return act; };
  const settle = (i, s, act) => { const q = S[i]; q.spot = s; s.busy = i; q.act = act; q.doing = acting(all[i], s, act); q.stay = s.kind === 'bed' || p_solo(i) ? 1e9 : all[i].brief ? 14 + rnd() * 34 : (s.kind === 'floor' ? 9 : s.kind === 'seat' ? 45 : 22) * (1 + rnd() * 1.6); };
  const p_solo = (i) => all[i] === soloist;
  const seatOf = (q) => q.spot && (q.spot.kind === 'seat' || q.spot.kind === 'bed');
  const come = (i, walk) => { const p = all[i], from = walk ? { f: 0, c: doorAt } : null, got = find(i, from); if (!got) return false; S[i] = { f: got.s.f, c: walk ? doorAt : got.s.c, x: walk ? doorAt[0] + .5 : got.s.c[0] + .5, z: walk ? Di - .1 : Di - got.s.c[1] - .5, way: got.way, k: walk ? 0 : 1, t: rnd() * 5, spot: null, leaves: false, wait: 0 }; settle(i, got.s, got.act); if (!walk) S[i].stay *= rnd(); return true; };
  // spots held for the company's own people before anyone else takes one: the counter for a server, the stove for a cook, the floor beside the street door (off the way in) for a guard
  const kept = keep.map((want) => { const free = spots.filter((s) => s.f === 0 && s.busy < 0 && (want === 'guard' ? s.kind === 'floor' : want === 'cook' ? s.kind === 'cook' || s.kind === 'trade' : s.kind === 'till'));
    const s = want === 'guard' ? free.sort((u, v) => (Math.abs(u.c[0] - doorAt[0]) < 1.5) - (Math.abs(v.c[0] - doorAt[0]) < 1.5) || depth(...u.c) - depth(...v.c))[0] : free.sort((u, v) => (u.kind === 'trade') - (v.kind === 'trade') || (v.back | 0) - (u.back | 0) || (u.mid ?? 0) - (v.mid ?? 0) || depth(...v.c) - depth(...u.c))[0];
    if (s) s.busy = 1e9; return s || null; });
  let inside = 0; const order = people.map((p, i) => i).sort((u, v) => (all[v].staff ? 2 : all[v].lives ? 1 : 0) - (all[u].staff ? 2 : all[u].lives ? 1 : 0)); for (const i of order) if (inside < most && come(i, false)) inside++;
  let next = 6 + rnd() * 14, clock = 0; const M = new THREE.Matrix4(), look = { x: 0, y: 0 }, act = { sx: 0, sz: 0, up: 0, seat: null, doing: null };
  const inUse = (i) => S[i] && !S[i].leaves;
  const players = band.map((q, k) => { const i = guests + k, seated = q.seat !== undefined, d = playing(q.k, seated); return { i, seated, x: q.x, z: Di - q.y, turn: TURN[q.turn] ?? 0, floor: q.up, up: q.up + (seated ? q.seat - SEAT * F3.tall(i) : 0), off: 0, d: { ...d, k: 1, t: 0, sits: SITS.has(d.name) } }; });
  const band0 = players.length ? { x: players.reduce((a, q) => a + q.x, 0) / players.length, z: players.reduce((a, q) => a + q.z, 0) / players.length } : null, dancing = (levels.get(0)?.F.props || []).filter((p) => p.type === 'dancefloor'), floored = (q) => dancing.some((p) => q.x >= p.x && q.x <= p.x + p.w && Di - q.z >= p.y && Di - q.z <= p.y + p.h);
  let heard = band0, asked = null; const solo = soloist ? people.indexOf(soloist) : -1, ways = soloist ? { sat: playing(soloist.plays, true), up: playing(soloist.plays) } : null;
  /** the one of the house who plays, while they do: { k, x, z, f } */
  const soloNow = () => { const q = solo >= 0 ? S[solo] : null; return q && !q.way.length && !q.leaves && q.k > .9 && (q.doing === ways.sat.name || q.doing === ways.up.name) ? { k: soloist.plays, x: q.spot.x, z: q.spot.z, f: q.f } : null; };

  return {
    group: F3.group, all, kept, get here() { return S.map((q, i) => (q ? { i, ...q, person: all[i] } : null)).filter(Boolean); },
    tick(dt, party) { clock += dt; if (soloist) heard = asked ?? soloNow(); F3.begin(null); shade.count = 0; next -= dt;
      if (next < 0) { next = 9 + rnd() * 22; const out = []; for (let i = people.length; i < guests; i++) if (!S[i]) out.push(i); if (out.length && S.filter(Boolean).length < most) come(pick(out), true); }
      for (const B of players) { if (W.f !== 0) break; B.d.t = (clock / lasts(B.d.name) + B.off) % 1; look.x = B.x + Math.sin(B.turn) * 9; look.y = B.z + Math.cos(B.turn) * 9; act.doing = B.d; if (heard !== band0 && !B.seated) { look.x = heard.x; look.y = heard.z; act.doing = { name: 'listen', t: (clock / lasts('listen') + B.off) % 1, k: 1, sits: false, tool: null }; }   // they let the party play
        act.seat = null; act.sx = act.sz = 0; act.up = 0; F3.place(B.i, B.x, B.up, B.z, dt, look, act); const g = 1.5 * F3.tall(B.i); M.makeScale(g, 1, g * .8); M.setPosition(B.x, B.floor + .014, B.z); shade.setMatrixAt(shade.count++, M); }
      for (let i = 0; i < guests; i++) { const q = S[i]; if (!q) continue; const p = all[i], seen = q.f === W.f; let going = false;
        const close = seen ? party.find((m) => Math.hypot(m.x - q.x, m.y - q.z) < 1.5) : null;
        if (q.way.length) { const rise = seatOf(q) && q.k > 0 && q.from; if (rise) q.k = Math.max(0, q.k - dt * 2.4); if (!rise || q.k <= 0) { q.from = null; q.k = 0; const [cx, cy] = q.way[0], tx = cx + .5, tz = Di - cy - .5, d = Math.hypot(tx - q.x, tz - q.z), st = PACE * (p.kid ? 1.3 : 1) * dt, ahead = party.some((m) => Math.hypot(m.x - q.x - (tx - q.x) / (d || 1) * .5, m.y - q.z - (tz - q.z) / (d || 1) * .5) < .42);
            if (ahead && q.wait < 2.5 && seen) q.wait += dt; else { going = true; if (!ahead) q.wait = 0; if (d <= st) { q.x = tx; q.z = tz; q.c = q.way.shift(); } else { q.x += (tx - q.x) / d * st; q.z += (tz - q.z) / d * st; } } } }
        else if (q.leaves) { q.z += PACE * dt; going = true; if (q.z > Di + .5) { S[i] = null; continue; } }
        else { q.k = Math.min(1, q.k + dt * 2.2); q.stay -= dt; if (q.stay <= 0 && !(close && !p.brief)) { const here = q.spot;
            if (p.brief && q.f === 0) { const way = path(floors.get(0), q.c, doorAt); here.busy = -1; q.from = here; q.spot = here; q.way = way || []; q.leaves = true; }
            else { const got = find(i, { f: q.f, c: q.c }); if (got) { here.busy = -1; q.from = seatOf(q) ? here : null; const was = here; settle(i, got.s, got.act); q.way = got.way; if (q.from) q.rising = was; } else q.stay = 20 + rnd() * 20; } } }
        q.t += dt; if (!seen) continue;
        const at = q.from && q.k > 0 ? q.rising ?? q.from : q.spot, sat = at && (at.kind === 'seat' || at.kind === 'bed') && (q.k > 0 && (!q.way.length || q.from)), e = q.k * q.k * (3 - 2 * q.k), tall = F3.tall(i), stands = !going && !sat && !q.way.length;
        act.doing = null; act.seat = null; act.sx = act.sz = act.up = 0;
        if (sat) { act.seat = at; act.sx = (at.x - q.x) * e; act.sz = (at.z - q.z) * e; act.up = (at.kind === 'bed' ? at.h - .06 : at.h - SEAT * tall) * e; const turn = at.turn + (i === solo && at.table ? Math.PI : 0); look.x = q.x + act.sx + Math.sin(turn) * 9; look.y = q.z + act.sz + Math.cos(turn) * 9; }   // (whoever plays turns their back to the table)
        else if (stands && close && at.kind !== 'trade' && at.kind !== 'cook') { look.x = close.x; look.y = close.y; }
        else if (stands) { let mate = null; if (at.kind === 'floor' && q.act !== 'sweep_floor' && q.act !== 'pray') for (let j = 0; j < all.length; j++) if (j !== i && S[j] && S[j].f === q.f && !S[j].way.length && Math.hypot(S[j].x - q.x, S[j].z - q.z) < 2.2) { mate = S[j]; break; }
          const to = q.act === 'pray' && altar ? altar : mate; look.x = to ? to.x : q.x + Math.sin(at.turn) * 9; look.y = to ? to.z : q.z + Math.cos(at.turn) * 9; }
        let name = going || (q.way.length && !sat) ? null : q.doing;
        if (name === 'talk' && at?.kind === 'buy') name = ['talk', 'offer', 'listen'][Math.floor(clock / 2.6 + i * .37) % 3];   // at the counter: asks, pays, waits
        else if (name === 'talk') name = Math.floor(clock / 3.2 + i * .37) % 2 ? 'talk' : 'listen'; else if (name === 'sit' && at?.table) name = Math.floor(clock / 4.1 + i * .61) % 3 ? 'sit' : 'sittalk';
        // whoever stands about near the musicians listens to them, claps along, and dances where there is room to
        if (heard && stands && !close && at.kind === 'floor' && name && /^(talk|listen)$/.test(name) && Math.hypot(heard.x - q.x, heard.z - q.z) < 6.5) { look.x = heard.x; look.y = heard.z; const r = Math.abs(Math.sin(i * 12.99 + Math.floor(clock / 13 + i * .3) * 78.2)) % 1; name = r < (floored(q) ? .8 : .2) ? 'dance' : r < .6 ? 'clap' : 'listen'; }
        if (close && stands && name && /^(talk|listen|offer|sweep_floor|tray)$/.test(name) && at.kind !== 'till') name = null;
        if (name) { const d = (q.d ??= {}), W0 = i === solo ? (name === ways.sat.name && sat ? ways.sat : name === ways.up.name ? ways.up : null) : null; d.name = name; d.t = (q.t / lasts(name)) % 1; d.k = q.k; d.sits = SITS.has(name); d.tool = W0 ? W0.tool : NEEDS[name] ? 'extra:' + NEEDS[name] : null; d.also = W0?.also ?? null; act.doing = d; }
        F3.place(i, q.x, 0, q.z, dt, look, act); if (!(sat && at.kind === 'bed')) { M.makeScale(1.5 * tall, 1, 1.2 * tall); M.setPosition(q.x + act.sx, .014, q.z + act.sz); shade.setMatrixAt(shade.count++, M); } }
      shade.instanceMatrix.needsUpdate = true; F3.end(); },
    /** somebody of the party plays for the room from here ({ x, z }), or no longer does */
    hear(at) { asked = at ?? null; heard = asked ?? band0; },
    /** the one of the house who plays just now, on the party's floor, or null */
    get solo() { const q = soloist ? soloNow() : null; return q && q.f === W.f ? q : null; },
    /** whoever stands or sits nearest a spot on the party's floor */
    nearest(x, z, r = 1.35) { let best = null, bd = r; if (W.f === 0) for (const B of players) { const d = Math.hypot(B.x - x, B.z - z); if (d < bd) { bd = d; best = { person: all[B.i], look: F3.who(B.i), asleep: false, plays: all[B.i].plays }; } } for (let i = 0; i < guests; i++) { const q = S[i]; if (!q || q.f !== W.f) continue; const on = q.spot && q.k > .5 && seatOf(q) ? q.spot : q, d = Math.hypot(on.x - x, on.z - z); if (d < bd) { bd = d; best = { person: all[i], look: F3.who(i), asleep: q.doing === 'sleep' && !q.way.length, plays: i === solo ? soloNow()?.k : undefined }; } } return best; },
    inUse, spots, can: canReach,
    dispose() { F3.drop?.(); shade.geometry.dispose(); shade.material.dispose(); },
  };
}
