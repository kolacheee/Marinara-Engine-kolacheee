// ──────────────────────────────────────────────
// Peoples who are not human (world generator 9). Drawn from the non-human peoples that nearly every
// culture records, sorted into eight archetypes by how they deal with humans: hidden neighbours,
// bargainers, tempters, tricksters, wardens, devourers, watchers and elder exiles.
//
// Each setting draws on its own lore: a fantasy world on European, Slavic, jinn, West African and
// Polynesian traditions; a wuxia world on Chinese ones; a modern world on the same beings as people
// meet them now (the rock the road bends around, the crossroads at midnight); a wasteland on the spirits
// of the ruins. A sci-fi world's peoples are species, built from a body, a sense, a life cycle and a
// mind the archetype allows, with at most one broad pop-culture skin (observer greys, a warrior caste).
//
// A people's temperament (malevolent, untrustworthy, aloof, kindly) decides its stance and which of its
// rules it keeps, so the two never contradict. Each gets a want, an offer and its price, a ward, one
// named figure, and how it stands with the world's other peoples. All of it a pure function of the
// world, its kit and its seed.
// ──────────────────────────────────────────────
import type { WorldKit } from "../../schemas/world-kit.schema.js";
import { ARCHETYPES } from "./people-archetypes.js";
import type { CompiledWorld, WorldPlace } from "./compile.js";
import { worldStream, worldTerrainEntries } from "./compile.js";
import {
  WORLD_PEOPLE_ARCHETYPES,
  WORLD_PEOPLE_TEMPERS,
  type WorldBriefPeople,
} from "../../schemas/world-brief.schema.js";

export { WORLD_PEOPLE_ARCHETYPES, WORLD_PEOPLE_TEMPERS };

export type WorldPeopleArchetype = (typeof WORLD_PEOPLE_ARCHETYPES)[number];
export type WorldPeopleTemper = (typeof WORLD_PEOPLE_TEMPERS)[number];
export const WORLD_PEOPLE_STANCES = Object.freeze(["friendly", "wary", "aloof", "hostile"] as const);
export type WorldPeopleStance = (typeof WORLD_PEOPLE_STANCES)[number];

export interface WorldPeople {
  id: string;
  /** Brought in by the story in play: the world's history never told their past, so it is told with them. */
  added?: true;
  /** What they are called ("the Hollvar", "the Neighbours"), and what humans call them. */
  name: string;
  nick: string;
  archetype: WorldPeopleArchetype;
  /** What kind of being, in the setting's words ("hill-folk", "fox spirits", "a hive species"). */
  kind: string;
  temper: WorldPeopleTemper;
  stance: WorldPeopleStance;
  /** How they look, in one or two sentences; for a species, its body and senses. */
  form: string;
  /** A species' mind, why it is here and how it misreads humans; empty for folk. */
  nature: string[];
  /** The rules they keep and a visitor should know, two or three, all fitting their temper. */
  rules: string[];
  /** What they want now, what they offer and at what price, and what wards them off. */
  want: string;
  offer: string;
  ward: string;
  /** One of them a GM can put in a scene. */
  figure: { name: string; role: string; quirk: string };
  /** Someone outside them who knows them: a survivor, a returned abductee, a defector. */
  contact?: { name: string; role: string };
  /** How they stand with each of the world's other peoples, by id. */
  relations: Array<{ id: string; text: string }>;
  /** Where they live, and the settlement nearest it. */
  home: { x: number; y: number };
  nearId: string;
  haunt: string;
  /** What they did in the world's past, for its history ({near} is the nearest settlement). */
  deeds: string[];
}

type Frame = "europe" | "china" | "modern" | "wasteland" | "species";

/** One tradition's take on an archetype. A rule starting "!" is kept only by a malevolent people, one
 *  starting "~" only by one that is not. */
interface Variant {
  kind: string;
  /** The tradition it comes from: a world prefers peoples of one tradition. */
  from?: string;
  /** Quirks of its own, in place of the archetype's (a war machine is not "always hungry"). */
  quirks?: string[];
  /** A wuxia people's own surname (Hu for foxes); its members all carry it. */
  surname?: string;
  /** Overrides the archetype's tempers where this tradition's beings lean otherwise. */
  temper?: Partial<Record<WorldPeopleTemper, number>>;
  /** Names humans use; for modern and wasteland worlds, also their name. */
  nicks: string[];
  forms: string[];
  haunts: string[];
  rules: string[];
  wants: string[];
  offers: string[];
  wards: string[];
  roles: string[];
  deeds: string[];
}

export interface Archetype {
  temper: Partial<Record<WorldPeopleTemper, number>>;
  /** Which ground they make their home in, best first. */
  ground: RegExp[];
  /** Far from roads and towns (true), or among them (false). */
  remote: boolean;
  quirks: string[];
  variants: Partial<Record<Frame, Variant[]>>;
}

