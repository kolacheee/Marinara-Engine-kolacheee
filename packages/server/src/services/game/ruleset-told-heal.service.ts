// A healing spell cast in the story, outside a fight: its use paid the slot, and the Game Master then wrote a number of
// its own for what it gave back. The sheet knows what the spell heals, with whatever its caster adds to it (a life
// cleric's bonus), by the same reading a fight uses, so the Engine rolls it.
import {
  applyRulesetCombatChoice,
  createRulesetEncounter,
  type RulesetCatalogEntriesById,
  type RulesetDefinition,
  type RulesetLiveState,
  type RulesetSheetBuild,
  type RulesetSheetItem,
  rulesetCombatOptions,
} from "@marinara-engine/shared";
import { logger } from "../../lib/logger.js";

export interface ToldHealer {
  name: string;
  build: RulesetSheetBuild;
  items?: ReadonlyArray<RulesetSheetItem>;
  /** As it was before the use was paid. */
  live?: RulesetLiveState;
}

/** Rolls that decide whether anybody is healed at all: those are the story's to make. */
const DECIDES = new Set<string>([
  "actionCheck",
  "attack",
  "chance",
  "contest",
  "flatCheck",
  "outcome",
  "refused",
  "save",
  "wasted",
  "window",
]);

const same = (one: string, other: string) => one.trim().toLowerCase() === other.trim().toLowerCase();

/**
 * What an ability gives back to one it heals, and how many it can heal at once. Null for one that heals nobody, for one
 * whose healing hangs on a roll the story makes itself, and where the pool it was paid from is not one it can be paid from.
 */
export function rulesetToldHeal(
  definition: RulesetDefinition,
  catalogs: RulesetCatalogEntriesById,
  healer: ToldHealer,
  target: ToldHealer,
  use: { name: string; pools: readonly string[] },
  roll: (sides: number) => number,
): { amount: number; most: number } | null {
  if (!definition.combat) return null;
  const self = same(healer.name, target.name);
  try {
    const side = "party" as const;
    const encounter = createRulesetEncounter({
      definition,
      seed: 1,
      // Who goes first does not matter, and nothing but the healing is thrown for real.
      roller: () => 1,
      combatants: [healer, ...(self ? [] : [target])].map((one, index) => ({
        id: index ? "target" : "healer",
        name: one.name,
        side,
        build: one.build,
        catalogs,
        ...(one.live ? { live: one.live } : {}),
        ...(one.items ? { items: [...one.items] } : {}),
      })),
    });
    const now = { ...encounter, turn: Math.max(0, encounter.order.indexOf("healer")) };
    const to = self ? "healer" : "target";
    // Of one with several ways to use it (one to three actions), the one that heals most: nobody hurries after a fight.
    let best: { amount: number; most: number } | null = null;
    for (const option of rulesetCombatOptions(definition, now, "healer")) {
      const action = now.combatants.find(({ id }) => id === "healer")!.actions.find(({ id }) => id === option.id);
      // (how many points of a pool go into it is the player's choice, and the story has said it)
      if (!action || option.amount || !same(action.label, use.name)) continue;
      const own = [option.cost ?? []].flat().map(({ pool }) => pool);
      const over = own.some((pool) => use.pools.includes(pool))
        ? undefined
        : option.payWith?.find((pool) => use.pools.includes(pool));
      if (own.length && !over && !own.some((pool) => use.pools.includes(pool))) continue;
      const { events } = applyRulesetCombatChoice(
        definition,
        now,
        { actorId: "healer", optionId: option.id, targetIds: [to], ...(over ? { payWith: over } : {}) },
        roll,
      );
      const healed = events.flatMap((event) => (event.type === "heal" && event.targetId === to ? [event.amount] : []));
      if (!healed.length || events.some(({ type }) => DECIDES.has(type))) continue;
      const amount = healed.reduce((sum, one) => sum + one, 0);
      if (!best || amount > best.amount)
        best = { amount, most: (over && option.targetsWith?.[over]) || option.targets.count };
    }
    return best;
  } catch (error) {
    logger.warn(error, "[game/ruleset] What %s heals could not be read off the sheet", use.name);
    return null;
  }
}
