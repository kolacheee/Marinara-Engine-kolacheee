// What a maker puts in a dungeon drawn by hand beside its walls and props (Capability API 1.889): locked doors, hidden
// traps and chests with something in them. The game's own copy of the map keeps what became of each; `madeDungeonState`
// carries that over when the party leaves and comes back.
import { z } from "zod";
import type { GameDungeonMap, GameDungeonWalk } from "./dungeon-map.js";
import { promptSafeText } from "../../schemas/prompt-safe-text.js";

export const WORLD_MAP_DOORS_MAX = 24;
export const WORLD_MAP_TRAPS_MAX = 32;
export const WORLD_MAP_CHESTS_MAX = 24;
export const WORLD_MAP_CHEST_ITEMS_MAX = 12;
/** How hard a door is to force, or a trap to find, when its maker leaves it unsaid. */
export const WORLD_MAP_DC = 13;

const words = (max: number) =>
  promptSafeText(max).refine((value) => !/["[\]]/u.test(value), "Text cannot contain double quotes or square brackets");
const x = z.number().int().min(0).max(255);
const dc = z.number().int().min(1).max(40);
const holds = z.object({ item: words(80), count: z.number().int().min(1).max(999).optional() }).strict();
const trapWords = z.object({ what: words(160), dc: dc.optional() }).strict();

/** What stands on a hand-made map, as its maker wrote it. */
export const worldMapThingShapes = {
  /** Shut until somebody carries its key to it, forces it, or the story opens it. */
  doors: z
    .array(
      z
        .object({
          id: z.string().regex(/^d\d{1,2}$/u, "A door's id is d and a number"),
          x,
          y: x,
          name: words(60).optional(),
          /** The item that opens it, by name. */
          key: words(80).optional(),
          dc: dc.optional(),
        })
        .strict(),
    )
    .max(WORLD_MAP_DOORS_MAX)
    .optional(),
  /** Hidden until found; whoever walks onto one sets it off. */
  traps: z
    .array(trapWords.extend({ id: z.string().regex(/^t\d{1,2}$/u, "A trap's id is t and a number"), x, y: x }).strict())
    .max(WORLD_MAP_TRAPS_MAX)
    .optional(),
  chests: z
    .array(
      z
        .object({
          id: z.string().regex(/^c\d{1,2}$/u, "A chest's id is c and a number"),
          x,
          y: x,
          /** What it is, when it is no plain chest: a desk, a sack, a dead man's pack. */
          name: words(60).optional(),
          holds: z.array(holds).max(WORLD_MAP_CHEST_ITEMS_MAX).optional(),
          /** Money in it, as a story pays it: "12 gold". */
          money: words(80).optional(),
          locked: z.literal(true).optional(),
          key: words(80).optional(),
          dc: dc.optional(),
          /** Set off when it is opened, unless it was found and made harmless first. */
          trap: trapWords.optional(),
        })
        .strict(),
    )
    .max(WORLD_MAP_CHESTS_MAX)
    .optional(),
} as const;

/** The same on the map the game keeps, with what became of it. */
const kept = z.number().int().min(0).max(63);
export const gameDungeonDoorSchema = z
  .object({
    id: z.string().max(4),
    x: kept,
    y: kept,
    name: z.string().min(1).max(60),
    key: z.string().max(80).optional(),
    dc,
    open: z.literal(true).optional(),
    /** Not a lock (dungeon step 7): a barred gate only a lever lifts, fallen rubble to clear, or a flooded passage a
     *  valve drains. None can be picked; each can be forced (rubble cleared, the water swum) by a check. */
    how: z.enum(["bar", "rubble", "flood"]).optional(),
    /** The fixture (lever or valve) that opens it. */
    by: z.string().max(4).optional(),
  })
  .strict();
/** A lever, valve or vent set in a wall of a generated floor (dungeon step 7): used from beside it with no roll, it opens a
 *  barred gate, drains a flooded passage, or clears bad air from a room. */
export const gameDungeonFixtureSchema = z
  .object({
    id: z.string().max(4),
    kind: z.enum(["lever", "valve", "vent"]),
    x: kept,
    y: kept,
    name: z.string().min(1).max(60),
    opens: z.string().max(4).optional(),
    clears: z.string().max(4).optional(),
    used: z.literal(true).optional(),
  })
  .strict();
export type GameDungeonFixture = z.infer<typeof gameDungeonFixtureSchema>;
/** A room of a generated floor that is pitch dark, or full of bad air (dungeon step 7). */
export const gameDungeonHazardSchema = z
  .object({
    id: z.string().max(4),
    kind: z.enum(["dark", "gas"]),
    room: z.number().int().min(0).max(80),
    /** The save against bad air. */
    dc: dc.optional(),
    gone: z.literal(true).optional(),
  })
  .strict();
export type GameDungeonHazard = z.infer<typeof gameDungeonHazardSchema>;
export const gameDungeonChestSchema = z
  .object({
    id: z.string().max(4),
    x: kept,
    y: kept,
    name: z.string().min(1).max(60),
    holds: z.array(z.object({ item: z.string().max(80), count: z.number().int().min(1).max(999) }).strict()).max(12),
    money: z.string().max(80).optional(),
    locked: z.literal(true).optional(),
    key: z.string().max(80).optional(),
    dc,
    trap: z
      .object({ what: z.string().max(160), dc, found: z.literal(true).optional() })
      .strict()
      .optional(),
    /** Opened, and what was in it taken. */
    empty: z.literal(true).optional(),
    /** Something written inside it (dungeon step 4, lore from the world's history): what it says, and a site it shows
     *  the way to, which the party then knows (by place id). */
    lore: z
      .object({
        title: z.string().min(1).max(80),
        text: z.string().min(1).max(1600),
        place: z.string().max(40).optional(),
        /** Written out by the game's model as the document itself (who wrote it, to whom and why); else the facts. */
        written: z.literal(true).optional(),
      })
      .strict()
      .optional(),
  })
  .strict();
/** Someone on a generated floor who is not hostile (dungeon step 5, owner 2027-01-02): a prisoner, a hermit, squatters
 *  or a rival party, where they stand, and the fact about the floor they can tell the party. */
export const gameDungeonStrangerSchema = z
  .object({
    id: z.string().max(4),
    kind: z.enum(["prisoner", "hermit", "squatters", "rivals"]),
    x: kept,
    y: kept,
    /** Everyone in the group, the first the one who speaks for them. */
    names: z.array(z.string().min(1).max(60)).min(1).max(4),
    knows: z.string().max(300).optional(),
  })
  .strict();
export type GameDungeonStranger = z.infer<typeof gameDungeonStrangerSchema>;
/** A hidden way on a generated floor (dungeon step 6, owner 2027-01-02), found like a trap: a secret door through one
 *  wall that cuts a long way short, or into a small hidden room with a stash. Until it is found its cells are wall. */
export const gameDungeonSecretSchema = z
  .object({
    id: z.string().max(4),
    kind: z.enum(["shortcut", "room"]),
    /** The secret door: a wall cell that opens. */
    x: kept,
    y: kept,
    dc,
    /** The hidden room behind it. */
    room: z.object({ x: kept, y: kept, w: z.number().int().min(1).max(4), h: z.number().int().min(1).max(4) }).strict().optional(),
    /** What the hidden room holds, put on the map as a chest once the room is found. */
    stash: gameDungeonChestSchema.optional(),
    found: z.literal(true).optional(),
  })
  .strict();
export type GameDungeonSecret = z.infer<typeof gameDungeonSecretSchema>;

/** The map with a secret found: its door, and its room, become floor, and the room's stash a chest to open. */
export function gameDungeonSecretFound(map: GameDungeonMap, id: string): GameDungeonMap {
  const secret = map.secrets?.find((each) => each.id === id);
  if (!secret || secret.found) return map;
  const ground = map.ground.split("");
  const props = map.props.split("");
  const carve = (x: number, y: number) => {
    ground[y * map.width + x] = ".";
    props[y * map.width + x] = "-";
  };
  carve(secret.x, secret.y);
  if (secret.room)
    for (let y = secret.room.y; y < secret.room.y + secret.room.h; y++)
      for (let x = secret.room.x; x < secret.room.x + secret.room.w; x++) carve(x, y);
  return {
    ...map,
    ground: ground.join(""),
    props: props.join(""),
    secrets: map.secrets!.map((each) => (each.id === id ? { ...each, found: true as const } : each)),
    ...(secret.stash && !map.chests?.some((chest) => chest.id === secret.stash!.id)
      ? { chests: [...(map.chests ?? []), secret.stash] }
      : {}),
  };
}

export type GameDungeonDoor = z.infer<typeof gameDungeonDoorSchema>;
export type GameDungeonChest = z.infer<typeof gameDungeonChestSchema>;

/** What became of a map's doors, traps and chests, by their ids. */
const ids = z.array(z.string().max(5)).max(120).default([]);
const madeDungeonStateSchema = z.object({ open: ids, empty: ids, found: ids, gone: ids });
export type MadeDungeonState = z.infer<typeof madeDungeonStateSchema>;

type Things = {
  [K in keyof typeof worldMapThingShapes]?: z.infer<(typeof worldMapThingShapes)[K]>;
};

/** Whether a map has any of it. */
export const worldMapHasThings = (map: Things): boolean =>
  Boolean(map.doors?.length || map.traps?.length || map.chests?.length);

/** A maker's doors, traps and chests as the game keeps them, with what became of them on an earlier visit. */
export function gameDungeonThings(
  map: Things,
  before?: MadeDungeonState | null,
): Pick<GameDungeonMap, "doors" | "traps" | "chests"> {
  const was = (key: keyof MadeDungeonState, id: string) => before?.[key].includes(id) ?? false;
  const doors = (map.doors ?? []).map((door) => ({
    id: door.id,
    x: door.x,
    y: door.y,
    name: door.name ?? "locked door",
    ...(door.key ? { key: door.key } : {}),
    dc: door.dc ?? WORLD_MAP_DC,
    ...(was("open", door.id) ? { open: true as const } : {}),
  }));
  const traps = (map.traps ?? [])
    .filter((trap) => !was("gone", trap.id))
    .map((trap) => ({
      id: trap.id,
      x: trap.x,
      y: trap.y,
      what: trap.what,
      dc: trap.dc ?? WORLD_MAP_DC,
      ...(was("found", trap.id) ? { found: true as const } : {}),
    }));
  const chests = (map.chests ?? []).map((chest) => ({
    id: chest.id,
    x: chest.x,
    y: chest.y,
    name: chest.name ?? "chest",
    holds: (chest.holds ?? []).map((each) => ({ item: each.item, count: each.count ?? 1 })),
    ...(chest.money ? { money: chest.money } : {}),
    ...(chest.locked && !was("open", chest.id) ? { locked: true as const } : {}),
    ...(chest.key ? { key: chest.key } : {}),
    dc: chest.dc ?? WORLD_MAP_DC,
    ...(chest.trap && !was("gone", chest.id)
      ? {
          trap: {
            what: chest.trap.what,
            dc: chest.trap.dc ?? WORLD_MAP_DC,
            ...(was("found", chest.id) ? { found: true as const } : {}),
          },
        }
      : {}),
    ...(was("empty", chest.id) ? { empty: true as const } : {}),
  }));
  return {
    ...(doors.length ? { doors } : {}),
    ...(traps.length ? { traps } : {}),
    ...(chests.length ? { chests } : {}),
  };
}

const STATE_KEY = "gameMadeDungeons";

/** What became of a place's map on earlier visits, from the game's metadata. */
export function madeDungeonState(
  metadata: Record<string, unknown> | null | undefined,
  place: string | undefined,
): MadeDungeonState | null {
  const all = metadata?.[STATE_KEY];
  if (!place || !all || typeof all !== "object") return null;
  const read = madeDungeonStateSchema.safeParse((all as Record<string, unknown>)[place]);
  return read.success ? read.data : null;
}

/** The key a game keeps what became of a map's doors, chests and traps under: a hand-made map's place, or a generated
 *  floor's place and its floor or level (dungeon-finds.ts). */
export function madeDungeonKey(map: Pick<GameDungeonMap, "hand" | "place" | "name" | "floor" | "site">): string | undefined {
  if (map.hand || !map.place) return map.hand ? map.place : map.name ? `${map.name.toLowerCase()}#${map.floor ?? 1}` : undefined;
  return `${map.place}${map.site ? `@${map.site.level}` : `#${map.floor ?? 1}`}`;
}

/** The metadata that keeps what became of a map's doors, chests and traps; `was` is the map before it changed. */
export function madeDungeonPatch(
  metadata: Record<string, unknown>,
  map: GameDungeonMap,
  was: GameDungeonMap = map,
): Record<string, unknown> {
  const key = madeDungeonKey(map);
  if (!key || (!map.hand && !was.chests && !was.doors && !was.secrets && !was.fixtures) || (!was.doors && !was.chests && !was.traps && !was.secrets && !was.fixtures)) return {};
  const before = madeDungeonState(metadata, key) ?? { open: [], empty: [], found: [], gone: [] };
  const now = (map.traps ?? []).flatMap((trap) => (trap.id ? [trap.id] : []));
  const chests = map.chests ?? [];
  const state: MadeDungeonState = {
    open: [
      ...(map.doors ?? []).filter((door) => door.open).map((door) => door.id),
      ...(was.chests ?? [])
        .filter((chest) => chest.locked && !chests.find((each) => each.id === chest.id)?.locked)
        .map((chest) => chest.id),
      ...before.open.filter((id) => id.startsWith("c")),
      ...(map.fixtures ?? []).filter((fixture) => fixture.used).map((fixture) => fixture.id),
    ],
    empty: chests.filter((chest) => chest.empty).map((chest) => chest.id),
    found: [
      ...(map.traps ?? []).flatMap((trap) => (trap.id && trap.found ? [trap.id] : [])),
      ...chests.filter((chest) => chest.trap?.found).map((chest) => chest.id),
      ...(map.secrets ?? []).filter((secret) => secret.found).map((secret) => secret.id),
    ],
    gone: [
      ...before.gone,
      ...(map.hazards ?? []).filter((hazard) => hazard.gone).map((hazard) => hazard.id),
      ...(was.traps ?? []).flatMap((trap) => (trap.id && !now.includes(trap.id) ? [trap.id] : [])),
      ...(was.chests ?? [])
        .filter((chest) => chest.trap && !chests.find((each) => each.id === chest.id)?.trap)
        .map((chest) => chest.id),
    ],
  };
  const all = (metadata[STATE_KEY] ?? {}) as Record<string, unknown>;
  const unique = Object.fromEntries(Object.entries(state).map(([key, list]) => [key, [...new Set(list)]]));
  return { [STATE_KEY]: { ...all, [key]: unique } };
}

/** What the doors, chests and found traps of a map keep anybody from walking over. */
export function gameDungeonThingCells(map: GameDungeonMap): number[] {
  return [
    ...(map.doors ?? []).filter((door) => !door.open),
    ...(map.traps ?? []).filter((trap) => trap.found),
    ...(map.chests ?? []),
  ].map((each) => each.y * map.width + each.x);
}

/** A walk on a hand-made map stops on the first hidden trap on its way, which is set off and spent. */
export function madeDungeonWalk(
  map: GameDungeonMap,
  path: Array<{ x: number; y: number }>,
): { map: GameDungeonMap; path: Array<{ x: number; y: number }>; trap?: { area: 0; dc: number; what?: string } } {
  const hidden = (map.traps ?? []).filter((trap) => !trap.found);
  const hit = path.findIndex((step) => hidden.some((trap) => trap.x === step.x && trap.y === step.y));
  if (hit < 0) return { map: { ...map, at: path.at(-1) ?? map.at }, path };
  const at = path[hit]!;
  const sprung = hidden.find((trap) => trap.x === at.x && trap.y === at.y)!;
  const traps = (map.traps ?? []).filter((trap) => trap !== sprung);
  return {
    map: { ...map, at, traps: traps.length ? traps : undefined },
    path: path.slice(0, hit + 1),
    trap: { area: 0, dc: sprung.dc, ...(sprung.what ? { what: sprung.what } : {}) },
  };
}

/** The door or chest a player uses, by its id. */
export function gameDungeonThing(
  map: GameDungeonMap,
  id: string,
): { door: GameDungeonDoor; chest?: undefined } | { chest: GameDungeonChest; door?: undefined } | null {
  const door = map.doors?.find((each) => each.id === id);
  if (door) return { door };
  const chest = map.chests?.find((each) => each.id === id);
  return chest ? { chest } : null;
}

/** Whether the party stands beside it. */
export const gameDungeonBeside = (map: GameDungeonMap, at: { x: number; y: number }): boolean =>
  Math.max(Math.abs(map.at.x - at.x), Math.abs(map.at.y - at.y)) <= 1;

export type GameDungeonUse =
  | { ok: false; why: "locked" | "empty"; name: string }
  | {
      ok: true;
      map: GameDungeonMap;
      name: string;
      /** The key that opened it. */
      key?: string;
      /** What a chest held, to go into the party's bags. */
      holds?: GameDungeonChest["holds"];
      money?: string;
      trap?: { what: string; dc: number; said?: string };
    };

/** The party opens a door or a chest: with the key it carries (`carries` answers a key's name), or with none where it is
 *  not locked; `forced` opens it whatever the lock, as the story or the Game Master says. */
export function openGameDungeonThing(
  map: GameDungeonMap,
  id: string,
  carries: (key: string) => boolean,
  forced = false,
): GameDungeonUse | null {
  const thing = gameDungeonThing(map, id);
  if (!thing) return null;
  if (thing.door) {
    const { door } = thing;
    if (door.open) return { ok: true, map, name: door.name };
    const key = door.key && !door.how && carries(door.key) ? door.key : undefined;
    if (!key && !forced) return { ok: false, why: "locked", name: door.name };
    return { ok: true, map: gameDungeonDoorOpened(map, id), name: door.name, ...(key ? { key } : {}) };
  }
  const { chest } = thing;
  if (chest.empty) return { ok: false, why: "empty", name: chest.name };
  const key = chest.locked && chest.key && carries(chest.key) ? chest.key : undefined;
  if (chest.locked && !key && !forced) return { ok: false, why: "locked", name: chest.name };
  const { trap, locked: _locked, ...rest } = chest;
  const chests = map.chests!.map((each) => (each.id === id ? { ...rest, empty: true as const } : each));
  return {
    ok: true,
    map: { ...map, chests },
    name: chest.name,
    holds: chest.holds,
    ...(chest.money ? { money: chest.money } : {}),
    ...(key ? { key } : {}),
    // One the party had found is known to be there, and is opened from the side.
    ...(trap && !trap.found ? { trap: { what: trap.what, dc: trap.dc } } : {}),
  };
}

/** The map with a door open; a flooded passage drains to floor. */
export function gameDungeonDoorOpened(map: GameDungeonMap, id: string): GameDungeonMap {
  const door = map.doors?.find((each) => each.id === id);
  if (!door) return map;
  const doors = map.doors!.map((each) => (each.id === id ? { ...each, open: true as const } : each));
  if (door.how !== "flood") return { ...map, doors };
  const ground = map.ground.split("");
  ground[door.y * map.width + door.x] = ".";
  return { ...map, doors, ground: ground.join("") };
}

/** The party uses a lever, valve or vent (dungeon step 7): what it opens or clears, and the line the story hears. */
export function useGameDungeonFixture(map: GameDungeonMap, id: string): { map: GameDungeonMap; line: string } | null {
  const fixture = map.fixtures?.find((each) => each.id === id);
  if (!fixture) return null;
  if (fixture.used && fixture.kind === "vent") return { map, line: `The ${fixture.name} is already open.` };
  const door = fixture.opens ? map.doors?.find((each) => each.id === fixture.opens) : undefined;
  const hazard = fixture.clears ? map.hazards?.find((each) => each.id === fixture.clears) : undefined;
  let next: GameDungeonMap = { ...map, fixtures: map.fixtures!.map((each) => (each.id === id ? { ...each, used: true as const } : each)) };
  if (door && !door.open) next = gameDungeonDoorOpened(next, door.id);
  if (hazard && !hazard.gone) next = { ...next, hazards: next.hazards!.map((each) => (each.id === hazard.id ? { ...each, gone: true as const } : each)) };
  const verb = fixture.kind === "lever" ? "pulled" : fixture.kind === "valve" ? "turned" : "opened";
  const what = door
    ? door.how === "flood"
      ? ` The water drained from the ${door.name.replace(/^the /iu, "")}, and the way is clear.`
      : ` The ${door.name.replace(/^the /iu, "")} opened.`
    : hazard
      ? ` Fresh air blew through area ${hazard.room + 1}, and the bad air cleared.`
      : "";
  return { map: next, line: `They ${verb} the ${fixture.name.replace(/^the /iu, "")}.${door?.open ? " Nothing else happened." : what}` };
}

/** What the Game Master is told of a trap that went off: how it ended, or that it is theirs to resolve. */
export const dungeonTrapSettled = (said: string | undefined): string =>
  said
    ? `The Engine has settled it: ${said} Describe exactly that, with no roll and no more harm.`
    : "Resolve it by the rules (a save, or its harm) and describe it.";

/** What a use did, for the Game Master and the story: joined to the walk not yet told. */
export function gameDungeonUseLine(use: Extract<GameDungeonUse, { ok: true }>): string {
  const held = [
    ...(use.holds ?? []).map((each) => (each.count > 1 ? `${each.count} ${each.item}` : each.item)),
    ...(use.money ? [use.money] : []),
  ];
  const plain = (name: string) => name.replace(/^the /iu, "");
  return `They opened the ${plain(use.name)}${use.key ? ` with the ${plain(use.key)}` : ""}${
    use.holds ? (held.length ? ` and took ${held.join(", ")}, in their bags already` : " and found it empty") : ""
  }.${
    use.trap
      ? ` It was trapped, and the trap went off: ${use.trap.what} (DC ${use.trap.dc}). ${dungeonTrapSettled(use.trap.said)}`
      : ""
  }`;
}

/** What a reply's tags ask of a hand-made map: `[map: unlock id="d1"]` (with `place="..."` for one the party is not on),
 *  `[map: open id="c1"]`, `[trap: found id="t1"]`, `[trap: disarmed id="t1"]`. */
export interface MadeDungeonTag {
  does: "unlock" | "open" | "found" | "disarmed";
  id: string;
  place?: string;
}
export function readMadeDungeonTags(text: string): MadeDungeonTag[] {
  const tags: MadeDungeonTag[] = [];
  for (const [, kind, does, rest] of text.matchAll(
    /\[(map|trap|secret):\s{0,4}(unlock|open|found|disarmed)\s([^[\]]{1,200})\]/giu,
  )) {
    const id = /\bid\s{0,2}=\s{0,2}"?([dcth]\d{1,2})\b/iu.exec(rest!)?.[1]?.toLowerCase();
    const said = does!.toLowerCase() as MadeDungeonTag["does"];
    const sort = kind!.toLowerCase();
    // a secret is only found, and only a secret's id is; a trap is found or made harmless; the map opens and unlocks
    if (!id || (sort === "secret") !== id.startsWith("h") || (sort === "secret" && said !== "found")) continue;
    if (sort !== "secret" && (sort === "trap") !== (said === "found" || said === "disarmed")) continue;
    const place = /\bplace\s{0,2}=\s{0,2}"([^"]{1,160})"/iu.exec(rest!)?.[1]?.trim();
    tags.push({ does: said, id, ...(place ? { place } : {}) });
  }
  return tags;
}

