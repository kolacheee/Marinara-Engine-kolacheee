// A made-up ruleset fight, tried out before it starts (fork): the Engine plays both sides a few times with the party's own
// sheets, and the fight takes more or stronger opponents where the party walked through every try, or fewer where it never
// had a chance. Levels and experience alone sized fights wrongly both ways: an experienced trio of vampires won "hard"
// fights in two rounds, and three werewolves could not scratch foes their budget allowed (Sonnet playtests, 2026-12-28).
import {
  rulesetBudgetStandIns,
  rulesetBudgetStronger,
  rulesetBudgetTimes,
  rulesetCombatHealth,
  type RulesetCatalogEntriesById,
  type RulesetDefinition,
  type RulesetEncounterBudget,
} from "@marinara-engine/shared";
import type { CombatDirectorState } from "./combat-director.service.js";
import { commandRulesetCombatDirector, rulesetDeclareTurns } from "./ruleset-combat-director.service.js";

/** What some tries of one fight came to. */
export interface RulesetRehearsal {
  tries: number;
  /** Shares from 0 to 1: tries won, the party's health gone by the end, and the opponents' health gone. */
  won: number;
  lost: number;
  dealt: number;
  rounds: number;
}

// The tries only catch a fight that is completely lopsided: beginners against an endgame monster, or the reverse. How
// hard a fight is belongs to the game's difficulty and to the Game Master, and losing one is no fault (the owner, 2026-12-28).
/** Won every time for less of the party's health than this, a fight is no fight. */
const SCRATCHED = 0.1;
/** So is one over within two rounds that cost less than this. */
const AT_ONCE = { rounds: 2.05, lost: 0.15 };
/** Lost every time with less of the opponents' health gone than this, it is hopeless. */
const HARDLY_TOUCHED = 0.25;
const TRIES = 6;
const FEWEST_TRIES = 2;
const MOST_ROUNDS = 12;
const MOST_COMMANDS = 600;

/** One try, played out by the Engine on both sides. Null when it could not be played. */
async function tryFight(definition: RulesetDefinition, state: CombatDirectorState, until: number) {
  const fight = state.rulesetFight;
  const combat = definition.combat;
  if (!fight || !combat) return null;
  fight.bosses = [];
  fight.rehearsal = true;
  for (const one of fight.encounter.combatants) if (one.side === "party") fight.controllers[one.id] = "ai";
  const health = (side: "party" | "enemy") => {
    const own = state.rulesetFight!.encounter.combatants.filter((one) => one.side === side && !one.object);
    const share = own.map((one) => {
      const now = rulesetCombatHealth(definition, combat, one);
      return one.down || one.defeated ? 0 : Math.max(0, Math.min(1, now.value / Math.max(1, now.max)));
    });
    return share.reduce((sum, one) => sum + one, 0) / Math.max(1, share.length);
  };
  const [party, enemies] = [health("party"), health("enemy")];
  rulesetDeclareTurns(definition, state, fight);
  let cut = false;
  for (let n = 0; !state.outcome && n < MOST_COMMANDS && state.rulesetFight!.encounter.round <= MOST_ROUNDS; n++) {
    const done = commandRulesetCombatDirector(definition, state, { type: "continue" });
    if (!done.ok) return null;
    // A long fight cut short still says who was winning it.
    if (performance.now() > until) {
      cut = true;
      break;
    }
    // The server answers everybody else between two turns.
    await new Promise((resolve) => setImmediate(resolve));
  }
  const rounds = state.rulesetFight!.encounter.round;
  if (cut && rounds < 3) return null;
  const [lost, dealt] = [party - health("party"), enemies - health("enemy")];
  return { won: state.outcome === "victory" || (cut && dealt > lost) ? 1 : 0, lost, dealt, rounds };
}

/** Whether the first tries already say it all: won all but unhurt, or lost with the opponents hardly touched. */
const rehearsalSettled = (seen: ReadonlyArray<{ won: number; lost: number; dealt: number }>) =>
  seen.length >= FEWEST_TRIES &&
  (seen.every((one) => one.won && one.lost < SCRATCHED / 2) ||
    seen.every((one) => !one.won && one.dealt < HARDLY_TOUCHED / 2));

