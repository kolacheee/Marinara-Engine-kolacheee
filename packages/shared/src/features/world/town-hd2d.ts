// ──────────────────────────────────────────────
// HD-2D towns (fork): which games open a settlement as the walkable 3D town, and the town generator's
// spec for a settlement, read from the world: its size on the kit's ladder, its prosperity, the water and
// hills round it, what it lives by, and on the real Earth the year and region. Pure: the same world
// gives the same spec, so the same town, on every visit and every computer.
//
// The town generator (the client's hd2d library) knows one culture grammar so far, the Latin European
// one; other families' games use it too until their own kits exist (the 2D town was retired 2026-12-17).
//
// The 3D town is the look and the streets. The Engine's own town (town.ts) stays what the Game Master
// is told: its named places, hall, workplaces, homes and people are put on fitting 3D buildings by the
// client, and a walk through a door is told as a visit, as before. A building the world never named is
// told by the words the client gives it (a spot visit).
// ──────────────────────────────────────────────
import { z } from "zod";
import { worldTerrainEntries, type WorldPlace, type WorldProsperity } from "./compile.js";
import type { WorldTownChronicle } from "./chronicle.js";
import { WORLD_TOWN_HOUSES } from "./edits.js";
import type { GameWorld } from "./game-world.js";
import { worldKitArtFamily } from "./art-family.js";
import { worldCityQuarters, worldEarthFold } from "./real-cities.js";
import { worldCityLayout, worldCityPlan, worldCityQuarterIn } from "./real-city-plans.js";

/** The families whose own culture grammar the town generator has (their towns look as they should). */
export const WORLD_HD2D_FAMILIES: ReadonlySet<string> = new Set(["fantasy"]);

/** Whether a game's settlements open as HD-2D towns: every game's, since the 2D town was retired (the owner,
 *  2026-12-17). Families without a grammar of their own use the fantasy one until their kits exist. */
export function worldTownHd2d(game: GameWorld | null | undefined): boolean {
  return !!game;
}

/** Whether a game's settlements on the 3D Overworld are laid out by their town's plan: only the families whose
 *  grammar the generator has (a modern city keeps the Overworld's own modern look rather than a medieval plan). */
export function worldTownHd2dPlanned(game: GameWorld | null | undefined): boolean {
  const family = game ? worldKitArtFamily(game.kit) : undefined;
  return !!family && WORLD_HD2D_FAMILIES.has(family);
}

/** The most people the generator draws a city for: past it one takes too long to make and to cross. */
export const WORLD_TOWN_HD2D_CITY_MAX = 120000;
/** Families whose cities are of an industrial age or later: twice the size for the same rank. */
const GREAT_CITIES: ReadonlySet<string> = new Set(["modern", "jazz_age", "scifi"]);

/** The town generator's spec (gen2: towns of rank 0-2, cities by population). */
export interface WorldTownHd2dSpec {
  /** The settlement's own seed (the world's seed and the settlement's id). */
  seed: number;
  /** 0 village, 1 town, 2 walled town; a city has cpop instead and rank 2. */
  rank: 0 | 1 | 2;
  /** A city's people (5,000 to WORLD_TOWN_HD2D_CITY_MAX); 0 for a town. */
  cpop: number;
  basis: "market" | "road" | "bridge" | "port" | "fishing" | "mining";
  /** A city's site. */
  csite: "river" | "coast" | "plain" | "lake";
  ground: "hill" | "flat";
  planted: boolean;
  /** The year the city stands in (the Dissolution and the exchange are gated by it). */
  cyear: number;
  /** Status flags a city takes from the world (bishop, port, university=0 ...). */
  cflags: string;
  /** The culture grammar's region: England, or the Low Countries. */
  region: "en" | "lc";
  /** A chief trade the town lives by, when its tags say one. */
  trade: "" | "cloth" | "tanning";
  /** On a lake's shore, not the sea's: jetties and boats, no quays or tide. */
  lake?: boolean;
  /** A city of our own day or later (no walls, no convents): on a street grid, or grown round an old middle. */
  plan?: "grid" | "grown";
  /** The real city it is, when its shore, quarters and landmarks are listed (real-city-plans.ts). */
  city?: string;
  /** Walls or none, as its maker says; left out, by its rank and its setting. */
  walled?: boolean;
  /** What its houses are built of, a fair on its square all year, and whether it stands on posts over water: as its
   *  maker says. */
  houses?: (typeof WORLD_TOWN_HOUSES)[number];
  fair?: boolean;
  stilts?: boolean;
  /** A light on the shore: a lighthouse village, a headland or a harbour with a beacon. */
  lighthouse?: boolean;
  /** Nobody's houses at all: a circus or a fair on its field, or a camp of tents. */
  camp?: "circus" | "camp";
}

