// Life skills (hookup plan, phase 9; the owner 2026-12-22): everyone in the company, active or in reserve, gets
// better at the work they do themselves. Kept with the game by name, never on the library card; they raise no
// character level and no combat stat. No model call.
import type { GameInventoryQuality } from "../utils/game-inventory-stacks.js";
import { worldHasMagic } from "./world/art-family.js";
import type { WorldGatherKind } from "./world/gather.js";

export const GAME_LIFE_SKILLS = Object.freeze([
  "herbalism",
  "farming",
  "mining",
  "woodcutting",
  "fishing",
  "hunting",
  "salvaging",
  "cooking",
  "medicine",
  "smithing",
  "woodworking",
  "leatherworking",
  "tailoring",
  "tinkering",
  "research",
  "trading",
  "performing",
  "enchanting",
] as const);
export type GameLifeSkill = (typeof GAME_LIFE_SKILLS)[number];
export const GAME_LIFE_SKILL_MAX = 10;

/** Practice points by skill, for one person; a skill never practised is absent. */
export type GameLifeSkillPoints = Partial<Record<GameLifeSkill, number>>;
/** The whole company's, by name (game metadata `gameLifeSkills`). */
export type GameLifeSkillBook = Record<string, GameLifeSkillPoints>;

export const GAME_GATHER_SKILL: Readonly<Record<WorldGatherKind, GameLifeSkill>> = Object.freeze({
  herb: "herbalism",
  crop: "farming",
  ore: "mining",
  timber: "woodcutting",
  fish: "fishing",
  salvage: "salvaging",
  game: "hunting",
});

/** The skill a recipe is made with; one that doesn't say (a ruleset's own) is tinkering of middling difficulty. */
export function gameRecipeWork(recipe: { skill?: GameLifeSkill; difficulty?: number }): {
  skill: GameLifeSkill;
  difficulty: number;
} {
  return { skill: recipe.skill ?? "tinkering", difficulty: recipe.difficulty ?? 3 };
}

/** Points that reach a level: 20 for the second, 20 more than the last step for each after it (900 for the tenth).
 *  An hour's work is worth six, so the second level takes an afternoon and the tenth some weeks of steady work. */
export function gameLifeSkillPointsAt(level: number): number {
  return 10 * level * (level - 1);
}

export function gameLifeSkillLevel(points: number | undefined): number {
  let level = 1;
  while (level < GAME_LIFE_SKILL_MAX && (points ?? 0) >= gameLifeSkillPointsAt(level + 1)) level++;
  return level;
}

/** How the book names somebody. */
export const gameLifeSkillKey = (name: string): string => name.normalize("NFKC").trim().toLowerCase();

export function gameLifeSkillBook(meta: Record<string, unknown> | null | undefined): GameLifeSkillBook {
  const raw = meta?.gameLifeSkills;
  const kept: Record<string, unknown> =
    raw && typeof raw === "object" && !Array.isArray(raw) ? (raw as Record<string, unknown>) : {};
  const book: GameLifeSkillBook = Object.fromEntries(
    Object.entries(kept).flatMap(([name, skills]) => {
      if (!skills || typeof skills !== "object") return [];
      const points = GAME_LIFE_SKILLS.flatMap((skill) => {
        const value = (skills as Record<string, unknown>)[skill];
        return typeof value === "number" && Number.isFinite(value) && value > 0 ? [[skill, value] as const] : [];
      });
      return points.length ? [[name, Object.fromEntries(points)]] : [];
    }),
  );
  // the party as it started: what their cards tell of them, until they have worked (their first work keeps it)
  const cards = Array.isArray(meta?.gameCharacterCards)
    ? (meta!.gameCharacterCards as Array<Record<string, unknown>>)
    : [];
  const kit = meta?.gameWorldKit as { id?: unknown; family?: unknown; magic?: unknown } | null | undefined;
  const magic =
    !!kit && typeof kit.id === "string"
      ? worldHasMagic({
          id: kit.id,
          family: typeof kit.family === "string" ? kit.family : undefined,
          magic: typeof kit.magic === "boolean" ? kit.magic : undefined,
        })
      : true;
  for (const card of cards) {
    if (!card || typeof card.name !== "string" || Object.hasOwn(book, gameLifeSkillKey(card.name))) continue;
    const told = gameCardSkills(card, magic);
    if (Object.keys(told).length) book[gameLifeSkillKey(card.name)] = told;
  }
  return book;
}

