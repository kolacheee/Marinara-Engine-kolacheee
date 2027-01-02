// What moved a sheet between two readings, laid onto a third.
import type { RulesetLiveState } from "./live-state.js";

const same = (one: unknown, other: unknown) => JSON.stringify(one) === JSON.stringify(other);
const isRecord = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === "object" && !Array.isArray(value);

function carried(from: unknown, to: unknown, onto: unknown, counts = false): unknown {
  if (same(from, to)) return onto;
  if (typeof from === "number" && typeof to === "number") {
    if (typeof onto === "number") return onto + (to - from);
    // (a counter back at its start is not stored)
    return counts ? Math.max(0, to - from) : to;
  }
  if (counts && from === undefined && typeof to === "number" && typeof onto === "number") return onto + to;
  if (Array.isArray(to ?? from) && (onto === undefined || Array.isArray(onto))) {
    const had = (from as unknown[] | undefined) ?? [];
    const has = (to as unknown[] | undefined) ?? [];
    const kept = ((onto as unknown[] | undefined) ?? []).filter(
      (one) => !had.some((each) => same(each, one)) || has.some((each) => same(each, one)),
    );
    const added = has.filter((one) => ![...had, ...kept].some((each) => same(each, one)));
    return kept.length + added.length ? [...kept, ...added] : undefined;
  }
  if (isRecord(to ?? from) && (onto === undefined || isRecord(onto))) {
    const [before, after] = [(from ?? {}) as Record<string, unknown>, (to ?? {}) as Record<string, unknown>];
    const out: Record<string, unknown> = { ...(onto as Record<string, unknown> | undefined) };
    for (const key of new Set([...Object.keys(before), ...Object.keys(after)])) {
      const next = carried(before[key], after[key], out[key], counts || key === "tracks");
      if (next === undefined) delete out[key];
      else out[key] = next;
    }
    return Object.keys(out).length ? out : undefined;
  }
  return to;
}

/** `onto` with what changed between `from` and `to`: counters by as much, conditions added and taken off. Pure. */
export function carryRulesetLive(
  from: RulesetLiveState | undefined,
  to: RulesetLiveState | undefined,
  onto: RulesetLiveState | undefined,
): RulesetLiveState {
  return (carried(from, to, onto) ?? {}) as RulesetLiveState;
}