/** Whether a settlement is a circus or a camp, by its name or the first words its maker says of it. A circus described in a
 *  muddy field was a brick street (Sonnet builder playtest, 2027-01-02). */
export function worldCampOf(name: string, note = ""): WorldTownHd2dSpec["camp"] {
  const says = (kind: string) =>
    new RegExp(`(?:^|[^\\p{L}])(?:${kind})(?![\\p{L}])`, "iu").test(name) ||
    new RegExp(`^(?:an?|the|this|our)\\s+(?:[\\p{L}'’-]+\\s+){0,4}(?:${kind})(?![\\p{L}])`, "iu").test(note.trim());
  if (says("circus|cirque|zirkus|circo|fairground|funfair|carnival (?:camp|ground)s?|travell?ing (?:show|carnival)"))
    return "circus";
  return says(
    "encampment|tent (?:city|camp|town|village)|(?:war|army|military|nomads?['’]?|refugee|caravan|bandit|siege) camp",
  )
    ? "camp"
    : undefined;
}

/** What a place inside a settlement is when it has no walls of its own: a big top, a tent, a wagon people live in, a booth. */
export function worldTentKind(name: string): "bigtop" | "tent" | "wagon" | "booth" | undefined {
  const said = name.trim();
  if (/\bbig[ -]?top\b|\bcircus (?:tent|ring)\b/iu.test(said)) return "bigtop";
  if (/\b(?:tents?|marquee|yurts?|tipis?|teepees?|wigwams?)$/iu.test(said)) return "tent";
  if (/\b(?:(?:living|painted|gypsy|circus|show|travell?ing) wagons?|caravans?|vardos?|wagons)$/iu.test(said))
    return "wagon";
  return /\b(?:booths?|kiosk)$/iu.test(said) ? "booth" : undefined;
}

const hash = (text: string) => [...text].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7);

/** The most cells a lake covers on the world map; a bigger body of water, or one reaching the map's edge, is sea. */
const WORLD_LAKE_MAX_CELLS = 80;