/** A hand-made map with a reply's tag laid on: a lock opened, a trap found or made harmless. (A chest opened hands out
 *  what is in it, so that is `openGameDungeonThing`.) */
export function madeDungeonWithTag(map: GameDungeonMap, tag: MadeDungeonTag): GameDungeonMap {
  const { id, does } = tag;
  if (does === "unlock")
    return {
      ...map,
      ...(map.doors
        ? { doors: map.doors.map((door) => (door.id === id ? { ...door, open: true as const } : door)) }
        : {}),
      ...(map.chests
        ? {
            chests: map.chests.map(({ locked, ...chest }) =>
              chest.id === id || !locked ? chest : { ...chest, locked },
            ),
          }
        : {}),
    };
  if (does === "open") return map;
  if (id.startsWith("h")) return gameDungeonSecretFound(map, id);
  const traps = (map.traps ?? []).flatMap((trap) =>
    trap.id !== id ? [trap] : does === "disarmed" ? [] : [{ ...trap, found: true as const }],
  );
  const chests = map.chests?.map(({ trap, ...chest }) =>
    chest.id !== id
      ? { ...chest, ...(trap ? { trap } : {}) }
      : trap && does === "found"
        ? { ...chest, trap: { ...trap, found: true as const } }
        : chest,
  );
  return { ...map, traps: traps.length ? traps : undefined, ...(chests ? { chests } : {}) };
}