// ── Species (sci-fi): a body, a sense, a life cycle and a mind, each allowed by the archetype ──
// After Cohen & Stewart and Kershenbaum: what a being senses, how it reproduces and what counts as an
// individual decide how alien it reads; humanlike shapes are a rare roll and always uncanny.
interface SpeciesPart {
  text: string;
  fits: WorldPeopleArchetype[];
  /** What this part is, for the parts it cannot go with. */
  tags?: string[];
  /** Tags a part chosen with it must not have; `needs`: a tag one of them must have. */
  excludes?: string[];
  needs?: string;
  /** A rule of theirs that comes from this part, one a GM can play. */
  rule?: string;
}
const BODIES: SpeciesPart[] = [
  {
    text: "Radially built, with five grasping arms around a central body and no front or back",
    fits: ["warden", "elder", "bargainer", "watcher"],
    rule: "They have no back to turn: to them, a human who turns away has ended the conversation, and maybe the treaty.",
  },
  {
    text: "A colony: each 'person' is a swarm of fist-sized units that come apart and rejoin",
    fits: ["hidden", "devourer", "watcher"],
    tags: ["collective", "no-skin"],
    rule: "A swarm that loses units loses memories; whoever harms a few has harmed what they know, and they keep count.",
  },
  {
    text: "Segmented and armoured, six-limbed, the size of a horse, with jaws that open in four",
    fits: ["devourer", "tempter", "elder"],
  },
  {
    text: "Boneless and shape-shifting, able to copy a face and a skin in minutes",
    fits: ["trickster", "hidden", "tempter"],
    tags: ["skin", "passes"],
    rule: "A copied face is a compliment among them; refusing to be copied is an insult.",
  },
  {
    text: "A rooted giant that never moves, served by small mobile bodies it grows for the purpose",
    fits: ["warden", "elder", "bargainer"],
    tags: ["rooted"],
    excludes: ["travel"],
    rule: "To insult a bud is to insult the tree, and the tree never moves away from a grudge.",
  },
  {
    text: "Small and many, knee-high, living in troops of dozens that share one name",
    fits: ["trickster", "hidden", "bargainer"],
    tags: ["collective"],
    rule: "A promise made to one of a troop is made to all of it, and all of it will come to collect.",
  },
  {
    text: "Humanlike, convergent almost perfectly, which is exactly what makes them uncanny: the joints bend a little too far",
    fits: ["watcher", "hidden", "tempter"],
    tags: ["humanlike", "passes"],
  },
  {
    text: "Post-biological: minds running in machine bodies built for the task at hand",
    fits: ["elder", "watcher", "devourer", "bargainer"],
    tags: ["machine", "no-skin"],
    rule: "Each of them is backed up somewhere; killing one is an insult, not a death, and they reply in kind.",
  },
  {
    text: "Floating gas-bladders trailing stinging tendrils, kept in pressurised envelopes off their own world",
    fits: ["bargainer", "watcher", "elder"],
    tags: ["sealed"],
  },
];
const SENSES: SpeciesPart[] = [
  {
    text: "they sense electric fields and speak in flickers of current",
    fits: ["watcher", "devourer", "hidden"],
    rule: "They read a human's nerves like a face: fear and lies show, and only shielding or real calm hides them.",
  },
  {
    text: "they speak in scent, and a contract among them is a chemical",
    fits: ["bargainer", "warden"],
    tags: ["scent"],
    excludes: ["sealed", "machine"],
    rule: "A deal is sealed by trading scent; anyone who has worn their mark is known to them for life.",
  },
  {
    text: "they talk in colour that ripples across their skin, faster than human eyes follow",
    fits: ["trickster", "tempter", "bargainer"],
    excludes: ["no-skin"],
    rule: "In the dark they are mute; a meeting in unlit rooms is a meeting where they cannot speak.",
  },
  {
    text: "they hear and speak in infrasound and see by echo",
    fits: ["elder", "devourer", "warden"],
    rule: "A human whisper is beneath their notice and a deep hum is a shout; engines idling near them are a threat.",
  },
  {
    text: "they are radio-native, talking in signal",
    fits: ["devourer", "hidden", "bargainer"],
    rule: "A ship running silent is invisible to them, and a ship broadcasting is shouting in their ear.",
  },
  {
    text: "they think and speak very slowly, a sentence a day, and use fast proxies for everything else",
    fits: ["elder", "warden"],
    tags: ["slow"],
    rule: "A proxy cannot bind them; only the slow self agrees, and the answer takes a season.",
  },
  {
    text: "they read touch and vibration through the ground, and are deaf to the air",
    fits: ["hidden", "warden", "trickster"],
    tags: ["deaf"],
    rule: "Footsteps are speech to them: marching is a threat, a dance a greeting, and stamping an insult.",
  },
];
const LIVES: SpeciesPart[] = [
  {
    text: "They hatch in thousands and few survive; they do not grieve the young.",
    fits: ["devourer", "trickster", "hidden"],
    tags: ["callous"],
    excludes: ["machine"],
  },
  {
    text: "They live through stages, each with a different mind; the adult does not remember being the larva.",
    fits: ["tempter", "trickster", "watcher"],
    excludes: ["machine"],
    rule: "An adult is not bound by anything it agreed to as a larva, and they find it strange that humans are.",
  },
  {
    text: "They live for millennia and breed rarely; each birth is a political event.",
    fits: ["elder", "warden", "bargainer"],
    excludes: ["collective"],
    rule: "A child among them is a treaty: a birth can end a feud, and a death of the young starts one.",
  },
  {
    text: "They live forty years, and their old are ancient by their own reckoning.",
    fits: ["trickster", "devourer", "hidden"],
    excludes: ["machine", "slow"],
    rule: "Their generations are short: a deal outlives the ones who made it, and their grandchildren will hold humans to it.",
  },
  {
    text: "They sleep for centuries between active lives, and wake to a changed galaxy.",
    fits: ["elder", "watcher", "devourer"],
    tags: ["sleep"],
    rule: "A promise made to a sleeper's forebears still binds the sleeper, and they wake expecting it kept.",
  },
  {
    text: "They bud clones; a family is one person many times over.",
    fits: ["bargainer", "hidden", "watcher"],
    excludes: ["machine"],
    rule: "One clone answers for every other of its line, debts and insults included.",
  },
  {
    text: "They are made, not born: each new body is built and filled from an archive.",
    fits: ["elder", "watcher", "devourer", "bargainer"],
    needs: "machine",
  },
];
const MINDS: SpeciesPart[] = [
  {
    text: "A hive: individuals are limbs, the mind lives in a queen or a network, and they cannot understand why a human would refuse an order.",
    fits: ["devourer", "watcher", "warden"],
    tags: ["collective"],
    rule: "Nothing a single one of them agrees to binds; only the hive's voice does.",
  },
  {
    text: "Consensus minds that decide nothing alone; they find human leaders frightening.",
    fits: ["bargainer", "warden", "hidden"],
    tags: ["collective"],
    rule: "Nothing one of them promises binds until their quorum meets, and the quorum meets when it meets.",
  },
  {
    text: "Solitary minds that meet only to trade or breed; they find human crowds a kind of madness.",
    fits: ["bargainer", "elder", "devourer"],
    excludes: ["collective", "machine", "rooted"],
    rule: "They deal with one human at a time; a delegation is taken as an ambush.",
  },
  {
    text: "They have no sense of the far future, and hear human promises about next year as poetry.",
    fits: ["trickster"],
    tags: ["now"],
    excludes: ["slow", "future", "sleep"],
  },
  {
    text: "They cannot lie in their own medium, and assume no one can.",
    fits: ["bargainer", "hidden", "warden"],
    excludes: ["skin"],
    rule: "A human caught in one lie is believed in nothing afterwards.",
  },
  {
    text: "Ranked minds: every relation is above or below, and an equal is a contradiction.",
    fits: ["tempter", "elder", "devourer"],
    tags: ["ranked"],
    excludes: ["collective"],
    rule: "Speak to the highest-ranked of them present, or be ignored; invoking a greater one's name halts a lesser.",
  },
  {
    text: "Minds that merge and part; who they are changes from meeting to meeting.",
    fits: ["trickster", "watcher", "tempter"],
    tags: ["fluid"],
    rule: "The one who made a promise may not exist by the next meeting; they bargain for the next one too.",
  },
];
const ORIGINS: SpeciesPart[] = [
  {
    text: "They are keeping humanity in a quarantine, or a zoo, and have not said which.",
    fits: ["watcher", "warden", "elder"],
  },
  {
    text: "They are refugees from a dead star, and hide because they lost one war already.",
    fits: ["hidden", "elder"],
  },
  {
    text: "They are scouts for something that is still coming.",
    fits: ["watcher", "tempter", "devourer", "hidden"],
    tags: ["travel", "future"],
  },
  { text: "They are what is left of a war, outliving the ones who began it.", fits: ["devourer", "elder"] },
  { text: "They are a weapon that escaped, bred for a war that ended without them.", fits: ["devourer"] },
  {
    text: "They are migrants on a route older than humanity, which now runs through human worlds.",
    fits: ["devourer", "bargainer"],
    tags: ["travel"],
  },
  {
    text: "They are traders working a frontier that happens to include humanity.",
    fits: ["bargainer"],
    tags: ["travel", "future"],
  },
  { text: "They uplift younger species, and expect gratitude for it.", fits: ["tempter", "elder"] },
  { text: "They were here first, and regard the human worlds as their nursery.", fits: ["hidden", "elder"] },
  {
    text: "They are the last of a great trading house, tied now to the one world they hold.",
    fits: ["bargainer", "warden"],
  },
  { text: "They grew up with this world, and its life is their body.", fits: ["warden"] },
  {
    text: "They are pilgrims, crossing human space toward something sacred to them.",
    fits: ["trickster", "bargainer", "tempter"],
    tags: ["travel"],
  },
  {
    text: "They are outcasts of a larger people, exiled here for a crime they will not name.",
    fits: ["trickster", "tempter", "hidden"],
  },
];
/** Broad pop-culture alien types, at most one per species, each only on a body it fits. */
const SKINS: SpeciesPart[] = [
  {
    text: "Humans call them greys, after the abductee stories, and the stories are close.",
    fits: ["watcher"],
    needs: "humanlike",
  },
  {
    text: "Humans see in them the visitors of the old contact cults: serene, wise, come to save us, which is what they want to be seen as.",
    fits: ["tempter"],
    needs: "humanlike",
  },
  {
    text: "The rumours that some humans are not human are about them, and the rumours are true.",
    fits: ["hidden"],
    needs: "passes",
  },
  { text: "They fight as one body, and no fighter that falls is mourned.", fits: ["devourer"], excludes: ["machine"] },
  {
    text: "Their warrior caste lives by an honour code no human has fully learned, and a challenge must be answered.",
    fits: ["elder", "devourer"],
    excludes: ["collective"],
  },
  {
    text: "They are uplifted animals whose makers are long gone, and they joke about it constantly.",
    fits: ["trickster"],
    excludes: ["collective", "machine", "rooted"],
  },
  {
    text: "Some of them are pure energy, bound to the world they guard, seen as lights over the forest.",
    fits: ["warden"],
    excludes: ["rooted", "machine"],
  },
];
const SPECIES_QUIRKS: Array<{ text: string; excludes?: string[] }> = [
  { text: "always arrives a little before the appointed time" },
  { text: "collects human music and plays it back at odd moments", excludes: ["deaf"] },
  { text: "asks every question three times, in three ways" },
  { text: "is unsettled by human laughter", excludes: ["deaf"] },
  { text: "has outlived three human translators" },
  { text: "brings gifts that are exactly the wrong size" },
  { text: "keeps careful records of every human it has met" },
  { text: "is fascinated by human children and asks to see them" },
  { text: "will not discuss its own kind's dead", excludes: ["machine", "callous"] },
  { text: "counts the humans in every room, twice" },
  { text: "treats any human who breaks a promise as dead" },
  { text: "studies human food it cannot eat" },
  { text: "is a heretic among its own, and will not say why" },
];
const HUMAN_NAMES = [
  "Ada Mensah",
  "Ilse Varga",
  "Tomas Reyes",
  "Mei Okonkwo",
  "Rafael Sousa",
  "Noor Haddad",
  "Pieter Lund",
  "Asha Rao",
  "Yuki Brandt",
  "Femi Adeyemi",
  "Lena Kowal",
  "Omar Castell",
];

