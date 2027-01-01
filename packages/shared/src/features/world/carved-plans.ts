// Carved dungeon layouts by kind (dungeon panel, 2026-12-31): every carved set gets a planner of its own instead of one
// cave blob or one heap of rectangles for all of them. Caves grow along a joint direction (passages, chambers where they
// meet, dead ends, a loop), lava runs in one winding tube, ice in wide meanders; a sewer is its water first (a channel,
// walkways, bridges, an outfall), a crypt an axial gallery or a catacomb lattice with burial bays, a ruined temple a
// processional axis to one sanctuary. Each planner also sets its pools and its props by place (wall foot, corner, pool
// lip, the deepest room), with caps on the one-off pieces, so a cave never holds seven chests. Pure and seeded.

import type { DungeonGround, DungeonRoom } from "./dungeon-map.js";

export interface CarvedLayout {
  ground: DungeonGround[];
  rooms: DungeonRoom[];
  /** Props set by the planner (-1 none); the way out is added after. */
  props: number[];
  /** Where the way in should be (on a floor cell); else the first room's. */
  way?: { x: number; y: number };
}

type Rnd = () => number;
type Pt = { x: number; y: number };

const pick = <T>(r: Rnd, list: readonly T[]): T => list[Math.floor(r() * list.length)]!;
const range = (r: Rnd, lo: number, hi: number) => lo + Math.floor(r() * (hi - lo + 1));

/** A grid being carved, with the helpers every planner shares. */
class Grid {
  ground: DungeonGround[];
  props: number[];
  /** Props the party steps over (they never cut a way). */
  walkOver: (slot: number) => boolean = () => false;
  constructor(
    readonly w: number,
    readonly h: number,
  ) {
    this.ground = Array.from({ length: w * h }, () => "rock" as DungeonGround);
    this.props = this.ground.map(() => -1);
  }
  in(x: number, y: number, margin = 2) {
    return x >= margin && y >= margin && x < this.w - margin && y < this.h - margin;
  }
  g(x: number, y: number): DungeonGround {
    return x < 0 || y < 0 || x >= this.w || y >= this.h ? "rock" : this.ground[y * this.w + x]!;
  }
  set(x: number, y: number, v: DungeonGround) {
    if (this.in(x, y)) this.ground[y * this.w + x] = v;
  }
  open(x: number, y: number) {
    return this.g(x, y) === "floor" || this.g(x, y) === "liquid";
  }
  floor(x: number, y: number) {
    return this.g(x, y) === "floor";
  }
  rect(x: number, y: number, w: number, h: number, v: DungeonGround = "floor") {
    for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) this.set(xx, yy, v);
  }
  disc(cx: number, cy: number, rx: number, ry: number, r: Rnd, angle = 0, rough = 0.25) {
    const ca = Math.cos(angle),
      sa = Math.sin(angle);
    const R = Math.ceil(Math.max(rx, ry)) + 1;
    const wob = [r(), r(), r()].map((v) => v * 6.28);
    for (let y = -R; y <= R; y++)
      for (let x = -R; x <= R; x++) {
        const u = x * ca + y * sa,
          v = -x * sa + y * ca,
          t = Math.atan2(v, u);
        const k = 1 + rough * (Math.sin(t * 3 + wob[0]!) * 0.5 + Math.sin(t * 5 + wob[1]!) * 0.3 + Math.sin(t * 2 + wob[2]!) * 0.4);
        if ((u / rx) ** 2 + (v / ry) ** 2 <= k * k) this.set(Math.round(cx + x), Math.round(cy + y), "floor");
      }
  }
  /** A winding passage from a to b, `width` wide, wandering along the joint directions. */
  passage(a: Pt, b: Pt, width: number, r: Rnd, wander = 0.45, joint = 0) {
    let x = a.x,
      y = a.y;
    const brush = (cx: number, cy: number) => {
      const lo = -Math.floor((width - 1) / 2);
      for (let dy = lo; dy < lo + width; dy++) for (let dx = lo; dx < lo + width; dx++) this.set(cx + dx, cy + dy, "floor");
    };
    const dirs = [
      [Math.cos(joint), Math.sin(joint)],
      [-Math.sin(joint), Math.cos(joint)],
    ];
    let px = x,
      py = y;
    for (let step = 0; step < 600; step++) {
      brush(Math.round(x), Math.round(y));
      // bridge diagonal steps so the passage stays four-way connected
      if (Math.round(x) !== px && Math.round(y) !== py) brush(Math.round(x), py);
      px = Math.round(x);
      py = Math.round(y);
      const dx = b.x - x,
        dy = b.y - y,
        d = Math.hypot(dx, dy);
      if (d < 1) break;
      // prefer the joint direction closest to the target, wander a little
      const [jx, jy] = (Math.abs(dirs[0]![0]! * dx + dirs[0]![1]! * dy) > Math.abs(dirs[1]![0]! * dx + dirs[1]![1]! * dy) ? dirs[0]! : dirs[1]!) as [number, number];
      const s = Math.sign(jx * dx + jy * dy) || 1;
      let mx = dx / d + jx * s * 0.6 + (r() - 0.5) * wander * 2,
        my = dy / d + jy * s * 0.6 + (r() - 0.5) * wander * 2;
      const m = Math.hypot(mx, my) || 1;
      mx /= m;
      my /= m;
      x = Math.max(2, Math.min(this.w - 3, x + mx));
      y = Math.max(2, Math.min(this.h - 3, y + my));
    }
    brush(b.x, b.y);
  }
  /** Straight run of floor between two points (axis-aligned, L when needed). */
  run(a: Pt, b: Pt, width: number, v: DungeonGround = "floor") {
    const x0 = Math.min(a.x, b.x),
      x1 = Math.max(a.x, b.x),
      y0 = Math.min(a.y, b.y),
      y1 = Math.max(a.y, b.y);
    if (a.y === b.y) this.rect(x0, a.y, x1 - x0 + 1, width, v);
    else if (a.x === b.x) this.rect(a.x, y0, width, y1 - y0 + 1, v);
    else {
      this.rect(x0, a.y, x1 - x0 + 1, width, v);
      this.rect(b.x, y0, width, y1 - y0 + 1, v);
    }
  }
  floorCount() {
    return this.ground.filter((c) => c === "floor").length;
  }
  /** Whether all floor cells are one area (four ways), props that block counted as solid. */
  connected(blocking?: (i: number) => boolean) {
    const W = this.w,
      ok = (i: number) => this.ground[i] === "floor" && !(blocking && blocking(i));
    const first = this.ground.findIndex((_, i) => ok(i));
    if (first < 0) return true;
    const seen = new Uint8Array(this.ground.length);
    const q = [first];
    seen[first] = 1;
    for (let h = 0; h < q.length; h++) {
      const c = q[h]!,
        x = c % W;
      for (const n of [x > 0 ? c - 1 : -1, x < W - 1 ? c + 1 : -1, c - W, c + W])
        if (n >= 0 && n < this.ground.length && !seen[n] && ok(n)) {
          seen[n] = 1;
          q.push(n);
        }
    }
    let total = 0;
    for (let i = 0; i < this.ground.length; i++) if (ok(i)) total++;
    return q.length === total;
  }
  keepLargest() {
    const W = this.w,
      label = new Int32Array(this.ground.length).fill(-1);
    let best = -1,
      bestN = 0;
    for (let i = 0, l = 0; i < this.ground.length; i++) {
      if (this.ground[i] !== "floor" || label[i] !== -1) continue;
      const q = [i];
      label[i] = l;
      for (let h = 0; h < q.length; h++) {
        const c = q[h]!,
          x = c % W;
        for (const n of [x > 0 ? c - 1 : -1, x < W - 1 ? c + 1 : -1, c - W, c + W])
          if (n >= 0 && n < this.ground.length && label[n] === -1 && this.ground[n] === "floor") {
            label[n] = l;
            q.push(n);
          }
      }
      if (q.length > bestN) [best, bestN] = [l, q.length];
      l++;
    }
    for (let i = 0; i < this.ground.length; i++) if (this.ground[i] === "floor" && label[i] !== best) this.ground[i] = "rock";
    // liquid cut off from the floor is rock
    for (let i = 0; i < this.ground.length; i++)
      if (this.ground[i] === "liquid") {
        const x = i % W;
        if (![i - 1, i + 1, i - W, i + W].some((n) => n >= 0 && (n !== i - 1 || x > 0) && this.ground[n] === "floor" || this.ground[n] === "liquid"))
          this.ground[i] = "rock";
      }
  }
  /** Pour liquid on cells (floor only), undone where it would cut the floor in two. */
  pour(cells: Pt[]) {
    const done: number[] = [];
    for (const c of cells) {
      const i = c.y * this.w + c.x;
      if (this.ground[i] === "floor" && this.props[i]! < 0) {
        this.ground[i] = "liquid";
        done.push(i);
      }
    }
    if (!this.connected()) {
      // undo one at a time from the end until it holds, so most of the water stays
      while (done.length && !this.connected()) this.ground[done.pop()!] = "floor";
    }
    return done.length;
  }
  solidN(x: number, y: number) {
    return [
      [0, -1],
      [1, 0],
      [0, 1],
      [-1, 0],
    ].filter(([dx, dy]) => !this.open(x + dx!, y + dy!)).length;
  }
  /** Floor cells free of props in a box, by where they stand. */
  cells(box: DungeonRoom | null, where: Where): Pt[] {
    const out: Pt[] = [];
    const x0 = box ? box.x : 0,
      y0 = box ? box.y : 0,
      x1 = box ? box.x + box.w : this.w,
      y1 = box ? box.y + box.h : this.h;
    for (let y = y0; y < y1; y++)
      for (let x = x0; x < x1; x++) {
        if (!this.floor(x, y) || this.props[y * this.w + x]! >= 0) continue;
        const s = this.solidN(x, y);
        const wet = [
          [0, -1],
          [1, 0],
          [0, 1],
          [-1, 0],
        ].some(([dx, dy]) => this.g(x + dx!, y + dy!) === "liquid");
        let all8 = true;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (!this.floor(x + dx, y + dy)) all8 = false;
        const ok =
          where === "any"
            ? true
            : where === "wall"
              ? s === 1 && !wet
              : where === "corner"
                ? s === 2 && !(this.open(x - 1, y) === this.open(x + 1, y) && this.open(x, y - 1) === this.open(x, y + 1)) && !wet
                : where === "lip"
                  ? wet
                  : where === "open"
                    ? all8
                    : s === 3; // dead end
        if (ok) out.push({ x, y });
      }
    return out;
  }
}

