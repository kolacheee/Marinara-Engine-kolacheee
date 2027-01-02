// A world's people: who lives in each place, drawn by the seed rather than written by the
// model, so a game's people are as varied as their cultures' names and never the same few names models
// reach for. Each has a stable id and a small sheet (role, culture, where they come from, three traits,
// how they look), so two people who share a name are told apart, and what the Game Master writes back
// about one lands on the right one. A place's people are drawn only when asked for (when the party is
// there), from the place's own stream, so they are the same people on every read.
import type { WorldKit } from "../../schemas/world-kit.schema.js";
import type { GameNpc } from "../../types/game.js";
import type { CombatPartyTemperament } from "../combat-ai.js";
import { WORLD_ANIMAL_FIGURES, worldAnimalFigure, worldAnimalPeople, worldBeastFigure } from "./animal-figures.js";
import { worldStream, type WorldPlace } from "./compile.js";
import { worldPlaceNamed, type WorldEdits } from "./edits.js";
import { WORLD_HOLD_KINDS, WORLD_HOLD_NAMES } from "./hold-kinds.js";
import { worldSpareNames, worldTitleSex } from "./person-names.js";
import {
  worldCastFates,
  worldEventWoe,
  worldFateText,
  worldPlaySuccession,
  worldSuccessorAge,
  worldTownChronicle,
  type WorldPersonFate,
  type WorldSuccession,
} from "./chronicle.js";
import type { GameWorld } from "./game-world.js";
import {
  worldAgeDrawn,
  worldCameFor,
  worldHairDrawn,
  worldHousehold,
  worldNewcomer,
  worldSexOf,
  worldSkinDrawn,
  worldTones,
  worldYearsOf,
  type WorldNewcomer,
  type WorldSex,
} from "./demographics.js";

/** An age as it is said of one person: "their" beside a "he" reads as somebody else's. The kept word stays as it is. */
export const worldAgeSaid = (age: string) => (age === "in their prime" ? "in the prime of life" : age);

/** "a girl" of nine, never "a woman, 9". */
export const worldSexSaid = (sex: WorldSex, years?: number) =>
  years !== undefined && years < 16 ? (sex === "woman" ? "girl" : "boy") : sex;

/** The looks a world's maker gave the player's character, in words a figure can be made from; "" where they told none. */
export function worldPlayerLooks(player: WorldEdits["player"]): string {
  if (!player || !(player.sex || player.species || player.years || player.look)) return "";
  const { sex, years, species, look } = player;
  return [
    `a ${sex ? worldSexSaid(sex, years) : years !== undefined && years < 13 ? "child" : "person"}`,
    ...[species, years ? `${years} years old` : "", look].filter(Boolean),
  ].join(", ");
}

/** Who the player's character is, for the Game Master. With a persona (`persona`) only their part in the story: who they
 *  are is the persona's. */
export function worldPlayerText(player: WorldEdits["player"], persona = false): string {
  if (!player) return "";
  const looks = worldPlayerLooks(player);
  return [
    ...(persona
      ? []
      : [
          ...(player.name ? [`Called in the story: ${player.name}`] : []),
          ...(looks ? [`Who they are: ${looks}`] : []),
        ]),
    ...(player.role ? [`Their part in this world, as its maker wrote it: ${player.role}`] : []),
  ].join("\n");
}

/** The words a kit's people are drawn in when the kit leaves them out. Plain, setting-neutral words. */
export const WORLD_PEOPLE_DEFAULTS = Object.freeze({
  roles: [
    { label: "farmer" },
    { label: "trader" },
    { label: "crafter" },
    { label: "guard" },
    { label: "healer" },
    { label: "elder" },
    { label: "traveller" },
    { label: "labourer" },
  ] as ReadonlyArray<{ label: string; tags?: string[] }>,
  hair: ["dark hair", "light hair", "grey hair", "short hair", "long hair"],
  marks: ["a scar", "a limp", "freckles", "a loud laugh", "a tired look"],
  ages: ["young", "in their prime", "middle-aged", "old"],
  builds: ["slight", "wiry", "stocky", "broad-shouldered", "tall and thin", "heavyset", "short"],
  temperaments: [
    "kind",
    "gruff",
    "cheerful",
    "wary",
    "proud",
    "shy",
    "hot-tempered",
    "patient",
    "curious",
    "sly",
    "earnest",
    "weary",
  ],
  values: [
    "family",
    "faith",
    "money",
    "honour",
    "freedom",
    "learning",
    "duty",
    "comfort",
    "tradition",
    "ambition",
    "friendship",
    "justice",
  ],
  speech: [
    "soft-spoken",
    "blunt",
    "long-winded",
    "formal",
    "full of jokes",
    "a person of few words",
    "quick and nervous",
    "warm and slow",
  ],
});

export interface WorldPerson {
  /** Stable: the place's id and their place among its people. */
  id: string;
  name: string;
  /** False when no name list could name them, and they go by their role until the story names them. */
  named: boolean;
  placeId: string;
  /** The kit culture they are of, and the place they or their family came from when that is not here. */
  culture: string;
  /** What they are where they are not human, by where they live ("dwarf"). */
  kind?: string;
  origin?: string;
  role: string;
  /** One of the brief's groups seated here, when they belong to it. */
  group?: string;
  temperament: string;
  value: string;
  speech: string;
  age: string;
  build: string;
  hair: string;
  mark: string;
  /** Who they are among the place's people (demographics.ts); none in a world kept from before it. */
  sex?: WorldSex;
  years?: number;
  skin?: string;
  /** How they look, and how they carry themselves and speak, as their maker wrote it: told in place of what was drawn. */
  look?: string;
  /** The setting itself names them (a group's leader or named member): nothing drawn stands beside what it tells. */
  told?: true;
  /** Other names the story may call them by. */
  aka?: string[];
  /** Whom of the setting's people they are bound to, and how: "Cobra (older brother)". */
  ties?: string[];
  /** Held captive, and where or by whom: kept there and never for hire. */
  held?: string;
  /** The setting says they look for work: offered for hire. */
  hire?: true;
  /** Their trade or calling as the setting gives it ("biomedical scientist before the apocalypse"). */
  job?: string;
  /** Their day as the setting tells or hints it: the town's hours for them follow it (town.ts worldTownWhere). */
  habits?: string;
  manner?: string;
  /** What they are after and what they hide, as their maker wrote it: for the Game Master, never for the player. */
  wants?: string;
  secret?: string;
  /** The place in their settlement where they are found, when their maker said one. */
  at?: string;
  /** Written by the world's maker: only what they wrote is told as fact, never a drawn trait. */
  byHand?: true;
  /** How they came here: "fled from there 6 years ago". */
  came?: string;
  /** Whom they live with: "married to Hesta, 2 children at home: Tam (9), Wen (4)". */
  family?: string;
  /** With children too small to leave behind. */
  small?: boolean;
  /** Whom they followed, when the one who stood here before them died in the town's past (the chronicle). */
  succeeds?: WorldPersonFate;
}

function peopleWords(kit: WorldKit) {
  const own = kit.people;
  return {
    roles: own?.roles ?? WORLD_PEOPLE_DEFAULTS.roles,
    hair: own?.hair ?? WORLD_PEOPLE_DEFAULTS.hair,
    marks: own?.marks ?? WORLD_PEOPLE_DEFAULTS.marks,
    ages: own?.ages ?? WORLD_PEOPLE_DEFAULTS.ages,
    builds: own?.builds ?? WORLD_PEOPLE_DEFAULTS.builds,
    temperaments: own?.temperaments ?? WORLD_PEOPLE_DEFAULTS.temperaments,
    values: own?.values ?? WORLD_PEOPLE_DEFAULTS.values,
    speech: own?.speech ?? WORLD_PEOPLE_DEFAULTS.speech,
  };
}

const pick = <T>(items: readonly T[], random: () => number): T => items[Math.floor(random() * items.length)]!;

/** Scripts written without spaces between words, where a name runs straight into the next word. */
const UNSPACED_SCRIPT =
  /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}\p{Script=Lao}\p{Script=Khmer}\p{Script=Myanmar}]/u;

/** A full name drawn from a culture's name lists, in its own order. Names in a script without spaces
 *  are written together (林子墨), as their people write them. */
