// The overworld: the world's ground as the pixel overworld draws it, and walks along the
// world's ways. What each kind of ground looks like, the settlement the party sets out from, the
// cheapest route between two settlements, and the walk a game has pending until its next turn tells
// the Game Master. The overworld runs on the game's clock as Pixelforge's world does: real time passes
// while it is in front, and a walk passes its days.
import { SHIP_LINE_INFO, shipHullFromName, shipLineOf } from "../ships/ships.js";
import { z } from "zod";
import { answeredGamePlaces } from "../../utils/game-place-tag.js";
import { WORLD_GROUND_LOOKS, type WORLD_TERRAIN_KINDS, type WorldGroundLook } from "../../schemas/world-kit.schema.js";
import { WORLD_DAYS_PER_CELL, type CompiledWorld, type WorldLink, type WorldPlace } from "./compile.js";
import { worldSettlementOf } from "./engine.js";
import { worldPlaceByName, worldPlaceForTag, worldTripDays, type GameWorld } from "./game-world.js";
import { WORLD_DAYS_CAP, worldAddedPlace, type WorldPresent } from "./ledger.js";
import { worldOutSite } from "./roam.js";

export { WORLD_GROUND_LOOKS, type WorldGroundLook };

/** Real seconds per game minute while the overworld is in front (Pixelforge's clock). */
export const OVERWORLD_SECONDS_PER_GAME_MINUTE = 5;

/** Fringes (the hard cell lines where forests and fields meet the grass): an image pack's
 *  `fringe_<look>` is a block of sixteen masks, four cells by four in the edge tiles' order, through which the
 *  look's own ground spills past its cells' edges onto the ground beside it. Drawn in this order, so taller
 *  ground (forests, mountains) overhangs lower ground (fields, sand). */
export const WORLD_FRINGE_ORDER: readonly WorldGroundLook[] = Object.freeze([
  "sea",
  "lake",
  "toxic_water",
  "space",
  "nebula",
  "gravity_well",
  "asteroids",
  "desert",
  "snow",
  "wasteland",
  "scrub",
  "plains",
  "grass",
  "farmland",
  "paddies",
  "marsh",
  "craters",
  "ruins",
  "suburb",
  "slums",
  "industry",
  "city",
  "hills",
  "dead_forest",
  "bamboo",
  "autumn_forest",
  "forest",
  "conifer_forest",
  "jungle",
  "mountains",
]);

/** Looks laid out in squares (user, 2026-11-06: "rounded edges on art that rounded edges doesn't make sense
 *  for, like the suburbs"): fields and built-up ground keep to their cells. They spill no fringe, nothing
 *  else's fringe or trees spill onto them, and a wood beside one stands on open ground, not on the field. */
export const WORLD_SQUARE_LOOKS: readonly WorldGroundLook[] = Object.freeze([
  "farmland",
  "suburb",
  "city",
  "industry",
  "slums",
  "paddies",
]);

/** The seasons: WORLD_SEASON_DAYS days each, the first day of a game the first day of spring unless the kit's calendar
 *  starts elsewhere in the year (`calendar.start`, calendar.ts). */
export const WORLD_SEASONS = Object.freeze(["spring", "summer", "autumn", "winter"] as const);
export type WorldSeason = (typeof WORLD_SEASONS)[number];
export const WORLD_SEASON_DAYS = 90;
export const WORLD_YEAR_DAYS = WORLD_SEASON_DAYS * 4;

/** The season of a game day (1 is the first). `start`: the day of the year play began on. */
export function worldSeason(day: number, start = 0): WorldSeason {
  const index = Math.floor((Math.max(1, Math.floor(day)) - 1 + start) / WORLD_SEASON_DAYS) % WORLD_SEASONS.length;
  return WORLD_SEASONS[index]!;
}

/** The look a pack without its own tile for a look draws instead. */
export const WORLD_GROUND_LOOK_FALLBACK: Readonly<Partial<Record<WorldGroundLook, WorldGroundLook>>> = Object.freeze({
  conifer_forest: "forest",
  autumn_forest: "forest",
  jungle: "forest",
  // Settings whose art has no modern ground (fantasy, wuxia: user, 2026-11-06, suburbs "don't fit in a
  // fantasy/historical setting") draw the fields around a town instead.
  suburb: "farmland",
  city: "farmland",
  industry: "farmland",
  slums: "farmland",
});

type WorldTerrainKind = (typeof WORLD_TERRAIN_KINDS)[number];

// By the words in a terrain's id, which stays when the player rewords its label; the first match wins.
const LOOK_WORDS: Record<WorldTerrainKind, Array<[RegExp, WorldGroundLook]>> = {
  water: [
    [/toxic|acid|poison|sludge/, "toxic_water"],
    [/lake|pond|river|loch|lagoon|canal/, "lake"],
  ],
  barrier: [
    [/crater/, "craters"],
    [/gravity|singularity|black_hole|well/, "gravity_well"],
  ],
  open: [
    [/nebula/, "nebula"],
    [/asteroid|debris|belt/, "asteroids"],
    [/space|void|vacuum|orbit/, "space"],
    [/dead/, "dead_forest"],
    [/bamboo/, "bamboo"],
    [/padd|rice/, "paddies"],
    [/ruin|rubble/, "ruins"],
    [/waste|blight|ash/, "wasteland"],
    [/slum|shanty/, "slums"],
    [/industr|factory|dock/, "industry"],
    [/suburb|residential|village/, "suburb"],
    [/sprawl|city|urban|core|downtown|corporate|district/, "city"],
    [/farm|field|stubble|crop|orchard|vineyard|pasture/, "farmland"],
    [/prairie|plain|steppe|savanna|meadow/, "plains"],
    [/taiga|conifer|pine|spruce|boreal|fir\b|firs/, "conifer_forest"],
    [/jungle|rainforest|tropic/, "jungle"],
    [/autumn|maple|birch/, "autumn_forest"],
    [/forest|wood|grove/, "forest"],
    [/hill|highland|moor|upland/, "hills"],
    [/marsh|swamp|bog|fen|wetland/, "marsh"],
    [/scrub|brush|heath|badland/, "scrub"],
    [/desert|dune|sand/, "desert"],
    [/snow|tundra|ice|glacier|frost/, "snow"],
  ],
};
const LOOK_BY_KIND = { open: "grass", water: "sea", barrier: "mountains" } as const;