/** What a character who starts in the party already knows from their card: the trades its words tell of, at level 3
 *  to 5, as for a recruit (the owner 2027-01-01: a character described as good at something gets a few levels). No
 *  trade told, nothing; nobody guesses. Only read while the book holds nothing for them, and kept from their first
 *  work on. */
export function gameCardSkills(
  card: { name?: unknown; shortDescription?: unknown; class?: unknown; abilities?: unknown; strengths?: unknown },
  magic: boolean,
): GameLifeSkillPoints {
  const name = typeof card.name === "string" ? card.name : "";
  const words = [card.shortDescription, card.class, card.abilities, card.strengths]
    .flatMap((each) => (Array.isArray(each) ? each : [each]))
    .filter((each): each is string => typeof each === "string" && !!each.trim())
    .join(". ");
  if (!name.trim() || !words || !TRADES.some(([skill, test]) => (magic || skill !== "enchanting") && test.test(words)))
    return {};
  return gameRecruitSkills(name, words, magic);
}

export function gameLifeSkillsOf(book: GameLifeSkillBook, name: string): GameLifeSkillPoints {
  return Object.hasOwn(book, gameLifeSkillKey(name)) ? book[gameLifeSkillKey(name)]! : {};
}

/** Who does a task when the player names nobody: the best at it, the first named among equals. */
export function gameLifeSkillBest(book: GameLifeSkillBook, names: readonly string[], skill: GameLifeSkill): string {
  return names.reduce(
    (best, name) =>
      gameLifeSkillLevel(gameLifeSkillsOf(book, name)[skill]) > gameLifeSkillLevel(gameLifeSkillsOf(book, best)[skill])
        ? name
        : best,
    names[0] ?? "",
  );
}

/** The one asked for, where they are there to do it, else the best at it. */
export function gameLifeSkillWorker(
  book: GameLifeSkillBook,
  names: readonly string[],
  skill: GameLifeSkill,
  asked?: string,
): string {
  const named = asked ? names.find((name) => gameLifeSkillKey(name) === gameLifeSkillKey(asked)) : undefined;
  return named ?? gameLifeSkillBest(book, names, skill);
}

/** Who shows somebody how it's done: the best of those with them, once they are three levels better at it. The
 *  learner gains half again as much from the work, and twice as much from somebody six levels better. */
export function gameLifeSkillTeacher(
  book: GameLifeSkillBook,
  learner: string,
  names: readonly string[],
  skill: GameLifeSkill,
): { name: string; pace: number } | null {
  const name = gameLifeSkillBest(book, names, skill);
  const ahead =
    gameLifeSkillLevel(gameLifeSkillsOf(book, name)[skill]) -
    gameLifeSkillLevel(gameLifeSkillsOf(book, learner)[skill]);
  return ahead >= 3 ? { name, pace: ahead >= 6 ? 2 : 1.5 } : null;
}

export interface GameLifeSkillPractice {
  skill: GameLifeSkill;
  minutes: number;
  /** How hard the work is, as the level it suits (1 to 10). */
  difficulty: number;
  /** A reserve at a job, who does it all day long, learns at a fifth of the pace. */
  reserve?: boolean;
  /** Everyone working in the same place: a master among them teaches. */
  beside?: readonly string[];
}

/** Work done, written into the book. Work three levels below the worker teaches nothing, so the simplest recipe
 *  repeated never reaches the top. */
