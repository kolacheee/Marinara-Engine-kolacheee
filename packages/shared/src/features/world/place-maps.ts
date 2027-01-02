// Maps made by hand for places: a cave, a crypt, a station deck or any place with a
// map of its own, kept in the world's hand edits (`edits.maps`). When a place has one, entering it opens
// this map instead of a generated one; Game Mode walks it as it walks a dungeon map. A map is cells of wall,
// floor and liquid, the cell the party steps in at, a pack's props laid about it (drawn only), and spots
// where people stand by the hour.
import { WORLD_MAP_MAX, type WORLD_SITE_LOCKS, type WorldEdits } from "./edits.js";
import type { GameWorld } from "./game-world.js";
import { worldOpenGround } from "./open-ground.js";
import { worldCast } from "./people.js";

export type WorldPlaceMap = NonNullable<WorldEdits["maps"]>[number];

/** The hand-made map of a place, if it has one, or the ground laid out for a place in the open inside a town. */
export function worldPlaceMap(game: GameWorld, placeId: string): WorldPlaceMap | null {
  return game.edits?.maps?.find((map) => map.place === placeId) ?? worldOpenGround(game, placeId);
}

/** The floor cells a walk reaches from a map's entry, four ways (walls and liquid stop it; props never do). */
export function worldPlaceMapReach(
  map: Pick<WorldPlaceMap, "width" | "height" | "ground" | "entry">,
  shut: ReadonlySet<number> = new Set(),
): Set<number> {
  const { width, height, ground, entry } = map;
  const start = entry.y * width + entry.x;
  const reached = new Set<number>();
  if (ground[start] !== ".") return reached;
  reached.add(start);
  const queue = [start];
  while (queue.length) {
    const cell = queue.shift()!;
    const [x, y] = [cell % width, Math.floor(cell / width)];
    for (const [nx, ny] of [
      [x + 1, y],
      [x - 1, y],
      [x, y + 1],
      [x, y - 1],
    ] as const) {
      if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
      const next = ny * width + nx;
      if (reached.has(next) || ground[next] !== "." || shut.has(next)) continue;
      reached.add(next);
      queue.push(next);
    }
  }
  return reached;
}

/** The hours, [from, to], somebody can be met at all: whoever their maker stood only on timed spots of hand-made maps.
 *  Null for everybody else. */
export function worldPersonHours(game: GameWorld, personId: string): Array<[number, number]> | null {
  const own = (game.edits?.maps ?? []).flatMap((map) =>
    (map.spots ?? []).filter((spot) => spot.people?.includes(personId)),
  );
  if (!own.length || !own.every((spot) => spot.from !== undefined && spot.to !== undefined)) return null;
  return own.map((spot) => [spot.from!, spot.to!]);
}
/** Whether an hour lies in one of some hours, which may run past midnight. */
export const worldInHours = (hours: ReadonlyArray<readonly [number, number]>, hour: number): boolean =>
  hours.some(([from, to]) => (from <= to ? hour >= from && hour < to : hour >= from || hour < to));

/** The spots of a map whose people stand there at an hour (all day when a spot names no hours). */
export function worldPlaceMapSpotsAt(map: WorldPlaceMap, hour: number): NonNullable<WorldPlaceMap["spots"]> {
  return (map.spots ?? []).filter((spot) => {
    const [from, to] = [spot.from ?? 0, spot.to ?? 24];
    return from <= to ? hour >= from && hour < to : hour >= from || hour < to;
  });
}

/**
 * Why a layer's maps of places do not fit its world, or nothing: each on a place of the world (not a
 * settlement, whose town is its map), one map a place, its ground filling it and walled all round, its
 * entry on floor, every floor cell reachable from the entry, its props and spots on reachable floor (a
 * spot's people people of the world), within the size and count limits. `game` is the world these edits
 * make.
 */
