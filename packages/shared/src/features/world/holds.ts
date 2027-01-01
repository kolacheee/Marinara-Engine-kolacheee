// Settlements underground (the owner, 2026-12-25): dwarf holds, dark elf cities, bunkers. One the setting names is one of the
// world's own towns that happens to lie below; where the setting has such peoples or shelters but names no such place, the
// seed puts a few on the land. A hidden one is on no map and in no list until it is found. All of it is laid over the
// compiled world whenever it is read, as the story's dungeons are.
import { worldChildrenOf } from "./demographics.js";
import { worldKitArtFamily } from "./art-family.js";
import { worldBelowFolk, worldStoryFolk, type WorldBelowFolk } from "./below-folk.js";
import { compileLinks, worldStream, worldTerrainEntries, type CompiledWorld, type WorldPlace } from "./compile.js";
import type { GameDungeonMap } from "./dungeon-map.js";
import type { GameWorld } from "./game-world.js";
import { WORLD_HOLD_KINDS, worldHoldKindOf, worldHoldStyle, type WorldHoldKind } from "./hold-kinds.js";
import { worldGroundCells, worldGroundLooks } from "./overworld.js";
import { worldCast } from "./people.js";
import { worldRoamOpen, type WorldPoint } from "./roam.js";
import type { WorldStoryDungeon } from "./story-dungeon-schema.js";
import { worldFigurePeoples, worldTownPeoples } from "./town-peoples.js";
import { UNDERGROUND_STYLES } from "./underground-looks.js";
import { undergroundHomeMap, type UndergroundRoom, type UndergroundUse } from "./underground-map.js";
import { worldWarUnwanted } from "./war.js";

/** One the seed put on the land. */
export interface WorldHold {
  id: string;
  name: string;
  kind: WorldHoldKind;
  style: string;
  at: WorldPoint;
  /** Its size's id where people live in it; none for one that is empty. */
  size?: string;
  hidden?: true;
  sealed?: true;
}

const FALLEN_WORD: Partial<Record<WorldHoldKind, string>> = { dwarf: "Halls", bunker: "Shelter" };
const NAMES: Partial<Record<WorldHoldKind, readonly [readonly string[], readonly string[]]>> = {
  dwarf: [
    ["Karn", "Brokk", "Hald", "Stor", "Vold", "Skarn", "Durn", "Grim", "Thol", "Bram"],
    ["delve", "gard", "holm", "vault", "deep", "hammer", "stone"],
  ],
  drow: [
    ["Vel", "Ilsh", "Nyr", "Zar", "Quel", "Shae", "Myr", "Vhor"],
    ["athrae", "inoss", "ashar", "ilith", "undra", "ezzar"],
  ],
  gnome: [
    ["Glimmer", "Cog", "Nettle", "Button", "Tumble", "Copper"],
    ["bore", "wick", "den", "burrow", "nook"],
  ],
};
const BUNKER_NAMES: Record<string, (n: number) => string> = {
  bunker_family: (n) => `Shelter ${n}`,
  bunker_military: (n) => `Redoubt ${n}`,
  bunker_silo: (n) => `Silo ${n}`,
  bunker_cult: (n) => ["The Last Chapel", "The Listening House", "Congregation Nine", "The Clean Room"][n % 4]!,
  bunker_research: (n) => `Site ${"ABCDEFGH"[n % 8]}${n}`,
  bunker_colony: (n) => `Substation ${n}`,
  bunker_raider: (n) =>
    ["The Rust Door", "Gutter Hatch", "The Burnt Shelter", "Deadlight Bunker", "The Open Vault"][n % 5]!,
};

