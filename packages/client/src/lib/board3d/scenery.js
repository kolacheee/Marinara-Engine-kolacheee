// @ts-nocheck
// What lies round a fight that has no board: a piece of the place it happens in, built from the boards' own 3D ground,
// trees, rocks, walls, houses and furniture (scene.js), seen from lower down and drawn once into a picture. The fighters
// stand on it as figures (stage.js); a picture costs nothing while the fight goes on.
import * as THREE from 'three';
import { mountBoard3d } from './scene.js';

// How many pictures are still on their way, for a picture drawn once: it waits for them.
let coming = 0;
{ const M = THREE.DefaultLoadingManager, start = M.itemStart, done = M.itemEnd; M.itemStart = (url) => { coming++; start(url); }; M.itemEnd = (url) => { coming--; done(url); }; }

/** How far the ground is tipped back: the stage's figures are seen from the same height. */
export const SCENERY_TILT = 58;

const seeded = (text) => { let h = 2166136261; for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; };
const INDOOR = ['castle', 'mansion', 'dungeon', 'spaceship'];
/** Where the ground meets the back wall, the houses or the wood's edge, down from the picture's top: in squares for
 *  what has a height of its own (so it fills the picture above), in shares of the picture for open country. */
const LINE = { room: { squares: 2 }, town: { squares: 2.2 }, wild: { share: 0.2 }, hull: { share: 0.2 }, afloat: { share: 0.24 } };

/** What stands behind the fighters out of doors, front to back. near: the first rows; far: the rows behind them, each a
 *  chance per square; rise: how many rows a step up takes (0: level ground); side: what stands left and right. */
const WILDS = {
  default: { near: [['forest', 0.4], ['ruin', 0.05]], far: [['forest', 0.78], ['mountain', 0.08]], rise: 2, side: [['forest', 0.3], ['mountain', 0.05]] },
  plains: { near: [['forest', 0.16]], far: [['forest', 0.55]], rise: 0, side: [['forest', 0.1]] },
  forest: { near: [['forest', 0.5]], far: [['forest', 0.92]], rise: 2, side: [['forest', 0.42]] },
  swamp: { near: [['water', 0.4], ['forest', 0.3]], far: [['forest', 0.6], ['water', 0.3]], rise: 0, side: [['water', 0.2], ['forest', 0.25]] },
  snow: { near: [['forest', 0.34], ['mountain', 0.08]], far: [['forest', 0.7], ['mountain', 0.2]], rise: 2, side: [['forest', 0.2], ['mountain', 0.1]] },
  mountains: { near: [['mountain', 0.3], ['forest', 0.15]], far: [['mountain', 0.72], ['forest', 0.14]], rise: 1, side: [['mountain', 0.22], ['forest', 0.1]] },
  desert: { near: [['forest', 0.12], ['mountain', 0.12]], far: [['mountain', 0.4], ['forest', 0.1]], rise: 2, side: [['mountain', 0.1], ['forest', 0.1]] },
  wasteland: { near: [['ruin', 0.2], ['forest', 0.2]], far: [['ruin', 0.34], ['mountain', 0.3], ['forest', 0.1]], rise: 2, side: [['ruin', 0.1], ['forest', 0.15]] },
  ruins: { near: [['ruin', 0.34], ['forest', 0.12]], far: [['ruin', 0.4], ['wall', 0.2], ['forest', 0.3]], rise: 3, side: [['ruin', 0.18], ['forest', 0.12]] },
  volcanic: { near: [['water', 0.3], ['mountain', 0.2]], far: [['mountain', 0.6], ['water', 0.2]], rise: 1, side: [['mountain', 0.15], ['water', 0.1]] },
  water: { near: [['water', 0.9]], far: [['water', 0.97], ['mountain', 0.03]], rise: 0, side: [['forest', 0.12], ['mountain', 0.06]] },
  cave: { near: [['mountain', 0.34], ['ruin', 0.08]], far: [['mountain', 0.86]], rise: 1, side: [['mountain', 0.22]] },
};
const pick = (list, roll) => { for (const [terrain, share] of list) { if (roll < share) return terrain; roll -= share; } return 'plains'; };

