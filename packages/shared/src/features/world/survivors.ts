// Survivor groups after the fall (the owner, 2027-01-02: "groups vs groups, like one can take another out, or a group
// disbands and its members join other ones or go off on their own or leave for other cities, or a new group migrates to
// the city"). Each settlement of a post-apocalyptic world is held by a few groups: many small bands, some groups, and
// now and then one large group that commands far more of the streets (the owner: "Large groups would command more
// territory, but should be pretty rare"). This file seeds them; the weekly step moves them. The same world always gives
// the same groups. Kept general so gangs (modern, cyberpunk) and pirate crews can use it later.
import type { WorldChangeKind } from "../../schemas/world-kit.schema.js";
import type { GameWorld } from "./game-world.js";
import type { WorldBrief } from "../../schemas/world-brief.schema.js";
import { worldStream, type WorldPlace } from "./compile.js";
import { worldKitArtFamily } from "./art-family.js";
import { worldFullName } from "./people.js";
import { worldSpareNames } from "./person-names.js";
import { worldPeopleOf } from "./world-rules.js";
import { worldTownHd2dSpec } from "./town-hd2d.js";
import { worldRoute, worldRoutePoints } from "./overworld.js";

/** How a group meets outsiders. */
export const WORLD_CREW_TEMPERS = ["friendly", "wary", "hostile", "raiders"] as const;
export type WorldCrewTemper = (typeof WORLD_CREW_TEMPERS)[number];
/** How big a group is, read off its size: a band (5-20, most), a group (20-80) or a large group (80-300, rare). */
export type WorldCrewTier = "band" | "group" | "large";

/** One survivor group. Its people are the same people wherever they go (a group that breaks up sends them on). */
export interface WorldCrew {
  id: string;
  name: string;
  /** The settlement it lives in. */
  placeId: string;
  /** What it holds out in ("the Depot"), none for a band on the move. */
  hold?: string;
  size: number;
  temper: WorldCrewTemper;
  leader: string;
  /** Named people besides the leader, at most four: the ones the story meets first. */
  members: string[];
  /** Blocks of the settlement it holds or scavenges as its own. */
  turf: number;
  /** Food, fuel and ammunition, 0 to 100 (running out below 25). */
  supplies: number;
  /** The day of play it formed or came; 0 for a group there before play. */
  since: number;
  /** The group it pays a share of its finds to, for protection. */
  pays?: string;
  /** Weeks it has had nothing to eat. */
  hungry?: number;
  /** A group the setting itself names (the game's setup or the player's lore): the story knows it by that name. */
  told?: true;
  /** Holds it took from other groups by force and keeps as well as its own (the last two). */
  taken?: string[];
}

/** The most groups a settlement holds: a city six, a town three, a village two (the owner's call, 2027-01-02). */
export const WORLD_CREW_CAP = { city: 6, town: 3, village: 2 } as const;
/** The chance a city has one large group. */
export const WORLD_CREW_LARGE_CHANCE = 0.25;
const TIER_SIZE = { band: [5, 20], group: [20, 80], large: [80, 300] } as const;

export function worldCrewTier(size: number): WorldCrewTier {
  return size >= 80 ? "large" : size >= 20 ? "group" : "band";
}

/** Worlds whose settlements are held by survivor groups. */
export function worldHasCrews(game: Pick<GameWorld, "kit">): boolean {
  return worldKitArtFamily(game.kit) === "wasteland";
}

/** What a settlement is for the group count: a city, a town or a village. */
export function worldCrewPlaceKind(game: GameWorld, place: WorldPlace): keyof typeof WORLD_CREW_CAP {
  // The town spec is costly and the weekly step asks every week: kept per compiled world.
  const known = kindCache.get(game.world) ?? new Map<string, keyof typeof WORLD_CREW_CAP>();
  kindCache.set(game.world, known);
  let kind = known.get(place.id);
  if (!kind) {
    const spec = worldTownHd2dSpec(game, place.id);
    kind = spec?.cpop ? "city" : (spec?.rank ?? 0) >= 1 ? "town" : "village";
    known.set(place.id, kind);
  }
  return kind;
}
/** A place of the world by id, from a map kept per compiled world. */
function placeOf(game: GameWorld, id: string): WorldPlace | undefined {
  let byId = placeCache.get(game.world);
  if (!byId) placeCache.set(game.world, (byId = new Map(game.world.places.map((place) => [place.id, place]))));
  return byId.get(id);
}
const placeCache = new WeakMap<object, Map<string, WorldPlace>>();
const kindCache = new WeakMap<object, Map<string, keyof typeof WORLD_CREW_CAP>>();

// What a group holds out in. Each settlement's groups take different ones.
const HOLDS = [
  "Depot", "Mall", "Saint Jude's", "Rail Yard", "Tower", "School", "Fire Hall", "Garden", "Hospital", "Stadium",
  "Water Works", "Library", "Bus Garage", "Cannery", "Quarry", "Radio Mast", "Police Station", "Brewery", "Church",
  "Motel", "Warehouse", "Power Station", "Courthouse", "Prison",
];
const HOLD_WORDS = ["crew", "folk", "people", "lot", "camp", "survivors"];
// Names a group goes by that aren't its hold: mostly raiders'.
const BY_NAMES = ["the Red Hands", "the Dogs", "the Crows", "the Jackals", "the Rust Kings", "the Lanterns", "the Sevens", "the Hollow Men", "the Wolves", "the Saints"];
const TIER_WEIGHTS = { city: [0.6, 0.4, 0], town: [0.62, 0.38, 0], village: [0.75, 0.25, 0] } as const;

/** A name nobody in `people` has, added to it. A short list runs out in a big world: two people with one name are told
 *  apart the way survivors do, by an initial. */
function uniqueName(names: Parameters<typeof worldFullName>[0], random: () => number, people: Set<string>): string {
  let name = worldFullName(names, random);
  for (let attempt = 0; attempt < 60 && people.has(name); attempt++) name = worldFullName(names, random);
  const first = name.split(" ")[0];
  for (let letter = 0; people.has(name); letter++) name = `${first} ${"BCDFGHJKLMNPRSTVW"[(letter + Math.floor(random() * 17)) % 17]}.${letter >= 17 ? letter : ""}`;
  people.add(name);
  return name;
}

