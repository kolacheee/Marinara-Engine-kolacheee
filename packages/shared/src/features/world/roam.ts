// ──────────────────────────────────────────────
// Free roaming (the owner, 2026-12-16): on the 3D Overworld the party walks the land with WASD, not only from
// place to place. Its spot is a map point (cells with fractions). Each cell it steps into must be ground a
// party on foot can cross: open ground, or water and barriers (peaks) only where a way over land runs (a
// bridge, a ford, a pass). A step takes the days a cell takes on foot, slower on rough ground, at the way's
// own speed on a road. Wild encounters are random and hidden (her pick): each step off the safe ground by a
// settlement has a chance by the region's danger, seeded by the roam, so the same roam meets the same foes.
// ──────────────────────────────────────────────
import { WORLD_DAYS_PER_CELL, type WorldPlace } from "./compile.js";
import { worldPlaceByName, type GameWorld } from "./game-world.js";
import { marinaraRandom } from "../marinara-classes.js";
import {
  worldPlaceNearest,
  worldPlaceReach,
  worldGroundCells,
  worldGroundLooks,
  type WorldGroundLook,
} from "./overworld.js";

export interface WorldPoint {
  x: number;
  y: number;
}

/** How much slower than open grass a party on foot crosses each ground look (1: as fast). */
const ROUGH: Partial<Record<WorldGroundLook, number>> = {
  forest: 1.5,
  autumn_forest: 1.5,
  conifer_forest: 1.6,
  bamboo: 1.6,
  dead_forest: 1.4,
  jungle: 2.2,
  hills: 1.6,
  scrub: 1.3,
  desert: 1.6,
  dunes: 2,
  badlands: 1.8,
  marsh: 2.2,
  snow: 2,
  tundra: 1.5,
  mountains: 3,
  ruins: 1.4,
  wasteland: 1.3,
  crater: 1.8,
} as Partial<Record<WorldGroundLook, number>>;

/** Steps the client may send in one roam (a few seconds of walking). */
export const WORLD_ROAM_MAX_STEPS = 64;

export interface WorldRoamGrid {
  width: number;
  height: number;
  /** Per cell: 0 blocked, else the days a step into it takes. */
  days: Float64Array;
  /** Per cell: on a way over land (a road, a bridge, a pass). */
  road: Uint8Array;
  /** The days a step takes on open ground at walking pace. */
  perCell: number;
}

const grids = new WeakMap<GameWorld["world"], WorldRoamGrid>();

/** The fastest a road is roamed, however fast the trains on it go: the party moves about by itself here. */
const ROAD_SPEED_MAX = 12;

/** Where the party may step and what each step costs, for a world (kept per world). */
export function worldRoamGrid(game: GameWorld): WorldRoamGrid {
  const cached = grids.get(game.world);
  if (cached) return cached;
  const { kit, world } = game;
  const { width, height } = world;
  const looks = worldGroundLooks(game);
  const kinds = world.terrain.map((id) => kit.terrain?.find((entry) => entry.id === id)?.kind ?? "open");
  const cells = worldGroundCells(world);
  const perCell = WORLD_DAYS_PER_CELL[kit.scale] ?? 1 / 4;
  const speedOf = new Map(kit.travel.map((way) => [way.id, way]));
  const road = new Uint8Array(width * height);
  const roadSpeed = new Float64Array(width * height);
  for (const link of world.links) {
    const way = speedOf.get(link.way);
    if (!link.path || (way?.crosses ?? "open") !== "open") continue;
    for (const cell of link.path) {
      road[cell] = 1;
      roadSpeed[cell] = Math.max(roadSpeed[cell]!, Math.min(ROAD_SPEED_MAX, way?.speed ?? 1));
    }
  }
  const days = new Float64Array(width * height);
  for (let i = 0; i < width * height; i++) {
    const ground = cells[i]!;
    if (road[i]) days[i] = perCell / Math.max(1, roadSpeed[i]!);
    else if ((kinds[ground] ?? "open") !== "open") days[i] = 0;
    else days[i] = perCell * (ROUGH[looks[ground]!] ?? 1);
  }
  const grid = { width, height, days, road, perCell };
  grids.set(game.world, grid);
  return grid;
}

const cellOf = (grid: WorldRoamGrid, at: WorldPoint) => {
  const x = Math.round(at.x);
  const y = Math.round(at.y);
  return x < 0 || y < 0 || x >= grid.width || y >= grid.height ? -1 : y * grid.width + x;
};

