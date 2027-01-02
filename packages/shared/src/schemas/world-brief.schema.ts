// A world's brief: what exists, written once by the model at setup in the setting kit's
// words, and read by the compile, which decides where everything is. Pixelforge's rule: the model says
// what exists, code says where. Bounded lists and the kit's own ids; a reference the kit does not have
// is dropped with a note rather than trusted.
import { worldCityPart } from "../features/world/real-cities.js";
import { z } from "zod";
import { promptSafeText } from "./prompt-safe-text.js";
import { WORLD_CHANGE_KINDS, WORLD_SCALES, type WorldKit } from "./world-kit.schema.js";
import { isOverusedName } from "../features/world/overused-names.js";
import { normalizeWeatherType } from "../features/combat-conditions.js";

export const WORLD_BRIEF_LIMITS = Object.freeze({
  places: 60,
  names: 160,
  cultures: 12,
  allNames: 400,
  groups: 24,
  peopleNames: 150,
  allPeopleNames: 1500,
  events: 30,
  peoples: 12,
  /** The setting's own human cultures, and its faiths. */
  folk: 12,
  faiths: 12,
  /** Places the setting holds outside nature: always winter, always night. */
  environments: 24,
  /** Feasts of the maker's own, over the year. */
  festivals: 40,
});
/** The kinds of non-human people a world has (generator 9), after folklore's: those who hide, bargain,
 *  tempt, trick, guard, devour, watch, or are older than everyone. */
export const WORLD_PEOPLE_ARCHETYPES = Object.freeze([
  "hidden",
  "bargainer",
  "tempter",
  "trickster",
  "warden",
  "devourer",
  "watcher",
  "elder",
] as const);
export const WORLD_PEOPLE_TEMPERS = Object.freeze(["malevolent", "untrustworthy", "aloof", "kindly"] as const);
/** How a culture puts a person's names together. */
export const WORLD_NAME_ORDERS = Object.freeze(["given-family", "family-given", "given"] as const);

const ref = z.string().max(40);
/** A place's or a group's name: something besides spaces, since a map or a tag has to name it. */
const placeName = promptSafeText(60).refine((value) => value.trim().length > 0, "A name needs more than spaces");

const briefPlace = z
  .object({
    name: placeName,
    /** One of the kit's layers. */
    layer: ref,
    /** The name of the place it lies in, one of this brief's places in an outer layer. */
    parent: placeName.optional(),
    /** One of the kit's sizes, for a place in the settlements layer. */
    size: ref.optional(),
    tags: z.array(ref).max(4).default([]),
    note: promptSafeText(240).optional(),
    /** Where the party starts. */
    start: z.literal(true).optional(),
    /** A settlement nobody lives in any more: it stands in ruins, with no shops and no people. */
    abandoned: z.boolean().optional(),
    /** The lore entries this place comes from (canon), when it was read from the player's lore. */
    lore: z.array(z.string().max(64)).max(20).optional(),
  })
  .strict();

const personName = promptSafeText(40);

/** One of the setting's named people as it describes them: looks, day, manner and wants, kin, other names, captivity. */
const briefPersonTold = z
  .object({
    name: promptSafeText(80),
    look: promptSafeText(300),
    /** Their trade or calling as the setting gives it, now or before ("biomedical scientist before the apocalypse"):
     *  the town gives them the room their trade needs (a scientist's lab) and the Game Master knows it. */
    job: promptSafeText(120).optional().catch(undefined),
    /** Their day as the setting tells or hints it ("up before dawn to pray; drinks at the Goose every night"):
     *  where the town finds them by the hour follows it (the owner, 2027-01-02). */
    habits: promptSafeText(200).optional().catch(undefined),
    /** How they carry themselves and speak, and what they want, would rather do or refuse ("hates guard duty, would
     *  rather scavenge"), as the setting gives it: the Game Master plays them by it (the owner, 2027-01-02). */
    manner: promptSafeText(200).optional().catch(undefined),
    wants: promptSafeText(200).optional().catch(undefined),
    /** What the setting says they hide ("secretly possessive"): told to the Game Master, never shown to the player. */
    secret: promptSafeText(200).optional().catch(undefined),
    /** Others of the setting's people they are bound to, and how ("Cobra": "older brother"). People only, never groups. */
    ties: z
      .array(z.object({ name: promptSafeText(80), how: promptSafeText(80) }).strict())
      .max(6)
      .optional()
      .catch(undefined),
    /** Their kin as the setting names them ("younger brother of Cobra"), told in place of a drawn household. */
    kin: promptSafeText(160).optional().catch(undefined),
    /** Other names the story may call them by ("Cobra", "Boss" for Marcus Ranta). */
    aka: z.array(promptSafeText(60)).max(4).optional().catch(undefined),
    /** Held captive, and where or by whom ("a prisoner in the Snake Pit"): kept there and never for hire. */
    held: promptSafeText(120).optional().catch(undefined),
    /** The setting says they look for work or would join a party: only then are they offered for hire. */
    hire: z.boolean().optional().catch(undefined),
  })
  .strict();

const briefGroup = z
  .object({
    name: placeName,
    /** One of the kit's group kinds. */
    kind: ref,
    /** The name of the brief place it is seated in. */
    seat: placeName.optional(),
    /** What it wants, in one line. */
    note: promptSafeText(240).optional(),
    /** What its members wear, as the setting has it ("black and rose"); none told, group-colors.ts draws them. */
    colors: promptSafeText(60).optional(),
    /** Ordinary people don't know it exists: the player's Journal is silent on it until the party has dealt with it. */
    hidden: z.boolean().optional(),
    allies: z.array(placeName).max(8).default([]),
    rivals: z.array(placeName).max(8).default([]),
    /** Who leads it, as the setting names them ("CPT Andrés Hartley"). Survivor groups, gangs and crews take it. */
    leader: promptSafeText(80).optional().catch(undefined),
    /** Its other named people, as the setting names them; the world fills in the rest of its people. */
    members: z.array(promptSafeText(80)).max(12).optional().catch(undefined),
    /** How many people it has, when the setting says. */
    size: z.coerce.number().int().min(1).max(1_000_000).optional().catch(undefined),
    /** The building or ground inside its seat that it holds ("The Quad"). */
    base: promptSafeText(80).optional().catch(undefined),
    /** How it meets outsiders, for a group that holds out on its own (survivors, gangs, crews). */
    temper: z.enum(["friendly", "wary", "hostile", "raiders"]).optional().catch(undefined),
    /** How its leader and named members look, as the setting describes them ("a stout grey-haired woman with an eyepatch"):
     *  their 3D figure and the Game Master follow it (the owner, 2027-01-02). */
    looks: z.array(briefPersonTold).max(13).optional().catch(undefined),
    /** The lore entries it comes from, when read from the player's lore. */
    lore: z.array(z.string().max(64)).max(20).optional(),
  })
  .strict();