/** A survivor's name: the brief's for the culture where it has them; else the setting's spare names, and where those are
 *  only what people get called (Finch, Rook) about a third go by one and the rest by an ordinary full name, so a big
 *  world doesn't run out of them. */
function survivorName(game: GameWorld, own: Parameters<typeof worldFullName>[0] | undefined, random: () => number, people: Set<string>, firsts?: Set<string>): string {
  const draw = () => {
    if (own?.given.length) return uniqueName(own, random, people);
    const spare = worldSpareNames(game.kit);
    if (spare.family.length || random() < 0.35) return uniqueName(spare, random, people);
    return uniqueName(worldSpareNames({ id: "modern_day", family: "modern" }), random, people);
  };
  // Two Hassans in one town are soon taken for each other: a first name is used once in a settlement while others are left.
  let name = draw();
  for (let attempt = 0; attempt < 8 && firsts?.has(name.split(" ")[0]!); attempt++) { people.delete(name); name = draw(); }
  firsts?.add(name.split(" ")[0]!);
  return name;
}

function pick<T>(list: readonly T[], random: () => number): T {
  return list[Math.floor(random() * list.length)]!;
}
function between(lo: number, hi: number, random: () => number): number {
  return Math.round(lo + (hi - lo) * random() * random());
}

/** The groups of every settlement of a post-apocalyptic world on the day play begins (none in another world). Names are
 *  unique in the world, as are the names of their people. */
export function worldCrewsAtStart(game: GameWorld): WorldCrew[] {
  if (!worldHasCrews(game)) return [];
  // Every fold of the ledger starts here: drawn once per compiled world, handed out as a fresh copy.
  const known = startCache.get(game.world);
  if (known?.seed === game.seed) return structuredClone(known.crews);
  const crews = drawCrews(game);
  startCache.set(game.world, { seed: game.seed, crews });
  return structuredClone(crews);
}
const startCache = new WeakMap<object, { seed: number; crews: WorldCrew[] }>();

/** The settlement a brief group holds out in: its seat, or the biggest settlement inside a seat that is a region. */
function crewSeat(game: GameWorld, seat: string | undefined): WorldPlace | undefined {
  if (!seat) return undefined;
  const places = game.world.places;
  const named = places.find((place) => place.name.toLowerCase() === seat.trim().toLowerCase());
  if (!named || named.abandoned) return undefined;
  if (named.rank !== undefined) return named;
  const within = (place: WorldPlace): boolean => {
    for (let at: WorldPlace | undefined = place; at; at = at.parentId ? places.find((each) => each.id === at!.parentId) : undefined) if (at.id === named.id) return true;
    return false;
  };
  return places.filter((place) => place.rank !== undefined && !place.abandoned && within(place)).sort((a, b) => b.rank! - a.rank!)[0];
}

/** The settlement a group's base is, or stands in: "the Snake Pit" read as a settlement of its own, or a place inside one.
 *  It wins over the seat, which a lore reader often gives as the wider zone (Harbor Island) or region (the owner's ZA Seattle lore, 2027-01-02). */
function crewBase(game: GameWorld, base: string | undefined): WorldPlace | undefined {
  if (!base?.trim()) return undefined;
  const places = game.world.places, key = (name: string) => name.trim().toLowerCase().replace(/^the\s+/u, "");
  let at = places.find((place) => key(place.name) === key(base));
  while (at && at.rank === undefined) at = at.parentId ? places.find((each) => each.id === at!.parentId) : undefined;
  return at && !at.abandoned ? at : undefined;
}

/** How a group the setting names meets outsiders, where it doesn't say: raiders by their kind, else by what its note says. */
function crewTemperOf(group: WorldBrief["groups"][number]): WorldCrewTemper {
  if (group.temper) return group.temper;
  // "not outwardly hostile" is no hostility: negated words are dropped before reading the rest (playtest 2027-01-02)
  const words = `${group.kind} ${group.note ?? ""}`.toLowerCase().replace(/\b(?:not|never|no longer|isn't|aren't|rarely)\s+(?:\w+ly\s+)?(?:\w+\s+)?(?:hostile|raid\w*|brutal|friendly|welcoming)/gu, "");
  if (/raid|bandit|marauder|pillag|loot/.test(words)) return "raiders";
  if (/hostile|shoot on sight|kill outsiders|brutal/.test(words)) return "hostile";
  if (/trade|barter|welcom|cordial|friendly|take in/.test(words)) return "friendly";
  return "wary";
}

/** The setting's own survivor groups (the game's setup and the player's lore), each in the settlement it holds out in,
 *  with its leader, named people, size, hold and temper as told; the world fills in what isn't told (the owner 2027-01-02). */
function briefCrews(game: GameWorld): Array<{ group: WorldBrief["groups"][number]; place: WorldPlace }> {
  return game.brief.groups
    .filter((group) => !group.hidden)
    .map((group) => ({ group, place: crewBase(game, group.base) ?? crewSeat(game, group.seat) }))
    .filter((each): each is { group: WorldBrief["groups"][number]; place: WorldPlace } => !!each.place);
}

