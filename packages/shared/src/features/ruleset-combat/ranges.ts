// Fights without a board whose ruleset names its ranges (`combat.distance.bands`, Capability API 1.897): engaged,
// short, medium, long. The Engine keeps everybody's place on a board nobody is shown, so reach, range, walking and the
// opponents' choices work as they do on a board, and the player moves by naming a range instead of a square.
//
// And initiative as slots (`combat.initiative.slots`, 1.897): when a slot of the party comes up, any of them who has
// not acted this round may take it.

import type { RulesetDefinition } from "../../schemas/ruleset.schema.js";
import { currentRulesetActor, rulesetCombatStanding, rulesetCombatant } from "./encounter.js";
import { rulesetCombatantDistance, rulesetPositionOf } from "./grid.js";
import type { RulesetCombatant, RulesetEncounterState, RulesetReachableCell } from "./types.js";

export interface RulesetRangeBand {
  id: string;
  label: string;
  upTo?: number;
}

/** What starts the id of a move to a range, in place of a walk to a square. */
export const RULESET_RANGE_OPTION_PREFIX = "range:";
/** What starts the id a party member takes the slot of another with. */
export const RULESET_SLOT_OPTION_PREFIX = "slot:";

/** The range a distance in cells is, by the ruleset's bands; undefined where it names none. */
export function rulesetRangeBand(
  distance: { perCell: number; bands?: RulesetRangeBand[] } | undefined,
  cells: number,
): RulesetRangeBand | undefined {
  const bands = distance?.bands;
  if (!distance || !bands) return undefined;
  // Two who stand side by side are at the nearest range, whatever a cell is worth.
  if (cells <= 1) return bands[0];
  return bands.find((band) => band.upTo === undefined || cells * distance.perCell <= band.upTo) ?? bands.at(-1);
}

/** A move offered by the range it ends at. */
export interface RulesetRangeMove {
  id: string;
  /** `to` a range of somebody, `closer` to somebody no nearer range of whom is in reach, or `back` from every opponent. */
  way: "to" | "closer" | "back";
  band: { id: string; label: string };
  /** Whether that is the nearest range of all: side by side. */
  near?: true;
  targetId?: string;
  cell: RulesetReachableCell;
}

/** The moves by range an actor may make with this walk, each to the cheapest cell that does it. */
export function rulesetRangeMoves(
  definition: RulesetDefinition,
  state: RulesetEncounterState,
  actorId: string,
  cells: readonly RulesetReachableCell[],
): RulesetRangeMove[] {
  const bands = definition.combat?.distance?.bands;
  const actor = rulesetCombatant(state, actorId);
  if (!bands || !actor || !rulesetPositionOf(actor)) return [];
  const others = state.combatants.filter(
    (one) =>
      one.id !== actorId && !one.object && !one.defeated && rulesetCombatStanding(one) && !!rulesetPositionOf(one),
  );
  const foes = others.filter((one) => one.side !== actor.side);
  const place = (cells: number) =>
    bands.indexOf(rulesetRangeBand(definition.combat!.distance, cells)! as (typeof bands)[number]);
  const from = (cell: RulesetReachableCell): RulesetCombatant => ({ ...actor, x: cell.x, y: cell.y });
  const dear = (cell: RulesetReachableCell) => (cell.actions ?? 0) * 10_000 + cell.provokes.length * 1_000 + cell.cost;
  // Where walking is bought, each purchase is one step from a range to the next.
  const steps = (cell: RulesetReachableCell) =>
    definition.combat?.economy.movementCosts ? Math.max(1, cell.actions ?? 1) : bands.length;
  // Where each cell would put them from everybody, read once.
  const read = cells.map((cell) => {
    const there = from(cell);
    const away = new Map(others.map((one) => [one.id, rulesetCombatantDistance(state, there, one)] as const));
    return { cell, away, nearest: Math.min(...foes.map((one) => away.get(one.id)!)) };
  });
  const moves: RulesetRangeMove[] = [];
  const named = (at: number) => ({ id: bands[at]!.id, label: bands[at]!.label });
  for (const one of foes) {
    const now = rulesetCombatantDistance(state, actor, one);
    const here = place(now);
    let nearer = false;
    for (let at = 0; at < here; at++) {
      const best = read
        .filter((each) => place(each.away.get(one.id)!) === at && here - at <= steps(each.cell))
        .sort((a, b) => dear(a.cell) - dear(b.cell))[0];
      if (!best) continue;
      nearer = true;
      moves.push({
        id: `${RULESET_RANGE_OPTION_PREFIX}to:${bands[at]!.id}:${one.id}`,
        way: "to",
        band: named(at),
        ...(at === 0 ? { near: true as const } : {}),
        targetId: one.id,
        cell: best.cell,
      });
    }
    if (nearer || here === 0) continue;
    const best = read
      .filter((each) => each.away.get(one.id)! < now)
      .sort((a, b) => a.away.get(one.id)! - b.away.get(one.id)! || dear(a.cell) - dear(b.cell))[0];
    if (best)
      moves.push({
        id: `${RULESET_RANGE_OPTION_PREFIX}closer:${one.id}`,
        way: "closer",
        band: named(place(best.away.get(one.id)!)),
        targetId: one.id,
        cell: best.cell,
      });
  }
  if (foes.length) {
    const here = place(Math.min(...foes.map((one) => rulesetCombatantDistance(state, actor, one))));
    for (let at = here + 1; at < bands.length; at++) {
      const best = read
        .filter((each) => place(each.nearest) === at && at - here <= steps(each.cell))
        .sort((a, b) => dear(a.cell) - dear(b.cell))[0];
      if (best)
        moves.push({
          id: `${RULESET_RANGE_OPTION_PREFIX}back:${bands[at]!.id}`,
          way: "back",
          band: named(at),
          cell: best.cell,
        });
    }
  }
  return moves;
}

/** Who of the party may take the slot that has just come up, in place of whoever stands in it. */
export function rulesetSlotTakers(definition: RulesetDefinition, state: RulesetEncounterState): RulesetCombatant[] {
  const actor = currentRulesetActor(state);
  if (!definition.combat?.initiative.slots || !actor || state.window || state.slot?.id !== actor.id) return [];
  return [...new Set(state.order.slice(state.turn + 1))].flatMap((id) => {
    const one = rulesetCombatant(state, id);
    return one &&
      one.id !== actor.id &&
      one.side === actor.side &&
      !one.object &&
      !one.defeated &&
      rulesetCombatStanding(one) &&
      !state.acted?.includes(one.id)
      ? [one]
      : [];
  });
}