export function worldFullName(
  names: { given: readonly string[]; family: readonly string[]; order: "given-family" | "family-given" | "given" },
  random: () => number,
): string {
  const given = pick(names.given, random);
  const family = names.order !== "given" && names.family.length ? pick(names.family, random) : "";
  if (!family) return given;
  const gap = UNSPACED_SCRIPT.test(given) && UNSPACED_SCRIPT.test(family) ? "" : " ";
  return names.order === "family-given" ? `${family}${gap}${given}` : `${given}${gap}${family}`;
}

/** The name somebody is called by, as `worldFullName` puts it in a full name; the whole of an unspaced one. */
function givenOf(full: string, order: "given-family" | "family-given" | "given"): string {
  const words = full.toLowerCase().split(" ");
  return order === "given" ? full.toLowerCase() : order === "family-given" ? words.at(-1)! : words[0]!;
}

/** A name drawn for a spouse or child, with the family name of the one they followed. */
function worldWithFamilyName(full: string, kinName: string, order: "given-family" | "family-given" | "given"): string {
  if (order === "given") return full;
  const [mine, theirs] = [full.split(" "), kinName.split(" ")];
  if (mine.length < 2 || theirs.length < 2) return full;
  return order === "family-given"
    ? [theirs[0], ...mine.slice(1)].join(" ")
    : [...mine.slice(0, -1), theirs.at(-1)].join(" ");
}

function weighted<T>(items: ReadonlyArray<{ item: T; weight: number }>, random: () => number): T {
  const total = items.reduce((sum, entry) => sum + entry.weight, 0);
  let roll = random() * total;
  for (const entry of items) {
    roll -= entry.weight;
    if (roll < 0) return entry.item;
  }
  return items.at(-1)!.item;
}

/** How many people a place has: more the bigger its settlement. */
export function worldCastSize(place: WorldPlace, settlement: WorldPlace): number {
  return place === settlement ? 3 + 3 * (settlement.rank ?? 0) : 2 + (settlement.rank ?? 0);
}

/** The names a culture's people are given: the brief's, or the setting's spare ones where it has none. */
function worldNamesOf({ kit, brief }: Pick<GameWorld, "kit" | "brief">, culture: string) {
  const own = brief.peopleNames.find((group) => group.culture === culture);
  return own?.given.length ? own : worldSpareNames(kit);
}

/**
 * The people of one place: a settlement, or a place inside one (its own, fewer). A place above the
 * settlements (a province, a system) has no people of its own. Names are unique within the place.
 */
/** A group that is one house: a church, temple or shrine, an inn or tavern, a shop. Its head is who keeps it. */
const HOUSE_OF_WORSHIP =
  /\b(?:church|chapel|cathedral|temple|shrine|parish|abbey|priory|monastery|mosque|synagogue|kirk|congregation|religious|sufi)\b/iu;
const HOUSE_OF_DRINK =
  /\b(?:inn|tavern|pub|public house|alehouse|ale house|bar|saloon|speakeasy|cantina|teahouse|tea house|coffee ?house|caf[eé]|diner|restaurant|jumak|izakaya|hostel|hotel|boarding house)\b/iu;
const HOUSE_OF_TRADE = /\b(?:shop|store|emporium|trading post|stall|pharmacy|bakery|smithy|forge|market)\b/iu;
/** The work of who keeps a house: the kit's own word for it where it has one, the first of these it has, else the
 *  last (a bar's bartender, a teahouse's keeper, a church's priest). */
const KEEPERS: ReadonlyArray<readonly [RegExp, readonly string[]]> = [
  [/\b(?:caf[eé]|coffee ?house)\b/iu, ["barista", "coffee seller", "cook", "bartender"]],
  [/\b(?:teahouse|tea house)\b/iu, ["teahouse keeper", "tea master", "innkeeper", "teahouse keeper"]],
  [
    /\b(?:inn|hostel|hotel|boarding house)\b/iu,
    ["innkeeper", "boarding house keeper", "capsule hotel clerk", "innkeeper"],
  ],
  [/\b(?:diner|restaurant)\b/iu, ["cook", "noodle cook", "waitress", "cook"]],
  [HOUSE_OF_DRINK, ["bartender", "tavern keeper", "publican", "innkeeper", "bartender"]],
  [
    HOUSE_OF_WORSHIP,
    ["priest", "pastor", "preacher", "godi", "imam", "monk", "priest of an order", "mudang shaman", "priest"],
  ],
  [
    HOUSE_OF_TRADE,
    ["shopkeeper", "shop clerk", "occult shopkeeper", "merchant", "trader", "street vendor", "peddler", "shopkeeper"],
  ],
];

function keeperRole(group: { name: string; kind: string }, roles: readonly string[]): string {
  const words = `${group.kind.replace(/_/gu, " ")} ${group.name}`;
  const own = new Set(roles);
  const [, list] = KEEPERS.find(([test]) => test.test(words)) ?? KEEPERS.at(-1)!;
  return list.find((role) => own.has(role)) ?? list.at(-1)!;
}

/** Which kind of house a group is (worship, drink, trade), by its kind and name; none for a power or a body. */
export function worldGroupHouse(group: { name: string; kind: string }): "worship" | "drink" | "trade" | undefined {
  const words = `${group.kind.replace(/_/gu, " ")} ${group.name}`;
  // (a church's own inn is still its church; a guild of merchants is a power, not a shop)
  if (
    /\b(?:guild|company|house of|order|court|council|brotherhood|circle|consortium|corporation|cult|regulars|society|sect)\b/iu.test(
      group.kind.replace(/_/gu, " "),
    )
  )
    return undefined;
  return HOUSE_OF_WORSHIP.test(words)
    ? "worship"
    : HOUSE_OF_DRINK.test(words)
      ? "drink"
      : HOUSE_OF_TRADE.test(words)
        ? "trade"
        : undefined;
}

/** How the setting tells of one of its named people: a group's `looks` entry, or one of its loners. */
function toldEntryOf(brief: Pick<GameWorld["brief"], "groups" | "loners">, name: string) {
  const key = name.trim().toLowerCase();
  for (const group of brief.groups)
    for (const each of group.looks ?? []) if (each.name.trim().toLowerCase() === key) return each;
  return brief.loners?.find((each) => each.name.trim().toLowerCase() === key);
}

/** How the setting describes one of its named people (a group's `looks`, or a loner), when it does. */
export function worldLookTold(brief: Pick<GameWorld["brief"], "groups" | "loners">, name: string): string | undefined {
  return toldEntryOf(brief, name)?.look.trim() || undefined;
}

/** The words a named person's trade is read from: their told job first, then their looks ("Dr. Hong", a biomedical
 *  scientist, runs a lab, not an infirmary). */
function worldTradeWordsTold(brief: Pick<GameWorld["brief"], "groups" | "loners">, name: string): string | undefined {
  const told = toldEntryOf(brief, name);
  return [told?.job?.trim(), told?.look.trim()].filter(Boolean).join(". ") || undefined;
}

/** The day the setting gives one of its named people (a group's `looks` habits), when it does. */
export function worldHabitsTold(
  brief: Pick<GameWorld["brief"], "groups" | "loners">,
  name: string,
): string | undefined {
  return toldEntryOf(brief, name)?.habits?.trim() || undefined;
}

/** A manner with the traits it calls secret taken out: "friendly; charismatic; secretly possessive" is friendly and
 *  charismatic, and hides that they are possessive. */
function splitSecret(manner: string | undefined): [string | undefined, string | undefined] {
  const parts = (manner ?? "").split(/\s*[;,]\s*/).filter(Boolean);
  const hidden = parts.filter((part) =>
    /\b(?:secret(?:ly)?|hidden|hides?|in private|behind closed doors)\b/i.test(part),
  );
  const shown = parts.filter((part) => !hidden.includes(part));
  return [shown.length ? shown.join(", ") : undefined, hidden.length ? hidden.join("; ") : undefined];
}

/** How the setting says one of its named people behaves and what they want (a group's `looks` manner and wants). */
export function worldTemperTold(brief: Pick<GameWorld["brief"], "groups" | "loners">, name: string) {
  return toldEntryOf(brief, name);
}

/** Somebody the setting itself names (a group's leader or named member), as the world has them: where they live, whether a
 *  man or a woman, their age and told looks. */