/** Which archetypes a setting's peoples come from, and how likely each is. */
const ARCHETYPE_WEIGHTS: Record<Frame, Record<WorldPeopleArchetype, number>> = {
  europe: { hidden: 3, bargainer: 2, tempter: 1.5, trickster: 2, warden: 2.5, devourer: 2, watcher: 1.5, elder: 1 },
  china: { hidden: 2, bargainer: 1.5, tempter: 1.5, trickster: 2.5, warden: 2.5, devourer: 2.5, watcher: 2, elder: 1 },
  modern: { hidden: 2.5, bargainer: 2.5, tempter: 2, trickster: 2, warden: 1.5, devourer: 2, watcher: 2, elder: 1 },
  wasteland: {
    hidden: 2.5,
    bargainer: 2.5,
    tempter: 2.5,
    trickster: 1.5,
    warden: 2,
    devourer: 3,
    watcher: 1.5,
    elder: 1.5,
  },
  species: {
    hidden: 1.5,
    bargainer: 2.5,
    tempter: 2,
    trickster: 1.5,
    warden: 1.5,
    devourer: 2,
    watcher: 2.5,
    elder: 2,
  },
};

/** How many peoples a setting has, and whose lore they come from: none in an everyday modern or 1920s world. */
function peopleFrame(kit: WorldKit): { count: number; frame: Frame } {
  const text = JSON.stringify(kit).toLowerCase();
  const uncanny = /supernatural|hidden world|magic|fae|spirit|occult|monster|undead/.test(text);
  // A bigger world has room for more of them: a region's three are a realm's five and a world's eight.
  const scaled = (count: number) => (count ? Math.max(1, Math.round(count * PEOPLES_BY_SCALE[kit.scale])) : 0);
  if (kit.family === "scifi")
    return { count: scaled(kit.scale === "sector" || /alien/.test(text) ? 3 : 0), frame: "species" };
  if (kit.family === "wuxia") return { count: scaled(3), frame: "china" };
  if (kit.family === "fantasy") return { count: scaled(3), frame: "europe" };
  if (kit.family === "wasteland") return { count: scaled(2), frame: "wasteland" };
  return { count: scaled(uncanny ? 2 : 0), frame: "modern" };
}
const PEOPLES_BY_SCALE = { site: 0.67, town: 1, region: 1, realm: 1.67, world: 2.67, sector: 2 } as const;