/** Several tries of the same fight, each made anew by `make`, within `ms`. Null with too few to go by. */
export async function rehearseRulesetFight(
  definition: RulesetDefinition,
  make: () => CombatDirectorState | null,
  ms: number,
): Promise<RulesetRehearsal | null> {
  const until = performance.now() + ms;
  const seen: Array<NonNullable<Awaited<ReturnType<typeof tryFight>>>> = [];
  for (let n = 0; n < TRIES && performance.now() < until; n++) {
    const state = make();
    const one = state ? await tryFight(definition, state, until) : null;
    if (!one) break;
    seen.push(one);
    if (rehearsalSettled(seen)) break;
  }
  if (seen.length < FEWEST_TRIES) return null;
  const mean = (read: (one: (typeof seen)[number]) => number) =>
    seen.reduce((sum, one) => sum + read(one), 0) / seen.length;
  return {
    tries: seen.length,
    won: mean((one) => one.won),
    lost: mean((one) => one.lost),
    dealt: mean((one) => one.dealt),
    rounds: mean((one) => one.rounds),
  };
}

/** Won every time without a real fight. */
export const rehearsedTooEasy = (seen: RulesetRehearsal) =>
  seen.won === 1 && (seen.lost < SCRATCHED || (seen.rounds < AT_ONCE.rounds && seen.lost < AT_ONCE.lost));
/** Lost every time with the opponents hardly touched. */
export const rehearsedTooHard = (seen: RulesetRehearsal) => seen.won === 0 && seen.dealt < HARDLY_TOUCHED;

/** A fight's opponents at a share of the party's budget: the lesser or fewer of `rulesetBudgetStandIns`, else the stronger or
 *  more of `rulesetBudgetStronger`. */
export function rulesetEnemiesAt<
  T extends { id: string; name: string; creature?: string; tier?: string; boss?: unknown; creatureType?: string },
>(
  definition: RulesetDefinition,
  bestiary: RulesetCatalogEntriesById,
  told: readonly T[],
  budget: RulesetEncounterBudget,
  times: number,
  /** The party comes hurt: nobody is made stronger for it. */
  hurt = false,
): { enemies: T[]; lines: string[] } {
  const at = rulesetBudgetTimes(budget, times);
  const lesser = rulesetBudgetStandIns(definition, bestiary, told, at);
  if (lesser.lines.length) return { enemies: lesser.enemies as T[], lines: lesser.lines };
  return hurt ? { enemies: [...told], lines: [] } : rulesetBudgetStronger(definition, bestiary, told, at);
}

/**
 * Keeps the opponents the budget chose, unless the fight is completely lopsided. `measure` tries a set of opponents at a
 * share of the budget. More or stronger ones come a step at a time until it is a fight, never past what no try wins; fewer
 * or lesser ones come until the party can hurt them.
 */
export async function rulesetFittedEnemies<T extends { name: string; creature?: string; tier?: string }>(
  first: { enemies: T[]; lines: string[] },
  at: (times: number) => { enemies: T[]; lines: string[] },
  measure: (enemies: T[], times: number) => Promise<RulesetRehearsal | null>,
): Promise<{ enemies: T[]; lines: string[]; times: number; seen: RulesetRehearsal[] }> {
  const said = (enemies: readonly T[]) =>
    JSON.stringify(enemies.map((one) => [one.name, one.creature ?? "", one.tier ?? ""]));
  let kept = { ...first, times: 1 };
  const opening = await measure(first.enemies, 1);
  const seen = opening ? [opening] : [];
  if (!opening) return { ...kept, seen };
  const easy = rehearsedTooEasy(opening);
  if (!easy && !rehearsedTooHard(opening)) return { ...kept, seen };
  // Opponents of no creature are raised and brought down as the fight is built, so each share of the budget is another fight.
  const built = first.enemies.some((one) => !one.creature);
  const tried = new Set([said(first.enemies)]);
  for (const times of easy ? [1.35, 1.8, 2.4] : [0.75, 0.55, 0.4]) {
    const next = at(times);
    if (!built && tried.has(said(next.enemies))) continue;
    tried.add(said(next.enemies));
    const now = await measure(next.enemies, times);
    if (!now) break;
    seen.push(now);
    if (easy) {
      if (now.won === 0) break;
      kept = { ...next, times };
      if (!rehearsedTooEasy(now)) break;
    } else {
      kept = { ...next, times };
      if (!rehearsedTooHard(now)) break;
    }
  }
  return { ...kept, seen };
}