export function worldToldPersonNamed(game: GameWorld, name: string): WorldPerson | undefined {
  const key = name.trim().toLowerCase();
  // (by any name the setting gives them: "Cobra" is Marcus Ranta)
  const full =
    [...game.brief.groups.flatMap((each) => each.looks ?? []), ...(game.brief.loners ?? [])]
      .find((each) => each.aka?.some((one) => one.trim().toLowerCase() === key))
      ?.name.trim()
      .toLowerCase() ?? key;
  const group = game.brief.groups.find((each) =>
    [each.leader, ...(each.members ?? [])].some((one) => one?.trim().toLowerCase() === full),
  );
  // (or one of its loners, who belongs to no group)
  const loner = group ? undefined : game.brief.loners?.find((each) => each.name.trim().toLowerCase() === full);
  const seat = group ? worldToldGroupSeat(game, group) : worldToldSeat(game, loner?.seat);
  return seat && (group || loner)
    ? worldCast(game, seat.id).find((person) => person.name.toLowerCase() === full)
    : undefined;
}

/** The place the people a group's setting names live in: its seat when that is a settlement or a place in one, else the
 *  biggest settlement in the land it is seated in (a realm's capital). */
/**
 * Where a told group's people live: the settlement its base names (the Snake Pit, or the town a base such as
 * The Quad lies in), else its seat. This matches where survivors.ts draws the group's compound.
 */
function worldToldGroupSeat(game: GameWorld, group: { seat?: string; base?: string }): WorldPlace | undefined {
  const places = game.world.places;
  const byId = new Map(places.map((place) => [place.id, place]));
  // ("the Snake Pit" names the place "Snake Pit")
  let at = worldPlaceNamed(places, group.base) ?? worldPlaceNamed(places, group.base?.replace(/^\s*the\s+/iu, ""));
  while (at && at.rank === undefined) at = at.parentId ? byId.get(at.parentId) : undefined;
  return at && !at.abandoned ? at : worldToldSeat(game, group.seat);
}

function worldToldSeat(game: GameWorld, seat: string | undefined): WorldPlace | undefined {
  const places = game.world.places;
  const named = worldPlaceNamed(places, seat);
  if (!named || named.abandoned) return undefined;
  const byId = new Map(places.map((place) => [place.id, place]));
  const parent = named.parentId ? byId.get(named.parentId) : undefined;
  if (named.rank !== undefined || parent?.rank !== undefined) return named;
  const inside = (place: WorldPlace) => {
    for (let at: WorldPlace | undefined = place; at; at = at.parentId ? byId.get(at.parentId) : undefined)
      if (at.id === named.id) return true;
    return false;
  };
  // (the biggest, its capital; of two as big, one the setting names, then the first the world lays out)
  const told = new Set(game.brief.places.map((place) => place.name.toLowerCase()));
  const order = new Map(places.map((place, index) => [place.id, index]));
  return places
    .filter((place) => place.rank !== undefined && !place.abandoned && inside(place))
    .sort(
      (a, b) =>
        b.rank! - a.rank! ||
        Number(told.has(b.name.toLowerCase())) - Number(told.has(a.name.toLowerCase())) ||
        order.get(a.id)! - order.get(b.id)!,
    )[0];
}

// What a named person does, when the lore hints it without saying it (the owner, 2027-01-02: "Dr. Hong" of a survivor
// group plays a scientist): a title before the name, else a trade the lore's words about them name.
const TITLE_ROLES: Array<[RegExp, string]> = [
  [/^(?:cpt|capt|captain)\b\.?/i, "captain"],
  [/^(?:1lt|2lt|1st lt|2nd lt|lt|lieut|lieutenant)\b\.?/i, "lieutenant"],
  [/^(?:sn|seaman|po[123]|petty officer|cpo|chief petty officer)\b\.?\s/i, "sailor"],
  [/^(?:spc|specialist|lcpl|pfc)\b\.?\s/i, "soldier"],
  [/^(?:ens|ensign|cmdr|commander|lcdr|adm|admiral)\b\.?\s/i, "officer"],
  [
    /^(?:msgt|msg|ssgt|tsgt|smsgt|cmsgt|sfc|1sg|gysgt|master sergeant|staff sergeant|technical sergeant)\b\.?/i,
    "sergeant",
  ],
  [/^(?:sgt|sergeant)\b\.?/i, "sergeant"],
  [/^(?:cpl|corporal)\b\.?/i, "corporal"],
  [/^(?:maj|major)\b\.?\s/i, "major"],
  [/^(?:col|colonel)\b\.?/i, "colonel"],
  [/^(?:gen|general)\b\.?\s(?!store\b)/i, "general"],
  [/^(?:pvt|private)\b\.?\s/i, "soldier"],
  [/^(?:prof|professor)\b\.?/i, "professor"],
  [/^(?:fr|father|rev|reverend|pastor|vicar)\b\.?\s/i, "priest"],
  [/^(?:sister|mother superior)\s/i, "nun"],
  [/^(?:sheriff)\s/i, "sheriff"],
  [/^(?:deputy)\s/i, "deputy"],
  [/^(?:marshal)\s/i, "marshal"],
  [/^(?:judge)\s/i, "judge"],
  [/^(?:nurse)\s/i, "nurse"],
  [/^(?:elder)\s/i, "elder"],
];
// (the doctor's title stands behind the lore's own words: a "Dr." who studies the plague is a scientist)
const DR_TITLE = /^(?:dr|doctor)\b\.?\s/i;
const DUTY_WORDS: Array<[RegExp, string]> = [
  [/\b(?:scientist|researcher|virologist|biologist|chemist|epidemiologist|lab(?:oratory)?)\b/i, "scientist"],
  [/\b(?:surgeon|physician|doctor|medic|paramedic|healer|herbalist)\b/i, "medic"],
  [/\bnurse\b/i, "nurse"],
  [/\b(?:mechanic|engineer|technician|tinkerer)\b/i, "mechanic"],
  [/\b(?:blacksmith|smith|armou?rer|gunsmith)\b/i, "smith"],
  [/\b(?:sniper|marksman|markswoman|sharpshooter)\b/i, "sniper"],
  [/\b(?:scavengers?|looters?|salvagers?|forager)\b/i, "scavenger"],
  [/\b(?:scout|tracker|pathfinder)\b/i, "scout"],
  [/\b(?:quartermaster|supply officer|storekeeper)\b/i, "quartermaster"],
  [/\b(?:bodyguard|enforcer|guard)\b/i, "guard"],
  [/\b(?:second[- ]in[- ]command|right[- ]hand|deputy|lieutenant)\b/i, "second in command"],
  [/\b(?:cook|chef)\b/i, "cook"],
  [/\b(?:teacher|tutor|schoolteacher)\b/i, "teacher"],
  [/\b(?:hunter|trapper)\b/i, "hunter"],
  [/\b(?:farmer|grower|gardener)\b/i, "farmer"],
  [/\b(?:pilot|driver)\b/i, "driver"],
  [/\b(?:radio operator|radioman|comms)\b/i, "radio operator"],
  [/\b(?:trader|merchant|haggler)\b/i, "trader"],
  [/\b(?:spy|informant)\b/i, "spy"],
  [/\b(?:priest|priestess|preacher|chaplain|monk|nun)\b/i, "priest"],
];

// How a named person fights when they join the party (the owner, 2027-01-02: an Army Ranger should fight like a soldier, a
// nurse heal): their trade first, then their temper. The temperament opens their class tree (marinara-classes.ts).
const FIGHT_BY_TRADE: Array<
  [RegExp, "supportive" | "patient" | "opportunistic" | "methodical" | "coordinated" | "disciplined" | "protective"]
