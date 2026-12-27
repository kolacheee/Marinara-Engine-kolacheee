// "Do something else": what a player describes in a fight, made into one action of the ruleset's own for that fighter.
// A model says which check it takes and which of the ruleset's conditions it could leave; everything it says is held
// against what the ruleset has, and how much it may do is bounded here, so no idea is worth more than a good blow.
import type { RulesetDefinition } from "../../schemas/ruleset.schema.js";
import { rulesetAverageDamage } from "./dice.js";
import type { RulesetCombatAction, RulesetCombatant, RulesetEncounterState } from "./types.js";

/** What every such action's id starts with: a fighter has one at a time. */
export const RULESET_IDEA_ID = "idea:";

/** The pieces an idea can be made of in this fight, by id and name, for whoever puts it together. */
export interface RulesetIdeaParts {
  /** Checks both sides can roll. Empty where the ruleset's fights have none: an idea is then a blow made differently. */
  checks: Array<{ id: string; label: string; value: number }>;
  /** Conditions it could leave on somebody for a round or two. */
  conditions: Array<{ id: string; label: string }>;
  /** The fighter's own blows, for an idea done with a weapon. */
  attacks: Array<{ id: string; label: string }>;
  /** Friends who can be helped now: bleeding out, or hampered by one of `conditions`. */
  friends: Array<{ name: string; dying?: true; conditions?: string[] }>;
}

/** Furthest an idea reaches that is no weapon's shot, in cells: a shout, something thrown. */
const FAR = 6;

/** Whether a condition is something a trick may do: it hampers, and does not take somebody out of the fight. */
const hampers = (entry: { effects?: readonly string[]; modifiers?: ReadonlyArray<{ flat?: number }> }) =>
  !entry.effects?.some((one) => ["cannot-act", "cannot-harm", "resist-all", "cannot-heal"].includes(one)) &&
  ((entry.modifiers ?? []).some((one) => (one.flat ?? 0) < 0) ||
    (entry.effects ?? []).some((one) =>
      [
        "own-attacks-disadvantage",
        "attacks-against-advantage",
        "own-checks-disadvantage",
        "own-saves-disadvantage",
        "speed-zero",
        "half-move-to-stand",
        "cannot-react",
        "cannot-approach-source",
      ].includes(one),
    ));

const blows = (actor: RulesetCombatant) =>
  actor.actions.filter(
    (one) =>
      one.kind === "attack" &&
      one.damage &&
      one.targets.side === "enemy" &&
      !one.area &&
      !one.sequence &&
      !one.uses &&
      !one.use &&
      !one.id.startsWith(RULESET_IDEA_ID),
  );

export function rulesetIdeaParts(
  definition: RulesetDefinition,
  actor: RulesetCombatant,
  state?: RulesetEncounterState,
): RulesetIdeaParts {
  const combat = definition.combat;
  if (!combat) return { checks: [], conditions: [], attacks: [], friends: [] };
  const names = new Map(definition.sheet.live.conditions.map((one) => [one.id, one.label]));
  const conditions = (combat.conditions ?? [])
    .filter((one) => hampers(one as Parameters<typeof hampers>[0]) && !(one as { value?: unknown }).value)
    .map((one) => ({ id: one.condition, label: names.get(one.condition) ?? one.condition }));
  const known = new Set(conditions.map((one) => one.id));
  const friends = (state?.combatants ?? []).flatMap((one) => {
    if (one.id === actor.id || one.side !== actor.side || one.defeated || one.object) return [];
    const dying = !!one.dying && !one.stable;
    const held = [...new Set(one.tracked.map((each) => each.condition))].filter((each) => known.has(each));
    if (!dying && !held.length) return [];
    return [
      { name: one.name, ...(dying ? { dying: true as const } : {}), ...(held.length ? { conditions: held } : {}) },
    ];
  });
  return {
    checks: actor.checks
      ? (combat.checks ?? []).map((one) => ({ id: one.id, label: one.label, value: actor.checks![one.id] ?? 0 }))
      : [],
    conditions,
    attacks: blows(actor).map((one) => ({ id: one.id, label: one.label })),
    friends,
  };
}

/** What a model made of the player's words. Unknown ids are dropped, numbers are held to what is allowed. */
export interface RulesetIdeaAnswer {
  label?: unknown;
  /** The check the fighter rolls, and the one the target may answer with. */
  attacker?: unknown;
  defender?: unknown;
  /** One of the fighter's own blows, where it is done with a weapon. */
  attack?: unknown;
  condition?: unknown;
  rounds?: unknown;
  harm?: unknown;
  push?: unknown;
  reach?: unknown;
  /** True where it is meant to drive the target off for good. */
  scare?: unknown;
  /** For a friend instead of against an enemy: "steady", or the condition it frees them of. */
  help?: unknown;
}

const list = (value: unknown): string[] =>
  (Array.isArray(value) ? value : [value]).filter((one): one is string => typeof one === "string");