/** What the setting calls for that it has not named itself. */
function wanted(game: GameWorld, has: ReadonlySet<WorldHoldKind>, random: () => number) {
  const { kit, brief, world } = game;
  let named = has;
  const family = worldKitArtFamily(kit) ?? "fantasy";
  const gentle = worldWarUnwanted(brief.premise);
  const out: Array<{ kind: WorldHoldKind; state: "lived" | "sealed" | "ruin"; hidden?: true; home?: true }> = [];
  // On a map of the stars every place is a world of its own, and a city's own map has no hills to hide a hold in.
  if (kit.scale === "sector" || kit.scale === "site") return out;
  // Where the player's own words have them live comes first, whatever else the setting has.
  if (brief.startBelow) {
    out.push({ kind: brief.startBelow, state: "lived", home: true });
    named = new Set([...named, brief.startBelow]);
  }
  // A world of only its maker's own places gets none of the Engine's (Sonnet builder playtest, 2027-01-01).
  if (game.edits?.onlyMade) return out;
  const start = world.places.find((place) => place.id === world.startId);
  if (family === "fantasy" && kit.scale !== "town" && start) {
    // Null: the setting's usual mix of peoples, which in high fantasy has dwarves in it.
    const races = worldTownPeoples(game, start)?.races;
    const said = races && [
      ...races,
      ...(races.length || brief.peoples.length
        ? worldFigurePeoples([brief.premise, ...brief.peoples.map((each) => `${each.name} ${each.kind}`)].join(" "))
        : []),
    ];
    const roll = random();
    const usual = !said && kit.id === "high_fantasy";
    if (!named.has("dwarf") && (said?.includes("dwarf") || (usual && roll < 0.6)))
      out.push({ kind: "dwarf", state: "lived" });
    if (!named.has("drow") && !gentle && (said?.includes("shadowfolk") || (usual && roll > 0.4)))
      out.push({ kind: "drow", state: "lived", hidden: true });
    if (!named.has("gnome") && said?.includes("gnome") && random() < 0.6) out.push({ kind: "gnome", state: "lived" });
    if (!gentle && (out.some((each) => each.kind === "dwarf") || named.has("dwarf")) && random() < 0.6)
      out.push({ kind: "dwarf", state: "ruin" });
  }
  const shelters = worldHoldKindOf("", brief.premise) === "bunker";
  if (family === "wasteland") {
    if (!named.has("bunker") && (shelters || random() < 0.7)) out.push({ kind: "bunker", state: "lived" });
    out.push({ kind: "bunker", state: "sealed", hidden: true });
    if (!gentle) out.push({ kind: "bunker", state: "ruin" });
  } else if (family === "scifi") {
    if (!named.has("bunker") && shelters) out.push({ kind: "bunker", state: "lived" });
    if (kit.scale !== "town") out.push({ kind: "bunker", state: "sealed", hidden: true });
  } else if (shelters && !named.has("bunker") && ["modern", "jazz_age"].includes(family))
    out.push({ kind: "bunker", state: "lived" });
  return out;
}

/** Free ground for one: out of every town's way, no farther from them than the land asks, in hills or by mountains. */
function groundFor(game: GameWorld, taken: readonly WorldPoint[], random: () => number): WorldPoint | null {
  const { width, height, places } = game.world;
  const looks = worldGroundLooks(game);
  const cells = worldGroundCells(game.world);
  const towns = places.filter((place) => place.rank !== undefined);
  let best: WorldPoint | null = null;
  let most = -Infinity;
  for (let y = 2; y < height - 2; y++)
    for (let x = 2; x < width - 2; x++) {
      const chance = random();
      if (!worldRoamOpen(game, { x, y })) continue;
      if (taken.some((at) => Math.hypot(at.x - x, at.y - y) < 4)) continue;
      const near = Math.min(...towns.map((place) => Math.hypot(place.at.x - x, place.at.y - y)));
      if (near < 4 || places.some((place) => Math.hypot(place.at.x - x, place.at.y - y) < 2)) continue;
      const high = [-1, 0, 1].some((dy) =>
        [-1, 0, 1].some((dx) => /^(?:mountains|hills|craters)$/u.test(looks[cells[(y + dy) * width + x + dx]!] ?? "")),
      );
      const worth = (high ? 1.2 : 0) + chance - Math.max(0, near - 7) * 0.25;
      if (worth > most) [most, best] = [worth, { x, y }];
    }
  return best;
}

const drawn = new WeakMap<CompiledWorld, { world: CompiledWorld; hidden: readonly WorldHold[] }>();

/** What a place is by its own words, when that is a settlement underground. */
function ownHold(game: GameWorld, place: WorldPlace, used: Set<string>): WorldPlace["hold"] | undefined {
  const kind = worldHoldKindOf(place.name, place.note);
  if (!kind) return undefined;
  const style = worldHoldStyle(
    kind,
    `${place.name} ${place.note ?? ""}`,
    worldStream(game.seed, "hold-style", place.id),
    used,
  );
  used.add(style);
  return { kind, style };
}