/** The same for a map the party is not on: what became of its things, as the game keeps it. */
export function madeDungeonStateWithTag(
  metadata: Record<string, unknown>,
  place: string,
  tag: MadeDungeonTag,
): Record<string, unknown> {
  const state = structuredClone(madeDungeonState(metadata, place) ?? { open: [], empty: [], found: [], gone: [] });
  const list = { unlock: state.open, open: state.open, found: state.found, disarmed: state.gone }[tag.does];
  if (!list.includes(tag.id)) list.push(tag.id);
  return { [STATE_KEY]: { ...((metadata[STATE_KEY] ?? {}) as Record<string, unknown>), [place]: state } };
}

/** Where something is from the party, in cells and compass words. */
function bearing(map: GameDungeonMap, at: { x: number; y: number }): string {
  const [dx, dy] = [at.x - map.at.x, at.y - map.at.y];
  const far = Math.max(Math.abs(dx), Math.abs(dy));
  if (far <= 1) return "beside the party";
  const ns = Math.abs(dy) * 2 >= Math.abs(dx) ? (dy < 0 ? "north" : "south") : "";
  const ew = Math.abs(dx) * 2 >= Math.abs(dy) ? (dx < 0 ? "west" : "east") : "";
  return `about ${far * 2} meters ${ns}${ns && ew ? "-" : ""}${ew}`;
}

