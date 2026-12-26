// @ts-nocheck
// A building's rooms as a world maker drew or furnished them (shared interior.ts, the world's `edits.interiors`), as a
// plan the interior scene builds like any other. A drawing's walls are cells and its bottom row is the street side; the
// scene's walls stand on the edges between cells and its first row is the street's. So a wall between two rooms becomes
// floor of the room west or north of it, with the wall on its far edge.

/** What each room is, by what the building is used as and what the room is for. */
const MAIN = { home: 'hall', hall: 'hall', tavern: 'tap', shop: 'shop', workshop: 'workshop', worship: 'chapel', clinic: 'infirmary', guard: 'guardroom', study: 'study', training: 'traininghall', store: 'goods', workroom: 'workshop' };
const BACK = { home: 'kitchen', tavern: 'kitchen', shop: 'goods', worship: 'vestry' };
const NAMES = { tap: 'Taproom', chapel: 'Chapel', infirmary: 'Infirmary', guardroom: 'Guardroom', study: 'Study', traininghall: 'Training hall', vestry: 'Vestry', service: 'Back room' };
const FLOOR = { chapel: 'pave', kitchen: 'worn', goods: 'boards', service: 'boards', study: 'floor', shop: 'floor', chamber: 'floor' };
/** The scene's piece for each kind of furniture, the most cells across one piece takes, and whether it is flat to a wall. */
const PIECE = {
  table: ['table', 2], chair: ['chair', 1], counter: ['counter', 3], shelf: ['shelf', 1], hearth: ['hearth', 2], crate: ['crate', 1], barrel: ['barrel', 1], altar: ['altar', 3],
  bench: ['form', 2], workbench: ['workbench', 2], furnace: ['forge', 2], desk: ['desk', 1], bookshelf: ['bookstack', 3], rack: ['armsrack', 2], plant: ['planter', 1], lamp: ['candlestand', 1],
  longtable: ['longtable', 3], drawers: ['dresser', 2], bed: ['bed', 1], bed_double: ['greatbed', 2], bed_bunk: ['bunk', 1],
};
const BOARDS = new Set(['table', 'longtable', 'desk', 'counter', 'workbench']);
/** The plan cell behind a piece, by its turn. */
const BEHIND = [[0, 1], [-1, 0], [0, -1], [1, 0]];

