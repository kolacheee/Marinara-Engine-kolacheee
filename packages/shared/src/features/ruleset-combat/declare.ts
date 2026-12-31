import type { RulesetDefinition } from "../../schemas/ruleset.schema.js";
import {
  refreshRulesetBudgets,
  refreshRulesetMovement,
  rulesetCombatant,
  rulesetConditionEconomy,
} from "./encounter.js";
import { refreshSpendLimits } from "./options.js";
import { copyRulesetCombatant, copyRulesetEncounter } from "./state-copy.js";
import type { RulesetCombatant, RulesetEncounterState } from "./types.js";

/**
 * The fight as it will stand when `actorId`'s turn of this round comes, so their menu can be read and their
 * action chosen before anybody acts (`combat.initiative.declares`, 1.896). A copy: nothing done to it changes
 * the fight. `so` is the actor after what they have already declared for the same turn.
 */
export function rulesetDeclaringEncounter(
  definition: RulesetDefinition,
  state: RulesetEncounterState,
  actorId: string,
  so?: RulesetCombatant,
): RulesetEncounterState {
  const copy = copyRulesetEncounter(state);
  delete copy.window;
  const actor = rulesetCombatant(copy, actorId);
  const place = copy.order.indexOf(actorId, copy.turn) >= 0 ? copy.order.indexOf(actorId, copy.turn) : copy.turn;
  if (!actor || !definition.combat) return copy;
  // The first of the round has begun their turn already.
  const begun = place === copy.turn;
  copy.turn = place;
  if (so) {
    // What was declared has spent budgets and pools; an action the player described since is newer than that.
    copy.combatants = copy.combatants.map((one) =>
      one.id === actorId ? { ...copyRulesetCombatant(so), actions: one.actions, x: one.x, y: one.y } : one,
    );
    return copy;
  }
  if (begun) return copy;
  actor.flags = {};
  // What they spent last turn is no part of this one ("0 left this turn" stood there in a new round, and their powers were
  // gone from the menu: Sonnet V20 playtest, 2026-12-27).
  refreshSpendLimits(actor, "turn");
  refreshRulesetMovement(definition, definition.combat, actor, copy);
  refreshRulesetBudgets(
    definition.combat,
    actor.budgets,
    "turn",
    rulesetConditionEconomy(definition, definition.combat, actor, copy).budgets,
  );
  return copy;
}
