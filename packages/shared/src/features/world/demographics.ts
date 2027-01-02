// Who lives in a place, as people really are spread (the owner, 2026-12-25: "are demographics properly handled by world
// and historygen?" They were not: ages were drawn evenly, nobody was a woman or a man, no one had a family, one in five
// came from anywhere, and every town of the world had the same faces). Ages follow how long people live in the setting;
// names say whether it is a woman or a man; most have a household; newcomers come from near by, more of them where there
// is a harbour, a market or a great city, and from the towns the past emptied; and looks go by the land people come from.
import type { WorldKit } from "../../schemas/world-kit.schema.js";
import { worldKitArtFamily } from "./art-family.js";
import type { WorldChronicleArrival } from "./chronicle.js";
import { worldClimateAt } from "./climate.js";
import { worldStream, type WorldPlace } from "./compile.js";
import { worldFolkOf } from "./faiths.js";
import type { GameWorld } from "./game-world.js";
import { worldNameSex } from "./person-names.js";

export type WorldSex = "woman" | "man";
type Random = () => number;
const pick = <T>(items: readonly T[], random: Random): T => items[Math.floor(random() * items.length)]!;
function weighted<T>(items: ReadonlyArray<readonly [T, number]>, random: Random): T {
  let roll = random() * items.reduce((sum, [, weight]) => sum + weight, 0);
  for (const [item, weight] of items) if ((roll -= weight) < 0) return item;
  return items.at(-1)![0];
}

/** Settings where most live to be old and small families are the rule. */
const longLived = (kit: WorldKit) => /^(?:modern|scifi)$/.test(worldKitArtFamily(kit) ?? "modern");
const wasteland = (kit: WorldKit) => worldKitArtFamily(kit) === "wasteland";

// Ages

/** The four words for an age, youngest first, and the years they stand for. */
const YEARS: Readonly<Record<string, readonly [number, number]>> = {
  young: [18, 29],
  "in their prime": [30, 44],
  "middle-aged": [45, 59],
  old: [60, 82],
};
const LEARNING = /\b(?:student|apprentice|squire|novice|cadet|junior|intern|errand|disciple|initiate|acolyte)\b/i;
const AGED = /\b(?:elder|abbot|abbess|matriarch|patriarch|retired|retiree|pensioner|archivist|judge|magistrate)\b/i;
const ACTIVE =
  /\b(?:guard|soldier|sailor|bodyguard|courier|dock\w*|labou?rer|miner|enforcer|raider|scavenger|scout)\b/i;

/** Somebody's age, in the kit's own words: as many of each age as there are among its grown people, and as fits
 *  their work. */
export function worldAgeDrawn(kit: WorldKit, ages: readonly string[], role: string, random: Random): string {
  if (!ages.every((age) => age in YEARS)) return pick(ages, random);
  const [young, prime, middle, old] = longLived(kit)
    ? [0.24, 0.28, 0.27, 0.21]
    : wasteland(kit)
      ? [0.42, 0.34, 0.18, 0.06]
      : [0.36, 0.34, 0.2, 0.1];
  const fit: Record<string, number> = LEARNING.test(role)
    ? { young: 6, "in their prime": 0.4, "middle-aged": 0.05, old: 0.02 }
    : AGED.test(role)
      ? { young: 0, "in their prime": 0.1, "middle-aged": 2, old: 8 }
      : ACTIVE.test(role)
        ? { "middle-aged": 0.7, old: 0.12 }
        : {};
  const share: Record<string, number> = { young: young!, "in their prime": prime!, "middle-aged": middle!, old: old! };
  return weighted(
    ages.map((age) => [age, share[age]! * (fit[age] ?? 1)] as const),
    random,
  );
}

// Newcomers

export interface WorldNewcomer {
  culture: string;
  origin?: string;
  /** The place they came from, when it still stands, for how its people look. */
  place?: WorldPlace;
  /** "fled from there 6 years ago", "came 9 years ago for the trade". */
  came?: string;
}
const MEETING = /port|harbou?r|dock|market|trade|crossroads|spaceport|station|capital|caravan|university/;
const yearsSaid = (years: number) => (years < 1 ? "this past year" : years === 1 ? "a year ago" : `${years} years ago`);

/** Whether somebody of a settlement came from elsewhere, and from where: the past's refugees first, then people of the
 *  towns round it, the nearer and the bigger the likelier. Few move to a village; a great harbour is half newcomers. */