type Where = "any" | "wall" | "corner" | "lip" | "open" | "end";

/** Puts up to n of a prop on cells of a kind, each kept only if every floor cell stays reachable. */
/** A cell in a door opening: a gap of one to three cells in a wall line, the wall ends either side standing between open
 *  floor on both faces of the line (round-48 panel: 2-wide doors plugged, the 1-wide rule caught none). */
function inOpening(G: Grid, x: number, y: number): boolean {
  for (const [ax, ay, nx, ny] of [[1, 0, 0, 1], [0, 1, 1, 0]] as const) {
    let a = 0, b = 0;
    while (a < 4 && G.open(x - ax * (a + 1), y - ay * (a + 1))) a++;
    while (b < 4 && G.open(x + ax * (b + 1), y + ay * (b + 1))) b++;
    if (a + b + 1 > 3) continue;
    const e0 = { x: x - ax * (a + 1), y: y - ay * (a + 1) }, e1 = { x: x + ax * (b + 1), y: y + ay * (b + 1) };
    const faces = (e: { x: number; y: number }) => G.open(e.x + nx, e.y + ny) && G.open(e.x - nx, e.y - ny);
    if (faces(e0) && faces(e1)) return true;
  }
  return false;
}

function place(G: Grid, r0: Rnd, slot: number, n: number, box: DungeonRoom | null, where: Where, walkOver = false): number {
  let put = 0;
  // its own stream, one draw from the plan's per call, so how many tries a rule takes never moves the plan after it (round-49 panels)
  let t = (Math.floor(r0() * 4294967296) >>> 0) || 1;
  const r: Rnd = () => { t = (t + 0x6d2b79f5) >>> 0; let z = t; z = Math.imul(z ^ (z >>> 15), z | 1); z ^= z + Math.imul(z ^ (z >>> 7), z | 61); return ((z ^ (z >>> 14)) >>> 0) / 4294967296; };
  const pool = G.cells(box, where);
  for (let tries = 0; put < n && pool.length && tries < n * 6; tries++) {
    const k = Math.floor(r() * pool.length);
    const c = pool.splice(k, 1)[0]!;
    const i = c.y * G.w + c.x;
    if (G.props[i]! >= 0) continue;
    // never in front of a doorway (round-40 panel: a freezer in a lab's door): a cell beside open floor outside its room
    if (box && [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]].some(([dx, dy]) => { const x = c.x + dx!, y = c.y + dy!; return (x < box.x || x >= box.x + box.w || y < box.y || y >= box.y + box.h) && G.floor(x, y); })) continue;
    // nor in a door opening itself: a cell walled on two opposite sides and open on the other two (round-47 panel)
    if (!G.walkOver(slot) && [c, { x: c.x + 1, y: c.y }, { x: c.x - 1, y: c.y }, { x: c.x, y: c.y + 1 }, { x: c.x, y: c.y - 1 }].some((q) => G.floor(q.x, q.y) && inOpening(G, q.x, q.y))) continue;
    G.props[i] = slot;
    if (!walkOver && !G.connected((j) => G.props[j]! >= 0 && !G.walkOver(G.props[j]!))) {
      G.props[i] = -1;
      continue;
    }
    put++;
  }
  return put;
}

/** Lifts props that wall off any floor (fixed pieces are set without the walk check), nearest the cut-off first. */
function settle(G: Grid) {
  const blocks = (i: number) => G.props[i]! >= 0 && !G.walkOver(G.props[i]!);
  for (let guard = 0; guard < 200 && !G.connected(blocks); guard++) {
    const W = G.w,
      first = G.ground.findIndex((c, i) => c === "floor" && !blocks(i));
    const seen = new Uint8Array(G.ground.length);
    const q = [first];
    seen[first] = 1;
    for (let h = 0; h < q.length; h++) {
      const c = q[h]!,
        x = c % W;
      for (const n of [x > 0 ? c - 1 : -1, x < W - 1 ? c + 1 : -1, c - W, c + W])
        if (n >= 0 && !seen[n] && G.ground[n] === "floor" && !blocks(n)) {
          seen[n] = 1;
          q.push(n);
        }
    }
    // a blocking prop next to the reached area goes
    const lift = G.props.findIndex((_, i) => blocks(i) && [i - 1, i + 1, i - W, i + W].some((n) => seen[n]));
    if (lift < 0) break;
    G.props[lift] = -1;
  }
}

/** Rooms from the order of their distance (walking) from a point: nearest first. */
function byDistance(G: Grid, rooms: DungeonRoom[], from: Pt): DungeonRoom[] {
  const W = G.w,
    d = new Int32Array(G.ground.length).fill(-1),
    s = from.y * W + from.x;
  d[s] = 0;
  const q = [s];
  for (let h = 0; h < q.length; h++) {
    const c = q[h]!,
      x = c % W;
    for (const n of [x > 0 ? c - 1 : -1, x < W - 1 ? c + 1 : -1, c - W, c + W])
      if (n >= 0 && n < G.ground.length && d[n]! < 0 && G.ground[n] === "floor") {
        d[n] = d[c]! + 1;
        q.push(n);
      }
  }
  const of = (rm: DungeonRoom) => {
    let best = 1e9;
    for (let y = rm.y; y < rm.y + rm.h; y++) for (let x = rm.x; x < rm.x + rm.w; x++) if (d[y * W + x]! >= 0) best = Math.min(best, d[y * W + x]!);
    return best;
  };
  return [...rooms].sort((a, b) => of(a) - of(b));
}

/** The open cells of a box, boxed tight (a chamber's room). */
function tight(G: Grid, b: DungeonRoom): DungeonRoom | null {
  let x0 = 1e9,
    y0 = 1e9,
    x1 = -1,
    y1 = -1,
    n = 0;
  for (let y = Math.max(0, b.y); y < Math.min(G.h, b.y + b.h); y++)
    for (let x = Math.max(0, b.x); x < Math.min(G.w, b.x + b.w); x++)
      if (G.open(x, y)) {
        n++;
        x0 = Math.min(x0, x);
        y0 = Math.min(y0, y);
        x1 = Math.max(x1, x);
        y1 = Math.max(y1, y);
      }
  return n >= 6 ? { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 } : null;
}

/** An edge cell a way in can stand near, on a side picked by the seed. */
function sidePoint(G: Grid, r: Rnd, side = Math.floor(r() * 4)): Pt {
  const m = 3;
  return side === 0
    ? { x: range(r, m, G.w - m - 1), y: m }
    : side === 1
      ? { x: G.w - m - 1, y: range(r, m, G.h - m - 1) }
      : side === 2
        ? { x: range(r, m, G.w - m - 1), y: G.h - m - 1 }
        : { x: m, y: range(r, m, G.h - m - 1) };
}

// ───────────────────────── caves ─────────────────────────