/** What kind of place it is: a room with walls, a street, a ship's hull under the stars, or open country (a cave too: rock all round). */
export const sceneryKind = ({ environment, place, weather }) => { const set = place?.dungeonSet; if (!set && place?.afloat) return 'afloat'; if (!set && environment === 'spaceship' && weather?.exposure === 'exposed') return 'hull'; if (environment === 'cave' || /^cave_/.test(set ?? '')) return 'wild'; return set || INDOOR.includes(environment) ? 'room' : (place?.town && !['forest', 'swamp', 'mountains', 'volcanic'].includes(environment)) || environment === 'city' ? 'town' : 'wild'; };

/** The ground of a fight: open where the fighters stand, with what the place is made of behind them and at the sides.
 *  back: how many rows lie behind the fighters; seen: how many squares of a row the picture shows. */
export function sceneryCells(W, H, back, seen, { environment, place, weather, seed = '', deck }) {
  const r = seeded(`${environment}/${place?.dungeonSet}/${seed}`), kind = sceneryKind({ environment, place, weather }), cave = kind === 'wild' && (environment === 'cave' || !!place?.dungeonSet), wild = WILDS[cave ? 'cave' : environment] ?? WILDS.default;
  const cells = [], mid = W / 2, sway = r() * 6;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const c = { x, y, terrain: 'plains', height: 0, solid: false }, edge = Math.abs(x + 0.5 - mid) / (seen / 2);   // 1: the picture's own edge
    if (kind === 'room') { if (y === 0 && x % 4 !== 1) c.terrain = pick([['forest', 0.36], ['ruin', 0.24]], r()); else if (y === 1 && x % 6 === 4 && environment !== 'spaceship' && !/station|ship/.test(place?.dungeonSet ?? '')) c.terrain = 'mountain'; else if (y > 0 && edge > 0.82) c.terrain = pick([['forest', 0.2], ['ruin', 0.12]], r()); }
    else if (kind === 'hull') { if (y < back - 1 || edge > 0.9) c.terrain = pick([['ruin', 0.07]], r()); }   // bare plating with a hatch or a mast here and there
    else if (kind === 'afloat') { if (y < back) c.terrain = 'water'; else if (edge > 0.86) c.terrain = pick([['forest', 0.22], ['ruin', 0.14]], r()); }   // the rail, and the sea behind it
    else if (kind === 'town') { if (environment === 'water' && y > 0 && y < Math.max(2, back + 0.7 * Math.sin(x * 0.3 + sway))) c.terrain = 'water';   // a city's river: the houses stand on its far bank
      else if (y === 0) c.terrain = pick([['forest', 0.3], ['ruin', 0.18]], r()); else if (edge > 0.82) c.terrain = pick([['forest', 0.18], ['ruin', 0.12]], r()); }
    else {
      const line = back + 0.7 * Math.sin(x * 0.55 + sway) + 0.4 * Math.sin(x * 1.3 + sway * 2) + Math.min(1.3, edge) ** 4 * 1.5, deep = line - y;   // how far behind the edge of the open ground
      if (deep > 1.6) { c.terrain = pick(wild.far, r()); if (wild.rise) c.height = Math.min(3, 1 + Math.floor((deep - 1.6) / wild.rise)); }
      else if (deep > 0) c.terrain = pick(wild.near, r());
      else if (edge > 0.8) c.terrain = pick(wild.side, r());
      if (c.terrain === 'water') c.height = 0;
    }
    // a fight on a bridge: its planks run across the picture under the fighters, and the river goes by on both sides; a dock's planks reach to the front
    if (deck && kind !== 'room' && kind !== 'afloat' && y > 0 && y >= back - 1) { c.height = 0; if (y >= back + 1 && (deck === 'dock' || y < back + 5)) { c.terrain = 'plains'; c.mark = 'bridge'; } else c.terrain = 'water'; }
    if (c.terrain === 'mountain' || c.terrain === 'wall') c.solid = true;
    cells.push(c);
  }
  return cells;
}