export function worldMapEditIssues(game: GameWorld, edits: WorldEdits): string[] {
  const issues: string[] = [];
  const ids = new Set<string>();
  const places = new Set<string>();
  for (const map of edits.maps ?? []) {
    const label = `Map ${map.id}`;
    const place = game.world.places.find((each) => each.id === map.place);
    if (ids.has(map.id)) issues.push(`${label}: two maps are called ${map.id}.`);
    ids.add(map.id);
    if (!place) {
      issues.push(`${label}: no place "${map.place}".`);
      continue;
    }
    const name = `${label} (${place.name})`;
    if (place.rank !== undefined)
      issues.push(`${name}: a settlement cannot have its own map, because its town is its map.`);
    if (places.has(place.id)) issues.push(`${name}: ${place.name} has two maps.`);
    places.add(place.id);
    const { width, height, ground } = map;
    if (width > WORLD_MAP_MAX.width || height > WORLD_MAP_MAX.height)
      issues.push(`${name}: at most ${WORLD_MAP_MAX.width} by ${WORLD_MAP_MAX.height} cells.`);
    if (ground.length !== width * height) {
      issues.push(`${name}: its ground has ${ground.length} cells, but ${width} by ${height} needs ${width * height}.`);
      continue;
    }
    const where = (x: number, y: number) => `column ${x + 1}, row ${y + 1}`;
    for (let x = 0; x < width; x++)
      for (const y of [0, height - 1])
        if (ground[y * width + x] !== "#") {
          issues.push(`${name}: its edge is open at ${where(x, y)}; a map must have walls all the way around.`);
          x = width;
          break;
        }
    for (let y = 0; y < height; y++)
      for (const x of [0, width - 1])
        if (ground[y * width + x] !== "#") {
          issues.push(`${name}: its edge is open at ${where(x, y)}; a map must have walls all the way around.`);
          y = height;
          break;
        }
    const inside = (cell: { x: number; y: number }) => cell.x < width && cell.y < height;
    if (!inside(map.entry) || ground[map.entry.y * width + map.entry.x] !== ".") {
      issues.push(`${name}: the party's entry point is on a wall or liquid at ${where(map.entry.x, map.entry.y)}.`);
      continue;
    }
    const reached = worldPlaceMapReach(map);
    let cut = 0;
    for (let cell = 0; cell < ground.length; cell++) if (ground[cell] === "." && !reached.has(cell)) cut++;
    if (cut)
      issues.push(`${name}: ${cut} floor cell${cut === 1 ? "" : "s"} can't be reached from the party's entry point.`);
    const used = new Set<number>();
    for (const prop of map.props ?? []) {
      const cell = prop.y * width + prop.x;
      if (!inside(prop) || ground[cell] !== ".")
        issues.push(`${name}: a prop at ${where(prop.x, prop.y)} is not on floor.`);
      else if (prop.x === map.entry.x && prop.y === map.entry.y)
        issues.push(`${name}: a prop is on the party's entry point.`);
      else if (used.has(cell)) issues.push(`${name}: two props share ${where(prop.x, prop.y)}.`);
      used.add(cell);
    }
    const spotIds = new Set<string>();
    const spotCells = new Set<number>();
    for (const spot of map.spots ?? []) {
      const cell = spot.y * width + spot.x;
      if (spotIds.has(spot.id)) issues.push(`${name}: two spots are called ${spot.id}.`);
      spotIds.add(spot.id);
      if (!inside(spot) || !reached.has(cell))
        issues.push(`${name}: the spot "${spot.name}" is not on floor the party can reach.`);
      else if (spotCells.has(cell)) issues.push(`${name}: two spots share ${where(spot.x, spot.y)}.`);
      spotCells.add(cell);
      if (spot.from !== undefined && spot.to !== undefined && spot.from === spot.to)
        issues.push(`${name}: the spot "${spot.name}" covers no hours (from ${spot.from} to ${spot.to}).`);
      for (const person of spot.people ?? []) {
        const home = person.replace(/-e?\d+$/, "");
        if (!worldCast(game, home).some((each) => each.id === person))
          issues.push(`${name}: the spot "${spot.name}" names "${person}", who does not exist.`);
      }
    }
    const things = [
      ...(map.doors ?? []).map((each) => ({ ...each, what: "door" })),
      ...(map.traps ?? []).map((each) => ({ ...each, what: "trap" })),
      ...(map.chests ?? []).map((each) => ({ ...each, what: "chest" })),
    ];
    // A text may be on a wall or a piece of furniture: the party only has to get beside it.
    for (const text of map.texts ?? []) {
      const near = [-1, 0, 1].some((dx) =>
        [-1, 0, 1].some(
          (dy) => text.x + dx >= 0 && text.x + dx < width && reached.has((text.y + dy) * width + text.x + dx),
        ),
      );
      if (!inside(text) || !near)
        issues.push(`${name}: the party cannot get beside the text at ${where(text.x, text.y)}.`);
      if (map.texts!.some((each) => each !== text && each.id === text.id))
        issues.push(`${name}: two of its texts are called ${text.id}.`);
    }
    const thingIds = new Set<string>();
    const thingCells = new Set<number>();
    for (const thing of things) {
      const cell = thing.y * width + thing.x;
      const at = where(thing.x, thing.y);
      if (thingIds.has(thing.id)) issues.push(`${name}: two of its things are called ${thing.id}.`);
      thingIds.add(thing.id);
      if (!inside(thing) || !reached.has(cell))
        issues.push(`${name}: the ${thing.what} at ${at} is not on floor the party can reach.`);
      else if (thingCells.has(cell)) issues.push(`${name}: two things share ${at}.`);
      else if (thing.x === map.entry.x && thing.y === map.entry.y)
        issues.push(`${name}: a ${thing.what} is where the party steps in.`);
      thingCells.add(cell);
    }
    // A chest stands in the way for good, so nothing may lie behind one alone.
    const foeIds = new Set<string>();
    const chestCells = new Set((map.chests ?? []).map((chest) => chest.y * width + chest.x));
    for (const foe of map.foes ?? []) {
      const at = where(foe.x, foe.y);
      if (foeIds.has(foe.id)) issues.push(`${name}: two of its foes are called ${foe.id}.`);
      foeIds.add(foe.id);
      const stands = (cell: { x: number; y: number }) =>
        inside(cell) && reached.has(cell.y * width + cell.x) && !chestCells.has(cell.y * width + cell.x);
      if (!stands(foe)) issues.push(`${name}: the ${foe.creature} at ${at} is not on free floor the party can reach.`);
      else if (Math.abs(foe.x - map.entry.x) + Math.abs(foe.y - map.entry.y) < 2)
        issues.push(`${name}: the ${foe.creature} at ${at} stands where the party steps in.`);
      const off = foe.path?.find((cell) => !stands(cell));
      if (off)
        issues.push(`${name}: the way the ${foe.creature} at ${at} walks leaves the floor at ${where(off.x, off.y)}.`);
    }
    const around = worldPlaceMapReach(map, new Set((map.chests ?? []).map((chest) => chest.y * width + chest.x)));
    for (const chest of map.chests ?? [])
      if (
        ![
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ].some(([dx, dy]) => around.has((chest.y + dy!) * width + chest.x + dx!))
      )
        issues.push(`${name}: the party cannot get beside the chest at ${where(chest.x, chest.y)}.`);
    const shut = [...reached].filter((cell) => !around.has(cell)).length - (map.chests?.length ?? 0);
    if (shut > 0)
      issues.push(`${name}: chests stand in the way to ${shut} floor cell${shut === 1 ? "" : "s"}. Leave a way past.`);
  }
  return issues;
}

