// Turning the dungeon view (owner 2027-01-02: "Tactical combat can turn its view, so should the Overworld").
// The 3D dungeon is drawn for one camera direction: it cuts away the walls between the camera and the party, hangs
// torches and banners on the walls that face the camera, and frames the party for that view. So instead of moving the
// camera, a turn hands the scene the map turned a quarter at a time, and turns every cell going in and out, so the
// callers (DungeonMapView, the walk, the labels) keep working in the map's own cells. Random dressing is drawn from the
// cell's place on the unturned map (scene.js `cellOrigin`), so the same room keeps the same clutter after a turn.
import { UNDERGROUND_PIECES } from '@marinara-engine/shared';

/** Quarter turns, 0 to 3. Each turn brings the map's west side to the bottom of the screen (the camera walks round it
 *  anticlockwise, seen from above). */
export const normTurn = (k) => ((Math.round(k) % 4) + 4) % 4;

/** The cell maps one quarter turn applies, for a map `w` by `h`: `fwd` from the map to the turned map, `back` the
 *  other way. Works for fractions too (a cell's middle is at +.5 in both). */
function quarter(w, h) {
  return { w: h, h: w, fwd: (x, y) => [h - 1 - y, x], back: (x, y) => [y, h - 1 - x] };
}

/** The whole turn for a map `w` by `h`: the turned size, and cells forward and back. */
export function turnFor(w, h, k) {
  let W = w, H = h;
  const steps = [];
  for (let i = 0; i < normTurn(k); i++) { const q = quarter(W, H); steps.push(q); W = q.w; H = q.h; }
  return {
    k: normTurn(k),
    w: W,
    h: H,
    fwd: (x, y) => steps.reduce(([a, b], q) => q.fwd(a, b), [x, y]),
    back: (x, y) => steps.reduceRight(([a, b], q) => q.back(a, b), [x, y]),
  };
}

/** A map turned: its cells, rooms, way in, blocked cells and placed pieces. */
export function turnMap(map, t) {
  if (!t.k) return map;
  const W = map.width, H = map.height, ground = new Array(t.w * t.h), props = new Array(t.w * t.h);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const [a, b] = t.fwd(x, y); ground[b * t.w + a] = map.ground[y * W + x]; props[b * t.w + a] = map.props[y * W + x]; }
  const rect = (r) => { const [ax, ay] = t.fwd(r.x, r.y), [bx, by] = t.fwd(r.x + r.w - 1, r.y + r.h - 1); return { ...r, x: Math.min(ax, bx), y: Math.min(ay, by), w: Math.abs(ax - bx) + 1, h: Math.abs(ay - by) + 1 }; };
  const pt = (p) => { if (!p) return p; const [x, y] = t.fwd(p.x, p.y); return { ...p, x, y }; };
  return {
    ...map,
    width: t.w,
    height: t.h,
    ground,
    props,
    rooms: map.rooms.map(rect),
    entrance: pt(map.entrance),
    ...(map.blocked ? { blocked: new Set([...map.blocked].map((i) => { const [x, y] = t.fwd(i % W, Math.floor(i / W)); return y * t.w + x; })) } : {}),
    // a piece several cells across keeps its footprint: the turned footprint's corner nearest the map's corner
    ...(map.pieces ? { pieces: map.pieces.map((p) => { const D = UNDERGROUND_PIECES[p.name], odd = (p.turn ?? 0) % 2, w = D ? (odd ? D.d : D.w) : 1, d = D ? (odd ? D.w : D.d) : 1, r = rect({ x: p.x, y: p.y, w, h: d }); return { ...p, x: r.x, y: r.y, turn: ((p.turn ?? 0) + t.k) % 4 }; }) } : {}),
  };
}

/** Anything with x and y in cells, turned. */
export const turnPoint = (t, p) => { if (!p) return p; const [x, y] = t.fwd(p.x, p.y); return { ...p, x, y }; };
export const unturnPoint = (t, p) => { if (!p) return p; const [x, y] = t.back(p.x, p.y); return { ...p, x, y }; };

/**
 * The scene mounted with its view turned `k` quarter turns: the same options and the same handle as mountDungeon3d, in
 * the map's own cells. k 0 is the scene as it always was.
 */
export async function mountDungeon3dTurned(mount, host, opts, k) {
  const t = turnFor(opts.map.width, opts.map.height, k);
  if (!t.k) return mount(host, opts);
  const P = (p) => turnPoint(t, p), list = (xs) => xs?.map(P);
  const api = await mount(host, {
    ...opts,
    map: turnMap(opts.map, t),
    cellOrigin: t.back,
    originWidth: opts.map.width,
    at: P(opts.at),
    ...(opts.site ? { site: { ...opts.site, links: list(opts.site.links), traps: list(opts.site.traps) } } : {}),
    people: list(opts.people),
    things: list(opts.things),
    gather: opts.gather?.map((n) => ({ ...n, at: P(n.at) })),
    onPick: opts.onPick && ((x, y) => { const [a, b] = t.back(x, y); opts.onPick(Math.round(a), Math.round(b)); }),
  });
  if (!api) return api;
  return {
    ...api,
    walk: (points, ms) => api.walk(points.map(P), ms),
    place: (at) => api.place(P(at)),
    setPeople: (people) => api.setPeople(list(people)),
    setThings: (things) => api.setThings(list(things)),
    setGather: (nodes) => api.setGather(nodes?.map((n) => ({ ...n, at: P(n.at) }))),
    setFoes: (foes) => api.setFoes(list(foes)),
    partyPoint: () => unturnPoint(t, api.partyPoint()),
    partyAt: () => unturnPoint(t, api.partyAt()),
    screenOf: (x, y) => { const [a, b] = t.fwd(x, y); return api.screenOf(a, b); },
  };
}