function cave(set: string, w: number, h: number, r: Rnd): CarvedLayout {
  for (let attempt = 0; ; attempt++) {
    const G = new Grid(w, h);
    G.walkOver = (s) => FLAT[set]?.includes(s) ?? false;
    const joint = r() * Math.PI;
    const lava = set === "cave_lava",
      ice = set === "cave_ice",
      crystal = set === "cave_crystal";
    const area = w * h;
    // chambers: where joints meet; a lava tube has few, strung along its run
    const nCh = lava ? range(r, 3, 5) : Math.max(3, Math.round(area / range(r, 110, 170)));
    const pts: Pt[] = [];
    const start = sidePoint(G, r);
    pts.push(start);
    for (let t = 0; pts.length < nCh + 1 && t < 400; t++) {
      const p = { x: range(r, 4, w - 5), y: range(r, 4, h - 5) };
      if (pts.every((q) => Math.hypot(q.x - p.x, q.y - p.y) > Math.min(w, h) * 0.3)) pts.push(p);
    }
    const chambers: DungeonRoom[] = [];
    const wide = (lo: number, hi: number) => range(r, lo, hi);
    if (lava) {
      // one tube from the way in through every chamber in order of distance, wide and smooth, a branch that rejoins
      const order = [start, ...pts.slice(1).sort((a, b) => Math.hypot(a.x - start.x, a.y - start.y) - Math.hypot(b.x - start.x, b.y - start.y))];
      for (let i = 1; i < order.length; i++) G.passage(order[i - 1]!, order[i]!, wide(2, 3), r, 0.3, joint);
      if (order.length > 3) G.passage(order[1]!, order[3]!, 2, r, 0.6, joint + 0.7);
    } else {
      // a tree joining every chamber to its nearest joined one, then a loop or two
      const joined = [0];
      const edges: Array<[number, number]> = [];
      while (joined.length < pts.length) {
        let best: [number, number] = [0, 0],
          bd = 1e9;
        for (const a of joined)
          for (let b = 0; b < pts.length; b++) {
            if (joined.includes(b)) continue;
            const d = Math.hypot(pts[a]!.x - pts[b]!.x, pts[a]!.y - pts[b]!.y);
            if (d < bd) [bd, best] = [d, [a, b]];
          }
        edges.push(best);
        joined.push(best[1]);
      }
      for (let k = 0, loops = range(r, 1, 2); k < loops && pts.length > 3; k++) {
        const a = range(r, 1, pts.length - 1),
          b = range(r, 1, pts.length - 1);
        if (a !== b) edges.push([a, b]);
      }
      for (const [a, b] of edges) G.passage(pts[a]!, pts[b]!, ice ? wide(2, 3) : crystal ? wide(1, 2) : pick(r, [1, 2, 2, 3]), r, ice ? 0.25 : 0.5, joint);
    }
    // the chambers themselves, stretched along the joint
    pts.forEach((p, i) => {
      if (i === 0 && r() < 0.6) {
        G.disc(p.x, p.y, 2, 1.6, r, joint);
        return;
      }
      const rx = (lava ? 2.5 : 2.2) + r() * (ice ? 3.5 : 3),
        ry = 1.6 + r() * 2.2;
      G.disc(p.x, p.y, rx, ry, r, joint + (r() - 0.5) * 0.8, crystal ? 0.35 : 0.22);
      chambers.push({ x: Math.round(p.x - rx - 1), y: Math.round(p.y - rx - 1), w: Math.round(rx * 2 + 3), h: Math.round(rx * 2 + 3) });
    });
    // dead-end spurs
    for (let k = 0, spurs = range(r, 2, 3); k < spurs; k++) {
      const floor = G.cells(null, "any");
      if (!floor.length) break;
      const a = pick(r, floor);
      const ang = joint + (r() < 0.5 ? 0 : Math.PI / 2) + (r() < 0.5 ? Math.PI : 0);
      const len = range(r, 3, 6);
      G.passage(a, { x: Math.round(Math.max(3, Math.min(w - 4, a.x + Math.cos(ang) * len))), y: Math.round(Math.max(3, Math.min(h - 4, a.y + Math.sin(ang) * len))) }, 1, r, 0.6, joint);
    }
    G.keepLargest();
    const fl = G.floorCount();
    if ((fl < area * 0.16 || fl > area * 0.5) && attempt < 6) continue;
    let rooms = chambers.map((c) => tight(G, c)).filter((c): c is DungeonRoom => !!c);
    const first = tight(G, { x: start.x - 2, y: start.y - 2, w: 5, h: 5 }) ?? { x: start.x, y: start.y, w: 1, h: 1 };
    rooms = [first, ...byDistance(G, rooms, start)];
    // water: a stream along a passage (rock), a lava river down the tube, meltwater pools, a glowing geode pool
    const deep = rooms[rooms.length - 1]!;
    const pools = rooms.slice(1).filter(() => r() < (ice ? 0.5 : crystal ? 0.55 : lava ? 0.6 : 0.4));
    if (crystal) pools.push(deep);
    for (const rm of pools) {
      const cx = rm.x + rm.w / 2,
        cy = rm.y + rm.h / 2,
        pr = Math.max(1, Math.min(rm.w, rm.h) / 2 - 1.6);
      const cells: Pt[] = [];
      for (let y = rm.y; y < rm.y + rm.h; y++)
        for (let x = rm.x; x < rm.x + rm.w; x++) if (Math.hypot(x + 0.5 - cx, (y + 0.5 - cy) * 1.2) < pr && G.solidN(x, y) === 0) cells.push({ x, y });
      G.pour(cells);
    }
    if (lava || set === "cave_rock") {
      // the floor of the widest passages carries the flow: cells with open floor on both sides across the joint
      const cells: Pt[] = [];
      for (let y = 2; y < h - 2; y++)
        for (let x = 2; x < w - 2; x++) {
          if (!G.floor(x, y)) continue;
          let all = true;
          for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (!G.open(x + dx, y + dy)) all = false;
          if (all && (x * 3 + y * 7 + Math.floor(joint * 10)) % (lava ? 2 : 5) === 0) cells.push({ x, y });
        }
      G.pour(cells.slice(0, Math.round(fl * (lava ? 0.12 : 0.05))));
    }
    const minLiquid = lava ? 0.06 : 0;
    if (G.ground.filter((c) => c === "liquid").length < fl * minLiquid && attempt < 6) continue;
    // props by place
    const P = CAVE_PROPS[set] ?? CAVE_PROPS.cave_rock!;
    for (const [slot, n, where, room] of P) {
      const count = typeof n === "number" ? n : range(r, n[0], n[1]);
      if (room === "deep") place(G, r, slot, count, deep, where, G.walkOver(slot));
      else if (room === "each") for (const rm of rooms.slice(1)) place(G, r, slot, count, rm, where, G.walkOver(slot));
      else place(G, r, slot, count, null, where, G.walkOver(slot));
    }
    settle(G);
    return { ground: G.ground, rooms, props: G.props, way: nearestFloor(G, start) };
  }
}

function nearestFloor(G: Grid, p: Pt): Pt {
  let best = p,
    bd = 1e9;
  for (let y = 0; y < G.h; y++)
    for (let x = 0; x < G.w; x++)
      if (G.floor(x, y) && G.props[y * G.w + x]! < 0) {
        const d = Math.abs(x - p.x) + Math.abs(y - p.y) - (G.solidN(x, y) >= 2 ? 0.5 : 0);
        if (d < bd) [bd, best] = [d, { x, y }];
      }
  return best;
}

/** Props the party steps over, by set (as DUNGEON_FLOOR_PROPS). */
const FLAT: Record<string, readonly number[]> = {
  cave_rock: [3, 4, 7],
  cave_ice: [1, 3],
  cave_crystal: [2],
  cave_lava: [2],
  dungeon_crypt: [1],
  dungeon_sewer: [0, 2, 3],
  dungeon_temple: [6],
};