const STOP = new Set(
  "their them they that this with from which who whom what when where have will were been into over under about other others people peoples folk folks beings being things thing anyone ones some every never always only more most like live lives living".split(
    " ",
  ),
);
const words = (text: string) =>
  new Set(
    text
      .toLowerCase()
      .split(/[^a-z]+/)
      .filter((word) => word.length >= 4 && !STOP.has(word))
      .map((word) => word.replace(/(es|s)$/, "")),
  );

/** The lore a written people's words match best (the river-folk's rusalki, the giants' trolls), if any
 *  matches at all: what it says fills in what the brief leaves out, and nothing that would not fit. */
function matchVariant(
  people: WorldBriefPeople,
  frame: Frame,
): { archetype: WorldPeopleArchetype; variant: Variant } | undefined {
  const said = words([people.name, people.kind, people.form, people.want, people.note].join(" "));
  let best: { archetype: WorldPeopleArchetype; variant: Variant; score: number } | undefined;
  for (const archetype of WORLD_PEOPLE_ARCHETYPES) {
    if (people.archetype && people.archetype !== archetype) continue;
    for (const variant of ARCHETYPES[archetype].variants[frame] ?? []) {
      // What the lore calls them counts twice what it says they look like; one shared look is not enough.
      const named = words([variant.kind, ...variant.nicks].join(" "));
      const looks = words(variant.forms.join(" "));
      const score = [...said].reduce((sum, word) => sum + (named.has(word) ? 2 : looks.has(word) ? 1 : 0), 0);
      if (score >= 2 && (!best || score > best.score)) best = { archetype, variant, score };
    }
  }
  return best && { archetype: best.archetype, variant: best.variant };
}

/** A written people no lore matches: only what fits any people, and what the brief says. */
function bareVariant(people: WorldBriefPeople): Variant {
  return {
    kind: people.kind,
    nicks: [people.name],
    forms: [""],
    haunts: ["a hidden place near {near}"],
    rules: [],
    wants: [""],
    offers: [""],
    wards: [""],
    roles: ["one of them who deals with humans"],
    deeds: [
      "!Folk of {near} who went near the home of the {name} were not seen again.",
      "~A trader of {near} struck a bargain with the {name}, and his family still keeps its terms.",
      "~The {name} warned {near} of a flood the year before it came.",
    ],
  };
}

/** What kind of people the brief's words describe, when it does not say: the first folklore role they fit. */
function guessArchetype(people: WorldBriefPeople): WorldPeopleArchetype {
  const text = [people.kind, people.form, people.want, people.note].join(" ").toLowerCase();
  const signs: Array<[WorldPeopleArchetype, RegExp]> = [
    ["devourer", /\b(eat|eats|devour|hunt|hunts|prey|predator|hunger|swarm|consum)/],
    ["tempter", /\b(tempt|seduc|lure|lures|desire|beaut|lover)/],
    ["bargainer", /\b(trade|trader|merchant|bargain|deal|deals|pact|contract|broker)/],
    ["trickster", /\b(trick|prank|mischie|riddle|joke|fool)/],
    ["warden", /\b(guard|guardian|protect|keep|keeper|warden|defend|sacred)/],
    ["watcher", /\b(watch|observ|study|record|scout|spy)/],
    ["elder", /\b(ancient|elder|old race|first|precursor|before (us|humans|men))/],
  ];
  return signs.find(([, sign]) => sign.test(text))?.[0] ?? "hidden";
}

// ── Names: the setting's own sound, short enough to say at the table ──
type Sound = "north" | "west" | "east" | "desert" | "akan" | "species";
const NAME_SOUNDS: Record<Sound, { onsets: string[]; vowels: string[]; codas: string[] }> = {
  north: {
    onsets: ["h", "s", "v", "b", "d", "g", "f", "k", "l", "m", "n", "r", "th", "sk", "br", "gr", "fr", "dr"],
    vowels: ["a", "e", "i", "o", "u", "ei", "au", "y"],
    codas: ["r", "n", "l", "nd", "rn", "k", "s", "ll", "", "m"],
  },
  west: {
    onsets: ["c", "b", "d", "f", "g", "l", "m", "n", "r", "s", "t", "br", "gl", "cr", "fi"],
    vowels: ["a", "e", "i", "o", "ai", "ea", "ui", "ia"],
    codas: ["", "n", "r", "ll", "ch", "dh", "nn", "th"],
  },
  east: {
    onsets: ["v", "z", "m", "l", "r", "d", "b", "s", "k", "ch", "zh", "sv", "br", "dr", "y"],
    vowels: ["o", "a", "e", "i", "u", "ya", "ye"],
    codas: ["", "", "n", "v", "sk", "sh", "l"],
  },
  desert: {
    onsets: ["z", "s", "kh", "m", "n", "r", "b", "f", "h", "d", "sh", "q", "j"],
    vowels: ["a", "i", "u", "aa", "ii", "a"],
    codas: ["", "n", "r", "d", "m", "l", "h", "z"],
  },
  akan: {
    onsets: ["k", "kw", "b", "d", "f", "m", "n", "s", "t", "y", "ny", "ab", "ad", "w"],
    vowels: ["a", "e", "o", "u", "i", "ua"],
    codas: ["", "", "", "n", "m"],
  },
  species: {
    onsets: ["k", "t", "q", "x", "v", "s", "z", "r", "n", "kh", "tl", "ss"],
    vowels: ["a", "e", "i", "o", "u", "aa", "ei"],
    codas: ["", "", "k", "t", "x", "r", "sh", "'"],
  },
};

/** Surnames that mark a people in Chinese lore (Hu for foxes, Huang for weasels, Long for dragons) go only
 *  to them; everyone else draws from the rest. */