/** The kinds of ground round a settlement, within `reach` cells: water, hills, and how much river. */
function groundAround(game: GameWorld, place: WorldPlace, reach: number) {
  const { world } = game;
  const kinds = new Map(worldTerrainEntries(game.kit).map((entry) => [entry.id, entry.kind]));
  // A small water body closed off from the map's edge is a lake, whatever the kit calls its water (worldgen
  // shares small closed bodies out as lakes, compile.ts).
  const isWater = (x: number, y: number) => {
    const id = world.terrain[parseInt(world.ground[y * world.width + x] ?? "0", 36)] ?? "";
    return kinds.get(id) === "water" || /sea|ocean|lake|water/.test(id);
  };
  const lakeOf = new Map<number, boolean>();
  const inLake = (x0: number, y0: number) => {
    const start = y0 * world.width + x0;
    if (lakeOf.has(start)) return lakeOf.get(start)!;
    const part = [start];
    const seen = new Set(part);
    let edge = false;
    for (let i = 0; i < part.length && part.length <= WORLD_LAKE_MAX_CELLS; i++) {
      const [x, y] = [part[i]! % world.width, Math.floor(part[i]! / world.width)];
      if (x === 0 || y === 0 || x === world.width - 1 || y === world.height - 1) edge = true;
      for (const [dx, dy] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ] as const) {
        const [nx, ny] = [x + dx, y + dy];
        const at = ny * world.width + nx;
        if (nx < 0 || ny < 0 || nx >= world.width || ny >= world.height || seen.has(at) || !isWater(nx, ny)) continue;
        seen.add(at);
        part.push(at);
      }
    }
    const lake = !edge && part.length <= WORLD_LAKE_MAX_CELLS;
    for (const cell of part) lakeOf.set(cell, lake);
    return lake;
  };
  let water = 0;
  let lake = 0;
  let hills = 0;
  let cells = 0;
  for (let y = place.at.y - reach; y <= place.at.y + reach; y++)
    for (let x = place.at.x - reach; x <= place.at.x + reach; x++) {
      if (x < 0 || y < 0 || x >= world.width || y >= world.height) continue;
      const id = world.terrain[parseInt(world.ground[y * world.width + x] ?? "0", 36)] ?? "";
      cells++;
      if (kinds.get(id) === "water" || /sea|ocean|lake|water/.test(id)) {
        water++;
        if (/lake|pond|loch|mere|lagoon/.test(id) || inLake(x, y)) lake++;
      }
      if (/hill|mountain|highland|ridge/.test(id)) hills++;
    }
  let river = 0;
  for (const each of world.rivers ?? [])
    each.path.forEach((cell, index) => {
      const [x, y] = [cell % world.width, Math.floor(cell / world.width)];
      if (Math.max(Math.abs(x - place.at.x), Math.abs(y - place.at.y)) <= 1)
        river = Math.max(river, each.width[index] ?? 1);
    });
  const harbour = (world.resources ?? []).some(
    (each) =>
      each.kind === "harbor" && Math.max(Math.abs(each.at.x - place.at.x), Math.abs(each.at.y - place.at.y)) <= 2,
  );
  // Fresh water: most of the water round it is a lake's.
  return {
    water: cells ? water / cells : 0,
    lake: water > 0 && lake * 2 > water,
    hills: cells ? hills / cells : 0,
    river,
    harbour,
  };
}

/** The settlement's spec for the town generator, or null for a place that is not a settlement. */
export function worldTownHd2dSpec(
  game: GameWorld,
  settlementId: string,
  prosperityNow?: WorldProsperity,
  district?: string,
): WorldTownHd2dSpec | null {
  return townParts(game, settlementId, prosperityNow, district)?.spec ?? null;
}

/** A giant city's districts, each walked as a town of its own (the owner, 2027-01-01: "Giant cities ought to be split
 *  into quarters/districts"): Los Angeles is Downtown, Hollywood, Santa Monica and the rest, not one town. The first is
 *  where the party arrives unless the story starts in another. Empty for a place walked whole. */
export function worldTownDistricts(
  game: GameWorld,
  settlementId: string,
): { list: WorldTownDistrict[]; start: string } {
  const parts = townParts(game, settlementId);
  return { list: parts?.districts ?? [], start: parts?.start ?? "" };
}