export function worldNewcomer(
  game: GameWorld,
  settlement: WorldPlace,
  arrivals: readonly WorldChronicleArrival[],
  random: Random,
): WorldNewcomer | undefined {
  const { kit, world } = game;
  const meets = settlement.tags.filter((tag) => MEETING.test(tag)).length;
  const mobile = longLived(kit) ? 1.5 : 1;
  // A real city that doubled in a generation did it with people from elsewhere (its own children make about a quarter).
  const grew = game.brief.earth?.past?.find((event) => event.city === settlement.name && event.grew)?.grew ?? 1;
  const share = Math.min(
    0.55,
    Math.max((0.05 + 0.05 * (settlement.rank ?? 0) + 0.09 * Math.min(2, meets)) * mobile, 0.85 * (1 - 1.25 / grew)),
  );
  const fled = arrivals.filter((each) => each.kind === "refugees" && each.yearsAgo <= 40);
  if (fled.length && random() < Math.min(0.2, 0.09 * fled.length)) {
    const from = pick(fled, random);
    const place = world.places.find((each) => each.name === from.from);
    return {
      culture: place?.culture ?? settlement.culture,
      origin: from.from,
      ...(place ? { place } : {}),
      came: `fled from there ${yearsSaid(from.yearsAgo)}`,
    };
  }
  // A culture with no town of its own (the hidden of a modern city) is met now and then anywhere.
  const settled = new Set(world.places.filter((each) => each.rank !== undefined).map((each) => each.culture));
  const roll = random();
  if (roll >= share) {
    const homeless = kit.cultures.filter((each) => !settled.has(each.id));
    return homeless.length && roll < share + 0.1 ? { culture: pick(homeless, random).id } : undefined;
  }
  const reach = Math.hypot(world.width, world.height) / 6;
  const towns = world.places.flatMap((each) => {
    if (each.rank === undefined || each.id === settlement.id || each.hold) return [];
    const far = Math.hypot(each.at.x - settlement.at.x, each.at.y - settlement.at.y);
    // strangers of another people come mostly where there is something to come for
    const strange = each.culture === settlement.culture || meets ? 1 : 0.4;
    return [[each, ((each.rank + 1) ** 1.5 * strange) / (1 + far / reach) ** 2] as const];
  });
  if (!towns.length) return undefined;
  const place = weighted(towns, random);
  return { culture: place.culture, origin: place.name, place };
}
/** Why somebody who wasn't driven out came, by who they are now. */
export function worldCameFor(years: number, married: boolean, random: Random): string {
  const ago = Math.max(1, Math.floor(random() ** 1.6 * Math.min(40, years - 14)));
  if (ago > years - 17) return "came as a child";
  const why = weighted<string>(
    [
      ["for work", 4],
      ...(married ? ([["to marry", 2.5]] as const) : []),
      ["with the trade", 1.5],
      ["to start over", 1],
      ["after a quarrel at home", 0.6],
    ],
    random,
  );
  return `came ${yearsSaid(ago)} ${why}`;
}

// Households

const VOWED = /\b(?:monk|nun|priest\w*|abbot|abbess|hermit|cultivator|novice|acolyte|traveller|wanderer|drifter)\b/i;