/** The world with its settlements underground: its own ones marked, those the seed adds put on the land. */
export function withWorldHolds<T extends GameWorld | null>(game: T): T {
  // (a world of the first generator has no sites out in the land either)
  if (!game || game.world.generatorVersion < 2) return game;
  let kept = drawn.get(game.world);
  if (!kept) {
    const used = new Set<string>();
    const named = new Set<WorldHoldKind>();
    let changed = false;
    const places = game.world.places.map((place) => {
      const hold = place.rank === undefined || place.hold ? undefined : ownHold(game, place, used);
      if (!hold) return place;
      changed = true;
      named.add(hold.kind);
      return { ...place, hold };
    });
    const random = worldStream(game.seed, "holds");
    const spots: WorldPoint[] = [];
    const hidden: WorldHold[] = [];
    let home: string | undefined;
    const links = [...game.world.links];
    const names = new Set(places.map((place) => place.name.toLowerCase()));
    wanted(game, named, random).forEach((each, index) => {
      const at = groundFor(game, spots, random);
      if (!at) return;
      spots.push(at);
      const { kind, state } = each;
      // Halls of ice only where it is cold, a colony's bunker only among the stars.
      const cold = /^(?:snow|conifer_forest)$/u.test(
        worldGroundLooks(game)[worldGroundCells(game.world)[at.y * game.world.width + at.x]!] ?? "",
      );
      const unfit = new Set([
        ...used,
        ...(cold ? [] : ["dwarf_ice"]),
        ...(worldKitArtFamily(game.kit) === "scifi" ? [] : ["bunker_colony"]),
      ]);
      const style =
        (state === "ruin" ? WORLD_HOLD_KINDS[kind].fallen : undefined) ?? worldHoldStyle(kind, "", random, unfit);
      used.add(style);
      let name = "";
      for (let tries = 0; tries < 20 && (!name || names.has(name.toLowerCase())); tries++)
        name = nameOf(kind, style, random);
      if (state === "ruin" && kind === "dwarf") name = `${name} ${FALLEN_WORD[kind]}`;
      names.add(name.toLowerCase());
      const { sizes } = game.kit;
      const size = sizes[Math.min(sizes.length - 1, kind === "bunker" ? 1 : 2)]!;
      const hold: WorldHold = {
        id: `h${index + 1}`,
        name,
        kind,
        style,
        at,
        ...(state === "lived" ? { size: size.id } : {}),
        ...(each.hidden ? { hidden: true } : {}),
        ...(state === "sealed" ? { sealed: true } : {}),
      };
      if (hold.hidden) {
        hidden.push(hold);
        return;
      }
      changed = true;
      const place = worldHoldPlace(game, hold);
      places.push(place);
      if (each.home) home = place.id;
      if (place.rank !== undefined) links.push(...worldHoldRoads(game, place));
    });
    kept = {
      world: changed ? { ...game.world, places, links, ...(home ? { startId: home } : {}) } : game.world,
      hidden,
    };
    drawn.set(game.world, kept);
  }
  return {
    ...game,
    compiled: game.compiled ?? game.world,
    world: kept.world,
    ...(kept.hidden.length ? { hiddenHolds: kept.hidden } : {}),
  };
}

function nameOf(kind: WorldHoldKind, style: string, random: () => number): string {
  const parts = NAMES[kind];
  const pick = (words: readonly string[]) => words[Math.floor(random() * words.length)]!;
  return parts
    ? `${pick(parts[0])}${pick(parts[1])}`
    : (BUNKER_NAMES[style] ?? BUNKER_NAMES.bunker_family!)(2 + Math.floor(random() * 90));
}

