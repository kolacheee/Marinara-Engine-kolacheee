// How the foes on a dungeon's map move while the party explores (Capability API 1.890): each group walks its round, comes
// after the party when it sees it, gives up when it has lost it, and has it when it touches it. Whoever draws the map
// steps this once a frame; the Engine keeps nothing of it but who touched the party.
import type { DungeonFoeMark } from "./dungeon-foes.js";
import { dungeonPath, dungeonWalkable, type DungeonMap } from "./dungeon-map.js";

type Cell = { x: number; y: number };

/** Cells a second. The party walks faster: foes are outrun, not outwaited. */
const ROUND_SPEED = 1.1;
const CHASE_SPEED = 3.2;
/** How near, from middle to middle, a foe has the party. */
export const DUNGEON_FOE_REACH = 0.8;
/** Seconds a foe stands at each end of its round, follows a party it no longer sees, and lets one be that got away. */
const STAND = 1.4;
const FOLLOW = 3;
export const DUNGEON_FOE_CALM = 6;
/** How far the party goes before anybody new to the map minds it, or one that let it be minds it again: nothing comes
 *  after a player who has not moved since the map opened, a foe was put there or a fight ended. */
const STIRRED = 0.5;
/** Further between two steps than the party can have walked. */
const LEAP = 4;
/** A foe starting this near the party (the map just opened, or a fight just fled) leaves it time to go. */
const TOO_NEAR = 3;

export interface DungeonFoeWalker extends Cell {
  id: string;
  /** It has seen the party and is after it. */
  after: boolean;
}

interface Walker extends DungeonFoeWalker {
  mark: DungeonFoeMark;
  way: Cell[];
  /** The round's cells, and which it is on its way to. */
  round: Cell[];
  next: number;
  stand: number;
  lost: number;
  calm: number;
  /** Where the party stood when it was let be: it is let be for as long as it stays there, and `calm` from then on. */
  let: Cell | null;
  /** The party's cell its way was last laid to. */
  goal: string;
}

/** Whether nothing but open floor and water lies between two cells. */
export function dungeonSees(map: DungeonMap, from: Cell, to: Cell): boolean {
  const steps = Math.ceil(Math.hypot(to.x - from.x, to.y - from.y) * 3);
  for (let n = 1; n < steps; n++) {
    const x = Math.round(from.x + ((to.x - from.x) * n) / steps);
    const y = Math.round(from.y + ((to.y - from.y) * n) / steps);
    const at = y * map.width + x;
    if ((map.ground[at] !== "floor" && map.ground[at] !== "liquid") || shuts(map, at)) return false;
  }
  return true;
}
/** Of what blocks the way, doors block the view too; a chest does not, but is no more than a cell wide either. */
const shuts = (map: DungeonMap, at: number) => map.blocked?.has(at) ?? false;

/** How far a point is from the stretch between two others. */
function offStretch(p: Cell, a: Cell, b: Cell): number {
  const [dx, dy] = [b.x - a.x, b.y - a.y];
  const long = dx * dx + dy * dy;
  const k = long ? Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / long)) : 0;
  return Math.hypot(p.x - a.x - dx * k, p.y - a.y - dy * k);
}

export interface DungeonFoeWalk {
  /** The map or its foes changed: those still there go on from where they are. */
  set(map: DungeonMap, marks: readonly DungeonFoeMark[]): void;
  /** `dt` seconds on, with the party at a point of the grid (fractions of cells). Says who touched it, if any did. */
  step(dt: number, party: Cell): string | null;
  /** The foe that touched the party lets it be for a while, and while it stays where it is, and goes back to its
   *  round: a fight that did not come about, or one just fled, does not start over by itself. */
  calm(id: string): void;
  foes(): readonly DungeonFoeWalker[];
}