/** [slot, how many (or a range), where, which room: all | each | deep]. One-off pieces are capped at one or two. */
type PropRule = [number, number | [number, number], Where, "all" | "each" | "deep"];
const CAVE_PROPS: Record<string, PropRule[]> = {
  cave_rock: [
    [0, [3, 6], "wall", "all"], // stalagmites
    [1, [1, 2], "wall", "each"],
    [2, [2, 4], "open", "all"], // boulders
    [3, [2, 4], "corner", "all"], // rubble under breakdown
    [4, [2, 5], "lip", "all"], // mushrooms by water
    [4, [1, 3], "corner", "all"],
    [6, 1, "end", "all"], // rope and bucket at a dead end (a shaft)
    [7, [1, 2], "corner", "deep"], // bones at the lair
  ],
  cave_ice: [
    [0, [3, 5], "wall", "all"], // spires
    [1, [2, 3], "wall", "each"], // icicles
    [2, [1, 3], "open", "all"],
    [3, [2, 4], "corner", "all"], // drifts
    [4, 1, "corner", "deep"], // one frozen chest
    [6, [2, 4], "wall", "all"], // ice crystals
    [7, 1, "wall", "deep"], // one frozen adventurer
  ],
  cave_crystal: [
    [0, [2, 4], "wall", "all"],
    [1, [2, 4], "wall", "all"],
    [2, [3, 6], "corner", "all"],
    [3, 1, "open", "deep"], // a geode
    [4, [1, 3], "open", "all"],
    [6, [1, 2], "wall", "all"], // miner's lanterns
    [7, 1, "end", "all"], // a cart at a dead end (old working)
  ],
  cave_lava: [
    [0, [3, 6], "wall", "all"], // basalt columns
    [1, [2, 3], "lip", "all"], // vents by the lava
    [2, [2, 4], "corner", "all"],
    [3, [1, 3], "open", "all"],
    [4, 1, "corner", "deep"], // one scorched chest
    [6, [1, 2], "wall", "all"],
    [7, 1, "open", "deep"], // the dragon skull, once, in the deepest chamber
  ],
};

// ───────────────────────── sewer ─────────────────────────

function sewer(w: number, h: number, r: Rnd): CarvedLayout {
  const G = new Grid(w, h);
  G.walkOver = (s) => FLAT.dungeon_sewer!.includes(s);
  const across = r() < 0.5; // trunk runs east-west
  const L = across ? w : h,
    S = across ? h : w;
  const P = (a: number, b: number): Pt => (across ? { x: a, y: b } : { x: b, y: a });
  const mid = Math.floor(S / 2) + range(r, -4, 4);
  const two = r() < 0.6; // walkways both sides
  // trunk: walk | channel x2 | walk
  // the trunk need not cross the whole map: it may start or stop short (a culvert's end, a later extension)
  const t0 = 3 + (r() < 0.4 ? range(r, 2, Math.floor(L / 6)) : 0),
    t1 = L - 4 - (r() < 0.4 ? range(r, 2, Math.floor(L / 6)) : 0);
  for (let a = t0; a <= t1; a++) {
    G.set(P(a, mid - 1).x, P(a, mid - 1).y, "floor");
    G.set(P(a, mid).x, P(a, mid).y, "liquid");
    G.set(P(a, mid + 1).x, P(a, mid + 1).y, "liquid");
    if (two) G.set(P(a, mid + 2).x, P(a, mid + 2).y, "floor");
  }
  const rooms: DungeonRoom[] = [];
  const box = (a0: number, b0: number, la: number, lb: number): DungeonRoom =>
    across ? { x: a0, y: b0, w: la, h: lb } : { x: b0, y: a0, w: lb, h: la };
  // bridges across the channel every 6-9 cells, and always near both ends
  const bridges = [t0 + 1, t1 - 1];
  for (let a = t0 + range(r, 5, 8); a < t1 - 3; a += range(r, 6, 9)) bridges.push(a);
  // branches: side drains joining the trunk, each with a junction chamber
  const nb = Math.max(2, Math.round(L / 12));
  const joins: number[] = [];
  for (let k = 0; k < nb; k++) {
    const a = Math.round(t0 + 4 + ((t1 - t0 - 8) * (k + 0.5)) / nb) + range(r, -1, 1);
    joins.push(a);
    const up = k % 2 === (r() < 0.5 ? 0 : 1);
    const len = range(r, 4, Math.max(4, Math.floor(S / 2) - 4));
    const edge = up ? mid - 2 : mid + (two ? 3 : 2);
    // junction chamber round the join
    const jb = box(a - 2, mid - 3, 5, two ? 7 : 6);
    for (let yy = jb.y; yy < jb.y + jb.h; yy++)
      for (let xx = jb.x; xx < jb.x + jb.w; xx++) if (G.g(xx, yy) === "rock") G.set(xx, yy, "floor");
    rooms.push(tight(G, jb) ?? jb);
    // the branch drain: a channel one wide with a walkway beside it
    for (let s2 = 0; s2 < len; s2++) {
      const b = up ? edge - s2 : edge + s2;
      if (b < 3 || b > S - 4) break;
      G.set(P(a, b).x, P(a, b).y, "liquid");
      G.set(P(a + 1, b).x, P(a + 1, b).y, "floor");
    }
    const endB = up ? Math.max(3, edge - len) : Math.min(S - 4, edge + len);
    // the branch ends in a cistern chamber or an outlet
    if (r() < 0.6) {
      const cb = box(a - 2, up ? endB - 3 : endB, 5, 4);
      G.rect(cb.x, cb.y, cb.w, cb.h);
      rooms.push(tight(G, cb) ?? cb);
    }
  }
  for (const a of [...bridges, ...joins]) {
    G.set(P(a, mid).x, P(a, mid).y, "floor");
    G.set(P(a, mid + 1).x, P(a, mid + 1).y, "floor");
  }
  // a cistern hall at a branch's end now and then: a pillared tank with a walk round its rim (dungeon panel
  // 2026-12-31: every sewer was one trunk and a few drains)
  if (r() < 0.45) {
    const a = joins[Math.floor(r() * joins.length)]!;
    const up = r() < 0.5;
    const ca = 9 + 2 * range(r, 0, 1),
      cb = 7;
    const b0 = up ? mid - 3 - cb - range(r, 1, 3) : mid + (two ? 4 : 3) + range(r, 1, 3);
    const hb = box(a - Math.floor(ca / 2), b0, ca, cb);
    if (hb.x >= 3 && hb.y >= 3 && hb.x + hb.w <= w - 3 && hb.y + hb.h <= h - 3) {
      G.rect(hb.x, hb.y, hb.w, hb.h);
      G.rect(hb.x + 1, hb.y + 1, hb.w - 2, hb.h - 2, "liquid");
      for (let yy = hb.y + 2; yy < hb.y + hb.h - 2; yy += 2) for (let xx = hb.x + 2; xx < hb.x + hb.w - 2; xx += 2) G.ground[yy * w + xx] = "rock";
      // the walk out to the drain
      const near = up ? hb.y + hb.h : hb.y - 1;
      const toward = up ? mid - 2 : mid + (two ? 3 : 2);
      G.run(across ? { x: a + 1, y: near } : { x: near, y: a + 1 }, across ? { x: a + 1, y: toward } : { x: toward, y: a + 1 }, 1);
      rooms.push(hb);
    }
  }
  // side rooms off the walkway: a smugglers' store, a rat warren, a flushing chamber
  const sideRooms: DungeonRoom[] = [];
  for (let k = 0, n = range(r, 1, 3); k < n; k++) {
    const a = range(r, t0 + 2, t1 - 6);
    const up = r() < 0.5;
    const b0 = up ? mid - 2 - range(r, 2, 4) : mid + (two ? 3 : 2) + range(r, 2, 4);
    const rb = box(a, up ? Math.max(3, b0 - 4) : b0, range(r, 4, 6), 4);
    if (rb.x < 3 || rb.y < 3 || rb.x + rb.w > w - 3 || rb.y + rb.h > h - 3) continue;
    G.rect(rb.x, rb.y, rb.w, rb.h);
    // a short passage to the walkway
    const door = P(a + 1, up ? mid - 2 : mid + (two ? 2 : 1));
    const inner = P(a + 1, up ? rb.y + rb.h - 1 - (across ? 0 : 0) : b0);
    G.run(across ? { x: door.x, y: Math.min(door.y, up ? rb.y + rb.h : rb.y) } : { x: Math.min(door.x, up ? rb.x + rb.w : rb.x), y: door.y }, inner, 1);
    sideRooms.push(rb);
    rooms.push(rb);
  }
  // the trunk itself in thirds, so every stretch has an area
  for (let k = 0; k < 3; k++) {
    const a0 = t0 + Math.floor(((t1 - t0) * k) / 3),
      a1 = t0 + Math.floor(((t1 - t0) * (k + 1)) / 3);
    rooms.push(box(a0, mid - 1, a1 - a0, two ? 4 : 3));
  }
  G.keepLargest();
  // the way in: a ladder in a niche off the walkway at one end
  const end = r() < 0.5 ? t0 + 1 : t1 - 1;
  const nb2 = mid - 2;
  G.set(P(end, nb2).x, P(end, nb2).y, "floor");
  const way = P(end, nb2);
  const first = box(end - 2, mid - 2, 5, 3);
  rooms.unshift(first);
  // props: the outfall grate at the far end, grates along the walk, outlets on the wall, valves at junctions
  const far = P(end === t0 + 1 ? t1 : t0, mid - 1);
  G.props[far.y * w + far.x] = 0;
  place(G, r, 0, range(r, 2, 4), null, "lip", true);
  place(G, r, 1, range(r, 3, 6), null, "wall"); // pipe outlets
  for (const rm of rooms.slice(1, 1 + nb)) place(G, r, 6, 1, rm, "wall"); // a valve at each junction
  place(G, r, 2, range(r, 2, 4), null, "corner", true); // silt and junk
  if (sideRooms[0]) {
    place(G, r, 4, range(r, 2, 3), sideRooms[0], "wall"); // smugglers' crates
    place(G, r, 7, range(r, 1, 2), sideRooms[0], "corner");
  }
  const nest = sideRooms[1] ?? rooms[rooms.length - 4];
  if (nest) place(G, r, 3, range(r, 1, 2), nest, "corner", true);
  settle(G);
    return { ground: G.ground, rooms, props: G.props, way };
}

