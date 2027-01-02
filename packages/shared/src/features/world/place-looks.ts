// ──────────────────────────────────────────────
// What a map made by hand looks like in 3D when it is no cave, crypt or station: a corn maze, a wood, a
// snowfield, a ruined abbey under the sky. Its maker picks one, else the map's own words say
// (`words`: "head-high standing corn"); one that says neither keeps its dungeon set's walls. The scene that
// draws them is the client's lib/dungeon3d/land.js.
// ──────────────────────────────────────────────
import type { WorldMapWords } from "./edits.js";

export const WORLD_PLACE_LOOKS = Object.freeze([
  "corn",
  "wood",
  "orchard",
  "meadow",
  "park",
  "heath",
  "snowfield",
  "marsh",
  "graveyard",
  "ruins",
  "timber",
  "storehouse",
] as const);
export type WorldPlaceLook = (typeof WORLD_PLACE_LOOKS)[number];

/** The looks with a roof over them: lit by lamps, the same in every season. */
export const WORLD_PLACE_LOOKS_INDOORS: readonly WorldPlaceLook[] = Object.freeze(["timber", "storehouse"] as const);

// The first whose words the map says, the more telling before the more common.
const SAID: ReadonlyArray<[WorldPlaceLook, RegExp]> = [
  ["corn", /\b(?:corn|maize|cornfield)\b/u],
  ["graveyard", /\bgrave(?:s|yard)?\b|\bcemetery\b|\bchurchyard\b/u],
  ["orchard", /\borchard\b/u],
  ["marsh", /\b(?:duckboards?|stilts|swamp|marsh|bog|fen|reeds?)\b/u],
  ["storehouse", /\bshelves\b|\bshelving\b/u],
  ["timber", /\b(?:boards|floorboards|planks|timber)\b/u],
  ["ruins", /\bruin(?:s|ed)?\b|\bhalf[- ]fallen\b|\btumbled\b/u],
  ["wood", /\b(?:trunks?|trees|beech(?:es)?|oaks?|pines?|birch(?:es)?|woods|woodland|forest|leaves)\b/u],
  ["snowfield", /\b(?:snow|drifts)\b/u],
  ["heath", /\b(?:heath|moor|heather|scrub)\b/u],
  ["meadow", /\b(?:grass|meadow|turf|pasture)\b/u],
];

/** The look of a map made by hand: the one picked, else the one its words say, else none. */
export function worldPlaceLook(map: { look?: WorldPlaceLook; words?: WorldMapWords }): WorldPlaceLook | undefined {
  if (map.look) return map.look;
  const said = [map.words?.floor, map.words?.wall].filter(Boolean).join(", ").toLowerCase();
  return said ? SAID.find(([, words]) => words.test(said))?.[0] : undefined;
}