/** Somebody's household, in a few words: whom they are married to, and the children still at home. */
export function worldHousehold(
  kit: WorldKit,
  who: { sex: WorldSex; years: number; role: string },
  /** A given name of a woman or a man, or of either. */
  named: (sex: WorldSex | undefined) => string | undefined,
  random: Random,
): { married: boolean; text?: string; small: boolean } {
  const { years, sex, role } = who;
  const late = longLived(kit);
  const odds =
    VOWED.test(role) || LEARNING.test(role)
      ? 0.05
      : years < 24
        ? late
          ? 0.03
          : 0.3
        : years < 30
          ? late
            ? 0.25
            : 0.65
          : late
            ? 0.58
            : 0.86;
  const wed = random() < odds;
  const widowed = wed && random() < (years < 45 ? 0.05 : years < 60 ? 0.14 : 0.36) * (late ? 0.6 : 1);
  const other: WorldSex = sex === "woman" ? "man" : "woman";
  const spouse = wed && !widowed ? named(random() < 0.04 ? sex : other) : undefined;
  // Children come from the parents' early twenties on, and leave when they are grown.
  const first = late ? 26 + Math.floor(random() * 9) : 20 + Math.floor(random() * 6);
  const gone = late ? 19 : 16;
  const children: number[] = [];
  if (wed || random() < 0.06)
    for (let at = first, left = late ? 2.2 : 5; at < Math.min(years, 44) && left > 0; left--) {
      const age = years - at;
      if (random() < (late ? 0.62 : 0.72) && age < gone) children.push(age);
      at += 2 + Math.floor(random() * 3);
    }
  const kids = children.slice(-4).map((age) => {
    const name = named(undefined);
    return name ? `${name} (${age < 1 ? "a baby" : age})` : `one of ${age}`;
  });
  const bond = spouse ? `married to ${spouse}` : widowed ? (sex === "woman" ? "a widow" : "a widower") : "";
  const young = kids.length
    ? `${kids.length === 1 ? "a child" : `${kids.length} children`} at home: ${kids.join(", ")}`
    : "";
  const text = [bond, young].filter(Boolean).join(", ");
  return { married: !!spouse || widowed, small: children.some((age) => age < 14), ...(text ? { text } : {}) };
}

/** A woman or a man, by the name; one that says neither is always the same for the same name. */
export function worldSexOf(
  names: { given?: readonly string[]; women?: readonly string[]; men?: readonly string[] },
  given: string,
  random: Random,
): WorldSex {
  const is = (list?: readonly string[]) => list?.some((each) => each.toLowerCase() === given.toLowerCase());
  if (is(names.women)) return "woman";
  if (is(names.men)) return "man";
  return worldNameSex(given) ?? (random() < 0.5 ? "woman" : "man");
}

// Looks

/** Skin from palest to darkest: the words the figures' tones go by (client lib/figure-look.ts). */
export const WORLD_SKINS = Object.freeze([
  "pale skin",
  "fair skin",
  "light olive skin",
  "tan skin",
  "bronze skin",
  "brown skin",
  "dark skin",
  "very dark skin",
] as const);
/** Of a land's own people: the middle of their tones (0 palest to 7 darkest), and how far they spread. */
type Tones = readonly [middle: number, spread: number];
const TOLD: ReadonlyArray<readonly [RegExp, number]> = [
  [/\b(?:very dark|ebony|black|dark)[- ]skin|\bdark complexion/, 6.4],
  [/\bbrown[- ]skin/, 5],
  [/\b(?:bronze|copper|tawny|sun-?browned)[- ]skin/, 4],
  [/\b(?:olive|tan(?:ned)?|golden)[- ]skin/, 2.8],
  [/\b(?:pale|fair|white|light)[- ]skin/, 0.5],
];

/** The real Earth's people by where they live, roughly, before the great migrations. */
function earthTones(lat: number, lon: number): Tones {
  if (lon < -30) return lat > 50 ? [2.6, 0.8] : [3.4, 1];
  if (lon > 110 && lat < -10) return [6, 0.8];
  if (lat < 14 && lon < 52) return lat < -28 ? [5, 1] : [6.4, 0.7];
  if (lon >= 95) return lat > 20 ? [1.4, 0.8] : [3.2, 0.8];
  if (lon >= 62) return lat > 36 ? [2, 0.8] : [4.4, 1.1];
  if (lat < 24) return [4.8, 1.1];
  if (lat < 37 || lon > 45) return [2.9, 0.9];
  return lat < 45 ? [1.6, 0.8] : [0.6, 0.6];
}
/** What a town's own people look like: as the lore says of them, else as their land has made them. */
export function worldTones(game: GameWorld, place: WorldPlace): Tones {
  const note = worldFolkOf(game.world, game.brief, place)?.note?.toLowerCase();
  const told = note && TOLD.find(([words]) => words.test(note));
  if (told) return [told[1], 0.8];
  const family = worldKitArtFamily(game.kit);
  const cell = Math.floor(place.at.y) * game.world.width + Math.floor(place.at.x);
  const climate = worldClimateAt(game, cell);
  const earth = game.brief.earth;
  if (earth) {
    const [middle, spread] = earthTones(climate.latitude ?? earth.lat, earth.lon);
    // the Americas and Australia since the settlers, and every rich country of today
    const settled = (earth.lon < -30 || (earth.lon > 110 && earth.lat < -10)) && (earth.year ?? 2000) > 1750;
    return settled ? [2.2, 2.1] : [middle, (earth.year ?? 2000) > 1960 ? spread + 0.7 : spread];
  }
  if (family === "wuxia") return [1.6, 0.9];
  if (family === "scifi") return [3.2, 2.4];
  if (family === "modern" || family === "jazz_age" || family === "wasteland") return [2.2, 2.1];
  return [Math.max(0.6, Math.min(6.4, 0.7 + (climate.meanTemp - 6) * 0.21)), 1];
}
const share = ([middle, spread]: Tones) =>
  WORLD_SKINS.map((_, index) => Math.exp(-(((index - middle) / Math.max(0.5, spread)) ** 2) / 2));