// ───────────────────────── crypt ─────────────────────────

function crypt(w: number, h: number, r: Rnd): CarvedLayout {
  const G = new Grid(w, h);
  G.walkOver = (s) => FLAT.dungeon_crypt!.includes(s);
  const rooms: DungeonRoom[] = [];
  const catacomb = r() < 0.4;
  let way: Pt;
  if (!catacomb) {
    // an axial gallery from the stair to the burial hall, side galleries lined with tombs
    const across = w >= h;
    const L = across ? w : h,
      S = across ? h : w;
    const P = (a: number, b: number): Pt => (across ? { x: a, y: b } : { x: b, y: a });
    const box = (a0: number, b0: number, la: number, lb: number): DungeonRoom => (across ? { x: a0, y: b0, w: la, h: lb } : { x: b0, y: a0, w: lb, h: la });
    const gw = S >= 24 ? 5 : 3;
    const mid = Math.floor(S / 2) - Math.floor(gw / 2);
    const hallL = range(r, 7, 10);
    const a0 = 3,
      a1 = L - 4 - hallL;
    const vest = box(a0, mid - 1, 4, gw + 2);
    G.rect(vest.x, vest.y, vest.w, vest.h);
    rooms.push(vest);
    G.rect(...(Object.values(box(a0 + 4, mid, a1 - a0 - 4, gw)) as [number, number, number, number]));
    // piers down a wide gallery
    if (gw === 5) for (let a = a0 + 5; a < a1; a += 2) for (const b of [mid + 1, mid + 3]) if ((a - a0) % 4 === 1) G.props[P(a, b).y * w + P(a, b).x] = 7;
    const hall = box(L - 4 - hallL, Math.max(3, mid - range(r, 2, 3)), hallL, Math.min(S - 6, gw + range(r, 4, 6)));
    G.rect(hall.x, hall.y, hall.w, hall.h);
    // side galleries every 5-7 cells, to family vaults or an ossuary
    const sides: DungeonRoom[] = [];
    for (let a = a0 + 6; a < a1 - 2; a += range(r, 5, 7))
      for (const up of [true, false]) {
        if (r() < 0.25) continue;
        const len = range(r, 3, Math.max(3, Math.floor((S - gw) / 2) - 5));
        const b0 = up ? mid - len : mid + gw;
        if (b0 < 4 || b0 + len > S - 4) continue;
        const sg = box(a, b0, 2, len);
        G.rect(sg.x, sg.y, sg.w, sg.h);
        const vault = box(a - 1, up ? b0 - 3 : b0 + len, 4, 3);
        if (vault.x >= 3 && vault.y >= 3 && vault.x + vault.w <= w - 3 && vault.y + vault.h <= h - 3) {
          G.rect(vault.x, vault.y, vault.w, vault.h);
          sides.push(vault);
        }
        rooms.push(sg);
      }
    rooms.push(...sides, box(a0 + 4, mid, a1 - a0 - 4, gw), hall);
    way = P(a0 + 1, mid + Math.floor(gw / 2));
    // tombs along the side galleries' walls, sarcophagi in the vaults
    for (const sg of rooms.filter((rm) => (across ? rm.w === 2 : rm.h === 2))) place(G, r, 0, Math.min(4, Math.floor((across ? sg.h : sg.w) / 2)), sg, "wall");
    sides.forEach((v, i) => (i % 3 === 2 ? place(G, r, 1, range(r, 2, 3), v, "any", true) : place(G, r, 0, 1, v, "wall")));
    // the burial hall: the principal tomb on the axis, braziers in the corners
    const hc = P(Math.round((across ? hall.x : hall.y) + (across ? hall.w : hall.h) * 0.65), mid + Math.floor(gw / 2));
    G.props[hc.y * w + hc.x] = 0;
    place(G, r, 6, 2, hall, "corner");
    place(G, r, 3, 1, sides[sides.length - 1] ?? hall, "corner"); // one chest, hidden in the last vault
  } else {
    // catacomb: a lattice of narrow galleries, burial chambers at some crossings, loops everywhere
    const step = range(r, 5, 6);
    const xs: number[] = [],
      ys: number[] = [];
    for (let x = 3 + range(r, 0, 2); x < w - 4; x += step) xs.push(x);
    for (let y = 3 + range(r, 0, 2); y < h - 4; y += step) ys.push(y);
    for (const y of ys) for (let i = 0; i < xs.length - 1; i++) if (r() < 0.85) G.run({ x: xs[i]!, y }, { x: xs[i + 1]!, y }, 1);
    for (const x of xs) for (let i = 0; i < ys.length - 1; i++) if (r() < 0.85) G.run({ x, y: ys[i]! }, { x, y: ys[i + 1]! }, 1);
    const cross: DungeonRoom[] = [];
    for (const y of ys)
      for (const x of xs)
        if (r() < 0.3) {
          const c = { x: x - 1, y: y - 1, w: 3, h: 3 };
          G.rect(c.x, c.y, c.w, c.h);
          cross.push(c);
        }
    G.keepLargest();
    const start = { x: xs[0]!, y: ys[0]! };
    const ordered = byDistance(G, cross.length ? cross : [{ x: xs[0]! - 1, y: ys[0]! - 1, w: 3, h: 3 }], start);
    // the great chamber at the far crossing
    const far = ordered[ordered.length - 1]!;
    const big = { x: far.x - 1, y: far.y - 1, w: 5, h: 5 };
    G.rect(big.x, big.y, big.w, big.h);
    ordered[ordered.length - 1] = big;
    // gallery stretches as areas too
    const strips: DungeonRoom[] = ys.map((y) => ({ x: xs[0]!, y, w: xs[xs.length - 1]! - xs[0]! + 1, h: 1 }));
    rooms.push({ x: start.x - 1, y: start.y - 1, w: 3, h: 3 }, ...ordered.filter((c) => c !== ordered[0]), ...strips);
    way = nearestFloor(G, start);
    // loculi: the dead galleries' walls are lined with burials (sarcophagi stand in), bones in the chambers
    place(G, r, 0, Math.round(G.floorCount() / 22), null, "wall");
    for (const c of ordered.slice(1, -1)) place(G, r, 1, range(r, 1, 2), c, "any", true);
    G.props[(big.y + 2) * w + big.x + 2] = 0;
    place(G, r, 6, 2, big, "corner");
    place(G, r, 4, range(r, 1, 2), null, "wall"); // a spike trap or two in a gallery
    place(G, r, 3, 1, null, "end");
  }
  G.keepLargest();
  place(G, r, 2, range(r, 2, 4), null, "corner"); // torch stands
  settle(G);
    return { ground: G.ground, rooms, props: G.props, way };
}

// ───────────────────────── ruined temple ─────────────────────────