const CHINA_SURNAMES = [
  "Yun",
  "Qing",
  "Mo",
  "Shan",
  "Lan",
  "Xuan",
  "Su",
  "Lu",
  "Shen",
  "Jiang",
  "Wei",
  "Zhou",
  "Han",
  "Tang",
  "Fang",
  "Xie",
];
const CHINA_GIVEN = [
  "Qingyun",
  "Xiaoyue",
  "Wuming",
  "Lanzhi",
  "Feiyan",
  "Mingyu",
  "Shuang",
  "Jinglan",
  "Yaoshi",
  "Baozhu",
  "Zhiyuan",
  "Ruolan",
  "Changfeng",
  "Yuhan",
  "Qiuse",
  "Hanshan",
  "Xueying",
  "Pingan",
  "Muyun",
  "Shaoqing",
  "Yinxue",
  "Jianyu",
  "Lingxi",
  "Wenjing",
  "Zhaoyang",
  "Sanniang",
  "Liuyi",
  "Huaiyu",
  "Xiangjun",
  "Ziyan",
];
/** Human names of each fantasy tradition, for the humans who know a people. */
const TRADITION_HUMANS: Record<string, string[]> = {
  north: ["Sigrid", "Halldor", "Asa", "Gunnar", "Ragna", "Einar", "Thora", "Bjarni", "Helga", "Orm", "Gudrun", "Ketil"],
  west: ["Brid", "Tomas", "Nora", "Eamon", "Siobhan", "Padraig", "Maura", "Cathal", "Una", "Fergus", "Deirdre", "Colm"],
  east: [
    "Vasilisa",
    "Ivan",
    "Marya",
    "Fyodor",
    "Darya",
    "Pyotr",
    "Olena",
    "Bogdan",
    "Yaroslava",
    "Mikula",
    "Zlata",
    "Danilo",
  ],
  desert: [
    "Yusuf",
    "Layla",
    "Harun",
    "Zaynab",
    "Karim",
    "Shirin",
    "Faris",
    "Nasrin",
    "Tariq",
    "Maryam",
    "Idris",
    "Samira",
  ],
  akan: ["Kwame", "Ama", "Kofi", "Efua", "Yaw", "Akosua", "Kwabena", "Abena", "Kwesi", "Adwoa", "Kojo", "Esi"],
};

const FOLK_NAMES: Record<"modern" | "wasteland", string[]> = {
  modern: [
    "Hollin",
    "Vane",
    "Ashdown",
    "Marsh",
    "Tully",
    "Quill",
    "Rook",
    "Fenwick",
    "Sallis",
    "Oakes",
    "Penhale",
    "Greaves",
    "Marlow",
    "Thorne",
    "Abernathy",
    "Kestrel",
    "Lowe",
    "Pruitt",
    "Danvers",
    "Holloway",
    "Crane",
    "Ellery",
    "Moss",
    "Wren",
  ],
  wasteland: [
    "Rust",
    "Lamp",
    "Tally",
    "Glass",
    "Brass",
    "Nine",
    "Cinder",
    "Ozone",
    "Patch",
    "Wick",
    "Copper",
    "Dusk",
    "Flint",
    "Mercy",
    "Sparrow",
    "Gauge",
    "Hollow",
    "Bishop",
    "Tinker",
    "Ash",
    "Juniper",
    "Solder",
    "Lark",
    "Vesper",
  ],
};

function syllableName(sound: Sound, random: () => number, taken: Set<string>): string {
  const { onsets, vowels, codas } = NAME_SOUNDS[sound];
  const pick = <T>(items: readonly T[]) => items[Math.floor(random() * items.length)]!;
  for (let attempt = 0; attempt < 30; attempt++) {
    const syllables = random() < 0.75 ? 2 : 1;
    const parts: string[] = [];
    for (let i = 0; i < syllables; i++) parts.push(pick(onsets) + pick(vowels));
    if (new Set(parts).size < parts.length) continue;
    let name = parts.join(sound === "species" && random() < 0.3 ? "'" : "");
    name += pick(codas);
    name = name.replace(/'+$/, "").replace(/'{2,}/g, "'");
    name = name[0]!.toUpperCase() + name.slice(1);
    if (
      name.length < (sound === "species" ? 4 : 5) ||
      name.length > 9 ||
      /(.)\1\1/.test(name) ||
      taken.has(name.toLowerCase())
    )
      continue;
    taken.add(name.toLowerCase());
    return name;
  }
  return `Kin ${taken.size + 1}`;
}

function weighted<K extends string>(weights: Partial<Record<K, number>>, random: () => number): K {
  const entries = Object.entries(weights).filter(([, weight]) => (weight as number) > 0) as Array<[K, number]>;
  const total = entries.reduce((sum, [, weight]) => sum + weight, 0);
  let roll = random() * total;
  for (const [key, weight] of entries) if ((roll -= weight) < 0) return key;
  return entries[entries.length - 1]![0];
}

const STANCE: Record<WorldPeopleTemper, WorldPeopleStance[]> = {
  malevolent: ["hostile"],
  untrustworthy: ["friendly", "wary", "wary"],
  aloof: ["aloof"],
  kindly: ["friendly"],
};
/** How a people stands, as the GM reads it. */
function standingWords(people: WorldPeople): string {
  if (people.temper === "malevolent") return "malevolent, and hostile to humans";
  if (people.temper === "aloof") return "they want to be left alone";
  if (people.temper === "kindly") return "kindly to humans, in their own way";
  return people.stance === "friendly"
    ? "friendly to humans, but not to be trusted"
    : "wary of humans, and not to be trusted";
}

/** How two of a world's peoples stand with each other, told from both sides ({other} is the other). */
function relation(
  a: WorldPeopleArchetype,
  b: WorldPeopleArchetype,
  random: () => number,
  close: boolean,
): [string, string] {
  const flip = ([x, y]: [string, string]): [string, string] => [y, x];
  if (b === "devourer" && a !== "devourer") return flip(relation(b, a, random, close));
  if (a === "devourer") return ["hunt the {other} when they can", "fear the {other} and keep watch for them"];
  if (b === "bargainer") return flip(relation(b, a, random, close));
  if (a === "bargainer")
    return random() < 0.5
      ? ["hold an old debt of the {other}", "owe the {other} a debt they resent"]
      : ["trade with the {other}, warily", "trade with the {other}, warily"];
  if ((a === "tempter" && b === "warden") || (a === "warden" && b === "tempter"))
    return ["are old enemies of the {other}", "are old enemies of the {other}"];
  if (b === "elder") return flip(relation(b, a, random, close));
  if (a === "elder") return ["remember when the {other} served them", "still pay the {other} a grudging respect"];
  if (b === "trickster") return flip(relation(b, a, random, close));
  if (a === "trickster")
    return ["play tricks on the {other}", "are the butt of tricks played by the {other}, and resent it"];
  return close && random() < 0.6
    ? ["are rivals of the {other} for the same ground", "are rivals of the {other} for the same ground"]
    : ["keep apart from the {other}", "keep apart from the {other}"];
}

/** Whether a tagged line suits a temper: "!" only the malevolent, "~" any but them, "^" any but the aloof. */
function suits(line: string, temper: WorldPeopleTemper): boolean {
  if (line.startsWith("!")) return temper === "malevolent";
  if (line.startsWith("~")) return temper !== "malevolent";
  if (line.startsWith("^")) return temper !== "aloof";
  return true;
}
const untag = (line: string) => line.replace(/^[!~^*]/, "");