function townParts(
  game: GameWorld,
  settlementId: string,
  prosperityNow?: WorldProsperity,
  districtAsked?: string,
): { spec: WorldTownHd2dSpec; districts: WorldTownDistrict[]; start: string } | null {
  const place = game.world.places.find((each) => each.id === settlementId);
  if (!place || place.rank === undefined) return null;
  const tags = place.tags.join(" ").toLowerCase();
  const top = Math.max(1, game.kit.sizes.length - 1);
  // Where the settlement sits on the kit's ladder, 0 (the smallest) to 1 (the biggest).
  const step = Math.min(1, Math.max(0, place.rank / top));
  const prosperity = prosperityNow ?? place.prosperity ?? "modest";
  const around = groundAround(game, place, 1);
  const coast =
    around.water >= 0.12 ||
    around.harbour ||
    /port|harbo|coast|fishing|dock|wharf|wharves|\bquays?\b|\bpiers?\b|waterfront/.test(tags);
  const river = around.river > 0 || /river|bridge|ford/.test(tags);
  // The ladder: hamlets and villages are villages, towns towns (walled when thriving or a fort), cities
  // ten to twenty thousand by prosperity, the capital forty thousand (twenty when struggling, eighty when
  // thriving), all twice that in an industrial age; a real city has the people counted in it that year.
  let rank: 0 | 1 | 2 = 0;
  let cpop = 0;
  let people = 0;
  const family = worldKitArtFamily(game.kit) ?? "";
  // (a kit whose biggest settlement is a market town has no cities, unless its maker makes one of it)
  const town = /\b(?:town|village|hamlet)\b/iu.test(game.kit.sizes[place.rank]?.label ?? "");
  const made = game.edits?.towns?.find((each) => each.settlement === settlementId)?.plan ?? {};
  if (made.size ? made.size !== "city" : town && step >= 0.7)
    rank =
      made.size === "village" ? 0 : prosperity === "thriving" || /wall|fort|castle|keep|garrison/.test(tags) ? 2 : 1;
  else if (made.size === "city" && step < 0.7) cpop = 10000;
  else if (step >= 0.95 && top >= 3)
    cpop = prosperity === "struggling" ? 20000 : prosperity === "thriving" ? 80000 : 40000;
  else if (step >= 0.7) cpop = prosperity === "thriving" ? 20000 : prosperity === "struggling" ? 5000 : 10000;
  else if (step >= 0.45) rank = prosperity === "thriving" || /wall|fort|castle|keep|garrison/.test(tags) ? 2 : 1;
  if (cpop) {
    rank = 2;
    const counted = game.brief.earth?.cities.find((city) => city.name === place.name)?.pop ?? 0;
    people = counted || cpop * (GREAT_CITIES.has(family) ? 2 : 1);
    cpop = Math.max(5000, Math.min(WORLD_TOWN_HD2D_CITY_MAX, Math.round(people / 1000) * 1000));
  }
  const basis: WorldTownHd2dSpec["basis"] =
    /mine|mining|ore|quarry/.test(tags) && !cpop
      ? "mining"
      : coast && rank === 0 && !cpop
        ? "fishing"
        : coast
          ? "port"
          : river
            ? "bridge"
            : /crossroad|road|waystation|toll/.test(tags)
              ? "road"
              : "market";
  const earth = game.brief.earth;
  // A city of our own day: laid out as its country lays them out, and a listed one as it really lies.
  const plan = GREAT_CITIES.has(family) ? worldCityLayout(place.name, earth?.country) : undefined;
  const real = plan && cpop && earth ? worldCityPlan(place.name) : undefined;
  // The quarter the story begins in is the middle of the town the party walks (Sonnet Fate playtest, 2026-12-26: the
  // agency was in Galata, and the town was built around Sultanahmet).
  // Or the start is a quarter written as a place of its own (Sonnet GURPS playtest: the office was in Lakeview, and the
  // town lay round the Loop, far from the trains its story named).
  const begins = real && game.brief.places.find((each) => each.start);
  const inside = begins && (begins.parent ?? place.name).toLowerCase() === place.name.toLowerCase();
  const quarter = !begins
    ? undefined
    : begins.name === place.name
      ? worldCityQuarterIn(place.name, `${begins.note ?? ""}. ${game.brief.premise}`)
      : inside
        ? worldCityQuarterIn(place.name, `${begins.name}. ${begins.note ?? ""}. ${game.brief.premise}`)
        : undefined;
  // A giant city is walked a district at a time, each a town of its own size
  const districts =
    // (a world of only its maker's own has no districts nobody wrote; a real city's are real)
    GREAT_CITIES.has(family) && people > WORLD_TOWN_DISTRICT_FROM && (real || !game.edits?.onlyMade)
      ? districtsOf(game, place, people, family, real, quarter)
      : [];
  const start = districts.length
    ? ((quarter && districts.find((each) => each.key === quarter)?.key) ?? districts[0]!.key)
    : "";
  const district = districts.length
    ? (districts.find((each) => each.key === districtAsked) ?? districts.find((each) => each.key === start)!)
    : undefined;
  if (district)
    cpop = Math.max(20000, Math.min(WORLD_TOWN_DISTRICT_PEOPLE, Math.round(people / districts.length / 1000) * 1000));
  const year =
    plan && cpop
      ? Math.max(1900, earth?.year ?? (family === "jazz_age" ? 1925 : 2000))
      : earth?.year !== undefined
        ? Math.min(1600, Math.max(1100, earth.year))
        : 1500;
  const area = (earth?.area ?? "").toLowerCase();
  const region: WorldTownHd2dSpec["region"] =
    /netherland|holland|flanders|belgi|brabant|low countr|antwerp|bruges|ghent/.test(area) ? "lc" : "en";
  const draw = place.drawn ?? { seed: game.seed, id: place.id };
  const cityAs = real
    ? [worldEarthFold(place.name), ...(district?.quarter ? [district.quarter] : !district && quarter ? [quarter] : [])]
        .join("/")
        .slice(0, 40)
    : "";
  // a district stands where its quarter does: Santa Monica on the sea, Hollywood away from the river and the port
  const here = real && district?.quarter ? (worldCityPlan(cityAs) ?? real) : real;
  const wet = district?.quarter && here ? here.site === "coast" || here.site === "lake" : coast;
  // What its maker says of it goes before what the world does; a harbour still needs water.
  const flags = [
    // a district has the real city's cathedral where it stands, not one in every district
    (made.cathedral ??
    (district && here
      ? here.marks.some(
          (each) =>
            !each.far && Math.hypot(each.x, each.y) <= 1.5 && /cathedral|minster|duomo|basilica/i.test(each.name),
        )
      : /cathedral|bishop|see\b|holy city|temple city/.test(tags) ||
        (cpop >= 20000 &&
          hash(`${place.drawn?.id ?? place.id}${district?.quarter ? `|${district.quarter}` : ""}`) % 3 === 0)))
      ? "bishop"
      : "",
    coast && wet ? "port" : "",
    (made.university ?? /universit|college|academy|scholar/.test(tags)) ? "university" : "university=0",
  ].filter(Boolean);
  const spec: WorldTownHd2dSpec = {
    seed:
      district && district.key !== districts[0]!.key
        ? (hash(`${draw.seed}|${draw.id}|${district.key}`) % 99991) + 1
        : (made.draw ?? (hash(`${draw.seed}|${draw.id}`) % 99991) + 1),
    rank,
    cpop,
    basis:
      made.basis && (coast || !/port|fishing/.test(made.basis))
        ? made.basis
        : wet || !/port|fishing/.test(basis)
          ? basis
          : here?.site === "river"
            ? "bridge"
            : "market",
    csite: here?.site ?? (coast ? (around.lake ? "lake" : "coast") : river ? "river" : "plain"),
    ground: made.ground ?? (around.hills >= 0.2 || /hill|mountain|highland|crag/.test(tags) ? "hill" : "flat"),
    planted: made.planted ?? (plan === "grid" || /planted|new town|bastide|founded|colony/.test(tags)),
    cyear: year,
    cflags: flags.join(","),
    region,
    trade:
      made.trade ??
      (/cloth|wool|weav|dye|textile/.test(tags) ? "cloth" : /tann|leather|hide/.test(tags) ? "tanning" : ""),
    ...((here ? here.site === "lake" : coast && around.lake) ? { lake: true } : {}),
    ...(plan && cpop ? { plan } : {}),
    ...(real ? { city: cityAs } : {}),
    // (no walls nobody made around a cozy place or in a world of only its maker's own)
    ...(cpop
      ? {}
      : made.walled !== undefined
        ? { walled: made.walled }
        : (game.edits?.onlyMade || game.edits?.cozy) && !/wall|fort|castle|garrison/.test(tags)
          ? { walled: false }
          : {}),
    ...(made.houses ? { houses: made.houses } : {}),
    ...(made.fair ? { fair: true } : {}),
    ...(made.stilts && !cpop ? { stilts: true, ground: "flat" as const } : {}),
    // (Pixelforge playtest, 2026-12-31: the lighthouse village Linnet Head had no lighthouse)
    ...(coast &&
    !cpop &&
    !around.lake &&
    (/light-?house|beacon|\blight\b/.test(`${tags} ${place.note ?? ""}`.toLowerCase()) ||
      /\b(?:head|point|ness)$/iu.test(place.name.trim()))
      ? { lighthouse: true }
      : {}),
    ...(!cpop && rank === 0 && family !== "scifi" && worldCampOf(place.name, place.note)
      ? { camp: worldCampOf(place.name, place.note), walled: false }
      : {}),
  };
  return { spec, districts, start };
}