> = [
  [
    /\b(?:medic|nurse|doctor|surgeon|physician|paramedic|healer|herbalist|priest|priestess|cleric|chaplain|nun|monk)\b/i,
    "supportive",
  ],
  [/\b(?:sniper|marksman|markswoman|sharpshooter|hunter|archer|trapper)\b/i, "patient"],
  [/\b(?:scout|scavenger|thief|spy|smuggler|tracker|looter)\b/i, "opportunistic"],
  [/\b(?:scientist|professor|researcher|mechanic|engineer|technician|scholar|wizard|mage|alchemist)\b/i, "methodical"],
  [/\b(?:leader|captain|commander|lieutenant|officer|chief|general|colonel|major)\b/i, "coordinated"],
  [/\b(?:bodyguard|guard|knight|firefighter|protector|defender|warden)\b/i, "protective"],
  [
    /\b(?:soldier|sergeant|marine|ranger|mercenary|veteran|trooper|sheriff|deputy|marshal|police|detective)\b/i,
    "disciplined",
  ],
];
// (their temperament is their personality: the first trait the setting lists that says how they fight leads)
const FIGHT_BY_TEMPER: Array<[RegExp, CombatPartyTemperament]> = [
  [/\b(?:reckless|hot-?headed|hot-tempered|unhinged|violent|aggressive|brash|impulsive|cocky|fearless)\b/i, "reckless"],
  [/\b(?:cruel|sadistic|ruthless|cutthroat|vicious|bloodthirsty)\b/i, "cruel"],
  [/\b(?:cowardly|terrified|timid|fearful|craven)\b/i, "cowardly"],
  [/\b(?:cautious|careful|wary|shy|paranoid|distrustful|guarded)\b/i, "cautious"],
  [/\b(?:protective|kind-hearted|loyal|caring|brave|devoted)\b/i, "protective"],
  [/\b(?:supportive|gentle|kind|nurturing|sweet|helpful|compassionate)\b/i, "supportive"],
  [/\b(?:disciplined|stoic|taciturn|strict|dutiful|earnest|orderly)\b/i, "disciplined"],
  [/\b(?:charismatic|likeable|social butterfly|outgoing|inspiring|commanding)\b/i, "coordinated"],
  [/\b(?:patient|calm|phlegmatic|laid-back|quiet|serene)\b/i, "patient"],
  [/\b(?:methodical|genius|calculating|cerebral|intelligent|curious|analytical|meticulous)\b/i, "methodical"],
  [/\b(?:arrogant|proud|haughty|abrasive|smug|vain)\b/i, "arrogant"],
  [/\b(?:opportunistic|sly|street-smart|manipulative|cunning|scheming|cynical|pragmatic)\b/i, "opportunistic"],
  [/\b(?:honou?rable|noble|righteous|principled|chivalrous)\b/i, "honourable"],
];

/** The fight temperament a person's personality hints at, else the trade the setting gives them: for their party card when
 *  they join. Their main tree is read from their trade (guessMarinaraArchetype), so the personality opens the second. */
export function worldFightTemperamentHinted(
  person: Pick<WorldPerson, "role" | "look" | "manner" | "wants"> & Partial<Pick<WorldPerson, "temperament" | "told">>,
): CombatPartyTemperament | undefined {
  const temper = person.manner ?? (person.told ? "" : (person.temperament ?? ""));
  const first = FIGHT_BY_TEMPER.map(([rule, temperament]) => ({ at: temper.search(rule), temperament }))
    .filter((each) => each.at >= 0)
    .sort((x, y) => x.at - y.at)[0]?.temperament;
  if (first) return first;
  const trade = [person.role, person.look, person.wants].filter(Boolean).join(". ");
  return FIGHT_BY_TRADE.find(([rule]) => rule.test(trade))?.[1];
}

/** The work a named person's title or the lore's words about them hint at, in the kit's own word when it has one. */
export function worldRoleHinted(name: string, look: string | undefined, roles: string[] = []): string | undefined {
  const title = TITLE_ROLES.find(([rule]) => rule.test(name.trim()));
  if (title) return title[1];
  const words = look ?? "";
  // (the kit's own trades first, longest first, so "tavern keeper" wins over "keeper")
  const own = [...roles]
    .sort((a, b) => b.length - a.length)
    .find(
      (role) =>
        role.length > 3 && new RegExp(`\\b${role.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}s?\\b`, "i").test(words),
    );
  if (own) return own;
  const duty = DUTY_WORDS.find(([rule]) => rule.test(words));
  if (duty) return duty[1];
  return DR_TITLE.test(name.trim()) ? "doctor" : undefined;
}

/** The people the setting itself names for the groups at a place (the game's setup or the player's lore): each group's
 *  head and named members, with the work the group gives them (the owner, 2027-01-02: a realm's ruler, a church's pastor,
 *  a tavern's owner). */
export function worldPeopleTold(
  game: GameWorld,
  placeId: string,
): Array<{ name: string; role: string; group?: string; leads: boolean; at?: string; look?: string; habits?: string }> {
  const { brief, world, kit } = game;
  const roles = peopleWords(kit).roles.map((role) => role.label);
  const out: Array<{
    name: string;
    role: string;
    group?: string;
    leads: boolean;
    at?: string;
    look?: string;
    habits?: string;
  }> = [];
  const seen = new Set<string>();
  // (a house's keeper word is the head's; a member hinted to be the same keeps the plain "works at")
  const hinted = (name: string, look: string | undefined, own: string | undefined) => {
    const role = worldRoleHinted(name, look, roles);
    return role && role !== own ? role : undefined;
  };
  for (const group of brief.groups) {
    const names = [group.leader, ...(group.members ?? [])].flatMap((name) => (name?.trim() ? [name.trim()] : []));
    if (!names.length) continue;
    const seat = worldToldGroupSeat(game, group);
    if (seat?.id !== placeId) continue;
    const house = worldGroupHouse(group);
    const own = house && keeperRole(group, roles);
    // Where in town they are found: the place of the group's name or its base, when the world has one.
    const within = world.places.filter((place) => place.parentId === placeId);
    const at = worldPlaceNamed(within, group.base) ?? worldPlaceNamed(within, group.name);
    names.forEach((name, index) => {
      if (seen.has(name.toLowerCase())) return;
      seen.add(name.toLowerCase());
      const leads = index === 0 && !!group.leader?.trim();
      const look = worldLookTold(brief, name);
      const habits = worldHabitsTold(brief, name);
      const trade = worldTradeWordsTold(brief, name);
      out.push({
        ...(look ? { look } : {}),
        ...(habits ? { habits } : {}),
        name,
        // (the head of a house keeps it; its other named people work there; a power's head leads it)
        // (a named member whose title or lore hints at a trade plays it: "scientist of Haven", "cook at The Goose")
        role: leads
          ? (own ?? `leader of ${group.name}`)
          : hinted(name, trade, own)
            ? `${hinted(name, trade, own)} ${own ? "at" : "of"} ${group.name}`
            : own
              ? `works at ${group.name}`
              : `member of ${group.name}`,
        group: group.name,
        leads,
        ...(at ? { at: at.id } : {}),
      });
    });
  }
  // The setting's loners, in no group: a job their title or lore hints at, else "loner".
  for (const loner of brief.loners ?? []) {
    const name = loner.name.trim();
    if (!name || seen.has(name.toLowerCase()) || worldToldSeat(game, loner.seat)?.id !== placeId) continue;
    seen.add(name.toLowerCase());
    out.push({
      ...(loner.look.trim() ? { look: loner.look.trim() } : {}),
      ...(loner.habits?.trim() ? { habits: loner.habits.trim() } : {}),
      name,
      role: worldRoleHinted(name, worldTradeWordsTold(brief, name), roles) ?? "loner",
      leads: false,
    });
  }
  return out;
}