function temple(w: number, h: number, r: Rnd): CarvedLayout {
  const G = new Grid(w, h);
  G.walkOver = (s) => FLAT.dungeon_temple!.includes(s);
  const rooms: DungeonRoom[] = [];
  // the axis runs north, the way in on the south edge, the sanctuary at the top
  const cx = Math.floor(w / 2) + range(r, -2, 2);
  const court = r() < 0.4;
  const nave = court ? Math.min(w - 10, range(r, 11, 15)) : range(r, 7, 9);
  const top = 3,
    bottom = h - 4;
  const sanct = { x: cx - 3, y: top, w: 7, h: range(r, 4, 5) };
  const hallY = sanct.y + sanct.h + 1;
  const fore = { x: cx - 2, y: bottom - 2, w: 5, h: 3 };
  const hall = { x: cx - Math.floor(nave / 2), y: hallY, w: nave, h: Math.max(5, fore.y - 1 - hallY) };
  for (const b of [sanct, hall, fore]) G.rect(b.x, b.y, b.w, b.h);
  // a cross plan now and then: transept arms across the hall's upper third
  const cross = r() < 0.45 && hall.h >= 9;
  const ty = hall.y + Math.floor(hall.h / 3);
  if (cross) G.rect(Math.max(3, hall.x - 4), ty, Math.min(w - 6, hall.w + 8), 3);
  // doorways between them on the axis
  G.rect(cx - 1, sanct.y + sanct.h, 3, 1);
  G.rect(cx - 1, hall.y + hall.h, 3, 1);
  // piers: two rows down the hall (rock cells drawn as square piers), some fallen
  const fallen: Pt[] = [];
  for (const px of [hall.x + 1, hall.x + hall.w - 2])
    for (let y = hall.y + 1; y < hall.y + hall.h - 1; y += 2) {
      if (cross && y >= ty && y < ty + 3) continue;
      if (r() < 0.3) fallen.push({ x: px, y });
      else G.ground[y * w + px] = "rock";
    }
  // side chambers: priests' rooms, a treasury behind the sanctuary
  const sideW = Math.max(3, Math.floor((w - nave) / 2) - 4);
  const sideRooms: DungeonRoom[] = [];
  for (const left of [true, false])
    for (let y = hall.y; y + 3 < hall.y + hall.h; y += range(r, 4, 6)) {
      if (r() < 0.35) continue;
      const sw = Math.min(sideW, range(r, 3, 5));
      const sx = left ? hall.x - 1 - sw : hall.x + hall.w + 1;
      if (sx < 3 || sx + sw > w - 3) continue;
      const room = { x: sx, y, w: sw, h: 3 };
      G.rect(room.x, room.y, room.w, room.h);
      G.set(left ? hall.x - 1 : hall.x + hall.w, y + 1, "floor");
      sideRooms.push(room);
    }
  const treasury = { x: sanct.x + sanct.w + 1, y: sanct.y, w: 3, h: 3 };
  if (treasury.x + treasury.w <= w - 3) {
    G.rect(treasury.x, treasury.y, treasury.w, treasury.h);
    G.set(sanct.x + sanct.w, sanct.y + 1, "floor");
    sideRooms.push(treasury);
  }
  // ruin: a collapsed corner or two opens the walls into the rock, rubble of fallen drums
  for (let k = 0, n = range(r, 1, 2); k < n; k++) {
    const b = pick(r, [hall, ...sideRooms]);
    G.disc(b.x + (r() < 0.5 ? 0 : b.w), b.y + r() * b.h, 1.6, 1.4, r, 0, 0.4);
  }
  G.keepLargest();
  rooms.push(fore, hall, ...sideRooms, sanct);
  // sunken: water stands in the aisles, deepening toward the sanctuary, the middle a causeway
  const wet: Pt[] = [];
  for (let y = hall.y; y < hall.y + hall.h; y++) {
    const depth = (hall.y + hall.h - y) / hall.h;
    for (let x = hall.x; x < hall.x + hall.w; x++)
      if (Math.abs(x - cx) > 1 && r() < depth * 0.9 && G.solidN(x, y) === 0) wet.push({ x, y });
  }
  if (r() < 0.75) G.pour(wet);
  // props: the altar on the axis, the idol behind it once, braziers flanking, statues at the doors, fallen columns
  G.props[(sanct.y + 2) * w + cx] = 1;
  if (G.floor(cx, sanct.y + 1)) G.props[(sanct.y + 1) * w + cx] = 4;
  for (const dx of [-2, 2]) if (G.floor(cx + dx, sanct.y + 2) && G.props[(sanct.y + 2) * w + cx + dx]! < 0) G.props[(sanct.y + 2) * w + cx + dx] = 7;
  for (const f of fallen) if (G.floor(f.x, f.y)) G.props[f.y * w + f.x] = 2;
  place(G, r, 0, range(r, 1, 2), fore, "corner");
  place(G, r, 3, range(r, 2, 4), null, "corner"); // urns
  if (sideRooms.length) place(G, r, 6, 1, sideRooms[sideRooms.length - 1]!, "any", true); // spilt offerings in the treasury
  place(G, r, 2, range(r, 1, 3), null, "open"); // more fallen drums
  settle(G);
  return mirror({ ground: G.ground, rooms, props: G.props, way: { x: cx, y: fore.y + fore.h - 1 } }, w, h, r() < 0.5, r() < 0.5);
}

/** A layout mirrored left to right and/or top to bottom (a temple's axis may run either way). */
function mirror(l: CarvedLayout, w: number, h: number, fx: boolean, fy: boolean): CarvedLayout {
  if (!fx && !fy) return l;
  const X = (x: number) => (fx ? w - 1 - x : x),
    Y = (y: number) => (fy ? h - 1 - y : y);
  const ground = l.ground.slice(),
    props = l.props.slice();
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      ground[Y(y) * w + X(x)] = l.ground[y * w + x]!;
      props[Y(y) * w + X(x)] = l.props[y * w + x]!;
    }
  const rooms = l.rooms.map((b) => ({ ...b, x: fx ? w - b.x - b.w : b.x, y: fy ? h - b.y - b.h : b.y }));
  return { ground, rooms, props, way: l.way ? { x: X(l.way.x), y: Y(l.way.y) } : l.way };
}

/** The layout of a carved set by its own planner, or null for a set that keeps the old rooms-and-corridors map. */
/** A station's own plan (sci-fi panel 2026-12-31: stations were the fantasy heap of rectangles): a SPINE of modules
 *  either side of a 3-wide main corridor, a HUB with arms out to its modules, or a RING corridor round a core. The way
 *  in is an airlock at one end; each module has one anchor piece by what it is (one reactor in the engine's reactor
 *  hall, specimen tubes in the lab's containment room, planters in rows in the grow bays), the rest in rows against its
 *  walls; the corridors stay clear. */