/** What a kit terrain looks like: as the kit says, else by the words in its id, else by its kind. */
export function worldTerrainLook(terrain: {
  id: string;
  kind: WorldTerrainKind;
  look?: WorldGroundLook;
}): WorldGroundLook {
  if (terrain.look) return terrain.look;
  const byWords = LOOK_WORDS[terrain.kind].find(([words]) => words.test(terrain.id));
  return byWords ? byWords[1] : LOOK_BY_KIND[terrain.kind];
}

/** The look of each of the world's ground classes, in the order the ground string indexes them. */
export function worldGroundLooks(game: GameWorld): WorldGroundLook[] {
  return game.world.terrain.map((id) =>
    worldTerrainLook(game.kit.terrain?.find((entry) => entry.id === id) ?? { id, kind: "open" }),
  );
}

/** The ground class index of each cell, row by row. */
export function worldGroundCells(world: CompiledWorld): Uint8Array {
  return Uint8Array.from(world.ground, (cell) => parseInt(cell, 36));
}

// Where the party is

/** The settlement the party sets out from: the settlement the place is or is in, or, for a place
 *  above the settlements (a province, a system), the settlement within it nearest its middle. */
export function worldSetOutFrom(game: GameWorld, placeId: string | undefined): WorldPlace | undefined {
  const settlement = worldSettlementOf(game, placeId);
  const place = game.world.places.find((each) => each.id === placeId);
  if (settlement || !place) return settlement;
  const within = (other: WorldPlace) => {
    for (let up: WorldPlace | undefined = other; up; up = game.world.places.find((each) => each.id === up!.parentId)) {
      if (up.id === place.id) return true;
    }
    return false;
  };
  const away = (other: WorldPlace) => Math.hypot(other.at.x - place.at.x, other.at.y - place.at.y);
  return game.world.places
    .filter((other) => other.rank !== undefined && within(other))
    .reduce<WorldPlace | undefined>((best, other) => (!best || away(other) < away(best) ? other : best), undefined);
}

/** Where the party is on the overworld: the settlement of the place in force (the world's own place by
 *  that name, or a place the story added, in the place it was added in), else of where the world starts
 *  the party. A place the world does not list leaves the party where the world starts it. */
export function worldOverworldHere(
  game: GameWorld,
  present: WorldPresent,
  name: string | undefined,
): WorldPlace | undefined {
  const place = name ? (worldPlaceByName(game.world, name) ?? worldAddedPlace(game, present, name)?.within) : undefined;
  return worldSetOutFrom(game, place?.id ?? game.world.startId);
}

const IN_A_TOWN =
  /\b(?:gate|gates|gatehouse|square|sq|market|marketplace|bazaar|plaza|quays?|docks?|harbou?r|wharf|high street|main street|town hall|city hall|guild ?hall|inn|tavern|station)$/iu;

/** The settlement a told spot of a town belongs to by its own name: "Aldervain Market". A road or a farm that bears a
 *  town's name lies outside it. */
export function worldTownNamedIn(game: GameWorld, name: string): WorldPlace | undefined {
  const spot = name.trim();
  if (!IN_A_TOWN.test(spot) || worldOutSite(spot) || worldRoadTo(game.world, spot)) return undefined;
  const words = ` ${spot.toLowerCase()} `;
  return game.world.places
    .filter((place) => place.rank !== undefined && words.includes(` ${place.name.toLowerCase()} `))
    .sort((one, other) => other.name.length - one.name.length)[0];
}

/** Whether a told place is a spot in some settlement: by the town in its name, or told with the size of
 *  a settlement, which nothing out on the road has. */
export const worldToldInTown = (game: GameWorld, place: { name?: string; size?: string }): boolean =>
  !!place.name &&
  (!!worldTownNamedIn(game, place.name) ||
    (!!place.size && !worldOutSite(place.name) && !worldRoadTo(game.world, place.name)));

/** Where the story last put the party somewhere the world lists, for a story that has since named a spot it does not
 *  ("the Dorneth road", "East Market"): the party is still by that place, not back where the world began it.
 *  `since` are the names told from that place on, lower case ("" for a tag that names none), so a spot the party
 *  roamed to after it still holds. */
