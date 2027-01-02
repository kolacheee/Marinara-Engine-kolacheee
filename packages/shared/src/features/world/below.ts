// What lies under a town (the owner, 2026-12-25: undercities and sewers "would be important in some settings", vampires
// who live in a modern city's sewers, dwarves and drow under a fantasy one). A town big enough to have been drained has
// ways down in its streets to one lasting map: the same name gives the same halls on every visit, whether the party
// climbs down a manhole or the Game Master opens it.
import { worldKitArtFamily } from "./art-family.js";
import type { GameWorld } from "./game-world.js";

export interface WorldTownBelow {
  settlementId: string;
  name: string;
  /** The look of its map (dungeon-map.ts). */
  set: string;
  /** What the way down is in the street. */
  way: "manhole" | "grate" | "hatch" | "well";
}

/** The size (its place in the kit's sizes) from which a family's towns have something under them, and what it is. */
const UNDER: Record<string, { rank: number; word: string; set: string; way: WorldTownBelow["way"] }> = {
  fantasy: { rank: 3, word: "Sewers", set: "dungeon_sewer", way: "grate" },
  wuxia: { rank: 3, word: "Drains", set: "dungeon_sewer", way: "well" },
  modern: { rank: 1, word: "Sewers", set: "dungeon_sewer", way: "manhole" },
  jazz_age: { rank: 2, word: "Sewers", set: "dungeon_sewer", way: "manhole" },
  wasteland: { rank: 3, word: "Old Sewers", set: "dungeon_sewer", way: "manhole" },
  scifi: { rank: 2, word: "Service Levels", set: "station_engine", way: "hatch" },
};

/** What lies under a settlement, or null for one too small to have been built over anything. */
export function worldTownBelow(
  game: Pick<GameWorld, "kit" | "world" | "edits">,
  settlementId: string | undefined,
): WorldTownBelow | null {
  const town = game.world.places.find((place) => place.id === settlementId);
  if (town?.rank === undefined || town.hold) return null;
  // (nothing under a town its maker did not write, in a world of only their own)
  if (game.edits?.onlyMade) return null;
  const under = UNDER[worldKitArtFamily(game.kit) ?? "fantasy"] ?? UNDER.fantasy!;
  if (town.rank < under.rank) return null;
  return { settlementId: town.id, name: `${town.name} ${under.word}`, set: under.set, way: under.way };
}

const bare = (name: string) =>
  name
    .trim()
    .toLowerCase()
    .replace(/^the /u, "")
    .replace(/['’]s\b/gu, "");
const DRAINS =
  /^(?:(?:old|city|town|storm|main|municipal) )*(?:sewers?|sewer system|drains?|service levels?|undercity)$/u;

/** The settlement's own underground, when a name the Game Master gives means it: "Ostrander Sewers", "the city sewers". */
export function worldTownBelowNamed(
  game: Pick<GameWorld, "kit" | "world" | "edits">,
  settlementId: string | undefined,
  name: string,
): WorldTownBelow | null {
  const below = worldTownBelow(game, settlementId);
  if (!below) return null;
  const town = game.world.places.find((place) => place.id === below.settlementId)!;
  const said = bare(name);
  const rest = said.startsWith(`${bare(town.name)} `) ? said.slice(bare(town.name).length + 1) : said;
  return said === bare(below.name) || DRAINS.test(rest) ? below : null;
}

const WAYS: Record<WorldTownBelow["way"], string> = {
  manhole: "manholes in its streets",
  grate: "iron grates in its streets",
  hatch: "service hatches in its streets",
  well: "old wells in its streets",
};
/** The Game Master's line on it. */
export function worldTownBelowLine(below: WorldTownBelow, townName: string): string {
  return `Under ${townName} run the ${below.name}, one lasting map the party reaches by ${WAYS[below.way]}. When the story goes down there, open it by exactly that name: [map: kind="${below.set.startsWith("station") ? "station" : "dungeon"}" name="${below.name}"].`;
}