/** One of the setting's own human cultures (a nation, a clan, a people of the plains): who lives where,
 *  and what they are like. The kit's cultures say how names sound; these say who the people are. */
const briefFolk = z
  .object({
    name: placeName,
    /** Their ways, look, tongue and naming, in one line. */
    note: promptSafeText(240).optional(),
    /** The brief's places that are theirs; a place inside one is theirs too. */
    places: z.array(placeName).max(12).default([]),
    lore: z.array(z.string().max(64)).max(20).optional(),
  })
  .strict();

/** One of the setting's faiths: what it holds, where it is holy, who keeps it, and the groups that serve it. */
const briefFaith = z
  .object({
    name: placeName,
    /** What its followers believe and do, in one line. */
    note: promptSafeText(240).optional(),
    /** The brief's places holy to it, where it began first. */
    holy: z.array(placeName).max(6).default([]),
    /** The brief's cultures or peoples who keep it. */
    followers: z.array(placeName).max(8).default([]),
    /** The brief's groups that serve it (a temple, an order, a church). */
    groups: z.array(placeName).max(4).default([]),
    lore: z.array(z.string().max(64)).max(20).optional(),
  })
  .strict();

/** A non-human people the setting has (generator 9): the brief's own, laid out and given a past by code
 *  like the peoples a world draws for itself. */
const briefPeople = z
  .object({
    name: placeName,
    /** What they are, in a few words: "hill-folk who live in the rocks", "a hive species". */
    kind: promptSafeText(80),
    archetype: z.enum(WORLD_PEOPLE_ARCHETYPES).optional(),
    temper: z.enum(WORLD_PEOPLE_TEMPERS).optional(),
    /** What they look like, in one line. */
    form: promptSafeText(240).optional(),
    /** What they want now, in one line. */
    want: promptSafeText(240).optional(),
    /** Anything else the setting says of them, in one line. */
    note: promptSafeText(240).optional(),
    /** The name of the brief place they live near. */
    home: placeName.optional(),
    allies: z.array(placeName).max(8).default([]),
    rivals: z.array(placeName).max(8).default([]),
    /** The lore entries they come from, when read from the player's lore. */
    lore: z.array(z.string().max(64)).max(20).optional(),
  })
  .strict();

/** A place the setting holds outside nature (user, 2026-11-14: a lorebook's "cursed to forever winter"):
 *  its weather, season or light, whatever the climate or the clock, from the game's first day. The Game
 *  Master can let it go in play (environment.ts). `place` is a brief place's name, or "world". */
const briefEnvironment = z
  .object({
    place: placeName,
    /** A weather type (combat-conditions' names); one the Engine does not know is left out. */
    weather: z.string().max(40).optional(),
    season: z.enum(["spring", "summer", "autumn", "winter"]).optional(),
    /** Always night, dusk or day. */
    light: z.enum(["dark", "dusk", "day"]).optional(),
    /** Why: the curse, the power. */
    note: promptSafeText(200).optional(),
    lore: z.array(z.string().max(64)).max(20).optional(),
  })
  .strict();

/** A feast somebody made for this world: the day of its season it falls on, every year. */
const briefFestival = z
  .object({
    name: placeName,
    /** What people do, in one line. */
    what: promptSafeText(200).optional(),
    season: z.enum(["spring", "summer", "autumn", "winter"]),
    day: z.number().int().min(1).max(90),
    /** The one place that keeps it; the whole world when left out. */
    place: placeName.optional(),
  })
  .strict();

/** A dated event of the world's past (worldgen W3): a fixed point its history is steered through. */
const briefEvent = z
  .object({
    /** Something of this very year is written as 0, and the history takes it as the year just gone. */
    yearsAgo: z
      .number()
      .int()
      .min(0)
      .max(5000)
      .transform((years) => Math.max(1, years)),
    kind: z.enum(WORLD_CHANGE_KINDS),
    /** What happened, in one line, in the setting's words. */
    text: promptSafeText(240),
    places: z.array(placeName).max(4).default([]),
    groups: z.array(placeName).max(4).default([]),
    /** The lore entries that state it, when it was read from the player's lore. */
    lore: z.array(z.string().max(64)).max(20).optional(),
  })
  .strict();

/** How near war is in this setting, and whose it would be (war.ts). */
export const worldBriefWarSchema = z
  .object({
    /** "never": stories where a war has no place. "rare": peace, though one is thinkable. "grounds": only where the
     *  world's own quarrels call for one. "coming" and "open": the setting is about to be at war, or is. */
    chance: z.enum(["never", "rare", "grounds", "coming", "open"]),
    /** The two sides: places, groups or peoples of the brief. */
    sides: z.tuple([placeName, placeName]).optional(),
    /** What it is over, in a few words. */
    over: promptSafeText(120).optional(),
    /** Fought out of ordinary people's sight. */
    hidden: z.boolean().optional(),
  })
  .strip();

/** A real city in an Earth world's area: the cell it stands in, as the compile places it. */
const earthCity = z
  .object({
    name: placeName,
    country: promptSafeText(80),
    state: promptSafeText(80).optional(),
    cell: z.number().int().min(0),
    pop: z.number().int().min(0),
    capital: z.literal(true).optional(),
  })
  .strict();