export function worldLastListedPlace(
  game: GameWorld,
  present: WorldPresent,
  texts: readonly string[],
): { name: string | undefined; since: Set<string> } {
  const tags = answeredGamePlaces(texts).map(({ place }) => place);
  const names = tags.map((place) => place.name);
  // (a size of a ladder that is not the world's own says nothing of its towns)
  const sizeOf = (place: WorldPlace) => worldPlaceForTag(game, place.name)?.size;
  const sizes = new Set(game.world.places.flatMap((place) => (place.rank === undefined ? [] : [sizeOf(place)])));
  const fits = (place: WorldPlace | undefined, size: string | undefined) =>
    place?.rank !== undefined && (!size || !sizes.has(size) || sizeOf(place) === size);
  let listed = names.length - 1;
  for (; listed >= 0; listed--) {
    const name = names[listed];
    // (a watchtower the story added is out in the land: the spot the party went to for it holds)
    if (name && (worldPlaceByName(game.world, name) ?? (!worldOutSite(name) && worldAddedPlace(game, present, name))))
      break;
  }
  // Back in a town from the wild, by a spot of it: the town in its name ("Aldervain Market"), or one of the size it was
  // told with, the last the story was in or else the nearest (D&D and Pathfinder playtests N36, 2026-12-31: home again,
  // and the screen stood at the barrow and in the next town).
  const last = tags.at(-1);
  if (last?.name && names.length - 1 > listed && worldToldInTown(game, last)) {
    const at = worldPlaceByName(game.world, names[listed] ?? "");
    const named = worldTownNamedIn(game, last.name);
    // A spot told in a town before the party left it is that town's: "Red Cut" with a colony's size, in the capital the
    // story began in, put the party in the nearest colony (Sonnet Genesys playtest N46, 2026-12-31).
    const now = last.name.toLowerCase();
    let back = names.length - 1;
    while (back > 0 && (names[back - 1] ?? now).toLowerCase() === now) back--;
    const seen = names.slice(0, back).findIndex((each) => each?.toLowerCase() === now);
    if (!named && at && at.rank === undefined && seen >= 0 && !tags[seen]!.out) {
      const from = names
        .slice(0, seen)
        .reverse()
        .find((each) => each && worldPlaceByName(game.world, each));
      const home = from ? worldPlaceByName(game.world, from) : undefined;
      // (nowhere told before it, the story was still where it began)
      if ((!home && !tags.slice(0, seen).some((each) => each.out)) || home?.rank !== undefined)
        return { name: home?.name, since: new Set([now]) };
    }
    const settled = game.world.places.filter((place) => fits(place, last.size));
    const town =
      named ??
      // (in a town already, it is that town's spot, whatever size it was told with)
      (at?.rank !== undefined
        ? undefined
        : (names
            .slice(0, Math.max(0, listed))
            .reverse()
            .flatMap((name) => settled.find((place) => place.name.toLowerCase() === name?.toLowerCase()) ?? [])[0] ??
          (at ? worldPlaceNearest(settled, at.at) : undefined)));
    if (town && town !== at) {
      let from = names.length - 1;
      while (from - 1 > listed && worldToldInTown(game, tags[from - 1]!)) from--;
      return { name: town.name, since: new Set(names.slice(from).map((each) => (each ?? "").toLowerCase())) };
    }
  }
  // Down the road to a town and in at its gate, the party is in that town, though the story never named it again (Sonnet
  // company playtest, 2026-12-25: two days on "The road to Greystane", then "Bridge Gate", and the map kept it in
  // Stormhallow): at a spot told there before, or one only a town has.
  const known = (name: string, town: string) =>
    names.some((each, index) => {
      if (index > listed || each?.toLowerCase() !== name.toLowerCase()) return false;
      const before = names
        .slice(0, index)
        .reverse()
        .find((told) => told && worldPlaceByName(game.world, told));
      return before?.toLowerCase() === town.toLowerCase();
    });
  let to: string | undefined;
  for (let index = Math.max(0, listed + 1); index < names.length; index++) {
    const name = names[index];
    if (!name) continue;
    const ahead = worldRoadTo(game.world, name)?.name;
    if (ahead) to = ahead;
    else if (
      to &&
      to !== names[listed] &&
      fits(worldPlaceByName(game.world, to), tags[index]!.size) &&
      (IN_A_TOWN.test(name) || known(name, to))
    )
      return { name: to, since: new Set(names.slice(index).map((each) => (each ?? "").toLowerCase())) };
  }
  // Back at a spot the story was at before it went elsewhere, the party has left wherever it roamed to in between
  // (Sonnet Pathfinder playtest, 2026-12-26: home from a mintworks down the road, "The Ford" and "Moot Green" told
  // again, and the map kept it at the mintworks).
  const now = names.at(-1)?.toLowerCase();
  if (now) {
    let from = names.length - 1;
    while (from > 0 && (names[from - 1] ?? now).toLowerCase() === now) from--;
    if (names.slice(Math.max(0, listed + 1), from).some((each) => each?.toLowerCase() === now))
      return { name: names[listed], since: new Set([now]) };
  }
  return {
    name: names[listed],
    since: new Set([
      ...(listed < 0 ? [""] : []),
      ...names.slice(Math.max(0, listed)).map((name) => (name ?? "").toLowerCase()),
    ]),
  };
}

// Routes

/** (fork, the owner 2026-12-18: "fast travel should only work if the party is able to feasibly reach that
 *  location with the resources/vehicle they currently have") The kit's ways the party can take: every way
 *  that needs nothing, and each that `needs` something an item the party carries is named for (whole
 *  words, any case: "Airship" holds "ship" only as part of a word, so it does not count for a ship; a
 *  "Ship's deed" or "Sea passage" does). */
export interface WorldTravelMeans {
  /** The way ids the party can take. */
  ways: Set<string>;
  /** Every way of the kit, for what a closed link's crossing can be made by instead. */
  kit: ReadonlyArray<{ id: string; crosses?: string; speed?: number; needs?: string[] }>;
}