export function worldCast(game: GameWorld, placeId: string): WorldPerson[] {
  // A world read from its snapshot keeps its people as they were made.
  if (game.frozen && !game.world.places.find((each) => each.id === placeId)?.hold)
    return (game.frozen.casts[placeId] ?? []).map((person) => ({ ...person }));
  const { kit, brief, world, seed, edits } = game;
  const byId = new Map(world.places.map((place) => [place.id, place]));
  const place = byId.get(placeId);
  if (!place) return [];
  const settlement = place.rank !== undefined ? place : place.parentId ? byId.get(place.parentId) : undefined;
  if (!settlement || settlement.rank === undefined) return [];

  const words = peopleWords(kit);
  const draw = place.drawn ?? { seed, id: place.id };
  const random = worldStream(draw.seed, "cast", draw.id);
  const placeTags = new Set([...place.tags, ...settlement.tags]);
  const roleWeights = words.roles.map((role) => ({
    item: role.label,
    weight: !role.tags?.length ? 1 : role.tags.some((tag) => placeTags.has(tag)) ? 4 : 0.15,
  }));
  // A seat names the place as the brief did, which a hand edit may since have renamed.
  const groupsHere = brief.groups.filter((group) => worldPlaceNamed([place, settlement], group.seat) !== undefined);

  const used = new Set<string>();
  // Two people one town calls "Ivo" are soon taken for each other, so a given name is used again only when the
  // list has no other. A place inside a town keeps off the names of the town's own people too.
  const called = new Set<string>();
  if (place !== settlement)
    for (const each of worldCast(game, settlement.id))
      if (each.named) called.add(givenOf(each.name, worldNamesOf(game, each.culture).order));
  // Nobody drawn shares a first name with somebody the world's maker wrote, or with the player's character.
  const makers = new Set(
    [...(edits?.addedPeople ?? []).map((each) => each.name), edits?.player?.name].flatMap((name) =>
      name?.trim() ? [givenOf(name.trim(), "given-family")] : [],
    ),
  );
  // (nor somebody who took up another's work)
  for (const given of makers) used.add(given);
  // The people the setting names here (a ruler, a pastor, a tavern's owner) come first, as told; one its maker also
  // wrote is the maker's.
  const writtenNames = new Set((edits?.addedPeople ?? []).map((each) => each.name.trim().toLowerCase()));
  const told =
    edits?.onlyMade || settlement.abandoned || place.hold
      ? []
      : worldPeopleTold(game, place.id).filter((each) => !writtenNames.has(each.name.toLowerCase()));
  for (const each of told) {
    used.add(each.name.toLowerCase());
    makers.add(givenOf(each.name, "given-family"));
  }
  const people: WorldPerson[] = [];
  const from = worldStream(draw.seed, "from", draw.id);
  const arrivals = worldTownChronicle(game, settlement.id)?.arrivals ?? [];
  const newcomers = new Map<string, WorldNewcomer>();
  const count =
    edits?.onlyMade || settlement.abandoned
      ? 0
      : Math.max(worldCastSize(place, settlement), place === settlement && place.hold ? 9 : 0, told.length);
  for (let index = 0; index < count; index++) {
    // Most are of the place's own people; some came from elsewhere, mostly from near by.
    const newcomer = place.hold ? undefined : worldNewcomer(game, settlement, arrivals, from);
    const culture = newcomer?.culture ?? place.culture;
    const origin = newcomer?.origin;
    const role = weighted(roleWeights, random);
    // (a people underground has its own names)
    const own = place === settlement && place.hold && WORLD_HOLD_NAMES[place.hold.kind];
    const names = own || worldNamesOf(game, culture);
    let name = "";
    for (let attempt = 0; attempt < 12; attempt++) {
      const full = worldFullName(names, random);
      if (used.has(full.toLowerCase())) continue;
      if (makers.has(givenOf(full, names.order)) && (name || attempt < 11)) continue;
      name ||= full;
      if (called.has(givenOf(full, names.order))) continue;
      name = full;
      break;
    }
    const named = name !== "";
    if (named) called.add(givenOf(name, names.order));
    if (!named) {
      // a short list of names that has run out: they go by their role
      let n = 1;
      name = role;
      while (used.has(name.toLowerCase())) name = `${role} ${++n}`;
    }
    used.add(name.toLowerCase());
    const group = groupsHere.length && random() < 0.35 ? pick(groupsHere, random).name : undefined;
    if (newcomer) newcomers.set(`${place.id}-${index + 1}`, newcomer);
    people.push({
      id: `${place.id}-${index + 1}`,
      name,
      named,
      placeId: place.id,
      culture,
      ...(origin ? { origin } : {}),
      role,
      ...(group ? { group } : {}),
      temperament: pick(words.temperaments, random),
      value: pick(words.values, random),
      speech: pick(words.speech, random),
      age: worldAgeDrawn(kit, words.ages, role, random),
      build: pick(words.builds, random),
      hair: pick(words.hair, random),
      mark: pick(words.marks, random),
    });
    const said = told[index];
    if (said) {
      const person = people.at(-1)!;
      Object.assign(person, { name: said.name, named: true, role: said.role });
      if (said.group) person.group = said.group;
      else delete person.group;
      if (said.at) person.at = said.at;
      // (as the setting describes them: their age, whether a man or a woman, and their looks told in place of drawn ones)
      const toldOf = worldTemperTold(brief, said.name);
      // (or, where the look doesn't say, their kin or how the lore speaks of them: "younger brother of Cobra", "He ...")
      const sex =
        worldTitleSex(said.name) ??
        sexTold(`${said.name} ${said.look ?? ""}`) ??
        sexTold(toldOf?.kin ?? "") ??
        sexSpoken([toldOf?.manner, toldOf?.wants, toldOf?.secret, said.habits]);
      if (sex) person.sex = sex;
      if (said.look) {
        person.look = said.look;
        person.age = ageTold(said.look, words.ages) ?? person.age;
      }
      if (said.habits) person.habits = said.habits;
      // (how they behave and what they want, told in place of a drawn temperament: the Game Master plays them by it)
      const temper = worldTemperTold(brief, said.name);
      person.told = true;
      // (a trait the setting calls secret is the Game Master's alone, never part of the manner the player may be shown)
      const [manner, hidden] = splitSecret(temper?.manner);
      if (manner) person.manner = manner;
      const secret = [temper?.secret?.trim(), hidden].filter(Boolean).join("; ");
      if (secret) person.secret = secret;
      if (temper?.wants?.trim()) person.wants = temper.wants.trim();
      // (their kin as told, never a drawn household; other names; held captive; looking for work)
      if (temper?.kin?.trim()) person.family = temper.kin.trim();
      const aka = (temper?.aka ?? []).map((each) => each.trim()).filter(Boolean);
      if (aka.length) person.aka = aka;
      if (temper?.held?.trim()) person.held = temper.held.trim();
      if (temper?.job?.trim()) person.job = temper.job.trim();
      // (their own ties, and those others the setting names give of them: "Cobra: Python (named as his younger brother)")
      const own = (temper?.ties ?? []).map((tie) => `${tie.name.trim()} (${tie.how.trim()})`);
      const key = said.name.trim().toLowerCase();
      const theirs = [...brief.groups.flatMap((group) => group.looks ?? []), ...(brief.loners ?? [])].flatMap((other) =>
        (other.ties ?? [])
          .filter(
            (tie) =>
              tie.name.trim().toLowerCase() === key &&
              !own.some((one) => one.toLowerCase().startsWith(other.name.trim().toLowerCase())),
          )
          .map((tie) => `${other.name.trim()} (who calls them ${tie.how.trim()})`),
      );
      if (own.length || theirs.length) person.ties = [...own, ...theirs];
      if (temper?.hire) person.hire = true;
      called.add(givenOf(said.name, names.order));
    }
  }
  // Underground they have the work there is there (holds.ts).
  if (place === settlement && place.hold) {
    const { roles, people: kind } = WORLD_HOLD_KINDS[place.hold.kind];
    people.forEach((person, index) => {
      person.role = roles[index] ?? person.role;
      if (kind) person.kind = kind;
    });
  }
  // In a world of animals everybody the world draws is one too.
  const animals = place.hold ? undefined : worldAnimalPeople(game);
  if (animals) for (const person of people) person.kind = pick(animals, worldStream(draw.seed, "animal", person.id));
  // The town's past (the chronicle): some of its people died, and someone took up their work and house.
  // A person renamed by hand is the one the owner meant, so they lived.
  const renamed = new Set((edits?.people ?? []).map((each) => each.id));
  for (const [index, fate] of worldCastFates(game, place.id, people)) {
    const before = people[index]!;
    // (nor does the past take somebody the setting names: they are there still)
    if (renamed.has(before.id) || index < told.length) continue;
    const after = worldSuccessorOf(game, before, fate, used, worldStream(seed, "successor", before.id));
    if (after) people[index] = after;
  }
  // The hand edits (W9c): people renamed, and people added, each drawn the rest of the way from their
  // own id so they read the same every time.
  for (const rename of edits?.people ?? []) {
    const person = people.find((each) => each.id === rename.id);
    if (person) Object.assign(person, { name: rename.name.trim(), named: true });
  }
  // Nobody else in the world has the name of someone its maker wrote.
  const written = new Set((edits?.addedPeople ?? []).map((each) => each.name.trim().toLowerCase()));
  for (const person of people) {
    if (!written.has(person.name.toLowerCase()) || renamed.has(person.id)) continue;
    const drawn = worldStream(seed, "cast-namesake", person.id);
    const names = worldNamesOf(game, person.culture);
    for (let attempt = 0; attempt < 24; attempt++) {
      const name = worldFullName(names, drawn);
      if (written.has(name.toLowerCase()) || used.has(name.toLowerCase())) continue;
      used.add(name.toLowerCase());
      person.name = name;
      break;
    }
  }
  for (const added of edits?.addedPeople ?? []) {
    if (added.placeId !== place.id) continue;
    const drawn = worldStream(seed, "cast-by-hand", added.id);
    const said = [added.name, added.role, added.look, added.manner].filter(Boolean).join(" ");
    const sex =
      added.sex ?? worldTitleSex(added.name) ?? sexTold(said) ?? sexSpoken([added.manner, added.wants, added.secret]);
    const age = pick(words.ages, drawn);
    // (a puppy whose maker gave it the job "puppy" and the figure of a dog was told as a middle-aged woman with a shaved
    // head: Sonnet builder playtest, 2027-01-02)
    const drawnAs = worldBeastFigure(added.figure) ?? added.figure;
    const species =
      added.species?.trim() ||
      (worldAnimalFigure(added.role) ? added.role!.trim() : undefined) ||
      (drawnAs && WORLD_ANIMAL_FIGURES.includes(drawnAs) ? drawnAs : undefined);
    people.push({
      byHand: true,
      ...(sex ? { sex } : {}),
      ...(species ? { kind: species } : {}),
      id: added.id,
      name: added.name.trim(),
      named: true,
      placeId: place.id,
      culture: place.culture,
      role: added.role?.trim() || weighted(roleWeights, drawn),
      temperament: pick(words.temperaments, drawn),
      value: pick(words.values, drawn),
      speech: pick(words.speech, drawn),
      // Nothing said: of working age, whatever their work (a mechanic told as 81, Sonnet builder playtest, 2027-01-01).
      age: ageTold(said, words.ages) ?? (age === "old" && words.ages.includes("middle-aged") ? "middle-aged" : age),
      build: pick(words.builds, drawn),
      hair: pick(words.hair, drawn),
      mark: pick(words.marks, drawn),
    });
  }
  // Kin the setting orders by age ("younger brother of Cobra") keep that order when the lore gives neither age.
  for (const person of people) {
    const order = /\b(younger|older|elder|big|little)\s+\w+\s+of\s+([^,;.]+)/iu.exec(
      person.told ? (person.family ?? "") : "",
    );
    if (!order || ageTold(person.look ?? "", words.ages)) continue;
    const name = order[2]!.trim().toLowerCase();
    const other = people.find(
      (each) => each.named && (each.name.toLowerCase() === name || each.aka?.some((one) => one.toLowerCase() === name)),
    );
    const [mine, theirs] = [words.ages.indexOf(person.age), words.ages.indexOf(other?.age ?? "")];
    if (!other || mine < 0 || theirs < 0) continue;
    if (/younger|little/iu.test(order[1]!) ? mine > theirs : mine < theirs) person.age = other.age;
  }
  // A person the maker made something other than human (a fox, a spirit) gets no human's age, hair or family.
  for (const person of people)
    if (!(person.byHand && person.kind)) settle(game, place, settlement, person, newcomers.get(person.id), called);
  for (const { id, at, years, look, manner, wants, secret } of edits?.addedPeople ?? []) {
    const person = people.find((each) => each.id === id);
    if (!person) continue;
    if (at) person.at = at;
    if (years) person.years = years;
    else if (!person.kind && CHILD_TOLD.test([person.name, person.role, look, manner].filter(Boolean).join(" ")))
      person.years = 7 + Math.floor(worldStream(seed, "cast-child", id)() * 6);
    if (look) person.look = look.trim();
    if (manner) person.manner = manner.trim();
    if (wants) person.wants = wants.trim();
    if (secret) person.secret = secret.trim();
    // Somebody their maker wrote has the family the maker gives them, never a drawn one.
    delete person.family;
    delete person.small;
  }
  return people;
}