/** A real river in an Earth world's area: its cells from source to mouth, and its size (1 a stream to 5). */
const earthRiver = z
  .object({
    name: promptSafeText(80).optional(),
    path: z.array(z.number().int().min(0)).min(2).max(800),
    width: z.number().int().min(1).max(5),
  })
  .strict();

/** Past each edge of the map: the sea, or the lands there (the biggest first). */
const worldBeyondLand = z
  .object({
    side: z.enum(["north", "east", "south", "west"]),
    sea: z.literal(true).optional(),
    names: z.array(promptSafeText(80)).max(3).default([]),
  })
  .strict();
export type WorldBeyondLand = z.infer<typeof worldBeyondLand>;

/**
 * The Earth seed: a world made from the real Earth over an area, rather than drawn from the seed. The
 * area's land, heights and climate are sampled once, by the server from its Earth grid, at the size the
 * scale's map is, and kept with the brief, so a world compiles the same anywhere without the grid.
 */
export const worldEarthSchema = z
  .object({
    /** The middle of the area, in degrees. */
    lon: z.number().min(-180).max(180),
    lat: z.number().min(-80).max(80),
    /** The scale it was sampled at; a world of another scale reads as not on Earth. */
    scale: z.enum(WORLD_SCALES),
    /** What the area was chosen by: a named area, or the places it was centred on. */
    area: z.string().max(120).optional(),
    /** The country of today its start is in, whoever ruled it in the world's year. */
    country: z.string().max(80).optional(),
    /** The year the world is in, for a historical setting; the present when left out. */
    year: z.number().int().min(-5000).max(3000).optional(),
    /** Base64 of three planes, one byte a cell, row by row: the surface (0 sea, 1 lake, 2 land, 3 ice),
     *  the height (metres / 32) and how dry the land is (0 wet to 255 dry). */
    ground: z.string().max(60000),
    rivers: z.array(earthRiver).max(400).default([]),
    cities: z.array(earthCity).max(400).default([]),
    /** What really befell the bigger cities before the year, oldest first (earth-past.ts); `grew` is how many
     *  times over its people became in the last thirty years. */
    past: z
      .array(
        z
          .object({
            city: placeName,
            yearsAgo: z.number().int().min(0).max(400),
            kind: z.enum(["conflict", "catastrophe", "leadership", "fortunes"]),
            text: promptSafeText(220),
            grew: z.number().min(0).max(20).optional(),
          })
          .strict(),
      )
      .max(120)
      .optional(),
    /** How far the open sea lies from the area's middle due west and due east, km (to 6000): how
     *  continental its climate is past what the map shows (climate.ts). */
    seaKm: z
      .object({ west: z.number().min(0).max(6000), east: z.number().min(0).max(6000) })
      .strict()
      .optional(),
    /** The land past the map's edge (drawn round it, never walked): the same three planes over the map
     *  with `pad` cells more on every side, the rivers there (cells of that larger grid), and the lands. */
    beyond: z
      .object({
        pad: z.number().int().min(1).max(16),
        ground: z.string().max(60000),
        rivers: z.array(earthRiver).max(200).default([]),
        lands: z.array(worldBeyondLand).max(4).default([]),
      })
      .strict()
      .optional(),
  })
  .strict();
export type WorldEarth = z.infer<typeof worldEarthSchema>;

export const worldBriefSchema = z
  .object({
    briefVersion: z.literal(1),
    /** The present day: what is going on as the game begins. */
    premise: promptSafeText(600),
    places: z.array(briefPlace).max(WORLD_BRIEF_LIMITS.places).default([]),
    /** Names for the places the compile draws, per culture, in that culture's own sound. */
    placeNames: z
      .array(z.object({ culture: ref, names: z.array(placeName).max(WORLD_BRIEF_LIMITS.names) }).strict())
      .max(WORLD_BRIEF_LIMITS.cultures)
      .default([])
      .refine((groups) => groups.reduce((sum, group) => sum + group.names.length, 0) <= WORLD_BRIEF_LIMITS.allNames, {
        message: `At most ${WORLD_BRIEF_LIMITS.allNames} place names in all`,
      }),
    /** The dated events of the past the history must pass through. */
    events: z.array(briefEvent).max(WORLD_BRIEF_LIMITS.events).default([]),
    /** The groups that matter: powers and the everyday groups the premise turns on. */
    groups: z.array(briefGroup).max(WORLD_BRIEF_LIMITS.groups).default([]),
    /** The setting's named people who belong to no group (a solo survivor, a hermit, a wandering knight): where they are
     *  found and how it describes them (the owner, 2027-01-02). */
    loners: z
      .array(briefPersonTold.extend({ seat: placeName.optional() }))
      .max(12)
      .optional()
      .catch(undefined),
    /** The setting's non-human peoples (generator 9); the world draws more only to fill out its number. */
    peoples: z.array(briefPeople).max(WORLD_BRIEF_LIMITS.peoples).default([]),
    /** The setting's own human cultures, and the places that are theirs. */
    folk: z.array(briefFolk).max(WORLD_BRIEF_LIMITS.folk).default([]),
    /** The setting's faiths. */
    faiths: z.array(briefFaith).max(WORLD_BRIEF_LIMITS.faiths).default([]),
    /** Places held outside nature from the first day (environment.ts). */
    environments: z.array(briefEnvironment).max(WORLD_BRIEF_LIMITS.environments).default([]),
    /** How war fits the setting; one that doesn't read is left out, and the world's own quarrels decide. */
    war: worldBriefWarSchema.optional().catch(undefined),
    /** Feasts of the maker's own (Capability API 1.889), beside the setting's, or with `ownFestivals` instead of them. */
    festivals: z.array(briefFestival).max(WORLD_BRIEF_LIMITS.festivals).optional(),
    ownFestivals: z.literal(true).optional(),
    /** Its groups, past, peoples and so on were written by hand for the world as it stands: they may name any of its
     *  places, not only this brief's, and were checked against them when they were saved (Capability API 1.889). */
    hand: z.literal(true).optional(),
    /** The size of settlement the player asked to start in, for a brief that names no starting place. */
    startSize: z.string().trim().max(60).optional(),
    /** The kind of underground home the player's own words begin in, for a brief without that place (start-asked.ts). */
    startBelow: z.enum(["dwarf", "drow", "gnome", "human", "bunker"]).optional().catch(undefined),
    /** The Earth seed: the real Earth over an area, when the setting is on Earth. */
    earth: worldEarthSchema.optional(),
    /** Another map of a drawn world, made past an edge of one before it: the ground along the edge it
     *  meets that map by, as that map showed it past its own edge (one character a cell, base 36, the row
     *  at the edge first), so the land runs on across. */
    join: z
      .object({
        side: z.enum(["north", "east", "south", "west"]),
        ground: z
          .string()
          .regex(/^[0-9a-z]*$/)
          .max(4000),
        /** The map it meets, as it is from its edge in (the row at the edge first): drawn past this map's
         *  edge there, so the land past it is that map (beyond.ts). */
        back: z
          .string()
          .regex(/^[0-9a-z]*$/)
          .max(4000)
          .optional(),
      })
      .strict()
      .optional(),
    /** Names for the people the compile draws, per culture, in that culture's own sound and order. */
    peopleNames: z
      .array(
        z
          .object({
            culture: ref,
            given: z.array(personName).max(WORLD_BRIEF_LIMITS.peopleNames).default([]),
            /** Those only women bear, and only men; both are among `given` once checked. */
            women: z.array(personName).max(WORLD_BRIEF_LIMITS.peopleNames).optional(),
            men: z.array(personName).max(WORLD_BRIEF_LIMITS.peopleNames).optional(),
            family: z.array(personName).max(WORLD_BRIEF_LIMITS.peopleNames).default([]),
            order: z.enum(WORLD_NAME_ORDERS).default("given-family"),
          })
          .strict(),
      )
      .max(WORLD_BRIEF_LIMITS.cultures)
      .default([])
      .refine(
        (groups) =>
          groups.reduce((sum, group) => sum + group.given.length + group.family.length, 0) <=
          WORLD_BRIEF_LIMITS.allPeopleNames,
        { message: `At most ${WORLD_BRIEF_LIMITS.allPeopleNames} people's names in total` },
      ),
    /** The world overview the game's setup wrote about this map: the distances it tells between its places are laid on the map. */
    overview: promptSafeText(3000).optional(),
  })
  .strict();

