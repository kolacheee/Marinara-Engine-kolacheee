// A setting's battlefields: the kinds of place its fights happen in, in its own words,
// each laid out on a tactical board like one of the engine's sixteen (so the generated terrain and the
// weather still know what a "rooftop" or a "teahouse" is), and its words for the six kinds of tile. The
// model picks a scene by the setting's word; the engine reads the battlefield it is like.
import { gameWorldKitFromMetadata, type WorldKit } from "../../schemas/world-kit.schema.js";
import {
  TACTICAL_ENVIRONMENTS,
  TACTICAL_TERRAINS,
  type TacticalEnvironment,
  type TacticalTerrain,
} from "../tactical-combat/environments.js";

export interface WorldBattlefields {
  scenes: Array<{ label: string; like: TacticalEnvironment }>;
  tiles: Record<TacticalTerrain, string>;
}

/** The engine's own tile words. */
const TILE_WORDS: Record<TacticalTerrain, string> = {
  plains: "Plains",
  forest: "Forest",
  mountain: "Mountain",
  ruin: "Ruins",
  water: "Water",
  wall: "Wall",
};

/** The engine's own sixteen, each as itself (its id), and the engine's tile words. */
export const WORLD_DEFAULT_BATTLEFIELDS: WorldBattlefields = Object.freeze({
  scenes: Object.freeze(
    // Each named by its own id, so a game without a kit is asked exactly what it always was.
    TACTICAL_ENVIRONMENTS.map((like) => Object.freeze({ label: like, like })),
  ) as WorldBattlefields["scenes"],
  tiles: Object.freeze({ ...TILE_WORDS }),
}) as WorldBattlefields;

/** A game's battlefields: its kit's scenes and tile words (each falling back to the engine's), or the engine's. */
export function worldBattlefields(kit: WorldKit | null | undefined): WorldBattlefields {
  if (!kit?.scenes && !kit?.tiles) return WORLD_DEFAULT_BATTLEFIELDS;
  return {
    scenes: kit.scenes ?? WORLD_DEFAULT_BATTLEFIELDS.scenes,
    tiles: Object.fromEntries(
      TACTICAL_TERRAINS.map((terrain) => [terrain, kit.tiles?.[terrain]?.trim() || TILE_WORDS[terrain]]),
    ) as Record<TacticalTerrain, string>,
  };
}

/** A game's own battlefields from its stored kit, or undefined when the kit names none. */
export function gameWorldBattlefields(
  metadata: Record<string, unknown> | null | undefined,
): WorldBattlefields | undefined {
  const kit = gameWorldKitFromMetadata(metadata);
  return kit?.scenes || kit?.tiles ? worldBattlefields(kit) : undefined;
}

/** The battlefield a scene word is laid out like: a setting scene by its label (any case), or one of the
 *  engine's sixteen by name. Undefined for a word that is neither. */
export function worldSceneLike(
  fields: WorldBattlefields,
  word: string | null | undefined,
): TacticalEnvironment | undefined {
  const key = word?.trim().toLowerCase();
  if (!key) return undefined;
  const scene = fields.scenes.find((each) => each.label.trim().toLowerCase() === key);
  if (scene) return scene.like;
  return TACTICAL_ENVIRONMENTS.find((each) => each === key);
}

/** The engine's battlefields a place's own words say it is, first match first: a cistern or a crypt is a
 *  dungeon, an arena or a keep a castle, a hall or a tavern a mansion. Never the open ground. */
const PLACE_WORDS: ReadonlyArray<readonly [TacticalEnvironment, RegExp]> = [
  ["cave", /\b(caves?|caverns?|grottos?|grottoes|mineshafts?|mines)\b/u],
  [
    "dungeon",
    /\b(underground|subterranean|cisterns?|sewers?|tunnels?|crypts?|catacombs?|tombs?|vaults?|cellars?|basements?|dungeons?|undercroft|oubliette|labyrinth|ossuary|mausoleum|prison|jail|bunker)\b/u,
  ],
  [
    "castle",
    /\b(arenas?|colosseum|coliseum|amphitheat(?:re|er)|fighting pits?|gladiator\w*|castles?|fortress(?:es)?|forts?|citadels?|battlements?|ramparts?|throne rooms?)\b/u,
  ],
  [
    "mansion",
    /\b(mansions?|manors?|halls?|taverns?|inns?|librar(?:y|ies)|temples?|chapels?|churche?s?|cathedrals?|shrines?|palaces?|palazz[oi]|ballrooms?|warehouses?|workshops?|forges?|foundry|foundries|chambers?|indoors?)\b/u,
  ],
  ["ruins", /\b(ruins?|ruined)\b/u],
  [
    "city",
    /\b(streets?|alleys?|alleyways?|markets?|plaza|piazza|campo|calle|town square|docks?|harbou?rs?|rooftops?|canals?|canalside|pavement|sidewalks?)\b/u,
  ],
  [
    "forest",
    /\b(forests?|logging|woods|woodlands?|groves?|thickets?|copses?|jungles?|(?:grey|gray|dark|black|green|wild|elder|thorn|silver|red|white|old|deep)wood)\b/u,
  ],
];