/** The action an idea becomes, or null where nothing of it is left that the ruleset could play. */
export function rulesetIdeaAction(
  definition: RulesetDefinition,
  actor: RulesetCombatant,
  answer: RulesetIdeaAnswer,
  id: string,
): RulesetCombatAction | null {
  const parts = rulesetIdeaParts(definition, actor);
  const label = typeof answer.label === "string" ? answer.label.trim().replace(/\s+/gu, " ").slice(0, 60) : "";
  if (!label) return null;
  const own = blows(actor);
  const best = [...own].sort((a, b) => rulesetAverageDamage(b.damage!) - rulesetAverageDamage(a.damage!))[0];
  const named = own.find((one) => one.id === answer.attack) ?? best;
  const checks = (value: unknown) =>
    list(value)
      .filter((one) => parts.checks.some((each) => each.id === one))
      .slice(0, 2);
  const condition = parts.conditions.find((one) => one.id === answer.condition)?.id;
  const rounds = Math.max(1, Math.min(2, Math.round(Number(answer.rounds) || 1)));
  // Fear and words wound nobody.
  const harm =
    answer.scare === true ? "none" : answer.harm === "solid" ? "solid" : answer.harm === "light" ? "light" : "none";
  const push = Math.max(0, Math.min(2, Math.round(Number(answer.push) || 0)));
  const far = answer.reach === "far";
  const uses = { per: "encounter" as const, count: 1 };
  const contests = definition.combat!.contests ?? [];
  const main = best?.budget ?? contests[0]?.budget ?? definition.combat!.economy.budgets[0]!.id;
  if (typeof answer.help === "string") {
    // Help for a friend beside them takes their main action: steadied as the ruleset's own way to do it says, where it
    // has one, and freed of one thing that hampers.
    if (answer.help === "steady") {
      const tends = actor.actions.find((one) => one.contest?.targetDying && one.contest.stabilizes);
      if (tends) return { ...structuredClone(tends), id, label, uses };
      if (!definition.combat!.dying) return null;
      return {
        id,
        kind: "ability",
        label,
        budget: main,
        targets: { side: "ally", count: 1 },
        stabilizes: true,
        reach: 1,
        uses,
      };
    }
    if (!parts.conditions.some((one) => one.id === answer.help)) return null;
    return {
      id,
      kind: "ability",
      label,
      budget: main,
      targets: { side: "ally", count: 1 },
      ends: { conditions: [answer.help], count: 1 },
      reach: 1,
      uses,
    };
  }
  const [attacker, defender] = [checks(answer.attacker), checks(answer.defender)];
  // Done with a weapon of theirs (a braced shot, a low cut), it is that weapon's blow, with its own reach and odds.
  const swung = own.some((one) => one.id === answer.attack) && !push && !answer.scare;
  if (attacker.length && defender.length && !swung) {
    if (!condition && harm === "none" && !push && !answer.scare) return null;
    // Harm is what a blow of theirs does without what they add to it, or half of that; beside a condition always half.
    const dice = best?.damage;
    const whole = harm === "solid" && !condition;
    const dealt =
      harm === "none"
        ? undefined
        : whole && dice && dice.count > 0
          ? { dice: `${dice.count}d${dice.sides}` }
          : { flat: Math.max(1, Math.round((dice ? rulesetAverageDamage(dice) : 2) / 2)) };
    return {
      id,
      kind: "contest",
      label,
      budget: main,
      targets: { side: "enemy", count: 1 },
      ...(far ? { reach: FAR } : {}),
      contest: {
        id,
        attacker,
        defender,
        ties: "defender",
        ...(condition ? { applies: [{ condition, rounds }] } : {}),
        ...(push ? { push } : {}),
        ...(answer.scare === true ? { routs: true as const } : {}),
        ...(dealt ? { damage: { ...dealt, ...(best?.damage?.type ? { type: best.damage.type } : {}) } } : {}),
      },
      uses,
    };
  }
  // A blow of their own: as it always lands, or harder to land where it leaves something behind.
  if (!named || (!condition && !swung)) return null;
  const { strikes: _strikes, ...blow } = structuredClone(named);
  // A shout or a trick leaves its mark and hurts nobody: a roar wounded its target (Sonnet V20 playtest, 2026-12-27).
  if (condition && answer.harm === "none") {
    delete blow.damage;
  }
  return {
    ...blow,
    id,
    label,
    ...(condition
      ? {
          ...(blow.toHit !== undefined ? { toHit: Math.max(0, blow.toHit - 2) } : {}),
          applies: [{ condition, duration: { rounds } }],
        }
      : {}),
    uses,
  };
}

/** Puts an idea on a fighter's list in place of the last one. */
export function rulesetTakeIdea(
  state: RulesetEncounterState,
  actorId: string,
  make: (actor: RulesetCombatant, id: string) => RulesetCombatAction | null,
): RulesetCombatAction | null {
  const actor = state.combatants.find((one) => one.id === actorId);
  if (!actor) return null;
  const before = actor.actions.filter((one) => one.id.startsWith(RULESET_IDEA_ID));
  const last = Math.max(0, ...before.map((one) => Number(one.id.slice(RULESET_IDEA_ID.length)) || 0));
  const action = make(actor, `${RULESET_IDEA_ID}${last + 1}`);
  if (!action) return null;
  for (const one of before) delete actor.uses[one.id];
  actor.actions = [...actor.actions.filter((one) => !before.includes(one)), action];
  actor.uses[action.id] = 1;
  return action;
}