export type WorldBrief = z.infer<typeof worldBriefSchema>;
export type WorldBriefInput = z.input<typeof worldBriefSchema>;
export type WorldBriefPlace = WorldBrief["places"][number];
export type WorldBriefGroup = WorldBrief["groups"][number];
export type WorldBriefEvent = WorldBrief["events"][number];
export type WorldBriefPeople = WorldBrief["peoples"][number];
export type WorldBriefFolk = WorldBrief["folk"][number];
export type WorldBriefFestival = NonNullable<WorldBrief["festivals"]>[number];
export type WorldBriefFaith = WorldBrief["faiths"][number];

/** The deepest layer a brief may place: the settlements layer, and for a world of one site or one
 *  town the layer inside it too, since that town is the whole world. */
export function worldBriefDeepestLayer(kit: WorldKit): number {
  const settlements = kit.layers.findIndex((layer) => layer.settlements);
  return (kit.scale === "site" || kit.scale === "town") && settlements + 1 < kit.layers.length
    ? settlements + 1
    : settlements;
}

/**
 * Reads a brief against its kit: the shape is checked (refused with the reasons when it is wrong), and
 * every reference the kit or the brief does not have is dropped with a note, so one stray tag never
 * costs the player their world.
 */
/** A settlement called by what it is rather than by a name: "River mill town", "Neighbouring town" (Sonnet 1920s
 *  playtest, 2026-12-23: both came from the setting's own words and reached the map as names). */
const PLACE_KIND_WORDS = new Set(
  "town city village hamlet settlement township borough port outpost camp capital".split(" "),
);
export function isPlaceDescription(name: string): boolean {
  const words = name.trim().split(/\s+/);
  // "The City", "Town": no name at all (Sonnet modern day playtest, 2026-12-25)
  const bare = words.length === 2 && /^(?:the|a|an|our|this)$/iu.test(words[0]!) ? words.slice(1) : words;
  if (bare.length === 1 && PLACE_KIND_WORDS.has(bare[0]!.toLowerCase())) return true;
  return (
    words.length >= 2 &&
    PLACE_KIND_WORDS.has(words.at(-1)!) &&
    words.slice(1).every((word) => word === word.toLowerCase())
  );
}

/** A Latin name with letters of another alphabet in it is a slip of the model's ("Elдун", a town in a fantasy game). */
const mixedScripts = (name: string) =>
  /\p{Script=Latin}/u.test(name) && /[\p{Script=Cyrillic}\p{Script=Greek}]/u.test(name);

/** A name for a part of a town. */
const TOWN_PART = /\s(?:district|quarter|ward|borough|neighbou?rhood|street|avenue|row|docks|square)$/iu;

