// Survivor groups after the fall (the owner, 2027-01-02: "groups vs groups, like one can take another out, or a group
// disbands and its members join other ones or go off on their own or leave for other cities, or a new group migrates to
// the city"). Each settlement of a post-apocalyptic world is held by a few groups: many small bands, some groups, and
// now and then one large group that commands far more of the streets (the owner: "Large groups would command more
// territory, but should be pretty rare"). This file seeds them; the weekly step moves them. The same world always gives
// the same groups. Kept general so gangs (modern, cyberpunk) and pirate crews can use it later.
import type { GameWorld } from "./game-world.js";
import { worldStream, type WorldPlace } from "./compile.js";
import { worldKitArtFamily } from "./art-family.js";
import { worldFullName } from "./people.js";
import { worldSpareNames } from "./person-names.js";
import { worldPeopleOf } from "./world-rules.js";
import { worldTownHd2dSpec } from "./town-hd2d.js";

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
  const spec = worldTownHd2dSpec(game, place.id);
  return spec?.cpop ? "city" : (spec?.rank ?? 0) >= 1 ? "town" : "village";
}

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
  const crews: WorldCrew[] = [];
  const used = new Set<string>();
  const people = new Set<string>();
  const settlements = game.world.places.filter((place) => place.rank !== undefined && !place.abandoned);
  for (const place of settlements) {
    const random = worldStream(game.seed, "crews", place.id);
    const kind = worldCrewPlaceKind(game, place);
    const living = worldPeopleOf(game, place.id);
    const cap = WORLD_CREW_CAP[kind];
    const count = Math.max(1, Math.min(cap, Math.ceil(cap / 2) + Math.floor(random() * (cap / 2 + 1)), Math.floor(living / 8)));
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
    const own = game.brief.peopleNames.find((each) => each.culture === place.culture);
    const names = own?.given.length ? own : worldSpareNames(game.kit);
    const personName = () => {
      let name = worldFullName(names, random);
      for (let attempt = 0; attempt < 60 && people.has(name); attempt++) name = worldFullName(names, random);
      // a short list runs out in a big world: two people with one name are told apart the way survivors do, by an initial
      for (let letter = 0; people.has(name); letter++) name = `${name.split(" ")[0]} ${"BCDFGHJKLMNPRSTVW"[(letter + Math.floor(random() * 17)) % 17]}.`;
      people.add(name);
      return name;
    };
    const holds = new Set<string>();
    scaled.forEach((size, index) => {
      const temper: WorldCrewTemper =
        index === 0 ? (random() < 0.5 ? "friendly" : "wary") : pick(["hostile", "raiders", "friendly", "wary", "wary", "hostile"] as const, random);
      let hold = pick(HOLDS, random);
      for (let attempt = 0; attempt < 12 && holds.has(hold); attempt++) hold = pick(HOLDS, random);
      holds.add(hold);
      let name = temper === "raiders" && random() < 0.6 ? pick(BY_NAMES, random) : `the ${hold} ${pick(HOLD_WORDS, random)}`;
      for (let attempt = 0; attempt < 12 && used.has(name); attempt++)
        name = random() < 0.5 ? pick(BY_NAMES, random) : `the ${pick(HOLDS, random)} ${pick(HOLD_WORDS, random)}`;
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

/** The groups of one settlement, biggest first. */
export function worldCrewsAt(crews: readonly WorldCrew[] | undefined, placeId: string): WorldCrew[] {
  return (crews ?? []).filter((crew) => crew.placeId === placeId).sort((a, b) => b.size - a.size);
}
