// The colours of the world's groups (the owner, 2026-12-25: palettes are "mostly useful for organizations/factions/
// kingdoms so on so that members of organized groups or armies have the same coloration"). Every realm, army, house,
// guild and gang has two colours of its own: those its setting or lore gives it, by a field, its name or its words, else
// two drawn from the seed that no rival wears. Town guards, camps, foes, the Journal and the Game Master all read them
// here, so what is told and what is drawn agree. Shops, families and clubs have none.
import { worldStream, type WorldPlace } from "./compile.js";
import type { GameWorld } from "./game-world.js";
import { worldHistory } from "./history.js";
import { worldGroupsUnknown, type WorldPresent } from "./ledger.js";
import { worldWarNow } from "./war.js";

/** How members show them: all in uniform, a house's livery, or only a sash or a scarf. */
export type WorldGroupWear = "uniform" | "livery" | "mark";

export interface WorldGroupColors {
  main: string;
  second: string;
  /** "deep red and gold" */
  words: string;
  wear: WorldGroupWear;
}

type Dye = readonly [word: string, hex: string, said: RegExp];

/** Cloth colours, with the words a name or a note says them by. The longer names come first. */
const DYES: readonly Dye[] = [
  ["deep red", "#7c2430", /\b(?:deep|dark|blood) red\b|\bcrimson\b|\bburgundy\b|\bmaroon\b|\bbloody?\b/],
  ["dark blue", "#26345c", /\b(?:dark|deep|midnight|navy) blue\b|\bnavy\b|\bindigo\b/],
  ["pale blue", "#7ba6cc", /\b(?:pale|light|sky|ice) blue\b/],
  ["dark green", "#2b4a36", /\b(?:dark|deep|forest) green\b|\bolive\b/],
  ["red", "#ac3630", /\bred\b|\bscarlet\b|\bvermilion\b|\bruby\b/],
  ["blue", "#34599a", /\bblue\b|\bazure\b|\bsapphire\b|\bcobalt\b/],
  ["green", "#43774a", /\bgreen\b|\bemerald\b|\bjade\b|\bverdant\b/],
  ["teal", "#2a7478", /\bteal\b|\bturquoise\b/],
  ["purple", "#5d3d80", /\bpurple\b|\bviolet\b|\bamethyst\b/],
  ["orange", "#c4662c", /\borange\b|\bamber\b|\bsaffron\b|\bcopper\b/],
  ["rust", "#8a4a30", /\brust(?:y|ed)?\b|\brusset\b/],
  ["gold", "#d2a640", /\bgold(?:en)?\b|\byellow\b|\bbrass\b/],
  ["silver", "#b9bec8", /\bsilver\b|\bsteel\b/],
  ["white", "#e4e0d4", /\bwhite\b|\bivory\b|\bcream\b|\bbone\b/],
  ["grey", "#74767e", /\bgr[ae]y\b|\bash(?:en)?\b|\biron\b/],
  ["black", "#26262c", /\bblack\b|\bebony?\b|\bobsidian\b|\bsable\b/],
  ["pink", "#c8708e", /\bpink\b|\brose\b/],
  ["brown", "#6a4a34", /\bbrown\b|\bbronze\b/],
];
/** What a group with no colours told may be drawn in, and what goes beside it. */
const MAINS = [
  "deep red",
  "dark blue",
  "green",
  "purple",
  "gold",
  "black",
  "teal",
  "orange",
  "white",
  "red",
  "pale blue",
].concat(["dark green", "blue", "rust", "grey", "brown"]);
const SECONDS: Readonly<Record<string, readonly string[]>> = {
  "deep red": ["gold", "white", "silver", "black"],
  "dark blue": ["silver", "gold", "white"],
  "pale blue": ["white", "dark blue", "silver"],
  "dark green": ["gold", "silver", "white"],
  red: ["white", "black", "gold"],
  blue: ["white", "gold", "silver"],
  green: ["white", "gold", "black"],
  teal: ["white", "silver", "gold"],
  purple: ["silver", "gold", "white"],
  orange: ["black", "white"],
  rust: ["gold", "black", "white"],
  gold: ["black", "deep red", "dark blue"],
  silver: ["dark blue", "black", "deep red"],
  white: ["deep red", "blue", "gold", "black"],
  grey: ["red", "white", "gold"],
  black: ["silver", "red", "gold", "white"],
  pink: ["white", "black"],
  brown: ["gold", "white"],
};
const dye = (word: string) => DYES.find(([name]) => name === word)!;

