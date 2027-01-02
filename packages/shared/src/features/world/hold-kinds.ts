// The kinds of settlement that lie underground (the owner, 2026-12-25: dwarf and drow cities, "other underground dwelling
// races", bunkers for post-apocalyptic and sci-fi games, and no two of one people alike). Plain data: holds.ts puts them on
// the map, people.ts gives their people this work.

import { UNDERGROUND_STYLES } from "./underground-looks.js";

export type WorldHoldKind =
  "dwarf" | "drow" | "gnome" | "goblin" | "rat" | "fungus" | "water" | "human" | "vampire" | "bunker";

/** What a place of the world that lies underground is. */
export interface WorldPlaceHold {
  kind: WorldHoldKind;
  /** The look of its map (underground-looks.ts). */
  style: string;
  /** Shut since long ago: nobody is in until the Game Master opens it. */
  sealed?: true;
}

export interface WorldHoldKindInfo {
  /** "a dwarf hold". */
  words: string;
  /** What each of its people is, for the Game Master and the figures; none for humans. */
  people?: string;
  /** The look, and the words of a name or note that call for it. Any of them otherwise. */
  styles: ReadonlyArray<readonly [style: string, words?: RegExp]>;
  /** The look of one nobody lives in any more. */
  fallen?: string;
  /** Their work: the one in charge first, then who trades and who lets the beds. */
  roles: readonly string[];
  /** The names of its rooms: way in, hall, inn, sleeping place, where it is ruled, work, stores, farm, shrine, homes. */
  rooms: readonly [string, string, string, string, string, string, string, string, string, string];
  /** What the way in is, seen from outside, and the words the map's model goes by. */
  door: string;
  model: string;
}