const STATION_ANCHOR: Record<string, { heart: number; rows: number[]; corridor: number[] }> = {
  station_corridor: { heart: 7, rows: [0, 2, 4, 1, 3], corridor: [6] },
  station_lab: { heart: 0, rows: [1, 4, 6, 3], corridor: [2] },
  station_engine: { heart: 0, rows: [1, 4, 7, 3], corridor: [2, 6] },
  station_hydro: { heart: 3, rows: [0, 2, 1, 4], corridor: [7, 6] },
};
/** What lines the anchor module's walls (the reactor hall's generators and pipe junctions). */
const STATION_HEART_ROWS: Record<string, number[]> = { station_engine: [1, 2], station_lab: [0], station_hydro: [3, 0], station_corridor: [7, 2] };
const STATION_FIRST: Record<string, number[]> = { station_engine: [3, 7, 4], station_corridor: [0, 1, 3], station_hydro: [4, 2], station_lab: [1, 3, 4, 6] };
const STATION_MUST: Record<string, { slot: number; n: number; where: "heart" | "module" }> = {
  station_engine: { slot: 1, n: 2, where: "heart" },
  station_hydro: { slot: 3, n: 4, where: "heart" },
  station_lab: { slot: 1, n: 3, where: "module" },
  station_corridor: { slot: 0, n: 3, where: "module" },
};
function station(set: string, w: number, h: number, r: Rnd, variant?: string): CarvedLayout {
  const G = new Grid(w, h);
  const rooms: DungeonRoom[] = [];
  const kit = STATION_ANCHOR[set]!;
  const across = w >= h;
  const L = across ? w : h,
    S = across ? h : w;
  const box = (a0: number, b0: number, la: number, lb: number): DungeonRoom => (across ? { x: a0, y: b0, w: la, h: lb } : { x: b0, y: a0, w: lb, h: la });
  const P = (a: number, b: number): Pt => (across ? { x: a, y: b } : { x: b, y: a });
  const add = (rm: DungeonRoom) => {
    G.rect(rm.x, rm.y, rm.w, rm.h);
    rooms.push(rm);
    return rm;
  };
  // a cyberpunk station is a cramped hub or ring of units; a space-opera ship runs a spine or a ring down its hull
  const roll = r(),
    family = /cyber/.test(variant ?? "") ? (roll < 0.2 ? roll * 2.25 : roll < 0.7 ? 0.45 + (roll - 0.2) * 0.6 : 0.75 + (roll - 0.7) * 0.8) : /space/.test(variant ?? "") ? (roll < 0.6 ? roll * 0.75 : roll < 0.7 ? 0.45 + (roll - 0.6) * 3 : 0.75 + (roll - 0.7) * 0.8) : roll;
  let way: Pt;
  let airlock: DungeonRoom | undefined;
  let heart: DungeonRoom;
  const modules: DungeonRoom[] = [];
  let coreUp = false;
  if (family < 0.45 || S < 22) {
    // the spine: airlock, a corridor down the long axis, modules either side, the anchor module at the far end
    const mid = Math.floor(S / 2) - 1 + (S >= 24 ? range(r, -3, 3) : 0);   // the spine off the middle now and then
    airlock = add(box(3, mid - 1, 4, 5));
    // a walled airlock: one 2-wide door into the spine (round-5 panel: it was an open bay)
    // a midship spine now and then: the anchor module straddles the spine halfway, modules and a tail room past it
    // (round-40 panel: every space-opera ship the same spine with its hall at the far end)
    const midship = L >= 40 && r() < 0.45;
    coreUp = midship;
    const hx = midship ? Math.floor(L / 2) - 3 + range(r, -1, 1) : L - 12, hw = midship ? 7 : 9;
    add(box(8, mid, L - 8 - 12, 3));
    G.rect(...(Object.values(box(7, mid, 1, 2)) as [number, number, number, number]));
    heart = add(box(hx, Math.max(3, mid - range(r, 3, 5)), hw, Math.min(S - 6, range(r, 9, 12))));
    if (midship) {
      modules.push(add(box(L - 10, Math.max(3, mid - 2), 7, Math.min(7, S - 3 - Math.max(3, mid - 2)))));
      G.rect(...(Object.values(box(L - 12, mid, 2, 2)) as [number, number, number, number]));
    }
    for (const up of [true, false]) {
      let a = 9;
      while (a < L - 14) {
        const la = range(r, 5, 8),
          lb = range(r, 4, Math.max(4, Math.min(8, mid - 5)));
        if (midship) {
          // two bays a side: one before the anchor module and one between it and the tail room, each filling its span
          for (const [a0, a1] of [[9, hx - 1], [hx + hw + 1, L - 11]] as const) {
            if (a1 - a0 < 4) continue;
            const b0 = up ? mid - 1 - lb : mid + 4;
            if (b0 < 3 || b0 + lb > S - 3) continue;
            modules.push(add(box(a0, b0, a1 - a0, lb)));
            G.rect(...(Object.values(box(a0 + range(r, 0, a1 - a0 - 2), up ? mid - 1 : mid + 3, 2, 1)) as [number, number, number, number]));
          }
          break;
        }
        if (a + la > (midship ? L - 11 : L - 13)) break;
        const b0 = up ? mid - 1 - lb : mid + 4;
        if (b0 < 3 || b0 + lb > S - 3) break;
        if (r() < 0.85 || modules.length < (STATION_FIRST[set]?.length ?? 0) + 1) {
          const m = add(box(a, b0, la, lb));
          modules.push(m);
          // its door: a 2-wide gap through the wall to the spine
          const da = a + range(r, 1, la - 3);
          G.rect(...(Object.values(box(da, up ? mid - 1 : mid + 3, 2, 1)) as [number, number, number, number]));
        }
        a += la + 1;
      }
    }
    way = P(4, mid + 1);
  } else if (family < 0.75) {
    // the hub: a square hub, arms to the four sides, a module at each arm's end and the anchor module across from the airlock
    // its hub, airlock and end module shift and size by seed and kind (round-37 panel: every hub at the same coordinates)
    const ca = Math.floor(L / 2) + range(r, -3, 3),
      cb = Math.floor(S / 2) + range(r, -2, 2);
    const hs = range(r, 7, 9), hh = Math.floor(hs / 2);
    const hub = add(box(ca - hh, cb - hh, hs, hs));
    const lock = (airlock = add(box(3, cb - 2, 4, 5)));
    add(box(8, cb - 1, ca - hh - 8, 3));
    G.rect(...(Object.values(box(7, cb - 1, 1, 2)) as [number, number, number, number]));
    const big = set === "station_engine" ? range(r, 10, 12) : set === "station_corridor" ? range(r, 9, 11) : range(r, 7, 10);
    heart = add(box(L - big - 3, Math.max(3, Math.min(S - 3 - big, cb - Math.floor(big / 2))), big, Math.min(big, S - 6)));
    add(box(ca - hh + hs, cb - 1, Math.max(1, heart.x - (ca - hh + hs)), 3));
    for (const up of [true, false]) {
      const len = (up ? cb - hh : S - (cb - hh + hs)) - 3 - 7;
      if (len < 2) continue;
      add(box(ca - 1, up ? cb - hh - len : cb - hh + hs, 3, len));
      const m = add(box(ca - range(r, 4, 6), up ? 3 : S - 3 - 7, range(r, 9, 12), 7));
      modules.push(m);
    }
    // side modules off the arms
    // at least three modules a hub (round-39 panel: a lab of an airlock and one hall); skipped spots are taken again in turn
    const spots = [Math.floor((7 + ca - hh) / 2), Math.floor((ca - hh + hs + heart.x) / 2)].flatMap((at) => [true, false].map((up) => ({ at, up, go: r() < 0.7 })));
    for (const pass of [0, 1])
      for (const { at, up, go } of spots)
        if (pass === 0 ? go : !go && modules.length < Math.max(3, (STATION_FIRST[set]?.length ?? 0) + 1)) {
          const lb = range(r, 4, 6),
            la = range(r, 5, 7);
          const b0 = up ? cb - 1 - lb - 1 : cb + 3;
          if (b0 < 3 || b0 + lb > S - 3) continue;
          const m = add(box(at - Math.floor(la / 2), b0, la, lb));
          modules.push(m);
          G.rect(...(Object.values(box(at, up ? b0 + lb : cb + 2, 2, 1)) as [number, number, number, number]));
        }
    void hub;
    void lock;
    way = P(4, cb);
  } else {
    // the ring: a 2-wide loop round a core module, modules outside it, the airlock on the near side
    const ra0 = 8,
      ra1 = L - 8,
      rb0 = range(r, 8, 10),
      rb1 = Math.max(rb0 + 8, S - range(r, 9, 11));
    add(box(ra0, rb0, ra1 - ra0, 2));
    add(box(ra0, rb1, ra1 - ra0, 2));
    add(box(ra0, rb0, 2, rb1 - rb0 + 2));
    add(box(ra1 - 2, rb0, 2, rb1 - rb0 + 2));
    const lock = (airlock = add(box(2, Math.floor((rb0 + rb1) / 2) - 1, 5, 4)));
    G.rect(...(Object.values(box(7, Math.floor((rb0 + rb1) / 2), 1, 2)) as [number, number, number, number]));
    void lock;
    // the core inside the loop, a wall's width in from it all round
    heart = add(box(ra0 + 3, rb0 + 3, ra1 - ra0 - 6, rb1 - rb0 - 4));
    // the core's doors: one on each long side
    const dc = Math.floor((ra0 + ra1) / 2) + range(r, -3, 3);
    G.rect(...(Object.values(box(dc - 1, rb0 + 2, 2, 1)) as [number, number, number, number]));
    if (r() < 0.6) G.rect(...(Object.values(box(dc + 2, rb1 - 1, 2, 1)) as [number, number, number, number]));
    // modules outside the ring, off its long sides, where there is room
    for (const up of [true, false]) {
      let a = ra0 + 2;
      while (a < ra1 - 8) {
        const la = range(r, 5, 7),
          lb = Math.min(7, up ? rb0 - 4 : S - 3 - (rb1 + 3));
        if (lb >= 3 && (r() < 0.8 || modules.length < (STATION_FIRST[set]?.length ?? 0) + 1)) {
          const m = add(box(a, up ? rb0 - 1 - lb : rb1 + 3, la, lb));
          modules.push(m);
          G.rect(...(Object.values(box(a + 1, up ? rb0 - 1 : rb1 + 2, 2, 1)) as [number, number, number, number]));
        }
        a += la + 2;
      }
    }
    way = P(4, Math.floor((rb0 + rb1) / 2));
  }
  G.keepLargest();
  // the turn drawn before any prop pass, so a change to how props are set leaves the plan as it was (round-46 panel)
  const flipX = r() < 0.5, flipY = r() < 0.5;
  // anchors and rows
  // a midship hall has the spine through its middle: its core stands to one side, off the walkway (round-41 panel)
  const hc = coreUp ? (across ? { x: heart.x + Math.floor(heart.w / 2), y: heart.y + 2 } : { x: heart.x + 2, y: heart.y + Math.floor(heart.h / 2) }) : { x: heart.x + Math.floor(heart.w / 2), y: heart.y + Math.floor(heart.h / 2) };
  if (G.floor(hc.x, hc.y)) G.props[hc.y * w + hc.x] = kit.heart;
  // each module one role, the roles dealt out in turn so none repeats before all are used, and its pieces of that
  // role only (round-38 panel: a reactor hall full of tool carts, a containment lab of beds, names by slot not room)
  // the kind's must-have rooms dealt before the rest (round-40 panel: an engine deck with no control room)
  const shuffle = (list: number[]) => { for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [list[i], list[j]] = [list[j]!, list[i]!]; } return list; };
  const firsts = STATION_FIRST[set] ?? [];
  const roles = [...shuffle(kit.rows.filter((slot) => firsts.includes(slot))), ...shuffle(kit.rows.filter((slot) => !firsts.includes(slot)))];
  // the kind's must-have role is dealt first, so its extra pieces go to a room of that role (round-39 panel: seed storage in a grow bay)
  const mustFirst = STATION_MUST[set];
  if (mustFirst?.where === "module" && roles.includes(mustFirst.slot)) roles.unshift(...roles.splice(roles.indexOf(mustFirst.slot), 1));
  modules.forEach((m, i) => {
    const slot = roles[i % roles.length]!;
    // the water plant holds its basin (round-42 panel: a hydroponics deck with no water in it)
    if (set === "station_hydro" && slot === 2 && m.w >= 5 && m.h >= 5) {
      const bx = m.x + Math.floor(m.w / 2) - 1, by = m.y + Math.floor(m.h / 2) - 1, was = [0, 1].flatMap((dy) => [0, 1].map((dx) => (by + dy) * w + bx + dx));
      G.rect(bx, by, 2, 2, "liquid");
      if (!G.connected()) for (const j of was) G.ground[j] = "floor";
    }
    place(G, r, slot, Math.max(2, Math.floor((m.w + m.h) / 3)), m, "wall");
    if (r() < 0.5) place(G, r, slot, 1, m, "corner");
  });
  for (const slot of STATION_HEART_ROWS[set] ?? []) place(G, r, slot, Math.max(2, Math.floor((heart.w + heart.h) / 4)), heart, "wall");
  // a hall 8 or more across gets free-standing rows of its first piece, an aisle from the wall rows, a gap every fourth
  // cell (round-42 panel: halls 15% full, pieces only along the walls)
  const rowSlot = (STATION_HEART_ROWS[set] ?? [])[0];
  if (rowSlot !== undefined && !coreUp && Math.min(heart.w, heart.h) >= 7) {
    const alongX = heart.w >= heart.h;
    // (never within two cells of the camera-side wall, where the cut squashes them: round-43 panel)
    const lines: number[] = [];
    // the ways through kept clear: no row across the line of a door in the hall's walls (round-43 panel: rows split the party)
    const doorAt = (x: number, y: number) => !(x >= heart.x && x < heart.x + heart.w && y >= heart.y && y < heart.y + heart.h) && G.floor(x, y);
    const doorsX = new Set<number>(), doorsY = new Set<number>();
    // (a door is a short opening, four cells or fewer; a wide one is where the hall runs into its neighbour)
    const runs = (n: number, at: (k: number) => boolean, into: Set<number>, base: number) => {
      for (let k = 0; k < n; ) { if (!at(k)) { k++; continue; } let e = k; while (e < n && at(e)) e++; if (e - k <= 4) for (let q = k - 1; q <= e; q++) into.add(base + q); k = e; }
    };
    runs(heart.w, (k) => doorAt(heart.x + k, heart.y - 1), doorsX, heart.x);
    runs(heart.w, (k) => doorAt(heart.x + k, heart.y + heart.h), doorsX, heart.x);
    runs(heart.h, (k) => doorAt(heart.x - 1, heart.y + k), doorsY, heart.y);
    runs(heart.h, (k) => doorAt(heart.x + heart.w, heart.y + k), doorsY, heart.y);
    // lines run along the hall, off the rows a side door leads in by, three apart, at most two
    { const lo = alongX ? heart.y + 2 : heart.x + 2, hi = alongX ? heart.y + heart.h - 4 : heart.x + heart.w - 3, taken = alongX ? doorsY : doorsX;
      for (let v = lo; v <= Math.max(lo, hi) && lines.length < 3; v++) if (!taken.has(v) && (!lines.length || v - lines[lines.length - 1]! >= 3)) lines.push(v); }
    for (const line of lines)
      for (let t = 2; t < (alongX ? heart.w : heart.h) - 2; t++) {
        if (t % 4 === 1) continue;
        const x = alongX ? heart.x + t : line, y = alongX ? line : heart.y + t;
        if (alongX ? doorsX.has(x) : doorsY.has(y)) continue;
        if (Math.abs(x - hc.x) <= 1 && Math.abs(y - hc.y) <= 1) continue;
        const i = y * w + x;
        if (!G.floor(x, y) || G.props[i]! >= 0) continue;
        G.props[i] = rowSlot;
        if (!G.connected((j) => G.props[j]! >= 0 && !G.walkOver(G.props[j]!))) G.props[i] = -1;
      }
    // whole rows only: a piece left alone on a line (its neighbours dropped for a door or the walk check) is lifted (round-44 panel)
    for (const line of lines)
      for (let t = 2; t < (alongX ? heart.w : heart.h) - 2; t++) {
        const at = (k: number) => (alongX ? line * w + heart.x + k : (heart.y + k) * w + line);
        if (G.props[at(t)] === rowSlot && G.props[at(t - 1)] !== rowSlot && G.props[at(t + 1)] !== rowSlot) G.props[at(t)] = -1;
      }
    // a grow hall waters its racks: a channel down the aisle between the wall row and the first free row (round-42/43 panels)
    if (set === "station_hydro" && alongX) {
      const y = heart.y + 1, cells: number[] = [];
      for (let t = 2; t < heart.w - 2; t++) { const x = heart.x + t, i = y * w + x; if (!doorsX.has(x) && G.floor(x, y) && G.props[i]! < 0) { G.ground[i] = "liquid"; cells.push(i); } }
      if (!G.connected((j) => G.props[j]! >= 0 && !G.walkOver(G.props[j]!))) for (const i of cells) G.ground[i] = "floor";
    }
  }
  // the hall filled to about a fifth by its main pieces wherever rows could not go (round-44/45 panels: pieces deleted, halls bare)
  if (rowSlot !== undefined) {
    let have = 0, area = 0;
    for (let y = heart.y; y < heart.y + heart.h; y++) for (let x = heart.x; x < heart.x + heart.w; x++) if (G.open(x, y)) { area++; if (G.props[y * w + x]! >= 0) have++; }
    const want = Math.floor(area * 0.22) - have;
    if (want > 0) { const got = place(G, r, rowSlot, want, heart, "wall"); if (got < want) place(G, r, rowSlot, want - got, heart, "open"); }
    // a clear ring round the core (round-46 panel: a party member drawn inside the reactor)
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if ((dx || dy) && G.props[(hc.y + dy) * w + hc.x + dx] === rowSlot) G.props[(hc.y + dy) * w + hc.x + dx] = -1;
  }

  // each kind's own working pieces, always there (round-37 panel: engines with no generator, hydroponics with no grow rack)
  const must = STATION_MUST[set];
  if (must) place(G, r, must.slot, must.n, must.where === "heart" || !modules.length ? heart : modules[0]!, "wall");
  for (const slot of kit.corridor) place(G, r, slot, range(r, 2, 4), null, "wall");
  settle(G);
  // area 1 is the airlock the party comes in by (round-4 panel: the words put the way out in another room)
  const ordered = [airlock ?? rooms[0]!, ...modules, heart];
  // turned about by seed, so the way in is not always on the same side (round-3 panel 2026-12-31: one skeleton)
  return mirrored({ ground: G.ground, rooms: ordered, props: G.props, way }, w, h, flipX, flipY);
}