/** Whether a maker's own words for somebody ("a young ferry hand", "the widow") say they are a woman or a man. */
const TOLD_WOMAN =
  /\b(?:wom[ae]n|girl|widow|wife|mother|grandmother|sister|daughter|aunt|niece|lady|queen|princess|duchess|countess|baroness|priestess|mistress|madam|mrs|miss|ms|she|her|hers)\b/iu;
const TOLD_MAN =
  /\b(?:m[ae]n|boy|widower|husband|father|grandfather|brother|son|uncle|nephew|lord|king|prince|duke|count|baron|mr|sir|he|him|his)\b/iu;
/** Somebody else of theirs says nothing of them but by whose they are: "gives his wife flowers" is a man. */
const OF_THEIRS =
  /\b(his|her|my|their|your)\s+(?:\p{L}+\s+)?(?:wife|husband|mother|father|sister|brother|daughter|son|aunt|uncle|niece|nephew|grandmother|grandfather|lady|lord|queen|king|man|woman|girl|boy)\b/giu;
/** Who a maker's sentences about somebody begin with: "He unlocks the basement at night." */
function sexSpoken(texts: ReadonlyArray<string | undefined>): WorldSex | undefined {
  const first = texts.flatMap((text) => text?.match(/(?:^|[.!?]\s+)(he|she)\b/iu)?.[1]?.toLowerCase() ?? [])[0];
  return first ? (first === "he" ? "man" : "woman") : undefined;
}
function sexTold(told: string): WorldSex | undefined {
  const text = told.replace(OF_THEIRS, "$1");
  const [woman, man] = [TOLD_WOMAN.test(text), TOLD_MAN.test(text)];
  return woman === man ? undefined : woman ? "woman" : "man";
}

/** A maker's own words for a child ("a kid with a lost dog"), and none that only name one ("has a child"). */
const CHILD_TOLD =
  /^(?:(?!\b(?:with|has|of|her|his|their|to|for|who)\b).)*\b(?:kid|child|schoolboy|schoolgirl|little (?:girl|boy)|urchin|orphan)\b/iu;
/** The kit's word for the age those words give, when they give one and the kit has it. */
function ageTold(text: string, ages: readonly string[]): string | undefined {
  // (a decade or a number of years says it outright: "in her sixties", "42 years old")
  const decade =
    /\b(?:in (?:his|her|their) )?(?:early |mid-?|late )?(teens|twenties|thirties|forties|fifties|sixties|seventies|eighties|nineties)\b/iu.exec(
      text,
    )?.[1];
  const years = Number(/\b(\d{1,3})[- ]?(?:years?[- ]old|yo)\b/iu.exec(text)?.[1] ?? NaN);
  const span = decade
    ? (({ teens: 15, twenties: 25, thirties: 35, forties: 45, fifties: 55 } as Record<string, number>)[
        decade.toLowerCase()
      ] ?? 65)
    : years;
  if (Number.isFinite(span)) {
    const said = span < 30 ? "young" : span < 40 ? "in their prime" : span < 60 ? "middle-aged" : "old";
    if (ages.includes(said)) return said;
    if (said === "in their prime" && ages.includes("young")) return "young";
  }
  const told = /\b(?:old|elderly|aged|ancient|grandmother|grandfather)\b/iu.test(
    text.replace(/\bmiddle[- ]aged\b/giu, ""),
  )
    ? "old"
    : CHILD_TOLD.test(text) || /\b(?:young|youth|teen\w*|girl|boy)\b/iu.test(text)
      ? "young"
      : // (a widow or a veteran nobody calls old or young)
        /\b(?:middle[- ]aged|widow|widower|veteran)\b/iu.test(text)
        ? "middle-aged"
        : undefined;
  return told && ages.includes(told) ? told : undefined;
}

/** The rest of who somebody is, from their name, age and origin: a woman or a man, how old, whom they live with, how they
 *  came here, and how they look. Drawn from their own id and name, so the same on every read. */
function settle(
  game: GameWorld,
  place: WorldPlace,
  settlement: WorldPlace,
  person: WorldPerson,
  newcomer: WorldNewcomer | undefined,
  called: ReadonlySet<string>,
): void {
  const { kit } = game;
  const random = worldStream(game.world.seed, "settle", person.id, person.name);
  const names = (place.hold && WORLD_HOLD_NAMES[place.hold.kind]) || worldNamesOf(game, person.culture);
  const given = person.named ? givenOf(person.name, names.order) : "";
  const drawn = worldSexOf(names, given, random);
  const sex = person.sex ?? drawn;
  const years = worldYearsOf(person.age, random);
  person.sex = sex;
  // (Sonnet builder playtest, 2027-01-01: "Doi Kihei, shrine maiden")
  if (sex !== "woman" && !person.byHand) person.role = person.role.replace(/\bmaiden\b/iu, "attendant");
  if (years !== undefined) person.years = years;
  if (!person.kind) {
    const home = newcomer?.place ?? settlement;
    person.skin = worldSkinDrawn(worldTones(game, home), random);
  }
  person.hair = worldHairDrawn(peopleWords(kit).hair, person, random);
  if (years === undefined) return;
  const taken = new Set([given, ...called]);
  const named = (wanted: WorldSex | undefined): string | undefined => {
    for (let attempt = 0; attempt < 16; attempt++) {
      const name = pick(names.given, random);
      if (taken.has(name.toLowerCase()) || (wanted && worldSexOf(names, name, random) !== wanted)) continue;
      taken.add(name.toLowerCase());
      return name;
    }
    return undefined;
  };
  const home = names.given.length ? worldHousehold(kit, { sex, years, role: person.role }, named, random) : undefined;
  // (the setting's own people have only the kin it tells of)
  if (person.told) return;
  if (home?.text) person.family = home.text;
  if (home?.small) person.small = true;
  if (person.origin && !person.succeeds) person.came = newcomer?.came ?? worldCameFor(years, !!home?.married, random);
}