const GATE_WORDS = "a great stone gate in the mountainside";
export const WORLD_HOLD_KINDS: Readonly<Record<WorldHoldKind, WorldHoldKindInfo>> = {
  dwarf: {
    words: "a dwarf hold cut into the rock",
    people: "dwarf",
    styles: [
      ["dwarf_forge", /\b(?:forges?|smith\w*|anvil|fire|volcan\w*|lava)\b/iu],
      ["dwarf_mine", /\b(?:mines?|mining|miners?|ore|pick)\b/iu],
      ["dwarf_king", /\b(?:kings?|queens?|throne|crown|capital|gold(?:en)?|royal)\b/iu],
      ["dwarf_ice", /\b(?:ice|icy|frost|frozen|snow\w*|glacier|winter)\b/iu],
      ["dwarf_grey", /\b(?:duergar|gr[ea]y)\b/iu],
    ],
    fallen: "dwarf_fallen",
    roles: [
      "thane",
      "trader",
      "alehouse keeper",
      "gate guard",
      "master smith",
      "miner",
      "rune priest",
      "stonemason",
      "brewer",
      "mushroom farmer",
      "armorer",
      "tunnel guard",
      "gem cutter",
      "lorekeeper",
    ],
    rooms: [
      "The great gate",
      "The hall of pillars",
      "The alehouse",
      "The sleeping halls",
      "The high seat",
      "The forge",
      "The stores",
      "The mushroom terraces",
      "The ancestors' shrine",
      "The clan homes",
    ],
    door: GATE_WORDS,
    model: "dwarf hold",
  },
  drow: {
    words: "a dark elf city in a cavern without daylight",
    people: "drow",
    styles: [
      ["drow_spider", /\b(?:spiders?|webs?|silk)\b/iu],
      ["drow_lake", /\b(?:lakes?|water|river|sea|boats?)\b/iu],
      ["drow_fungus", /\b(?:fung\w*|mushrooms?|spores?|glow\w*)\b/iu],
      ["drow_terrace", /\b(?:terraces?|moon|towers?|houses|matrons?)\b/iu],
      ["drow_exile", /\b(?:exiles?|refuge\w*|outcasts?|runaways?)\b/iu],
    ],
    roles: [
      "matron of the city",
      "silk trader",
      "keeper of the guest house",
      "gate guard",
      "priestess",
      "fungus farmer",
      "poisoner",
      "weaver",
      "boatman",
      "scout",
      "sculptor",
      "beast keeper",
      "tunnel guard",
      "archivist",
    ],
    rooms: [
      "The cavern mouth",
      "The web market",
      "The guest house",
      "The sleeping terraces",
      "The matron's house",
      "The workshops",
      "The storehouse",
      "The fungus fields",
      "The temple",
      "The houses",
    ],
    door: "a cave mouth that goes down a long way",
    model: "cavern city",
  },
  gnome: {
    words: "a gnome town of small rooms and clever doors under a hill",
    people: "gnome",
    styles: [
      ["gnome_gem", /\b(?:gems?|crystals?|jewels?)\b/iu],
      ["gnome_clock", /\b(?:clocks?|gears?|cogs?|tinker\w*|machines?|inventors?)\b/iu],
    ],
    roles: [
      "speaker of the town",
      "tinker and trader",
      "innkeeper",
      "door warden",
      "gem cutter",
      "clockmaker",
      "mushroom farmer",
      "illusionist",
      "mapmaker",
      "alchemist",
      "badger keeper",
    ],
    rooms: [
      "The round door",
      "The lantern square",
      "The Low Table",
      "The bunk burrows",
      "The speaker's room",
      "The workshops",
      "The larders",
      "The mushroom beds",
      "The quiet stone",
      "The burrows",
    ],
    door: "a round door under a hill",
    model: "warren",
  },
  goblin: {
    words: "a goblin town of scrap and shored-up tunnels",
    people: "goblin",
    styles: [["goblin_scrap"], ["kobold_dragon", /\b(?:kobolds?|dragons?)\b/iu]],
    roles: [
      "boss",
      "scrap trader",
      "stew cook",
      "lookout",
      "tunnel digger",
      "trap maker",
      "rat catcher",
      "shaman",
      "mushroom farmer",
    ],
    rooms: [
      "The crawl",
      "The scrap market",
      "The stew pot",
      "The heaps",
      "The boss's pit",
      "The digging",
      "The loot pile",
      "The mould garden",
      "The big idol",
      "The holes",
    ],
    door: "a crawl hole behind a heap of rocks",
    model: "warren",
  },
  rat: {
    words: "a ratfolk warren",
    people: "ratfolk",
    styles: [["rat_market"], ["rat_burrow", /\b(?:burrows?|earth|roots?)\b/iu]],
    roles: ["warren mother", "peddler", "cook", "lookout", "healer", "digger", "map seller", "root farmer"],
    rooms: [
      "The bolt hole",
      "The market",
      "The warm kitchen",
      "The nests",
      "The mother's room",
      "The diggings",
      "The larder",
      "The root beds",
      "The bone shrine",
      "The nests of the clans",
    ],
    door: "a burrow mouth among roots",
    model: "warren",
  },
  fungus: {
    words: "a town of mushroom folk",
    people: "fungal",
    styles: [["fungus_spore"], ["fungus_rot", /\b(?:rot\w*|decay|compost|old)\b/iu]],
    roles: ["eldest", "spore trader", "keeper of the resting ring", "warden", "tender", "dream singer", "healer"],
    rooms: [
      "The soft door",
      "The ring",
      "The resting ring",
      "The sleeping beds",
      "The eldest's hollow",
      "The rot works",
      "The dew stores",
      "The young beds",
      "The first root",
      "The stalks",
    ],
    door: "a damp cleft ringed with toadstools",
    model: "cavern city",
  },
  water: {
    words: "a town in flooded caves",
    people: "merfolk",
    styles: [["water_reef"]],
    roles: ["tide speaker", "pearl trader", "keeper of the dry rooms", "reef guard", "net maker", "healer", "diver"],
    rooms: [
      "The dry stair",
      "The tide hall",
      "The dry rooms",
      "The sleeping pools",
      "The speaker's pool",
      "The net lofts",
      "The stores",
      "The weed beds",
      "The pearl shrine",
      "The pool homes",
    ],
    door: "a sea cave above the tide line",
    model: "cavern city",
  },
  human: {
    words: "a town dug out below ground",
    styles: [
      ["human_mine", /\b(?:mines?|mining|salt|ore)\b/iu],
      ["human_street"],
      ["human_machine", /\b(?:machines?|engines?|reactors?|colony)\b/iu],
    ],
    roles: [
      "elder",
      "trader",
      "innkeeper",
      "gate guard",
      "miner",
      "healer",
      "lamplighter",
      "mushroom farmer",
      "carpenter",
      "priest",
      "cook",
    ],
    rooms: [
      "The way in",
      "The main gallery",
      "The inn",
      "The sleeping rows",
      "The elder's room",
      "The workings",
      "The stores",
      "The mushroom beds",
      "The chapel",
      "The dug homes",
    ],
    door: "timbered doors in a hillside",
    model: "mine",
  },
  vampire: {
    words: "a hidden court below ground that wakes at dusk",
    people: "vampire",
    styles: [["vampire_court"], ["vampire_bone", /\b(?:bones?|skulls?|catacombs?)\b/iu]],
    roles: ["elder", "broker", "keeper of the guest cells", "tunnel guard", "archivist", "watcher", "envoy"],
    rooms: [
      "The hidden door",
      "The long hall",
      "The guest cells",
      "The sleeping niches",
      "The audience room",
      "The archive",
      "The cellars",
      "The pale garden",
      "The old altar",
      "The niches",
    ],
    door: "a crypt door with a new lock",
    model: "crypt",
  },
  bunker: {
    words: "an underground bunker behind a blast door",
    styles: [
      ["bunker_family", /\b(?:shelters?|famil\w*|community|survivors?|refuge)\b/iu],
      ["bunker_military", /\b(?:militar\w*|army|soldiers?|base|redoubt|command)\b/iu],
      ["bunker_silo", /\b(?:silos?|missiles?|rockets?)\b/iu],
      ["bunker_cult", /\b(?:cult\w*|church|faith\w*|prophet|chapel)\b/iu],
      ["bunker_research", /\b(?:research|labs?|laborator\w*|scien\w*|site)\b/iu],
      ["bunker_colony", /\b(?:colon\w*|planet|moon|outpost)\b/iu],
    ],
    fallen: "bunker_raider",
    roles: [
      "overseer",
      "quartermaster",
      "canteen cook",
      "door guard",
      "mechanic",
      "medic",
      "hydroponics tender",
      "scout",
      "radio operator",
      "teacher",
      "water keeper",
      "electrician",
      "scavenger",
      "security chief",
    ],
    rooms: [
      "The airlock",
      "The common hall",
      "The canteen",
      "The bunk rooms",
      "The control room",
      "The machine room",
      "The stores",
      "The grow room",
      "The quiet room",
      "The living quarters",
    ],
    door: "a blast door in a hillside, with vent pipes in the grass above it",
    model: "bunker",
  },
};