function drawCrews(game: GameWorld): WorldCrew[] {
  const crews: WorldCrew[] = [];
  const used = new Set<string>();
  const people = new Set<string>();
  const told = briefCrews(game);
  for (const { group } of told) { used.add(group.name); for (const name of [group.leader, ...(group.members ?? [])]) if (name) people.add(name); }
  const settlements = game.world.places.filter((place) => place.rank !== undefined && !place.abandoned);
  for (const place of settlements) {
    const random = worldStream(game.seed, "crews", place.id);
    const kind = worldCrewPlaceKind(game, place);
    const living = worldPeopleOf(game, place.id);
    const cap = WORLD_CREW_CAP[kind];
    const own = game.brief.peopleNames.find((each) => each.culture === place.culture);
    const firsts = new Set<string>();
    const personName = () => survivorName(game, own, random, people, firsts);
    // The setting's own groups here first, as told, up to the cap; the world draws the rest beside them.
    const mine = told.filter((each) => each.place.id === place.id).slice(0, cap);
    for (const { group } of mine) {
      const size = Math.max(1, group.size ?? between(TIER_SIZE.group[0], TIER_SIZE.group[1], random));
      const members = [...(group.members ?? [])].filter((name) => name !== group.leader).slice(0, 8);
      while (members.length < Math.min(4, size - 1)) members.push(personName());
      for (const name of [group.leader, ...members]) if (name) firsts.add(name.split(" ")[0]!);
      const tier = worldCrewTier(size);
      crews.push({
        id: `c${crews.length + 1}`,
        name: group.name,
        placeId: place.id,
        hold: group.base ?? `the ${group.name.replace(/^the /i, "")} hold`,
        size,
        temper: crewTemperOf(group),
        leader: group.leader ?? personName(),
        members,
        turf: Math.max(1, Math.round(size / 10) + (tier === "large" ? 4 : tier === "group" ? 1 : 0)),
        supplies: 35 + Math.floor(random() * 40),
        since: 0,
        told: true,
      });
    }
    const count = Math.max(mine.length ? 0 : 1, Math.min(cap - mine.length, Math.ceil(cap / 2) + Math.floor(random() * (cap / 2 + 1)) - mine.length, Math.floor(living / 8) - mine.length));
    const sizes: number[] = [];
    // About one city in four has a large group, and never more than one.
    const large = kind === "city" && random() < WORLD_CREW_LARGE_CHANCE;
    for (let index = 0; index < count; index++) {
      const [band] = TIER_WEIGHTS[kind];
      const tier: WorldCrewTier = large && index === 0 ? "large" : random() < band ? "band" : "group";
      const [lo, hi] = TIER_SIZE[tier];
      sizes.push(between(lo, hi, random));
    }
    // Some people belong to no group (loners and drifters): the groups together hold at most four in five.
    const room = Math.floor(living * 0.8);
    const total = sizes.reduce((sum, size) => sum + size, 0);
    const scaled = total > room ? sizes.map((size) => Math.max(5, Math.floor((size * room) / total))) : sizes;
    scaled.sort((a, b) => b - a);
    const holds = new Set<string>(crews.filter((crew) => crew.placeId === place.id).map((crew) => crew.hold!.replace(/^the /i, "")));
    scaled.forEach((size, index) => {
      const temper: WorldCrewTemper =
        index === 0 && !mine.length ? (random() < 0.5 ? "friendly" : "wary") : pick(["hostile", "raiders", "friendly", "wary", "wary", "hostile"] as const, random);
      let hold = pick(HOLDS, random);
      for (let attempt = 0; attempt < 12 && holds.has(hold); attempt++) hold = pick(HOLDS, random);
      holds.add(hold);
      let name = temper === "raiders" && random() < 0.6 ? pick(BY_NAMES, random) : `the ${hold} ${pick(HOLD_WORDS, random)}`;
      for (let attempt = 0; attempt < 12 && used.has(name); attempt++) {
        const other = pick(HOLDS, random);
        if (random() < 0.5) name = pick(BY_NAMES, random);
        else if (!holds.has(other)) { holds.delete(hold); hold = other; holds.add(hold); name = `the ${hold} ${pick(HOLD_WORDS, random)}`; }   // a group named for a hold holds it
      }
      if (used.has(name)) name = `${name} of ${place.name}`;
      used.add(name);
      const tier = worldCrewTier(size);
      crews.push({
        id: `c${crews.length + 1}`,
        name,
        placeId: place.id,
        hold: `the ${hold}`,
        size,
        temper,
        leader: personName(),
        members: Array.from({ length: Math.min(4, size - 1, 2 + Math.floor(size / 20)) }, personName),
        // A large group commands several times a band's streets.
        turf: Math.max(1, Math.round(size / 10) + (tier === "large" ? 4 : tier === "group" ? 1 : 0)),
        supplies: 35 + Math.floor(random() * 40),
        since: 0,
      });
    });
  }
  return crews;
}

/** How the setting's own groups stand with each other on the first day: its allies and rivals, where both hold out in one
 *  settlement (tieKey, the weekly step's ties). */
export function worldCrewTiesAtStart(game: GameWorld, crews: readonly WorldCrew[]): Record<string, number> {
  const ties: Record<string, number> = {};
  const byName = new Map(crews.map((crew) => [crew.name.toLowerCase(), crew]));
  for (const group of game.brief.groups) {
    const crew = byName.get(group.name.toLowerCase());
    if (!crew) continue;
    for (const [names, tie] of [[group.allies, 50], [group.rivals, -60]] as const)
      for (const name of names) {
        const other = byName.get(name.toLowerCase());
        if (other && other !== crew && other.placeId === crew.placeId) ties[tieKey(crew.id, other.id)] = tie;
      }
  }
  return ties;
}

const roadCache = new WeakMap<object, Map<string, { days: number; points: Array<{ x: number; y: number }> } | null>>();
function roadOf(game: GameWorld, from: string, to: string) {
  let known = roadCache.get(game.world);
  if (!known) roadCache.set(game.world, (known = new Map()));
  const key = `${from}|${to}`;
  if (!known.has(key)) {
    const route = worldRoute(game.world, from, to);
    const points = route ? worldRoutePoints(game.world, route) : [];
    known.set(key, route && points.length >= 2 ? { days: route.days, points } : null);
  }
  return known.get(key) ?? undefined;
}

/** The bands on the road at a moment, and where each is. */
export function worldCrewBands(game: GameWorld, state: Pick<WorldCrewState, "crewRoads">, day: number): Array<WorldCrewBand & { at: { x: number; y: number } }> {
  return (state.crewRoads ?? []).flatMap((band) => {
    if (day < band.left || day >= band.due) return [];
    const road = roadOf(game, band.from, band.to);
    if (!road) return [];
    const spot = ((day - band.left) / (band.due - band.left)) * (road.points.length - 1);
    const [a, b] = [road.points[Math.floor(spot)]!, road.points[Math.min(road.points.length - 1, Math.ceil(spot))]!];
    const part = spot - Math.floor(spot);
    return [{ ...band, at: { x: a.x + (b.x - a.x) * part, y: a.y + (b.y - a.y) * part } }];
  });
}