/** A city of more people than this is walked in districts. */
export const WORLD_TOWN_DISTRICT_FROM = 60000;
/** The most people a district is drawn for, so each is a town one can cross on foot. */
export const WORLD_TOWN_DISTRICT_PEOPLE = 60000;
/** The most districts a city has. */
export const WORLD_TOWN_DISTRICTS_MAX = 8;
/** One district of a giant city: its key (kept with the party's place), its name, and the real quarter it is. */
export interface WorldTownDistrict {
  key: string;
  name: string;
  quarter?: string;
}

/** District names for a made-up city, by family: a city of our day or the last century, or of the future. */
const DISTRICT_NAMES: Record<string, string[]> = {
  modern: [
    "Downtown",
    "Old Town",
    "Riverside",
    "Northside",
    "East End",
    "West End",
    "Midtown",
    "University District",
    "Harbourside",
    "Hillcrest",
  ],
  jazz_age: [
    "Downtown",
    "Old Town",
    "the Docks",
    "North End",
    "West End",
    "Uptown",
    "Riverside",
    "the Flats",
    "Market Ward",
    "Hill Ward",
  ],
  scifi: [
    "the Core",
    "Upper Spire",
    "the Stacks",
    "Docklands",
    "Neon Row",
    "Old Colony",
    "Foundry Ward",
    "Skyport",
    "Hab Ring",
    "the Undercity",
  ],
};