export function gameLifeSkillPractise(
  book: GameLifeSkillBook,
  name: string,
  work: GameLifeSkillPractice,
): { book: GameLifeSkillBook; before: number; level: number } {
  const had = gameLifeSkillsOf(book, name);
  const before = gameLifeSkillLevel(had[work.skill]);
  const past = before - work.difficulty;
  const taught = gameLifeSkillTeacher(book, name, work.beside ?? [], work.skill)?.pace ?? 1;
  const pace = past >= 3 ? 0 : past === 2 ? 0.5 : 1;
  const gained = (Math.max(0, work.minutes) / 10) * pace * (work.reserve ? 0.2 : 1) * taught;
  if (!gained || !gameLifeSkillKey(name)) return { book, before, level: before };
  const points = Math.min(
    gameLifeSkillPointsAt(GAME_LIFE_SKILL_MAX),
    Math.round(((had[work.skill] ?? 0) + gained) * 10) / 10,
  );
  return {
    book: { ...book, [gameLifeSkillKey(name)]: { ...had, [work.skill]: points } },
    before,
    level: gameLifeSkillLevel(points),
  };
}

/** What a level is worth: less time on the work (a third less at the top), more often a rare find, and more often
 *  one piece extra. */
export function gameLifeSkillPerks(level: number): { time: number; rare: number; extra: number } {
  const steps = Math.min(GAME_LIFE_SKILL_MAX, Math.max(1, level)) - 1;
  return { time: 1 - steps / 27, rare: steps * 0.01, extra: steps * 0.05 };
}

/** How well a piece of work turns out, from how far the maker's level is past the recipe's and a roll from 0 to 1.
 *  Work that suits the maker is common; two levels too hard, it is crude half the time; from three past, some of it
 *  is fine, and from about six a masterwork may come of it. Undefined: common. */
export function gameCraftQuality(level: number, difficulty: number, roll: number): GameInventoryQuality | undefined {
  const score = level - difficulty + roll * 4 - 2;
  return score >= 6 ? "masterwork" : score >= 3 ? "fine" : score < -2 ? "crude" : undefined;
}

/** How good the stuff that went into a piece of work was, from what the bags held before and after: -1 all crude, 0
 *  common, 1 all fine or better. */
export function gameStuffGrade(
  before: ReadonlyArray<{ id: string; name: string; quantity: number; quality?: GameInventoryQuality }>,
  after: ReadonlyArray<{ id: string; quantity: number }>,
  names: readonly string[],
): number {
  const left = new Map(after.map((stack) => [stack.id, stack.quantity]));
  const wanted = new Set(names.map((name) => name.toLowerCase()));
  let used = 0;
  let sum = 0;
  for (const stack of before) {
    if (!wanted.has(stack.name.toLowerCase())) continue;
    const count = Math.max(0, stack.quantity - (left.get(stack.id) ?? 0));
    used += count;
    sum += count * (stack.quality ? (stack.quality === "crude" ? -1 : 1) : 0);
  }
  return used ? sum / used : 0;
}

/** Work with good stuff goes as if its maker were a level and a half better, with poor stuff as much worse. */
export const GAME_STUFF_LEVELS = 1.5;

/** A material (ingots, planks) is as good as most of what it was made of. */
export const gameStuffQuality = (grade: number): Extract<GameInventoryQuality, "crude" | "fine"> | undefined =>
  grade >= 0.5 ? "fine" : grade <= -0.5 ? "crude" : undefined;

/** What a quality is worth beside a common piece: how well it works, and what it sells for. */
export const GAME_QUALITY_WORTH: Readonly<Record<GameInventoryQuality, { works: number; sells: number }>> =
  Object.freeze({
    crude: { works: 0.5, sells: 0.5 },
    fine: { works: 1.5, sells: 2 },
    masterwork: { works: 2, sells: 4 },
  });

/** A made thing's quality for the Game Master: "fine, made by Ana: works half again as well as a common one". */
export function gameQualityWords(quality: GameInventoryQuality, maker?: string): string {
  const works = {
    crude: "works about half as well as a common one",
    fine: "works half again as well as a common one",
    masterwork: "works twice as well as a common one",
  }[quality];
  return `${quality}${maker ? `, made by ${maker}` : ""}: ${works}`;
}