const wordsIn = (text: string) =>
  ` ${text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()} `;

/** The ways a party carrying these items (names and nicknames) can take, or null when the kit's every way
 *  is open to anyone (nothing to gate). */
export function worldTravelMeans(
  kit: { travel: ReadonlyArray<{ id: string; crosses?: string; speed?: number; needs?: string[] }> },
  items: ReadonlyArray<string>,
): WorldTravelMeans | null {
  if (!kit.travel.some((way) => way.needs?.length)) return null;
  const held = items.map(wordsIn);
  const ways = new Set(
    kit.travel
      .filter(
        (way) => !way.needs?.length || way.needs.some((need) => held.some((item) => item.includes(wordsIn(need)))),
      )
      .map((way) => way.id),
  );
  return { ways, kit: kit.travel };
}

/** The held thing that opens a way that needs one (play22 F14: "Go by Sailing boat", not "by sea lane"), if any. */
export function worldWayVehicle(
  kit: { id?: string; family?: string; travel: ReadonlyArray<{ id: string; needs?: readonly string[] }> },
  wayId: string,
  items: ReadonlyArray<string>,
): string | undefined {
  const needs = kit.travel.find((way) => way.id === wayId)?.needs;
  if (!needs?.length) return undefined;
  const named = items.find((item) => needs.some((need) => wordsIn(item).includes(wordsIn(need))));
  if (named) return named;
  // a ship by its hull class ("Brig" sails where a "ship" is needed: ships.ts)
  const line = shipLineOf(kit);
  const means = SHIP_LINE_INFO[line].means;
  return needs.some((need) => need === means || need === "ship" || need === "boat")
    ? items.find((item) => shipHullFromName(item, line))
    : undefined;
}

/** What a closed way needs, said for the player: its first word with its article ("a ship"). */
export function worldWayNeeds(
  kit: { travel: ReadonlyArray<{ id: string; needs?: string[] }> },
  wayId: string,
): string | undefined {
  const need = kit.travel.find((way) => way.id === wayId)?.needs?.[0];
  if (!need || /^(a|an|the|some)\s/i.test(need)) return need;
  return `${/^[aeiou]/i.test(need) ? "an" : "a"} ${need}`;
}

/** A link as a party with these means takes it: by its own way when the party can, else by the fastest way
 *  it can take over the same kind of ground (or by a flying way of its own), the days stretched or shrunk
 *  by the pace. Null when
 *  nothing the party can take makes the crossing. */
/** Ways that are public lines, paid by the ride (the kit's own words for them). */
export const WORLD_FARE_WAY =
  /\b(bus|train|rail|ferry|plane|airplane|streetcar|tram|steamship|metro|subway|maglev|monorail|coach)\b/i;

/** What a trip's public legs cost the party (loop panel r3: rail was free): per member and leg, an everyday
 *  good's price, and three more for each day the leg runs; about a third of it for a short ride. A leg by the party's own way (one that needs
 *  something owned) or on foot is free. In the money's smallest coin. */
export function worldTripFare(
  kit: { travel: ReadonlyArray<{ id: string; label: string; needs?: readonly string[] }> },
  legs: ReadonlyArray<{ way: string; days: number }>,
  everyday: number,
  members: number,
): { fare: number; ways: string[] } {
  const paid = legs.filter((leg) => {
    const way = kit.travel.find((each) => each.id === leg.way);
    return way && !way.needs?.length && WORLD_FARE_WAY.test(`${way.id} ${way.label}`);
  });
  // A ride across town is small change beside a meal (an 'L' ride in 1998 cost each of them $4.20, not $1.50).
  const ridePrice = (leg: { way: string; days: number }) =>
    leg.days < 0.25 && !/plane\b/iu.test(leg.way) ? 0.36 : 1 + 3 * leg.days;
  return {
    fare: Math.max(1, members) * paid.reduce((sum, leg) => sum + Math.max(1, Math.round(everyday * ridePrice(leg))), 0),
    ways: [...new Set(paid.map((leg) => kit.travel.find((each) => each.id === leg.way)!.label))],
  };
}

/** The party's means without the public lines (Codex playtest 4: a walk across town asked for a metro fare and
 *  offered no way on foot): what a trip that pays no fare may take. A kit whose ways need nothing owned
 *  (no means of its own) starts from all of its ways. */
export function worldMeansWithoutFares(
  kit: { travel: ReadonlyArray<{ id: string; label: string; crosses?: string; speed?: number; needs?: string[] }> },
  means: WorldTravelMeans | null,
): WorldTravelMeans {
  const paid = new Set(
    kit.travel
      .filter((way) => !way.needs?.length && WORLD_FARE_WAY.test(`${way.id} ${way.label}`))
      .map((way) => way.id),
  );
  const base = means ?? { ways: new Set(kit.travel.map((way) => way.id)), kit: kit.travel };
  return {
    ways: new Set([...base.ways].filter((id) => !paid.has(id))),
    kit: base.kit.filter((way) => !paid.has(way.id)),
  };
}