/** A hold as a place of the world: a settlement where people live, a place to go down into where nobody does. */
export function worldHoldPlace(game: GameWorld, hold: Omit<WorldHold, "hidden">): WorldPlace {
  const { layers, sizes, cultures } = game.kit;
  const settled = Math.max(
    0,
    layers.findIndex((layer) => layer.settlements),
  );
  const away = (place: WorldPlace) => Math.hypot(place.at.x - hold.at.x, place.at.y - hold.at.y);
  const near = game.world.places
    .filter((place) => place.rank !== undefined)
    .reduce<WorldPlace | undefined>((best, place) => (!best || away(place) < away(best) ? place : best), undefined);
  const size = sizes.find((each) => each.id === hold.size);
  const inner = layers[settled + 1];
  const common = {
    id: hold.id,
    name: hold.name,
    at: hold.at,
    culture: near?.culture ?? cultures[0]?.id ?? "",
    tags: [],
    named: true,
    hold: { kind: hold.kind, style: hold.style, ...(hold.sealed ? { sealed: true as const } : {}) },
  };
  return size
    ? {
        ...common,
        layer: layers[settled]!.id,
        depth: settled,
        parentId: near?.parentId ?? null,
        size: size.id,
        rank: sizes.indexOf(size),
        prosperity: "modest",
        // (as a town the story made up: no realm fights over it, and the world's past was told without it)
        byHand: true,
      }
    : {
        ...common,
        layer: (inner ?? layers[settled]!).id,
        depth: inner ? settled + 1 : settled,
        parentId: inner && near ? near.id : null,
        dungeon: { kind: "dungeon", set: worldHoldSet(hold.style) },
      };
}

/** The dungeon set a style is drawn with. */
export const worldHoldSet = (style: string): string =>
  UNDERGROUND_STYLES.find((each) => each.id === style)?.set ?? "undercity";

/** Its road to the nearest settlement. */
function worldHoldRoads(game: GameWorld, place: WorldPlace) {
  const { world, kit } = game;
  const terrain = worldTerrainEntries(kit);
  const away = (one: WorldPlace) => Math.hypot(one.at.x - place.at.x, one.at.y - place.at.y);
  const near = world.places.filter((each) => each.rank !== undefined).sort((a, b) => away(a) - away(b))[0];
  if (!near) return [];
  return compileLinks(
    kit,
    Uint8Array.from(world.ground, (char) => parseInt(char, 36)),
    world.terrain.map((id) => terrain.find((entry) => entry.id === id) ?? { kind: "open" }),
    world.width,
    [near, place],
    world.generatorVersion >= 8 && world.rivers
      ? {
          rivers: new Set(world.rivers.flatMap((river) => river.path.slice(0, -1))),
          crossOnly: world.generatorVersion >= 10,
        }
      : undefined,
  );
}

const plain = (name: string) => name.trim().toLowerCase().replace(/^the /u, "");
/** The hidden hold a name of the story's means. */
export const worldHiddenHoldNamed = (game: GameWorld | null, name: string): WorldHold | undefined =>
  game?.hiddenHolds?.find((hold) => plain(hold.name) === plain(name));

/** How near the party has to come to see a door in a hillside, in cells. */
const NOTICE = 1.8;
export const worldHiddenHoldBy = (game: GameWorld, points: readonly WorldPoint[]): WorldHold | undefined =>
  game.hiddenHolds?.find((hold) => points.some((at) => Math.hypot(at.x - hold.at.x, at.y - hold.at.y) <= NOTICE));

/** A hidden one as the map keeps it once it is found (story-dungeons.ts). */
export const worldHoldFound = (hold: WorldHold): Omit<WorldStoryDungeon, "id" | "message" | "chat"> => ({
  name: hold.name,
  kind: hold.size ? "settlement" : "dungeon",
  ...(hold.size ? { size: hold.size } : { set: worldHoldSet(hold.style) }),
  at: hold.at,
  hold: { kind: hold.kind, style: hold.style, ...(hold.sealed ? { sealed: true as const } : {}) },
});

// ── Its people and its map ──

/** The people of a settlement underground, as a community below a town has them. */
export function worldHoldFolk(game: GameWorld, placeId: string | undefined): WorldBelowFolk | null {
  const place = game.world.places.find((each) => each.id === placeId);
  if (!place?.hold || place.rank === undefined) return null;
  return {
    id: place.id,
    settlementId: place.id,
    name: place.name,
    words: WORLD_HOLD_KINDS[place.hold.kind].words,
    hidden: false,
    style: place.hold.style,
    nocturnal: place.hold.kind === "vampire",
    people: worldCast(game, place.id).slice(0, 15),
  };
}