/** For the Game Master: the band beside the party on the road. */
export function worldCrewBandLine(game: GameWorld, band: WorldCrewBand, day: number): string {
  const nameOf = (id: string) => placeOf(game, id)?.name ?? id;
  const left = Math.max(1, Math.round(band.due - day));
  const going = band.temper === "raiders" ? "raiders on the move, looking for easier pickings" : `survivors on the move with what they can carry, wary of strangers${band.temper === "friendly" ? " but glad of company" : ""}`;
  return `Beside the party on the road: a band of about ${band.size} ${going}, led by ${band.leader}, out of ${nameOf(band.from)} and making for ${nameOf(band.to)}, about ${left} ${left === 1 ? "day" : "days"} off. They have news of ${nameOf(band.from)} and its groups${band.temper === "raiders" ? "; they may try the party if it looks weak" : ", and may trade a little or ask for help with the dead on the way"}.`;
}

/** What the party did for a group, or against it (a ledger `[world: crew="…" stood="with|against"]`): its standing with
 *  the party moves, and so do its stores. Help counts in its next fight. Returns the group, or none by that name. */
export function worldCrewStood(state: WorldCrewState, name: string, stood: "with" | "against"): WorldCrew | undefined {
  const crew = worldCrewNamed(state.crews, name);
  if (!crew) return undefined;
  const standing = (state.crewStanding ??= {});
  standing[crew.id] = clampTo((standing[crew.id] ?? 0) + (stood === "with" ? 20 : -25), -100, 100);
  crew.supplies = clampTo(crew.supplies + (stood === "with" ? 5 : -5), 0, 100);
  return crew;
}

/** A group by its name, any case, with or without "the". */
export function worldCrewNamed(crews: readonly WorldCrew[] | undefined, name: string): WorldCrew | undefined {
  const bare = (each: string) => each.trim().toLowerCase().replace(/^the\s+/u, "");
  return (crews ?? []).find((crew) => bare(crew.name) === bare(name));
}

/** Which district of a giant city a group or an empty hold lies in (a city walked a district at a time): each in one
 *  district, the same one for as long as it lasts, so the same compound is never drawn in every district. */
export function worldCrewDistrictOf(what: string, districts: readonly string[]): string | undefined {
  if (!districts.length) return undefined;
  let hash = 2166136261;
  for (const char of what) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619) >>> 0;
  return districts[hash % districts.length];
}

/** The groups of one settlement, biggest first. */
export function worldCrewsAt(crews: readonly WorldCrew[] | undefined, placeId: string): WorldCrew[] {
  return (crews ?? []).filter((crew) => crew.placeId === placeId).sort((a, b) => b.size - a.size);
}

// ── The weekly step ──
// Between groups of one settlement, a tie from -100 (blood feud) to 100 (sworn allies), keyed by the two ids in order.
const tieKey = (a: string, b: string) => (a < b ? `${a}|${b}` : `${b}|${a}`);
const tieKeyOf = tieKey;

/** What the weekly step reads and writes. */
/** A band of survivors on the road between two settlements, seen and met on the way (the overworld draws it). */
export interface WorldCrewBand {
  id: string;
  /** The group it goes to join or raise, or left. */
  name: string;
  from: string;
  to: string;
  size: number;
  temper: WorldCrewTemper;
  leader: string;
  /** The day it set out, and the day it comes in. */
  left: number;
  due: number;
}

export interface WorldCrewState {
  day: number;
  crews?: WorldCrew[];
  /** Ties between groups (tieKey). */
  crewTies?: Record<string, number>;
  /** How picked over each settlement's ruins are, 0 (untouched) to 100 (stripped). */
  crewPicked?: Record<string, number>;
  /** How many groups have ever been: the next group's id. */
  crewsRaised?: number;
  /** The named survivors who died in play, so nobody new is given their names. */
  crewDead?: string[];
  /** Holds a group left empty when it broke up, by settlement (the last three): gates open, the dead wander in. */
  crewEmpty?: Record<string, string[]>;
  /** Bands on the roads between settlements: people leaving a broken group, newcomers making for a town (the last few). */
  crewRoads?: WorldCrewBand[];
  /** How each group stands with the party, -100 to 100, by group id: moved by what the party does for it or against it. */
  crewStanding?: Record<string, number>;
  news: Array<{ day: number; kind: WorldChangeKind; text: string; placeId?: string; severe?: true }>;
}

const WEEKLY_CHANCE = { city: 0.48, town: 0.3, village: 0.18 } as const;
const clampTo = (value: number, low: number, high: number) => Math.max(low, Math.min(high, value));
// A week's food, fuel and ammunition for a group, in supply points: a bigger group eats more but stores better.
const needOf = (crew: WorldCrew) => 1.2 + crew.size * 0.06;
// What the dead or the cold are called where they strike.
const CATASTROPHE: Record<string, (crew: WorldCrew) => string> = {
  overgrown: (crew) => `A horde of the dead broke into ${crew.hold ?? "the camp"} of ${crew.name}`,
  frozen: (crew) => `A killing cold came down on ${crew.name}; their stove fuel ran out`,
  flooded: (crew) => `A storm tide swept through ${crew.hold ?? "the camp"} of ${crew.name}`,
};
const CATASTROPHE_ANY = (crew: WorldCrew) => `Fire gutted ${crew.hold ?? "the camp"} of ${crew.name}`;

/**
 * One week of the survivor groups: supplies run down and ruins are picked over; groups trade, pay tribute, raid, feud
 * and clash; a beaten or starving group breaks up and its people join others, go it alone or leave for the next town;
 * big groups split, small friendly ones merge, newcomers arrive, tempers drift and leaders fall. About one notable
 * event a settlement a month, scaled by the world's pace. Nothing decisive where the party is: that waits for a scene.
 * Dice from the seed and the step.
 */