/** Words in what is said of a person that tell what work they know. */
const TRADES: ReadonlyArray<[GameLifeSkill, RegExp]> = [
  ["fishing", /\b(?:fish\w*|sailor|mariner|boat\w*|ferry\w*|whaler)\b/iu],
  ["mining", /\b(?:min(?:er|ing)|quarry\w*|stonecutter|prospector|asteroid)\b/iu],
  ["woodcutting", /\b(?:woodcut\w*|lumber\w*|logger|forester)\b/iu],
  ["woodworking", /\b(?:carpent\w*|joiner|shipwright|cooper|bowyer|fletcher|cartwright|wheelwright)\b/iu],
  ["smithing", /\b(?:\w*smith|armou?rer|welder|founder|farrier)\b/iu],
  ["hunting", /\b(?:hunt(?:s|er|ers|ress|ing|sman|smen)|trapper|poacher|tracker|gamekeeper|ranger)\b/iu],
  ["herbalism", /\b(?:herb\w*|forager|botanist|druid)\b/iu],
  ["farming", /\b(?:farm\w*|gardener|peasant|shepherd|planter|plough\w*)\b/iu],
  ["medicine", /\b(?:heal\w*|doctor|physician|medic\w*|nurse|surgeon|apothecary|midwife|priest\w*)\b/iu],
  ["cooking", /\b(?:cook\w*|chef|baker|brewer|innkeeper|butcher)\b/iu],
  ["leatherworking", /\b(?:leather\w*|tann(?:er|ers|ery|ing)|saddler|cobbler|shoemaker|cordwainer|furrier)\b/iu],
  ["tailoring", /\b(?:tailor\w*|seamstress|sewing|weaver|weaving|dressmaker|clothier|haberdasher|embroider\w*)\b/iu],
  [
    "research",
    /\b(?:scholar\w*|research\w*|scientist|sage|librarian|academic|professor|scribe|archivist|lorekeeper)\b/iu,
  ],
  ["tinkering", /\b(?:tinker\w*|mechanic|engineer|technician|artificer|clockmaker|hacker|inventor)\b/iu],
  ["salvaging", /\b(?:salvag\w*|scavenger|scrapper|ragpicker|wrecker|thief|smuggler)\b/iu],
  ["trading", /\b(?:trad(?:er|ing)|merchant|pedd?ler|shopkeeper|broker|grocer|clerk)\b/iu],
  [
    "performing",
    /\b(?:bard\w*|music\w*|minstrel|troubadour|sing(?:er|ers|ing)|fiddler|piper|drummer|guitarist|busker|entertainer|performer|skald)\b/iu,
  ],
  ["enchanting", /\b(?:enchant\w*|wizard|mage|sorcer\w*|witch|runesmith|alchemist)\b/iu],
];

/** What somebody who joins the company already knows how to do: the trades told of them at level 3 to 5, or one kind
 *  of work a little for anybody else. The same person always brings the same. */
export function gameRecruitSkills(name: string, told: string, magic: boolean): GameLifeSkillPoints {
  let h = 2166136261;
  for (const letter of gameLifeSkillKey(name)) h = Math.imul(h ^ letter.charCodeAt(0), 16777619) >>> 0;
  const roll = (sides: number) => {
    h = Math.imul(h ^ (h >>> 13), 0x5bd1e995) >>> 0;
    return h % sides;
  };
  const trades = TRADES.filter(([skill, words]) => (magic || skill !== "enchanting") && words.test(told)).slice(0, 2);
  if (trades.length) return Object.fromEntries(trades.map(([skill]) => [skill, gameLifeSkillPointsAt(3 + roll(3))]));
  // nobody guesses at magic: it is told of a person or they have none
  const plain = GAME_LIFE_SKILLS.filter((skill) => skill !== "enchanting");
  return { [plain[roll(plain.length)]!]: gameLifeSkillPointsAt(2) };
}

/** Work plays out in real time (the owner, 2027-01-01, as in Kenshi): a game hour of work takes this many real seconds,
 *  so a level-10 skill (150 hours of work) asks some 75 minutes of work on top of the walking, not minutes of clicking. */
export const GAME_WORK_SECONDS_PER_HOUR = 30;
/** Real milliseconds a piece of work of so many game minutes takes: at least two seconds. */
export const gameWorkRealMs = (minutes: number): number =>
  Math.max(2000, Math.round((Math.max(0, minutes) / 60) * GAME_WORK_SECONDS_PER_HOUR * 1000));
