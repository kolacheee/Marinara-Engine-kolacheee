// The entries a ruleset gives every sheet (`combat.abilities[].always`, 1.898), in a fight and in the story: a werewolf
// asked to change shape outside a fight had no such power on their sheet (Sonnet Werewolf playtest N45, 2026-12-31).
import {
  rowsFromCatalogEntry,
  rulesetRowEntryRef,
  type RulesetCatalogEntriesById,
  type RulesetCatalogEntry,
  type RulesetDefinition,
  type RulesetSheetBuild,
} from "../../schemas/ruleset.schema.js";
import { evaluateRulesetSheetLive } from "./live-state.js";
import { resolveRulesetValueRef } from "./sheet-math.js";

/**
 * A sheet with a row for each entry the ruleset gives it, so what one costs is paid as any row's is. The character's own
 * sheet is not changed.
 */
export function rulesetSheetWithAlways(
  definition: RulesetDefinition,
  build: RulesetSheetBuild,
  catalogs: RulesetCatalogEntriesById,
  /** Only the entries this holds for. */
  only?: (entry: RulesetCatalogEntry) => boolean,
): { build: RulesetSheetBuild; catalogs: RulesetCatalogEntriesById } {
  const sources = (definition.combat?.abilities ?? []).filter((source) => source.always);
  if (!sources.length) return { build, catalogs };
  const evaluated = evaluateRulesetSheetLive(definition, build, {});
  const lists = { ...build.lists };
  const read = { ...catalogs };
  for (const source of sources) {
    const own = Array.isArray(lists[source.list]) ? (lists[source.list] as Array<Record<string, unknown>>) : [];
    const held = new Set(own.map((row) => rulesetRowEntryRef(row)));
    const added = source.always!.flatMap(({ entry: ref, who }) => {
      if (held.has(ref) || (who && resolveRulesetValueRef(definition, build, who, evaluated) <= 0)) return [];
      const [catalogId, entryId] = ref.split("/") as [string, string];
      // (a screen has the definition without its catalogs' entries, and reads those by themselves)
      const entry = (
        definition.catalogs?.find((catalog) => catalog.id === catalogId)?.entries ?? catalogs[catalogId]
      )?.find((one) => one.id === entryId);
      if (!entry || (only && !only(entry))) return [];
      if (!read[catalogId]?.some((one) => one.id === entryId)) read[catalogId] = [...(read[catalogId] ?? []), entry];
      return rowsFromCatalogEntry(catalogId, entry).flatMap((one) => (one.list === source.list ? [one.row] : []));
    });
    if (added.length) lists[source.list] = [...own, ...added] as (typeof lists)[string];
  }
  return { build: { ...build, lists }, catalogs: read };
}

/**
 * The shape an entry puts its user in: a condition only one of a group can be on, which they end whenever they like. The
 * story keeps it on the sheet until then.
 */
export function rulesetShapeOf(definition: RulesetDefinition, entry: RulesetCatalogEntry | undefined): string | null {
  const { mechanics } = entry ?? {};
  if (mechanics?.kind !== "buff" || mechanics.targets !== "self") return null;
  const shape = mechanics.applies?.find(({ condition }) => {
    const rule = definition.combat?.conditions?.find((one) => one.condition === condition);
    return rule?.oneAtATime !== undefined && rule.endable !== undefined;
  });
  return shape?.condition ?? null;
}

/** The other conditions of its group, which end as it goes on. */
export function rulesetShapesBeside(definition: RulesetDefinition, condition: string): string[] {
  const rules = definition.combat?.conditions ?? [];
  const group = rules.find((one) => one.condition === condition)?.oneAtATime;
  return group === undefined
    ? []
    : rules.flatMap((one) => (one.oneAtATime === group && one.condition !== condition ? [one.condition] : []));
}