/** Who dresses alike, by the setting's kind of group; the first that fits. */
const WEARS: ReadonlyArray<readonly [RegExp, WorldGroupWear | null]> = [
  [
    /crime|gang|thieves|smuggl|raider|scaveng|nomad|beggar|crew$|\bpack\b|coven|cult|secret society|netrunner|hunters' order|^union$/,
    "mark",
  ],
  [/knight|mercenar|militia|army|legion|guard|police|precinct|security|fleet|imperial|escort/, "uniform"],
  [
    /house|court|guild|order|temple|church|monast|sect|clan|martial|circle|embassy|academy|corporation|consortium/,
    "livery",
  ],
  [/magistrate|\w company$|sports team/, "livery"],
];
/** A shop or a merchants' house of business is no noble house. */
const NEVER = /household|department store|merchant house|teahouse|council|speakeasy/;
/** Where people dress as they like, an office or a congregation has no colours of its own. */
const PLAIN_TODAY = /church|company|union/;
const today = (game: GameWorld) => /^(?:modern|the_1920s)/.test(game.kit.id);

const bare = (name: string) => name.trim().toLowerCase().replace(/^the /u, "");

/** The colours said in a text, in the order they are said. */
function saidIn(text: string): string[] {
  let left = text.toLowerCase();
  const found: Array<[number, string]> = [];
  for (const [word, , said] of DYES) {
    const at = left.search(said);
    if (at < 0) continue;
    found.push([at, word]);
    left = left.replace(said, (match) => " ".repeat(match.length));
  }
  return found.sort(([a], [b]) => a - b).map(([, word]) => word);
}
const WORN =
  /\b(?:wear(?:s|ing)?|clad|dressed|colou?rs?|livery|banners?|flags?|uniforms?|cloaks?|sash(?:es)?|tabards?|robes?|coats?|jackets?|scar(?:f|ves)|masks?|armou?r)\b/i;
/** ...and those a note says its people wear: "sworn riders in black and rose cloaks", never "the Red Hills". */
const wornIn = (note: string) =>
  saidIn(
    note
      .split(/[.;:()]/)
      .filter((clause) => WORN.test(clause))
      .map((clause) => clause.replace(/\p{Lu}[\p{L}'’-]+(?: \p{Lu}[\p{L}'’-]+)*/gu, " "))
      .join(". "),
  );

const parts = (hex: string) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));
const apart = (a: string, b: string) => {
  const [p, q] = [parts(dye(a)[1]), parts(dye(b)[1])];
  return Math.hypot(p[0]! - q[0]!, p[1]! - q[1]!, p[2]! - q[2]!);
};

function wearOf(game: GameWorld, kind: string, name: string): WorldGroupWear | null {
  const label = game.kit.groupKinds.find((each) => each.id === kind)?.label ?? kind;
  if (NEVER.test(label.toLowerCase()) || (today(game) && PLAIN_TODAY.test(label.toLowerCase()))) return null;
  return (
    (WEARS.find(([words]) => words.test(label.toLowerCase())) ??
      WEARS.find(([w]) => w.test(name.toLowerCase())))?.[1] ?? null
  );
}

const topOf = (byId: ReadonlyMap<string, WorldPlace>, place: WorldPlace): WorldPlace[] => {
  const above: WorldPlace[] = [];
  for (let up = byId.get(place.parentId ?? ""); up; up = byId.get(up.parentId ?? ""))
    if (up.rank === undefined) above.unshift(up);
  return above;
};
const placesById = (game: GameWorld) => new Map(game.world.places.map((place) => [place.id, place]));

interface Bearer {
  name: string;
  wear: WorldGroupWear;
  said: string[];
  rivals: readonly string[];
}

/** Soldiers of the crown itself, by name: their colours are the realm's (Sonnet army playtest, 2026-12-26: a Crown
 *  Garrison in green and silver, in a capital whose guards stood in red). */