/** How big the ground must be to fill the picture, and where its middle lies: its back edge falls `top` px down. */
export function sceneryFit({ width, height, unit, top, line }) {
  const P = Math.max(width, height) * 1.6, t = (SCENERY_TILT * Math.PI) / 180, c = Math.cos(t), s = Math.sin(t); let H = 6, off = 0;
  for (; H < 26; H++) { const d = (H / 2) * unit; off = ((height / 2 - top) * (P + d * s)) / P - d * c; if (((off - d * c) * P) / (P - d * s) < -height / 2 - unit * 0.4) break; }
  const down = (y) => { const d = (H / 2 - y) * unit; return height / 2 - ((off + d * c) * P) / (P + d * s); }; let back = 0; while (back < H && down(back) < line) back++;
  return { H, W: Math.min(40, Math.ceil((width * (P + (H / 2) * unit * s)) / P / unit) + 1), cy: height / 2 - off, perspective: P, back };
}

const small = (canvas) => { const c = document.createElement('canvas'); c.width = 24; c.height = 14; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(canvas, 0, 0, 24, 14); return x.getImageData(0, 0, 24, 14).data; };
/** A square's size in css px: small enough that a wall or a house fits over the fighters' heads. */
const unitFor = (width, height) => Math.round(Math.min(104, Math.max(60, Math.min(width, height) * 0.11)));
/** How much ground lies between the wall and the fighters furthest back, in squares on the picture: room for what stands
 *  along the wall. */
const BEHIND = 0.95;
/** Draws the scenery into `canvas`, again while its pictures are still coming in, and lets go of the 3D when it is done.
 *  o: { width, height (css px), environment, place, weather, seed, feet (where the
 *  fighters furthest back stand, px down), low, onDrawn }. Answers a way to stop. */
export function paintScenery(canvas, o) {
  let over = false, board = null, shot = null; const box = document.createElement('div'); Object.assign(box.style, { position: 'fixed', left: '-99999px', top: '0', width: o.width + 'px', height: o.height + 'px' });
  const end = () => { if (over) return; over = true; board?.dispose(); (shot?.getContext('webgl2') ?? null)?.getExtension('WEBGL_lose_context')?.loseContext(); box.remove(); };
  (async () => {
    board = await mountBoard3d(box, { low: o.low }); if (over) { board.dispose(); return; }
    const unit = unitFor(o.width, o.height), kind = sceneryKind(o), line = Math.min(o.height * (o.width < o.height ? 0.16 : 0.2), LINE[kind].squares ? LINE[kind].squares * unit : o.height * LINE[kind].share, o.feet == null ? Infinity : Math.max(unit * 0.4, o.feet - unit * BEHIND)), { W, H, cy, perspective, back } = sceneryFit({ ...o, unit, line, top: kind === 'wild' ? -unit * 0.5 : kind === 'hull' ? line + unit : line });
    board.update({ width: W, height: H, environment: o.environment, cells: sceneryCells(W, H, back, o.width / unit, o), place: o.place, weather: o.weather, turn: 0, open: true });
    board.layout({ roomW: o.width, roomH: o.height, perspective, cx: o.width / 2, cy, size: unit, tilt: SCENERY_TILT });
    let was = null; const t0 = performance.now();
    // nothing is shown before the ground and the trees have their pictures (or after a while, whatever is there)
    const look = () => { if (over) return; shot = board.film(was ? 0 : 0.5);
      const now = small(shot), late = performance.now() - t0; let off = 0; if (was) for (let i = 0; i < now.length; i++) off = Math.max(off, Math.abs(now[i] - was[i])); const still = was && off < 3 && late > 900 && coming <= 0; was = now;
      if (still || late > 3000) { canvas.width = shot.width; canvas.height = shot.height; canvas.getContext('2d').drawImage(shot, 0, 0); o.onDrawn?.(); }
      if (still || late > 15000) end(); else setTimeout(look, 450); };
    look();
  })().catch((error) => { console.error('[scenery]', error); end(); });
  return end;
}
