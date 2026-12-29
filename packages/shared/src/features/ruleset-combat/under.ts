import type { RulesetDefinition } from "../../schemas/ruleset.schema.js";
import type { RulesetCombat } from "../../schemas/ruleset.schema.js";
import { rulesetHolderValue } from "./encounter.js";
import type { RulesetCombatAction, RulesetCombatant, RulesetCombatDefend } from "./types.js";

/** The highest total that is a critical hit for this skill, where attacks are rolled at or under it (1.919). */
export function rulesetUnderCritical(combat: RulesetCombat, skill: number): number {
  const under = combat.attackRoll!.under!;
  return (under.criticalBy ?? []).reduce(
    (most, one) => (skill >= one.skill ? Math.max(most, one.upTo) : most),
    under.critical,
  );
}

/** Whether an attack rolled at or under this skill is a critical miss (1.919). */
export function rulesetUnderMishap(combat: RulesetCombat, skill: number, total: number): boolean {
  const rule = combat.attackRoll?.criticalMisses;
  if (!rule) return false;
  return (
    total >= rule.from ||
    (rule.below !== undefined && skill < rule.below.skill && total >= rule.below.from) ||
    (rule.by !== undefined && total >= skill + rule.by)
  );
}

const read = new WeakMap<object, RulesetCombatDefend[]>();

/** What somebody defends with now (1.919): read off the sheet again where the ruleset says `live`, and a hurt
 *  creature's own halved where it says so. */
export function rulesetDefendsNow(definition: RulesetDefinition, target: RulesetCombatant): RulesetCombatDefend[] {
  const kept = target.defends ?? [];
  const combat = definition.combat!;
  const rule = combat.attackRoll?.defend;
  if (target.sheet) {
    if (!rule?.live) return kept;
    // What is written on a sheet goes on a fresh copy of what is live, so one reading serves each.
    const known = read.get(target.sheet.live);
    if (known) return known;
    const now = kept.map((one) => {
      const roll = rule.rolls.find((entry) => entry.id === one.id);
      const value = roll ? rulesetHolderValue(definition, target, roll.value) : undefined;
      return value === undefined ? one : { ...one, dice: Math.max(0, value) };
    });
    read.set(target.sheet.live, now);
    return now;
  }
  const slowed = combat.wounded?.slowed;
  if (!slowed || !rulesetCreatureSlowed(combat, target)) return kept;
  return kept.map((one) =>
    one.id !== undefined && slowed.rolls.includes(one.id) ? { ...one, dice: Math.ceil(one.dice / 2) } : one,
  );
}

/** Whether a creature without a sheet is hurt so badly that it is slowed (1.919). */
export function rulesetCreatureSlowed(combat: RulesetCombat, one: RulesetCombatant): boolean {
  const slowed = combat.wounded?.slowed;
  return !!slowed && !one.sheet && !!one.health && one.health.value < one.health.max * slowed.below;
}

/** What harm of this kind is worth past this target's armor (1.893): the armor there, what gets through it, and
 *  what that is multiplied by, for the place it is aimed at and the weapon's own way through (1.919). */
export function rulesetPastArmor(
  combat: RulesetCombat,
  target: RulesetCombatant,
  type: string,
  harm: number,
  how: { aim?: RulesetCombatAction["aim"]; armorDivisor?: number; armorTimes?: number } = {},
): { value: number; through: number; times: number; dealt: number } {
  const worn = Math.max(0, target.soak?.all ?? 0) + (how.aim?.armor ?? 0);
  const value = Math.floor((worn / (how.armorDivisor ?? 1)) * (how.armorTimes ?? 1));
  const through = Math.max(0, harm - value);
  const own = combat.attackRoll?.wounds?.[type] ?? 1;
  const there = how.aim?.wounds?.[type] ?? how.aim?.wounds?.all;
  const times = there ?? own;
  return { value, through, times, dealt: through > 0 ? Math.max(1, Math.floor(through * times)) : 0 };
}