function districtsOf(
  game: GameWorld,
  place: WorldPlace,
  people: number,
  family: string,
  real: ReturnType<typeof worldCityPlan> | undefined,
  begins?: string,
): WorldTownDistrict[] {
  const n = Math.max(2, Math.min(WORLD_TOWN_DISTRICTS_MAX, Math.ceil(people / WORLD_TOWN_DISTRICT_PEOPLE)));
  if (real && real.quarters.length >= 2) {
    // the real quarters, the best known first, each far enough from the ones taken to be a town of its own
    const near = [...real.quarters].sort((a, b) => Math.hypot(a.x, a.y) - Math.hypot(b.x, b.y))[0]!;
    const taken = [near];
    // the quarter the story begins in is one of them
    const first = begins ? real.quarters.find((each) => worldEarthFold(each.name) === begins) : undefined;
    if (first && first !== near) taken.push(first);
    // the best known first (real-cities.ts lists them so), each at least three kilometres from the others taken
    const known = worldCityQuarters(place.name) ?? [];
    const rankOf = (name: string) => {
      const i = known.indexOf(name);
      return i < 0 ? known.length : i;
    };
    for (const each of [...real.quarters].sort((a, b) => rankOf(a.name) - rankOf(b.name))) {
      if (taken.length >= n) break;
      if (taken.includes(each) || taken.some((one) => Math.hypot(one.x - each.x, one.y - each.y) < 3)) continue;
      taken.push(each);
    }
    // the middle district is the city round its own middle, the others round their quarters
    return taken.map((each, i) => ({
      key: worldEarthFold(each.name),
      name: each.name,
      ...(i ? { quarter: worldEarthFold(each.name) } : {}),
    }));
  }
  const names = DISTRICT_NAMES[family] ?? DISTRICT_NAMES.modern!;
  const turn = hash(`${game.seed}|${place.id}`) % names.length;
  const list = [names[0]!, ...names.slice(1).map((_, i) => names[1 + ((i + turn) % (names.length - 1))]!)];
  return list.slice(0, n).map((name, i) => ({ key: `d${i + 1}`, name }));
}