export const worldSkinDrawn = (tones: Tones, random: Random): string =>
  weighted(
    share(tones).map((weight, index) => [WORLD_SKINS[index]!, weight] as const),
    random,
  );

/** How a town's crowd is mixed: a share for each of the eight tones, palest first, for the 3D streets. A port or a great
 *  city holds more of the world than a village does. */
export function worldTownTones(game: GameWorld, placeId: string): number[] | undefined {
  const town = game.world.places.find((each) => each.id === placeId);
  if (!town || town.rank === undefined) return undefined;
  const own = share(worldTones(game, town));
  const random = worldStream(game.world.seed, "tones", town.id);
  const guests = WORLD_SKINS.map(() => 0);
  let came = 0;
  for (let i = 0; i < 60; i++) {
    const from = worldNewcomer(game, town, [], random)?.place;
    if (!from) continue;
    came++;
    const theirs = share(worldTones(game, from));
    const all = theirs.reduce((sum, each) => sum + each, 0);
    theirs.forEach((each, index) => (guests[index]! += each / all));
  }
  const all = own.reduce((sum, each) => sum + each, 0);
  return own.map((each, index) => Math.round(((each / all) * (60 - came) + guests[index]!) * (1000 / 60)) / 1000);
}

const BEARD = /\bbeard|moustache|mustache|stubble|mutton-chop|shaven pate|topknot under/i;
const GREY = /\bgr[ae]y|\bwhite|\bsilver/i;
const FAIR = /\b(?:fair|blond\w*|red|ginger|auburn|light|pale|sandy|copper)\b/i;
/** A head of hair of the setting's that can be theirs: no young greybeards, no beard on a woman, no red hair where nobody
 *  has it. */
export function worldHairDrawn(
  hair: readonly string[],
  who: { sex?: WorldSex; years?: number; skin?: string },
  random: Random,
): string {
  const dark = !!who.skin && WORLD_SKINS.indexOf(who.skin as (typeof WORLD_SKINS)[number]) >= 4;
  const fits = hair.map((each) => {
    if (who.sex === "woman" && BEARD.test(each)) return [each, 0] as const;
    if (who.sex === "woman" && /shaved|buzz cut|\bbald/i.test(each)) return [each, 0.2] as const;
    if (dark && FAIR.test(each) && !/dyed/i.test(each)) return [each, 0.02] as const;
    if (GREY.test(each) && !/early/i.test(each))
      return [each, who.years === undefined ? 1 : who.years < 38 ? 0 : who.years < 55 ? 0.8 : 5] as const;
    return [each, 1] as const;
  });
  return fits.some(([, weight]) => weight > 0) ? weighted(fits, random) : pick(hair, random);
}
export const worldYearsOf = (age: string, random: Random): number | undefined => {
  const span = YEARS[age];
  return span && span[0] + Math.floor(random() * (span[1] - span[0] + 1));
};

/** The children old enough to run about in these people's households, by the names and ages their families tell. Their
 *  ids are read back by `worldChildParentId` (dungeon-map.ts). */
export function worldChildrenOf(
  people: ReadonlyArray<{ id: string; family?: string }>,
  most = 8,
): Array<{ id: string; name: string; years: number; parentId: string }> {
  return people
    .flatMap(({ id, family }) =>
      [...(family?.split(" at home: ")[1] ?? "").matchAll(/(\p{L}[^,()]*) \((\d+)\)/gu)].flatMap(
        ([, name, age], index) =>
          Number(age) >= 4 && Number(age) <= 13
            ? [{ id: `${id}-k${index}`, name: name!.trim(), years: Number(age), parentId: id }]
            : [],
      ),
    )
    .slice(0, most);
}
