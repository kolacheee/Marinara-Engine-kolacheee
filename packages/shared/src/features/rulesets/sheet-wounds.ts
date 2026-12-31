import type { RulesetDefinition, RulesetSheetBuild } from "../../schemas/ruleset.schema.js";
import { applyRulesetSheetOp, readRulesetLive, rulesetStateDefault, type RulesetSheetOp } from "./live-state.js";

/**
 * What a blow told in the story, outside any fight, leaves on the sheet where the ruleset's fights keep health in one
 * pool and say what a grave blow and an empty pool do (Choose Your Action's `health`): the wound, the fall and the state
 * they are in, and what ends once they have health again. Whether a grave blow also knocks them out is a roll, which the
 * Game Master asks for; nobody dies of it here. (Call of Cthulhu playtest N35, 2026-12-31: at 0 Hit Points after losing
 * more than half of them, the sheet still read "Healthy".)
 */
export function settleRulesetSheetWounds<Live>(
  definition: RulesetDefinition,
  build: RulesetSheetBuild,
  before: unknown,
  after: Live,
  op: RulesetSheetOp,
  items?: Parameters<typeof readRulesetLive>[3],
): { live: Live; said: string[] } {
  const health = definition.cya?.health;
  const none = { live: after, said: [] };
  if (health?.how !== "pool") return none;
  const read = (live: unknown) => readRulesetLive(definition, build, live, items);
  const poolOf = (live: unknown) => read(live).pools.find((pool) => !pool.listId && pool.key === health.pool);
  const [was, now] = [poolOf(before), poolOf(after)];
  if (!was || !now || was.value === now.value) return none;
  const held = (id: string) => read(live).conditions.some((one) => one.id === id && one.active);
  let live: Live = after;
  const said: string[] = [];
  if (health.dead?.some(held)) return none;
  const put = (next: RulesetSheetOp) => {
    const done = applyRulesetSheetOp(definition, build, live, next, undefined, items);
    if (!done.ok) return false;
    live = done.live as Live;
    return true;
  };
  const sheet = definition.sheet.live;
  const condition = (id: string, active: boolean) => {
    const declared = sheet.conditions.find((one) => one.id === id);
    if (declared && held(id) !== active && put({ op: "condition", condition: id, active }))
      said.push(active ? declared.label : `${declared.label} ended`);
  };
  const states = (values: Record<string, string> | undefined) => {
    for (const [state, value] of Object.entries(values ?? {})) put({ op: "state", state, value });
  };
  const { major, zero } = health;
  const worst = health.zeroMajor ?? zero;
  const wounded = () => !!major?.conditions?.some((id) => sheet.conditions.some((one) => one.id === id) && held(id));
  if (now.value < was.value) {
    const lost = op.op === "damage" ? Math.max(op.amount, was.value - now.value) : was.value - now.value;
    if (major && op.op === "damage" && lost >= now.max * major.part) {
      for (const id of major.conditions ?? []) condition(id, true);
      if (now.value > 0) states(major.states);
    }
    if (now.value <= 0) {
      const fall = wounded() ? worst : zero;
      for (const id of fall.conditions ?? []) condition(id, true);
      states(fall.states);
    }
  } else if (was.value <= 0 && now.value > 0) {
    for (const id of new Set([...(zero.conditions ?? []), ...(worst.conditions ?? [])])) condition(id, false);
    for (const id of new Set([zero, worst].flatMap((one) => Object.keys(one.states ?? {})))) {
      const declared = sheet.states.find((one) => one.id === id);
      const value = (wounded() && major?.states?.[id]) || (declared && rulesetStateDefault(declared));
      if (value) put({ op: "state", state: id, value });
    }
  }
  return { live, said };
}