// ── Where the party stands in the 3D town, kept with the game ──

/** The party's spot in a settlement's 3D town: the town map it is on and where on it. */
export const worldTownHd2dSpotSchema = z
  .object({
    settlementId: z.string().min(1).max(16),
    /** The district of a giant city it is in (worldTownDistricts), when the city is walked in districts. */
    district: z.string().min(1).max(40).optional(),
    /** The town map (row * maps across + column), -1 the town's own start. */
    c: z.number().int().min(-1).max(4096),
    x: z.number().min(-64).max(128),
    y: z.number().min(-64).max(128),
    /** The door key of the building the party is inside, so a save made indoors loads indoors. */
    in: z.string().min(1).max(80).optional(),
  })
  .strict();
export type WorldTownHd2dSpot = z.infer<typeof worldTownHd2dSpotSchema>;

/** The spots kept, one a settlement (the latest few). */
export const WORLD_TOWN_HD2D_SPOTS_MAX = 24;
export function worldTownHd2dSpotsFromMetadata(
  metadata: Record<string, unknown> | null | undefined,
): WorldTownHd2dSpot[] {
  const raw = metadata?.gameTownHd2dSpots;
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((each) => {
    const parsed = worldTownHd2dSpotSchema.safeParse(each);
    return parsed.success ? [parsed.data] : [];
  });
}

/** The spots with one settlement's put first (the oldest dropped past the limit). */
export function worldTownHd2dSpotsWith(spots: WorldTownHd2dSpot[], spot: WorldTownHd2dSpot): WorldTownHd2dSpot[] {
  return [spot, ...spots.filter((each) => each.settlementId !== spot.settlementId)].slice(0, WORLD_TOWN_HD2D_SPOTS_MAX);
}

/** The district of each giant city the party was last in, by settlement. */
export function worldTownDistrictsFromMetadata(
  metadata: Record<string, unknown> | null | undefined,
): Record<string, string> {
  const raw = metadata?.gameTownDistricts;
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  return Object.fromEntries(
    Object.entries(raw as Record<string, unknown>)
      .filter((each): each is [string, string] => typeof each[1] === "string" && each[1].length <= 40)
      .slice(0, 64),
  );
}
/** The district the party is in at a settlement: the one it last went to, else where the city is entered ("" for a
 *  place walked whole). */
export function worldTownDistrictNow(
  game: GameWorld,
  settlementId: string,
  metadata: Record<string, unknown> | null | undefined,
): string {
  const { list, start } = worldTownDistricts(game, settlementId);
  if (!list.length) return "";
  const last = worldTownDistrictsFromMetadata(metadata)[settlementId];
  return last && list.some((each) => each.key === last) ? last : start;
}

// ── The town as the Game Master is told it (the 3D town's own landmarks and quarters) ──

export const worldTownHd2dBriefSchema = z
  .object({
    settlementId: z.string().min(1).max(16),
    /** The district of a giant city it is in (worldTownDistricts), when the city is walked in districts. */
    district: z.string().min(1).max(40).optional(),
    text: z.string().min(1).max(1500),
  })
  .strict();
export type WorldTownHd2dBrief = z.infer<typeof worldTownHd2dBriefSchema>;

export function worldTownHd2dBriefFromMetadata(
  metadata: Record<string, unknown> | null | undefined,
): WorldTownHd2dBrief | null {
  const parsed = worldTownHd2dBriefSchema.safeParse(metadata?.gameTownHd2dBrief);
  return parsed.success ? parsed.data : null;
}

