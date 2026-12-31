// A roll in the reply that changes somebody's shape is thrown in the new shape: a werewolf changed "for one Rage" and
// lifted the beam in the same breath with human hands (Sonnet Werewolf playtest N49, 2026-12-31).
import {
  applyRulesetSheetOp,
  applySheetCommandTags,
  normalizeCharacterLookupName,
  readRulesetLive,
  type RulesetCatalogEntriesById,
  type RulesetLiveStates,
} from "@marinara-engine/shared";
import type { GameRulesetSheetContext } from "./ruleset-sheet-turn.service.js";

/** The sheets as the reply's first check finds them: with the shapes its sheet commands took or left before it. What they
 *  cost is not paid here; the sheet pass does that, and puts the same shape on again. */
export function liveWithShapesTold(
  context: GameRulesetSheetContext,
  live: RulesetLiveStates | null | undefined,
  catalogs: RulesetCatalogEntriesById,
  content: string,
): RulesetLiveStates | null | undefined {
  const { definition } = context;
  const shapes = (definition.combat?.conditions ?? []).filter((one) => one.oneAtATime && one.endable);
  const first = content.search(/\[skill_check\b/iu);
  const before = first > 0 ? content.slice(0, first) : "";
  if (!shapes.length || !/\[sheet:/iu.test(before)) return live;
  const told = applySheetCommandTags(before, {
    ...context,
    // (a command that raises somebody writes on their card)
    cards: context.cards.map((card) => ({ ...card })),
    live: structuredClone(live ?? {}),
    catalogs,
  });
  const next = { ...live };
  for (const { name, build, items } of context.cards) {
    const key = normalizeCharacterLookupName(name);
    const on = (stored: unknown) =>
      new Set(
        readRulesetLive(definition, build, stored, items).conditions.flatMap((one) => (one.active ? [one.id] : [])),
      );
    const [was, is] = [on(live?.[key]), on(told.live[key])];
    for (const { condition } of shapes) {
      if (was.has(condition) === is.has(condition)) continue;
      const put = applyRulesetSheetOp(
        definition,
        build,
        next[key],
        { op: "condition", condition, active: is.has(condition) },
        undefined,
        items,
      );
      if (put.ok) next[key] = put.live;
    }
  }
  return next;
}