export function worldLinkBy(link: WorldLink, means: WorldTravelMeans): WorldLink | null {
  const own = means.kit.find((way) => way.id === link.way);
  if (means.ways.has(link.way)) {
    // the party's own flier (an airplane, an aerodyne, a flying sword) beats a slower open way (loop panel r3: a
    // bought airplane never flew, every trip still went by rail)
    const flier = means.kit
      .filter(
        (way) =>
          means.ways.has(way.id) &&
          way.needs?.length &&
          // (and a horse of their own beats the road on foot: Old-School playtest N105, 2027-01-02)
          (way.crosses === "any" ||
            ((way.crosses ?? "open") === "open" && (own?.crosses ?? "open") === "open" && !own?.needs?.length)),
      )
      .sort((a, b) => (b.speed ?? 1) - (a.speed ?? 1))[0];
    if (!flier || (flier.speed ?? 1) <= (own?.speed ?? 1)) return link;
    return {
      ...link,
      way: flier.id,
      days: Math.max(0.001, Math.round(((link.days * (own?.speed ?? 1)) / (flier.speed ?? 1)) * 1000) / 1000),
    };
  }
  const crosses = own?.crosses ?? "open";
  const usable = means.kit.filter((way) => means.ways.has(way.id));
  // A river's or canal's way is none over the sea: a fjord that takes a ship was "by river", on foot (Sonnet builder
  // playtest, 2027-01-01).
  const inland = (way: WorldTravelMeans["kit"][number] | undefined) => !!way && /river|canal|barge/i.test(way.id);
  const overSea = own?.crosses === "water" && !!own.needs?.length && !inland(own);
  const fastest = (kind: string) =>
    usable
      .filter((way) => (way.crosses ?? "open") === kind && !(kind === "water" && overSea && inland(way)))
      .sort((a, b) => (b.speed ?? 1) - (a.speed ?? 1))[0];
  // A way over land laid along the land (its path) is crossed on the ground; any other link by its kind.
  // A way that crosses anything stands in for another only when it is the party's own (a flying sword, an
  // aerodyne): a gate or a mountain pass goes where it goes, never over the sea in a ship's place.
  const flown = () =>
    usable
      .filter((way) => way.crosses === "any" && way.needs?.length)
      .sort((a, b) => (b.speed ?? 1) - (a.speed ?? 1))[0];
  const kind = link.path ? "open" : crosses;
  const by = kind === "any" ? fastest("any") : (fastest(kind) ?? flown());
  if (!by) return null;
  const days = Math.max(0.001, Math.round(((link.days * (own?.speed ?? 1)) / (by.speed ?? 1)) * 1000) / 1000);
  return { ...link, way: by.id, days };
}

export interface WorldRoute {
  /** The settlements on the way, from the first to the last. */
  path: string[];
  legs: WorldLink[];
  days: number;
}

const roundDays = (value: number) => Math.round(value * 1000) / 1000;

/** The cheapest way between two settlements along the world's links, by days (ties to the settlement
 *  the world lists first), or null when none joins them or they are the same. */
export function worldRoute(
  world: CompiledWorld,
  fromId: string,
  toId: string,
  means?: WorldTravelMeans,
): WorldRoute | null {
  if (fromId === toId) return null;
  const order = new Map(world.places.map((place, index) => [place.id, index]));
  if (!order.has(fromId) || !order.has(toId)) return null;
  const next = new Map<string, Array<{ to: string; link: WorldLink }>>();
  for (const stored of world.links) {
    const link = means ? worldLinkBy(stored, means) : stored;
    if (!link) continue;
    next.set(link.from, [...(next.get(link.from) ?? []), { to: link.to, link }]);
    next.set(link.to, [...(next.get(link.to) ?? []), { to: link.from, link }]);
  }
  const days = new Map<string, number>([[fromId, 0]]);
  const back = new Map<string, { from: string; link: WorldLink }>();
  const done = new Set<string>();
  for (;;) {
    let at: string | undefined;
    for (const [id, cost] of days) {
      if (done.has(id)) continue;
      const best = at === undefined ? Infinity : days.get(at)!;
      if (cost < best || (cost === best && order.get(id)! < order.get(at!)!)) at = id;
    }
    if (at === undefined) return null;
    if (at === toId) break;
    done.add(at);
    for (const { to, link } of next.get(at) ?? []) {
      const cost = days.get(at)! + link.days;
      if (cost < (days.get(to) ?? Infinity)) {
        days.set(to, cost);
        back.set(to, { from: at, link });
      }
    }
  }
  const path = [toId];
  const legs: WorldLink[] = [];
  for (let at = toId; at !== fromId;) {
    const step = back.get(at)!;
    path.unshift(step.from);
    legs.unshift(step.link);
    at = step.from;
  }
  return { path, legs, days: roundDays(days.get(toId)!) };
}

/** The settlement a told place is on the way to ("the road to Mile Forty"), or nothing. A land's own name leads to the
 *  settlement nearest its middle (Sonnet captain playtest, 2026-12-26: two days on "The road to Kestrimoor", a
 *  march, and the map kept the party in the capital). */
export function worldRoadTo(world: CompiledWorld, told: string): WorldPlace | undefined {
  const name = wordsIn(told);
  const leads = (place: WorldPlace) =>
    ["to", "toward", "towards", "into", "for", "short of", "outside", "before"].some(
      (word) => name.includes(` ${word}${wordsIn(place.name)}`) || name.includes(` ${word} the${wordsIn(place.name)}`),
    );
  const town = world.places.find((place) => place.rank !== undefined && leads(place));
  if (town) return town;
  const within = (place: WorldPlace, land: WorldPlace) => {
    for (let up: WorldPlace | undefined = place; up; up = world.places.find((each) => each.id === up!.parentId))
      if (up.id === land.id) return true;
    return false;
  };
  for (const land of world.places.filter((place) => place.rank === undefined && leads(place))) {
    const far = (place: WorldPlace) => Math.hypot(place.at.x - land.at.x, place.at.y - land.at.y);
    const [nearest] = world.places
      .filter((place) => place.rank !== undefined && within(place, land))
      .sort((one, other) => far(one) - far(other));
    if (nearest) return nearest;
  }
  return undefined;
}