/** A site's lock as its creator set it, or null when it is left to the game (sealed when the story names
 *  it, else open). */
export function worldSiteLock(game: GameWorld, placeId: string): (typeof WORLD_SITE_LOCKS)[number] | null {
  return game.edits?.sites?.find((site) => site.place === placeId)?.lock ?? null;
}

/** Why a layer's sites' locks do not fit its world, or nothing: each on a place of the world that is not a
 *  settlement (a town is never locked), one lock a place. `game` is the world these edits make. */
export function worldSiteEditIssues(game: GameWorld, edits: WorldEdits): string[] {
  const issues: string[] = [];
  const seen = new Set<string>();
  for (const site of edits.sites ?? []) {
    const place = game.world.places.find((each) => each.id === site.place);
    if (!place) issues.push(`No place "${site.place}" to lock.`);
    else if (place.rank !== undefined) issues.push(`${place.name} is a settlement, and towns cannot be locked.`);
    else if (seen.has(site.place)) issues.push(`${place.name} is locked twice.`);
    seen.add(site.place);
  }
  return issues;
}

/** A hand-made map with the people its maker put at the place standing in it: on the spots given to nobody first, then
 *  on free floor (Sonnet builder playtest, 2027-01-01: a drawn house whose three residents were nowhere). */
export function placeMapWithResidents(map: WorldPlaceMap, residents: readonly string[]): WorldPlaceMap {
  const placed = new Set((map.spots ?? []).flatMap((spot) => spot.people ?? []));
  const waiting = residents.filter((person) => !placed.has(person));
  if (!waiting.length) return map;
  const spots = (map.spots ?? []).map((spot) => {
    const person = spot.people?.length ? undefined : waiting.shift();
    return person ? { ...spot, people: [person] } : spot;
  });
  const key = (at: { x: number; y: number }) => at.y * map.width + at.x;
  const shut = new Set((map.doors ?? []).map(key));
  const taken = new Set(
    [...(map.props ?? []), ...(map.chests ?? []), ...(map.traps ?? []), ...(map.foes ?? []), ...spots].map(key),
  );
  const free = [...worldPlaceMapReach(map, shut)].filter(
    (cell) =>
      !taken.has(cell) && Math.hypot((cell % map.width) - map.entry.x, Math.floor(cell / map.width) - map.entry.y) >= 3,
  );
  const ids = new Set(spots.map((spot) => spot.id));
  const more = waiting.slice(0, Math.min(free.length, 32 - spots.length));
  more.forEach((person, at) => {
    const cell = free[Math.floor(((at + 1) * free.length) / (more.length + 1))]!;
    let n = 1;
    while (ids.has(`s${n}`)) n++;
    ids.add(`s${n}`);
    spots.push({ id: `s${n}`, x: cell % map.width, y: Math.floor(cell / map.width), name: "Here", people: [person] });
  });
  return { ...map, spots };
}
