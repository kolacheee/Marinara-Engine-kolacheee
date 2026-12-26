// What a character's earned points buy, by the ruleset's own prices (Capability API 1.891): ranks, scores and entries
// of a catalog, paid on the sheet by the player. Before it the points stood on the sheet and nothing took them (Sonnet
// Genesys playtest, 2026-12-26).
import {
  catalogRowRef,
  RULESET_CATALOG_ROW_KEY,
  rowsFromCatalogEntry,
  type RulesetAdvancementBuy,
  type RulesetAdvancementCost,
  type RulesetCatalogEntriesById,
  type RulesetCatalogEntry,
  type RulesetDefinition,
  type RulesetSheetBuild,
} from "../../schemas/ruleset.schema.js";
import {
  defaultRulesetSheetBuild,
  resolveRulesetValueRef,
  rulesetFieldMax,
  rulesetTierRank,
  withRulesetSheetEvaluationCache,
} from "./sheet-math.js";

export interface RulesetAdvancementOffer {
  /** The `buys` entry it is one of. */
  buy: string;
  kind: "ability" | "skill" | "field" | "entry";
  id: string;
  label: string;
  /** What an entry of a catalog says of itself. */
  summary?: string;
  /** The rating it goes from and to; absent for an entry, which is held or not. */
  now?: number;
  next?: number;
  cost: number;
  /** Why it cannot be bought now: too few points, or too few entries of the step below it. */
  short?: "points" | "climb";
}

/** The points a buy is paid from, as they stand on the sheet. */
export function rulesetAdvancementPoints(
  definition: RulesetDefinition,
  build: RulesetSheetBuild,
  buy: RulesetAdvancementBuy,
): number {
  const stored = build.fields[buy.with] ?? defaultRulesetSheetBuild(definition).fields[buy.with];
  return typeof stored === "number" && Number.isFinite(stored) ? stored : 0;
}

/** The catalogs the buys of a ruleset read: what they sell, and what a raised rating teaches by itself. */
export function rulesetAdvancementCatalogIds(definition: RulesetDefinition): string[] {
  const buys = definition.sheet.advancement?.buys ?? [];
  if (!buys.length) return [];
  return [...new Set([...buys.flatMap((buy) => buy.catalog ?? []), ...taughtSteps(definition).map((s) => s.catalog)])];
}

const taughtSteps = (definition: RulesetDefinition) =>
  (definition.sheet.builder?.steps ?? []).flatMap((step) => (step.kind === "catalog" && step.takesAll ? [step] : []));

const held = (build: RulesetSheetBuild, catalog: string, entry: RulesetCatalogEntry): boolean => {
  const ref = catalogRowRef(catalog, entry.id);
  return Object.values(build.lists).some(
    (rows) => Array.isArray(rows) && rows.some((row) => row?.[RULESET_CATALOG_ROW_KEY] === ref),
  );
};

const priced = (cost: RulesetAdvancementCost, now: number, next: number, entry?: RulesetCatalogEntry): number => {
  if (now === 0 && cost.first !== undefined && !entry) return cost.first;
  const filter = cost.filter ? entry?.filters?.[cost.filter] : undefined;
  return (
    (cost.flat ?? 0) +
    (cost.perNew ?? 0) * next +
    (cost.perNow ?? 0) * now +
    (cost.perFilter ?? 0) * (typeof filter === "number" ? filter : 0)
  );
};

/** Everything the ruleset sells this character for points earned in play, with its price today. What stands at its
 *  most, is held already or is not offered to them is left out. */
export function rulesetAdvancementOffers(
  definition: RulesetDefinition,
  build: RulesetSheetBuild,
  catalogs: RulesetCatalogEntriesById,
): RulesetAdvancementOffer[] {
  return withRulesetSheetEvaluationCache(() =>
    (definition.sheet.advancement?.buys ?? []).flatMap((buy) => offersOf(definition, build, catalogs, buy)),
  );
}