/** What the Game Master is told of the 3D town the party is in, once it is there; `hours`: what its people are at now (worldTownHoursText). */
export function worldTownHd2dBriefText(
  brief: WorldTownHd2dBrief,
  settlementName: string,
  hours?: string,
  abandoned?: boolean,
): string {
  // (Sonnet builder playtest, 2027-01-01: a looted town was told and drawn as a busy market)
  if (abandoned)
    return `<town_layout>\nThe party is in ${settlementName}, which is abandoned. It was once this: ${brief.text}\nNobody lives here now. Houses are burned or empty, no shop is open, and nobody is in the streets but those the story names and whoever or whatever hides here.\n</town_layout>`;
  return `<town_layout>\nThe party is in ${settlementName}, walking its streets. ${brief.text}\n${hours ? `${hours}\n` : ""}Use these streets, quarters and landmarks when the party moves about the town.\n</town_layout>`;
}

// ── The town as first seen, kept with the game (the chronicle draws over it, never moves its streets) ──

export const worldTownHd2dSpecSchema = z
  .object({
    seed: z.number().int().min(1).max(99991),
    rank: z.union([z.literal(0), z.literal(1), z.literal(2)]),
    cpop: z.number().int().min(0).max(WORLD_TOWN_HD2D_CITY_MAX),
    basis: z.enum(["market", "road", "bridge", "port", "fishing", "mining"]),
    csite: z.enum(["river", "coast", "plain", "lake"]),
    ground: z.enum(["hill", "flat"]),
    planted: z.boolean(),
    cyear: z.number().int().min(1100).max(9999),
    cflags: z.string().max(200),
    region: z.enum(["en", "lc"]),
    trade: z.enum(["", "cloth", "tanning"]),
    lake: z.boolean().optional(),
    plan: z.enum(["grid", "grown"]).optional(),
    city: z.string().max(40).optional(),
    walled: z.boolean().optional(),
    houses: z.enum(WORLD_TOWN_HOUSES).optional(),
    fair: z.boolean().optional(),
    stilts: z.boolean().optional(),
    lighthouse: z.boolean().optional(),
    camp: z.enum(["circus", "camp"]).optional(),
  })
  .strict();

export const worldTownHd2dKeptSchema = z
  .object({
    settlementId: z.string().min(1).max(16),
    district: z.string().min(1).max(40).optional(),
    spec: worldTownHd2dSpecSchema,
  })
  .strict();
export type WorldTownHd2dKept = z.infer<typeof worldTownHd2dKeptSchema>;

/** The towns kept as first seen: every settlement the party has walked (a long game's worth). */
export const WORLD_TOWN_HD2D_KEPT_MAX = 400;
export function worldTownHd2dKeptFromMetadata(
  metadata: Record<string, unknown> | null | undefined,
): WorldTownHd2dKept[] {
  const raw = metadata?.gameTownHd2dKept;
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((each) => {
    const parsed = worldTownHd2dKeptSchema.safeParse(each);
    return parsed.success ? [parsed.data] : [];
  });
}
/** The kept towns with one more; a town already kept stays as it was first seen. */
export function worldTownHd2dKeptWith(kept: WorldTownHd2dKept[], town: WorldTownHd2dKept): WorldTownHd2dKept[] {
  if (kept.some((each) => each.settlementId === town.settlementId && each.district === town.district)) return kept;
  return [...kept, town].slice(-WORLD_TOWN_HD2D_KEPT_MAX);
}

/** What the 3D town draws of its chronicle: shares of houses empty and plots burned, the refugees and their
 *  camp, the burial ground and memorial, how its market is doing. */
export interface WorldTownHd2dChronicle {
  empty: number;
  ruined: number;
  lost: number;
  refugees: number;
  camp: boolean;
  burialGround: boolean;
  memorial: boolean;
  prosperity: WorldProsperity;
}
export function worldTownHd2dChronicle(
  chronicle: WorldTownChronicle | null,
  prosperity: WorldProsperity,
): WorldTownHd2dChronicle {
  return {
    empty: chronicle?.empty ?? 0,
    ruined: chronicle?.ruined ?? 0,
    lost: chronicle?.lost ?? 0,
    refugees: chronicle?.refugees ?? 0,
    camp: chronicle?.camp ?? false,
    burialGround: chronicle?.burialGround ?? false,
    memorial: chronicle?.memorial ?? false,
    prosperity,
  };
}