/** A fantasy world's peoples share one tradition (the hill-folk and the trolls; the domovoi and the
 *  rusalki), so a world is never a museum of every culture at once. */
const TRADITION_WEIGHTS: Record<string, number> = { west: 3, north: 2, east: 2, akan: 1.5, desert: 1.5 };

/** What a malevolent people holds out, when its lore has no darker offer of its own. */
const LURES: Record<WorldPeopleArchetype, string> = {
  hidden: "nothing now; whatever they hold out is bait",
  bargainer: "bargains that cannot be won, worded to ruin",
  tempter: "everything a human could want, as bait",
  trickster: "gifts that fail the moment they are needed",
  warden: "nothing; their land is closed to humans now",
  devourer: "nothing",
  watcher: "nothing honest; what they hand back is meant to be tracked",
  elder: "nothing; humans had their chance",
};

const cache = new Map<string, WorldPeople[]>();

/** The world's non-human peoples (generator 9), the same for the same world every time. */
export function worldPeoples(
  kit: WorldKit,
  world: CompiledWorld,
  written: readonly WorldBriefPeople[] = [],
): WorldPeople[] {
  return buildPeoples(kit, world, written);
}

/**
 * Peoples the story brings in during play (a Game Master's `[world: fact="people"]`), made the same way
 * as the world's own the first time they appear, each from its own name's dice, so one added later never
 * changes those before it. Their home is by the place they were brought in at, away from the world's own.
 */
export function worldAddedPeoples(
  kit: WorldKit,
  world: CompiledWorld,
  written: readonly WorldBriefPeople[],
  added: readonly WorldBriefPeople[],
): WorldPeople[] {
  const out: WorldPeople[] = [];
  for (const spec of added) {
    const avoid = [...worldPeoples(kit, world, written), ...out];
    out.push(...buildPeoples(kit, world, [spec], { stream: spec.name.toLowerCase(), avoid }));
  }
  return out;
}