const CROWNS = /\b(?:crown|royal|king['’]?s|queen['’]?s|imperial|emperor['’]?s|throne|realm|kingdom|state)\b/i;
/** Who guards a town for its lord, not for whoever pays. */
const HIRED = /mercenar|escort|security|caravan/i;

/** Everybody with colours of their own: the setting's groups, then its realms. */
function bearersOf(game: GameWorld): Bearer[] {
  const byId = placesById(game);
  const groups = game.brief.groups.flatMap((group): Bearer[] => {
    const wear = wearOf(game, group.kind, group.name);
    const told = group.colors ? saidIn(group.colors) : [];
    if (!wear && !told.length) return [];
    // (a Black Rose is black and red; the police are in blue unless the setting says otherwise)
    const named = saidIn(group.name.replace(/\brose\b/i, "red"));
    const police = !told.length && /police|precinct/i.test(`${group.kind} ${group.name}`);
    const said = police ? ["dark blue", "silver"] : [...new Set([...told, ...named, ...wornIn(group.note ?? "")])];
    return [{ name: group.name, wear: wear ?? "livery", said, rivals: group.rivals }];
  });
  const crowned = (realm: string) =>
    game.brief.groups.flatMap((group) => {
      const bearer = groups.find((each) => each.name === group.name);
      if (bearer?.wear !== "uniform" || !bearer.said.length || HIRED.test(group.kind)) return [];
      const seat = game.world.places.find((place) => bare(place.name) === bare(group.seat ?? ""));
      const theirs = seat ? topOf(byId, seat)[0]?.name === realm : false;
      return (theirs && CROWNS.test(group.name)) || ` ${bare(group.name)} `.includes(` ${bare(realm)} `)
        ? [bearer.said]
        : [];
    })[0] ?? [];
  const realms = new Map<string, Bearer>();
  for (const place of game.world.places) {
    if (place.rank === undefined) continue;
    const realm = topOf(byId, place)[0];
    if (realm && !realms.has(realm.name))
      realms.set(realm.name, { name: realm.name, wear: "uniform", said: crowned(realm.name), rivals: [] });
  }
  return [...groups, ...realms.values()];
}

function dyed(game: GameWorld, bearer: Bearer, taken: ReadonlyMap<string, readonly [string, string]>) {
  const random = worldStream(game.world.seed, `colors|${bare(bearer.name)}`);
  const [told, beside] = bearer.said;
  const others = [...taken];
  const main =
    told ??
    MAINS.map((word) => {
      // as far as may be from everybody's, and farther still from a rival's
      const near = others.map(
        ([name, [theirs]]) => apart(word, theirs) * (bearer.rivals.some((rival) => bare(rival) === name) ? 0.5 : 1),
      );
      // black and gold beside gold and black would be one look
      const mirrored = others.some(([, [, theirs]]) => theirs === word) ? 70 : 0;
      return { word, room: Math.min(160, ...near) + random() * 60 - mirrored };
    }).sort((a, b) => b.room - a.room)[0]!.word;
  const free = SECONDS[main]!.filter((word) => !others.some(([, pair]) => pair.includes(word) && pair.includes(main)));
  const seconds = free.length ? free : SECONDS[main]!;
  const second = beside ?? seconds[Math.floor(random() * seconds.length)]!;
  return [main, second] as const;
}

const known = new WeakMap<object, Map<string, WorldGroupColors>>();
function colorsOf(game: GameWorld): Map<string, WorldGroupColors> {
  const kept = known.get(game.brief);
  if (kept) return kept;
  const bearers = bearersOf(game);
  const taken = new Map<string, readonly [string, string]>();
  const all = new Map<string, WorldGroupColors>();
  // whoever's colours are told has them; the others find their own beside them
  for (const bearer of [
    ...bearers.filter((each) => each.said.length),
    ...bearers.filter((each) => !each.said.length),
  ]) {
    const [main, second] = dyed(game, bearer, taken);
    taken.set(bare(bearer.name), [main, second]);
    all.set(bare(bearer.name), shown(main, second, bearer.wear));
  }
  known.set(game.brief, all);
  return all;
}
const shown = (main: string, second: string, wear: WorldGroupWear): WorldGroupColors => ({
  main: dye(main)[1],
  second: dye(second)[1],
  words: `${main} and ${second}`,
  wear,
});

/** A group's or a realm's colours; undefined for one that wears none (a shop, a family, a village council). With the
 *  world as play has made it, also those of a group the story added and of a war's two sides, whatever they are. */
export function worldGroupColors(
  game: GameWorld,
  name: string,
  present?: WorldPresent | null,
): WorldGroupColors | undefined {
  const all = colorsOf(game);
  const own = all.get(bare(name));
  if (own || !present) return own;
  const added = present.groups.find((group) => bare(group.name) === bare(name));
  // an employer the setup named and the world does not list (Sonnet captain playtest, 2026-12-26: the Border Guard)
  const served = present.service?.find((each) => bare(each.group) === bare(name));
  const wear =
    (added && wearOf(game, added.kind, added.name)) ||
    (served && (wearOf(game, served.role, served.group) ?? (served.unit && !today(game) ? "uniform" : null))) ||
    (worldWarNow(present)?.sides.includes(name) ? "uniform" : null);
  if (!wear) return undefined;
  const taken = new Map(
    [...all].map(([who, { words }]) => [who, words.split(" and ") as unknown as readonly [string, string]]),
  );
  const [main, second] = dyed(game, { name, wear, said: saidIn(name), rivals: [] }, taken);
  return shown(main, second, wear);
}

/** Whose colours the guards of a town wear, and which: whoever took it in the war, the group that keeps it, else its
 *  realm's. None where the watch is the police, in blue everywhere, and nothing of a group nobody is to know of. */
export function worldTownColors(
  game: GameWorld,
  present: WorldPresent | null,
  placeId: string,
): (WorldGroupColors & { of: string }) | undefined {
  if (today(game)) return undefined;
  const place = game.world.places.find((each) => each.id === placeId);
  if (!place) return undefined;
  const war = present && worldWarNow(present);
  const above = topOf(placesById(game), place).map((each) => each.name);
  const secret = present ? worldGroupsUnknown(game, present) : [];
  const names = [
    present?.held?.[placeId],
    (present ?? worldHistory(game)).keepers[placeId],
    ...above.filter((name) => war?.sides.includes(name)),
    // soldiers with their seat here stand its watch
    ...game.brief.groups
      .filter((group) => bare(group.seat ?? "") === bare(place.name) && !HIRED.test(group.kind))
      .filter((group) => worldGroupColors(game, group.name)?.wear === "uniform")
      .map((group) => group.name),
    above[0],
  ];
  for (const name of names) {
    if (!name || secret.includes(name)) continue;
    const colors = worldGroupColors(game, name, present);
    if (colors && colors.wear !== "mark") return { ...colors, of: name };
  }
  return undefined;
}

/** The two sides of the war the party knows of, and what they fight in, for the Game Master. */
export function worldWarColorsLine(game: GameWorld, present: WorldPresent): string[] {
  const war = worldWarNow(present);
  if (!war || war.mode === "hidden") return [];
  const worn = war.sides.map((side) => `${side} in ${worldGroupColors(game, side, present)!.words}`);
  return [
    `- Their colors: ${worn.join(", ")}. Name a side's fighters by it ("${war.sides[0]} soldier"), so they are drawn in them.`,
  ];
}

/** Words that a group is somebody's enemy, past or prey, not their own. */
const NOT_THEIRS =
  /\b(?:against|hat(?:es|ed|ing)|former(?:ly)?|ex|once|fled|flees|left|leaving|hunted|hunts|hunting|betray(?:s|ed)|enem(?:y|ies)|rivals?|foes?|owes|debt|victim|escaped?|deserted|deserter|fights?|fighting|wanted|fears?|cast out|exiled|spy|spies|spying|about|near|outside)\b[^.;]{0,40}$/i;
const SOLDIERLY =
  /\b(?:soldiers?|guards?|guardsm[ae]n|knights?|captain|sergeant|commander|lieutenant|archer|crossbowm[ae]n|pike(?:man|men|r)?|spear(?:man|men)?|swords(?:man|men)|rider|lancer|scout|footm[ae]n|infantry|trooper|marine|sentry|sentinel|picket|raider|veteran|recruit|conscript|levy|men-at-arms|man-at-arms|warden|officer|gunner|militia\w*|rifle(?:man|men)|banner(?:man|men)|enforcer|thug|ganger|member|agent|acolyte|initiate|disciple|adept|priest(?:ess)?|monk|brother|sister|retainer|operative|bruiser|cultist)s?\b/i;
const COMMON = new Set(
  "the of and a in for house order clan guild company circle temple church sect court council band crew gang family pack coven brotherhood sisterhood kingdom realm empire duchy county republic free city lands guard watch army legion society union corporation crime noble knightly mercenary merchant".split(
    " ",
  ),
);

/** The colours of the group these words make somebody a member of ("Karnvault pikeman", "a knight of the Ashen Order"):
 *  a group by its name, a realm only for its soldiers. `name`: the words are what they are called. */
export function worldColorsWorn(
  game: GameWorld,
  text: string | undefined,
  name = false,
): (WorldGroupColors & { of: string }) | undefined {
  if (!text) return undefined;
  const said = text.toLowerCase();
  const realms = new Set(game.world.places.map((place) => bare(place.name)));
  for (const [who, colors] of [...colorsOf(game)].sort(([a], [b]) => b.length - a.length)) {
    // a fighter's name keeps only what sets the group apart: "Ashen knight" for the Ashen Order
    const own = who.split(/\s+/).filter((word) => !COMMON.has(word) && word.length > 3);
    let at = said.search(new RegExp(`(?<!\\p{L})${who.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?!\\p{L})`, "u"));
    if (at < 0 && name && own.length && own.every((word) => new RegExp(`(?<!\\p{L})${word}(?!\\p{L})`, "u").test(said)))
      at = SOLDIERLY.test(said) ? 0 : -1;
    if (at < 0 || NOT_THEIRS.test(said.slice(0, at))) continue;
    if (realms.has(who) && !SOLDIERLY.test(said)) continue;
    return { ...colors, of: who };
  }
  return undefined;
}

/** The nearest of the cloth colours to any colour, in a word: "dark blue". */
export function worldColorWord(hex: string): string {
  const [r, g, b] = parts(hex);
  const far = (theirs: string) => {
    const [x, y, z] = parts(theirs);
    return Math.hypot(r! - x!, g! - y!, b! - z!);
  };
  return [...DYES].sort((a, z) => far(a[1]) - far(z[1]))[0]![0];
}