export function stepCrews(game: GameWorld, state: WorldCrewState, step: number, density: number, partyAt: string | undefined, variant?: string): void {
  if (!state.crews?.length || density <= 0) return;
  const random = worldStream(game.seed, "crews-step", step);
  const day = step * 7;
  const ties = (state.crewTies ??= {});
  const picked = (state.crewPicked ??= {});
  // Only the kinds of change the world has; a disaster to one group is its people's loss, not a catastrophe (the engine never
  // rolls one of those in play).
  const say = (kind: WorldChangeKind, text: string, placeId?: string, severe?: true) => { if (game.kit.change.kinds[kind]?.on) state.news.push({ day, kind, text, placeId, ...(severe ? { severe } : {}) }); };
  const tie = (a: WorldCrew, b: WorldCrew) => ties[tieKey(a.id, b.id)] ?? (a.temper === "raiders" || b.temper === "raiders" ? -30 : a.temper === "hostile" || b.temper === "hostile" ? -10 : 10);
  const bend = (a: WorldCrew, b: WorldCrew, by: number) => { ties[tieKey(a.id, b.id)] = clampTo(tie(a, b) + by, -100, 100); };
  const nameOf = (id: string) => placeOf(game, id)?.name ?? id;
  // A group the party stands with fights as if half again as many; one it has turned on, a little weaker.
  const helped = (crew: WorldCrew) => { const standing = state.crewStanding?.[crew.id] ?? 0; return standing >= 30 ? 1.5 : standing <= -30 ? 0.85 : 1; };
  state.crewsRaised ??= state.crews.length;
  // Bands still on the road stay a little; the rest are forgotten.
  if (state.crewRoads) { state.crewRoads = state.crewRoads.filter((band) => band.due >= day - 1).slice(-8); if (!state.crewRoads.length) delete state.crewRoads; }
  const onRoad = (from: string, to: string, size: number, temper: WorldCrewTemper, leader: string, name: string) => {
    const days = roadOf(game, from, to)?.days;
    if (!days || days > 10) return;
    (state.crewRoads ??= []).push({ id: `b${day}-${(state.crewRoads?.length ?? 0) + 1}`, name, from, to, size, temper, leader, left: day, due: day + Math.max(1, Math.round(days)) });
  };
  const people = new Set([...state.crews.flatMap((crew) => [crew.leader, ...crew.members]), ...(state.crewDead ?? [])]);
  // The people the setting itself names for its groups.
  const toldNames = new Set(game.brief.groups.flatMap((group) => [group.leader, ...(group.members ?? [])]).flatMap((name) => (name?.trim() ? [name.trim().toLowerCase()] : [])));

  // Each settlement's groups, kept as groups come and go: filtering every group for every settlement each week was the cost.
  const byPlace = new Map<string, WorldCrew[]>();
  for (const crew of state.crews) byPlace.set(crew.placeId, [...(byPlace.get(crew.placeId) ?? []), crew]);
  const at = (placeId: string) => byPlace.get(placeId) ?? [];
  const addCrew = (crew: WorldCrew) => { state.crews!.push(crew); byPlace.set(crew.placeId, [...at(crew.placeId), crew]); };
  const dropCrew = (crew: WorldCrew) => { state.crews!.splice(state.crews!.indexOf(crew), 1); byPlace.set(crew.placeId, at(crew.placeId).filter((each) => each !== crew)); };
  const places = [...byPlace.keys()];
  for (const placeId of places) {
    const here = () => at(placeId);
    const local = here();   // the quiet business of the week changes no group's place
    const quiet = placeId === partyAt;
    // Supplies: each group scavenges its turf (less as the ruins are picked over) and eats its week.
    const bare = picked[placeId] ?? 0;
    for (const crew of local) {
      const found = crew.turf * (1.1 - bare / 120) * (0.6 + random() * 0.8) + (crew.temper === "raiders" ? 0 : crew.size / 60);
      crew.supplies = clampTo(Math.round(crew.supplies * 0.96 + found - needOf(crew)), 0, 100);   // stores spoil, get lost and get shared out
      if (crew.supplies === 0) crew.hungry = (crew.hungry ?? 0) + 1;
      else delete crew.hungry;
    }
    picked[placeId] = clampTo(bare + local.reduce((sum, crew) => sum + crew.turf, 0) * 0.08 - 1, 0, 100);   // picked over as they work it; the weather and the dead turn up more
    // Trade: groups that get on share out what one is short of. Quiet, every week.
    for (const a of local)
      for (const b of local)
        if (a.id < b.id && tie(a, b) > 20 && a.temper !== "raiders" && b.temper !== "raiders" && Math.abs(a.supplies - b.supplies) > 25) {
          const [rich, poor] = a.supplies > b.supplies ? [a, b] : [b, a];
          rich.supplies -= 6;
          poor.supplies += 6;
          bend(a, b, 2);
        }
    // Tribute: a band under a large group's protection pays it each week.
    for (const crew of local) {
      const lord = crew.pays ? local.find((each) => each.id === crew.pays) : undefined;
      if (!crew.pays) continue;
      if (!lord) { delete crew.pays; continue; }
      const paid = Math.min(3, crew.supplies);
      crew.supplies -= paid;
      lord.supplies = Math.min(100, lord.supplies + paid);
    }
    // Ties drift back toward their tempers, a little each week.
    for (const a of local) for (const b of local) if (a.id < b.id) { const key = tieKey(a.id, b.id), now = ties[key]; if (now !== undefined && Math.abs(now) > 10) ties[key] = now - Math.sign(now); }   // only ties that were made; the rest stay at their tempers' default

    // One notable thing a month, about.
    // A city sees about one a month (the owner's call, 2027-01-02), a town or village less; many weeks' rolls find nothing to do.
    if (random() > WEEKLY_CHANCE[capKind(placeId)] * Math.min(1, density)) continue;
    const list = here();
    const roll = random();
    const bySize = [...list].sort((a, b) => b.size - a.size);
    const hungry = list.filter((crew) => (crew.hungry ?? 0) >= 2);
    if (hungry.length && !quiet) {
      breakUp(pick(hungry, random), "ran out of food and broke up");
      continue;
    }
    if (roll < 0.22 && list.length >= 2 && !quiet) {
      // A raid: raiders, or anyone short, go for a weaker group's stores.
      const raider = [...list].sort((a, b) => Number(b.temper === "raiders") - Number(a.temper === "raiders") || a.supplies - b.supplies)[0]!;
      if (raider.temper !== "raiders" && raider.supplies > 30) continue;
      const target = list.filter((crew) => crew !== raider && crew.pays !== raider.id).sort((a, b) => a.size - b.size)[0];
      if (!target) continue;
      const won = random() < (raider.size * helped(raider)) / (raider.size * helped(raider) + target.size * 1.3 * helped(target));
      const lost = Math.max(1, Math.round((won ? target : raider).size * (0.03 + random() * 0.05)));
      bend(raider, target, -35);
      if (won) {
        const took = Math.min(target.supplies, 15 + Math.floor(random() * 15));
        target.supplies -= took;
        raider.supplies = Math.min(100, raider.supplies + took);
        target.size = Math.max(1, target.size - lost);
        if (target.temper === "friendly") target.temper = "wary";
        else if (target.temper === "wary" && random() < 0.5) target.temper = "hostile";
        say("crime", `${raider.name} raided ${target.name} in ${nameOf(placeId)} and carried off their stores; ${lost} of ${target.name} were killed.`, placeId);
      } else {
        raider.size = Math.max(1, raider.size - lost);
        say("crime", `${target.name} beat off a raid by ${raider.name} in ${nameOf(placeId)}.`, placeId);
      }
      continue;
    }
    if (roll < 0.4 && list.length >= 2) {
      // A clash over a feud: only between groups that hate each other, never where the party is.
      const pairs = list.flatMap((a) => list.filter((b) => a.id < b.id && tie(a, b) <= -60).map((b) => [a, b] as const));
      if (!pairs.length || quiet) continue;
      const [a, b] = pick(pairs, random);
      // the party's help counts in the fight, as on a war front (the owner's call, 2027-01-02)
      const winner = random() < (a.size * helped(a)) / (a.size * helped(a) + b.size * helped(b)) ? a : b;
      const loser = winner === a ? b : a;
      const fell = Math.max(2, Math.round(loser.size * (0.15 + random() * 0.2)));
      loser.size -= fell;
      winner.size = Math.max(1, winner.size - Math.round(fell * 0.3));
      const turf = Math.min(loser.turf - 1, 1 + Math.floor(random() * 2));
      loser.turf -= turf;
      winner.turf += turf;
      bend(a, b, 30);
      if (loser.size < 5 || loser.turf < 1) {
        // Taken over: the winner moves into the loser's hold, and the loser's people scatter.
        winner.turf += Math.max(0, loser.turf);
        say("conflict", `${winner.name} overran ${loser.name}${loser.hold ? ` and took ${loser.hold}` : ""} in ${nameOf(placeId)}.`, placeId, true);
        breakUp(loser, "", winner);
      } else say("conflict", `${winner.name} and ${loser.name} fought in the streets of ${nameOf(placeId)}; ${winner.name} won ${turf ? "ground" : "the day"} and ${fell} of ${loser.name} fell.`, placeId, true);
      continue;
    }
    if (roll < 0.52 && bySize.length >= 2) {
      // Protection: a large group offers a weak band safety for a share of its finds.
      const lord = bySize[0]!;
      const band = [...list].reverse().find((crew) => crew !== lord && !crew.pays && crew.size < lord.size / 4);
      if (worldCrewTier(lord.size) === "band" || !band || quiet) continue;
      band.pays = lord.id;
      bend(lord, band, 20);
      say("fortunes", `${band.name} now pay ${lord.name} a share of what they find, for their protection.`, placeId);
      continue;
    }
    if (roll < 0.62) {
      // A split: a big group's second in command walks out with a following.
      const big = list.find((crew) => crew.size >= 40 && crew.members.length >= 2);
      if (!big || quiet || list.length >= capOf(placeId)) continue;
      const lead = big.members.shift()!;
      const size = Math.max(5, Math.round(big.size * (0.15 + random() * 0.2)));
      big.size -= size;
      const formed = raise(placeId, size, random() < 0.5 ? "wary" : big.temper === "friendly" ? "friendly" : "hostile", lead, big.members.splice(0, 1));
      bend(big, formed, -40);
      say("rivalry", `${lead} walked out of ${big.name} with ${size} others and set up as ${formed.name}.`, placeId);
      continue;
    }
    if (roll < 0.7 && list.length >= 2) {
      // A merge: two small groups that get on throw in together under the bigger one's leader.
      const pair = list.flatMap((a) => list.filter((b) => a.id < b.id && tie(a, b) >= 40 && a.size + b.size <= 60).map((b) => [a, b] as const))[0];
      if (!pair || quiet) continue;
      const [keep, go] = pair[0].size >= pair[1].size ? pair : [pair[1], pair[0]];
      keep.size += go.size;
      keep.turf += go.turf;
      keep.supplies = Math.round((keep.supplies + go.supplies) / 2);
      keep.members = [...keep.members, go.leader, ...go.members].slice(0, 4);
      dropCrew(go);
      say("fortunes", `${go.name} joined ${keep.name} in ${nameOf(placeId)}.`, placeId);
      continue;
    }
    if (roll < 0.8) {
      // Newcomers: a band comes in from outside, if there is room for another group.
      if (list.length >= capOf(placeId)) continue;
      const formed = raise(placeId, 5 + Math.floor(random() * 14), pick(["wary", "friendly", "hostile", "raiders"] as const, random));
      formed.since = day;
      // Half come along the road from a neighbouring settlement, and can be met on it; the rest from past the map's edge.
      const link = random() < 0.5 ? game.world.links.filter((each) => each.from === placeId || each.to === placeId).sort((a, b) => a.days - b.days)[0] : undefined;
      const from = link ? (link.from === placeId ? link.to : link.from) : undefined;
      if (from && placeOf(game, from)?.rank !== undefined) onRoad(from, placeId, formed.size, formed.temper, formed.leader, formed.name);
      say("lives", `A band of ${formed.size} survivors came to ${nameOf(placeId)} ${from && placeOf(game, from)?.rank !== undefined ? `along the road from ${nameOf(from)}` : "from outside"}; they call themselves ${formed.name}.`, placeId);
      continue;
    }
    if (roll < 0.88) {
      // A leader falls; the first named member takes over.
      const crew = pick(list, random);
      // (a leader the setting names dies only in a scene of the story, never off-screen: the owner, 2027-01-02)
      if (crew.told && toldNames.has(crew.leader.toLowerCase())) continue;
      const next = crew.members.shift();
      if (!next || quiet) continue;
      say("leadership", `${crew.leader} of ${crew.name} is dead; ${next} leads them now.`, placeId);
      (state.crewDead ??= []).push(crew.leader);
      crew.leader = next;
      continue;
    }
    if (roll < 0.97) {
      // Tempers: raiders who have stores go quiet; friendly folk who go hungry turn wary.
      const crew = pick(list, random);
      if (crew.temper === "raiders" && crew.supplies >= 60) { crew.temper = "hostile"; say("everyday", `${crew.name} have stopped raiding since their stores filled.`, placeId); }
      else if (crew.temper === "friendly" && crew.supplies < 25) { crew.temper = "wary"; say("everyday", `${crew.name} no longer take in strangers: their food is running short.`, placeId); }
      else if (crew.temper === "hostile" && crew.supplies < 15) { crew.temper = "raiders"; say("crime", `${crew.name} have taken to raiding other survivors.`, placeId); }
      continue;
    }
    // A catastrophe: the dead, the cold or the sea.
    if (quiet) continue;
    const crew = pick(list, random);
    const fell = Math.max(1, Math.round(crew.size * (0.2 + random() * 0.25)));
    crew.size -= fell;
    crew.supplies = Math.max(0, crew.supplies - 25);
    say("lives", `${(CATASTROPHE[variant ?? ""] ?? CATASTROPHE_ANY)(crew)}; ${fell} were lost.`, placeId, true);
    if (crew.size < 5) breakUp(crew, "were too few to hold on and broke up");
  }

  function capKind(placeId: string): keyof typeof WORLD_CREW_CAP {
    const place = placeOf(game, placeId);
    return place ? worldCrewPlaceKind(game, place) : "village";
  }
  function capOf(placeId: string): number {
    const place = placeOf(game, placeId);
    return place ? WORLD_CREW_CAP[worldCrewPlaceKind(game, place)] : 2;
  }
  // A new group in a settlement, with a leader (given, or new) and members.
  function raise(placeId: string, size: number, temper: WorldCrewTemper, leader?: string, members: string[] = []): WorldCrew {
    const random2 = worldStream(game.seed, "crews-raise", state.crewsRaised!);
    const place = placeOf(game, placeId);
    const own = game.brief.peopleNames.find((each) => each.culture === place?.culture);
    const firsts = new Set(at(placeId).flatMap((crew) => [crew.leader, ...crew.members].map((each) => each.split(" ")[0]!)));
    const person = () => survivorName(game, own, random2, people, firsts);
    const used = new Set(state.crews!.map((crew) => crew.name));
    const holds = new Set(at(placeId).flatMap((crew) => [crew.hold, ...(crew.taken ?? [])]));
    let hold = pick(HOLDS, random2);
    for (let k = 0; k < 12 && holds.has(`the ${hold}`); k++) hold = pick(HOLDS, random2);
    let name = temper === "raiders" && random2() < 0.6 ? pick(BY_NAMES, random2) : `the ${hold} ${pick(HOLD_WORDS, random2)}`;
    for (let k = 0; k < 12 && used.has(name); k++) { const other = pick(HOLDS, random2); if (!holds.has(`the ${other}`)) { hold = other; name = `the ${hold} ${pick(HOLD_WORDS, random2)}`; } }
    if (used.has(name)) name = `${name} of ${place?.name ?? placeId}`;
    state.crewsRaised! += 1;
    if (state.crewEmpty?.[placeId]) state.crewEmpty[placeId] = state.crewEmpty[placeId]!.filter((each) => each !== `the ${hold}`);   // moved into empty walls
    const crew: WorldCrew = { id: `c${state.crewsRaised}`, name, placeId, hold: `the ${hold}`, size, temper, leader: leader ?? person(), members: [...members, ...Array.from({ length: Math.max(0, Math.min(2, size - 1) - members.length) }, person)], turf: Math.max(1, Math.round(size / 10)), supplies: 30 + Math.floor(random2() * 20), since: day };
    addCrew(crew);
    return crew;
  }
  // A group breaks up: its people (the same people) join the winner, join others, go it alone or leave for the
  // nearest settlement, where they join a group or start one.
  function breakUp(crew: WorldCrew, why: string, winner?: WorldCrew): void {
    // A group the setting names is not wiped out off-screen: it loses people but holds on (the owner, 2027-01-02).
    if (crew.told) {
      if (crew.size < 5) crew.size = 5;
      // (the few left eat what the many would have: they are not down to nothing again next week)
      crew.supplies = Math.max(crew.supplies, 40);
      say("lives", `${crew.name} lost many of their people but are holding on.`, crew.placeId);
      return;
    }
    dropCrew(crew);
    // its walls go to the winner who overran it, else stand empty
    const itsHolds = [crew.hold, ...(crew.taken ?? [])].filter((hold): hold is string => !!hold);
    if (winner && itsHolds.length) winner.taken = [...new Set([...(winner.taken ?? []), ...itsHolds])].filter((hold) => hold !== winner.hold).slice(-2);
    else if (itsHolds.length) {
      const empty = (state.crewEmpty ??= {});
      empty[crew.placeId] = [...new Set([...(empty[crew.placeId] ?? []), ...itsHolds])].slice(-3);
    }
    const here = at(crew.placeId);
    const named = [crew.leader, ...crew.members];
    let left = crew.size;
    const parts: string[] = [];
    if (winner && winner.temper !== "raiders") { const n = Math.floor(left * 0.4); winner.size += n; left -= n; winner.members = [...winner.members, ...named.splice(1, 1)].slice(0, 4); if (n) parts.push(`${n} were taken in by ${winner.name}`); }
    const friend = here.filter((each) => each !== winner && each.temper !== "raiders").sort((a, b) => tie(b, crew) - tie(a, crew))[0];
    if (friend) { const n = Math.floor(left * 0.5); friend.size += n; left -= n; if (named.length > 1) friend.members = [...friend.members, named.pop()!].slice(0, 4); if (n) parts.push(`${n} joined ${friend.name}`); }
    const link = game.world.links.filter((each) => each.from === crew.placeId || each.to === crew.placeId).sort((a, b) => a.days - b.days)[0];
    const away = link ? (link.from === crew.placeId ? link.to : link.from) : undefined;
    const goTo = away && (() => { const place = placeOf(game, away); return place && place.rank !== undefined && !place.abandoned; })() ? away : undefined;
    if (goTo && left >= 5) {
      const n = Math.floor(left * 0.6);
      left -= n;
      onRoad(crew.placeId, goTo, n, crew.temper === "raiders" ? "raiders" : "wary", named[0] ?? crew.leader, crew.name);
      const there = at(goTo).find((each) => each.temper !== "raiders" && each.temper !== "hostile");
      if (there) { there.size += n; parts.push(`${n} left for ${nameOf(goTo)} and joined ${there.name}`); }
      else if (at(goTo).length < capOf(goTo)) { const formed = raise(goTo, n, "wary", named[0]); parts.push(`${n} left for ${nameOf(goTo)} under ${formed.leader}, as ${formed.name}`); }
      else parts.push(`${n} left for ${nameOf(goTo)}`);
    }
    if (left > 0) parts.push(`${left} went off on their own`);
    say("lives", `${crew.name}${why ? ` ${why}` : " are no more"}: ${parts.join(", ")}.`, crew.placeId);
  }
}