/**
 * Who takes up a person's work and house when they die: drawn from `random`, of their own people (an
 * outsider of the place they came from), a spouse or child keeping their family name; `name` is the
 * successor the story named, when it did. None in a world whose culture has names but none free.
 */
export function worldSuccessorOf(
  game: GameWorld,
  before: WorldPerson,
  fate: WorldPersonFate,
  used: Set<string>,
  random: () => number,
  name?: string,
): WorldPerson | undefined {
  const { kit, world } = game;
  const words = peopleWords(kit);
  const place = world.places.find((each) => each.id === before.placeId);
  const kin = fate.relation === "spouse" || fate.relation === "child";
  const from = fate.relation === "outsider" && fate.by ? world.places.find((each) => each.name === fate.by) : undefined;
  const culture = from?.culture ?? (fate.relation === "outsider" ? (place?.culture ?? before.culture) : before.culture);
  const names = worldNamesOf(game, culture);
  const called = new Set([...used].map((each) => givenOf(each, names.order)));
  let chosen = name?.trim() ?? "";
  for (let attempt = 0; !name?.trim() && attempt < 12; attempt++) {
    let full = worldFullName(names, random);
    if (kin && before.named) full = worldWithFamilyName(full, before.name, names.order);
    if (used.has(full.toLowerCase())) continue;
    chosen ||= full;
    if (called.has(givenOf(full, names.order))) continue;
    chosen = full;
    break;
  }
  if (!chosen) return undefined;
  used.add(chosen.toLowerCase());
  // (a successor is somebody of their own: whether a woman or a man, how old and with whom they live are drawn anew)
  const { origin: _origin, succeeds: _succeeds, came: _came, family: _family, small: _small, ...same } = before;
  const { sex: _sex, years: _years, skin: _skin, ...rest } = same;
  return {
    ...rest,
    name: chosen,
    named: chosen !== before.name || before.named,
    culture,
    ...(from
      ? { origin: from.name }
      : kin || fate.relation === "journeyman"
        ? before.origin
          ? { origin: before.origin }
          : {}
        : {}),
    temperament: pick(words.temperaments, random),
    value: pick(words.values, random),
    speech: pick(words.speech, random),
    age: worldSuccessorAge(before.age, fate.relation, fate.yearsAgo, words.ages),
    build: pick(words.builds, random),
    hair: pick(words.hair, random),
    mark: pick(words.marks, random),
    succeeds: { ...fate, name: before.named ? before.name : `the last ${before.role}` },
  };
}

/** A death in play (the ledger), as it reaches the people of a place. */
export interface WorldDeathInPlay {
  personId: string;
  day: number;
  note?: string;
  successor?: string;
  relation?: WorldSuccession;
}

/**
 * People as they are now: each who died in play replaced by their successor (the one the story named,
 * or one the world draws, the same every time), in the order they died, so a successor can die too.
 */
export function worldPeopleNow(
  game: GameWorld,
  people: readonly WorldPerson[],
  present: { day: number; deaths?: readonly WorldDeathInPlay[] } | undefined,
): WorldPerson[] {
  const deaths = present?.deaths ?? [];
  if (!deaths.length) return [...people];
  const now = [...people];
  const used = new Set(now.map((person) => person.name.toLowerCase()));
  for (const death of deaths) {
    const index = now.findIndex((person) => person.id === death.personId);
    if (index < 0) continue;
    const before = now[index]!;
    const random = worldStream(game.world.seed, "successor-play", before.id, death.day);
    const relation = death.relation ?? worldPlaySuccession(before.role, before.age, random());
    const fate: WorldPersonFate = {
      name: before.name,
      yearsAgo: Math.max(0, Math.floor((present!.day - death.day) / 365)),
      woe: death.note ? (worldEventWoe({ kind: "catastrophe", text: death.note, severe: true }) ?? "harm") : "harm",
      cause: "",
      relation,
      ...(death.note ? { note: death.note } : {}),
      ...(relation === "appointed" ? { by: before.group ?? "the town" } : {}),
    };
    const after = worldSuccessorOf(game, before, fate, used, random, death.successor);
    if (!after) continue;
    const place = game.world.places.find((each) => each.id === after.placeId);
    if (place) settle(game, place, place, after, undefined, new Set());
    now[index] = after;
  }
  return now;
}

/** A place's people as they are now (its cast, with the deaths of play). */
export function worldCastNow(
  game: GameWorld,
  placeId: string,
  present:
    | {
        day: number;
        deaths?: readonly WorldDeathInPlay[];
        arrivals?: ReadonlyArray<{ placeId: string; origin: string; kind: "refugees" | "settlers"; day: number }>;
      }
    | undefined,
): WorldPerson[] {
  const cast = worldCast(game, placeId);
  return worldPeopleNow(game, [...cast, ...worldArrived(game, placeId, cast, present)], present);
}

/** Those who came to a town in play and stayed, one for each time some came, the latest three. */
function worldArrived(
  game: GameWorld,
  placeId: string,
  cast: readonly WorldPerson[],
  present: Parameters<typeof worldCastNow>[2],
): WorldPerson[] {
  const place = game.world.places.find((each) => each.id === placeId);
  if (!place || place.rank === undefined || place.hold || !present?.arrivals?.length) return [];
  const used = new Set(cast.map((person) => person.name.toLowerCase()));
  const words = peopleWords(game.kit);
  return present.arrivals
    .filter((each) => each.placeId === placeId)
    .map((each, index) => ({ each, index }))
    .slice(-3)
    .flatMap(({ each, index }) => {
      const home = game.world.places.find((other) => other.name === each.origin);
      const id = `${placeId}-${900 + index}`;
      const random = worldStream(game.world.seed, "arrived", id, each.origin);
      const culture = home?.culture ?? place.culture;
      const names = worldNamesOf(game, culture);
      if (!names.given.length) return [];
      let name = worldFullName(names, random);
      for (let attempt = 0; used.has(name.toLowerCase()) && attempt < 12; attempt++)
        name = worldFullName(names, random);
      if (used.has(name.toLowerCase())) return [];
      used.add(name.toLowerCase());
      const role = pick(
        words.roles.filter((one) => !one.tags?.length || one.tags.some((tag) => place.tags.includes(tag))),
        random,
      ).label;
      const person: WorldPerson = {
        id,
        name,
        named: true,
        placeId,
        culture,
        origin: each.origin,
        role,
        temperament: pick(words.temperaments, random),
        value: pick(words.values, random),
        speech: pick(words.speech, random),
        age: worldAgeDrawn(game.kit, words.ages, role, random),
        build: pick(words.builds, random),
        hair: pick(words.hair, random),
        mark: pick(words.marks, random),
      };
      const ago = Math.max(0, present.day - each.day);
      const when = ago < 14 ? "days ago" : ago < 60 ? "some weeks ago" : ago < 365 ? "months ago" : "over a year ago";
      settle(
        game,
        place,
        place,
        person,
        {
          culture,
          ...(home ? { place: home } : {}),
          came: each.kind === "refugees" ? `fled from there ${when}` : `settled here ${when}`,
        },
        used,
      );
      return [person];
    });
}