/** The names of peoples who have their own; the others go by the setting's. */
export const WORLD_HOLD_NAMES: Partial<
  Record<WorldHoldKind, { given: readonly string[]; family: readonly string[]; order: "given-family" | "given" }>
> = {
  dwarf: {
    given:
      "Borin Hilda Torvek Gerda Orsik Dagna Rurik Helja Kelda Brottor Vistra Harbek Eldeth Gunnlod Ulfgar Mardred Tormund Audhild Einkil Riswynn".split(
        " ",
      ),
    family:
      "Stonehand Ironbrow Coalbeard Deepdelver Hammerfall Copperkettle Granitefist Lampwright Anvilsong Orefinder".split(
        " ",
      ),
    order: "given-family",
  },
  drow: {
    given: "Ilvara Zekar Sorn Maelith Phaedre Velkyn Quenthe Ryltar Shri Nadal Virna Jhael Tebryn Xune Alaun Miz".split(
      " ",
    ),
    family: "Vandreth Xorlath Thaeyr Desparr Noquar Helvi Arabeth Kilsharr".split(" "),
    order: "given-family",
  },
  gnome: {
    given: "Fibble Nyx Boddy Tana Wrenn Zook Ella Orla Dimble Roon Lini Gerbo Nissa Seebo".split(" "),
    family: "Nackle Turnbolt Sparrowick Murnig Beren Fizzwhistle Tinderspark".split(" "),
    order: "given-family",
  },
  goblin: {
    given: "Snik Grot Mozz Yig Rukka Skab Dregga Pok Nib Vex Zarg Lug Tikka Bosk".split(" "),
    family: ["Snik"],
    order: "given",
  },
};