/** The road a reply leaves the party on: the last place it told that is one, when no settlement was reached after it.
 *  A halt there has a name of its own (Sonnet army playtest, 2026-12-26: "The road to Ogovenne", a week told, then
 *  "Harrowstone Waystation", and the map kept the party in its town). */
export function worldRoadTold(world: CompiledWorld, reply: string): string | undefined {
  const names = answeredGamePlaces([reply]).map(({ place }) => place.name);
  for (const name of names.reverse()) {
    if (!name) continue;
    if (worldPlaceByName(world, name)) return undefined;
    if (worldRoadTo(world, name)) return name;
  }
  return undefined;
}

/** The cells a route goes over, from its start to its end; a leg with no road laid goes straight. */
export function worldRoutePoints(world: CompiledWorld, route: WorldRoute): Array<{ x: number; y: number }> {
  const placeAt = (id: string) => world.places.find((place) => place.id === id)!.at;
  return route.legs.flatMap((leg, index) => {
    const along = leg.path ?? leg.sea;
    if (along?.length) {
      const laid = along.map((cell) => ({ x: cell % world.width, y: Math.floor(cell / world.width) }));
      // A lane runs over the water before each port, a road from town to town.
      if (!leg.path) {
        laid.unshift(placeAt(leg.from));
        laid.push(placeAt(leg.to));
      }
      return leg.from === route.path[index] ? laid : laid.reverse();
    }
    const [a, b] = [placeAt(route.path[index]!), placeAt(route.path[index + 1]!)];
    const steps = Math.max(4, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y)));
    return Array.from({ length: steps + 1 }, (_, step) => ({
      x: a.x + ((b.x - a.x) * step) / steps,
      y: a.y + ((b.y - a.y) * step) / steps,
    }));
  });
}

/** Where a party gets to in `days` on the way between two settlements, from the start or from where it stands on it
 *  already: always short of the end, which the story reaches by naming it. A leg with no road laid (a space lane, a sea
 *  crossing) goes straight. With no time told (`days` 0) it is half of what is left. Null with no way between them. */
export function worldRoadPoint(
  world: CompiledWorld,
  fromId: string,
  toId: string,
  days: number,
  stands?: { x: number; y: number } | null,
): { x: number; y: number } | null {
  const route = worldRoute(world, fromId, toId);
  if (!route?.days) return null;
  const points = worldRoutePoints(world, route);
  if (points.length < 3) return null;
  const far = (at: { x: number; y: number }) => Math.hypot(at.x - (stands?.x ?? 0), at.y - (stands?.y ?? 0));
  const since = stands ? points.reduce((best, at, index) => (far(at) < far(points[best]!) ? index : best), 0) : 0;
  const last = points.length - 1;
  const steps = Math.max(1, Math.round(days > 0 ? (days / route.days) * last : (last - since) / 2));
  const stop = Math.max(since, Math.min(last - 1, since + steps));
  // On the road is between towns: never in the streets of one the road goes through (Sonnet Trophy playtest, 2026-12-26:
  // a camp in the wood, on the screen a night in a capital half way).
  const open = (at: { x: number; y: number }) =>
    !world.places.some(
      (place) => place.rank !== undefined && Math.hypot(place.at.x - at.x, place.at.y - at.y) <= worldPlaceReach(place),
    );
  for (let off = 0; off <= last; off++)
    for (const index of [stop + off, stop - off])
      if (index >= since && index < last && open(points[index]!)) return points[index]!;
  return points[stop]!;
}

// The walk a turn tells

export const worldWalkSchema = z
  .object({
    id: z.string().min(1).max(64),
    from: z.string().min(1).max(16),
    to: z.string().min(1).max(16),
    days: z.number().min(0).max(1_000_000),
    /** The kit travel ways it took. */
    ways: z.array(z.string().min(1).max(64)).max(32),
    /** Free roaming (roam.ts): where the party stands now, a map point; `to` is then the place nearest it. */
    at: z.object({ x: z.number(), y: z.number() }).strict().optional(),
    /** Free roaming: the land's foes the party met, at this cell, seeded by this roam's id. */
    met: z
      .object({ x: z.number().int(), y: z.number().int(), id: z.string().min(1).max(64) })
      .strict()
      .optional(),
    /** (fork) A trip by waystone, as the Game Master is told it: "stepped through the waystone at Ashby to the
     *  waystone near Tarn". */
    by: z.string().min(1).max(240).optional(),
  })
  .strict();
export type WorldWalk = z.infer<typeof worldWalkSchema>;

/** The walk a game has pending, or null. */
export function worldWalkFromMetadata(metadata: Record<string, unknown> | null | undefined): WorldWalk | null {
  const parsed = worldWalkSchema.safeParse(metadata?.gameWorldWalk);
  return parsed.success ? parsed.data : null;
}

/** A walk, or the pending one taken further (it keeps where it set out from). */
export function worldWalkJoined(pending: WorldWalk | null, route: WorldRoute, id: string): WorldWalk {
  const ways = [...(pending?.ways ?? []), ...route.legs.map((leg) => leg.way)];
  return {
    id,
    from: pending?.from ?? route.path[0]!,
    to: route.path.at(-1)!,
    days: roundDays((pending?.days ?? 0) + route.days),
    ways: [...new Set(ways)].slice(0, 32),
  };
}