export function dungeonFoeWalk(first: DungeonMap, marks: readonly DungeonFoeMark[], party: Cell): DungeonFoeWalk {
  let map = first;
  let walkers: Walker[] = [];
  let last = { ...party };
  let begun = false;
  const cell = (at: Cell) => ({ x: Math.round(at.x), y: Math.round(at.y) });
  const wayTo = (from: Cell, to: Cell) => dungeonPath(map, cell(from), to) ?? [];
  const roundOf = (mark: DungeonFoeMark) => [{ x: mark.x, y: mark.y }, ...mark.path];
  const same = (a: DungeonFoeMark, b: DungeonFoeMark) => JSON.stringify(roundOf(a)) === JSON.stringify(roundOf(b));
  const set = (next: DungeonMap, list: readonly DungeonFoeMark[]) => {
    map = next;
    walkers = list.map((mark) => {
      const was = walkers.find((each) => each.id === mark.id);
      if (was)
        return same(was.mark, mark)
          ? { ...was, mark }
          : { ...was, mark, round: roundOf(mark), next: 0, stand: 0, way: [], goal: "" };
      const near = Math.hypot(mark.x - last.x, mark.y - last.y) <= TOO_NEAR;
      return {
        id: mark.id,
        x: mark.x,
        y: mark.y,
        after: false,
        mark,
        way: [],
        round: roundOf(mark),
        next: mark.path.length ? 1 : 0,
        stand: STAND,
        lost: 0,
        calm: near ? DUNGEON_FOE_CALM : 0,
        let: { ...last },
        goal: "",
      };
    });
  };
  set(first, marks);

  /** Along its way by so far; true once it is at the end of it. */
  const go = (one: Walker, far: number): boolean => {
    while (one.way.length && far > 0) {
      const to = one.way[0]!;
      const left = Math.hypot(to.x - one.x, to.y - one.y);
      if (left <= far) {
        [one.x, one.y] = [to.x, to.y];
        one.way.shift();
        far -= left;
      } else {
        one.x += ((to.x - one.x) / left) * far;
        one.y += ((to.y - one.y) / left) * far;
        far = 0;
      }
    }
    return !one.way.length;
  };

  return {
    set,
    foes: () => walkers,
    calm(id) {
      const one = walkers.find((each) => each.id === id);
      if (one) Object.assign(one, { calm: DUNGEON_FOE_CALM, let: { ...last }, after: false, way: [], goal: "" });
    },
    step(dt, at) {
      if (!begun) {
        // The map opened before anybody could say where the party stood.
        begun = true;
        last = { ...at };
        for (const one of walkers) one.let = { ...at };
      }
      // One put somewhere else on the map did not walk past anybody.
      const from = Math.hypot(at.x - last.x, at.y - last.y) > LEAP ? { ...at } : last;
      last = { ...at };
      const here = cell(at);
      const key = `${here.x},${here.y}`;
      let touched: string | null = null;
      for (const one of walkers) {
        if (one.let && Math.hypot(at.x - one.let.x, at.y - one.let.y) > STIRRED) one.let = null;
        if (!one.let) one.calm = Math.max(0, one.calm - dt);
        const minds = !one.let && one.calm === 0;
        if (minds && offStretch(one, from, at) <= DUNGEON_FOE_REACH && dungeonSees(map, cell(one), here)) {
          touched ??= one.id;
          continue;
        }
        const far = Math.hypot(at.x - one.x, at.y - one.y);
        const sees = minds && far <= one.mark.sight + (one.after ? 2 : 0) && dungeonSees(map, cell(one), here);
        if (sees) {
          one.after = true;
          one.lost = 0;
        } else if (one.after && (one.lost += dt) > FOLLOW) {
          Object.assign(one, { after: false, way: [], goal: "", stand: STAND });
        }
        if (one.after) {
          // Out of sight, it goes to where it last saw the party, and looks about from there.
          if (sees && one.goal !== key) {
            // From the cell it is on its way into, so that it never turns through a wall.
            const start = one.way[0] ?? cell(one);
            const way = dungeonWalkable(map, here.x, here.y) ? wayTo(start, here) : [];
            if (way.length || (start.x === here.x && start.y === here.y)) one.way = [start, ...way];
            one.goal = key;
          }
          go(one, CHASE_SPEED * dt);
          continue;
        }
        if (one.stand > 0) {
          one.stand -= dt;
          continue;
        }
        const to = one.round[one.next]!;
        if (!one.way.length && (one.x !== to.x || one.y !== to.y)) {
          one.way = [cell(one), ...wayTo(one, to)];
          // No way there now (a door shut since): it stays, and tries again.
          if (one.way.length === 1) Object.assign(one, { way: [], stand: STAND });
        }
        if (go(one, ROUND_SPEED * dt) && one.x === to.x && one.y === to.y && one.round.length > 1) {
          one.next = (one.next + 1) % one.round.length;
          one.stand = STAND;
        }
      }
      return touched;
    },
  };
}
