// A made-up ruleset fight, tried out before it starts (fork): the Engine plays both sides a few times with the party's own
// sheets, and the fight takes more or stronger opponents where the party walked through every try, or fewer where it never
// had a chance. Levels and experience alone sized fights wrongly both ways: an experienced trio of vampires won "hard"
// fights in two rounds, and three werewolves could not scratch foes their budget allowed (Sonnet playtests, 2026-12-28).
import {
  rulesetBudgetStandIns,
  rulesetBudgetStronger,
  rulesetBudgetTimes,
  rulesetCombatHealth,
  type GameDifficulty,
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

/** The share of the party's health a won fight should cost at least, by the game's difficulty. The tries play the party less
 *  well than a person does: fights that cost it 15% to 44% there were easy in play (playtests, 2026-12-28). */
const TOO_EASY: Record<GameDifficulty, number> = { casual: 0.1, normal: 0.25, hard: 0.35, brutal: 0.45 };
/** The share of tries a party should win at least. */
const TOO_HARD: Record<GameDifficulty, number> = { casual: 0.4, normal: 0.2, hard: 0.15, brutal: 0.08 };
/** Fewer rounds than this on average is a short fight. */
const SHORT_ROUNDS = 2.5;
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
  (seen.every((one) => one.won && one.lost < TOO_EASY.casual) || seen.every((one) => !one.won && one.dealt < 0.4));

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

/** Won every time at too little cost. A fight over in a round or two needs to cost far more, for it asks for hardly
 *  a decision: three vampires won all six tries of one in 1.8 rounds for a fifth of their health (playtest, 2026-12-28). */
export const rehearsedTooEasy = (seen: RulesetRehearsal, difficulty: GameDifficulty) =>
  seen.won === 1 && seen.lost < TOO_EASY[difficulty] * (seen.rounds < SHORT_ROUNDS ? 1.8 : 1);
/** Lost nearly always, and not for want of a few more blows. */
export const rehearsedTooHard = (seen: RulesetRehearsal, difficulty: GameDifficulty) =>
  seen.won < TOO_HARD[difficulty] && seen.dealt < 0.75;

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
): { enemies: T[]; lines: string[] } {
  const at = rulesetBudgetTimes(budget, times);
  const lesser = rulesetBudgetStandIns(definition, bestiary, told, at);
  if (lesser.lines.length) return { enemies: lesser.enemies as T[], lines: lesser.lines };
  return rulesetBudgetStronger(definition, bestiary, told, at);
}

/**
 * Finds the opponents that suit this party, starting from those the budget chose. `measure` tries a set of opponents at a
 * share of the budget. More or stronger ones come a step at a time while every try is won unhurt, and are taken back once
 * the party would lose; fewer or lesser ones come while the party has no chance, if the ruleset has any.
 */
export async function rulesetFittedEnemies<T extends { name: string; creature?: string; tier?: string }>(
  difficulty: GameDifficulty,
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
  const easy = rehearsedTooEasy(opening, difficulty);
  if (!easy && !rehearsedTooHard(opening, difficulty)) return { ...kept, seen };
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
      if (now.won < Math.max(0.5, TOO_HARD[difficulty])) break;
      kept = { ...next, times };
      if (!rehearsedTooEasy(now, difficulty)) break;
    } else {
      if (now.won < opening.won) continue;
      // A party with some chance keeps the hard fight over one it would walk through.
      if (opening.won > 0 && rehearsedTooEasy(now, difficulty)) break;
      kept = { ...next, times };
      if (!rehearsedTooHard(now, difficulty)) break;
    }
  }
  return { ...kept, seen };
}
