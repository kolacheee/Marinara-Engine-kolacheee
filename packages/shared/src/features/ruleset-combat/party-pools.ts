// A pool of the party's own, paid from in a fight (1.950). The sheet's pool that names it holds what this fighter may
// spend of it: no more than the party has. What is spent of it comes off the party's, and goes where that one gives it.
import {
  rulesetPartyDefinition,
  type RulesetDefinition,
  type RulesetSheetBuild,
} from "../../schemas/ruleset.schema.js";
import { applyRulesetSheetOp, readRulesetLive, type RulesetLiveState } from "../rulesets/live-state.js";
import { writeRulesetSheet } from "./encounter.js";
import type { RulesetCombatant } from "./types.js";

/**
 * Squares the fighters' share of the party's pools with the party sheet, and gives that sheet's live state after it.
 * As a fight opens, everybody holds what the party can pay for. After a step, what is missing was spent.
 */
export function settleRulesetPartyPools(
  definition: RulesetDefinition,
  combatants: readonly RulesetCombatant[],
  partyBuild: RulesetSheetBuild,
  partyLive: RulesetLiveState | undefined,
  opening = false,
): RulesetLiveState | undefined {
  const party = rulesetPartyDefinition(definition);
  const shared = definition.sheet.live.pools.filter((pool) => pool.party !== undefined);
  if (!party || !shared.length) return partyLive;
  const fighters = combatants.filter((one) => one.side === "party" && one.sheet);
  const has = (live: RulesetLiveState | undefined, id: string) =>
    readRulesetLive(party, partyBuild, live).pools.find((entry) => !entry.listId && entry.key === id)?.value ?? 0;
  const holds = (one: RulesetCombatant, id: string) =>
    readRulesetLive(definition, one.sheet!.build, one.sheet!.live, one.sheet!.items).pools.find(
      (entry) => !entry.listId && entry.key === id,
    );
  let live = partyLive;
  for (const pool of shared) {
    const before = has(live, pool.party!);
    const missing = opening
      ? 0
      : fighters.reduce((sum, one) => {
          const own = holds(one, pool.id);
          return own ? sum + Math.max(0, Math.min(own.max, before) - own.value) : sum;
        }, 0);
    const amount = Math.min(before, missing);
    if (amount > 0) {
      const spent = applyRulesetSheetOp(party, partyBuild, live, { op: "spend", pool: pool.party!, amount });
      if (spent.ok) live = spent.live;
    }
    const left = has(live, pool.party!);
    for (const one of fighters) {
      const own = holds(one, pool.id);
      const by = own ? Math.min(own.max, left) - own.value : 0;
      if (by)
        writeRulesetSheet(
          definition,
          one,
          by > 0 ? { op: "restore", pool: pool.id, amount: by } : { op: "spend", pool: pool.id, amount: -by },
        );
    }
  }
  return live;
}