function buildPeoples(
  kit: WorldKit,
  world: CompiledWorld,
  written: readonly WorldBriefPeople[],
  story?: { stream: string; avoid: readonly WorldPeople[] },
): WorldPeople[] {
  if (world.generatorVersion < 9) return [];
  const { count, frame } = peopleFrame(kit);
  if (!count && !written.length) return [];
  const key = JSON.stringify([
    story?.stream,
    story?.avoid.map((people) => people.id),
    world.seed,
    world.generatorVersion,
    kit.id,
    kit.family,
    kit.scale,
    world.ground.length,
    written,
  ]);
  const hit = cache.get(key);
  if (hit) return hit;
  const random = story ? worldStream(world.seed, "peoples", "added", story.stream) : worldStream(world.seed, "peoples");
  const pick = <T>(items: readonly T[]) => items[Math.floor(random() * items.length)]!;
  const pickSome = <T>(items: readonly T[], n: number) =>
    items
      .map((item) => ({ item, order: random() }))
      .sort((a, b) => a.order - b.order)
      .slice(0, n)
      .map((each) => each.item);
  const fresh = (items: readonly string[], used: Set<string>) => {
    const left = items.filter((item) => !used.has(item));
    const chosen = pick(left.length ? left : items);
    used.add(chosen);
    return chosen;
  };
  const terrain = worldTerrainEntries(kit);
  const entryAt = (cell: number) =>
    terrain.find((entry) => entry.id === world.terrain[parseInt(world.ground[cell]!, 36)]) ?? { id: "", kind: "open" };
  const settlements = world.places.filter((place) => place.rank !== undefined);
  const placed = new Set(world.places.map((place) => place.at.y * world.width + place.at.x));
  const roads = new Set(world.links.flatMap((link) => link.path ?? []));
  const taken = new Set(world.places.map((place) => place.name.toLowerCase()));
  const used = new Set<WorldPeopleArchetype>();
  const usedParts = new Set<string>();
  const usedLines = new Set<string>();
  let tradition = frame === "europe" ? weighted(TRADITION_WEIGHTS, random) : undefined;
  const traditions = new Set(tradition ? [tradition] : []);
  const homes: Array<{ x: number; y: number }> = [];
  const peoples: WorldPeople[] = [];
  // The brief's own peoples first, as written; the world draws more only to make up its number, each of a
  // kind none of the others is.
  for (const people of written) taken.add(people.name.toLowerCase().replace(/^the /, ""));
  for (const people of story?.avoid ?? []) {
    taken.add(people.name.toLowerCase());
    taken.add(people.figure.name.toLowerCase());
    homes.push(people.home);
  }
  const specs: Array<WorldBriefPeople | undefined> = [];
  const total = story ? written.length : written.length + Math.max(0, count - written.length);
  for (let index = 0; index < total && settlements.length; index++) {
    const spec = written[index];
    let archetype: WorldPeopleArchetype;
    let variant: Variant;
    if (spec) {
      const match = matchVariant(spec, frame);
      archetype = spec.archetype ?? match?.archetype ?? guessArchetype(spec);
      used.add(archetype);
      variant = match?.archetype === archetype ? match.variant : bareVariant(spec);
    } else {
      const open = () => {
        const weights = { ...ARCHETYPE_WEIGHTS[frame] };
        for (const each of WORLD_PEOPLE_ARCHETYPES) {
          const variants = ARCHETYPES[each].variants[frame] ?? [];
          if (used.has(each) || !variants.some((variant) => !tradition || variant.from === tradition))
            weights[each] = 0;
        }
        return weights;
      };
      let weights = open();
      // A big fantasy world that runs out of one tradition's beings takes in a neighbouring tradition's,
      // as a realm spans more than one people's lore.
      while (!Object.values(weights).some((weight) => weight > 0) && tradition) {
        const left = Object.fromEntries(Object.entries(TRADITION_WEIGHTS).filter(([each]) => !traditions.has(each)));
        if (!Object.keys(left).length) break;
        tradition = weighted(left, random);
        traditions.add(tradition);
        weights = open();
      }
      if (!Object.values(weights).some((weight) => weight > 0)) break;
      archetype = weighted(weights, random);
      used.add(archetype);
      variant = pick(ARCHETYPES[archetype].variants[frame]!.filter((each) => !tradition || each.from === tradition));
    }
    const kind = ARCHETYPES[archetype];
    // At most one malevolent people a world besides its devourers, so a world always has someone to deal with.
    const tempers = { ...(variant.temper ?? kind.temper) };
    if (
      archetype !== "devourer" &&
      peoples.some((other) => other.temper === "malevolent" && other.archetype !== "devourer")
    )
      delete tempers.malevolent;
    const temper = spec?.temper ?? weighted(Object.keys(tempers).length ? tempers : { aloof: 1 }, random);
    // A people the brief places lives by that place.
    const anchor = spec?.home
      ? world.places.find((place) => place.name.toLowerCase() === spec.home!.toLowerCase())
      : undefined;
    // A home on their ground: the best fitting cell of the open map, remote ones far from towns and
    // roads, others near a town, and apart from the other peoples.
    let best = { cell: -1, score: -Infinity };
    const ground = [...kind.ground, /.*/];
    for (let cell = 0; cell < world.ground.length; cell++) {
      const entry = entryAt(cell);
      if (entry.kind === "water" || placed.has(cell)) continue;
      const [x, y] = [cell % world.width, Math.floor(cell / world.width)];
      const fit = ground.findIndex((test) => test.test(entry.id));
      const town = Math.min(...settlements.map((place) => Math.hypot(place.at.x - x, place.at.y - y)));
      const apart = homes.length ? Math.min(...homes.map((home) => Math.hypot(home.x - x, home.y - y))) : 99;
      const score =
        (ground.length - fit) * 2 +
        (kind.remote ? Math.min(6, town) * 0.5 - (roads.has(cell) ? 2 : 0) : -Math.abs(town - 2.5)) +
        Math.min(8, apart) * 0.4 +
        random() * 1.5 -
        (anchor ? Math.hypot(anchor.at.x - x, anchor.at.y - y) * 3 : 0);
      if (score > best.score) best = { cell, score };
    }
    if (best.cell < 0) continue;
    const home = { x: best.cell % world.width, y: Math.floor(best.cell / world.width) };
    homes.push(home);
    const near = settlements.reduce((closest, place) =>
      Math.hypot(place.at.x - home.x, place.at.y - home.y) < Math.hypot(closest.at.x - home.x, closest.at.y - home.y)
        ? place
        : closest,
    );
    const at = (text: string) =>
      untag(text)
        .replaceAll("{near}'s", near.name.endsWith("s") ? `${near.name}'` : `${near.name}'s`)
        .replaceAll("{near}", near.name);
    const fitting = (lines: readonly string[]) => {
      const kept = lines.filter((line) => suits(line, temper));
      if (kept.length) return kept;
      const plain = lines.filter((line) => !/^[!~^]/.test(line));
      return plain.length ? plain : lines;
    };
    let rules = pickSome(fitting(variant.rules), 2 + (random() < 0.5 ? 1 : 0));
    // A species is built from parts its archetype allows and that go together, none shared with another
    // species of the world; its body, senses, mind and life each may bring a rule of its own.
    let form = variant.forms.length ? pick(variant.forms) : "";
    const nature: string[] = [];
    const chosen: SpeciesPart[] = [];
    const bodyTags = new Set<string>();
    // A species with a body of its own lore (a swarm, a network of probes) is told as written.
    if (frame === "species" && !variant.forms.length) {
      const goes = (part: SpeciesPart) => {
        const tags = new Set(chosen.flatMap((each) => each.tags ?? []));
        return (
          part.fits.includes(archetype) &&
          !(part.excludes ?? []).some((tag) => tags.has(tag)) &&
          !chosen.some((other) => (other.excludes ?? []).some((tag) => (part.tags ?? []).includes(tag))) &&
          (!part.needs || tags.has(part.needs))
        );
      };
      const choose = (parts: SpeciesPart[]) => {
        const options = parts.filter((part) => goes(part) && !usedParts.has(part.text));
        // Nothing that fits goes unsaid rather than said wrong.
        const fallback = parts.filter(goes);
        if (!options.length && !fallback.length) return "";
        const part = pick(options.length ? options : fallback);
        usedParts.add(part.text);
        chosen.push(part);
        return part.text;
      };
      const body = choose(BODIES);
      form = `${body}; ${choose(SENSES)}.`;
      nature.push(...[choose(MINDS), choose(LIVES), choose(ORIGINS)].filter(Boolean));
      const skins = SKINS.filter(goes);
      if (skins.length && random() < 0.5) nature.push(pick(skins).text);
      for (const part of chosen) for (const tag of part.tags ?? []) bodyTags.add(tag);
      const biology = pickSome(
        chosen.flatMap((part) => (part.rule ? [part.rule] : [])),
        2,
      );
      rules = [...pickSome(rules, Math.max(1, 3 - biology.length)), ...biology];
    }
    // A people that takes, eats or drowns humans is never told as kindly, aloof or friendly.
    let finalTemper = temper;
    const want = at(fresh(fitting(variant.wants), usedLines));
    const harms = [...rules, want].some((line) =>
      /\b(eat|eats|take people|takes people|take the|took|drown|drowned|tickle|abduct|for study|hearts|gas|given to them|kill|killed|do not come back|raid|raids|hunt|hunts|bullet|come back for the children)\b/i.test(
        line,
      ),
    );
    if (harms && !spec?.temper && (temper === "aloof" || temper === "kindly")) finalTemper = "untrustworthy";
    const sound: Sound = frame === "species" ? "species" : ((tradition as Sound | undefined) ?? "north");
    const own = frame === "europe" || frame === "species" ? syllableName(sound, random, taken) : undefined;
    const nick = pick(variant.nicks);
    const name = spec ? spec.name.replace(/^the /i, "") : (own ?? nick.replace(/^the /, ""));
    const personName = (outsider = false) => {
      for (let attempt = 0; attempt < 12; attempt++) {
        const full =
          frame === "china"
            ? `${outsider || !variant.surname ? pick(CHINA_SURNAMES) : variant.surname} ${pick(
                CHINA_GIVEN.filter((given) => ![...taken].some((name) => name.endsWith(` ${given.toLowerCase()}`))),
              )}`
            : frame === "species" && outsider
              ? pick(HUMAN_NAMES)
              : frame === "europe" && outsider
                ? pick(TRADITION_HUMANS[tradition ?? "north"]!)
                : frame === "modern" || frame === "wasteland"
                  ? pick(
                      FOLK_NAMES[frame].filter(
                        (folk) =>
                          ![nick, ...peoples.map((other) => other.nick)].some((each) =>
                            each.toLowerCase().includes(folk.toLowerCase()),
                          ),
                      ),
                    )
                  : syllableName(sound, random, taken);
        if (!taken.has(full.toLowerCase()) || attempt === 11) return (taken.add(full.toLowerCase()), full);
      }
      return "";
    };
    const members = fitting(variant.roles.filter((role) => !role.startsWith("*")));
    const outsiders = variant.roles.filter((role) => role.startsWith("*"));
    const quirks =
      frame === "species"
        ? SPECIES_QUIRKS.filter((quirk) => !(quirk.excludes ?? []).some((tag) => bodyTags.has(tag))).map(
            (quirk) => quirk.text,
          )
        : (variant.quirks ?? kind.quirks);
    // A malevolent people's offer is bait, unless its lore gives it a darker one of its own.
    const offers = fitting(variant.offers);
    const offer =
      temper === "malevolent" && !variant.offers.some((each) => each.startsWith("!"))
        ? LURES[archetype]
        : at(pick(offers));
    specs.push(spec);
    peoples.push({
      id: story ? `people-added-${story.stream.replace(/[^a-z0-9]+/g, "-")}` : `people-${index}`,
      ...(story ? { added: true as const } : {}),
      name,
      nick: spec ? `the ${name}` : nick,
      archetype,
      kind: spec?.kind ?? variant.kind,
      temper: finalTemper,
      stance: harms && finalTemper === "untrustworthy" ? "wary" : pick(STANCE[finalTemper]),
      // What the brief says of them stands; the world's lore fills in only what it leaves out.
      form: spec?.form ?? form,
      nature: spec?.note ? [spec.note, ...nature] : nature,
      rules: (spec ? rules.slice(0, 1) : rules).map(at),
      want: spec?.want ?? want,
      offer,
      ward: at(pick(variant.wards)),
      figure: {
        name: personName(),
        role: at(pick(members.length ? members : variant.roles.map(untag))),
        quirk: at(fresh(quirks, usedLines)),
      },
      ...(outsiders.length && random() < 0.6 ? { contact: { name: personName(true), role: at(pick(outsiders)) } } : {}),
      relations: [],
      home,
      nearId: near.id,
      // Animals who live like people live in the place itself, not hidden near it.
      haunt: at(
        ANIMAL_FOLK.test(spec?.kind ?? "")
          ? "{near}, where they live like people"
          : pick(
              bodyTags.has("rooted")
                ? variant.haunts
                    .filter((haunt) => !/orbit|station|moon/.test(haunt))
                    .concat("the wilds beyond {near}")
                    .slice(0, 2)
                : variant.haunts,
            ),
      ),
      deeds: fitting(variant.deeds).map((deed) => at(deed).replaceAll("{name}", name)),
    });
  }
  for (const [i, a] of peoples.entries()) {
    for (const b of peoples.slice(i + 1)) {
      const close = Math.hypot(a.home.x - b.home.x, a.home.y - b.home.y) <= 8;
      const ghostly = /voices|machine mind|town untouched|network|orbit|fungal/;
      const pair: [string, string] = relation(a.archetype, b.archetype, random, close);
      const unhuntable =
        (a.archetype === "devourer" && ghostly.test(b.kind)) || (b.archetype === "devourer" && ghostly.test(a.kind));
      const [fromA, fromB] = !unhuntable
        ? pair
        : a.archetype === "devourer"
          ? ["cannot get at the {other}, and leave them be", "pay the {other} no mind"]
          : ["pay the {other} no mind", "cannot get at the {other}, and leave them be"];
      // Allies and rivals the brief gives are how they stand.
      const [specA, specB] = [specs[i], specs[peoples.indexOf(b)]];
      const said = (x: WorldBriefPeople | undefined, y: WorldBriefPeople | undefined, list: "allies" | "rivals") =>
        !!x &&
        !!y &&
        (x[list].some((name) => name.toLowerCase() === y.name.toLowerCase()) ||
          y[list].some((name) => name.toLowerCase() === x.name.toLowerCase()));
      const [toA, toB] = said(specA, specB, "allies")
        ? ["are allied with the {other}", "are allied with the {other}"]
        : said(specA, specB, "rivals")
          ? ["are old enemies of the {other}", "are old enemies of the {other}"]
          : [fromA, fromB];
      a.relations.push({ id: b.id, text: toA });
      b.relations.push({ id: a.id, text: toB });
    }
  }
  cache.set(key, peoples);
  if (cache.size > 8) cache.delete(cache.keys().next().value!);
  return peoples;
}