function offersOf(
  definition: RulesetDefinition,
  build: RulesetSheetBuild,
  catalogs: RulesetCatalogEntriesById,
  buy: RulesetAdvancementBuy,
): RulesetAdvancementOffer[] {
  const points = rulesetAdvancementPoints(definition, build, buy);
  const truthy = (ref: NonNullable<RulesetAdvancementBuy["when"]>) =>
    resolveRulesetValueRef(definition, build, ref) > 0;
  if (buy.when && !truthy(buy.when)) return [];
  const costOf = (id: string, entry?: RulesetCatalogEntry): RulesetAdvancementCost =>
    buy.others?.find(
      (other) =>
        (!other.targets || other.targets.includes(id)) &&
        Object.entries(other.where ?? {}).every(([filter, value]) => entry?.filters?.[filter] === value) &&
        (!other.when || truthy(other.when)),
    )?.cost ?? buy.cost;
  const rating = (
    kind: "ability" | "skill" | "field",
    target: { id: string; label: string },
    now: number,
    most: number,
  ): RulesetAdvancementOffer[] => {
    if (now >= Math.min(most, buy.upTo ?? most)) return [];
    const cost = Math.max(0, priced(costOf(target.id), now, now + 1));
    return [
      {
        buy: buy.id,
        kind,
        id: target.id,
        label: target.label,
        now,
        next: now + 1,
        cost,
        ...(cost > points ? { short: "points" as const } : {}),
      },
    ];
  };
  const wanted = (choice: true | string[] | undefined, id: string) => choice === true || !!choice?.includes(id);
  const sheet = definition.sheet;
  const blank = defaultRulesetSheetBuild(definition);
  const number = (value: unknown, fallback: unknown) =>
    typeof value === "number" && Number.isFinite(value) ? value : typeof fallback === "number" ? fallback : 0;
  const out = [
    ...sheet.abilities.flatMap((entry) =>
      wanted(buy.abilities, entry.id)
        ? rating("ability", entry, number(build.abilities[entry.id], blank.abilities[entry.id]), entry.max)
        : [],
    ),
    ...sheet.skills.flatMap((entry) => {
      if (!wanted(buy.skills, entry.id)) return [];
      const now = rulesetTierRank(definition, build.skills[entry.id]);
      return skillTierAt(definition, now + 1) ? rating("skill", entry, now, now + 1) : [];
    }),
    ...sheet.fields.flatMap((entry) =>
      entry.type === "number" && buy.fields?.includes(entry.id)
        ? rating(
            "field",
            entry,
            number(build.fields[entry.id], blank.fields[entry.id]),
            Math.min(entry.max, rulesetFieldMax(definition, build, entry.id)),
          )
        : [],
    ),
  ];
  if (!buy.catalog) return out;
  const entries = catalogs[buy.catalog] ?? [];
  const step = (entry: RulesetCatalogEntry) => Number(entry.filters?.[buy.climb ?? ""] ?? 0);
  const owned = entries.filter((entry) => held(build, buy.catalog!, entry));
  const most = buy.entriesUpTo ? resolveRulesetValueRef(definition, build, buy.entriesUpTo.value) : 0;
  for (const entry of entries) {
    if (owned.includes(entry) || !entry.rows?.length) continue;
    if (entry.offeredWhen && !truthy(entry.offeredWhen)) continue;
    if (buy.entriesUpTo && !(Number(entry.filters?.[buy.entriesUpTo.filter] ?? 0) <= most)) continue;
    const cost = priced(costOf(entry.id, entry), 0, 1, entry);
    // What everybody has for nothing is not for sale.
    if (cost <= 0) continue;
    const at = step(entry);
    const count = (tier: number) => owned.filter((each) => step(each) === tier).length;
    const climb = !!buy.climb && at > 1 && count(at) + 1 >= count(at - 1);
    out.push({
      buy: buy.id,
      kind: "entry",
      id: entry.id,
      label: entry.label,
      ...(entry.summary ? { summary: entry.summary } : {}),
      cost,
      ...(climb ? { short: "climb" as const } : cost > points ? { short: "points" as const } : {}),
    });
  }
  return out;
}

const skillTierAt = (definition: RulesetDefinition, rank: number) =>
  definition.resolution.proficiencyTiers.find(
    (tier) =>
      (!definition.sheet.skillTiers || definition.sheet.skillTiers.includes(tier.id)) &&
      rulesetTierRank(definition, tier.id) === rank,
  );

/** The entry's rows on the sheet, where their lists still have room; null where one has none. */
function withEntry(
  definition: RulesetDefinition,
  build: RulesetSheetBuild,
  catalog: string,
  entry: RulesetCatalogEntry,
): RulesetSheetBuild | null {
  const lists = { ...build.lists };
  for (const { list, row } of rowsFromCatalogEntry(catalog, entry)) {
    const rows = lists[list] ?? [];
    const spec = definition.sheet.lists.find((each) => each.id === list);
    if (!spec || rows.length >= spec.maxItems) return null;
    lists[list] = [...rows, row];
  }
  return { ...build, lists };
}

/** The sheet with one thing bought and paid, or null where it is not for sale to them now. A rating that teaches
 *  entries by itself (a Discipline's powers) brings them along. */
export function buyRulesetAdvancement(
  definition: RulesetDefinition,
  build: RulesetSheetBuild,
  wanted: Pick<RulesetAdvancementOffer, "buy" | "kind" | "id">,
  catalogs: RulesetCatalogEntriesById,
): RulesetSheetBuild | null {
  const offer = rulesetAdvancementOffers(definition, build, catalogs).find(
    (one) => one.buy === wanted.buy && one.kind === wanted.kind && one.id === wanted.id,
  );
  const buy = definition.sheet.advancement?.buys?.find((one) => one.id === wanted.buy);
  if (!offer || !buy || offer.short) return null;
  let next: RulesetSheetBuild | null = {
    ...build,
    fields: { ...build.fields, [buy.with]: rulesetAdvancementPoints(definition, build, buy) - offer.cost },
  };
  if (offer.kind === "entry") {
    const entry = catalogs[buy.catalog!]?.find((one) => one.id === offer.id);
    return entry ? withEntry(definition, next, buy.catalog!, entry) : null;
  }
  if (offer.kind === "ability") next = { ...next, abilities: { ...next.abilities, [offer.id]: offer.next! } };
  else if (offer.kind === "field") next = { ...next, fields: { ...next.fields, [offer.id]: offer.next! } };
  else next = { ...next, skills: { ...next.skills, [offer.id]: skillTierAt(definition, offer.next!)!.id } };
  for (const step of taughtSteps(definition))
    for (const entry of catalogs[step.catalog] ?? []) {
      if (!entry.offeredWhen || entry.exclusive || held(next, step.catalog, entry)) continue;
      if (resolveRulesetValueRef(definition, build, entry.offeredWhen) > 0) continue;
      if (resolveRulesetValueRef(definition, next, entry.offeredWhen) > 0)
        next = withEntry(definition, next, step.catalog, entry) ?? next;
    }
  return next;
}
