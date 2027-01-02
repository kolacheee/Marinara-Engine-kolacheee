// Dungeon step 7 (owner 2027-01-02): hazards and fixtures on a generated floor, placed from the map alone. Fallen rubble
// blocks a passage until the party clears it; a barred gate shuts a room until a lever elsewhere lifts it; a flooded
// passage waits for a valve or a swim; a room can be pitch dark or full of bad air, which a vent clears. Levers, valves
// and vents are used from beside them with no roll. Rubble, gates and water are forced by a check the game rolls.
import { dungeonFromGameDungeonMap, dungeonWalkable, mulberry32, type GameDungeonMap } from "./dungeon-map.js";
import {
  gameDungeonDoorOpened,
  madeDungeonKey,
  madeDungeonState,
  WORLD_MAP_DC,
  type GameDungeonDoor,
  type GameDungeonFixture,
  type GameDungeonHazard,
} from "./made-dungeon.js";

type Cell = { x: number; y: number };

export function dungeonHazards(
  map: GameDungeonMap,
  input: { metadata?: Record<string, unknown> | null } = {},
): Partial<Pick<GameDungeonMap, "doors" | "fixtures" | "hazards" | "ground">> {
  if (map.hand || map.fixtures || map.hazards || !map.rooms.length) return {};
  const cells = dungeonFromGameDungeonMap(map);
  const W = cells.width, H = cells.height;
  const random = mulberry32(
    (((map.siteSeed ?? map.seed) * 389 + (map.floor ?? 1) * 53 + (map.site?.level ?? 0) * 17 + 0x71c3) ^
      [...map.set].reduce((h, c) => Math.imul(h, 31) + c.charCodeAt(0), 13)) >>>
      0,
  );
  // (nearby seeds start alike: the first draws are thrown away)
  for (let k = 0; k < 4; k++) random();
  const set = map.set;
  const cave = set.startsWith("cave_"), station = set.startsWith("station_"), sewer = set === "dungeon_sewer";
  const crypt = set === "dungeon_crypt" || set === "dungeon_temple";
  const later = station || /twenties|modern|wasteland|cyberpunk|space/.test(map.period ?? "");
  const ruined = /derelict|overgrown|flooded|haunted/.test(map.variant ?? "") || /wasteland/.test(map.period ?? "");
  const depth = Math.max(0, (map.floor ?? 1) - 1);
  const roomAt = (x: number, y: number) => map.rooms.findIndex((r) => x >= r.x && y >= r.y && x < r.x + r.w && y < r.y + r.h);
  const entryRoom = roomAt(cells.entrance.x, cells.entrance.y);
  const floorAt = (x: number, y: number) => x >= 0 && y >= 0 && x < W && y < H && cells.ground[y * W + x] === "floor";
  const solid = (x: number, y: number) => !(x >= 0 && y >= 0 && x < W && y < H) || (cells.ground[y * W + x] !== "floor" && cells.ground[y * W + x] !== "liquid");
  const shut = new Set<number>(cells.blocked ?? []);
  const special = new Set<number>([
    ...(map.links ?? []).map((link) => link.y * W + link.x),
    ...(map.down ? [map.down.y * W + map.down.x] : []),
    cells.entrance.y * W + cells.entrance.x,
  ]);
  // What the party reaches from the way in with every shut door, and `more`, in its way.
  const reach = (more: number[] = []): Uint8Array => {
    const seen = new Uint8Array(W * H);
    const stop = new Set([...shut, ...more]);
    const start = cells.entrance.y * W + cells.entrance.x;
    seen[start] = 1;
    const queue = [start];
    for (let head = 0; head < queue.length; head++) {
      const at = queue[head]!;
      const x = at % W, y = (at - x) / W;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
        const nx = x + dx, ny = y + dy, n = ny * W + nx;
        if (nx < 0 || ny < 0 || nx >= W || ny >= H || seen[n] || stop.has(n)) continue;
        if (!dungeonWalkable({ ...cells, blocked: undefined }, nx, ny)) continue;
        seen[n] = 1;
        queue.push(n);
      }
    }
    return seen;
  };
  const near = (a: Cell, b: Cell) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
  // A passage cell: floor outside every room, walled on both sides across it, clear of things and far from the way in.
  const passages: Cell[] = [];
  for (let y = 1; y < H - 1; y++)
    for (let x = 1; x < W - 1; x++) {
      const i = y * W + x;
      if (!floorAt(x, y) || cells.props[i] !== -1 || roomAt(x, y) >= 0 || shut.has(i) || special.has(i)) continue;
      if (near({ x, y }, cells.entrance) < 5) continue;
      const across = (solid(x - 1, y) && solid(x + 1, y) && floorAt(x, y - 1) && floorAt(x, y + 1)) || (solid(x, y - 1) && solid(x, y + 1) && floorAt(x - 1, y) && floorAt(x + 1, y));
      if (across && ![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => shut.has((y + dy!) * W + x + dx!))) passages.push({ x, y });
    }
  // A wall cell above a reached room's floor, for a lever or valve the camera sees: the party stands on that floor.
  const wallSpot = (seen: Uint8Array, avoid: number[], far?: Cell): Cell | null => {
    const spots: Cell[] = [];
    for (let y = 1; y < H - 1; y++)
      for (let x = 1; x < W - 1; x++) {
        if (!floorAt(x, y) || !seen[y * W + x] || roomAt(x, y) < 0 || avoid.includes(roomAt(x, y))) continue;
        if (!solid(x, y - 1) || cells.props[(y - 1) * W + x] !== -1 || taken.has((y - 1) * W + x)) continue;
        if (far && near({ x, y }, far) < 6) continue;
        spots.push({ x, y: y - 1 });
      }
    return spots.length ? spots[Math.floor(random() * spots.length)]! : null;
  };
  const taken = new Set<number>();
  const doors: GameDungeonDoor[] = [];
  const fixtures: GameDungeonFixture[] = [];
  const hazards: GameDungeonHazard[] = [];
  let nextDoor = (map.doors ?? []).reduce((n, door) => Math.max(n, Number(door.id.slice(1)) || 0), 0);
  const ground = map.ground.split("");
  const block = (cell: Cell) => (shut.add(cell.y * W + cell.x), taken.add(cell.y * W + cell.x));

  // Fallen rubble across a passage: most often in caves and ruins.
  const apart = passages.filter((cell) => !(map.doors ?? []).some((door) => near(door, cell) < 4));
  if (apart.length && random() < (cave || ruined ? 0.5 : 0.22)) {
    const spot = apart[Math.floor(random() * apart.length)]!;
    doors.push({
      id: `d${++nextDoor}`,
      ...spot,
      name: cave ? "rockfall" : later ? "fallen debris" : "fallen rubble",
      dc: WORLD_MAP_DC + 1 + depth,
      how: "rubble",
    });
    block(spot);
  }

  // A barred gate on a room's only way in, lifted by a lever somewhere the party can reach without it.
  if (!cave && random() < (station || crypt ? 0.45 : 0.3)) {
    const gates: Array<{ cell: Cell; room: number }> = [];
    map.rooms.forEach((r, room) => {
      if (room === entryRoom) return;
      const ways: Cell[] = [];
      for (let x = r.x - 1; x <= r.x + r.w; x++) for (const y of [r.y - 1, r.y + r.h]) if (floorAt(x, y) && roomAt(x, y) < 0 && x >= r.x && x < r.x + r.w) ways.push({ x, y });
      for (let y = r.y; y < r.y + r.h; y++) for (const x of [r.x - 1, r.x + r.w]) if (floorAt(x, y) && roomAt(x, y) < 0) ways.push({ x, y });
      if (ways.length !== 1) return;
      const cell = ways[0]!;
      const i = cell.y * W + cell.x;
      if (shut.has(i) || special.has(i) || cells.props[i] !== -1) return;
      if ([...(map.doors ?? []), ...doors].some((door) => near(door, cell) < 4)) return;
      const walled = (solid(cell.x - 1, cell.y) && solid(cell.x + 1, cell.y)) || (solid(cell.x, cell.y - 1) && solid(cell.x, cell.y + 1));
      if (walled) gates.push({ cell, room });
    });
    const gate = gates[Math.floor(random() * gates.length)];
    if (gate) {
      const seen = reach([gate.cell.y * W + gate.cell.x]);
      const lever = wallSpot(seen, [gate.room], gate.cell);
      if (lever) {
        const id = `d${++nextDoor}`;
        doors.push({ id, ...gate.cell, name: station ? "blast door" : crypt ? "iron portcullis" : sewer ? "iron grate" : "portcullis", dc: WORLD_MAP_DC + 5 + depth, how: "bar", by: `f${fixtures.length + 1}` });
        block(gate.cell);
        fixtures.push({ id: `f${fixtures.length + 1}`, kind: "lever", ...lever, name: station ? "door control lever" : "rusted lever", opens: id });
        taken.add(lever.y * W + lever.x);
      }
    }
  }

  // A flooded passage in sewers and stations, drained by a valve on the near side.
  if ((sewer || station) && random() < 0.45) {
    const free = passages.filter((cell) => !taken.has(cell.y * W + cell.x) && ![...(map.doors ?? []), ...doors].some((door) => near(door, cell) < 4));
    const spot = free[Math.floor(random() * free.length)];
    if (spot) {
      const seen = reach([spot.y * W + spot.x]);
      const valve = wallSpot(seen, [], spot);
      if (valve) {
        const id = `d${++nextDoor}`;
        doors.push({ id, ...spot, name: station ? "flooded coolant duct" : "flooded passage", dc: WORLD_MAP_DC + 2 + depth, how: "flood", by: `f${fixtures.length + 1}` });
        block(spot);
        ground[spot.y * W + spot.x] = "~";
        fixtures.push({ id: `f${fixtures.length + 1}`, kind: "valve", ...valve, name: station ? "drain valve" : "sluice wheel", opens: id });
        taken.add(valve.y * W + valve.x);
      }
    }
  }

  // A pitch-dark room (not where the party comes in), and in caves, sewers and crypts a room of bad air.
  const others = map.rooms.map((_, i) => i).filter((i) => i !== entryRoom && Math.min(map.rooms[i]!.w, map.rooms[i]!.h) >= 2);
  if (others.length && random() < (cave || crypt || ruined ? 0.55 : station ? 0.25 : 0.35)) {
    const room = others[Math.floor(random() * others.length)]!;
    hazards.push({ id: `z${hazards.length + 1}`, kind: "dark", room });
  }
  const airless = others.filter((i) => !hazards.some((hazard) => hazard.room === i));
  if (airless.length && (cave || sewer || crypt || station) && random() < 0.25) {
    const room = airless[Math.floor(random() * airless.length)]!;
    const id = `z${hazards.length + 1}`;
    hazards.push({ id, kind: "gas", room, dc: WORLD_MAP_DC + depth });
    // Built places have a vent that clears it, reached without walking through the bad air.
    if (!cave) {
      const vent = wallSpot(reach(), [room]);
      if (vent) fixtures.push({ id: `f${fixtures.length + 1}`, kind: "vent", ...vent, name: station ? "air scrubber switch" : "vent shutter", clears: id });
    }
  }
  if (!doors.length && !fixtures.length && !hazards.length) return {};

  // What an earlier visit did stays done.
  const state = madeDungeonState(input.metadata, madeDungeonKey(map) ?? "");
  let out: GameDungeonMap = { ...map, ground: ground.join(""), doors: [...(map.doors ?? []), ...doors] };
  if (state) {
    for (const door of doors) if (state.open.includes(door.id)) out = gameDungeonDoorOpened(out, door.id);
    for (const fixture of fixtures) if (state.open.includes(fixture.id)) fixture.used = true;
    for (const hazard of hazards) if (state.gone.includes(hazard.id)) hazard.gone = true;
  }
  return {
    ...(doors.length ? { doors: out.doors } : {}),
    ...(fixtures.length ? { fixtures } : {}),
    ...(hazards.length ? { hazards } : {}),
    ...(out.ground !== map.ground ? { ground: out.ground } : {}),
  };
}