/** What a people is called by kind, for the GM: "hill-folk who live in the rocks", "a precursor species". */
export function worldPeopleKind(people: WorldPeople): string {
  return people.kind;
}

/** A people of animals who live like people, as a brief says it. */
const ANIMAL_FOLK = /\banimals?\b.*\b(?:like people|clothes|clothed|talk\w*)\b|\banthropomorphic\b/iu;

const capital = (text: string) => text[0]!.toUpperCase() + text.slice(1);

/** One people as the GM reads it: a line, and with `full` its rules, want, offer, ward, figure and ties. */
export function worldPeopleLines(people: WorldPeople, full: boolean, all: readonly WorldPeople[] = []): string[] {
  const named =
    people.name === people.nick.replace(/^the /, "")
      ? `The ${people.name}`
      : `The ${people.name} (called ${people.nick})`;
  const head =
    `- ${named}, ${people.kind}, found at ${people.haunt}; ${standingWords(people)}. ${people.form}`.trimEnd();
  if (!full) return [head];
  const byId = new Map(all.map((other) => [other.id, other]));
  return [
    head,
    ...people.nature.map((line) => `  - ${line}`),
    ...people.rules.map((rule) => `  - Rule: ${rule}`),
    ...(people.want ? [`  - Want now: ${people.want.replace(/\.$/, "")}.`] : []),
    ...(people.offer ? [`  - They offer ${people.offer}.`] : []),
    ...(people.ward ? [`  - Warded by ${people.ward}.`] : []),
    `  - One of them: ${people.figure.name}, ${people.figure.role}. ${capital(people.figure.name)} ${people.figure.quirk}.`,
    ...(people.contact ? [`  - Who knows them: ${people.contact.name}, ${people.contact.role}.`] : []),
    ...(people.added && people.deeds.length ? [`  - Their past: ${people.deeds.slice(0, 2).join(" ")}`] : []),
    ...people.relations.flatMap((each) =>
      byId.has(each.id) ? [`  - They ${each.text.replaceAll("{other}", byId.get(each.id)!.name)}.`] : [],
    ),
  ];
}

/** The peoples whose home is near a place, nearest first. */
export function worldPeoplesNear(peoples: readonly WorldPeople[], place: WorldPlace, reach = 6): WorldPeople[] {
  return peoples
    .filter(
      (people) =>
        people.nearId === place.id || Math.hypot(people.home.x - place.at.x, people.home.y - place.at.y) <= reach,
    )
    .sort(
      (a, b) =>
        Math.hypot(a.home.x - place.at.x, a.home.y - place.at.y) -
        Math.hypot(b.home.x - place.at.x, b.home.y - place.at.y),
    );
}
