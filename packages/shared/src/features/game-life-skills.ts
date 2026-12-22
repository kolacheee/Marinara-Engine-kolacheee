// Life skills (hookup plan, phase 9; the owner 2026-12-22): everyone in the company, active or in reserve, gets
// better at the work they do themselves. Kept with the game by name, never on the library card; they raise no
// character level and no combat stat. No model call.
import type { WorldGatherKind } from "./world/gather.js";

export const GAME_LIFE_SKILLS = Object.freeze([
  "herbalism",
  "mining",
  "woodcutting",
  "fishing",
  "salvaging",
  "cooking",
  "medicine",
  "smithing",
  "woodworking",
  "tinkering",
  "trading",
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
  ore: "mining",
  timber: "woodcutting",
  fish: "fishing",
  salvage: "salvaging",
});

/** The skill a built-in recipe is made with; any other recipe (a ruleset's own) is tinkering until it says. */
const RECIPE_SKILL: Readonly<Record<string, GameLifeSkill>> = {
  remedy: "medicine",
  tonic: "medicine",
  ingot: "smithing",
  planks: "woodworking",
  kit: "tinkering",
  torch: "tinkering",
  cook: "cooking",
};
export function gameRecipeSkill(recipeId: string): GameLifeSkill {
  return Object.hasOwn(RECIPE_SKILL, recipeId) ? RECIPE_SKILL[recipeId]! : "tinkering";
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

const keyOf = (name: string): string => name.normalize("NFKC").trim().toLowerCase();

export function gameLifeSkillBook(meta: Record<string, unknown> | null | undefined): GameLifeSkillBook {
  const raw = meta?.gameLifeSkills;
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  return Object.fromEntries(
    Object.entries(raw).flatMap(([name, skills]) => {
      if (!skills || typeof skills !== "object") return [];
      const points = GAME_LIFE_SKILLS.flatMap((skill) => {
        const value = (skills as Record<string, unknown>)[skill];
        return typeof value === "number" && Number.isFinite(value) && value > 0 ? [[skill, value] as const] : [];
      });
      return points.length ? [[name, Object.fromEntries(points)]] : [];
    }),
  );
}

export function gameLifeSkillsOf(book: GameLifeSkillBook, name: string): GameLifeSkillPoints {
  return Object.hasOwn(book, keyOf(name)) ? book[keyOf(name)]! : {};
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

export interface GameLifeSkillPractice {
  skill: GameLifeSkill;
  minutes: number;
  /** How hard the work is, as the level it suits (1 to 10). */
  difficulty: number;
  /** A reserve at a job learns at half the pace. */
  reserve?: boolean;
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
  const pace = past >= 3 ? 0 : past === 2 ? 0.5 : 1;
  const gained = (Math.max(0, work.minutes) / 10) * pace * (work.reserve ? 0.5 : 1);
  if (!gained || !keyOf(name)) return { book, before, level: before };
  const points = Math.min(
    gameLifeSkillPointsAt(GAME_LIFE_SKILL_MAX),
    Math.round(((had[work.skill] ?? 0) + gained) * 10) / 10,
  );
  return {
    book: { ...book, [keyOf(name)]: { ...had, [work.skill]: points } },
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