/** A layout flipped left to right and/or top to bottom. */
function mirrored(lay: CarvedLayout, w: number, h: number, fx: boolean, fy: boolean): CarvedLayout {
  if (!fx && !fy) return lay;
  const X = (x: number) => (fx ? w - 1 - x : x),
    Y = (y: number) => (fy ? h - 1 - y : y);
  const ground = lay.ground.slice(),
    props = lay.props.slice();
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      ground[Y(y) * w + X(x)] = lay.ground[y * w + x]!;
      props[Y(y) * w + X(x)] = lay.props[y * w + x]!;
    }
  const rooms = lay.rooms.map((rm) => ({ ...rm, x: fx ? w - rm.x - rm.w : rm.x, y: fy ? h - rm.y - rm.h : rm.y }));
  return { ...lay, ground, props, rooms, ...(lay.way ? { way: { x: X(lay.way.x), y: Y(lay.way.y) } } : {}) };
}

export function carvedLayout(set: string, width: number, height: number, random: Rnd, variant?: string): CarvedLayout | null {
  if (set === "cave_rock" || set === "cave_ice" || set === "cave_crystal" || set === "cave_lava") return cave(set, width, height, random);
  if (set === "dungeon_sewer") return sewer(width, height, random);
  if (set === "dungeon_crypt") return crypt(width, height, random);
  if (set === "dungeon_temple") return temple(width, height, random);
  if (set in STATION_ANCHOR) return station(set, width, height, random, variant);
  return null;
}