/** One line telling a person apart: role, one trait, and how they look. */
export function worldPersonSheet(kit: WorldKit, person: WorldPerson): string {
  // (whom the maker wrote is told of no people the maker never chose: a palace's court was "peoples of the borderlands",
  // Sonnet builder playtest, 2027-01-01)
  const culture = kit.cultures.find((each) => each.id === person.culture)?.label ?? person.culture;
  return [
    person.role,
    person.group ? `of ${person.group}` : "",
    person.manner ?? (person.byHand ? "" : `${person.temperament}, cares about ${person.value}, ${person.speech}`),
    person.kind ?? "",
    ...(isCreature(person)
      ? [creatureTold(person)]
      : [
          [
            person.sex ? worldSexSaid(person.sex, person.years) : "",
            person.years !== undefined ? `${person.years}` : worldAgeSaid(person.age),
            ...(person.look
              ? [person.look]
              : [person.build, person.skin ?? "", person.hair, person.byHand ? "" : person.mark]),
          ]
            .filter(Boolean)
            .join(", "),
        ]),
    person.family ?? "",
    person.job ? `trade: ${person.job}` : "",
    person.habits ? `their day: ${person.habits}` : "",
    person.aka?.length ? `also called ${person.aka.join(", ")}` : "",
    person.ties?.length ? `bound to ${person.ties.join(", ")}` : "",
    person.held ? `held captive: ${person.held}` : "",
    person.origin
      ? `${culture}, from ${person.origin}${person.came ? `, ${person.came}` : ""}`
      : person.byHand
        ? ""
        : culture,
    person.succeeds ? worldFateText(person.succeeds) : "",
    worldPersonDrive(person),
  ]
    .filter(Boolean)
    .join("; ");
}

/** What somebody wants and hides, for the Game Master alone. */
export const worldPersonDrive = (person: WorldPerson): string =>
  [
    person.wants ? `wants: ${person.wants}` : "",
    person.secret ? `secret the player must find out in play: ${person.secret}` : "",
  ]
    .filter(Boolean)
    .join("; ");

/** Somebody whose looks the drawn words, which are a human's, say nothing of. */
const isCreature = (person: WorldPerson): boolean =>
  !!person.kind && (!!person.byHand || worldAnimalFigure(person.kind) !== undefined);

/** What the maker said of somebody who is not human: nothing is drawn for them, as the drawn words are a human's. */
const creatureTold = (person: WorldPerson): string =>
  [
    person.sex ? (person.sex === "woman" ? "female" : "male") : "",
    person.years !== undefined ? `${person.years} years old` : "",
    person.look ?? "",
  ]
    .filter(Boolean)
    .join(", ");

/** What the journal tells the player of a person the world drew: a line to read, not the Game Master's sheet. */
export const worldPersonLook = (person: WorldPerson): string =>
  [
    isCreature(person)
      ? [person.kind, creatureTold(person)].filter(Boolean).join(", ")
      : `${person.sex ? `a ${worldSexSaid(person.sex, person.years)}, ` : ""}${person.kind ? `${person.kind}, ` : ""}${
          person.look
            ? `${person.years !== undefined ? `${person.years} years old, ` : ""}${person.look}`
            : `${worldAgeSaid(person.age)}, ${person.build}, with ${person.skin ? `${person.skin}${person.byHand ? " and " : ", "}` : ""}${person.hair}${person.byHand ? "" : ` and ${person.mark}`}`
        }`,
    person.manner ?? (person.byHand ? person.role : `${person.temperament}, ${person.speech}`),
  ]
    .map((line) => `${line.charAt(0).toUpperCase()}${line.slice(1).replace(/\.$/, "")}.`)
    .join(" ");

/** Whether a text names someone by their whole name or by one name of it ("Bauer" for "Detective Ilse Bauer"). */
export const worldNameTold = (name: string, text: string): boolean => {
  if (fullNameMatcher(name).test(text)) return true;
  const words = name.split(/\s+/).filter((word) => word.length > 2);
  // the first of several words may be a title, which names nobody by itself
  const own = words.length > 1 && NAME_TITLE.test(words[0]!) ? words.slice(1) : words;
  return own.some(
    (word, i) => /^\p{Lu}/u.test(word) && (i === 0 ? fullNameSensitive(word) : familyNameAlone(word)).test(text),
  );
};
const NAME_TITLE =
  /^(?:detective|doctor|captain|sergeant|lieutenant|officer|father|mother|brother|sister|master|mistress|lord|lady|sir|dame|professor|old|aunt|uncle|elder|the|mrs?|ms|dr|commander|chief|sheriff|judge|king|queen|prince|princess|madame?)\.?$/iu;
const fullNameSensitive = (word: string) =>
  new RegExp(`(^|[^\\p{L}\\p{N}])${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?=$|[^\\p{L}\\p{N}])`, "u");

/** A family name by itself, but not a house or a place called after the family: "Greyvane Hall", "a Greyvane quarry
 *  crew" (Sonnet high fantasy playtest, 2026-12-24: a princess nobody had met stood in the journal for it). */
const familyNameAlone = (word: string) =>
  new RegExp(
    `(?<![\\p{L}\\p{N}]|(?:^|[^\\p{L}])(?:[Aa]n?|[Tt]he|[Hh]ouse|[Oo]f)\\s)${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\p{L}\\p{N}]|\\s+\\p{Lu})`,
    "u",
  );

/** A name standing on its own: between non-letters in a spaced script ("Ann" is not inside "Anne"),
 *  and anywhere in a script without spaces, where nothing marks where a word ends. */
const fullNameMatcher = (name: string) => {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+");
  return UNSPACED_SCRIPT.test(name)
    ? new RegExp(escaped, "iu")
    : new RegExp(`(^|[^\\p{L}\\p{N}])${escaped}(?=$|[^\\p{L}\\p{N}])`, "iu");
};

/** The people of these places a text names in full (a reply that brings them in), each name once.
 *  People the world could not name are never matched: their role is not a name. */
export function worldPeopleNamed(
  game: GameWorld,
  placeIds: readonly string[],
  text: string,
  present?: { day: number; deaths?: readonly WorldDeathInPlay[] },
): WorldPerson[] {
  // One person per name: when two of these places each have someone of that name, the place listed
  // first (where the scene is now) is the one the reply means.
  const seen = new Set<string>();
  const named: WorldPerson[] = [];
  // Whoever keeps a shop in town is one of the town's people: they are the ones met in it too.
  const towns = placeIds.flatMap((id) => {
    const place = game.world.places.find((each) => each.id === id);
    const town = game.world.places.find((each) => each.id === place?.parentId);
    return place?.rank === undefined && town?.rank !== undefined ? [town.id] : [];
  });
  for (const placeId of new Set([...placeIds, ...towns])) {
    for (const person of worldCastNow(game, placeId, present)) {
      const key = person.name.toLowerCase();
      if (!person.named || seen.has(key) || !fullNameMatcher(person.name).test(text)) continue;
      seen.add(key);
      named.push(person);
    }
  }
  return named;
}

/** Somebody the world's maker added, by their name in full. */
export function worldAddedPersonNamed(game: GameWorld, name: string): WorldPerson | undefined {
  const added = game.edits?.addedPeople?.find((each) => each.name.trim().toLowerCase() === name.trim().toLowerCase());
  return added && worldCast(game, added.placeId).find((person) => person.id === added.id);
}

/** A person the world drew, as the tracked NPC the game keeps once the party has met them. */
export function worldPersonNpc(game: GameWorld, person: WorldPerson): GameNpc {
  const place = game.world.places.find((each) => each.id === person.placeId);
  return {
    id: `world-${person.id}`,
    name: person.name,
    emoji: "👤",
    description: worldPersonLook(person),
    descriptionSource: "world",
    location: place?.name ?? "",
    reputation: 0,
    notes: [],
    worldId: person.id,
    role: person.role,
    ...(person.sex ? { gender: person.sex } : {}),
  };
}

/**
 * The foes of a fight who are people the setting names ("Viper" of SERPENTES): each with what they are, so the fight makes
 * them the person they are and never the creature their name sounds like (the owner, 2027-01-02: Viper is a towering
 * ex-Marine, not a snake). A name is read without what the Game Master adds behind it ("Viper (wounded)").
 */
export function worldToldFoes(
  game: GameWorld,
  names: readonly string[],
): Array<{ name: string; person: WorldPerson; kind: string }> {
  return names.flatMap((name) => {
    const bare = name
      .replace(/\s*\(.*$/u, "")
      .split(",")[0]!
      .trim();
    const person = bare ? worldToldPersonNamed(game, bare) : undefined;
    if (!person || person.kind) return [];
    // (what they are in a few words a bestiary's people match: a raider for a raider group, else their trade, else a person)
    const kind = /raid|gang|bandit|pirate|outlaw/i.test(`${person.group ?? ""} ${person.role}`)
      ? "raider"
      : /soldier|sergeant|captain|lieutenant|officer|marine|ranger|guard|militia/i.test(
            `${person.role} ${person.look ?? ""}`,
          )
        ? "soldier"
        : "human";
    return [{ name, person, kind }];
  });
}