/** The open country a place is told as, when the world lists none of its name: "The road to the Old Abbey", "Leaf-Fall
 *  camp in the deep wood". A street called a road is no such place. */
const OUT_THERE =
  /^(?:the |an? )?(?:[\w'’-]+ ){0,2}(?:road|track|trail|path|way) (?:to|toward|towards|into|through|out|north|south|east|west)\b|\b(?:woods?|forest|jungle|thicket|marsh|swamp|bog|fens?|moors?|heath|hills|foothills|mountains|dunes|desert|wastes?|wilds|wilderness|scrub|scrubland|brush|bush|outback|badlands|plains?|prairie|steppes?|savannah?|grasslands?|tundra|countryside|barrows?(?: (?:mouth|door|field|downs))?|cave mouth|mine entrance|(?:river|road)'?s? bend|(?:mountain|hill) pass|(?:jump|shipping|space|transit) (?:lane|corridor)|(?:deep|open|empty) space|orbit|nebula|gas cloud|asteroid (?:belt|field)|debris field|the (?:black|void))$/iu;
/** What stands out in the land with no town round it: a farm, a mine, the mill on the River Road. */
const OUT_SITE =
  /\b(?:farm|farmstead|farmhouse|homestead|ranch|mine|mines|quarry|camp|campsite|encampment|caves?|cavern|barrow|cairn|ford|crossroads|clearing|glade|dell|grove|hollow|wash|slough|mire|bend|narrows|gulch|gully|gorge|ravine|canyon|pass|ridge|riverbank|shore|battlefield|ambush(?: (?:site|spot))?|hide-?out|waystation|watch-?tower|toll-?(?:fort|house|gate)|hill-?fort|outpost|lighthouse|milestone|ruins|standing stones)$|^(?:the |an? )?ruined |\b(?:on|along|off|beside|by) the (?:[\w'’-]+ ){0,2}(?:road|track|trail|highway)$/iu;
/** Places that are never inside a town, even when the reply told no time: a milestone, a cairn, a gully
 *  (playtests N25 and N26, 2026-12-31: "First Milestone" fought on a city street). */
const OUT_ALWAYS =
  /\b(?:milestone|wayside|cairn|barrow|standing stones|hill-?fort|battlefield|gully|gulch|gorge|ravine|canyon|clearing|glade|sheep ?gap)\b/iu;
/** A name whose last word is a road, a bridge or a field, when the reply also put it on the map as a new place joined to
 *  where the party was and told a walk of half an hour or more: "Upland Road" (forty minutes uphill) and "Old Toll Bridge"
 *  were the town's streets on screen (playtest N25, 2026-12-31). A street merely named stays a street. */
const OUT_TOLD =
  /\b(?:road|highway|causeway|bridge|gap|stile|copse|meadow|pasture|common|fields?|downs|wold|fell|tor)$/iu;
/** What stands inside a town by its name, wherever the party said it was going. */
const IN_TOWN =
  /\b(?:inn|tavern|alehouse|pub|bar|hotel|hostel|house|hall|shop|stores?|smithy|forge|market|square|street|lane|row|alley|yard|court|courtyard|church|chapel|temple|shrine|cathedral|abbey|gate|gatehouse|quarter|ward|district|docks?|quay|wharf|harbou?r|pier|station|barracks|palace|castle|guild|guildhall|baths|library|school|college|warehouse|room|office|clinic|hospital|arms|head)s?$/iu;
/** Whether the player says the party leaves: by a road, out of the town, through its gate. */
const SETS_OUT =
  /\b(?:leaves?|leaving|departs?|sets? (?:out|off|forth)|heads? (?:out|off)|(?:rides?|walks?|goes|go|drives?|marche?s?) out|takes? to|travels?|journeys?)\b[^.!?\n]{0,60}?\b(?:roads?|track|trail|highway|gates?|wilds?|countryside|north|south|east|west|(?:town|city|village|settlement)(?! (?:hall|square|guard|watch|market|gaol|jail)))\b/iu;
/** Whether a turn took the party out of its town whatever it calls the place it came to: the player set out, and the reply
 *  was one of travel (D&D playtest N32, 2026-12-31: "I leave by the King's Road" came to "Third Mile", forty-five minutes
 *  on, and the road's fight stood on the market square). */
export const worldSetOut = (said: string, reply: string): boolean =>
  /\[state:\s*travel_rest\s*\]/iu.test(reply) && SETS_OUT.test(said);
/** "I walk out through the gate onto the road": out of the town itself, not along a street of it. */
const LEAVES_TOWN =
  /\b(?:gates?|(?:out of|leaves?|leaving) (?:the )?(?:town|city|village|settlement)(?! (?:hall|square|guard|watch|market|gaol|jail)))\b/iu;
/** Whether the player left the town by its gate and the reply put a road on the map as a new place, with no time worth
 *  telling: eight minutes to "Mill Road", and the market square stayed on the screen (D&D playtest N38, 2026-12-31). */
export const worldLeftByRoad = (said: string, name: string): boolean =>
  SETS_OUT.test(said) && LEAVES_TOWN.test(said) && OUT_TOLD.test(name.trim());
/** How much of a day a walk out to such a place takes at the least: half an hour. */
const OUT_SITE_DAYS = 0.02;
/** Whether a place's name says by itself that it lies outside every settlement: a road out, a wood, a moor. */
export const worldOutThere = (name: string): boolean => OUT_THERE.test(name.trim());
/** Whether a name on a star map is of a stretch of space and of nothing that is landed on: "Ashen Gyre", "Hollow Veil
 *  Nebula", "off Orembraveth". */
export const worldAdrift = (name: string): boolean =>
  worldOutThere(name) ||
  // ("Sunward Corona Hold" kept the window of the planet it lies off: space playtest, 2027-01-02)
  /^off \S|\bbuoys?\b|\b(?:sunward|corona|deep space|open space)\b(?!.*\b(?:bar|inn|club|lounge|hotel|casino|market|diner|cantina)\b)|\b(?:outer|dorsal|ventral|ship'?s) hull\b|\b(?:nebula[es]?|gyre|veil|shroud|drift|expanse|shoals?|void|rift|maelstrom|eddy|gas cloud|ion cloud|debris (?:field|cloud)|asteroid (?:belt|field)|gravity well|black hole|singularity|event horizon)$/iu.test(
    name.trim(),
  );
/** Whether the party is only near the place the map has it at: it walked out of reach, or its ship is at a stretch of space
 *  the map doesn't know ("Cinderflat: You are here" for a party at Sunward Corona Hold: space weather check, 2027-01-02). */
export const worldStandsOff = (
  place: { name: string; rank?: number; at: { x: number; y: number } },
  at: { x: number; y: number } | null | undefined,
  spot: string | null | undefined,
  scale: string | undefined,
): boolean =>
  (!!at && Math.hypot(place.at.x - at.x, place.at.y - at.y) > worldPlaceReach(place)) ||
  (scale === "sector" && !!spot && spot.toLowerCase() !== place.name.toLowerCase() && worldAdrift(spot));
/** Whether a name is one of those, or of a farm, a watchtower or a bend in the road, which a walk out has to lead to. The
 *  story puts them on the map under the town it set out from, and they are still no part of it. */
export const worldOutSite = (name: string): boolean =>
  worldOutThere(name) || OUT_SITE.test(name.trim()) || OUT_ALWAYS.test(name.trim());
/** The time a walk out took as the reply's place tags tell it: "The road to the milestone" and then "The Fox Ford" are
 *  out of town though the reply wrote no hours (Sonnet D&D playtest, 2026-12-27: the card stayed on the capital). */
export const worldOutDays = (days: number, told: readonly string[]): number =>
  told.some((name) => worldOutThere(name) || OUT_ALWAYS.test(name.trim())) ? Math.max(days, OUT_SITE_DAYS) : days;
const LAND_WORDS: ReadonlyArray<[RegExp, RegExp]> = [
  [/wood|forest|jungle|thicket/iu, /forest|jungle/u],
  [/marsh|swamp|bog|fen/iu, /marsh|swamp/u],
  [/hill|mountain/iu, /hill|mountain/u],
  [/dune|desert/iu, /desert/u],
  [/moor|heath/iu, /hill|scrub|grass/u],
  [/scrub|brush|bush|outback|badlands/iu, /scrub|badland|hill/u],
  [/plain|prairie|steppe|savanna|grassland/iu, /grass|plain|steppe|savanna/u],
];

/**
 * Where the party stands when the story has led it out into land the world knows no place in: as far from the
 * settlement it left as the time told walks, on such ground as the name says, out of every settlement's reach; the
 * same spot for the same name. Null for a name that is no open country. (Sonnet Trophy playtest, 2026-12-26: days in a
 * haunted wood, and the screen kept the party in the capital's streets.) A farm or a mine counts once a walk of half an
 * hour is told. (Sonnet Pathfinder playtest, 2026-12-27: three hours to "Dunnet Farm", and the screen stayed in town.)
 */
export function worldWildSpot(
  game: GameWorld,
  from: WorldPoint,
  name: string,
  days: number,
  /** A land the world does list (worldLandEntered): towards the nearest of its places, on what ground it is said to be. */
  land?: { place: WorldPlace; towards: WorldPoint },
  /** The reply put the name on the map as a new place joined to the last ([map_update: new_location connected_to]). */
  joined = false,
  /** The player set out of town in this turn (worldSetOut): any name that is no street or house of a town counts. */
  setOut = false,
  /** The reply says it lies outside (`out="yes"` on the place tag), whatever it is called and however near. */
  toldOut = false,
): WorldPoint | null {
  const n = name.trim();
  // On a star map there is nothing between the places: a mine outside a colony is still on its world (Genesys playtest
  // N42, 2026-12-31: a walk out to the diggings drew the party in open space).
  if (!land && game.kit.scale === "sector") return null;
  if (
    !land &&
    !toldOut &&
    !OUT_THERE.test(n) &&
    !OUT_ALWAYS.test(n) &&
    !(days >= OUT_SITE_DAYS && (OUT_SITE.test(n) || (joined && OUT_TOLD.test(n)) || (setOut && !IN_TOWN.test(n))))
  )
    return null;
  const { world } = game;
  const grid = worldRoamGrid(game);
  const looks = worldGroundLooks(game);
  const ground = worldGroundCells(world);
  const said = land ? `${name} ${land.place.note ?? ""} ${land.place.tags.join(" ")}` : name;
  const wants = LAND_WORDS.find(([words]) => words.test(said))?.[1];
  const ahead = land ? Math.hypot(land.towards.x - from.x, land.towards.y - from.y) : 0;
  const settled = world.places.filter((place) => place.rank !== undefined);
  // A short walk out of a town ends just past its edge, not three cells off: on a realm's map three cells are days, and the
  // place left was listed days away after a walk of minutes (Opus GURPS and MRPG playtests N28 and N29, 2026-12-31).
  const left = settled.find((place) => Math.hypot(place.at.x - from.x, place.at.y - from.y) <= worldPlaceReach(place));
  const floor = land ? 3 : left ? Math.min(3, worldPlaceReach(left) + 0.7) : 3;
  const far = Math.max(floor, Math.min(land ? Math.max(3, ahead - 2) : 12, days / grid.perCell));
  const random = marinaraRandom(`${world.seed}:wild:${name.trim().toLowerCase()}`);
  let best: { x: number; y: number; cost: number } | null = null;
  for (let y = 0; y < grid.height; y++)
    for (let x = 0; x < grid.width; x++) {
      const toss = random();
      const cell = y * grid.width + x;
      const off = Math.abs(Math.hypot(x - from.x, y - from.y) - far);
      if (off > 10 || !(grid.days[cell]! > 0)) continue;
      if (settled.some((place) => Math.hypot(place.at.x - x, place.at.y - y) <= worldPlaceReach(place) + 0.5)) continue;
      // (straight ahead costs nothing, to the side a little)
      const side = land ? Math.hypot(land.towards.x - x, land.towards.y - y) - (ahead - far) : 0;
      const cost = off + (wants && !wants.test(looks[ground[cell]!] ?? "") ? 6 : 0) + Math.max(0, side) + toss;
      if (!best || cost < best.cost) best = { x, y, cost };
    }
  return best && { x: best.x, y: best.y };
}

/** A name that is of the sea itself: "Saltmere Sea", "the open water off Azhemo". */
const AT_SEA =
  /^(?:the |out )?(?:at |on )?(?:the )?(?:open |high )?(?:sea|seas|ocean|water)(?: (?:off|near|beyond|between|outside|north|south|east|west)\b.*)?$|\b(?:sea|ocean|open waters?|high seas|strait|shipping lane|sea lane)$/iu;
/** And one that may be of a stretch of water, where the reply says it lies outside. */
const MAYBE_SEA = /\b(?:bay|gulf|sound|channel|reef|shoals?|narrows|roads|waters|deep|swell)$/iu;

/** Where a ship is that the story has taken out to sea: on the nearest water as far off as the time told sails, the
 *  same spot for the same name. Null for a name that is no sea, for a star map and for a land without water.
 *  (Playtest, 2027-01-02: cast off and fighting at sea, and the map had the captain on dry land.) */
export function worldSeaSpot(
  game: GameWorld,
  from: WorldPoint,
  name: string,
  days: number,
  toldOut = false,
): WorldPoint | null {
  // ("Open sea, adrift": what follows the comma says how, not where)
  const n = name.split(",")[0]!.trim();
  if (game.kit.scale === "sector" || !(AT_SEA.test(n) || (toldOut && MAYBE_SEA.test(n)))) return null;
  const { world } = game;
  const { width, height } = world;
  const cells = worldGroundCells(world);
  const wet = (cell: number) =>
    game.kit.terrain?.find((entry) => entry.id === world.terrain[cells[cell]!])?.kind === "water";
  const far = Math.max(2, Math.min(12, days / (WORLD_DAYS_PER_CELL[game.kit.scale] ?? 1 / 4)));
  const random = marinaraRandom(`${world.seed}:sea:${n.toLowerCase()}`);
  let best: { x: number; y: number; cost: number } | null = null;
  for (let y = 1; y < height - 1; y++)
    for (let x = 1; x < width - 1; x++) {
      const toss = random();
      const cell = y * width + x;
      if (!wet(cell)) continue;
      // open water before a pond or a river's mouth
      const shore = [cell - 1, cell + 1, cell - width, cell + width].filter((one) => !wet(one)).length;
      const cost = Math.abs(Math.hypot(x - from.x, y - from.y) - far) + shore * 1.5 + toss * 0.5;
      if (!best || cost < best.cost) best = { x, y, cost };
    }
  return best && best.cost < 30 ? { x: best.x, y: best.y } : null;
}

const BESIDE =
  /^(.+?)(?:['’]s)? (?:high |low )?(?:orbit|approach|space|outskirts)$|\b(?:off|above|around|outside|near|beside|over|orbiting|orbit of) (.+)$/iu;
const LANE = /^(.+?)(?:['’]s)? (?:jump |shipping |trade |space |star )?(?:lanes?|run|route|corridor)$/iu;
/** The settlement a spot on a star map is told beside: "Orembraveth orbit", "Nebula off Orembraveth". The ship is there,
 *  whatever place it was at before (space playtest, 2027-01-02: told in orbit, and its marker stayed in the lane). */
export function worldBesideOnStarMap(game: GameWorld, name: string, days = 0): WorldPlace | undefined {
  if (game.kit.scale !== "sector") return undefined;
  // A lane named for a world is flown to its end once a day or more was told: six days out on "The Xanthmere lane", and the
  // map had the ship at the port it had left (space playtest, 2027-01-02).
  const said = BESIDE.exec(name.trim()) ?? (days >= 1 ? LANE.exec(name.trim()) : null);
  const place = said ? worldPlaceByName(game.world, (said[1] ?? said[2])!.replace(/^the /iu, "")) : undefined;
  return place?.rank !== undefined ? place : undefined;
}

/**
 * Where the party stands when the story names a whole land the world lists ("Ash Hollow", a wood with three ruins in it)
 * and none of its places: over its edge, as far in as the time told walks, never at whichever of its places lies nearest
 * its middle. Already in that land, it stays where it is. Null for a name that is no such land, and on a star map, where
 * there is nothing between the places. (Sonnet Trophy playtest, 2026-12-26: forty minutes out of the last village, and
 * the screen had the party in a hamlet thirteen days away, for the whole of the game.)
 */
export function worldLandEntered(game: GameWorld, from: WorldPoint, name: string, days: number): WorldPoint | null {
  const { places } = game.world;
  const land = worldLandNamed(game, name);
  if (!land || game.kit.scale === "sector") return null;
  const within = (place: WorldPlace | undefined) => {
    for (let up = place; up; up = places.find((each) => each.id === up!.parentId)) if (up.id === land.id) return true;
    return false;
  };
  const spots = places.filter((place) => place.id !== land.id && !worldLandNamed(game, place.name));
  if (within(worldPlaceNearest(spots, from))) return { x: from.x, y: from.y };
  const towards = worldPlaceNearest(spots.filter(within), from)?.at;
  return towards ? worldWildSpot(game, from, name, days, { place: land, towards }) : null;
}

/** The land of the world a name means: a province or a realm, which has settlements in it and is in none. */
export function worldLandNamed(game: GameWorld, name: string): WorldPlace | undefined {
  const { places } = game.world;
  const land = worldPlaceByName(game.world, name);
  if (!land || land.rank !== undefined || !places.some((place) => place.parentId === land.id)) return undefined;
  for (let up: WorldPlace | undefined = land; up; up = places.find((each) => each.id === up!.parentId))
    if (up.rank !== undefined) return undefined;
  return land;
}

/** Whether the party may stand at a point (its cell crossable). */
export function worldRoamOpen(game: GameWorld, at: WorldPoint): boolean {
  const grid = worldRoamGrid(game);
  const cell = cellOf(grid, at);
  return cell >= 0 && grid.days[cell]! > 0;
}

/**
 * A roam checked against the land: it starts within reach of where the party stood, each point is at most a
 * cell from the one before, and every cell it enters is crossable. The cells it entered (each once per entry)
 * and the days it took, or why it cannot be.
 */
/** The longest a cell of a settlement's own streets takes to cross on the map: an hour. */
export const WORLD_STREET_DAYS_PER_CELL = 1 / 24;
/** How many cells past a settlement's edge its outskirts go on. */
export const WORLD_OUTSKIRTS = 1.5;

export function worldRoamSteps(
  game: GameWorld,
  from: WorldPoint,
  path: readonly WorldPoint[],
  /** Times walking pace the party's own craft goes over any ground (an owned flier, a ship on a star map): a step
   *  takes no longer than that (loop panel r3: a party with a starship drifted at walking pace). */
  pace = 1,
  /** The days the party walks at most: it stops on its way there (a walk that ends at nightfall). */
  most = Infinity,
): { cells: number[]; days: number; at: WorldPoint; cut: boolean } | { error: string } {
  const grid = worldRoamGrid(game);
  if (!path.length) return { error: "No steps." };
  if (path.length > WORLD_ROAM_MAX_STEPS) return { error: "Too many steps at once." };
  let before = from;
  let cell = cellOf(grid, from);
  const cells: number[] = [];
  let days = 0;
  let cut = false;
  // Streets: a step that starts and ends within a settlement's reach is a walk across town, not a day's road (playtest,
  // 2026-12-23: walking from Longling's houses to its middle took nine hours and two rations). A map cell is a long
  // way, so the steps that cross the town are taken at a cell an hour at most.
  const towns = game.world.places.filter((place) => place.rank !== undefined);
  // How far past the nearest settlement's edge a point lies. The outskirts are walked at a pace that slows from the
  // streets' to the open road's over WORLD_OUTSKIRTS cells (Sonnet wuxia playtest, 2026-12-23: a second and a half of
  // walking from the fields beside the walls into the market took seven and a half hours).
  const beyond = (point: WorldPoint) =>
    towns.reduce(
      (least, place) =>
        Math.min(least, Math.hypot(place.at.x - point.x, place.at.y - point.y) - worldPlaceReach(place)),
      Infinity,
    );
  for (const to of path) {
    let at = to;
    if (Math.hypot(at.x - before.x, at.y - before.y) > 1.01) return { error: "The party cannot leap." };
    const next = cellOf(grid, at);
    if (next < 0 || grid.days[next]! <= 0) return { error: "The party cannot cross there." };
    const road = pace > 1 ? Math.min(grid.days[next]!, grid.perCell / pace) : grid.days[next]!;
    const out = Math.min(1, Math.max(0, (beyond(before) + beyond(at)) / 2 / WORLD_OUTSKIRTS));
    const street = Math.min(road, WORLD_STREET_DAYS_PER_CELL);
    const took = (street + (road - street) * out) * Math.hypot(at.x - before.x, at.y - before.y);
    if (days + took > most) {
      const part = Math.max(0, (most - days) / took);
      at = { x: before.x + (at.x - before.x) * part, y: before.y + (at.y - before.y) * part };
      cut = true;
    }
    days = Math.min(most, days + took);
    const stood = cut ? cellOf(grid, at) : next;
    if (stood !== cell) cells.push(stood);
    cell = stood;
    before = at;
    if (cut) break;
  }
  return { cells, days, at: before, cut };
}
