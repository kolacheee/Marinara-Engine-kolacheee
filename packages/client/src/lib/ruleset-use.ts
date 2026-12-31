import {
  planRulesetUse,
  readRulesetLive,
  type RulesetCatalogEntriesById,
  type RulesetDefinition,
  type RulesetSheetBuild,
} from "@marinara-engine/shared";

/** The pool a power's price comes out of that holds too little for it, so that its use would be refused. */
export function rulesetUseShortOf(
  definition: RulesetDefinition,
  build: RulesetSheetBuild,
  live: unknown,
  catalogs: RulesetCatalogEntriesById,
  name: string,
): string | undefined {
  const plan = planRulesetUse(definition, build, live, catalogs, { op: "use", name });
  if (!plan.ok) return undefined;
  const pools = readRulesetLive(definition, build, live).pools;
  const asked = new Map<string, number>();
  for (const { op, label } of plan.steps) {
    if (op.op !== "spend") continue;
    const amount = (asked.get(op.pool) ?? 0) + op.amount;
    asked.set(op.pool, amount);
    if ((pools.find(({ key }) => key === op.pool)?.value ?? 0) >= amount) continue;
    // (a slot of a higher level pays as well, where the player says so)
    const declared = definition.sheet.live.pools.find(({ id }) => id === op.pool);
    const others = definition.sheet.live.pools.filter(
      (pool) => declared?.group && (pool.group === declared.group || pool.pays?.includes(declared.group)),
    );
    if (others.some(({ id }) => (pools.find(({ key }) => key === id)?.value ?? 0) >= op.amount)) continue;
    return declared?.label ?? label;
  }
  return undefined;
}