// ── What the Game Master is told ──
const TEMPER_WORDS: Record<WorldCrewTemper, string> = {
  friendly: "take in strangers and trade with anyone",
  wary: "let strangers in only after questions and a search",
  hostile: "turn outsiders away at gunpoint",
  raiders: "raid other survivors for food and fuel",
};
const TIER_WORDS: Record<WorldCrewTier, string> = { band: "a band", group: "a group", large: "a large group" };

/** The lines the Game Master gets about a settlement's survivor groups: who holds what, how they meet strangers, who leads
 *  them and how they stand with each other. Empty where there are none. */
export function worldCrewLines(state: Pick<WorldCrewState, "crews" | "crewTies" | "crewEmpty" | "crewStanding">, placeId: string): string[] {
  const here = worldCrewsAt(state.crews, placeId);
  const empty = state.crewEmpty?.[placeId] ?? [];
  if (!here.length) return empty.length ? [`- Nobody holds it now. Walls stand empty at ${empty.join(", ")}, their gates open to the dead.`] : [];
  const lines = [`- Survivor groups hold it, each behind its own walls, the rest of the streets left to the dead and the scavengers:`];
  for (const crew of here) {
    const tier = worldCrewTier(crew.size);
    const stores = crew.supplies < 25 ? "; their stores are nearly gone" : crew.supplies >= 70 ? "; well stocked" : "";
    const led = `led by ${crew.leader}${crew.members.length ? `, with ${crew.members.join(", ")}` : ""}`;
    const streets = tier === "large" ? ", commanding more of the streets than anyone" : "";
    lines.push(`  - ${crew.name}: ${TIER_WORDS[tier]} of about ${crew.size}${crew.hold ? ` holding ${crew.hold}` : ""}${crew.taken?.length ? `, and ${crew.taken.join(" and ")}, taken by force` : ""}${streets}; they ${TEMPER_WORDS[crew.temper]}; ${led}${stores}.`);
  }
  const ties: string[] = [];
  for (const a of here)
    for (const b of here) {
      if (a.id >= b.id) continue;
      const tie = state.crewTies?.[a.id < b.id ? `${a.id}|${b.id}` : `${b.id}|${a.id}`];
      if (tie === undefined) continue;
      if (tie <= -60) ties.push(`${a.name} and ${b.name} are at each other's throats`);
      else if (tie >= 40) ties.push(`${a.name} and ${b.name} trade and stand together`);
    }
  for (const crew of here) {
    const lord = crew.pays ? here.find((each) => each.id === crew.pays) : undefined;
    if (lord) ties.push(`${crew.name} pay ${lord.name} a share of their finds for protection`);
  }
  if (ties.length) lines.push(`- Between them: ${ties.join("; ")}.`);
  if (empty.length) lines.push(`- Walls stand empty at ${empty.join(", ")}, the group that held them gone, the gates open to the dead.`);
  // How they stand with the party: who would take it in, who would turn it away.
  const stands: string[] = [];
  for (const crew of here) {
    const standing = state.crewStanding?.[crew.id] ?? 0;
    if (standing >= 40) stands.push(`${crew.name} trust the party and would take it in for the night, trade fairly and fight beside it`);
    else if (standing >= 15) stands.push(`${crew.name} remember the party kindly`);
    else if (standing <= -40) stands.push(`${crew.name} hold the party their enemy: they turn it away at the gate, or shoot`);
    else if (standing <= -15) stands.push(`${crew.name} don't trust the party`);
  }
  if (stands.length) lines.push(`- With the party: ${stands.join("; ")}.`);
  // Work each group might offer, from where it stands now.
  const jobs = here.slice(0, 4).map((crew) => {
    const rival = here.find((other) => other !== crew && (state.crewTies?.[tieKeyOf(crew.id, other.id)] ?? 0) <= -60);
    const lord = crew.pays ? here.find((each) => each.id === crew.pays) : undefined;
    const job =
      crew.temper === "raiders" ? `hired guns for a raid${rival ? ` on ${rival.name}` : ""}, or a cut for looking the other way`
      : crew.supplies < 25 ? "an escort for a scavenging run into the dead streets, their stores nearly gone"
      : crew.taken?.length ? `help holding ${crew.taken[0]} against anyone who wants it back`
      : rival ? `help against ${rival.name}, or someone to broker a truce with them`
      : lord ? `carrying their share to ${lord.name}, or getting them out from under it`
      : empty.length ? `clearing the dead out of ${empty[0]} so they can move in`
      : "finding a scavenging party of theirs that never came back";
    return `${crew.name}: ${job}`;
  });
  lines.push(`- Work the groups might offer the party: ${jobs.join("; ")}.`);
  lines.push(`- When the party does a group a real good turn (rescues its people, fights beside it, brings it food) record [world: crew="its name" stood="with" note="how"]; when it fights, robs or betrays one, stood="against". A group's standing decides whether it takes the party in, and the party's help counts in its next fight.`);
  return lines;
}