/** A night camp set upon where the party already was: kept as a walk for its meeting, with no way behind it. */
export const worldWalkIsCamp = (walk: WorldWalk): boolean =>
  walk.id.startsWith("camp-") && !walk.days && !walk.ways.length && !walk.by;

/** What the Game Master is told of the walk its turn tells. `met`: the walk meets foes on the way, told after it. */
export function worldWalkText(game: GameWorld, walk: WorldWalk, met = false): string {
  // Set upon at its own fire after no walk at all: told as a roam "across the land" it woke up two days away, in another
  // place (Sonnet Genesys playtest, 2027-01-01).
  if (worldWalkIsCamp(walk))
    return "The party made camp for the night right where the last reply left it, and was set upon there. It has travelled nowhere: tell the camp and the alarm at that same place, keep its name, and write no [place] tag and no time tag. The Engine has already counted the hours of the night until the alarm.";
  const { kit, world } = game;
  const name = (id: string) => world.places.find((place) => place.id === id)?.name ?? id;
  const ways = walk.ways.map((id) => kit.travel.find((way) => way.id === id)?.label ?? id).join(" and ");
  const trip = `${worldTripDays(kit, walk.days)}${ways ? ` by ${ways}` : ""}${walk.by ? `${ways ? ", then " : ", "}${walk.by}` : ""}`;
  // A trip of 41 hours was told with no night in it (Sonnet company playtest, 2026-12-25).
  const slept = Math.floor(walk.days);
  const nights =
    slept > 0
      ? ` It slept ${slept === 1 ? "one night" : `${slept} nights`} on the way: give a sentence or two to a night of it, ${kit.scale === "sector" ? "aboard" : "at its camp or under some roof by the road"}.`
      : "";
  const wild = worldWalkWild(game, walk);
  if (wild && walk.by)
    return `On the overworld, the party has travelled from ${name(walk.from)} (${trip}) and now stands in the wild, ${wild}. The Engine has already counted that time. Describe the crossing and where the party is now, out in the open (not in any settlement). Do not record that time again.`;
  if (wild)
    return `On the overworld, the party has roamed out from ${name(walk.from)} across the land (${trip}) and now stands in the wild, ${wild}. It was bound for no place, so name no destination it was heading to. The Engine has already counted that time. Describe the journey and where the party is now, out in the open (not in any settlement). Do not record those days again.${nights}`;
  // Walked about by hand and back at the gates: no road to anywhere was taken (Sonnet screens playtest, 2026-12-24: "a
  // two-day road trip" toward the next town was told of it).
  if (walk.from === walk.to && !walk.ways.length && !walk.by)
    return `On the overworld, the party has walked about the country around ${name(walk.from)} (${trip}) and is back in ${name(walk.to)}. It set out for no other place. The Engine has already counted that time. Say in a sentence that it is back, go on in ${name(walk.to)}. Do not record that time again.`;
  return walk.from === walk.to
    ? `On the overworld, the party has travelled out from ${name(walk.from)} and back (${trip}). The Engine has already counted that time. Describe how the trip went and what the party finds back in ${name(walk.to)}. Do not record those days again.${nights}`
    : `On the overworld, the party has travelled from ${name(walk.from)} to ${name(walk.to)} (${trip}). The Engine has already counted that time. The scene of the last reply lies that far back: do not go on with it, answer its offers or tell the trip a second time. Describe the end of the journey and the arrival in ${name(walk.to)}. Do not record those days again.${nights}${
        // The map already has the party there: a roadside place named for the fight would leave the story somewhere
        // else (playtest, 2026-12-22: a walk home met foes in "Drenmar Wood", and the company pane stayed there).
        met
          ? ` The meeting below is on the last stretch of the road, in sight of ${name(walk.to)}: tell it there and give that roadside spot no [place] tag of its own.`
          : ""
      }`;
}

/** The tags a reply that tells a walk carries, answered with it, so the world steps by the walk's whole
 *  days and the party is where it walked. */
export function worldWalkTags(game: GameWorld, walk: WorldWalk): string {
  const to = game.world.places.find((place) => place.id === walk.to);
  const tags: string[] = [];
  for (let days = Math.round(walk.days); days > 0; days -= WORLD_DAYS_CAP) {
    tags.push(`[world: days="${Math.min(WORLD_DAYS_CAP, days)}"]`);
  }
  if (to && !worldWalkIsCamp(walk) && !worldWalkWild(game, walk)) tags.push(`[place: name="${to.name}"]`);
  return tags.join("");
}

/** Cells from a place within which a roaming party counts as at it (the least: a settlement reaches as far as its houses). */
export const WORLD_ROAM_AT_PLACE = 1.5;

/** The ground a settlement's houses cover on the map by its rank, in map units (four to a cell): the 3D map grows each
 *  town's footprint to this (overworld3d/worldmap.js AREA). */
export const WORLD_TOWN_AREA = Object.freeze([10, 26, 48, 88, 150] as const);

/** Cells from a place within which a party counts as at it: a settlement's reach is its houses' footprint with a margin
 *  for its wobbling edge and its walls, never less than WORLD_ROAM_AT_PLACE (playtest, 2026-12-23: inside Longling's
 *  walls, nearly three cells from its middle, the map said "Walk closer to go in" and the company stayed locked).
 *  ponytail: a modern town that sprawls with its neighbourhoods reaches further than this; measure the drawn footprint
 *  if that comes up. */