/** What the party runs into on a walk: a dark room or bad air it walks into from outside, told with the walk. */
export function dungeonHazardWalkLines(map: GameDungeonMap, path: ReadonlyArray<Cell>, from: Cell): string[] {
  const live = (map.hazards ?? []).filter((hazard) => !hazard.gone);
  if (!live.length || !path.length) return [];
  const lines: string[] = [];
  for (const hazard of live) {
    const r = map.rooms[hazard.room];
    if (!r) continue;
    const inRoom = (at: Cell) => at.x >= r.x && at.y >= r.y && at.x < r.x + r.w && at.y < r.y + r.h;
    let was = inRoom(from);
    for (const step of path) {
      const now = inRoom(step);
      if (now && !was) {
        const room = hazard.room;
        lines.push(
          hazard.kind === "dark"
            ? `They walked into area ${room + 1}, which is pitch dark. Without a light, they can't see what is in it.`
            : `They walked into area ${room + 1}, where the air is bad. Resolve a DC ${hazard.dc ?? WORLD_MAP_DC} save against poison by the rules for each of them.`,
        );
        break;
      }
      was = now;
    }
  }
  return [...new Set(lines)];
}

/** What the Game Master alone is told of them. */
export function dungeonHazardsPromptText(map: GameDungeonMap): string {
  const fixtures = map.fixtures ?? [];
  const hazards = map.hazards ?? [];
  if (!fixtures.length && !hazards.length) return "";
  const area = (at: Cell) => {
    for (const [dx, dy] of [[0, 1], [1, 0], [-1, 0], [0, -1], [0, 0]] as const) {
      const i = map.rooms.findIndex((r) => at.x + dx >= r.x && at.y + dy >= r.y && at.x + dx < r.x + r.w && at.y + dy < r.y + r.h);
      if (i >= 0) return `area ${i + 1}`;
    }
    return "a passage";
  };
  const doorName = (id?: string) => map.doors?.find((door) => door.id === id)?.name;
  const lines = [
    ...fixtures.map(
      (fixture) =>
        `${fixture.id}, a ${fixture.name} on a wall of ${area(fixture)}${fixture.used ? " (already used)" : ""}: ${
          fixture.opens ? `it opens ${fixture.opens}, the ${doorName(fixture.opens) ?? "door"}` : `it clears the bad air from area ${(hazards.find((hazard) => hazard.id === fixture.clears)?.room ?? 0) + 1}`
        }`,
    ),
    ...hazards.map((hazard) =>
      hazard.gone
        ? `area ${hazard.room + 1} had bad air, which is now cleared`
        : hazard.kind === "dark"
          ? `area ${hazard.room + 1} is pitch dark, so the party needs a light to see anything there, and searching or reading there without one fails`
          : `area ${hazard.room + 1} is full of bad air, and anyone who walks in makes a DC ${hazard.dc ?? WORLD_MAP_DC} save against poison`,
    ),
  ];
  return `FIXTURES AND HAZARDS ON THIS MAP: ${lines.join("; ")}. The player uses a lever, valve or vent on the map, and the Engine applies the result. Describe only what the map says they did.`;
}