/** Whoever lives where a map says people live. */
export const worldLivedFolk = (
  game: GameWorld,
  lived: { settlementId: string; folk: string; told?: { name: string; people: number; who?: string } },
): WorldBelowFolk | null =>
  lived.told
    ? worldStoryFolk(game, lived.settlementId, lived.told)
    : lived.folk === lived.settlementId
      ? worldHoldFolk(game, lived.folk)
      : worldBelowFolk(game, lived.settlementId);

const WORK: ReadonlyArray<readonly [RegExp, UndergroundUse]> = [
  [/guard|lookout|warden|watcher|security/u, "gate"],
  [/farm|tender|beast|badger|root|water keeper/u, "farm"],
  [/priest|shaman|singer|elder's|teacher/u, "shrine"],
  [
    /smith|miner|mechanic|mason|cutter|clock|digger|weaver|maker|armorer|electrician|radio|archivist|alchemist/u,
    "work",
  ],
  [/brewer|scavenger|cook|scout|quartermaster/u, "stores"],
];

/** The map of a settlement underground, everybody at their place by the hour. */
export function worldHoldMap(game: GameWorld, placeId: string, seed: number, id: string): GameDungeonMap | null {
  const folk = worldHoldFolk(game, placeId);
  const place = game.world.places.find((each) => each.id === placeId);
  if (!folk || !place?.hold) return null;
  const names = WORLD_HOLD_KINDS[place.hold.kind].rooms;
  const big = place.rank! >= 2;
  const room = (index: number, use: UndergroundUse, w: [number, number], h: [number, number]): UndergroundRoom => ({
    name: names[index]!,
    use,
    w,
    h,
  });
  const map = undergroundHomeMap({
    styleId: folk.style,
    name: folk.name,
    id,
    seed,
    width: big ? 64 : 50,
    height: big ? 48 : 38,
    rooms: [
      room(0, "gate", [5, 6], [4, 5]),
      room(1, "hall", big ? [16, 20] : [12, 15], big ? [9, 12] : [7, 9]),
      room(2, "inn", [8, 10], [5, 6]),
      room(3, "beds", [8, 11], [5, 6]),
      room(4, "head", [8, 10], [5, 7]),
      room(5, "work", [8, 10], [5, 7]),
      room(6, "stores", [5, 7], [4, 5]),
      room(7, "farm", [7, 9], [5, 6]),
      room(8, "shrine", [6, 8], [5, 6]),
      ...(big ? [room(9, "homes", [9, 12], [5, 6])] : []),
    ],
    nocturnal: folk.nocturnal,
    children: worldChildrenOf(folk.people).map(({ id, name }) => ({ id, name })),
    people: folk.people.map((person, index) => {
      const own = WORK.find(([words]) => words.test(person.role))?.[1];
      const works = (["head", "hall", "inn"] as const)[index] ?? own ?? (big ? "homes" : "hall");
      return { id: person.id, name: person.name, works, ...(works === "gate" || index === 2 ? { always: true } : {}) };
    }),
  });
  return { ...map, place: place.id, lived: { settlementId: place.id, folk: place.id } };
}

/** What the Game Master alone knows of those nobody has found, near where the party is. */
export function worldHiddenHoldsLine(game: GameWorld, at: WorldPoint | undefined): string {
  const near = (game.hiddenHolds ?? [])
    .map((hold) => ({ hold, far: at ? Math.hypot(at.x - hold.at.x, at.y - hold.at.y) : 99 }))
    .filter(({ far }) => far <= 14)
    .sort((a, b) => a.far - b.far)
    .slice(0, 2);
  return near
    .map(({ hold }) => {
      const kind = WORLD_HOLD_KINDS[hold.kind];
      const dx = hold.at.x - at!.x;
      const dy = hold.at.y - at!.y;
      const side =
        `${dy < -1 ? "north" : dy > 1 ? "south" : ""}${dx > 1 ? "east" : dx < -1 ? "west" : ""}` || "close by";
      return `HIDDEN from the player until the party finds it or earns a lead to it, so never name it or say it is there before that: ${hold.name}, ${hold.sealed ? `${kind.words}, shut and never opened since the old days` : kind.words}, ${side === "close by" ? side : `to the ${side}`}, behind ${kind.door}. When the story leads the party to it, put it on the map with [map: reveal name="${hold.name}"].`;
    })
    .join(" ");
}