/** The plan of `rooms` (shared WorldInterior). `H` is the house its door belongs to. */
export function planByHand(rooms, H = null) {
  const { width, height, ground } = rooms, at = (x, y) => (x < 0 || y < 0 || x >= width || y >= height ? '#' : ground[y * width + x]);
  // ---- which room each cell is of
  const own = new Array(width * height).fill(-1), inRoom = (q, x, y) => (q.cells ? q.cells.includes(y * width + x) : x >= q.x && x < q.x + q.w && y >= q.y && y < q.y + q.h);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) if (at(x, y) === '.') own[y * width + x] = rooms.rooms.findIndex((q) => inRoom(q, x, y));
  // (floor no room lays claim to is of the first)
  for (let i = 0; i < own.length; i++) if (ground[i] === '.' && own[i] < 0) own[i] = 0;
  const first = own.slice(), looks = (x, y, dx, dy, of = first) => { for (let k = 1; k <= 2; k++) { const X = x + dx * k, Y = y + dy * k; if (X < 0 || Y < 0 || X >= width || Y >= height) return -1; const q = of[Y * width + X]; if (q >= 0) return q; } return -1; };
  for (const pass of [0, 1]) { const now = own.slice(); for (let y = 1; y < height - 1; y++) for (let x = 1; x < width - 1; x++) { const i = y * width + x; if (own[i] >= 0) continue; const from = pass ? now : first;
    const w = looks(x, y, -1, 0, from), e = looks(x, y, 1, 0, from), n = looks(x, y, 0, -1, from), s = looks(x, y, 0, 1, from); if (w >= 0 && e >= 0) own[i] = w; else if (n >= 0 && s >= 0) own[i] = n; } }
  // ---- the plan's own cells: as far as there is floor, the street row first
  let x0 = width, x1 = 0, y0 = height; for (let i = 0; i < own.length; i++) if (own[i] >= 0) { const x = i % width, y = Math.floor(i / width); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); }
  const bottom = height - 2, Wi = x1 - x0 + 1, Di = bottom - y0 + 1, X = (x) => x - x0, Y = (y) => bottom - y, roomOf = (px, py) => (px < 0 || py < 0 || px >= Wi || py >= Di ? -1 : own[(bottom - py) * width + px + x0]);
  const plan = rooms.rooms.map((q, k) => { const cells = []; for (let py = 0; py < Di; py++) for (let px = 0; px < Wi; px++) if (roomOf(px, py) === k) cells.push([px, py]); if (!cells.length) return null;
    const t = q.use === 'sleep' ? 'chamber' : q.use === 'back' ? BACK[rooms.use] || 'service' : MAIN[rooms.use] || 'hall', xs = cells.map((c) => c[0]), ys = cells.map((c) => c[1]);
    const box = { t, x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys), ...(FLOOR[t] && { floor: FLOOR[t] }) };
    // one that is no plain rectangle says which cells are its own
    return cells.length === (box.x1 - box.x0 + 1) * (box.y1 - box.y0 + 1) ? box : { ...box, has: (px, py) => roomOf(px, py) === k }; }).filter(Boolean);
  // ---- doors: a doorway cell went to one room, so its door is on the edge to the other
  const edge = (ax, ay, bx, by) => (ax !== bx ? `v,${Math.max(ax, bx)},${ay}` : `h,${ax},${Math.max(ay, by)}`), doors = [{ e: `h,${X(rooms.door.x)},0`, x: X(rooms.door.x), y: 0, street: 1, a: -1, b: 0 }];
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) if (at(x, y) === 'd') { const px = X(x), py = Y(y), mine = roomOf(px, py);
    for (const [dx, dy] of at(x - 1, y) === '.' && at(x + 1, y) === '.' ? [[1, 0], [-1, 0]] : [[0, -1], [0, 1]]) { const there = roomOf(px + dx, py + dy); if (there >= 0 && there !== mine) { doors.push({ e: edge(px, py, px + dx, py + dy), p: [px, py], q: [px + dx, py + dy], a: mine, b: there }); break; } } }
  // ---- furniture, laid across its cells as the drawing reads them
  const kind = new Map(rooms.furniture.map((q) => [q.x + ',' + q.y, q.kind])), used = new Set(), props = [], rugs = [];
  const wall = (px, py, [dx, dy]) => roomOf(px + dx, py + dy) !== roomOf(px, py), shutBy = (dirs) => dirs.find(Boolean);
  const run = (k, x, y, dx, dy, most) => { let n = 1; while (n < most && kind.get(`${x + dx * n},${y + dy * n}`) === k && !used.has(`${x + dx * n},${y + dy * n}`)) n++; return n; };
  const put = (type, x, y, w, h, rot) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) used.add(`${x + i},${y + j}`); props.push({ type, x: X(x), y: Y(y + h - 1), w, h, rot }); };
  // against the wall a room's far edge now is: a piece that stood by a wall which became floor steps up to it
  for (const q of [...rooms.furniture].sort((a, b) => a.y - b.y || a.x - b.x)) { const key = `${q.x},${q.y}`; if (used.has(key)) continue; const [type, most] = PIECE[q.kind] || ['crate', 1];
    if (q.kind === 'rug') { const w = run('rug', q.x, q.y, 1, 0, 4); let h = 1; while (h < 3 && Array.from({ length: w }, (_, i) => `${q.x + i},${q.y + h}`).every((k) => kind.get(k) === 'rug' && !used.has(k))) h++;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) used.add(`${q.x + i},${q.y + j}`); rugs.push({ x: X(q.x), y: Y(q.y + h - 1), w, h }); continue; }
    if (q.kind.startsWith('bed')) { const long = kind.get(`${q.x},${q.y + 1}`) === q.kind && !used.has(`${q.x},${q.y + 1}`), wide = run(q.kind, q.x, q.y, 1, 0, 2) === 2;
      if (long) { const two = q.kind === 'bed_double' && wide && kind.get(`${q.x + 1},${q.y + 1}`) === q.kind; put(q.kind === 'bed_double' && !two ? 'bed' : type, q.x, q.y, two ? 2 : 1, 2, 0); }
      else if (wide) put(q.kind === 'bed_double' ? 'bed' : type, q.x, q.y, 2, 1, at(q.x + 2, q.y) !== '.' && at(q.x - 1, q.y) === '.' ? 3 : 1);
      else put('pallet', q.x, q.y, 1, 1, 0);
      continue; }
    const px = X(q.x), py = Y(q.y);
    if (q.kind === 'chair') { const rot = [[0, 1, 0], [1, 0, 1], [0, -1, 2], [-1, 0, 3]].find(([dx, dy]) => BOARDS.has(kind.get(`${q.x + dx},${q.y + dy}`)))?.[2] ?? [0, 1, 3, 2].find((r) => wall(px, py, BEHIND[r])) ?? 0; put(type, q.x, q.y, 1, 1, rot); continue; }
    const across = run(q.kind, q.x, q.y, 1, 0, most), down = across > 1 ? 1 : run(q.kind, q.x, q.y, 0, 1, most), upright = down > 1;
    const sides = upright ? [1, 3] : across > 1 ? [0, 2] : [0, 1, 3, 2], rot = shutBy(sides.map((r) => (wall(px, py, BEHIND[r]) ? r + 1 : 0))) ?? sides[0] + 1;
    put(type, q.x, q.y, across, down, rot - 1); }
  const busy = new Set(props.flatMap((p) => Array.from({ length: p.w * p.h }, (_, i) => `${p.x + (i % p.w)},${p.y + Math.floor(i / p.w)}`)));
  for (const p of props) { const [dx, dy] = BEHIND[p.rot], cells = Array.from({ length: p.w * p.h }, (_, i) => [p.x + (i % p.w), p.y + Math.floor(i / p.w)]);
    const drawn = (px, py) => at(px + x0, bottom - py), next = cells.map(([x, y]) => [x + dx, y + dy]).filter(([x, y]) => !cells.some((c) => c[0] === x && c[1] === y));
    if (next.every(([x, y]) => drawn(x, y) === '#' && roomOf(x, y) === roomOf(p.x, p.y) && !busy.has(`${x},${y}`))) { p.x += dx; p.y += dy; next.forEach((c) => busy.add(c.join(','))); } }
  // ---- windows on the walls to the open air, between the pieces that stand there
  const windows = [], doorX = X(rooms.door.x), shut = (px, py) => props.some((p) => px >= p.x && px < p.x + p.w && py >= p.y && py < p.y + p.h && ['shelf', 'hearth', 'bookstack', 'dresser', 'armsrack', 'forge', 'altar', 'greatbed', 'bunk'].includes(p.type));
  const line = (n, each) => { let gap = 1; for (let i = 0; i < n; i++) { const w = gap >= 1 ? each(i) : null; if (w) { windows.push({ kind: 'win', ...w }); gap = -1; } else gap++; } };
  line(Wi, (x) => (roomOf(x, 0) >= 0 && Math.abs(x - doorX) > 0 && !shut(x, 0) ? { side: 'f', i: x, e: `h,${x},0` } : null));
  line(Wi, (x) => (roomOf(x, Di - 1) >= 0 && !shut(x, Di - 1) ? { side: 'b', i: x, e: `h,${x},${Di}` } : null));
  for (const [side, x] of [['l', 0], ['r', Wi - 1]]) line(Di, (y) => (roomOf(x, y) >= 0 && !shut(x, y) ? { side, i: y, e: `v,${side === 'l' ? 0 : Wi},${y}` } : null));
  return { H, tier: 'merchant', kind: 'byhand', byHand: true, Wi, Di, st: 1, P: [], slept: true, floors: [{ f: 0, rooms: plan, doors, windows, props, rugs, stair: null }], yard: null, core: null, doorX, roomNames: NAMES, posts: false };
}