/** Words that say a place is in a town, whatever else is named beside it. */
const STREET =
  /\b(streets?|avenues?|alleys?|alleyways?|markets?|plazas?|squares?|docks?|harbou?rs?|rooftops?|sidewalks?|pavements?|city|town|downtown|parking|yards?|corners?|platforms?|stations?|malls?)\b/u;

/** The scenes a place under a roof or underground is laid out as. */
const ENCLOSED: ReadonlySet<TacticalEnvironment> = new Set(["cave", "dungeon", "castle", "mansion"]);

/** Words that say a place is open ground after all. */
const OPEN_GROUND =
  /\b(plains?|fields?|meadows?|grasslands?|prairies?|steppes?|outside|outdoors?|open air|open-air|roads?|roadsides?|highways?|hedges?|ditch(?:es)?)\b/u;

/** Words for the edge of a river or the sea. */
const WATERSIDE =
  /\b(river ?banks?|river'?s? edge|(?:muddy|gravel|grassy|reedy|near|far) banks?|banks? of the|riverside|riverfront|waterfronts?|waterside|shores?|shorelines?|beach(?:es)?|mud ?flats?|levees?|embankments?|towpaths?)\b/u;

/** Whether a place is told as the water's edge before any building beside it: "the muddy riverbank below the boat
 *  shed" (Sonnet Werewolf playtest, 2026-12-27: that fight stood on floorboards between desks). */
function atTheWater(description: string): boolean {
  const water = description.search(WATERSIDE);
  // ("the riverbank below the street" is the bank; "the street along the waterfront" is the street)
  const street = description.search(STREET);
  if (water < 0 || (street >= 0 && street < water)) return false;
  return PLACE_WORDS.every(([scene, words]) => {
    const roof = ENCLOSED.has(scene) ? description.search(words) : -1;
    return roof < 0 || water < roof;
  });
}

/** Rooms of any house. "The professor's lamplit study" was fought in a paved yard (Sonnet Call of Cthulhu playtest,
 *  2026-12-28). */
const ROOMS =
  /\b(study|parlou?rs?|(?:sitting|living|drawing|dining|bed|bath|class|court|ball|waiting|back|front|store|engine|locker|hotel|reading|operating) ?rooms?|bedchambers?|kitchens?|pantry|attics?|garrets?|lofts?|offices?|foyers?|lobby|lobbies|hallways?|corridors?|stairwells?|apartments?|galler(?:y|ies)|laborator(?:y|ies)|speakeasy|saloon|nightclub)\b/u;

/** Words for the ground right outside a building. */
const AT_THE_DOOR =
  /\b(outside (?:of )?(?:the|an?|its|their|his|her)(?! (?:rain|snow|wind|storm|window|night|world|air))|in front of (?:the|an?|its|their|his|her)|loading docks?|door ?steps?|front steps|stoop|porch|snow[- ]covered|snowy|(?:in|through|across) the (?:falling |deep |fresh )?snow)\b/u;

/** Whether a fight is told outside a building it names: "in the snow outside the warehouse's loading door" (three Sonnet
 *  V20 playtests to 2026-12-28 fought at a snowy door among bookshelves). */
function outsideABuilding(description: string): boolean {
  return AT_THE_DOOR.test(description) && !/\b(?:inside|indoors|within) /u.test(description);
}

/** Whether a place is told as a room before any street or open ground beside it: not "the alley behind the office". */
function inARoom(lower: string): boolean {
  const room = lower.search(ROOMS);
  return (
    room >= 0 &&
    [STREET, OPEN_GROUND, WATERSIDE].every((words) => {
      const out = lower.search(words);
      return out < 0 || room < out;
    })
  );
}

/** Words only a place in space has, and words that mean one in a setting with a ship among its scenes ("cargo bay",
 *  "hull": a fight there stood in a wood, laptop playtest, 2027-01-01). */
const IN_SPACE =
  /\b(space ?stations?|orbital|star ?ships?|space ?ships?|spacecraft|space ?walk(?:s|ing)?|airlocks?|(?:lunar|space) ?port)\b/u;
const ABOARD =
  /\b(stations?|ships?|shuttles?|freighters?|hull|decks?|bulkheads?|hangars?|cargo (?:bays?|holds?)|(?:docking|med|cargo|shuttle|drop|launch) ?(?:bays?|rings?)|engine rooms?|habitat rings?|cockpit|gantry|corridors?)\b/u;

/** The setting's own ship scene, where it has one. */
const shipScene = (fields: WorldBattlefields): string | undefined =>
  fields.scenes.find((scene) => scene.like === "spaceship" && scene.label !== scene.like)?.label;

/** The battlefield for a fight nobody named a scene for: what the place's own words say, else a deck in a setting of
 *  ships and stations. */
export function worldSceneTold(
  fields: WorldBattlefields,
  place: string | null | undefined,
): TacticalEnvironment | undefined {
  return (
    worldSceneLike(fields, worldSceneForPlace(fields, undefined, place)) ??
    (shipScene(fields) ? "spaceship" : undefined)
  );
}

/** The battlefield a place's own words name, or undefined when they name none. */
function placeWordsLike(text: string | null | undefined): TacticalEnvironment | undefined {
  const lower = text?.toLowerCase() ?? "";
  const roofed = PLACE_WORDS.find(([scene, words]) => ENCLOSED.has(scene) && words.test(lower));
  if (!roofed && inARoom(lower)) return "mansion";
  return lower ? PLACE_WORDS.find(([, words]) => words.test(lower))?.[0] : undefined;
}

/**
 * The scene a fight is laid out as, from the Game Master's scene word and the place it described. A setting's own scene
 * is kept as the setting says it; an engine scene is kept too, except the open plains where the place is plainly a
 * cistern, an arena or a hall. A word that is no scene at all is read for the place it names, then the description.
 * Undefined where neither says anything.
 */
export function worldSceneForPlace(
  fields: WorldBattlefields,
  word: string | null | undefined,
  description: string | null | undefined,
  /** Where the story last said the party is. */
  place?: string | null,
): string | undefined {
  const key = word?.trim() ?? "";
  const like = worldSceneLike(fields, key);
  // A fight told on a riverbank stays there when its setup only speaks of the bridge or the street above (Sonnet V20
  // playtest, 2026-12-27: "North Branch riverbank" was fought on a paved square, then in a wood).
  const bank =
    (like === undefined || like === "city" || like === "forest" || like === "plains") &&
    atTheWater(`${place ?? ""}`.toLowerCase()) &&
    !ENCLOSED.has(placeWordsLike(description) ?? "plains");
  if (
    bank ||
    WATERSIDE.test(key.toLowerCase()) ||
    ((like === undefined || like === "city" || ENCLOSED.has(like)) && atTheWater(`${description ?? ""}`.toLowerCase()))
  ) {
    return like === "water" ? key : (fields.scenes.find((scene) => scene.like === "water")?.label ?? "water");
  }
  const about = `${description ?? ""}`.toLowerCase();
  if (
    (like === undefined || like === "city" || like === "mansion") &&
    outsideABuilding(about) &&
    (placeWordsLike(about) ?? "mansion") === "mansion"
  )
    return like === "city" ? key : (fields.scenes.find((scene) => scene.like === "city")?.label ?? "city");
  const named = placeWordsLike(key) ?? placeWordsLike(description);
  if ((like === undefined || like === "plains") && (!named || named === "mansion")) {
    const ship = shipScene(fields);
    const words = `${key} ${about} ${place ?? ""}`.toLowerCase();
    if (IN_SPACE.test(words) || (ship && ABOARD.test(words))) return ship ?? "spaceship";
  }
  if (like === undefined) return named ?? (key || undefined);
  const setting = fields.scenes.find((scene) => scene.label.trim().toLowerCase() === key.toLowerCase());
  if (setting && setting.label !== setting.like) {
    // A setting's street said of a place whose own words are of woods or of rooms, with no street among them, is that
    // place (a GURPS playtest, 2026-12-27: a logging lane was fought on a town square).
    const words = `${description ?? ""}`.toLowerCase();
    const said = placeWordsLike(words);
    if (setting.like !== "city" || !said || said === "ruins" || STREET.test(words)) return key;
    return fields.scenes.find((scene) => scene.like === said)?.label ?? said;
  }
  if (like !== "plains" || !named || !ENCLOSED.has(named)) return key;
  // Plains said of a place that is open ground too ("the field below the castle") stay plains.
  return OPEN_GROUND.test(`${description ?? ""}`.toLowerCase()) ? key : named;
}