/** Told to be wild ground rather than somewhere people live: "A cursed wood beside Thornwick that ...". */
const WILD_GROUND =
  /^(?:(?:a|an|the)\s+)?(?:[\p{L}'’-]+,?\s+){0,4}?(?:woods?|woodland|forest|jungle|moor|heath|marsh|swamp|bog|fen|wilderness|wasteland|desert|gorge|ravine|canyon)(?=\s*(?:$|[.,;:(]|(?:that|which|where|whose|beside|near|by|outside|beyond|around|above|below|north|south|east|west|full|grown|haunted|said|nobody|no one)\b))/iu;

/** Named as one empty building or grave, with a note that says nothing of people living there. */
const SITE_NAME =
  /(?:^|\s)(?:chapel|shrine|crypt|tomb|barrow|catacombs?|caves?|caverns?|ruins?|graveyard|cemetery|battlefield)$/iu;
/** Named as one works or yard, with or without the town it stands in: "TRR Treatment Plant, Rankin" was a town of its
 *  own with quarters and a wharf (Sonnet Werewolf playtest, 2026-12-27). */
const WORKS_NAME =
  /(?:^|\s)(?:(?:treatment|power|chemical|processing|recycling|sewage|water|steel) (?:plant|station|works)|refinery|factory|warehouse|steelworks|waterworks|scrap ?yard|junk ?yard|landfill|boat ?(?:shed|house|yard))(?:,\s*[\p{L} .'’-]+)?$/iu;
const LIVED_IN =
  /\b(?:villages?|villagers?|towns?|townsfolk|hamlet|city|settle\w*|folk|famil(?:y|ies)|lives?|living|homes?|market|inn|tavern|camp|trad(?:e|es|ers|ing)|survivors?|inhabit\w*|residents?)\b/iu;
const isWild = (place: WorldBriefPlace) =>
  !place.lore?.length &&
  (WILD_GROUND.test(place.note?.trim() ?? "") ||
    ((SITE_NAME.test(place.name) || WORKS_NAME.test(place.name)) && !LIVED_IN.test(place.note ?? "")));

/** The wild grounds a brief lists as towns, each by its name with the town it is told of beside, or with "" where it
 *  has no town: a cursed wood was a hamlet 44 days from the village at its edge, and a game that ended at a ruined
 *  chapel began in a village called "The Ruined Chapel" (Sonnet Trophy playtests, 2026-12-27). The lore's own places
 *  stay. */
function worldBriefWilds(places: readonly WorldBriefPlace[], isTown: (layer: string) => boolean): Map<string, string> {
  const towns = places.filter((place) => isTown(place.layer));
  const wild = new Set(towns.filter(isWild));
  const lived = towns.filter((place) => !wild.has(place));
  const says = (note: string | undefined, name: string) => note?.toLowerCase().includes(name.toLowerCase()) ?? false;
  const beside = new Map<string, string>();
  for (const place of wild) {
    const town =
      lived.find((each) => says(place.note, each.name)) ??
      lived.find((each) => says(each.note, place.name)) ??
      lived.find((each) => each.start) ??
      lived.find((each) => each.parent && each.parent.toLowerCase() === place.parent?.toLowerCase()) ??
      lived[0];
    beside.set(place.name.toLowerCase(), town?.name ?? "");
  }
  return beside;
}

/** The places that are parts of a town in the same list, each by its name with the town's: one said to lie in a town
 *  that no layer of the world is for or that is named as a part, or a known quarter of a real city. The lore's own
 *  places stay as they are, and so does a village said to lie in the city it is near. */
function worldBriefParts(
  places: readonly WorldBriefPlace[],
  kindOf: (layer: string) => "town" | "none" | "other",
): Map<string, string> {
  const towns = places.filter((place) => kindOf(place.layer) === "town");
  const parts = new Map<string, string>();
  for (const place of places) {
    if (place.lore?.length || kindOf(place.layer) === "other") continue;
    const town = towns.find(
      (each) =>
        each !== place &&
        ((each.name.toLowerCase() === place.parent?.toLowerCase() &&
          (kindOf(place.layer) === "none" || TOWN_PART.test(place.name))) ||
          worldCityPart(each.name, place.name)),
    );
    if (town) parts.set(place.name.toLowerCase(), town.name);
  }
  // (a street of a quarter is the city's)
  for (const [part, town] of [...parts]) {
    let whole = town;
    for (let step = 0; step < parts.size && parts.has(whole.toLowerCase()); step++)
      whole = parts.get(whole.toLowerCase())!;
    // Two that each say they lie in the other are both towns.
    if (parts.has(whole.toLowerCase())) parts.delete(part);
    else parts.set(part, whole);
  }
  return parts;
}

export function checkWorldBrief(
  kit: WorldKit,
  input: unknown,
  /** Names the player's lore gave, kept as written. */
  lore: readonly string[] = [],
): { ok: true; brief: WorldBrief; repairs: string[] } | { ok: false; issues: string[] } {
  const parsed = worldBriefSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      issues: parsed.error.issues.map((issue) => `${issue.path.join(".") || "brief"}: ${issue.message}`),
    };
  }
  const repairs: string[] = [];
  const layerAt = new Map(kit.layers.map((layer, index) => [layer.id, index]));
  const settlements = kit.layers.findIndex((layer) => layer.settlements);
  const deepest = worldBriefDeepestLayer(kit);
  const sizes = new Set(kit.sizes.map((size) => size.id));
  const tags = new Set(kit.placeTags.map((tag) => tag.id));
  const cultures = new Set(kit.cultures.map((culture) => culture.id));

  const unnamed = parsed.data.places.filter(
    (place) =>
      layerAt.get(place.layer) === settlements &&
      isPlaceDescription(place.name) &&
      !lore.some((name) => name.toLowerCase() === place.name.toLowerCase()),
  );
  if (unnamed.length) {
    return {
      ok: false,
      issues: unnamed.map(
        (place) =>
          `places: "${place.name}" says what the place is, not what it is called; give it a proper name of its own (the note can keep the description), and use that name wherever the brief names it`,
      ),
    };
  }

  // A part of a town is no town: "Fleet Street" and "Westminster" lay hours and days from London (Sonnet 1920s
  // playtest, 2026-12-26). It goes into its town's note, and whoever sat there sits in the town.
  const partOf = worldBriefParts(parsed.data.places, (layer) => {
    const depth = layerAt.get(layer);
    return depth === settlements ? "town" : depth === undefined || depth > deepest ? "none" : "other";
  });
  // (those of a town that turns out to be wild ground go to the town it lies beside)
  // (what somebody wrote by hand stays as written)
  const wilds = parsed.data.hand
    ? new Map<string, string>()
    : worldBriefWilds(parsed.data.places, (layer) => layerAt.get(layer) === settlements);
  for (const [part, town] of partOf) partOf.set(part, wilds.get(town.toLowerCase()) ?? town);
  for (const [wild, town] of wilds) partOf.set(wild, town);
  if (partOf.size) {
    const whole = (name: string) => partOf.get(name.toLowerCase()) ?? name;
    const wholes = (names: string[]) => [...new Set(names.map(whole))].filter(Boolean);
    const data = parsed.data;
    for (const place of data.places) {
      const parts = data.places.filter((each) => partOf.get(each.name.toLowerCase()) === place.name);
      if (!parts.length || partOf.has(place.name.toLowerCase())) continue;
      const list = (wild: boolean) =>
        parts
          .filter((each) => wilds.has(each.name.toLowerCase()) === wild)
          .map((each) => each.name)
          .join(", ");
      const [within, near] = [list(false), list(true)];
      for (const line of [within && `Parts of it: ${within}.`, near && `Wild ground beside it: ${near}.`]) {
        const told = [place.note, line].filter(Boolean).join(" ");
        if (line && told.length <= 240) place.note = told;
      }
      if (parts.some((each) => each.start)) place.start = true;
      if (within) repairs.push(`${within}: part of ${place.name}, not a town of its own`);
      if (near) repairs.push(`${near}: wild ground beside ${place.name}, not a town`);
    }
    // With no town to lie beside, the premise keeps it, and the game begins in a town the world makes near it.
    for (const place of data.places)
      if (partOf.get(place.name.toLowerCase()) === "") {
        const told = `${data.premise} Near where the party starts: ${place.name}${place.note ? ` (${place.note.replace(/[.\s]+$/u, "")})` : ""}.`;
        if (told.length <= 600) data.premise = told;
        repairs.push(`${place.name}: nobody lives there, so it is not a town`);
      }
    data.places = data.places.filter((place) => !partOf.has(place.name.toLowerCase()));
    for (const place of data.places) if (place.parent) place.parent = whole(place.parent) || undefined;
    for (const group of data.groups) if (group.seat) group.seat = whole(group.seat) || undefined;
    for (const loner of data.loners ?? []) if (loner.seat) loner.seat = whole(loner.seat) || undefined;
    for (const event of data.events) event.places = wholes(event.places);
    for (const people of data.peoples) if (people.home) people.home = whole(people.home) || undefined;
    for (const folk of data.folk) folk.places = wholes(folk.places);
    for (const faith of data.faiths) faith.holy = wholes(faith.holy);
  }

  const seen = new Set<string>();
  let started = false;
  const places: WorldBriefPlace[] = [];
  for (const place of parsed.data.places) {
    const key = place.name.toLowerCase();
    const depth = layerAt.get(place.layer);
    if (depth === undefined || depth > deepest) {
      repairs.push(`${place.name}: left out, "${place.layer}" is not a layer a world is made of`);
      continue;
    }
    if (seen.has(key)) {
      repairs.push(`${place.name}: left out, the name is already used`);
      continue;
    }
    seen.add(key);
    const next: WorldBriefPlace = { ...place, tags: place.tags.filter((tag) => tags.has(tag)) };
    if (next.tags.length < place.tags.length) repairs.push(`${place.name}: a tag the kit does not have was left out`);
    if (place.size !== undefined && depth !== settlements) {
      delete next.size;
      repairs.push(`${place.name}: its size was left out, since only a settlement has one`);
    } else if (place.size !== undefined && !sizes.has(place.size)) {
      delete next.size;
      repairs.push(`${place.name}: its size was left out, the compile gives it one`);
    }
    if (place.start) {
      if (started) {
        delete next.start;
        repairs.push(`${place.name}: only the first starting place is kept`);
      }
      started = true;
    }
    places.push(next);
  }
  // Parents are read once every place is known, so a brief may list a town before its province.
  const depthOf = new Map(places.map((place) => [place.name.toLowerCase(), layerAt.get(place.layer)!]));
  for (const place of places) {
    if (place.parent === undefined) continue;
    const parentDepth = depthOf.get(place.parent.toLowerCase());
    if (parentDepth === undefined || parentDepth >= layerAt.get(place.layer)!) {
      repairs.push(`${place.name}: "${place.parent}" is not a place it can lie in, the compile places it`);
      delete place.parent;
    }
  }

  // A name list keeps each name once, and none that models overuse.
  const fresh = (where: string, names: string[], also: (name: string) => boolean = () => false) => {
    const unique = [...new Set(names.map((name) => name.trim()))].filter(
      (name) => name && !also(name) && !mixedScripts(name),
    );
    const overused = unique.filter(isOverusedName);
    if (overused.length) repairs.push(`${where}: names models overuse were left out (${overused.join(", ")})`);
    return unique.filter((name) => !isOverusedName(name));
  };

  /** The people a line is about, as the player reads them on the setup page. */
  const called = (culture: string) => kit.cultures.find((each) => each.id === culture)?.label ?? culture;
  const placeNames: WorldBrief["placeNames"] = [];
  for (const group of parsed.data.placeNames) {
    if (!cultures.has(group.culture)) {
      repairs.push(`Place names: "${group.culture}" is not one of the kit's cultures`);
      continue;
    }
    placeNames.push({
      culture: group.culture,
      names: fresh(`Place names (${called(group.culture)})`, group.names, (name) => seen.has(name.toLowerCase())),
    });
  }

  const peopleNames: WorldBrief["peopleNames"] = [];
  for (const group of parsed.data.peopleNames) {
    if (!cultures.has(group.culture) || peopleNames.some((each) => each.culture === group.culture)) {
      repairs.push(`Names of people: "${group.culture}" is not one of the kit's cultures, or is listed twice`);
      continue;
    }
    peopleNames.push({
      ...group,
      given: fresh(`Names of people (${called(group.culture)})`, [
        ...group.given,
        ...(group.women ?? []),
        ...(group.men ?? []),
      ]).slice(0, WORLD_BRIEF_LIMITS.peopleNames),
      family: fresh(`Names of people (${called(group.culture)})`, group.family),
    });
  }

  /** Whether a place can be named: one of the brief's, or any where a maker wrote it by hand for the made world. */
  const placed = (name: string) => Boolean(parsed.data.hand) || seen.has(name.toLowerCase());
  const kinds = new Set(kit.groupKinds.map((kind) => kind.id));
  const groupNames = new Set<string>();
  const groups: WorldBrief["groups"] = [];
  for (const group of parsed.data.groups) {
    const key = group.name.toLowerCase();
    if (!kinds.has(group.kind) || groupNames.has(key)) {
      repairs.push(
        `${group.name}: left out, "${group.kind}" is not one of the kit's kinds of group, or the name is used`,
      );
      continue;
    }
    groupNames.add(key);
    const next = { ...group };
    if (group.seat !== undefined && !placed(group.seat)) {
      repairs.push(`${group.name}: "${group.seat}" is not one of the brief's places, its seat was left out`);
      delete next.seat;
    }
    groups.push(next);
  }
  // Allies and rivals are read once every group is known.
  for (const group of groups) {
    const known = (name: string) =>
      groupNames.has(name.toLowerCase()) && name.toLowerCase() !== group.name.toLowerCase();
    if (![...group.allies, ...group.rivals].every(known)) {
      repairs.push(`${group.name}: an ally or rival that is not one of the brief's groups was left out`);
    }
    group.allies = group.allies.filter(known);
    group.rivals = group.rivals.filter(known);
  }
  // Past events keep only the brief's own places and groups. One the model wrote of a kind of change
  // this world does not have is left out; one read from the player's lore stays, as all canon does.
  const events: WorldBrief["events"] = [];
  for (const event of parsed.data.events) {
    if (!event.lore?.length && !kit.change.kinds[event.kind].on) {
      repairs.push(`An event of a kind this world does not have was left out: "${event.text}"`);
      continue;
    }
    const placesKnown = event.places.filter(placed);
    const groupsKnown = event.groups.filter((name) => groupNames.has(name.toLowerCase()));
    if (placesKnown.length < event.places.length || groupsKnown.length < event.groups.length) {
      repairs.push(`"${event.text}": a place or group that is not in the brief was left out of it`);
    }
    events.push({ ...event, places: placesKnown, groups: groupsKnown });
  }
  // Peoples keep a name of their own, a home among the brief's places, and ties only to each other.
  const peopleKeys = new Set<string>();
  const peoples: WorldBrief["peoples"] = [];
  for (const people of parsed.data.peoples) {
    const key = people.name.toLowerCase();
    if (peopleKeys.has(key) || seen.has(key) || groupNames.has(key)) {
      repairs.push(`${people.name}: left out, the name is already used`);
      continue;
    }
    peopleKeys.add(key);
    const next = { ...people };
    if (people.home !== undefined && !placed(people.home)) {
      repairs.push(`${people.name}: "${people.home}" is not one of the brief's places, the compile finds their home`);
      delete next.home;
    }
    peoples.push(next);
  }
  for (const people of peoples) {
    const known = (name: string) =>
      peopleKeys.has(name.toLowerCase()) && name.toLowerCase() !== people.name.toLowerCase();
    if (![...people.allies, ...people.rivals].every(known)) {
      repairs.push(`${people.name}: an ally or rival that is not one of the brief's peoples was left out`);
    }
    people.allies = people.allies.filter(known);
    people.rivals = people.rivals.filter(known);
  }
  // Cultures keep only the brief's places; faiths only its places, its cultures and peoples, and its groups.
  const usedNames = new Set([...seen, ...groupNames, ...peopleKeys]);
  const folk: WorldBrief["folk"] = [];
  for (const each of parsed.data.folk) {
    const key = each.name.toLowerCase();
    if (usedNames.has(key) || folk.some((other) => other.name.toLowerCase() === key)) {
      repairs.push(`${each.name}: left out, the name is already used`);
      continue;
    }
    const places = each.places.filter(placed);
    if (places.length < each.places.length) repairs.push(`${each.name}: a place that is not in the brief was left out`);
    folk.push({ ...each, places });
  }
  const followed = new Set([...folk.map((each) => each.name.toLowerCase()), ...peopleKeys]);
  const faiths: WorldBrief["faiths"] = [];
  for (const faith of parsed.data.faiths) {
    const key = faith.name.toLowerCase();
    if (usedNames.has(key) || followed.has(key) || faiths.some((other) => other.name.toLowerCase() === key)) {
      repairs.push(`${faith.name}: left out, the name is already used`);
      continue;
    }
    const next = {
      ...faith,
      holy: faith.holy.filter(placed),
      followers: faith.followers.filter((name) => followed.has(name.toLowerCase())),
      groups: faith.groups.filter((name) => groupNames.has(name.toLowerCase())),
    };
    if (
      next.holy.length < faith.holy.length ||
      next.followers.length < faith.followers.length ||
      next.groups.length < faith.groups.length
    )
      repairs.push(`${faith.name}: a place, follower or group that is not in the brief was left out`);
    faiths.push(next);
  }
  // Held places: one of the brief's places (or the whole world), a weather the Engine knows, and at least
  // one thing held; one hold a place, a later one filling what the first left out.
  const environments: WorldBrief["environments"] = [];
  for (const each of parsed.data.environments) {
    const key = each.place.trim().toLowerCase();
    const isWorld = key === "world" || key === "everywhere";
    if (!isWorld && !placed(key)) {
      repairs.push(`A held environment on "${each.place}", not one of the brief's places, was left out`);
      continue;
    }
    const next = { ...each, place: isWorld ? "world" : each.place.trim() };
    if (each.weather !== undefined) {
      const weather = normalizeWeatherType(each.weather);
      if (weather) next.weather = weather;
      else {
        repairs.push(`${each.place}: the held weather "${each.weather}" is not one the game knows`);
        delete next.weather;
      }
    }
    if (!next.weather && !next.season && !next.light) continue;
    const earlier = environments.find((other) => other.place.toLowerCase() === next.place.toLowerCase());
    if (earlier) Object.assign(earlier, { ...next, ...earlier });
    else environments.push(next);
  }
  return {
    ok: true,
    brief: { ...parsed.data, places, placeNames, peopleNames, groups, peoples, folk, faiths, events, environments },
    repairs,
  };
}

/** What the player's lore states besides places and events (worldgen W1): kept exactly by the brief. */
export interface WorldCanonMore {
  groups?: WorldBriefGroup[];
  peoples?: WorldBriefPeople[];
  folk?: WorldBriefFolk[];
  faiths?: WorldBriefFaith[];
  /** Named people in no group (a solo survivor). */
  loners?: NonNullable<WorldBrief["loners"]>;
  /** Places the lore holds outside nature: always winter, always night. */
  environments?: WorldBrief["environments"];
}

const nameOf = (item: unknown) =>
  item && typeof item === "object" ? String((item as { name?: unknown }).name ?? "").toLowerCase() : "";
const textOf = (item: unknown) =>
  item && typeof item === "object" ? String((item as { text?: unknown }).text ?? "").toLowerCase() : "";

/**
 * A brief with the lore's places and events put back: each replaces the brief's own
 * of the same name or text and goes first, a place keeps the brief's choice to start the party there,
 * and what the brief adds is kept after them, within the brief's limits. Used on the model's reply and
 * when lore is read again after a brief was written, so the brief never drifts from the lore.
 */
export function withWorldCanon(
  written: unknown,
  canon: WorldBriefPlace[],
  canonEvents: WorldBriefEvent[] = [],
  more: WorldCanonMore = {},
): unknown {
  if (!written || typeof written !== "object" || Array.isArray(written)) return written;
  const lists = (["groups", "peoples", "folk", "faiths", "loners"] as const).filter((key) => more[key]?.length);
  const held = more.environments ?? [];
  if (canon.length === 0 && canonEvents.length === 0 && !lists.length && !held.length) return written;
  const record = { ...(written as Record<string, unknown>) };
  // The lore's held places replace the brief's own hold on the same place.
  if (held.length) {
    const own = Array.isArray(record.environments) ? (record.environments as unknown[]) : [];
    const placeOf = (item: unknown) =>
      item && typeof item === "object" ? String((item as { place?: unknown }).place ?? "").toLowerCase() : "";
    const places = new Set(held.map((each) => each.place.toLowerCase()));
    record.environments = [...held, ...own.filter((each) => !places.has(placeOf(each)))].slice(
      0,
      WORLD_BRIEF_LIMITS.environments,
    );
  }
  // The lore's groups, peoples, cultures and faiths likewise: each replaces the brief's own of its name.
  const limit = {
    groups: WORLD_BRIEF_LIMITS.groups,
    peoples: WORLD_BRIEF_LIMITS.peoples,
    folk: WORLD_BRIEF_LIMITS.folk,
    faiths: WORLD_BRIEF_LIMITS.faiths,
    loners: 12,
  };
  for (const key of lists) {
    const fixed = more[key]! as Array<{ name: string }>;
    const own = Array.isArray(record[key]) ? (record[key] as unknown[]) : [];
    const names = new Set(fixed.map((each) => each.name.toLowerCase()));
    record[key] = [...fixed, ...own.filter((each) => !names.has(nameOf(each)))].slice(0, limit[key]);
  }
  if (canonEvents.length > 0) {
    const events = Array.isArray(record.events) ? (record.events as unknown[]) : [];
    const texts = new Set(canonEvents.map((event) => event.text.toLowerCase()));
    record.events = [...canonEvents, ...events.filter((event) => !texts.has(textOf(event)))].slice(
      0,
      WORLD_BRIEF_LIMITS.events,
    );
  }
  if (canon.length > 0) {
    const places = Array.isArray(record.places) ? (record.places as unknown[]) : [];
    const names = new Set(canon.map((place) => place.name.toLowerCase()));
    const startsAt = places.find(
      (place) =>
        place && typeof place === "object" && (place as { start?: unknown }).start === true && names.has(nameOf(place)),
    );
    const startKey = startsAt ? nameOf(startsAt) : undefined;
    record.places = [
      ...canon.map((place) => (place.name.toLowerCase() === startKey ? { ...place, start: true as const } : place)),
      ...places.filter((place) => !names.has(nameOf(place))),
    ].slice(0, WORLD_BRIEF_LIMITS.places);
  }
  return record;
}

/** How far up a kit's ladder of sizes a plain word stands, for a kit without that word. */
const START_WORDS: ReadonlyArray<readonly [RegExp, number]> = [
  [/^(?:hamlet|outpost|whistle-?stop|camp|homestead)$/iu, 0],
  [/^(?:village|colony|settlement)$/iu, 0.25],
  [/^(?:town|small town|market town|port|habitat)$/iu, 0.5],
  [/^city$/iu, 0.75],
  [/^(?:capital|capital city|metropolis|megacity|big city|great city)$/iu, 1],
];
/** The size the player's own words start the game in ("Start in a small town"), as one of the kit's (Sonnet fantasy
 *  playtest, 2026-12-25: that wish began in the realm's capital). */
export function worldStartSizeAsked(kit: WorldKit, text: string): string | undefined {
  const asked =
    /\b(?:start|starts|starting|begin|begins|beginning|open|opens)\b[^.!?\n]{0,40}?\b((?:(?:small|market|big|great|capital) )?(?:hamlet|village|town|city|metropolis|megacity|capital|outpost|colony|settlement|port|habitat)s?)\b/iu.exec(
      text,
    )?.[1];
  if (!asked) return undefined;
  const own = (name: string) =>
    kit.sizes.find((size) => size.label.toLowerCase() === name || size.id === name.replace(/ /gu, "_"))?.id;
  const words = asked.toLowerCase().replace(/s$/u, "");
  const word =
    /^(?:small|market|great|big|capital) /u.test(words) &&
    !own(words) &&
    !START_WORDS.some(([each]) => each.test(words))
      ? words.split(" ").at(-1)!
      : words;
  const step = START_WORDS.find(([words]) => words.test(word))?.[1];
  return own(word) ?? (step === undefined ? undefined : kit.sizes[Math.round(step * (kit.sizes.length - 1))]?.id);
}