/** A hand-made map's doors, traps and chests, for the Game Master alone. `skills` are the checks the game's rules find
 *  traps by. */
export function madeDungeonPromptText(map: GameDungeonMap, skills: readonly string[] = []): string {
  if (!map.hand && !map.chests?.length && !map.doors?.length) return "";
  const lock = (each: { key?: string; dc: number; how?: "bar" | "rubble" | "flood"; by?: string }) =>
    each.how === "bar"
      ? `barred shut, ${each.by ? `opened by the lever ${each.by}, or ` : ""}DC ${each.dc} to force`
      : each.how === "rubble"
        ? `blocked by fallen rubble, DC ${each.dc} to clear it by force`
        : each.how === "flood"
          ? `flooded to the ceiling, ${each.by ? `drained by the valve ${each.by}, or ` : ""}DC ${each.dc} to swim through`
          : `locked, ${each.key ? `opens with the ${each.key}, or ` : ""}DC ${each.dc} to pick or force`;
  const doors = (map.doors ?? []).map(
    (door) => `${door.id}, the ${door.name} (${door.open ? "open" : lock(door)}), ${bearing(map, door)}`,
  );
  const chests = (map.chests ?? []).map((chest) => {
    const held = [
      ...chest.holds.map((each) => (each.count > 1 ? `${each.count} ${each.item}` : each.item)),
      ...(chest.money ? [chest.money] : []),
    ];
    return `${chest.id}, the ${chest.name} (${
      chest.empty
        ? "opened and empty"
        : `${chest.locked ? lock(chest) : "not locked"}; holds ${held.join(", ") || "nothing"}${
            chest.trap
              ? `; ${chest.trap.found ? "a trap the party found" : "a hidden trap"}: ${chest.trap.what}, DC ${chest.trap.dc}`
              : ""
          }`
    }), ${bearing(map, chest)}`;
  });
  // A generated map's own traps are told with the building's plan.
  const traps = (map.hand ? (map.traps ?? []) : []).map(
    (trap) =>
      `${trap.id ?? "a trap"}: ${trap.what ?? "a trap"}, DC ${trap.dc}, ${trap.found ? "found by the party" : "not found"}, ${bearing(map, trap)}`,
  );
  if (!doors.length && !chests.length && !traps.length) return "";
  const by = skills.length ? skills.join(" or ") : "search";
  return [
    "WHAT IS ON THIS MAP (yours alone: never name a trap the party has not found, nor what is in a chest before it is opened):",
    ...(doors.length ? [`- Doors: ${doors.join("; ")}.`] : []),
    ...(chests.length ? [`- Chests: ${chests.join("; ")}.`] : []),
    ...(traps.length ? [`- Traps: ${traps.join("; ")}.`] : []),
    `The player opens these on the map by clicking them, and the Engine uses the keys they carry and puts what a chest holds in their bags: never hand it out with a tag of your own. When they do it in the story instead: a lock picked, forced or opened some other way, write [map: unlock id="d1"]; a chest opened, [map: open id="c1"].${
      traps.length || (map.chests ?? []).some((chest) => chest.trap)
        ? ` When the party searches, or goes on with its guard up, call for a ${by} check against a trap's DC; found, write [trap: found id="t1"] and the map shows it; made harmless, [trap: disarmed id="t1"] (a chest's trap by the chest's id). Whoever walks onto a hidden trap sets it off: the Engine stops the walk there and tells you.`
        : ""
    }`,
  ].join("\n");
}

/** What a walk's news from a hand-made map is, joined to the walk's own line. */
export function madeDungeonWalkText(walk: GameDungeonWalk): string {
  const trap = walk.trap
    ? ` They set off a hidden trap${walk.trap.what ? `: ${walk.trap.what}` : ""} (DC ${walk.trap.dc}). Their walk stopped there. ${dungeonTrapSettled(walk.trap.said)}`
    : "";
  return `${trap}${(walk.did ?? []).map((line) => ` ${line}`).join("")}`;
}