export function worldPlaceReach(place: { rank?: number }): number {
  if (place.rank === undefined) return WORLD_ROAM_AT_PLACE;
  const area = WORLD_TOWN_AREA[Math.max(0, Math.min(4, Math.round(place.rank)))]!;
  return Math.max(WORLD_ROAM_AT_PLACE, (Math.sqrt(area / Math.PI) / 4) * 1.25 + 0.75);
}

/** The place a spot on the map belongs to: the nearest, but in a settlement's reach the settlement itself unless the
 *  party stands right at a site (a cave a cell off its walls doesn't take a town's name). */
export function worldPlaceNearest<P extends { at: { x: number; y: number }; rank?: number }>(
  places: readonly P[],
  at: { x: number; y: number },
): P | undefined {
  const far = (place: P) => Math.hypot(place.at.x - at.x, place.at.y - at.y);
  const nearest = (list: readonly P[]) =>
    list.reduce<P | undefined>((best, place) => (!best || far(place) < far(best) ? place : best), undefined);
  const place = nearest(places);
  if (!place || place.rank !== undefined || far(place) <= 0.6) return place;
  const settlement = nearest(places.filter((each) => each.rank !== undefined && far(each) <= worldPlaceReach(each)));
  // (beside a mill with the village twice as far off, the party was offered the way into the village, 2027-01-02)
  return !settlement || (far(place) <= 1 && far(place) * 2 <= far(settlement)) ? place : settlement;
}

/** Where a roaming party stands, for the Game Master ("about 3 hours' walk north-east of Hollin, on the
 *  hills"), or nothing when it stands at a place (or did not roam). */
export function worldWalkWild(game: GameWorld, walk: WorldWalk): string {
  if (!walk.at) return "";
  const near = game.world.places.find((place) => place.id === walk.to);
  if (!near) return "";
  const dx = walk.at.x - near.at.x;
  const dy = walk.at.y - near.at.y;
  const cells = Math.hypot(dx, dy);
  if (cells <= worldPlaceReach(near)) return "";
  const dirs = ["east", "south-east", "south", "south-west", "west", "north-west", "north", "north-east"];
  const dir = dirs[((Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) % 8) + 8) % 8]!;
  const { width } = game.world;
  const x = Math.max(0, Math.min(width - 1, Math.round(walk.at.x)));
  const y = Math.max(0, Math.min(game.world.height - 1, Math.round(walk.at.y)));
  const ground = game.world.terrain[parseInt(game.world.ground[y * width + x] ?? "0", 36)];
  const label = game.kit.terrain?.find((entry) => entry.id === ground)?.label;
  const walkDays = cells * (WORLD_DAYS_PER_CELL[game.kit.scale] ?? 1 / 4);
  return `${worldTripDays(game.kit, walkDays)} on foot ${dir} of ${near.name}${label ? `, in the ${label.toLowerCase()}` : ""}`;
}

/** What the space weather around it does to a starship's trips: no jump can be made, or every way is slower. */
export interface WorldShipWeather {
  /** The weather's id, for the screen's line on it. */
  type: string;
  jump?: boolean;
  travel?: number;
}
type ShipWay = { id: string; needs?: readonly string[] };
const SHIP_WAY = /ship/i;

/** The means without the jump lanes while a storm keeps ships from jumping. */
export function worldMeansInShipWeather(
  means: WorldTravelMeans | null,
  weather: WorldShipWeather | null | undefined,
): WorldTravelMeans | null {
  if (!means || !weather?.jump) return means;
  return { ...means, ways: new Set([...means.ways].filter((id) => !/jump/.test(id))) };
}

/**
 * Gravity lensing throws a ship's navigation off (owner, 2027-01-02): the ship legs of a trip set out in it take
 * longer than charted, by 10 to 35 percent, seeded. The days lost, 0 when nothing was lost.
 */
export function worldTripLensedDays(
  kit: { scale?: string; travel: readonly ShipWay[] },
  trip: { legs: Array<{ way: string; days: number }> },
  weather: WorldShipWeather | null | undefined,
  seed: string,
): number {
  if (kit.scale !== "sector" || weather?.type !== "gravity_lensing") return 0;
  const shipDays = trip.legs
    .filter((leg) => kit.travel.find((way) => way.id === leg.way)?.needs?.some((need) => SHIP_WAY.test(need)))
    .reduce((sum, leg) => sum + leg.days, 0);
  let hash = 2166136261;
  for (const char of seed) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619) >>> 0;
  return Math.round(shipDays * (0.1 + ((hash % 1000) / 1000) * 0.25) * 1000) / 1000;
}

/** A trip's legs by ship take longer through space weather; legs by other ways do not. */
export function worldTripInShipWeather<Trip extends { days: number; legs: Array<{ way: string; days: number }> }>(
  kit: { scale?: string; travel: readonly ShipWay[] },
  trip: Trip | null,
  weather: WorldShipWeather | null | undefined,
): Trip | null {
  const factor = weather?.travel ?? 1;
  if (!trip || kit.scale !== "sector" || factor <= 1) return trip;
  const legs = trip.legs.map((leg) =>
    kit.travel.find((way) => way.id === leg.way)?.needs?.some((need) => SHIP_WAY.test(need))
      ? { ...leg, days: Math.round(leg.days * factor * 1000) / 1000 }
      : leg,
  );
  return { ...trip, legs, days: Math.round(legs.reduce((sum, leg) => sum + leg.days, 0) * 1000) / 1000 };
}