const PEOPLES: ReadonlyArray<readonly [WorldHoldKind, RegExp]> = [
  ["drow", /\b(?:drow|dark el(?:f|ves|ven))\b/iu],
  ["dwarf", /\b(?:dwarfs?|dwarves|dwarven|duergar)\b/iu],
  ["gnome", /\b(?:gnomes?|gnomish|svirfneblin)\b/iu],
  ["goblin", /\b(?:goblins?|kobolds?)\b/iu],
  ["rat", /\b(?:rat|mouse)[- ]?(?:folk|people|kin)\b/iu],
  ["fungus", /\b(?:mushroom|fung(?:al|us))[- ]?(?:folk|people|kin|beings)\b|\bmyconids?\b/iu],
  ["water", /\b(?:mer-?folk|water[- ]people)\b/iu],
  ["vampire", /\bvampires?\b/iu],
];
const BUNKER =
  /\b(?:bunkers?|(?:fallout|bomb|air[- ]raid|nuclear) shelters?|missile silos?|blast door|(?:vault|shelter|silo)[- ]\d+)\b/iu;
/** Says a place is below ground, and not merely by one. A town "in the hills" stands among them (Werewolf playtest N102,
 *  2027-01-01: a mill town with "old caves in the hills" was built as an underground complex). */
const BELOW =
  /\b(?:underground|subterranean|under(?:dark|mountain|city)|deep (?:hold|halls?|city)|cavern city|(?:under|beneath|below|inside) (?:the |a |its )?(?:mountains?|ground|earth|hills?|rock|caves?|caverns?)|(?:within|into|in) (?:the |a |its )?(?:mountain|ground|earth|hill|rock|caves?|caverns?)|(?:carved|cut|dug|delved|hewn)\b[^.;]{0,30}\b(?:mountain|rock|stone|earth|hill)(?:side)?)\b/iu;
const DWARF_HALLS = /\b(?:holds?|halls?|delv\w*|mines?|mountainhome|strongholds?)\b/iu;
/** What a place only lies by, trades with or fights is not what it is. */
const ONLY_NEAR =
  /\b(?:near|above|over|beside|by|outside|against|with|between|toward|towards|from|fears?|hates?|raided|threatened|once|former(?:ly)?|looks? (?:out|down) on)\b[^,.;]*/giu;

/** The kind of underground settlement a place's name and note make it, or null for one under the sky. */
export function worldHoldKindOf(name: string, note: string | undefined): WorldHoldKind | null {
  const said = `${name}. ${(note ?? "").replace(ONLY_NEAR, " ")}`;
  if (/\b(?:on the surface|above ground)\b/iu.test(note ?? "")) return null;
  if (BUNKER.test(said)) return "bunker";
  const people = PEOPLES.find(([, words]) => words.test(said))?.[0];
  if (people === "drow") return people;
  if (people === "dwarf" && DWARF_HALLS.test(said)) return people;
  if (!BELOW.test(said)) return null;
  return people ?? "human";
}

/** The look a hold has: the one its words call for, else one its seed picks among those no other hold of its kind has. */
export function worldHoldStyle(kind: WorldHoldKind, words: string, random: () => number, used: ReadonlySet<string>) {
  const { styles } = WORLD_HOLD_KINDS[kind];
  const called = styles.find(([, by]) => by?.test(words));
  const free = styles.filter(([style]) => !used.has(style));
  const pool = free.length ? free : styles;
  const drawn = pool[Math.floor(random() * pool.length)]!;
  return (called ?? drawn)[0];
}

/** What the Game Master is told of one the party is in. */
export function worldHoldLine(place: { name: string; hold?: WorldPlaceHold }): string {
  if (!place.hold) return "";
  const kind = WORLD_HOLD_KINDS[place.hold.kind];
  const style = UNDERGROUND_STYLES.find((each) => each.id === place.hold!.style);
  const look = style ? ` Its stone is ${style.stone}, its light ${LIGHT[style.light] ?? "from lamps"}.` : "";
  const folk = kind.people ? ` Most who live here are of the ${kind.people} people.` : "";
  return `${place.name} is ${kind.words}, entered by ${kind.door}.${look}${folk} All of it lies underground: no sky, sun, rain or snow reaches it, whatever the weather above, and day and night are only what its people keep.`;
}
const LIGHT: Record<string, string> = {
  lava: "the glow of molten rock",
  oil: "from oil lamps",
  fire: "from braziers and torches",
  magic: "from cold magic lights",
  fungus: "from glowing fungus",
  crystal: "from glowing crystals",
  electric: "from electric lamps",
};
