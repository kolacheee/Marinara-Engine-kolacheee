// What is wrong with a catalog's creatures and items. Split off
// ruleset.schema.ts so the format's own chunk stays within the client build's limit.
import { promptSafeText } from "./prompt-safe-text.js";
import { type z } from "zod";
import type {
  RulesetAware,
  RulesetCatalogEntryRow,
  RulesetCatalogItem,
  RulesetCatalogZone,
  RulesetCreature,
  RulesetCreatureAction,
  RulesetDefinition,
  RulesetDestroysUpTo,
  RulesetField,
  RulesetHangsOn,
  RulesetInsideRoom,
  RulesetItemAttack,
  RulesetItemEffect,
  RulesetItemStat,
  RulesetItemUse,
  RulesetKeptOn,
  RulesetListColumn,
  RulesetLiveReaders,
  RulesetReactionMomentDeclaration,
  RulesetReducesMax,
  RulesetSaveExtras,
  RulesetSenseGrant,
  RulesetSheetNames,
  RulesetSheetSchema,
  RulesetTargetHolds,
  RulesetTargetIs,
  RulesetValueRef,
  RulesetZoneWards,
  VALUE_REF_KEYS,
  itemPlusClauseSchema,
  itemToHitSchema,
  rulesetDerivedSchema,
} from "./ruleset.schema.js";

export const label = promptSafeText(80);

// Catalogs: ready-made entries an author ships with the ruleset

/** The reserved key a picked row carries, recording `<catalogId>/<entryId>` so the picker can mark
 *  what a sheet already has. A column id starts with a letter, so this can never be one. */
export const RULESET_CATALOG_ROW_KEY = "_catalog";

/** The reserved key a row carries when it stands for another entry than the one that put it there
 *  (1.493), `<catalogId>/<entryId>`: a feature's row for the spell it grants, which a fight reads
 *  its price and mechanics from, while `_catalog` still says which entry the row belongs to. */
export const RULESET_STANDS_FOR_ROW_KEY = "_standsFor";

/** The condition a `keepsOn` line keeps on. */
export function rulesetKeptOnCondition(kept: RulesetKeptOn): string {
  return typeof kept === "string" ? kept : kept.condition;
}

/** Whether a fight's initiative is a number attacks move with a style that spends it, which is the one
 *  blow hardness stops. */
export function rulesetSpendsInitiative(combat: {
  initiative: { resource?: { styles: Array<{ spends?: unknown }> } };
}) {
  return !!combat.initiative.resource?.styles.some((style) => style.spends !== undefined);
}

const SYMBOL_BLOW_ONLY = 'A critical\'s cost and soak gone through are for a "symbol-pool" fight';

export const HARDNESS_NEEDS_SPENDING =
  "Hardness stops a spending blow, so initiative is a number attacks move with a style that spends it";

/** The values a derived value reads, in the one place that knows where each op keeps them. An enum
 *  table reads a field's or a state's VALUE rather than a number, so it has none. */
export function derivedRefs(derived: z.infer<typeof rulesetDerivedSchema>): RulesetValueRef[] {
  if (derived.op === "enumTable" || derived.op === "wordsTable") return [];
  return derived.op === "stepTable" ? [derived.from] : derived.op === "scale" ? [derived.of] : derived.of;
}

/** The derived values, skills and saves whose number depends on the live state: a derived value
 *  that reads a live track or pool, follows a live state, or reads one of these; a skill or save
 *  capped by one. Derived
 *  values only read the ones above them, and a cap's own chain reads no skill or save (both refused
 *  at import), so one pass top to bottom finds every one. */
function rulesetLiveReaders(sheet: RulesetSheetSchema): RulesetLiveReaders {
  const derived = new Set<string>();
  const capReadsLive = (entries: ReadonlyArray<{ id: string; cap?: RulesetValueRef }>, id: string) => {
    const cap = entries.find((entry) => entry.id === id)?.cap;
    return !!cap && readsLive(cap);
  };
  function readsLive(ref: RulesetValueRef): boolean {
    return (
      ref.liveTrack !== undefined ||
      ref.livePool !== undefined ||
      ref.itemStat !== undefined ||
      (ref.derived !== undefined && derived.has(ref.derived)) ||
      (ref.skillMod !== undefined && capReadsLive(sheet.skills, ref.skillMod)) ||
      (ref.saveMod !== undefined && capReadsLive(sheet.saves, ref.saveMod))
    );
  }
  for (const entry of sheet.derived) {
    if (derivedRefs(entry).some(readsLive) || (entry.op === "enumTable" && entry.from.liveState !== undefined)) {
      derived.add(entry.id);
    }
  }
  return {
    derived,
    skills: new Set(sheet.skills.filter((skill) => capReadsLive(sheet.skills, skill.id)).map((skill) => skill.id)),
    saves: new Set(sheet.saves.filter((save) => capReadsLive(sheet.saves, save.id)).map((save) => save.id)),
  };
}

export function rulesetSheetNames(
  sheet: RulesetSheetSchema,
  items?: {
    categories: ReadonlyArray<{ id: string }>;
    tags?: ReadonlyArray<{ id: string }>;
    stats?: ReadonlyArray<{ id: string; type: string }>;
    slots?: ReadonlyArray<{ id: string }>;
  },
): RulesetSheetNames {
  return {
    ...(items
      ? {
          items: {
            stats: new Map((items.stats ?? []).map((stat) => [stat.id, stat])),
            slots: new Set((items.slots ?? []).map((slot) => slot.id)),
            categories: new Set(items.categories.map((category) => category.id)),
            tags: new Set((items.tags ?? []).map((tag) => tag.id)),
          },
        }
      : {}),
    fields: new Map(sheet.fields.map((field) => [field.id, field])),
    abilities: new Set(sheet.abilities.map((ability) => ability.id)),
    skills: new Set(sheet.skills.map((skill) => skill.id)),
    saves: new Set(sheet.saves.map((save) => save.id)),
    derived: new Set(sheet.derived.map((derived) => derived.id)),
    pools: new Set(sheet.live.pools.map((pool) => pool.id)),
    tracks: new Map(sheet.live.tracks.map((track) => [track.id, track])),
    lists: new Map(sheet.lists.map((list) => [list.id, list])),
    live: rulesetLiveReaders(sheet),
  };
}

/** Why a value reference cannot be resolved against this sheet, one entry per key that is wrong.
 *  Shared on purpose: the sheet's own derived values, a live pool's maximum and a catalog entry's
 *  scaled column are all held to the same rule, so a reference that is good in one is good in all.
 *  `readable` is the derived values THIS reference may read: while the sheet's own derived list is
 *  checked that is the ones declared above the reader, which makes a cycle unrepresentable; every
 *  reader outside that order may name any declared one. `live` is false for a value worked out
 *  without a live state (a maximum, the proficiency bonus, a catalog's scaling), which then may not
 *  read one, directly or through anything that does. */
export function rulesetValueRefIssues(
  ref: RulesetValueRef,
  names: RulesetSheetNames,
  readable: ReadonlySet<string>,
  live = true,
): Array<{ key: (typeof VALUE_REF_KEYS)[number] | "read"; message: string }> {
  const issues: Array<{ key: (typeof VALUE_REF_KEYS)[number] | "read"; message: string }> = [];
  const add = (key: (typeof VALUE_REF_KEYS)[number] | "read", message: string) => issues.push({ key, message });
  const noLive = "This value is worked out without the live state, so it cannot read a live track or pool";

  if (ref.field !== undefined) {
    const field = names.fields.get(ref.field);
    if (!field) add("field", `Unknown field "${ref.field}"`);
    else if (field.type !== "number") add("field", `Field "${ref.field}" is not a number`);
  }
  if (ref.derived !== undefined && !readable.has(ref.derived)) {
    add(
      "derived",
      names.derived.has(ref.derived)
        ? `Derived value "${ref.derived}" must be declared above the value that reads it`
        : `Unknown derived value "${ref.derived}"`,
    );
  }
  for (const key of ["abilityScore", "abilityMod"] as const) {
    const id = ref[key];
    if (id !== undefined && !names.abilities.has(id)) add(key, `Unknown ability "${id}"`);
  }
  if (ref.abilityModFromField !== undefined) {
    const field = names.fields.get(ref.abilityModFromField);
    if (!field) add("abilityModFromField", `Unknown field "${ref.abilityModFromField}"`);
    else if (field.type !== "enum") add("abilityModFromField", "The field must be an enum of ability ids");
  }
  if (ref.skillMod !== undefined && !names.skills.has(ref.skillMod)) {
    add("skillMod", `Unknown skill "${ref.skillMod}"`);
  }
  if (ref.saveMod !== undefined && !names.saves.has(ref.saveMod)) {
    add("saveMod", `Unknown save "${ref.saveMod}"`);
  }
  if (ref.liveTrack !== undefined) {
    const track = names.tracks.get(ref.liveTrack);
    if (!track) add("liveTrack", `Unknown track "${ref.liveTrack}"`);
    else if (!live) add("liveTrack", noLive);
    else if (ref.read === "penalty" && !track.levels && !track.boxes) {
      add("read", `"${ref.liveTrack}" is not a wound track, so it has no penalty to read`);
    }
  }
  if (ref.livePool !== undefined) {
    if (!names.pools.has(ref.livePool)) add("livePool", `Unknown pool "${ref.livePool}"`);
    else if (!live) add("livePool", noLive);
  }
  if (ref.itemStat !== undefined) {
    const { stat: statId, pick, slot, category, tag } = ref.itemStat;
    const items = names.items;
    if (!items) add("itemStat", "This ruleset has no items block, so there are no items to read");
    else {
      const stat = statId === undefined ? undefined : items.stats.get(statId);
      if (statId !== undefined && !stat) add("itemStat", `Unknown item stat "${statId}"`);
      else if (stat && pick !== "count" && stat.type !== "number") {
        add("itemStat", `Item stat "${statId}" is not a number`);
      }
      if (slot !== undefined && !items.slots.has(slot)) add("itemStat", `Unknown slot "${slot}"`);
      if (category !== undefined && !items.categories.has(category)) {
        add("itemStat", `Unknown item category "${category}"`);
      }
      if (tag !== undefined && !items.tags.has(tag)) add("itemStat", `Unknown item tag "${tag}"`);
    }
    if (!live) {
      add("itemStat", "This value is worked out without the live state, so it cannot read the items anyone holds");
    }
  }
  if (ref.listSum !== undefined) {
    const { list: listId, column: columnId, onlyWhen, where } = ref.listSum;
    const list = names.lists.get(listId);
    const column = columnId === undefined ? undefined : list?.columns.find((entry) => entry.id === columnId);
    const marker = onlyWhen === undefined ? undefined : list?.columns.find((entry) => entry.id === onlyWhen);
    const keyed = where === undefined ? undefined : list?.columns.find((entry) => entry.id === where.column);
    if ((columnId === undefined) === (ref.listSum.count === undefined))
      add("listSum", "A list sum adds up a column or counts rows, one of the two");
    else if (!list) add("listSum", `Unknown list "${listId}"`);
    else if (columnId !== undefined && !column) add("listSum", `"${listId}" has no column "${columnId}"`);
    else if (column && column.type !== "number") add("listSum", `Column "${columnId}" is not a number`);
    else if (onlyWhen !== undefined && !marker) add("listSum", `"${listId}" has no column "${onlyWhen}"`);
    else if (marker && marker.type !== "boolean") add("listSum", `Column "${onlyWhen}" is not a boolean`);
    else if (where && !keyed) add("listSum", `"${listId}" has no column "${where.column}"`);
    else if (
      where &&
      keyed &&
      (keyed.type === "number"
        ? typeof where.equals !== "number"
        : keyed.type === "boolean"
          ? typeof where.equals !== "boolean"
          : typeof where.equals !== "string")
    )
      add("listSum", `Column "${where.column}" never holds ${JSON.stringify(where.equals)}`);
  }
  if (!live) {
    if (ref.derived !== undefined && names.live.derived.has(ref.derived)) {
      add("derived", `Derived value "${ref.derived}" reads the live state, which this value cannot`);
    }
    if (ref.skillMod !== undefined && names.live.skills.has(ref.skillMod)) {
      add("skillMod", `Skill "${ref.skillMod}" is capped by the live state, which this value cannot read`);
    }
    if (ref.saveMod !== undefined && names.live.saves.has(ref.saveMod)) {
      add("saveMod", `Save "${ref.saveMod}" is capped by the live state, which this value cannot read`);
    }
  }
  return issues;
}

/** Whether a row of values could be stored in a list, column by column. Shared on purpose: the
 *  schema runs it over every catalog entry, and the client runs it again over the rows a player
 *  picked, so the picker can never splice in something the editor would then refuse. A sheet's
 *  fields have the same shapes as a list's columns, so a creature's fields are read by it too, and
 *  `noun` says which of the two a message is about. */
export function rulesetListRowIssues(
  list: { columns: ReadonlyArray<RulesetListColumn | RulesetField | RulesetItemStat> },
  values: Record<string, unknown>,
  noun: "Column" | "Field" | "Stat" = "Column",
): string[] {
  const issues: string[] = [];
  const columns = new Map(list.columns.map((column) => [column.id, column]));
  for (const [key, value] of Object.entries(values)) {
    const column = columns.get(key);
    if (!column) {
      issues.push(`Unknown ${noun.toLowerCase()} "${key}"`);
      continue;
    }
    if (column.type === "number") {
      if (typeof value !== "number") issues.push(`${noun} "${key}" takes a number`);
      else if (column.integer && !Number.isInteger(value)) issues.push(`${noun} "${key}" takes a whole number`);
      else if (value < column.min || value > column.max) {
        issues.push(`${noun} "${key}" is outside ${column.min} to ${column.max}`);
      }
    } else if (column.type === "boolean") {
      if (typeof value !== "boolean") issues.push(`${noun} "${key}" takes true or false`);
    } else if (column.type === "enum") {
      if (typeof value !== "string" || !column.values.includes(value)) {
        issues.push(`${noun} "${key}" takes one of its declared values`);
      }
    } else if (column.type === "dice") {
      if (typeof value !== "string" || value.length > 40) issues.push(`${noun} "${key}" takes dice text`);
    } else if (typeof value !== "string") {
      issues.push(`${noun} "${key}" takes text`);
    } else if (value.length > column.maxLength) {
      issues.push(`${noun} "${key}" is longer than ${column.maxLength} characters`);
    }
  }
  for (const column of list.columns) {
    if ("required" in column && column.required && values[column.id] === undefined) {
      issues.push(`${noun} "${column.id}" is required`);
    }
  }
  return issues;
}

/** A creature's sheet, against the ruleset's own names: every id on it is one the ruleset's sheet
 *  declares, and every value is one that field or column can hold. What the sheet adds up to, its health
 *  above all, is read when a fight is built rather than here, because reading it needs the sheet's
 *  own arithmetic and this file is the one everything else imports. */
export function creatureSheetIssues(
  definition: RulesetDefinition,
  sheet: NonNullable<RulesetCreature["sheet"]>,
  at: (string | number)[],
  add: (path: (string | number)[], message: string) => void,
  narrowedByLayers: boolean,
): void {
  const known = (kind: string, ids: readonly { id: string }[], values: Record<string, unknown>, key: string) => {
    const names = new Set(ids.map((entry) => entry.id));
    for (const id of Object.keys(values)) {
      if (!names.has(id)) add([...at, key, id], `Unknown ${kind} "${id}"`);
    }
  };
  known("ability", definition.sheet.abilities, sheet.abilities, "abilities");
  // A score is a whole number inside the range the ruleset gives it, exactly as the sheet editor keeps
  // a character's.
  for (const ability of definition.sheet.abilities) {
    const score = sheet.abilities[ability.id];
    if (score !== undefined && (!Number.isInteger(score) || score < ability.min || score > ability.max)) {
      add(
        [...at, "abilities", ability.id],
        `Ability "${ability.id}" takes a whole number from ${ability.min} to ${ability.max}`,
      );
    }
  }
  known("skill", definition.sheet.skills, sheet.skills, "skills");
  known("save", definition.sheet.saves, sheet.saves, "saves");
  // What a skill or a save is set to is one of the ruleset's own proficiency tiers, and one of the
  // tiers it offers for that kind when it narrows them.
  const tierIds = definition.resolution.proficiencyTiers.map((tier) => tier.id);
  const tiers = new Set(tierIds);
  const offered = {
    skills: new Set(definition.sheet.skillTiers ?? tierIds),
    saves: new Set(definition.sheet.saveTiers ?? tierIds),
  };
  for (const key of ["skills", "saves"] as const) {
    for (const [id, tier] of Object.entries(sheet[key])) {
      if (!tiers.has(tier)) add([...at, key, id], `Unknown proficiency tier "${tier}"`);
      else if (!offered[key].has(tier)) add([...at, key, id], `This ruleset does not offer "${tier}" for ${key}`);
    }
  }
  // A field holds what that field holds: a number in its range, one of its values, and so on. A layer
  // narrows an enum field for what a PLAYER may pick; a creature written against the ruleset keeps its
  // value, which then reads as the field's default exactly as a character's does. So a definition
  // whose layers are applied does not hold a creature to the values a layer took out.
  const enums = new Map(
    definition.sheet.fields.flatMap((field) => (field.type === "enum" ? [[field.id, field] as const] : [])),
  );
  const plain = Object.fromEntries(Object.entries(sheet.fields).filter(([id]) => !enums.has(id)));
  const others = definition.sheet.fields.filter((field) => !enums.has(field.id));
  for (const message of rulesetListRowIssues({ columns: others }, plain, "Field")) add([...at, "fields"], message);
  for (const [id, field] of enums) {
    const value = sheet.fields[id];
    if (value === undefined) continue;
    // The values a layer took out of this field are still the field's own; nothing else is. A layered
    // definition keeps its `layers`, so exactly those can be read back.
    const removed = narrowedByLayers
      ? (definition.layers ?? []).flatMap((layer) =>
          (layer.fields ?? []).flatMap((entry) => (entry.id === id ? entry.removeValues : [])),
        )
      : [];
    if (typeof value !== "string" || !(field.values.includes(value) || removed.includes(value))) {
      add([...at, "fields"], `Field "${id}" takes one of its declared values`);
    }
  }
  // A bonus is on a skill or a save, and a whole number inside the range the ruleset gives bonuses,
  // exactly as a character's is.
  known("skill or save", [...definition.sheet.skills, ...definition.sheet.saves], sheet.bonuses, "bonuses");
  const { min: bonusMin, max: bonusMax } = definition.sheet.bonusRange;
  for (const [id, bonus] of Object.entries(sheet.bonuses)) {
    if (!Number.isInteger(bonus) || bonus < bonusMin || bonus > bonusMax) {
      add([...at, "bonuses", id], `Bonus "${id}" takes a whole number from ${bonusMin} to ${bonusMax}`);
    }
  }
  const lists = new Map(definition.sheet.lists.map((list) => [list.id, list]));
  for (const [listId, rows] of Object.entries(sheet.lists)) {
    const list = lists.get(listId);
    if (!list) {
      add([...at, "lists", listId], `Unknown list "${listId}"`);
      continue;
    }
    if (rows.length > list.maxItems) add([...at, "lists", listId], `"${listId}" holds at most ${list.maxItems} rows`);
    rows.forEach((row, index) => {
      // Held to exactly what a catalog's row is held to, less the mark that says which entry it is.
      const { [RULESET_CATALOG_ROW_KEY]: _mark, [RULESET_STANDS_FOR_ROW_KEY]: _standsFor, ...values } = row;
      for (const message of rulesetListRowIssues(list, values)) add([...at, "lists", listId, index], message);
      // A row picked out of a catalog says which entry it is, which is what a fight reads its price
      // and its mechanics from. The catalog has to be one that holds rows and feeds this list; when
      // it is written inline, the entry has to be in it too. A row that stands for another entry
      // (1.493) is held to the same.
      for (const key of [RULESET_CATALOG_ROW_KEY, RULESET_STANDS_FOR_ROW_KEY]) {
        const ref = row[key];
        if (ref === undefined) continue;
        const where = [...at, "lists", listId, index, key];
        const slash = typeof ref === "string" ? ref.indexOf("/") : -1;
        if (typeof ref !== "string" || slash <= 0 || slash === ref.length - 1) {
          add(where, `"${String(ref)}" is not a <catalog>/<entry> reference`);
          continue;
        }
        const catalogId = ref.slice(0, slash);
        const catalog = definition.catalogs?.find((candidate) => candidate.id === catalogId);
        // A bestiary declares no feeds, so it is never one of these.
        if (!catalog?.feeds?.includes(listId)) {
          add(where, `No catalog "${catalogId}" feeds the list "${listId}"`);
          continue;
        }
        const entryId = ref.slice(slash + 1);
        if (catalog.entries && !catalog.from && !catalog.entries.some((entry) => entry.id === entryId)) {
          add(where, `Catalog "${catalogId}" has no entry "${entryId}"`);
        }
      }
    });
  }
}

/** The die a `dice-pool` ruleset throws, which is the die every damage roll of its fights throws. */
export function poolDieSides(definition: RulesetDefinition): number | undefined {
  return definition.resolution.kind === "dice-pool" ? definition.resolution.die.sides : undefined;
}

/** Everything a creature must satisfy against the ruleset that declares it: every name it carries
 *  is one the `combat` block or the sheet already has. Shared by the inline catalogs in
 *  `ruleset.json` and by a `catalogs/<id>.json` asset, so both are held to one rule. */
/** An escape DC is what breaking free of a condition is rolled against, so the fight has a contest
 *  that breaks free of it, and it is a number a summed roll can meet: a pool fight counts successes. */
/** What is wrong with a target test (1.168): every type and tag it names is the ruleset's own. */
export function targetIsIssues(
  definition: RulesetDefinition,
  test: RulesetTargetIs | undefined,
  at: (string | number)[],
  add: (path: (string | number)[], message: string) => void,
): void {
  if (!test) return;
  if (test.except) targetIsIssues(definition, test.except, [...at, "except"], add);
  test.anyOf?.forEach((one, index) => targetIsIssues(definition, one, [...at, "anyOf", index], add));
  // Conditions held (1.555) are the fight's own.
  test.holding?.forEach((id, index) => {
    if (!definition.combat?.conditions?.some((one) => one.condition === id))
      add([...at, "holding", index], `Unknown combat condition "${id}"`);
  });
  // Sizes (1.403) read combat.sizes.
  for (const key of ["upToSize", "atLeastSize"] as const) {
    const size = test[key];
    if (size === undefined) continue;
    const sizes = definition.combat?.sizes;
    if (!sizes) add([...at, key], `"${key}" reads combat.sizes, so the block declares "sizes" too`);
    else if (!sizes.order.some((one) => one.id === size)) add([...at, key], `Unknown size "${size}"`);
  }
  if (test.types === undefined && test.tags === undefined) return;
  const kinds = definition.combat?.creatureTypes;
  if (!kinds) {
    add(at, "This ruleset declares no creature types for a target to be");
    return;
  }
  test.types?.forEach((type, index) => {
    if (!kinds.types.some((one) => one.id === type)) add([...at, "types", index], `Unknown creature type "${type}"`);
  });
  test.tags?.forEach((tag, index) => {
    if (!kinds.tags?.some((one) => one.id === tag)) add([...at, "tags", index], `Unknown creature tag "${tag}"`);
  });
}

/** How much one creature holds inside it (1.405): sizes the fight has. */
export function insideRoomIssues(
  definition: RulesetDefinition,
  room: RulesetInsideRoom | undefined,
  at: (string | number)[],
  add: (path: (string | number)[], message: string) => void,
): void {
  if (!room?.takes) return;
  const sizes = definition.combat?.sizes;
  for (const size of Object.keys(room.takes)) {
    if (!sizes) add([...at, "takes", size], '"takes" reads combat.sizes, so the block declares "sizes" too');
    else if (!sizes.order.some((one) => one.id === size)) add([...at, "takes", size], `Unknown size "${size}"`);
  }
}

/** The target tests one action, entry or use carries (1.168): on its extra clauses, the conditions it
 *  applies, and who it may be pointed at. */
export function targetTestIssues(
  definition: RulesetDefinition,
  carrier: {
    plus?: ReadonlyArray<{ targetIs?: RulesetTargetIs }>;
    applies?: ReadonlyArray<{
      targetIs?: RulesetTargetIs;
      destroysUpTo?: RulesetDestroysUpTo[];
      value?: RulesetValueRef | number;
    }>;
    targetTypes?: {
      is?: RulesetTargetIs;
      not?: RulesetTargetIs;
      abilityAtMost?: Record<string, number>;
      abilityAtLeast?: Record<string, number>;
      notImmuneTo?: string[];
      calledBySelf?: true;
    };
    save?: RulesetSaveExtras;
    maxAgainst?: RulesetTargetIs;
    amountAgainst?: { is: RulesetTargetIs; amount: { dice?: string; flat?: number } };
    amount?: unknown;
    area?: unknown;
    pushesOutSaved?: true;
    heals?: unknown;
    dismissesIs?: RulesetTargetIs;
  },
  at: (string | number)[],
  add: (path: (string | number)[], message: string) => void,
): void {
  saveExtrasIssues(definition, carrier.save, [...at, "save"], add);
  targetIsIssues(definition, carrier.dismissesIs, [...at, "dismissesIs"], add);
  carrier.plus?.forEach((clause, index) =>
    targetIsIssues(definition, clause.targetIs, [...at, "plus", index, "targetIs"], add),
  );
  carrier.applies?.forEach((entry, index) =>
    targetIsIssues(definition, entry.targetIs, [...at, "applies", index, "targetIs"], add),
  );
  // Destroyed by tier (1.266): the tiers are the threat scale's, and the bounds read off a sheet.
  carrier.applies?.forEach((entry, index) =>
    entry.destroysUpTo?.forEach((row, rowIndex) => {
      const where = [...at, "applies", index, "destroysUpTo", rowIndex];
      const tiers = definition.combat?.threat?.tiers;
      if (!tiers) add([...where, "tier"], "This ruleset has no threat tiers to destroy by");
      else if (!tiers.some((tier) => tier.id === row.tier))
        add([...where, "tier"], `Unknown threat tier "${row.tier}"`);
      if (row.when) {
        const names = rulesetSheetNames(definition.sheet, definition.items);
        for (const found of rulesetValueRefIssues(row.when.value, names, names.derived)) {
          add([...where, "when", "value", found.key], found.message);
        }
      }
    }),
  );
  // The value it is put on with (1.274) is read off its applier's sheet.
  carrier.applies?.forEach((entry, index) => {
    if (!entry.value || typeof entry.value === "number") return;
    const names = rulesetSheetNames(definition.sheet, definition.items);
    for (const found of rulesetValueRefIssues(entry.value, names, names.derived)) {
      add([...at, "applies", index, "value", found.key], found.message);
    }
  });
  targetIsIssues(definition, carrier.targetTypes?.is, [...at, "targetTypes", "is"], add);
  targetIsIssues(definition, carrier.targetTypes?.not, [...at, "targetTypes", "not"], add);
  targetIsIssues(definition, carrier.maxAgainst, [...at, "maxAgainst"], add);
  targetIsIssues(definition, carrier.amountAgainst?.is, [...at, "amountAgainst", "is"], add);
  // Instead of the amount it deals (1.629), so only on one that deals some.
  if (carrier.amountAgainst && (carrier.amount === undefined || carrier.heals))
    add([...at, "amountAgainst"], '"amountAgainst" is on an entry that deals no damage');
  if (
    carrier.amountAgainst &&
    carrier.amountAgainst.amount.dice === undefined &&
    carrier.amountAgainst.amount.flat === undefined
  )
    add([...at, "amountAgainst", "amount"], '"amountAgainst" says no dice and no flat amount');
  // Out of its area, those who saved (1.631): so it has both.
  if (carrier.pushesOutSaved && (!carrier.area || !carrier.save))
    add([...at, "pushesOutSaved"], '"pushesOutSaved" is on an entry with no area or no save');
  const abilities = new Set(definition.sheet.abilities.map((ability) => ability.id));
  for (const key of ["abilityAtMost", "abilityAtLeast"] as const) {
    for (const id of Object.keys(carrier.targetTypes?.[key] ?? {})) {
      if (!abilities.has(id)) add([...at, "targetTypes", key, id], `Unknown ability "${id}"`);
    }
  }
  const conditions = new Set(definition.sheet.live.conditions.map((condition) => condition.id));
  carrier.targetTypes?.notImmuneTo?.forEach((id, index) => {
    if (!conditions.has(id)) add([...at, "targetTypes", "notImmuneTo", index], `Unknown condition "${id}"`);
  });
}

/** What a save says it is against, and who passes it outright (1.181), are the ruleset's own:
 *  its conditions, its damage types where it declares them, and its creature types. */
function saveExtrasIssues(
  definition: RulesetDefinition,
  save: RulesetSaveExtras | undefined,
  at: (string | number)[],
  add: (path: (string | number)[], message: string) => void,
): void {
  if (!save) return;
  const conditions = new Set(definition.sheet.live.conditions.map((condition) => condition.id));
  const declared = definition.combat?.damageTypes;
  const types = declared ? new Set(declared.map((type) => type.trim().toLowerCase())) : null;
  const condition = (list: string[] | undefined, path: (string | number)[]) =>
    list?.forEach((id, index) => {
      if (!conditions.has(id)) add([...path, index], `Unknown condition "${id}"`);
    });
  const damage = (list: string[] | undefined, path: (string | number)[]) =>
    list?.forEach((type, index) => {
      if (types && !types.has(type.trim().toLowerCase())) add([...path, index], `Unknown damage type "${type}"`);
    });
  condition(save.against?.conditions, [...at, "against", "conditions"]);
  damage(save.against?.damage, [...at, "against", "damage"]);
  condition(save.succeeds?.conditionImmune, [...at, "succeeds", "conditionImmune"]);
  damage(save.succeeds?.immune, [...at, "succeeds", "immune"]);
  targetIsIssues(definition, save.succeeds?.is, [...at, "succeeds", "is"], add);
  save.modes?.forEach((entry, index) => targetIsIssues(definition, entry.is, [...at, "modes", index, "is"], add));
}

/** What a lowered maximum names (1.203, 1.235): a save and a damage type the ruleset has, and health
 *  in points to lower. */
export function reducesMaxIssues(
  definition: RulesetDefinition,
  reduces: RulesetReducesMax,
  at: (string | number)[],
  add: (path: (string | number)[], message: string) => void,
): void {
  if (reduces.save !== undefined && !definition.sheet.saves.some((save) => save.id === reduces.save)) {
    add([...at, "save"], `Unknown save "${reduces.save}"`);
  }
  const types = definition.combat?.damageTypes?.map((type) => type.trim().toLowerCase());
  if (reduces.damageType && types && !types.includes(reduces.damageType.trim().toLowerCase())) {
    add([...at, "damageType"], `Unknown damage type "${reduces.damageType}"`);
  }
  if (!definition.combat || "track" in definition.combat.health) {
    add(at, "Only health kept in points has a maximum that can be lowered");
  }
}

/** What a target must hold to be picked (1.235): conditions the sheet has. */
export function targetHoldsIssues(
  definition: RulesetDefinition,
  holds: RulesetTargetHolds | undefined,
  at: (string | number)[],
  add: (path: (string | number)[], message: string) => void,
): void {
  const conditions = new Set(definition.sheet.live.conditions.map((condition) => condition.id));
  for (const key of ["conditions", "fromSelf"] as const) {
    holds?.[key]?.forEach((condition, index) => {
      if (!conditions.has(condition)) add([...at, key, index], `Unknown condition "${condition}"`);
    });
  }
}

/** The kinds the fight's conditions are (1.258), which a cure or an immunity may name. */
export function rulesetConditionKindIds(definition: RulesetDefinition): Set<string> {
  return new Set((definition.combat?.conditions ?? []).flatMap((entry) => entry.kinds ?? []));
}

/** What a cure names (1.176): conditions the sheet has, or their kinds (1.258), and a dying rule for
 *  steadying to stop. */
export function cureIssues(
  definition: RulesetDefinition,
  mechanics: {
    ends?: { conditions: string[]; count?: number; chosen?: true };
    stabilizes?: true;
    sparesWounded?: true;
    tracks?: Array<{ track: string; by: number }>;
    unseals?: true;
  },
  at: (string | number)[],
  add: (path: (string | number)[], message: string) => void,
): void {
  const conditions = new Set(definition.sheet.live.conditions.map((condition) => condition.id));
  const kinds = rulesetConditionKindIds(definition);
  mechanics.ends?.conditions.forEach((condition, index) => {
    if (!conditions.has(condition) && !kinds.has(condition))
      add([...at, "ends", "conditions", index], `Unknown condition "${condition}"`);
  });
  if (
    mechanics.ends?.count !== undefined &&
    mechanics.ends.count > mechanics.ends.conditions.length &&
    // A kind may be any number of conditions (1.258).
    !mechanics.ends.conditions.some((condition) => kinds.has(condition))
  ) {
    add([...at, "ends", "count"], "A cure can't end more conditions than it names");
  }
  if (mechanics.stabilizes && !definition.combat?.dying) {
    add([...at, "stabilizes"], "Stabilizing the dying needs a combat block with a dying rule");
  }
  const dying = definition.combat?.dying;
  if (mechanics.sparesWounded && !(dying?.kind === "value" && dying.wounded !== undefined)) {
    add([...at, "sparesWounded"], 'Sparing the wounded needs a dying rule that is a value and counts "wounded"');
  }
  // A plain track is moved by levels (1.201); a wound track is marked with kinds instead.
  mechanics.tracks?.forEach((entry, index) => {
    const track = definition.sheet.live.tracks.find((one) => one.id === entry.track);
    if (!track) add([...at, "tracks", index, "track"], `Unknown track "${entry.track}"`);
    else if (track.kinds) add([...at, "tracks", index, "track"], "A wound track is marked, so it can't move by levels");
  });
  if (mechanics.unseals && (!definition.combat || "track" in definition.combat.health)) {
    add(
      [...at, "unseals"],
      "Only health kept in points can be sealed, so giving it back needs a combat block that keeps health in points",
    );
  }
}

/** The components something needs, or a zone or condition stops, are the fight's own (1.179). */
export function componentIssues(
  definition: RulesetDefinition,
  components: string[] | undefined,
  at: (string | number)[],
  add: (path: (string | number)[], message: string) => void,
): void {
  const known = new Set((definition.combat?.components ?? []).map((component) => component.id));
  components?.forEach((component, index) => {
    if (!known.has(component)) {
      add(
        [...at, index],
        known.size ? `Unknown component "${component}"` : "This ruleset declares no combat components",
      );
    }
  });
}

/** A ward's own entries (1.645) are of the catalogs it wards. */
export function wardEntriesIssues(
  wards: RulesetZoneWards | undefined,
  at: (string | number)[],
  add: (path: (string | number)[], message: string) => void,
): void {
  wards?.entries?.forEach((ref, index) => {
    const catalog = ref.slice(0, ref.indexOf("/"));
    if (!wards.catalogs.includes(catalog))
      add([...at, "entries", index], `"${ref}" is not of a catalog this ward names`);
  });
}

/** What a zone does to whoever stands in it, stops, or wards off names the ruleset's own words (1.179). */
export function zoneInsideIssues(
  definition: RulesetDefinition,
  zone: RulesetCatalogZone | undefined,
  at: (string | number)[],
  add: (path: (string | number)[], message: string) => void,
): void {
  if (!zone) return;
  const conditions = new Set(definition.sheet.live.conditions.map((condition) => condition.id));
  zone.inside?.conditions?.forEach((condition, index) => {
    if (!conditions.has(condition)) add([...at, "inside", "conditions", index], `Unknown condition "${condition}"`);
  });
  const types = definition.combat?.damageTypes?.map((type) => type.trim().toLowerCase());
  zone.inside?.immune?.forEach((type, index) => {
    if (types && !types.includes(type.trim().toLowerCase())) {
      add([...at, "inside", "immune", index], `Unknown damage type "${type}"`);
    }
  });
  // Whom it works on, and the save that shrugs it off (1.460).
  targetIsIssues(definition, zone.inside?.is, [...at, "inside", "is"], add);
  // A kind chosen as it is cast (1.466), one of the fight's creature types, in place of `is`.
  if (zone.inside?.chooses) {
    if (zone.inside.is) add([...at, "inside", "chooses"], 'Whom it works on is chosen or named in "is", not both');
    if (!definition.combat?.creatureTypes?.types?.length) {
      add(
        [...at, "inside", "chooses"],
        "A kind must come from combat.creatureTypes, but this ruleset doesn't declare any",
      );
    }
  }
  const insideSave = zone.inside?.save?.save;
  if (insideSave && !definition.sheet.saves.some((save) => save.id === insideSave)) {
    add([...at, "inside", "save", "save"], `Unknown save "${insideSave}"`);
  }
  componentIssues(definition, zone.forbids?.components, [...at, "forbids", "components"], add);
  const teleportSave = typeof zone.forbids?.teleport === "object" ? zone.forbids.teleport.save : undefined;
  if (teleportSave && !definition.sheet.saves.some((save) => save.id === teleportSave)) {
    add([...at, "forbids", "teleport", "save"], `Unknown save "${teleportSave}"`);
  }
  zone.burns?.by.forEach((type, index) => {
    if (types && !types.includes(type.trim().toLowerCase()))
      add([...at, "burns", "by", index], `Unknown damage type "${type}"`);
  });
  const sections = zone.sections;
  for (const key of ["vulnerable", "resist", "immune"] as const) {
    sections?.[key]?.forEach((type, index) => {
      if (types && !types.includes(type.trim().toLowerCase()))
        add([...at, "sections", key, index], `Unknown damage type "${type}"`);
    });
  }
  const brokenType = sections?.broken?.damageType;
  if (brokenType && types && !types.includes(brokenType.trim().toLowerCase())) {
    add([...at, "sections", "broken", "damageType"], `Unknown damage type "${brokenType}"`);
  }
  const brokenSave = sections?.broken?.save;
  if (brokenSave && !definition.sheet.saves.some((save) => save.id === brokenSave)) {
    add([...at, "sections", "broken", "save"], `Unknown save "${brokenSave}"`);
  }
  if (zone.damageType && types && !types.includes(zone.damageType.trim().toLowerCase())) {
    add([...at, "damageType"], `Unknown damage type "${zone.damageType}"`);
  }
  // Each stage's type and save (1.557).
  zone.stages?.forEach((stage, index) => {
    if (stage.damageType && types && !types.includes(stage.damageType.trim().toLowerCase()))
      add([...at, "stages", index, "damageType"], `Unknown damage type "${stage.damageType}"`);
    if (stage.save && !definition.sheet.saves.some((save) => save.id === stage.save))
      add([...at, "stages", index, "save"], `Unknown save "${stage.save}"`);
    // Shaking concentration needs the ruleset's concentration save (1.580).
    if (stage.breaksConcentration && !definition.combat?.concentration)
      add(
        [...at, "stages", index, "breaksConcentration"],
        "Nothing here uses concentration, so there is nothing to break",
      );
  });
  const burnType = zone.burns?.damageType;
  if (burnType && types && !types.includes(burnType.trim().toLowerCase())) {
    add([...at, "burns", "damageType"], `Unknown damage type "${burnType}"`);
  }
  const catalogs = new Set((definition.catalogs ?? []).map((catalog) => catalog.id));
  zone.wards?.catalogs.forEach((catalog, index) => {
    if (!catalogs.has(catalog)) add([...at, "wards", "catalogs", index], `Unknown catalog "${catalog}"`);
  });
  wardEntriesIssues(zone.wards, [...at, "wards"], add);
  zone.forbids?.casts?.forEach((catalog, index) => {
    if (!catalogs.has(catalog)) add([...at, "forbids", "casts", index], `Unknown catalog "${catalog}"`);
  });
  zone.suppresses?.catalogs?.forEach((catalog, index) => {
    if (!catalogs.has(catalog)) add([...at, "suppresses", "catalogs", index], `Unknown catalog "${catalog}"`);
  });
}

export function sightIssues(
  definition: RulesetDefinition,
  pierced: string[] | undefined,
  at: (string | number)[],
  add: (path: (string | number)[], message: string) => void,
): void {
  const senses = new Set((definition.combat?.senses ?? []).map((sense) => sense.id));
  pierced?.forEach((sense, index) => {
    if (!senses.has(sense)) {
      add(
        [...at, "pierced", index],
        senses.size ? `Unknown sense "${sense}"` : "This ruleset declares no combat senses to see through it",
      );
    }
  });
}

/** The senses something gives are the fight's own (1.180), each with its range. */
export function senseRangeIssues(
  definition: RulesetDefinition,
  senses: Record<string, RulesetSenseGrant> | undefined,
  at: (string | number)[],
  add: (path: (string | number)[], message: string) => void,
): void {
  const known = new Set((definition.combat?.senses ?? []).map((sense) => sense.id));
  Object.keys(senses ?? {}).forEach((sense) => {
    if (!known.has(sense)) {
      add(
        [...at, "senses", sense],
        known.size ? `Unknown sense "${sense}"` : "This ruleset declares no combat senses to give",
      );
    }
  });
}

/** The conditions whose coming on ends something are the sheet's own (1.440). */
export function gainsIssues(
  definition: RulesetDefinition,
  conditions: string[] | undefined,
  at: (string | number)[],
  add: (path: (string | number)[], message: string) => void,
): void {
  const known = new Set(definition.sheet.live.conditions.map((condition) => condition.id));
  conditions?.forEach((condition, index) => {
    if (!known.has(condition)) add([...at, index], `Unknown condition "${condition}"`);
  });
}

/** The catalogs casting from which ends something are the ruleset's own (1.180). */
export function castsIssues(
  definition: RulesetDefinition,
  catalogs: string[] | undefined,
  at: (string | number)[],
  add: (path: (string | number)[], message: string) => void,
): void {
  const known = new Set((definition.catalogs ?? []).map((catalog) => catalog.id));
  catalogs?.forEach((catalog, index) => {
    if (!known.has(catalog)) add([...at, index], `Unknown catalog "${catalog}"`);
  });
}

export function escapeDcIssues(
  definition: RulesetDefinition,
  applies: {
    condition: string;
    escapeDc?: number | "save";
    escapeChecks?: string[];
    endsWhenHolder?: { casts?: string[]; gains?: string[] };
    checkEnds?: { check: string };
    targetHolds?: RulesetTargetHolds;
    endsOnTarget?: string[];
    harmsPuller?: { type?: string };
  },
  at: (string | number)[],
  add: (path: (string | number)[], message: string) => void,
): void {
  // The check that ends it (1.313) is one of the fight's own.
  if (applies.checkEnds && !definition.combat?.checks?.some((one) => one.id === applies.checkEnds!.check)) {
    add([...at, "checkEnds", "check"], `Unknown contest check "${applies.checkEnds.check}"`);
  }
  // What ends it when its holder casts (1.180) is cast from the ruleset's own catalogs.
  castsIssues(definition, applies.endsWhenHolder?.casts, [...at, "endsWhenHolder", "casts"], add);
  gainsIssues(definition, applies.endsWhenHolder?.gains, [...at, "endsWhenHolder", "gains"], add);
  // What it asks the target to hold, and ends on them (1.407), are the sheet's own conditions.
  targetHoldsIssues(definition, applies.targetHolds, [...at, "targetHolds"], add);
  const known = new Set(definition.sheet.live.conditions.map((condition) => condition.id));
  applies.endsOnTarget?.forEach((condition, index) => {
    if (!known.has(condition)) add([...at, "endsOnTarget", index], `Unknown condition "${condition}"`);
  });
  // Only somebody who pulls them out takes it, and only out of a hold that keeps them inside.
  if (
    applies.harmsPuller &&
    !definition.combat?.conditions?.some((one) => one.condition === applies.condition && one.inside)
  ) {
    add([...at, "harmsPuller"], `"${applies.condition}" keeps nobody inside a creature to be pulled out of`);
  }
  const pullerType = applies.harmsPuller?.type;
  const damageTypes = definition.combat?.damageTypes?.map((type) => type.trim().toLowerCase());
  if (pullerType && damageTypes && !damageTypes.includes(pullerType.trim().toLowerCase())) {
    add([...at, "harmsPuller", "type"], `Unknown damage type "${pullerType}"`);
  }
  // The checks that may break it (1.175) are contest checks, and only mean something with an escape DC.
  applies.escapeChecks?.forEach((check, index) => {
    if (!definition.combat?.checks?.some((one) => one.id === check)) {
      add([...at, "escapeChecks", index], `Unknown contest check "${check}"`);
    }
  });
  if (applies.escapeChecks && applies.escapeDc === undefined) {
    add([...at, "escapeChecks"], 'Checks that break a hold go with the "escapeDc" they are rolled against');
  }
  if (applies.escapeDc === undefined) return;
  const combat = definition.combat;
  // Broken free of, or pulled out of (1.407).
  if (
    !combat?.contests?.some(
      (contest) =>
        contest.from?.holding === applies.condition || (contest.pulls && contest.targetHolds === applies.condition),
    )
  ) {
    add([...at, "escapeDc"], `No contest breaks free of "${applies.condition}" for an escape DC to be rolled against`);
  } else if (combat.kind === "dice-pool" || combat.kind === "symbol-pool") {
    add([...at, "escapeDc"], `A "${combat.kind}" fight counts successes, so it has no escape DC to meet`);
  }
}

export function creatureIssues(
  definition: RulesetDefinition,
  creature: RulesetCreature,
  at: (string | number)[],
  add: (path: (string | number)[], message: string) => void,
  narrowedByLayers: boolean,
): void {
  const combat = definition.combat;
  if (!combat) {
    return add(at, "This ruleset has no combat block, so it can't have creatures");
  }
  creature.keepsOn?.forEach((kept, keptIndex) => {
    if (!definition.sheet.live.conditions.some((condition) => condition.id === kept))
      add([...at, "keepsOn", keptIndex], `Unknown condition "${kept}"`);
  });
  const heldTags = new Set((definition.items?.tags ?? []).map((tag) => tag.id));
  creature.held?.forEach((thing, thingIndex) => {
    thing.tags.forEach((tag, tagIndex) => {
      if (!heldTags.has(tag)) add([...at, "held", thingIndex, "tags", tagIndex], `Unknown item tag "${tag}"`);
    });
  });
  if (creature.loot !== undefined && !definition.items?.lootTables?.some((table) => table.id === creature.loot)) {
    add([...at, "loot"], `Unknown loot table "${creature.loot}"`);
  }
  creature.inventory?.forEach((line, lineIndex) => {
    if (line.table !== undefined && !definition.items?.lootTables?.some((table) => table.id === line.table))
      add([...at, "inventory", lineIndex, "table"], `Unknown loot table "${line.table}"`);
  });
  const budgets = new Set(combat.economy.budgets.map((budget) => budget.id));
  const saves = new Set(definition.sheet.saves.map((save) => save.id));
  const abilities = new Set(definition.sheet.abilities.map((ability) => ability.id));
  const conditions = new Set(definition.sheet.live.conditions.map((condition) => condition.id));
  // Only checked where the ruleset says what its types are. One that declares none reads a type as
  // free text, exactly as a fight matches it.
  const damageTypes = combat.damageTypes ? new Set(combat.damageTypes.map((type) => type.trim().toLowerCase())) : null;

  const tiers = combat.threat?.tiers ?? [];
  if (tiers.length === 0) add([...at, "tier"], "This ruleset declares no threat tiers for a creature to sit on");
  else if (!tiers.some((tier) => tier.id === creature.tier)) {
    add([...at, "tier"], `Unknown threat tier "${creature.tier}"`);
  }

  for (const ability of Object.keys(creature.abilities ?? {})) {
    if (!abilities.has(ability)) add([...at, "abilities", ability], `Unknown ability "${ability}"`);
  }
  for (const save of Object.keys(creature.saves ?? {})) {
    if (!saves.has(save)) add([...at, "saves", save], `Unknown save "${save}"`);
  }
  const checks = new Set((combat.checks ?? []).map((check) => check.id));
  for (const check of Object.keys(creature.checks ?? {})) {
    if (!checks.has(check)) add([...at, "checks", check], `Unknown contest check "${check}"`);
  }
  if (creature.hiding) hidingTraitsIssues(definition, creature.hiding, [...at, "hiding"], add);
  if (creature.light && !combat.sight?.darkness) add([...at, "light"], "Light only works with combat.sight.darkness");
  creature.actions.forEach((action, index) => {
    if (action.sheds !== undefined && !combat.sight?.darkness)
      add([...at, "actions", index, "sheds"], "Light only works with combat.sight.darkness");
  });
  if (creature.unlit && !creature.actions.some((action) => action.sheds !== undefined && action.sheds !== "out"))
    add([...at, "unlit"], "A creature that starts with its light out needs an action that lights it");
  creature.lightOutWhile?.forEach((id, index) => {
    if (!conditions.has(id)) add([...at, "lightOutWhile", index], `Unknown condition "${id}"`);
  });
  if (creature.lightOutWhile && !creature.light && !creature.actions.some((action) => action.sheds !== undefined))
    add([...at, "lightOutWhile"], "A creature whose light goes out under a condition needs a light");
  // Its own modes on checks (1.291) name the sheet's skills.
  const skills = new Set(definition.sheet.skills.map((skill) => skill.id));
  creature.checkModes?.forEach((rule, ruleIndex) => {
    rule.skills.forEach((skill, skillIndex) => {
      if (!skills.has(skill)) add([...at, "checkModes", ruleIndex, "skills", skillIndex], `Unknown skill "${skill}"`);
    });
  });
  if (creature.passive !== undefined && !combat.hiding) {
    add([...at, "passive"], "A printed passive Perception is only used by hiding, so it needs combat.hiding");
  }
  // Its Regeneration (1.396) has no sheet to add anything off.
  if (creature.regenerates?.add) add([...at, "regenerates", "add"], 'A creature has no sheet to read "add" off');
  if (creature.hangsOn) hangsOnIssues(definition, creature.hangsOn, [...at, "hangsOn"], add, true);
  // Moved through by an ability the sheet declares (1.600).
  if (creature.passableBy && !definition.sheet.abilities.some((one) => one.id === creature.passableBy!.ability))
    add([...at, "passableBy", "ability"], `Unknown ability "${creature.passableBy.ability}"`);
  // What it may take as a standard action with another budget (1.291) is one the fight has.
  creature.actions.forEach((action, index) => {
    action.standard?.actions.forEach((name, nameIndex) => {
      if (!combat.standard?.includes(name)) {
        add([...at, "actions", index, "standard", "actions", nameIndex], `Unknown standard action "${name}"`);
      }
    });
  });
  if (creature.hover && !creature.speeds?.fly) add([...at, "hover"], "A creature that hovers needs a fly speed");
  // Bearing riders by weight (1.641) needs the fight to weigh them.
  if (creature.mountCarries && !combat.mounts?.weights)
    add([...at, "mountCarries"], "A mount that carries by weight needs combat.mounts.weights");
  if (creature.type !== undefined || creature.tags) {
    const kinds = combat.creatureTypes;
    if (!kinds) add([...at, creature.type !== undefined ? "type" : "tags"], "This ruleset declares no creature types");
    else {
      if (creature.type !== undefined && !kinds.types.some((one) => one.id === creature.type)) {
        add([...at, "type"], `Unknown creature type "${creature.type}"`);
      }
      creature.tags?.forEach((tag, index) => {
        if (!kinds.tags?.some((one) => one.id === tag)) add([...at, "tags", index], `Unknown creature tag "${tag}"`);
      });
    }
  }
  if (creature.size !== undefined) {
    if (!combat.sizes) add([...at, "size"], "This ruleset declares no sizes for a creature to be");
    else if (!combat.sizes.order.some((size) => size.id === creature.size)) {
      add([...at, "size"], `Unknown size "${creature.size}"`);
    }
  }
  const itemTags = new Set((definition.items?.tags ?? []).map((tag) => tag.id));
  for (const key of ["resist", "vulnerable", "immune"] as const) {
    creature[key]?.forEach((entry, index) => {
      const type = typeof entry === "string" ? entry : entry.type;
      const path = typeof entry === "string" ? [...at, key, index] : [...at, key, index, "type"];
      if (damageTypes && !damageTypes.has(type.trim().toLowerCase())) add(path, `Unknown damage type "${type}"`);
      // What gets through is a weapon item's tags, so they are the ruleset's item tags.
      if (typeof entry === "string") return;
      entry.except.forEach((tag, tagIndex) => {
        if (!itemTags.has(tag)) {
          add(
            [...at, key, index, "except", tagIndex],
            itemTags.size ? `Unknown item tag "${tag}"` : "This ruleset declares no item tags for a blow to carry",
          );
        }
      });
    });
  }
  // A track some level reads is shrugged off the same way (1.115): 5e's immunity to exhaustion.
  const leveled = new Set((combat.levels ?? []).flatMap((level) => (level.track ? [level.track] : [])));
  // A creature's senses are the fight's own (1.178), each with its range.
  const senses = new Set((combat.senses ?? []).map((sense) => sense.id));
  Object.keys(creature.senses ?? {}).forEach((sense) => {
    if (!senses.has(sense)) {
      add(
        [...at, "senses", sense],
        senses.size ? `Unknown sense "${sense}"` : "This ruleset declares no combat senses for a creature to have",
      );
    }
  });
  // And what sees through a teleport's smoke (1.279).
  creature.actions?.forEach((action, index) => {
    if (action.teleport?.smoke)
      sightIssues(definition, action.teleport.smoke.pierced, [...at, "actions", index, "teleport", "smoke"], add);
    // More dice for each step a call was paid (1.586) are the damage's own size.
    const sidesOf = (dice: string | undefined) => /d(\d+)/.exec(dice ?? "")?.[1];
    const perSides = sidesOf(action.perCallerStep?.dice);
    if (action.perCallerStep && !action.damage)
      add([...at, "actions", index, "perCallerStep"], '"perCallerStep" adds to the action\'s damage, so it has one');
    else if (perSides && sidesOf(action.damage?.dice) && perSides !== sidesOf(action.damage?.dice))
      add([...at, "actions", index, "perCallerStep"], '"perCallerStep" rolls dice the size of the damage\'s own');
  });
  const kinds = rulesetConditionKindIds(definition);
  creature.conditionImmunities?.forEach((condition, index) => {
    if (!conditions.has(condition) && !leveled.has(condition) && !kinds.has(condition)) {
      add([...at, "conditionImmunities", index], `Unknown condition "${condition}"`);
    }
  });
  if (creature.hardness !== undefined && !rulesetSpendsInitiative(combat)) {
    add([...at, "hardness"], HARDNESS_NEEDS_SPENDING);
  }
  // Soak is a pool fight's, by the health track's own kinds.
  if (creature.defend !== undefined && !combat.pool?.defend?.rolls && !combat.attackRoll?.defend)
    add([...at, "defend"], 'This fight\'s "pool" has no "defend" with rolls, so there is nothing to throw');
  if (typeof creature.defend === "object")
    for (const id of Object.keys(creature.defend))
      if (!combat.attackRoll?.defend?.rolls.some((roll) => roll.id === id))
        add([...at, "defend", id], `"${id}" is none of the rolls of "combat.attackRoll.defend"`);
  if (creature.guard && !combat.symbols?.guard)
    add([...at, "guard"], 'This fight\'s "symbols" has no "guard", so there is nothing to throw');
  if (creature.soak) {
    if (combat.kind === "symbol-pool") {
      // A symbol fight takes soak off the harm (1.382), where its `symbols` says it does.
      if (!combat.symbols?.soak)
        add([...at, "soak"], 'This fight\'s "symbols" says nothing about soak, so there is no way to take it');
    } else if (combat.kind !== "dice-pool") {
      // Armor where attacks are rolled at or under skill (1.893): `all` only.
      if (!combat.attackRoll?.armor)
        add([...at, "soak"], 'Soak is for a "dice-pool" or "symbol-pool" fight, or one with armor');
      else if (creature.soak.byKind) add([...at, "soak", "byKind"], "Armor is one number for every kind (all)");
    }
    // How soak is taken, thrown or off the dice, is the ruleset's to say, never the Engine's guess.
    else if (!combat.pool?.soak)
      add([...at, "soak"], 'This fight\'s "pool" says nothing about soak, so there is no way to take it');
    const health = combat.health;
    const kinds =
      "track" in health
        ? new Set(
            (definition.sheet.live.tracks.find((track) => track.id === health.track)?.kinds ?? []).map(
              (kind) => kind.id,
            ),
          )
        : null;
    for (const kind of Object.keys(creature.soak.byKind ?? {})) {
      if (!kinds) add([...at, "soak", "byKind", kind], "Soak by kind needs health to be a wound track with kinds");
      else if (!kinds.has(kind)) add([...at, "soak", "byKind", kind], `"${kind}" is not a kind of the health track`);
    }
  }
  // A pool fight throws damage dice of the ruleset's own die, so dice of another size would be a
  // number nobody could count successes on.
  const poolDie = combat.kind === "dice-pool" ? poolDieSides(definition) : undefined;
  const wrongDie = (dice: string | undefined, where: (string | number)[]) => {
    if (poolDie === undefined || dice === undefined) return;
    const sides = Number(/d(\d+)/.exec(dice)?.[1]);
    if (sides !== poolDie) add(where, `A "dice-pool" fight throws d${poolDie}s, so damage dice are d${poolDie}s`);
  };

  if (creature.sheet) creatureSheetIssues(definition, creature.sheet, [...at, "sheet"], add, narrowedByLayers);

  const catalogIds = new Set((definition.catalogs ?? []).map((catalog) => catalog.id));
  const byId = new Map<string, RulesetCreatureAction>();
  creature.actions.forEach((action, index) => {
    if (byId.has(action.id)) add([...at, "actions", index, "id"], `Duplicate action id "${action.id}"`);
    byId.set(action.id, action);
  });
  creature.actions.forEach((action, index) => {
    const path = [...at, "actions", index];
    if (!budgets.has(action.budget)) add([...path, "budget"], `Unknown budget "${action.budget}"`);
    if (action.brokenNextLair !== undefined) {
      if (!action.concentration)
        add([...path, "brokenNextLair"], "Only a creature action that uses concentration can be broken");
      else {
        const ids = typeof action.brokenNextLair === "string" ? [action.brokenNextLair] : action.brokenNextLair;
        ids.forEach((id, entry) => {
          const at = typeof action.brokenNextLair === "string" ? [] : [entry];
          if (!byId.get(id)?.lair) add([...path, "brokenNextLair", ...at], `"${id}" is not one of its lair actions`);
          else if (ids.indexOf(id) !== entry) add([...path, "brokenNextLair", ...at], `"${id}" is listed twice`);
        });
      }
    }
    if (action.draws && !budgets.has(action.draws.spends)) {
      add([...path, "draws", "spends"], `Unknown budget "${action.draws.spends}"`);
    }
    // Sent away on a budget of its own (1.610).
    const dismissal = action.calls?.dismissible;
    if (typeof dismissal === "object" && !budgets.has(dismissal.budget)) {
      add([...path, "calls", "dismissible", "budget"], `Unknown budget "${dismissal.budget}"`);
    }
    // Commanded on a budget, with the caller's own attack (1.707): a solar's Flying Sword.
    if (action.calls?.commandedWith !== undefined && !budgets.has(action.calls.commandedWith)) {
      add([...path, "calls", "commandedWith"], `Unknown budget "${action.calls.commandedWith}"`);
    }
    // Or through one of the caller's own actions (1.736): a chain devil's Multiattack.
    const commandedBy = action.calls?.commandedBy?.action;
    if (commandedBy !== undefined) {
      if (!creature.actions.some((one) => one.id === commandedBy))
        add([...path, "calls", "commandedBy", "action"], `No action "${commandedBy}" of this creature's`);
      if (action.calls?.commandedWith !== undefined)
        add([...path, "calls", "commandedBy"], "It must be commanded through an action or with a budget, not both");
    }
    const struckWith = action.calls?.fromCaller?.action;
    if (struckWith !== undefined) {
      const own = byId.get(struckWith);
      if (!own || own.toHit === undefined || !own.damage)
        add([...path, "calls", "fromCaller", "action"], `"${struckWith}" is not one of its attacks`);
    }
    // Engulfing (1.403): sizes the fight has, and a save the sheet has.
    if (action.engulf) {
      const sizes = definition.combat?.sizes;
      if (!sizes)
        add([...path, "engulf", "upToSize"], '"upToSize" reads combat.sizes, so the block declares "sizes" too');
      else if (!sizes.order.some((one) => one.id === action.engulf!.upToSize))
        add([...path, "engulf", "upToSize"], `Unknown size "${action.engulf.upToSize}"`);
      if (!definition.sheet.saves.some((one) => one.id === action.engulf!.save.save))
        add([...path, "engulf", "save", "save"], `Unknown save "${action.engulf.save.save}"`);
      if (action.area || action.targets !== undefined)
        add(
          [...path, "engulf"],
          "An engulf moves to a cell and takes in whoever is there, so remove its area and targets",
        );
      if (action.toHit !== undefined || action.save)
        add([...path, "engulf"], "An engulf uses its own save, so remove the action's attack roll and save");
      insideRoomIssues(definition, action.engulf.room, [...path, "engulf", "room"], add);
      if (action.engulf.room && action.engulf.atMost !== undefined)
        add([...path, "engulf", "room"], 'An engulf says how much it holds with "room" or "atMost", not both');
    }
    // Kept up on a budget the fight has (1.727), starting again the rounds of what it puts on.
    if (action.sustains) {
      if (!budgets.has(action.sustains.budget))
        add([...path, "sustains", "budget"], `Unknown budget "${action.sustains.budget}"`);
      if (!action.applies?.some((one) => typeof one.duration === "object" && typeof one.duration.rounds === "number"))
        add(
          [...path, "sustains"],
          '"sustains" starts again the rounds of what it puts on, so it applies a condition lasting some rounds',
        );
    }
    // Leaping onto whoever stands where it lands (1.725): a jump, so the fight has jumping.
    if (action.leapsOnto) {
      if (!combat.jumping) add([...path, "leapsOnto"], 'A leap is a jump, so the combat block has "jumping"');
      if (action.area || action.engulf)
        add([...path, "leapsOnto"], "A leap hits whoever stands where it lands, so remove its area and engulf");
      const noRoom = action.leapsOnto.noRoom;
      if (noRoom && !conditions.has(noRoom)) add([...path, "leapsOnto", "noRoom"], `Unknown condition "${noRoom}"`);
    }
    // Aimed only at whoever is this (1.405), as an entry's own reads.
    if (action.targetTypes) targetTestIssues(definition, { targetTypes: action.targetTypes }, path, add);
    // Once every attack in a sequence hit (1.405): a sequence's, with conditions it knows and an action
    // of its own to use.
    const allHit = action.allHit;
    if (allHit) {
      const where = [...path, "allHit"];
      if (!action.sequence) add(where, '"allHit" is what a sequence does once all of it hit, so it has a "sequence"');
      else if (!action.sequence.some((step) => byId.get(step.action)?.toHit !== undefined))
        add(where, '"allHit" needs a sequence with an attack roll in it');
      targetIsIssues(definition, allHit.targetIs, [...where, "targetIs"], add);
      allHit.applies?.forEach((applies, appliesIndex) => {
        const at = [...where, "applies", appliesIndex];
        if (!conditions.has(applies.condition)) add([...at, "condition"], `Unknown condition "${applies.condition}"`);
        escapeDcIssues(definition, applies, at, add);
        if (applies.when) add([...at, "when"], 'A creature has no sheet to read "when" off');
        if (applies.saveEnds && !saves.has(applies.saveEnds.save))
          add([...at, "saveEnds", "save"], `Unknown save "${applies.saveEnds.save}"`);
      });
      if (allHit.uses !== undefined) {
        const used = byId.get(allHit.uses);
        if (!used) add([...where, "uses"], `"${allHit.uses}" is not one of its actions`);
        else if (used.sequence || used.id === action.id)
          add([...where, "uses"], `"${allHit.uses}" is a sequence, which another sequence does not use`);
      }
    }
    if (action.ability !== undefined && !definition.sheet.abilities.some((one) => one.id === action.ability)) {
      add([...path, "ability"], `Unknown ability "${action.ability}"`);
    }
    componentIssues(definition, action.components, [...path, "components"], add);
    if (action.damage?.type && damageTypes && !damageTypes.has(action.damage.type.trim().toLowerCase())) {
      add([...path, "damage", "type"], `Unknown damage type "${action.damage.type}"`);
    }
    action.damage?.qualities?.forEach((tag, tagIndex) => {
      if (!itemTags.has(tag)) {
        add(
          [...path, "damage", "qualities", tagIndex],
          itemTags.size ? `Unknown item tag "${tag}"` : "This ruleset declares no item tags for a blow to carry",
        );
      }
    });
    action.qualities?.forEach((tag, tagIndex) => {
      if (!itemTags.has(tag)) {
        add(
          [...path, "qualities", tagIndex],
          itemTags.size ? `Unknown item tag "${tag}"` : "This ruleset declares no item tags for an action to carry",
        );
      }
    });
    wrongDie(action.damage?.dice, [...path, "damage", "dice"]);
    action.damage?.alternatives?.forEach((alternative, alternativeIndex) =>
      wrongDie(alternative.dice, [...path, "damage", "alternatives", alternativeIndex, "dice"]),
    );
    action.damage?.plus?.forEach((clause, clauseIndex) =>
      wrongDie(clause.dice, [...path, "damage", "plus", clauseIndex, "dice"]),
    );
    // Every second amount on the blow is held to the same names the first one is, and a save of its
    // own needs a number to be rolled against: the clause's, the action's, or nothing at all.
    action.damage?.plus?.forEach((clause, clauseIndex) => {
      const where = [...path, "damage", "plus", clauseIndex];
      if (clause.type && damageTypes && !damageTypes.has(clause.type.trim().toLowerCase())) {
        add([...where, "type"], `Unknown damage type "${clause.type}"`);
      }
      if (!clause.save) return;
      if (!saves.has(clause.save.save)) add([...where, "save", "save"], `Unknown save "${clause.save.save}"`);
      if (clause.save.difficulty === undefined && !action.save && action.saveDifficulty === undefined) {
        add([...where, "save", "difficulty"], "This clause's save needs a difficulty");
      }
    });
    if (action.save && !saves.has(action.save.save)) {
      add([...path, "save", "save"], `Unknown save "${action.save.save}"`);
    }
    if (action.save?.or && !saves.has(action.save.or)) add([...path, "save", "or"], `Unknown save "${action.save.or}"`);
    // A lowered maximum (1.203) is a save against a blow, and only health in points has one to lower.
    if (action.reducesMax) {
      reducesMaxIssues(definition, action.reducesMax, [...path, "reducesMax"], add);
      if (action.reducesMax.onFailedSave && !action.save) {
        add([...path, "reducesMax", "onFailedSave"], '"onFailedSave" follows the action\'s own save, so it has one');
      }
      if (!action.damage)
        add([...path, "reducesMax"], "A maximum is lowered by the damage taken, so the entry needs damage");
    }
    if (action.drain && !action.damage)
      add([...path, "drain"], "A drain returns the damage an attack dealt, so the action must deal damage");
    targetHoldsIssues(definition, action.targetHolds, [...path, "targetHolds"], add);
    targetTestIssues(definition, { plus: action.damage?.plus }, [...path, "damage"], add);
    targetTestIssues(definition, { applies: action.applies, save: action.save }, path, add);
    if (action.forms) {
      shapeFormsIssues(definition, action.applies, path, add);
      // A stat block has no sheet to read its own cap off.
      if (action.forms.upTo?.at) add([...path, "forms", "upTo", "at"], 'A creature has no sheet to read "at" off');
      action.forms.without?.forEach((bar, barIndex) => {
        if (bar.unless)
          add([...path, "forms", "without", barIndex, "unless"], 'A creature has no sheet to read "unless" off');
      });
    }
    // What it ends is held to the names a catalog entry's cures are (1.261).
    if (action.ends) cureIssues(definition, { ends: action.ends }, path, add);
    action.applies?.forEach((applies, appliesIndex) => {
      const where = [...path, "applies", appliesIndex];
      if (!conditions.has(applies.condition)) add([...where, "condition"], `Unknown condition "${applies.condition}"`);
      escapeDcIssues(definition, applies, where, add);
      // A stat block has no sheet: what it applies is written down, never read off one.
      if (applies.when) add([...where, "when"], 'A creature has no sheet to read "when" off');
      if (applies.saveEnds && !saves.has(applies.saveEnds.save)) {
        add([...where, "saveEnds", "save"], `Unknown save "${applies.saveEnds.save}"`);
      }
    });
    // The rest that frees what it spares on a sheet (1.674).
    const sparedUntil = action.oncePerTarget?.until;
    if (sparedUntil && !definition.rests.some((rest) => rest.id === sparedUntil)) {
      add([...path, "oncePerTarget", "until"], `Unknown rest "${sparedUntil}"`);
    }
    // What those it carries away hold is the ruleset's own (1.685).
    const carried = action.dismisses && action.dismisses !== true ? action.dismisses.carries?.condition : undefined;
    if (carried && !conditions.has(carried)) {
      add([...path, "dismisses", "carries", "condition"], `Unknown condition "${carried}"`);
    }
    // What it puts on whoever it drops (1.677), held to the same names; steadying needs dying rules.
    action.onFell?.applies?.forEach((applies, appliesIndex) => {
      const where = [...path, "onFell", "applies", appliesIndex];
      if (!conditions.has(applies.condition)) add([...where, "condition"], `Unknown condition "${applies.condition}"`);
      if (applies.when) add([...where, "when"], 'A creature has no sheet to read "when" off');
    });
    if (action.onFell?.stabilizes && !definition.combat?.dying) {
      add([...path, "onFell", "stabilizes"], "Stabilizing the dying needs a combat block with a dying rule");
    }
    // What a bad failure puts on instead (1.673), held to the same names.
    action.save?.failedBy?.applies.forEach((applies, appliesIndex) => {
      const where = [...path, "save", "failedBy", "applies", appliesIndex];
      if (!conditions.has(applies.condition)) add([...where, "condition"], `Unknown condition "${applies.condition}"`);
      if (applies.when) add([...where, "when"], 'A creature has no sheet to read "when" off');
    });
    // A charge's clauses, save and conditions are held to the same names the blow's own are (1.186).
    const charge = action.charge;
    if (charge) {
      const where = [...path, "charge"];
      charge.plus?.forEach((clause, clauseIndex) => {
        wrongDie(clause.dice, [...where, "plus", clauseIndex, "dice"]);
        if (clause.type && damageTypes && !damageTypes.has(clause.type.trim().toLowerCase())) {
          add([...where, "plus", clauseIndex, "type"], `Unknown damage type "${clause.type}"`);
        }
        if (clause.save && !saves.has(clause.save.save)) {
          add([...where, "plus", clauseIndex, "save", "save"], `Unknown save "${clause.save.save}"`);
        }
        if (clause.save && clause.save.difficulty === undefined && !charge.save && !action.save) {
          add([...where, "plus", clauseIndex, "save", "difficulty"], "This clause's save needs a difficulty");
        }
      });
      targetTestIssues(definition, { plus: charge.plus, applies: charge.applies }, where, add);
      if (charge.save && !saves.has(charge.save.save))
        add([...where, "save", "save"], `Unknown save "${charge.save.save}"`);
      charge.applies?.forEach((applies, appliesIndex) => {
        const at = [...where, "applies", appliesIndex];
        if (!conditions.has(applies.condition)) add([...at, "condition"], `Unknown condition "${applies.condition}"`);
        if (applies.when) add([...at, "when"], 'A creature has no sheet to read "when" off');
        if (applies.saveEnds && !saves.has(applies.saveEnds.save)) {
          add([...at, "saveEnds", "save"], `Unknown save "${applies.saveEnds.save}"`);
        }
        if (applies.saveEnds && !charge.save && !action.save && action.saveDifficulty === undefined) {
          add([...at, "saveEnds"], "A condition that ends on a save needs a difficulty for that save");
        }
      });
    }
    // What a reaction answers is named by catalog, so it has to be one this ruleset has.
    if (action.reaction?.cancelSave && !saves.has(action.reaction.cancelSave.save))
      add([...path, "reaction", "cancelSave", "save"], `Unknown save "${action.reaction.cancelSave.save}"`);
    if (action.reaction) reactionAgainstIssues(catalogIds, action.reaction, [...path, "reaction"], add);
    for (const key of ["criticalCost", "pierce"] as const) {
      if (action[key] !== undefined && combat.kind !== "symbol-pool") add([...path, key], SYMBOL_BLOW_ONLY);
    }
    // Upgraded dice are some of a symbol fight's to-hit dice (1.382).
    if (action.upgrades !== undefined) {
      if (combat.kind !== "symbol-pool") add([...path, "upgrades"], 'Upgraded dice are for a "symbol-pool" fight');
      else if (
        definition.resolution.kind === "symbol-pool" &&
        (definition.resolution.pool.build === "sum" || !definition.resolution.pool.upgrade)
      ) {
        add([...path, "upgrades"], "The ruleset's symbol pool has no upgraded dice to throw");
      } else if (action.toHit === undefined) add([...path, "upgrades"], "Upgraded dice must be some of its toHit dice");
      else if (action.upgrades > Math.max(0, action.toHit)) {
        add([...path, "upgrades"], `Only its ${Math.max(0, action.toHit)} toHit dice can be upgraded`);
      }
    }
    // A creature has no sheet to read a check off, so its own number is written down (1.116).
    if (action.reaction?.above) {
      if (combat.kind === "dice-pool" || combat.kind === "symbol-pool") {
        add(
          [...path, "reaction", "above"],
          `A "${combat.kind}" fight counts successes, so it has no DC for a check to meet`,
        );
      }
      if (!creature.sheet && action.reaction.above.check.const === undefined) {
        add([...path, "reaction", "above", "check"], 'A creature without a sheet writes its check as { "const": n }');
      }
    }
    // What follows a charge (1.546) is one of its actions, a budget and conditions it knows; the
    // charging action itself once more (1.574), a warhorse's hooves.
    const then = action.charge?.then;
    if (then) {
      const next = byId.get(then.action);
      if (!next) add([...path, "charge", "then", "action"], `Unknown action "${then.action}"`);
      if (!combat.economy.budgets.some((one) => one.id === then.budget))
        add([...path, "charge", "then", "budget"], `Unknown budget "${then.budget}"`);
      then.targetHolds?.forEach((condition, index) => {
        if (!definition.sheet.live.conditions.some((one) => one.id === condition))
          add([...path, "charge", "then", "targetHolds", index], `Unknown condition "${condition}"`);
      });
    }
    // Whom its riders go on is the fight's own kinds and sizes (1.698).
    targetIsIssues(definition, action.ridersIs, [...path, "ridersIs"], add);
    // Each side of its contest throws one of the fight's checks (1.695).
    (["attacker", "defender"] as const).forEach((side) => {
      action.contest?.[side].forEach((check, checkIndex) => {
        if (!combat.checks?.some((one) => one.id === check))
          add([...path, "contest", side, checkIndex], `Unknown check "${check}"`);
      });
    });
    // Each use's own action (1.687): another plain action of this block.
    action.byUse?.forEach((id, idIndex) => {
      const where: (string | number)[] = [...path, "byUse", idIndex];
      const named = byId.get(id);
      if (!named) return add(where, `Unknown action "${id}"`);
      if (named.id === action.id) return add(where, "An action can't name itself for a use");
      if (named.byUse || named.sequence || named.reaction || named.lair || named.signature)
        add(where, `"${id}" is not a plain action, so a use cannot make it`);
    });
    action.sequence?.forEach((step, stepIndex) => {
      const where: (string | number)[] = [...path, "sequence", stepIndex, "action"];
      const named = byId.get(step.action);
      if (!named) return add(where, `Unknown action "${step.action}"`);
      if (named.id === action.id) return add(where, "A sequence can't name itself");
      // A reaction waits for its moment, so it is never one of the strikes a turn's action makes.
      if (named.reaction) return add(where, `"${step.action}" is a reaction, so no sequence can make it`);
      // One budget, one list of strikes. A sequence of sequences would spend one budget on a tree,
      // and there would be nothing left to say how deep it may go.
      if (named.sequence) add(where, `"${step.action}" is a sequence, and a sequence cannot name another`);
      // A signature action is bought with points while somebody else is acting. Inside a sequence it
      // would be had for a budget on the creature's own turn, which is neither.
      if (named.signature) add(where, `"${step.action}" is bought with points, so a sequence cannot name it`);
      // Nor a lair's (1.315), taken on its own count.
      if (named.lair) add(where, `"${step.action}" is a lair action, so a sequence cannot name it`);
    });
    // A blink dog's bite before or after its teleport (1.280): one of its other plain actions.
    const strike = action.teleport?.strike;
    if (strike) {
      const where: (string | number)[] = [...path, "teleport", "strike"];
      const named = byId.get(strike);
      if (!named) add(where, `Unknown action "${strike}"`);
      else if (named.id === action.id)
        add(where, "A teleport's strike must be another action, not the teleport itself");
      else if (named.reaction || named.sequence || named.teleport || named.signature || named.lair)
        add(
          where,
          `"${strike}" is a reaction, a sequence, a teleport or bought with points, so it is no teleport's strike`,
        );
    }
  });

  // Actions that recharge together roll one set of dice for it (1.186), so they all name the same.
  const groups = new Map<string, NonNullable<RulesetCreatureAction["recharge"]>>();
  creature.actions.forEach((action, index) => {
    const group = action.recharge?.group;
    if (!group) return;
    const first = groups.get(group);
    if (!first) return void groups.set(group, action.recharge!);
    const same =
      first.from === action.recharge!.from &&
      first.dice.count === action.recharge!.dice.count &&
      first.dice.sides === action.recharge!.dice.sides;
    if (!same)
      add(
        [...at, "actions", index, "recharge"],
        `Actions recharging as "${group}" roll the same dice from the same number`,
      );
  });
  for (const [group] of groups) {
    if (creature.actions.filter((action) => action.recharge?.group === group).length < 2) {
      add([...at, "actions"], `Only one action recharges as "${group}": a group shares its roll with another`);
    }
  }

  // What it has back every turn (1.549) is the fight's own budgets.
  creature.refillsEveryTurn?.forEach((budget, index) => {
    if (definition.combat && !definition.combat.economy.budgets.some((one) => one.id === budget))
      add([...at, "refillsEveryTurn", index], `Unknown budget "${budget}"`);
  });
  // What many heads hold (1.550) is the ruleset's own conditions; a strike per head needs heads.
  creature.heads?.whileMany?.forEach((id, index) => {
    if (!definition.sheet.live.conditions.some((one) => one.id === id))
      add([...at, "heads", "whileMany", index], `Unknown condition "${id}"`);
  });
  creature.actions.forEach((action, actionIndex) =>
    action.sequence?.forEach((step, index) => {
      if (step.perHead && !creature.heads)
        add(
          [...at, "actions", actionIndex, "sequence", index, "perHead"],
          "A strike made once per head needs a creature with heads",
        );
      // Made after an earlier step hit (1.643): that step is an attack, and comes first.
      if (step.ifHit !== undefined) {
        const where = [...at, "actions", actionIndex, "sequence", index, "ifHit"];
        const earlier = step.ifHit < index ? action.sequence![step.ifHit] : undefined;
        if (!earlier) add(where, "A step made after another hit must name an earlier step of its sequence");
        else if (creature.actions.find((one) => one.id === earlier.action)?.toHit === undefined)
          add(where, `"${earlier.action}" rolls no attack, so nothing can follow it hitting`);
      }
    }),
  );
  // A sequence its maker may leave parts of out (1.643) still does something, in at most 8 ways.
  creature.actions.forEach((action, actionIndex) => {
    const optional = action.sequence?.filter((step) => step.optional).length ?? 0;
    if (optional === 0) return;
    if (optional === action.sequence!.length)
      add([...at, "actions", actionIndex, "sequence"], "A sequence needs at least one step that isn't optional");
    else if (optional > 3) add([...at, "actions", actionIndex, "sequence"], "A sequence has at most 3 optional steps");
  });
  // A rampage (1.545) is one of its own actions, bought with one of the fight's budgets.
  if (creature.rampage) {
    if (!creature.actions.some((one) => one.id === creature.rampage!.action))
      add([...at, "rampage", "action"], `Unknown action "${creature.rampage.action}"`);
    if (definition.combat && !definition.combat.economy.budgets.some((one) => one.id === creature.rampage!.budget))
      add([...at, "rampage", "budget"], `Unknown budget "${creature.rampage.budget}"`);
  }
  // What its turn's roll puts on it (1.543) is the ruleset's own conditions, and can be rolled.
  creature.rollsAtTurnStart?.forEach((rule, ruleIndex) => {
    rule.applies.forEach((entry, index) => {
      if (!definition.sheet.live.conditions.some((one) => one.id === entry.condition))
        add(
          [...at, "rollsAtTurnStart", ruleIndex, "applies", index, "condition"],
          `Unknown condition "${entry.condition}"`,
        );
    });
    const top = /^(\d+)d(\d+)(?:\s*\+\s*(\d+))?$/.exec(rule.dice.trim());
    if (top && rule.atLeast > Number(top[1]) * Number(top[2]) + Number(top[3] ?? 0))
      add([...at, "rollsAtTurnStart", ruleIndex, "atLeast"], "Its dice can never roll this number");
  });
  // Its phase (1.894) puts the ruleset's own conditions on it, and leaves it something to do before and after.
  creature.phase?.applies?.forEach((entry, index) => {
    if (!definition.sheet.live.conditions.some((one) => one.id === entry.condition))
      add([...at, "phase", "applies", index, "condition"], `Unknown condition "${entry.condition}"`);
  });
  creature.actions.forEach((action, index) => {
    if (action.inPhase !== undefined && !creature.phase)
      add([...at, "actions", index, "inPhase"], "Only a creature with a phase has actions of one");
  });
  for (const phase of [true, false])
    if (creature.phase && creature.actions.length && creature.actions.every((action) => action.inPhase === phase))
      add([...at, "actions"], `It has nothing to do ${phase ? "before" : "once"} its phase begins`);
  // What harm puts on it (1.542) is the ruleset's own conditions.
  creature.whenHarmedBy?.forEach((rule, ruleIndex) =>
    rule.applies.forEach((entry, index) => {
      if (!definition.sheet.live.conditions.some((one) => one.id === entry.condition))
        add(
          [...at, "whenHarmedBy", ruleIndex, "applies", index, "condition"],
          `Unknown condition "${entry.condition}"`,
        );
    }),
  );
  // What it does as it dies (1.540) is a burst around it, with the ruleset's own saves and conditions.
  if (creature.onDeath) {
    const path = [...at, "onDeath"];
    if (!creature.onDeath.area?.around)
      add([...path, "area"], "What it does as it dies must be a burst centred on it (area around)");
    const save = creature.onDeath.save?.save;
    if (save !== undefined && !definition.sheet.saves.some((one) => one.id === save))
      add([...path, "save", "save"], `Unknown save "${save}"`);
    creature.onDeath.applies?.forEach((entry, index) => {
      if (!definition.sheet.live.conditions.some((one) => one.id === entry.condition))
        add([...path, "applies", index, "condition"], `Unknown condition "${entry.condition}"`);
    });
    // An area it leaves behind stays where it fell, after it is gone.
    const zone = creature.onDeath.zone;
    if (zone && (!zone.outlasts || zone.anchor !== "point"))
      add([...path, "zone"], 'An area left as it dies stays where it fell after it is gone (anchor "point", outlasts)');
    if (zone?.obscures) sightIssues(definition, zone.obscures.pierced, [...path, "zone", "obscures"], add);
  }
  // Every rider names this block's own actions and this ruleset's own damage types.
  const riderIds = new Set<string>();
  creature.riders?.forEach((rider, index) => {
    const path = [...at, "riders", index];
    wrongDie(rider.amount.dice, [...path, "amount", "dice"]);
    if (riderIds.has(rider.id)) add([...path, "id"], `Duplicate rider id "${rider.id}"`);
    riderIds.add(rider.id);
    if (rider.type && damageTypes && !damageTypes.has(rider.type.trim().toLowerCase())) {
      add([...path, "type"], `Unknown damage type "${rider.type}"`);
    }
    rider.actions?.forEach((id, actionIndex) => {
      if (!byId.has(id)) add([...path, "actions", actionIndex], `Unknown action "${id}"`);
    });
  });
}

/** The skills and saves a condition, a level or an item's effect names, each one the sheet declares:
 *  its own `skills`, `saves` and `failsSaves`, and each modifier's `skills` and `saves`. */
/** A `keepsOn` line's `when` (1.653) reads the sheet as anything worked out in play does. */
export function keptWhenIssues(
  definition: RulesetDefinition,
  kept: RulesetKeptOn,
  at: (string | number)[],
  add: (path: (string | number)[], message: string) => void,
): void {
  if (typeof kept === "string") return;
  const names = rulesetSheetNames(definition.sheet, definition.items);
  for (const issue of rulesetValueRefIssues(kept.when, names, names.derived, true))
    add([...at, "when", issue.key], issue.message);
}

export function effectNameIssues(
  entry: {
    skills?: string[];
    saves?: string[];
    failsSaves?: string[];
    evasion?: string[];
    modifiers?: Array<{
      skills?: string[];
      saves?: string[];
      ability?: string;
      abilities?: string[];
      against?: { conditions?: string[]; damage?: string[]; from?: RulesetTargetIs };
      from?: RulesetTargetIs;
      at?: RulesetTargetIs;
      atLeast?: number | RulesetValueRef;
      add?: RulesetValueRef;
      atTypesIn?: string[];
    }>;
  },
  skills: ReadonlySet<string>,
  saves: ReadonlySet<string>,
  abilities: ReadonlySet<string>,
  definition: RulesetDefinition,
  at: (string | number)[],
  add: (path: (string | number)[], message: string) => void,
): void {
  const each = (ids: string[] | undefined, known: ReadonlySet<string>, path: (string | number)[], what: string) =>
    ids?.forEach((id, index) => {
      if (!known.has(id)) add([...path, index], `Unknown ${what} "${id}"`);
    });
  each(entry.skills, skills, [...at, "skills"], "skill");
  each(entry.saves, saves, [...at, "saves"], "save");
  each(entry.failsSaves, saves, [...at, "failsSaves"], "save");
  each(entry.evasion, saves, [...at, "evasion"], "save");
  entry.modifiers?.forEach((modifier, index) => {
    // A floor read off the holder's sheet (1.406) reads what the sheet has.
    if (typeof modifier.atLeast === "object") {
      const names = rulesetSheetNames(definition.sheet, definition.items);
      for (const found of rulesetValueRefIssues(modifier.atLeast, names, names.derived)) {
        add([...at, "modifiers", index, "atLeast", found.key], found.message);
      }
    }
    // What a modifier adds off the holder's sheet (1.413).
    if (modifier.add) {
      const names = rulesetSheetNames(definition.sheet, definition.items);
      for (const found of rulesetValueRefIssues(modifier.add, names, names.derived)) {
        add([...at, "modifiers", index, "add", found.key], found.message);
      }
    }
    if (modifier.ability !== undefined && !abilities.has(modifier.ability)) {
      add([...at, "modifiers", index, "ability"], `Unknown ability "${modifier.ability}"`);
    }
    // The sheet's own choices it reads (1.429): a text or enum field each.
    modifier.atTypesIn?.forEach((id, fieldIndex) => {
      const issue = choiceFieldIssue(definition, id);
      if (issue) add([...at, "modifiers", index, "atTypesIn", fieldIndex], issue);
    });
    each(modifier.skills, skills, [...at, "modifiers", index, "skills"], "skill");
    each(modifier.abilities, abilities, [...at, "modifiers", index, "abilities"], "ability");
    each(modifier.saves, saves, [...at, "modifiers", index, "saves"], "save");
    targetIsIssues(definition, modifier.from, [...at, "modifiers", index, "from"], add);
    targetIsIssues(definition, modifier.at, [...at, "modifiers", index, "at"], add);
    targetIsIssues(definition, modifier.against?.from, [...at, "modifiers", index, "against", "from"], add);
    const against = [...at, "modifiers", index, "against"];
    each(
      modifier.against?.conditions,
      new Set(definition.sheet.live.conditions.map((one) => one.id)),
      [...against, "conditions"],
      "condition",
    );
    if (definition.combat?.damageTypes) {
      each(
        modifier.against?.damage?.map((type) => type.trim().toLowerCase()),
        new Set(definition.combat.damageTypes.map((type) => type.trim().toLowerCase())),
        [...against, "damage"],
        "damage type",
      );
    }
  });
}

/** Why a sheet field cannot hold a choice the Engine reads by its words (1.429), or null when it can:
 *  a text or enum field the sheet has. */
export function choiceFieldIssue(definition: RulesetDefinition, id: string): string | null {
  const field = definition.sheet.fields.find((one) => one.id === id);
  if (!field) return `Unknown field "${id}"`;
  return field.type === "text" || field.type === "enum"
    ? null
    : `"${id}" is a ${field.type} field; a choice is text or enum`;
}

/** Everything an entry must satisfy against the ruleset that declares it. */
/** An item against the ruleset's `items` block: every name it uses is one the block declares, and
 *  every stat value is one that stat could hold. */
export function itemIssues(
  definition: RulesetDefinition,
  item: RulesetCatalogItem,
  at: (string | number)[],
  add: (path: (string | number)[], message: string) => void,
): void {
  const items = definition.items;
  if (!items) return add(at, "This ruleset has no items block, so it can't have items");
  if (!items.categories.some((category) => category.id === item.category)) {
    add([...at, "category"], `Unknown item category "${item.category}"`);
  }
  if (item.rarity !== undefined) {
    if (!items.rarities?.length) add([...at, "rarity"], "This ruleset declares no rarities");
    else if (!items.rarities.some((rarity) => rarity.id === item.rarity)) {
      add([...at, "rarity"], `Unknown rarity "${item.rarity}"`);
    }
  }
  const tags = new Set((items.tags ?? []).map((tag) => tag.id));
  const tagged = new Set<string>();
  item.tags?.forEach((tag, index) => {
    if (!tags.has(tag)) add([...at, "tags", index], `Unknown item tag "${tag}"`);
    else if (tagged.has(tag)) add([...at, "tags", index], `Duplicate item tag "${tag}"`);
    tagged.add(tag);
  });
  for (const message of rulesetListRowIssues({ columns: items.stats ?? [] }, item.stats ?? {}, "Stat")) {
    add([...at, "stats"], message);
  }
  // What it deals whoever takes it up (1.701) comes off their health, in a type of the ruleset's.
  item.touchHarms?.forEach((line, index) => {
    const types = definition.combat?.damageTypes;
    if (line.type !== undefined && types && !types.some((one) => one.toLowerCase() === line.type!.toLowerCase()))
      add([...at, "touchHarms", index, "type"], `Unknown damage type "${line.type}"`);
  });
  if (item.touchHarms && !(definition.combat?.health ?? definition.battle?.health))
    add([...at, "touchHarms"], "What an item deals is taken from health, so the ruleset must define health");
  // What it adds while its wearer meets what a line asks (1.700): number stats of the ruleset's.
  item.statsIf?.forEach((line, index) => {
    for (const id of Object.keys(line.add)) {
      const stat = items.stats?.find((one) => one.id === id);
      if (!stat) add([...at, "statsIf", index, "add", id], `Unknown stat "${id}"`);
      else if (stat.type !== "number") add([...at, "statsIf", index, "add", id], `"${id}" is not a number stat`);
    }
  });
  const slots = new Map((items.slots ?? []).map((slot) => [slot.id, slot]));
  for (const [id, count] of Object.entries(item.slots ?? {})) {
    const slot = slots.get(id);
    if (!slot) add([...at, "slots", id], `Unknown slot "${id}"`);
    else if (count > slot.count) add([...at, "slots", id], `A character has ${slot.count} of slot "${id}"`);
  }
  if (
    item.cost &&
    !(items.currencies ?? []).some((family) => family.units.some((unit) => unit.id === item.cost!.unit))
  ) {
    add(
      [...at, "cost", "unit"],
      items.currencies?.length ? `Unknown currency unit "${item.cost.unit}"` : "This ruleset declares no currencies",
    );
  }
  if (item.worth !== undefined && item.cost) add([...at, "worth"], "An item has a cost or a worth, not both");
  if (item.binds && !items.binding) add([...at, "binds"], "This ruleset declares no binding, so nothing can be bound");
  if (item.sold) {
    if (!items.market) add([...at, "sold"], "This ruleset declares no market, so nothing can be sold");
    else if (item.sold.place !== undefined && !items.market.places.some((place) => place.id === item.sold!.place)) {
      add([...at, "sold", "place"], `Unknown place "${item.sold.place}"`);
    }
  }
  if (item.passesFor !== undefined && item.service) add([...at, "passesFor"], "A service can't be a fake");
  if (item.service) {
    // Bought and never carried: it costs something, and nothing about carrying or using it applies.
    if (!item.cost) add([...at, "service"], "A service is bought, so it needs a cost");
    for (const key of ["slots", "stack", "binds", "worn", "carried", "requires", "attack", "use", "charges"] as const) {
      if (item[key] !== undefined) add([...at, key], "A service is never carried, so it has no " + key);
    }
  }
  const skills = new Set(definition.sheet.skills.map((skill) => skill.id));
  const saves = new Set(definition.sheet.saves.map((save) => save.id));
  const abilities = new Map(definition.sheet.abilities.map((ability) => [ability.id, ability]));
  for (const key of ["worn", "carried"] as const) {
    const effect = item[key];
    if (!effect) continue;
    effectNameIssues(effect, skills, saves, new Set(abilities.keys()), definition, [...at, key], add);
    itemHideIssues(definition, effect, [...at, key], add);
    senseRangeIssues(definition, effect.senses, [...at, key], add);
    for (const [id, change] of Object.entries(effect.abilities ?? {})) {
      const ability = abilities.get(id);
      if (!ability) add([...at, key, "abilities", id], `Unknown ability "${id}"`);
      else if ("set" in change && (change.set < ability.min || change.set > ability.max)) {
        add([...at, key, "abilities", id, "set"], `"${id}" runs from ${ability.min} to ${ability.max}`);
      }
    }
  }
  if (item.requires) {
    // Read off the wearer's sheet with their live state and items, as anything worked out in play is.
    const names = rulesetSheetNames(definition.sheet, definition.items);
    item.requires.forEach((requirement, index) => {
      const path = [...at, "requires", index];
      for (const issue of rulesetValueRefIssues(requirement.value, names, names.derived, true)) {
        add([...path, "value", issue.key], issue.message);
      }
      effectNameIssues(
        requirement.otherwise,
        skills,
        saves,
        new Set(abilities.keys()),
        definition,
        [...path, "otherwise"],
        add,
      );
      itemHideIssues(definition, requirement.otherwise, [...path, "otherwise"], add);
      senseRangeIssues(definition, requirement.otherwise.senses, [...path, "otherwise"], add);
    });
  }
  if (item.attack) attackIssues(definition, item, item.attack, [...at, "attack"], add);
  const toggle = item.toggle;
  if (toggle && definition.combat && !definition.combat.economy.budgets.some((one) => one.id === toggle.budget)) {
    add([...at, "toggle", "budget"], `Unknown budget "${toggle.budget}"`);
  }
  // Slots freed while on (1.706): only an item that takes some.
  if (toggle?.freesSlots && !Object.values(item.slots ?? {}).some((count) => count > 0)) {
    add([...at, "toggle", "freesSlots"], 'An item that frees its slots while on takes some: give it "slots"');
  }
  item.attack?.plus?.forEach((clause, index) => {
    if (clause.when === "toggled" && !toggle) {
      add([...at, "attack", "plus", index, "when"], 'A clause dealt while the item is on needs the item\'s "toggle"');
    }
  });
  // Ammunition's own clauses (1.657): drawn by a weapon by its tag, so it has one, and never dealt
  // while switched on, since ammunition has no switch of its own.
  if (item.ammoRider) {
    if (!item.tags?.length) {
      add([...at, "ammoRider"], "Ammunition is found by its tag, so an item with an ammoRider needs a tag");
    }
    item.ammoRider.plus.forEach((clause, index) => {
      plusClauseIssues(definition, clause, [...at, "ammoRider", "plus", index], add);
      if (clause.when === "toggled") {
        add(
          [...at, "ammoRider", "plus", index, "when"],
          "Ammunition can't be switched, so its clause always applies, or applies on a critical hit",
        );
      }
    });
  }
  if (item.use) useIssues(definition, item, item.use, [...at, "use"], add);
  item.moreUses?.forEach((more, index) =>
    useIssues(definition, item, more.use, [...at, "moreUses", index, "use"], add),
  );
  // Only further uses, where they are rolled for (1.749): a Necklace of Prayer Beads' beads.
  if (item.moreUses && !item.use && !item.moreUsesRolled)
    add([...at, "moreUses"], 'More uses go beside a "use", or are rolled for ("moreUsesRolled")');
  // What holds only while something of the item is left (1.732).
  for (const side of ["worn", "carried"] as const) {
    const effect = item[side];
    effect?.whileLeft?.forEach((line, index) => {
      const path = [...at, side, "whileLeft", index];
      for (const key of line.keys) {
        if (key === "whileLeft" || (effect as Record<string, unknown>)[key] === undefined)
          add([...path, "keys"], `"${key}" is not something this effect does`);
      }
      if (line.charges && !item.charges) add([...path, "charges"], "The item has no charges, so it can't hold this");
      if (line.uses !== undefined && !item.moreUses?.some((more) => more.label === line.uses && more.uses))
        add([...path, "uses"], `No further use "${line.uses}" that counts its own uses`);
    });
  }
  // What a use rolls for (1.559): its rows are uses of their own, none rolling again.
  item.useTable?.forEach((row, index) => {
    if (!row.use) return;
    useIssues(definition, item, row.use, [...at, "useTable", index, "use"], add);
    if (row.use.rollsTable)
      add([...at, "useTable", index, "use", "rollsTable"], "A row of this table can't roll again");
    if (row.use.charges !== undefined)
      add(
        [...at, "useTable", index, "use", "charges"],
        "A row is paid for by the use that rolled it, so remove its own price",
      );
  });
  if (item.use?.rollsTable && !item.useTable)
    add([...at, "use", "rollsTable"], 'A use that rolls has its item\'s "useTable"');
  if (item.useTable && !item.use?.rollsTable)
    add([...at, "useTable"], 'A table is rolled by the item\'s "use", which says "rollsTable"');
  item.moreUses?.forEach((more, index) => {
    if (more.use.rollsTable)
      add([...at, "moreUses", index, "use", "rollsTable"], 'Only the item\'s own "use" rolls its table');
  });
  // What it stores (1.524) is off the ruleset's own catalogs.
  // What it is found holding (1.576): entries of its own catalogs, none past what it holds.
  item.stores?.found?.from.forEach((one, index) => {
    const at2 = [...at, "stores", "found", "from", index];
    if (!item.stores!.catalogs.includes(one.entry.split("/")[0]!))
      add([...at2, "entry"], `"${one.entry}" is not of a catalog it stores`);
    if (one.level > item.stores!.levels) add([...at2, "level"], "It starts with more levels than it can hold");
  });
  item.stores?.catalogs.forEach((catalog, index) => {
    if (!definition.catalogs?.some((one) => one.id === catalog))
      add([...at, "stores", "catalogs", index], `Unknown catalog "${catalog}"`);
  });
  // What it takes in moves its charges (1.522), so it holds some.
  if (item.worn?.absorbs?.charges && !item.charges)
    add([...at, "worn", "absorbs", "charges"], "What it takes in spends or gains charges, so it must hold charges");
  if (item.carried?.absorbs?.charges)
    add([...at, "carried", "absorbs", "charges"], "Only what a worn item takes in can change its charges");
  // Charges that pay for a pool group's uses (1.572): a worn item's, with charges, of a group there is.
  if (item.worn?.paysSlots) {
    if (!item.charges) add([...at, "worn", "paysSlots"], "Anything that pays with charges must hold charges");
    if (!definition.sheet.live.pools.some((pool) => pool.group === item.worn!.paysSlots))
      add([...at, "worn", "paysSlots"], `No pool is of the group "${item.worn.paysSlots}"`);
  }
  if (item.carried?.paysSlots) add([...at, "carried", "paysSlots"], "Only a worn item's charges can pay for a use");
  // The highest pool they pay for (1.590): one of that group's.
  for (const where of ["worn", "carried"] as const) {
    const most = item[where]?.paysSlotsMax;
    if (most === undefined) continue;
    const group = item[where]?.paysSlots;
    if (!group) add([...at, where, "paysSlotsMax"], '"paysSlotsMax" caps "paysSlots", so the item says that too');
    else if (!definition.sheet.live.pools.some((pool) => pool.id === most && pool.group === group))
      add([...at, where, "paysSlotsMax"], `No pool "${most}" is of the group "${group}"`);
  }
  if (item.carried?.absorbs?.lifetime !== undefined)
    add([...at, "carried", "absorbs", "lifetime"], "Only a worn item can count what it has taken in");
  // Rolled counts (1.746): a weight for each further use, each of which counts its own uses.
  const rolledKinds = item.moreUsesRolled;
  if (rolledKinds) {
    if (!item.moreUses || rolledKinds.weights.length !== item.moreUses.length)
      add([...at, "moreUsesRolled", "weights"], "Rolled counts need one weight for each further use");
    else if (item.moreUses.some((more, n) => (more.usesOf ? rolledKinds.weights[n] !== 0 : !more.uses)))
      add(
        [...at, "moreUsesRolled"],
        "Rolled counts only count further uses that count their own uses. A use that spends another's must weigh 0",
      );
    if (rolledKinds.weights.every((weight) => weight === 0))
      add([...at, "moreUsesRolled", "weights"], "Rolled counts need at least one further use with a weight above 0");
  }
  // Spending another's count (1.747): one that counts its own, and none of its own beside it.
  item.moreUses?.forEach((more, index) => {
    if (more.usesOf === undefined) return;
    const wanted = more.usesOf.trim().toLowerCase();
    const other = item.moreUses!.find((one) => one !== more && one.label.trim().toLowerCase() === wanted);
    if (more.uses)
      add([...at, "moreUses", index, "usesOf"], "A further use must count its own uses or spend another's, not both");
    else if (!other?.uses || other.usesOf !== undefined)
      add([...at, "moreUses", index, "usesOf"], `No further use "${more.usesOf}" that counts its own uses`);
  });
  item.moreUses?.forEach((more, index) => {
    if (more.use.label !== undefined)
      add(
        [...at, "moreUses", index, "use", "label"],
        "Remove use.label from this further use. Its label goes on the moreUses entry",
      );
    // Its own uses are what it spends (1.519), never the item's charges as well.
    if (more.uses && more.use.charges !== undefined)
      add(
        [...at, "moreUses", index, "uses"],
        "A use with its own uses spends those, so it can't also spend the item's charges",
      );
    // Other uses' effects beside it (1.535): another of the item's, centred on its user, none beside
    // anything itself.
    more.alongside?.forEach((label, at2) => {
      const where = [...at, "moreUses", index, "alongside", at2];
      const wanted = label.trim().toLowerCase();
      const named =
        item.use?.label?.trim().toLowerCase() === wanted
          ? item.use
          : item.moreUses?.find((other) => other !== more && other.label.trim().toLowerCase() === wanted)?.use;
      const self = more.label.trim().toLowerCase() === wanted;
      if (!named || self) add(where, self ? "A use is never beside itself" : `No other use of the item is "${label}"`);
      else if (!named.area?.around)
        add(where, "A use next to another use must be centred on its user (area around), so nothing is aimed twice");
      else if (item.moreUses?.some((other) => other.use === named && other.alongside))
        add(where, "A use next to another use can't have another use next to it");
    });
    if (more.uses?.recharge?.after?.fromDeparture && !definition.combat?.roundSeconds)
      add(
        [...at, "moreUses", index, "uses", "recharge", "after", "fromDeparture"],
        'A wait from a departure counts the stay in rounds, so the fight says its "roundSeconds"',
      );
    more.uses?.recharge?.rests.forEach((rest, at2) => {
      if (!definition.rests.some((entry) => entry.id === rest))
        add([...at, "moreUses", index, "uses", "recharge", "rests", at2], `Unknown rest "${rest}"`);
    });
    // Rolled dice (1.536), whose most is its `max`.
    const rolled = more.uses?.rolled ? /^(\d+)d(\d+)([+-]\d+)?$/.exec(more.uses.rolled) : null;
    if (rolled && more.uses) {
      if (Number(rolled[1]) * Number(rolled[2]) + Number(rolled[3] ?? 0) > more.uses.max)
        add(
          [...at, "moreUses", index, "uses", "rolled"],
          "A rolled count can't go past its max, so the max must be the highest result",
        );
    }
  });
  // Its forms (1.575) are one item's, as charges are, and turning it spends a budget there is.
  if (item.forms && item.stack !== 1)
    add([...at, "stack"], "An item that changes form can't stack, so its stack must be 1");
  if (
    item.forms &&
    definition.combat &&
    !definition.combat.economy.budgets.some((one) => one.id === item.forms!.budget)
  )
    add([...at, "forms", "budget"], `Unknown budget "${item.forms.budget}"`);
  // Its own uses are one item's, as charges are (1.519).
  if (item.moreUses?.some((more) => more.uses) && !item.charges && item.stack !== 1)
    add([...at, "stack"], "An item whose uses count their own can't stack, so its stack must be 1");
  if (item.charges) {
    itemValueChecker(definition, add)(item.charges.max, "number", [...at, "charges", "max"]);
    // Found with a rolled count (1.573), never past a written most.
    const found = item.charges.rolled ? /^(\d+)d(\d+)([+-]\d+)?$/.exec(item.charges.rolled) : null;
    if (found && typeof item.charges.max === "number") {
      if (Number(found[1]) * Number(found[2]) + Number(found[3] ?? 0) > item.charges.max)
        add(
          [...at, "charges", "rolled"],
          "A rolled count can't go past its max, so the max must be the highest result",
        );
    }
    // Or by its weapon slaying (1.187): a nine lives stealer's.
    // Or by one of its weapon's modes (1.190): a javelin of lightning's bolt.
    if (
      item.use?.charges === undefined &&
      !item.attack?.slay?.some((entry) => entry.charges !== undefined) &&
      !item.attack?.modes?.some((mode) => mode.charges !== undefined) &&
      !item.attack?.spends?.some((spend) => spend.charges !== undefined) &&
      // Or by what it takes in (1.522): an Ioun Stone of Absorption's, a Rod of Absorption's gained.
      !item.worn?.absorbs?.charges
    ) {
      add(
        [...at, "charges"],
        "Nothing spends this item's charges. Its use, its weapon's slay, one of its weapon's modes or its hits must spend some",
      );
    }
    // Charges are one item's, so a stack of several would hold none of its own.
    if (item.stack !== 1) add([...at, "stack"], "An item that holds charges can't stack, so its stack must be 1");
    // Read off a stat, the item's own number is what it holds: fewer than one is an item never used.
    const max = item.charges.max;
    const given = typeof max === "object" ? item.stats?.[max.stat] : undefined;
    if (typeof given === "number" && given < 1) {
      add([...at, "stats", (max as { stat: string }).stat], "An item that holds charges must hold at least one");
    }
    const recharge = item.charges.recharge;
    if (recharge?.after?.fromDeparture && !definition.combat?.roundSeconds)
      add(
        [...at, "charges", "recharge", "after", "fromDeparture"],
        'A wait from a departure counts the stay in rounds, so the fight says its "roundSeconds"',
      );
    recharge?.rests.forEach((rest, index) => {
      if (!definition.rests.some((entry) => entry.id === rest)) {
        add([...at, "charges", "recharge", "rests", index], `Unknown rest "${rest}"`);
      }
    });
    if (
      recharge &&
      recharge.amount !== "max" &&
      recharge.amount.dice === undefined &&
      recharge.amount.flat === undefined
    ) {
      add([...at, "charges", "recharge", "amount"], 'A recharge says how many come back, or "max"');
    }
  }
}

/** The kinds of harm and the conditions an item's effect keeps off its holder are the ruleset's own:
 *  damage types checked against `combat.damageTypes` where it declares any, as a creature's are. */
function itemHideIssues(
  definition: RulesetDefinition,
  effect: RulesetItemEffect,
  at: (string | number)[],
  add: (path: (string | number)[], message: string) => void,
): void {
  // A pool fight adds dice to a pool, so a rolled number on an attack would be a number of dice
  // nobody could throw, as it is for a condition's.
  if (definition.combat?.kind === "dice-pool" || definition.combat?.kind === "symbol-pool") {
    const kind = definition.combat.kind;
    effect.modifiers?.forEach((modifier, index) => {
      if (modifier.to === "attacks" && modifier.dice !== undefined) {
        add(
          [...at, "modifiers", index, "dice"],
          `A "${kind}" fight adds dice to a pool, so a modifier gives a flat number of dice`,
        );
      }
    });
  }
  hideIssues(definition, effect, at, add);
  // What it holds off (1.477) is the sheet's own conditions, or their kinds (1.484).
  const conditions = new Set(definition.sheet.live.conditions.map((condition) => condition.id));
  const kinds = rulesetConditionKindIds(definition);
  effect.suppresses?.forEach((condition, index) => {
    if (!conditions.has(condition) && !kinds.has(condition))
      add([...at, "suppresses", index], `Unknown condition "${condition}"`);
  });
  // What it keeps on (1.513) is the sheet's own conditions, and a jump reads one of its abilities.
  effect.keepsOn?.forEach((kept, index) => {
    const condition = rulesetKeptOnCondition(kept);
    if (!conditions.has(condition)) add([...at, "keepsOn", index], `Unknown condition "${condition}"`);
    keptWhenIssues(definition, kept, [...at, "keepsOn", index], add);
  });
  // What it takes in (1.522) is off the ruleset's own catalogs.
  effect.absorbs?.catalogs.forEach((catalog, index) => {
    if (!definition.catalogs?.some((one) => one.id === catalog))
      add([...at, "absorbs", "catalogs", index], `Unknown catalog "${catalog}"`);
  });
  if (effect.absorbs?.spends && !definition.combat?.economy.budgets.some((one) => one.id === effect.absorbs!.spends))
    add([...at, "absorbs", "spends"], `Unknown budget "${effect.absorbs.spends}"`);
  // What it turns back (1.523), as well.
  effect.turns?.catalogs.forEach((catalog, index) => {
    if (!definition.catalogs?.some((one) => one.id === catalog))
      add([...at, "turns", "catalogs", index], `Unknown catalog "${catalog}"`);
  });
  const jumpAbility = effect.jumps?.plus?.ability;
  if (jumpAbility !== undefined && !definition.sheet.abilities.some((one) => one.id === jumpAbility))
    add([...at, "jumps", "plus", "ability"], `Unknown ability "${jumpAbility}"`);
  freedomIssues(definition, effect, at, add);
}

/** What keeps conditions off by who puts them on (1.191, 1.476), keeps a walk from being lowered and
 *  slips free (1.486), on a condition or an item: the ruleset's own conditions and catalogs. */
export function freedomIssues(
  definition: RulesetDefinition,
  entry: Pick<RulesetItemEffect, "conditionImmunitiesFrom" | "speedKeptFrom" | "slipsFree">,
  at: (string | number)[],
  add: (path: (string | number)[], message: string) => void,
): void {
  const conditions = new Set(definition.sheet.live.conditions.map((condition) => condition.id));
  const catalogIssues = (catalogs: readonly string[] | undefined, where: (string | number)[]) =>
    catalogs?.forEach((catalog, index) => {
      if (!definition.catalogs?.some((one) => one.id === catalog))
        add([...where, index], `Unknown catalog "${catalog}"`);
    });
  const conditionIssues = (ids: readonly string[], where: (string | number)[]) =>
    ids.forEach((condition, index) => {
      if (!conditions.has(condition)) add([...where, index], `Unknown condition "${condition}"`);
    });
  entry.conditionImmunitiesFrom?.forEach((ward, wardIndex) => {
    const where = [...at, "conditionImmunitiesFrom", wardIndex];
    conditionIssues(ward.conditions, [...where, "conditions"]);
    if (ward.from) targetIsIssues(definition, ward.from, [...where, "from"], add);
    catalogIssues(ward.catalogs, [...where, "catalogs"]);
  });
  catalogIssues(entry.speedKeptFrom?.catalogs, [...at, "speedKeptFrom", "catalogs"]);
  if (entry.slipsFree) {
    conditionIssues(entry.slipsFree.conditions, [...at, "slipsFree", "conditions"]);
    catalogIssues(entry.slipsFree.unlessCatalogs, [...at, "slipsFree", "unlessCatalogs"]);
    if (entry.slipsFree.cost > 0 && !definition.combat?.distance)
      add([...at, "slipsFree", "cost"], "Slipping free costs movement, so the fight needs a distance");
  }
}

/** The texts a row's column may read, trimmed and lower case: what it starts as and, scaled by steps of
 *  text (1.411), each one the sheet may bring it to. */
export function rowColumnTexts(row: RulesetCatalogEntryRow, column: string): string[] {
  const start = row.values?.[column];
  return [
    ...(typeof start === "string" ? [start] : []),
    ...(row.scaled?.[column]?.texts ?? []).map(([, text]) => text),
  ].map((text) => text.trim().toLowerCase());
}

/** Hanging on at 1 (1.400): health in points, harm the ruleset has, and on a sheet its own saves and
 *  pools. A creature's block has no sheet, so it neither spends nor tallies. */
/** The names, trimmed and lower case, of the rows catalog entries write into lists that keep pools: the
 *  counters a hang-on's `spends` (1.404) names. */
export function poolRowNames(definition: RulesetDefinition): Set<string> {
  const rowNames = new Set<string>();
  for (const list of definition.sheet.lists) {
    if (!list.pools) continue;
    for (const catalog of definition.catalogs ?? [])
      for (const entry of catalog.entries ?? [])
        for (const row of entry.rows ?? [])
          if (row.list === list.id) for (const name of rowColumnTexts(row, list.pools.nameColumn)) rowNames.add(name);
  }
  return rowNames;
}

/** A hang-on's `spends` and `tally` (1.404): a declared pool by id, or a list row's pool by its name,
 *  a row some catalog entry writes into a list that keeps pools. */
export function hangsOnNameIssues(
  definition: RulesetDefinition,
  hangs: RulesetHangsOn,
  at: (string | number)[],
  add: (path: (string | number)[], message: string) => void,
): void {
  const pools = new Set(definition.sheet.live.pools.map((pool) => pool.id));
  const rowNames = poolRowNames(definition);
  const known = (name: string) => pools.has(name) || rowNames.has(name.trim().toLowerCase());
  if (hangs.spends !== undefined && !known(hangs.spends)) add([...at, "spends"], `Unknown pool "${hangs.spends}"`);
  if (hangs.save?.tally !== undefined && !known(hangs.save.tally))
    add([...at, "save", "tally"], `Unknown pool "${hangs.save.tally}"`);
}

export function hangsOnIssues(
  definition: RulesetDefinition,
  hangs: RulesetHangsOn,
  at: (string | number)[],
  add: (path: (string | number)[], message: string) => void,
  creature = false,
): void {
  const health = definition.combat?.health;
  if (health && "track" in health) add(at, `Health is the wound track "${health.track}", which has no 1 to hang on at`);
  const declared = definition.combat?.damageTypes?.map((type) => type.trim().toLowerCase());
  hangs.notFrom?.forEach((kind, index) => {
    if (declared && !declared.includes(kind.trim().toLowerCase()))
      add([...at, "notFrom", index], `Unknown damage type "${kind}"`);
  });
  const conditions = new Set(definition.sheet.live.conditions.map((one) => one.id));
  hangs.whileHolding?.forEach((condition, index) => {
    if (!conditions.has(condition)) add([...at, "whileHolding", index], `Unknown condition "${condition}"`);
  });
  if (creature) {
    if (hangs.ends) add([...at, "ends"], '"ends" ends the combat condition it is on, so it goes on one');
    if (hangs.spends !== undefined) add([...at, "spends"], 'A creature has no sheet to spend "spends" off');
    if (hangs.save?.tally !== undefined) add([...at, "save", "tally"], 'A creature has no sheet to keep "tally" on');
    return;
  }
  // A list row's pool, where some catalog's entries are in files of their own, is checked once they
  // are joined to it (`rulesetHangsOnRowIssues`), not on the ruleset file alone (1.405).
  const unseen = definition.catalogs?.some((catalog) => (catalog.asset && !catalog.entries) || catalog.from);
  if (!unseen) hangsOnNameIssues(definition, hangs, at, add);
  if (hangs.save && !definition.sheet.saves.some((save) => save.id === hangs.save!.save))
    add([...at, "save", "save"], `Unknown save "${hangs.save.save}"`);
}

/** Typed hides share a creature's damage words and exception tags (Capability API 1.132). */
export function hideIssues(
  definition: RulesetDefinition,
  effect: Pick<RulesetItemEffect, "resist" | "vulnerable" | "immune" | "conditionImmunities">,
  at: (string | number)[],
  add: (path: (string | number)[], message: string) => void,
): void {
  const declared = definition.combat?.damageTypes;
  const types = declared ? new Set(declared.map((type) => type.trim().toLowerCase())) : null;
  for (const key of ["resist", "vulnerable", "immune"] as const) {
    effect[key]?.forEach((entry, index) => {
      const type = typeof entry === "string" ? entry : entry.type;
      if (typeof entry !== "string")
        entry.except.forEach((tag, tagIndex) => {
          if (!definition.items?.tags?.some((one) => one.id === tag))
            add([...at, key, index, "except", tagIndex], `Unknown item tag "${tag}"`);
        });
      if (types && !types.has(type.trim().toLowerCase())) add([...at, key, index], `Unknown damage type "${type}"`);
    });
  }
  const conditions = new Set(definition.sheet.live.conditions.map((condition) => condition.id));
  const leveled = new Set((definition.combat?.levels ?? []).flatMap((level) => (level.track ? [level.track] : [])));
  const kinds = rulesetConditionKindIds(definition);
  effect.conditionImmunities?.forEach((condition, index) => {
    if (!conditions.has(condition) && !leveled.has(condition) && !kinds.has(condition)) {
      add([...at, "conditionImmunities", index], `Unknown condition "${condition}"`);
    }
  });
}

/** What is wrong with what an item adds to hit: every id it names and every stat it reads, the
 *  proficiency read off the holder's sheet, and a per-die target only where a pool's target moves. */
function toHitIssues(
  definition: RulesetDefinition,
  toHit: z.infer<typeof itemToHitSchema>,
  at: (string | number)[],
  add: (path: (string | number)[], message: string) => void,
  whose: string,
): void {
  const value = itemValueChecker(definition, add);
  value(toHit.abilities, "abilities", [...at, "abilities"]);
  value(toHit.skill, "skill", [...at, "skill"]);
  value(toHit.bonus, "number", [...at, "bonus"]);
  value(toHit.target, "number", [...at, "target"]);
  for (const key of ["proficiency", "sheetBonus"] as const) {
    const ref = toHit[key];
    if (!ref) continue;
    const names = rulesetSheetNames(definition.sheet, definition.items);
    for (const issue of rulesetValueRefIssues(ref, names, names.derived, true)) {
      add([...at, key, issue.key], issue.message);
    }
  }
  if (toHit.target !== undefined) {
    const target = definition.resolution.kind === "dice-pool" ? definition.resolution.target : undefined;
    if (!target) {
      add([...at, "target"], `${whose} own target is a pool fight's; in this ruleset its bonus says the same`);
    } else if (target.min >= target.max) {
      add([...at, "target"], `${whose} own target moves the pool's, so target.min is below target.max`);
    }
  }
}

/** What is wrong with an item's use: the saves, damage types and conditions it names are the
 *  ruleset's, a save has a number to be rolled against, the charges it spends are the item's, and
 *  where the ruleset has fights, the budget it spends and what it adds to hit. */
function useIssues(
  definition: RulesetDefinition,
  item: RulesetCatalogItem,
  use: RulesetItemUse,
  at: (string | number)[],
  add: (path: (string | number)[], message: string) => void,
): void {
  const saves = new Set(definition.sheet.saves.map((save) => save.id));
  const conditions = new Set(definition.sheet.live.conditions.map((condition) => condition.id));
  const declared = definition.combat?.damageTypes;
  const types = declared ? new Set(declared.map((type) => type.trim().toLowerCase())) : null;
  const value = itemValueChecker(definition, add);
  if (use.save && !saves.has(use.save.save)) add([...at, "save", "save"], `Unknown save "${use.save.save}"`);
  // What it casts (1.640) is a catalog of the ruleset's, and it casts nothing else.
  if (use.duplicates && !definition.catalogs?.some((catalog) => catalog.id === use.duplicates!.catalog))
    add([...at, "duplicates", "catalog"], `Unknown catalog "${use.duplicates.catalog}"`);
  if (use.duplicates && (use.kind !== "utility" || use.amount || use.applies?.length || use.area))
    add([...at, "duplicates"], 'A use that casts other entries is a "utility" use that does nothing else');
  // Its time drawn from the item's charges (1.623): an item that has them, and something it puts on.
  if (use.chargesPerRound && !item.charges)
    add([...at, "chargesPerRound"], '"chargesPerRound" spends the item\'s charges, so the item has "charges"');
  if (use.chargesPerRound && !use.applies?.length)
    add([...at, "chargesPerRound"], '"chargesPerRound" keeps up what it puts on, so it "applies" something');
  // A missile kept (1.626): taken as one is caught, dealing nothing of its own.
  if (
    use.keepsCaught &&
    ((typeof use.reaction === "object" ? use.reaction.on : undefined) !== "caught" || use.amount || use.attackRoll)
  )
    add([...at, "keepsCaught"], '"keepsCaught" is taken at a "caught" moment and deals nothing of its own');
  // Only while its user holds one of these (1.617): conditions the sheet has.
  use.userHolds?.forEach((id, index) => {
    if (!conditions.has(id)) add([...at, "userHolds", index], `Unknown condition "${id}"`);
  });
  // What a lost contest puts on its target (1.618).
  use.contest?.onLose?.applies.forEach((one, index) => {
    if (!conditions.has(one.condition))
      add([...at, "contest", "onLose", "applies", index, "condition"], `Unknown condition "${one.condition}"`);
  });
  if (use.sheetDifficulty) {
    const names = rulesetSheetNames(definition.sheet, definition.items);
    for (const issue of rulesetValueRefIssues(use.sheetDifficulty, names, names.derived, true)) {
      add([...at, "sheetDifficulty", issue.key], issue.message);
    }
  }
  // The entry a use that breaks a layer is read as (1.494) is in a catalog there is.
  if (use.endsLayersAs) {
    const catalogId = use.endsLayersAs.slice(0, use.endsLayersAs.indexOf("/"));
    if (!definition.catalogs?.some((catalog) => catalog.id === catalogId)) {
      add([...at, "endsLayersAs"], `Unknown catalog "${catalogId}"`);
    }
  }
  // What ends a catalog's entries' conditions from an item (1.427): catalogs there are, a sheet it reads.
  if (use.endsSpells) {
    castsIssues(definition, use.endsSpells.catalogs, [...at, "endsSpells", "catalogs"], add);
    if (use.endsSpells.above) {
      const names = rulesetSheetNames(definition.sheet, definition.items);
      for (const issue of rulesetValueRefIssues(use.endsSpells.above.check, names, names.derived, true)) {
        add([...at, "endsSpells", "above", "check", issue.key], issue.message);
      }
    }
  }
  if (use.amountAdd) {
    const names = rulesetSheetNames(definition.sheet, definition.items);
    for (const issue of rulesetValueRefIssues(use.amountAdd, names, names.derived, true)) {
      add([...at, "amountAdd", issue.key], issue.message);
    }
  }
  // Read off its user's sheet (1.308): a scroll's eldritch blast by its reader's level.
  if (use.targetsScale) {
    const names = rulesetSheetNames(definition.sheet, definition.items);
    for (const issue of rulesetValueRefIssues(use.targetsScale.from, names, names.derived, true)) {
      add([...at, "targetsScale", "from", issue.key], issue.message);
    }
  }
  if (use.damageType && types && !types.has(use.damageType.trim().toLowerCase())) {
    add([...at, "damageType"], `Unknown damage type "${use.damageType}"`);
  }
  use.plus?.forEach((clause, index) => {
    if (clause.type && types && !types.has(clause.type.trim().toLowerCase())) {
      add([...at, "plus", index, "type"], `Unknown damage type "${clause.type}"`);
    }
    if (clause.save && !saves.has(clause.save.save)) {
      add([...at, "plus", index, "save", "save"], `Unknown save "${clause.save.save}"`);
    }
  });
  targetTestIssues(definition, use, at, add);
  cureIssues(definition, use, at, add);
  if (use.zone?.obscures) sightIssues(definition, use.zone.obscures.pierced, [...at, "zone", "obscures"], add);
  if (use.teleport?.smoke) sightIssues(definition, use.teleport.smoke.pierced, [...at, "teleport", "smoke"], add);
  zoneInsideIssues(definition, use.zone, [...at, "zone"], add);
  componentIssues(definition, use.components, [...at, "components"], add);
  if (use.casts !== undefined)
    castsIssues(definition, [use.casts], at, (_path, message) => add([...at, "casts"], message));
  // The biggest it reaches is one of the fight's sizes, and it is aimed at somebody (1.317).
  if (use.targetsUpTo !== undefined) {
    if (!definition.combat?.sizes?.order.some((one) => one.id === use.targetsUpTo)) {
      add(
        [...at, "targetsUpTo"],
        definition.combat?.sizes
          ? `Unknown size "${use.targetsUpTo}"`
          : '"targetsUpTo" reads combat.sizes, so the block declares "sizes" too',
      );
    }
    if (use.area) add([...at, "targetsUpTo"], '"targetsUpTo" is on a use pointed at a creature, not an area');
  }
  if (use.clears && !use.area)
    add([...at, "clears"], '"clears" takes growth off the cells of an area, so the use has one');
  // What it puts on its own reader (1.311): a scroll of Sunbeam's mote.
  use.appliesSelf?.forEach((applies, index) => {
    if (!conditions.has(applies.condition)) {
      add([...at, "appliesSelf", index, "condition"], `Unknown condition "${applies.condition}"`);
    }
  });
  use.applies?.forEach((applies, index) => {
    if (!conditions.has(applies.condition)) {
      add([...at, "applies", index, "condition"], `Unknown condition "${applies.condition}"`);
    }
    escapeDcIssues(definition, applies, [...at, "applies", index], add);
    if (applies.when) {
      const names = rulesetSheetNames(definition.sheet, definition.items);
      for (const issue of rulesetValueRefIssues(applies.when.value, names, names.derived)) {
        add([...at, "applies", index, "when", "value", issue.key], issue.message);
      }
    }
    if (applies.saveEnds && !saves.has(applies.saveEnds.save)) {
      add([...at, "applies", index, "saveEnds", "save"], `Unknown save "${applies.saveEnds.save}"`);
    }
  });
  // An item has no sheet row to read a save's number off, so it says its own.
  const asksForSave =
    !!use.save ||
    !!use.applies?.some((applies) => applies.saveEnds) ||
    !!use.plus?.some((clause) => clause.save && clause.save.difficulty === undefined);
  if (asksForSave && use.saveDifficulty === undefined && !use.sheetDifficulty) {
    add([...at, "saveDifficulty"], "A use that asks for a save must say the save's difficulty");
  }
  value(use.saveDifficulty, "number", [...at, "saveDifficulty"]);
  if (use.charges !== undefined && !item.charges) {
    add([...at, "charges"], "A use that spends charges must be on an item that holds charges");
  }
  for (const id of Object.keys(use.raises ?? {})) {
    if (!definition.sheet.abilities.some((ability) => ability.id === id))
      add([...at, "raises", id], `Unknown ability "${id}"`);
  }
  if (use.restore) {
    const pool = definition.sheet.live.pools.find((entry) => entry.id === use.restore!.pool);
    const health = definition.combat?.health ?? definition.battle?.health;
    if (!pool) add([...at, "restore", "pool"], `Unknown pool "${use.restore.pool}"`);
    else if (health && "pool" in health && health.pool === pool.id) {
      add([...at, "restore", "pool"], "Use a heal to restore health, not a restore");
    }
  }
  // What it gives back by itself (1.656): a pool group the sheet has, and a budget its sheet reads.
  if (use.recovers) {
    if (!definition.sheet.live.pools.some((pool) => pool.group === use.recovers!.group))
      add([...at, "recovers", "group"], `Unknown pool group "${use.recovers.group}"`);
    const names = rulesetSheetNames(definition.sheet, definition.items);
    for (const found of rulesetValueRefIssues(use.recovers.upTo, names, names.derived, false)) {
      add([...at, "recovers", "upTo", found.key], found.message);
    }
  }
  if (use.toHit && !use.attackRoll) add([...at, "toHit"], "Only a use that rolls to hit can have a to-hit");
  if (use.gate) {
    const { check, unless } = use.gate;
    const names = rulesetSheetNames(definition.sheet, definition.items);
    if ("skill" in check && !definition.sheet.skills.some((skill) => skill.id === check.skill)) {
      add([...at, "gate", "check", "skill"], `Unknown skill "${check.skill}"`);
    }
    if ("ability" in check && !definition.sheet.abilities.some((ability) => ability.id === check.ability)) {
      add([...at, "gate", "check", "ability"], `Unknown ability "${check.ability}"`);
    }
    // Both are read off the user's sheet with their live state and items, as a requirement is.
    if ("value" in check) {
      for (const issue of rulesetValueRefIssues(check.value, names, names.derived, true)) {
        add([...at, "gate", "check", "value", issue.key], issue.message);
      }
    }
    if (unless) {
      for (const issue of rulesetValueRefIssues(unless.value, names, names.derived, true)) {
        add([...at, "gate", "unless", "value", issue.key], issue.message);
      }
    }
    value(use.gate.difficulty, "number", [...at, "gate", "difficulty"]);
  }
  // A track, wound or plain (1.383), carries no buffer, as an ability's temporary points are refused
  // there too.
  const health = definition.combat?.health ?? definition.battle?.health;
  const track =
    health && "track" in health ? definition.sheet.live.tracks.find((one) => one.id === health.track) : null;
  if (use.kindChoice && !definition.combat?.creatureTypes)
    add([...at, "kindChoice"], "This ruleset has no creature types to choose from");
  // The types picked among as it is used (1.753), the ruleset's own.
  use.damageTypeChoice?.forEach((type, typeIndex) => {
    if (
      definition.combat?.damageTypes &&
      !definition.combat.damageTypes.some((one) => one.trim().toLowerCase() === type.trim().toLowerCase())
    )
      add([...at, "damageTypeChoice", typeIndex], `Unknown damage type "${type}"`);
  });
  if (use.teleport && !definition.combat?.distance)
    add([...at, "teleport"], '"teleport" is measured in cells, so the combat block declares "distance" too');
  if (use.temporary && track) {
    add([...at, "temporary"], `Health is the track "${track.id}", which carries no buffer for temporary points`);
  }
  // What its use makes is an item (1.745): a scroll of Goodberry's berries.
  const madeRef = use.makesItems?.item;
  if (madeRef !== undefined) {
    const catalogId = madeRef.slice(0, madeRef.indexOf("/"));
    const catalog = definition.catalogs?.find((one) => one.id === catalogId);
    if (!catalog) add([...at, "makesItems", "item"], `Unknown entry "${madeRef}"`);
    else if (catalog.entries && !catalog.from) {
      const made = catalog.entries.find((one) => `${catalogId}/${one.id}` === madeRef);
      if (!made) add([...at, "makesItems", "item"], `Unknown entry "${madeRef}"`);
      else if (!made.item) add([...at, "makesItems", "item"], `"${madeRef}" is not an item`);
    }
  }
  // Used again before a rest (1.744): its rests, save, tracks and conditions are the ruleset's.
  const again = use.againBeforeRest;
  if (again) {
    again.rests.forEach((rest, n) => {
      if (!definition.rests.some((one) => one.id === rest))
        add([...at, "againBeforeRest", "rests", n], `Unknown rest "${rest}"`);
    });
    if (!saves.has(again.save.save))
      add([...at, "againBeforeRest", "save", "save"], `Unknown save "${again.save.save}"`);
    if (definition.resolution.kind !== "dice-sum")
      add([...at, "againBeforeRest", "save"], "A save on using it again only works when checks are a dice sum");
    again.tracks?.forEach((moved, n) => {
      const track = definition.sheet.live.tracks.find((one) => one.id === moved.track);
      if (!track || track.kinds)
        add([...at, "againBeforeRest", "tracks", n, "track"], `Unknown track "${moved.track}"`);
    });
    again.conditions?.forEach((condition, n) => {
      if (!conditions.has(condition))
        add([...at, "againBeforeRest", "conditions", n], `Unknown condition "${condition}"`);
    });
  }
  // Where the ruleset has no fight, the rest is read by nothing.
  const combat = definition.combat;
  if (!combat) return;
  if (!use.free && use.budget === undefined) add([...at, "budget"], "A use must spend a budget or be free");
  // Weapons wielded while what it calls stands (1.739): it calls, they are weapons, and the budget is.
  const lends = use.wieldsWhileCalled;
  if (lends) {
    if (!use.calls) add([...at, "wieldsWhileCalled"], 'Weapons wielded while called come with a "calls"');
    if (lends.takes !== undefined && !combat.economy.budgets.some((budget) => budget.id === lends.takes))
      add([...at, "wieldsWhileCalled", "takes"], `Unknown budget "${lends.takes}"`);
    lends.items.forEach((ref, n) => {
      const catalog = definition.catalogs?.find((one) => one.id === ref.slice(0, ref.indexOf("/")));
      if (!catalog) add([...at, "wieldsWhileCalled", "items", n], `Unknown entry "${ref}"`);
      else if (catalog.entries && !catalog.from) {
        const entry = catalog.entries.find((one) => one.id === ref.slice(ref.indexOf("/") + 1));
        if (!entry) add([...at, "wieldsWhileCalled", "items", n], `Unknown entry "${ref}"`);
        else if (!entry.item?.attack) add([...at, "wieldsWhileCalled", "items", n], `"${ref}" is not a weapon`);
      }
    });
  }
  if (use.budget !== undefined && !combat.economy.budgets.some((budget) => budget.id === use.budget)) {
    add([...at, "budget"], `Unknown budget "${use.budget}"`);
  }
  // A call's dismissal on a budget of its own (1.613), and the requirement it reads (1.611).
  const dismissal = use.calls?.dismissible;
  if (typeof dismissal === "object" && !combat.economy.budgets.some((budget) => budget.id === dismissal.budget)) {
    add([...at, "calls", "dismissible", "budget"], `Unknown budget "${dismissal.budget}"`);
  }
  if (use.calls?.tamedWhile !== undefined) {
    if (!definition.sheet.live.conditions.some((condition) => condition.id === use.calls!.tamedWhile))
      add([...at, "calls", "tamedWhile"], `Unknown condition "${use.calls.tamedWhile}"`);
    if (use.calls.side !== "none")
      add(
        [...at, "calls", "tamedWhile"],
        'Only a call whose creatures are under nobody\'s control ("side": "none") is tamed',
      );
  }
  const unlessRequirement = use.calls?.hostileUnless;
  if (
    unlessRequirement &&
    !rulesetSheetNames(definition.sheet, definition.items).derived.has(unlessRequirement.derived)
  ) {
    add([...at, "calls", "hostileUnless", "derived"], `Unknown derived value "${unlessRequirement.derived}"`);
  }
  // A scroll's spell made again (1.583): Telekinesis, Call Lightning.
  const repeatBudget = use.repeats?.budget;
  if (repeatBudget !== undefined && !combat.economy.budgets.some((budget) => budget.id === repeatBudget)) {
    add([...at, "repeats", "budget"], `Unknown budget "${repeatBudget}"`);
  }
  // A worn item's rescue (1.259) takes a budget of the fight's own, as an entry's does.
  const rescueBudget = use.rescue?.budget;
  if (rescueBudget !== undefined && !combat.economy.budgets.some((budget) => budget.id === rescueBudget)) {
    add([...at, "rescue", "budget"], `Unknown budget "${rescueBudget}"`);
  }
  if (use.toHit) toHitIssues(definition, use.toHit, [...at, "toHit"], add, "An item's");
  // A pool fight throws harm with the ruleset's own die; healing is an amount and keeps its dice.
  const poolDie = combat.kind === "dice-pool" ? poolDieSides(definition) : undefined;
  if (poolDie !== undefined && use.kind !== "heal") {
    const wrongDie = (dice: string | undefined, path: (string | number)[]) => {
      if (dice === undefined || Number(/d(\d+)/.exec(dice)?.[1]) === poolDie) return;
      add(path, `A "dice-pool" fight throws d${poolDie}s, so damage dice are d${poolDie}s`);
    };
    wrongDie(use.amount?.dice, [...at, "amount", "dice"]);
    use.plus?.forEach((clause, index) => wrongDie(clause.dice, [...at, "plus", index, "dice"]));
  }
}

/** A checker for one value an item's attack or use writes down or reads off a stat: a stat of the
 *  kind the value is, every word an enum stat may hold one the value could be, and a written ability,
 *  skill or damage type one this ruleset has. */
function itemValueChecker(
  definition: RulesetDefinition,
  add: (path: (string | number)[], message: string) => void,
): (read: unknown, kind: "number" | "dice" | "abilities" | "skill" | "type", where: (string | number)[]) => void {
  const stats = new Map((definition.items?.stats ?? []).map((stat) => [stat.id, stat]));
  const abilities = new Set(definition.sheet.abilities.map((ability) => ability.id));
  const skills = new Set(definition.sheet.skills.map((skill) => skill.id));
  const declared = definition.combat?.damageTypes;
  const damageTypes = declared ? new Set(declared.map((type) => type.trim().toLowerCase())) : null;
  type Kind = "number" | "dice" | "abilities" | "skill" | "type";
  /** One value, written down or read off a stat: a stat of the kind the value is, and every word an
   *  enum stat may hold one the value could be. */
  return (read: unknown, kind: Kind, where: (string | number)[]) => {
    if (read === undefined) return;
    if (typeof read === "object" && read !== null && "stat" in read) {
      const id = (read as { stat: string }).stat;
      const stat = stats.get(id);
      if (!stat) return add([...where, "stat"], `Unknown item stat "${id}"`);
      const wanted = kind === "abilities" || kind === "skill" ? "enum" : kind;
      // Damage written in words (1.893) is text a stat holds: "sw+1".
      const words = kind === "dice" && !!definition.combat?.attackRoll?.damageWords && stat.type === "text";
      const fits = kind === "type" ? stat.type === "text" || stat.type === "enum" : stat.type === wanted || words;
      if (!fits) {
        return add(
          [...where, "stat"],
          kind === "type" ? `Item stat "${id}" must be text or enum` : `Item stat "${id}" must be ${wanted}`,
        );
      }
      if (stat.type !== "enum") return;
      const known = kind === "abilities" ? abilities : kind === "skill" ? skills : kind === "type" ? damageTypes : null;
      const unknown = known
        ? stat.values.find((word) => !known.has(kind === "type" ? word.trim().toLowerCase() : word))
        : undefined;
      if (unknown !== undefined) {
        const what = kind === "abilities" ? "an ability" : kind === "skill" ? "a skill" : "a damage type";
        add([...where, "stat"], `Item stat "${id}" holds "${unknown}", which is not ${what}`);
      }
      return;
    }
    if (kind === "abilities") {
      (read as string[]).forEach((id, index) => {
        if (!abilities.has(id)) add([...where, index], `Unknown ability "${id}"`);
      });
    } else if (kind === "skill" && !skills.has(read as string)) {
      add(where, `Unknown skill "${read as string}"`);
    } else if (kind === "type" && damageTypes && !damageTypes.has((read as string).trim().toLowerCase())) {
      add(where, `Unknown damage type "${read as string}"`);
    }
  };
}

/** What is wrong with a weapon's attack: every id it names is the ruleset's, every stat it reads is
 *  one of the item's own kind, and it asks only for what this ruleset's fights can do. */
function attackIssues(
  definition: RulesetDefinition,
  item: RulesetCatalogItem,
  attack: RulesetItemAttack,
  at: (string | number)[],
  add: (path: (string | number)[], message: string) => void,
): void {
  // A ruleset without a combat block has no fight, so a weapon there is carried and read by nothing,
  // exactly as a catalog entry's `budget` is.
  const combat = definition.combat;
  if (!combat) return;
  // Used while worn, so an item that could never be worn could never be used.
  const takesSlots = Object.values(item.slots ?? {}).some((count) => count > 0);
  if (!takesSlots && !item.binds) add(at, "A weapon is used while worn, so it needs a slot or binds");
  if (!combat.economy.budgets.some((budget) => budget.id === attack.budget)) {
    add([...at, "budget"], `Unknown budget "${attack.budget}"`);
  }
  const value = itemValueChecker(definition, add);
  toHitIssues(definition, attack.toHit, [...at, "toHit"], add, "A weapon's");
  value(attack.damage.dice, "dice", [...at, "damage", "dice"]);
  value(attack.damage.abilities, "abilities", [...at, "damage", "abilities"]);
  value(attack.damage.bonus, "number", [...at, "damage", "bonus"]);
  value(attack.damage.type, "type", [...at, "damage", "type"]);
  if (attack.damage.sheetBonus) {
    const sheetNames = rulesetSheetNames(definition.sheet, definition.items);
    for (const issue of rulesetValueRefIssues(attack.damage.sheetBonus, sheetNames, sheetNames.derived, true)) {
      add([...at, "damage", "sheetBonus", issue.key], issue.message);
    }
  }
  if (attack.damage.rerollUpTo) {
    const sheetNames = rulesetSheetNames(definition.sheet, definition.items);
    for (const issue of rulesetValueRefIssues(attack.damage.rerollUpTo, sheetNames, sheetNames.derived, true)) {
      add([...at, "damage", "rerollUpTo", issue.key], issue.message);
    }
  }
  if (attack.damage.oneHanded && !attack.damage.sheetBonus) {
    add(
      [...at, "damage", "oneHanded"],
      "oneHanded sets when the damage's sheetBonus counts, so the damage needs a sheetBonus",
    );
  }
  value(attack.reach, "number", [...at, "reach"]);
  value(attack.range?.normal, "number", [...at, "range", "normal"]);
  value(attack.range?.long, "number", [...at, "range", "long"]);
  value(attack.versatile?.dice, "dice", [...at, "versatile", "dice"]);
  // Read off the holder's sheet as the fight finds it.
  const names = rulesetSheetNames(definition.sheet, definition.items);
  if (attack.strikes) {
    for (const issue of rulesetValueRefIssues(attack.strikes, names, names.derived, true)) {
      add([...at, "strikes", issue.key], issue.message);
    }
  }
  if (attack.damage.minimum) {
    const minimum = attack.damage.minimum;
    if ("stat" in minimum) value(minimum, "number", [...at, "damage", "minimum"]);
    else {
      for (const issue of rulesetValueRefIssues(minimum, names, names.derived, true)) {
        add([...at, "damage", "minimum", issue.key], issue.message);
      }
      if (minimum.const !== undefined && minimum.const < 0)
        add([...at, "damage", "minimum"], "Minimum damage dice can't be negative");
    }
    if (combat.kind !== "dice-pool") add([...at, "damage", "minimum"], 'Minimum damage dice need a "dice-pool" fight');
  }
  if (attack.strikes?.const !== undefined && attack.strikes.const < 1) {
    add([...at, "strikes", "const"], "One spend must buy at least one strike");
  }
  const pooled = definition.resolution.kind === "dice-pool";
  // A summed fight's hit already deals its dice; a pool fight's deals its successes, and dice on top.
  // Without dice (1.511) it deals its bonus alone, or only puts on what its hit does: a blowgun, a net.
  if (!pooled && attack.damage.dice === undefined && attack.damage.bonus === undefined && !attack.onHit?.length)
    add([...at, "damage", "dice"], "A weapon must deal dice, a bonus, or apply something on a hit");
  if (pooled && attack.damage.rerollUpTo) {
    add([...at, "damage", "rerollUpTo"], "A pool fight's damage counts successes, not faces, so it can't be re-rolled");
  }
  if (!combat.distance) {
    for (const key of ["reach", "range"] as const) {
      if (attack[key] !== undefined) {
        add([...at, key], `"${key}" is measured in cells, so the combat block declares "distance" too`);
      }
    }
  }
  const normal = attack.range?.normal;
  const long = attack.range?.long;
  if (typeof normal === "number" && typeof long === "number" && long < normal) {
    add([...at, "range", "long"], "The long distance can't be shorter than the normal distance");
  }
  if (attack.versatile && !takesSlots) {
    add([...at, "versatile"], "Versatile dice need a free hand next to the weapon, so the weapon needs a slot");
  }
  if (attack.ammo && !(definition.items?.tags ?? []).some((tag) => tag.id === attack.ammo!.tag)) {
    add([...at, "ammo", "tag"], `Unknown item tag "${attack.ammo.tag}"`);
  }
  if (attack.clip) {
    value(attack.clip.max, "number", [...at, "clip", "max"]);
    if (!combat.economy.budgets.some((budget) => budget.id === attack.clip!.reload)) {
      add([...at, "clip", "reload"], `Unknown budget "${attack.clip.reload}"`);
    }
    // What was loaded and fired is not picked up again: a share comes back only of what was shot
    // straight out of the bag.
    if (attack.ammo?.recover !== undefined) {
      add(
        [...at, "ammo", "recover"],
        "Rounds in a clip aren't picked up after a fight, so only a weapon without a clip can use recover",
      );
    }
    if (typeof attack.clip.max === "number" && (attack.ammo?.perAttack ?? 1) > attack.clip.max) {
      add([...at, "ammo", "perAttack"], "One attack would shoot more than the clip holds");
    }
  }
  const modeIds = new Set<string>();
  attack.modes?.forEach((mode, index) => {
    const where = [...at, "modes", index];
    if (modeIds.has(mode.id)) add([...where, "id"], `The mode "${mode.id}" is listed twice`);
    modeIds.add(mode.id);
    if (mode.ammo !== undefined) {
      if (!attack.ammo && !attack.clip) {
        add([...where, "ammo"], "A mode's ammo is what one attack shoots, so the weapon must use ammunition");
      } else if (typeof attack.clip?.max === "number" && mode.ammo > attack.clip.max) {
        add([...where, "ammo"], "One attack in this mode would shoot more than the clip holds");
      }
    }
    if (mode.target !== undefined) {
      const target = definition.resolution.kind === "dice-pool" ? definition.resolution.target : undefined;
      if (!target || target.min >= target.max) {
        add(
          [...where, "target"],
          "A mode's target changes the pool fight's target, so the pool's target must be able to change",
        );
      }
    }
    // Its own reach, bolt and charges (1.190).
    if (mode.range && !combat.distance) {
      add([...where, "range"], '"range" is measured in cells, so the combat block declares "distance" too');
    }
    if (mode.range?.long !== undefined && mode.range.long < mode.range.normal) {
      add([...where, "range", "long"], "The long distance can't be shorter than the normal distance");
    }
    if (mode.line) {
      if (!combat.distance)
        add([...where, "line"], 'A line runs across the board, so the combat block declares "distance" too');
      if (!definition.sheet.saves.some((save) => save.id === mode.line!.save.save)) {
        add([...where, "line", "save", "save"], `Unknown save "${mode.line.save.save}"`);
      }
      const types = combat.damageTypes?.map((type) => type.trim().toLowerCase());
      if (mode.line.type && types && !types.includes(mode.line.type.trim().toLowerCase())) {
        add([...where, "line", "type"], `Unknown damage type "${mode.line.type}"`);
      }
    }
    mode.plus?.forEach((clause, index) => plusClauseIssues(definition, clause, [...where, "plus", index], add));
    if (mode.charges !== undefined && !item.charges) {
      add([...where, "charges"], "A mode that spends charges must be on an item that holds charges");
    }
  });
  if (attack.offHand && !combat.offHand) {
    add(
      [...at, "offHand"],
      "An off-hand attack spends the combat.offHand budget, so the combat block needs combat.offHand",
    );
  }
  value(attack.floor, "number", [...at, "floor"]);
  value(attack.criticalCost, "number", [...at, "criticalCost"]);
  value(attack.pierce, "number", [...at, "pierce"]);
  for (const key of ["criticalCost", "pierce"] as const) {
    if (attack[key] !== undefined && combat.kind !== "symbol-pool") add([...at, key], SYMBOL_BLOW_ONLY);
  }
  const conditions = new Set(definition.sheet.live.conditions.map((condition) => condition.id));
  const saves = new Set(definition.sheet.saves.map((save) => save.id));
  const damageTypes = definition.combat?.damageTypes?.map((type) => type.trim().toLowerCase());
  attack.onHit?.forEach((entry, index) => {
    if (entry.mode !== undefined && !attack.modes?.some((one) => one.id === entry.mode))
      add([...at, "onHit", index, "mode"], `The weapon has no mode "${entry.mode}"`);
    if (!conditions.has(entry.condition))
      add([...at, "onHit", index, "condition"], `Unknown condition "${entry.condition}"`);
    for (const key of ["save", "saveEnds"] as const) {
      const save = entry[key]?.save;
      if (save !== undefined && !saves.has(save)) add([...at, "onHit", index, key, "save"], `Unknown save "${save}"`);
    }
    // One that ends on a save has no clock of its own to run beside it.
    if (entry.saveEnds && entry.rounds !== undefined) {
      add(
        [...at, "onHit", index, "rounds"],
        "A condition that ends on a save lasts until the save succeeds, so remove its duration in rounds",
      );
    }
    targetIsIssues(definition, entry.targetIs, [...at, "onHit", index, "targetIs"], add);
    const check = entry.checkEnds?.check;
    if (check !== undefined && !combat.checks?.some((one) => one.id === check))
      add([...at, "onHit", index, "checkEnds", "check"], `Unknown check "${check}"`);
  });
  attack.against?.forEach((entry, index) => {
    targetIsIssues(definition, entry.is, [...at, "against", index, "is"], add);
    if (entry.marked !== undefined && !conditions.has(entry.marked))
      add([...at, "against", index, "marked"], `Unknown condition "${entry.marked}"`);
    if (entry.mode && !(combat.attackRoll?.advantage ?? combat.pool?.advantage)) {
      add([...at, "against", index, "mode"], "This fight never rolls twice, so there is no mode to change");
    }
  });
  attack.slay?.forEach((entry, index) => {
    const where = [...at, "slay", index];
    targetIsIssues(definition, entry.is, [...where, "is"], add);
    targetIsIssues(definition, entry.not, [...where, "not"], add);
    if (entry.save && !saves.has(entry.save.save)) add([...where, "save", "save"], `Unknown save "${entry.save.save}"`);
    entry.immuneTo?.forEach((type, typeIndex) => {
      if (damageTypes && !damageTypes.includes(type.trim().toLowerCase()))
        add([...where, "immuneTo", typeIndex], `Unknown damage type "${type}"`);
    });
    // What it spends is the item's own count, so the item has one.
    if (entry.charges !== undefined && !item.charges) {
      add([...where, "charges"], "A slay that spends charges must be on an item that holds charges");
    }
    // What a made save leaves instead (1.192) is the ruleset's own conditions.
    entry.saved?.forEach((applies, appliesIndex) => {
      if (!conditions.has(applies.condition))
        add([...where, "saved", appliesIndex, "condition"], `Unknown condition "${applies.condition}"`);
      escapeDcIssues(definition, applies, [...where, "saved", appliesIndex], add);
    });
  });
  // Charges spent on a hit (1.273) are the item's own, and what they put on the target is the
  // ruleset's.
  attack.spends?.forEach((spend, index) => {
    const where = [...at, "spends", index];
    if (spend.charges !== undefined && !item.charges)
      add([...where, "charges"], "Charges spent on a hit come from the item, so it must hold charges");
    // Its own uses (1.534) are one item's, as a further use's are.
    if (spend.uses && !item.charges && item.stack !== 1)
      add([...where, "uses"], "An item whose hits count their own uses can't stack, so its stack must be 1");
    spend.uses?.recharge?.rests.forEach((rest, at2) => {
      if (!definition.rests.some((entry) => entry.id === rest))
        add([...where, "uses", "recharge", "rests", at2], `Unknown rest "${rest}"`);
    });
    if (spend.save && !saves.has(spend.save.save)) add([...where, "save", "save"], `Unknown save "${spend.save.save}"`);
    if (spend.type !== undefined && damageTypes && !damageTypes.includes(spend.type.trim().toLowerCase()))
      add([...where, "type"], `Unknown damage type "${spend.type}"`);
    spend.onHit?.forEach((entry, entryIndex) => {
      if (!conditions.has(entry.condition))
        add([...where, "onHit", entryIndex, "condition"], `Unknown condition "${entry.condition}"`);
      for (const key of ["save", "saveEnds"] as const) {
        const save = entry[key]?.save;
        if (save !== undefined && !saves.has(save))
          add([...where, "onHit", entryIndex, key, "save"], `Unknown save "${save}"`);
      }
    });
  });
  // An oathbow's other weapons (1.192): a condition the ruleset has, in a fight that rolls twice.
  if (attack.othersWhileMarked) {
    const rule = attack.othersWhileMarked;
    if (!conditions.has(rule.condition))
      add([...at, "othersWhileMarked", "condition"], `Unknown condition "${rule.condition}"`);
    if (!(combat.attackRoll?.advantage ?? combat.pool?.advantage)) {
      add([...at, "othersWhileMarked", "mode"], "This fight never rolls twice, so there is no mode to change");
    }
  }
  attack.plus?.forEach((clause, index) => plusClauseIssues(definition, clause, [...at, "plus", index], add));
}

/** One clause of an item's blow, or of one of its modes (1.190), against the ruleset's names. */
function plusClauseIssues(
  definition: RulesetDefinition,
  clause: z.infer<typeof itemPlusClauseSchema>,
  where: (string | number)[],
  add: (path: (string | number)[], message: string) => void,
): void {
  const conditions = new Set(definition.sheet.live.conditions.map((condition) => condition.id));
  const saves = new Set(definition.sheet.saves.map((save) => save.id));
  const damageTypes = definition.combat?.damageTypes?.map((type) => type.trim().toLowerCase());
  if (clause.type && damageTypes && !damageTypes.includes(clause.type.trim().toLowerCase())) {
    add([...where, "type"], `Unknown damage type "${clause.type}"`);
  }
  if (clause.save && !saves.has(clause.save.save))
    add([...where, "save", "save"], `Unknown save "${clause.save.save}"`);
  targetIsIssues(definition, clause.targetIs, [...where, "targetIs"], add);
  targetIsIssues(definition, clause.not, [...where, "not"], add);
  if (clause.marked !== undefined && !conditions.has(clause.marked))
    add([...where, "marked"], `Unknown condition "${clause.marked}"`);
}

/** What a reaction answers, at its first moment and at every one it is `also` taken at: catalogs
 *  this ruleset has, and entries of them. Whether the entry itself is there is read with the catalog's
 *  own file, which may be kept apart; one that is not simply never opens the moment. */
export function reactionAgainstIssues(
  catalogIds: ReadonlySet<string>,
  reaction: RulesetReactionMomentDeclaration,
  path: (string | number)[],
  add: (path: (string | number)[], message: string) => void,
): void {
  const one = (against: RulesetReactionMomentDeclaration["against"], at: (string | number)[]) => {
    against?.catalogs?.forEach((id, index) => {
      if (!catalogIds.has(id)) add([...at, "catalogs", index], `Unknown catalog "${id}"`);
    });
    against?.entries?.forEach((ref, index) => {
      const id = ref.slice(0, ref.indexOf("/"));
      if (!catalogIds.has(id)) add([...at, "entries", index], `Unknown catalog "${id}"`);
    });
  };
  one(reaction.against, [...path, "against"]);
  reaction.also?.forEach((moment, index) => one(moment.against, [...path, "also", index, "against"]));
}

/** What a shape change's forms need (1.392): a fight, and a condition with `shape` among what it puts
 *  on, which is what holds the form. */
export function shapeFormsIssues(
  definition: RulesetDefinition,
  applies: ReadonlyArray<{ condition: string }> | undefined,
  path: (string | number)[],
  add: (path: (string | number)[], message: string) => void,
): void {
  if (!definition.combat) {
    add([...path, "forms"], "A shape is taken in a fight, so the ruleset needs a combat block");
    return;
  }
  const shaped = new Set((definition.combat.conditions ?? []).filter((one) => one.shape).map((one) => one.condition));
  if (!applies?.some((one) => shaped.has(one.condition))) {
    add([...path, "forms"], 'The form is held by what it puts on, so "applies" names a condition with "shape"');
  }
}

/** What is wrong with somebody's own ways of hiding (1.292): read only where hiding is real, behind
 *  somebody larger only where there are sizes, and lost only with conditions the sheet has. */
export function hidingTraitsIssues(
  definition: RulesetDefinition,
  traits: { behindLarger?: true; aware?: RulesetAware; stillWhile?: { holds?: string } },
  path: Array<string | number>,
  add: (path: Array<string | number>, message: string) => void,
): void {
  if (!definition.combat?.hiding) {
    add(path, "A way of hiding only works with combat.hiding, so add combat.hiding");
    return;
  }
  if (traits.behindLarger && !definition.combat.sizes) {
    add([...path, "behindLarger"], "Hiding behind someone larger needs combat.sizes");
  }
  const conditions = new Set(definition.sheet.live.conditions.map((condition) => condition.id));
  // The camouflage Hide in Plain Sight needs (1.309) is one of the sheet's conditions.
  const holds = traits.stillWhile?.holds;
  if (holds !== undefined && !conditions.has(holds))
    add([...path, "stillWhile", "holds"], `Unknown condition "${holds}"`);
  if (traits.aware) awareIssues(definition, traits.aware, [...path, "aware"], add);
}

/** What is wrong with an awareness (1.292, 1.439): lost only with the sheet's conditions, of the
 *  ruleset's own creature types, and read where hiding is real. */
export function awareIssues(
  definition: RulesetDefinition,
  aware: RulesetAware,
  path: Array<string | number>,
  add: (path: Array<string | number>, message: string) => void,
): void {
  if (!definition.combat?.hiding) {
    add(path, "Awareness only works with combat.hiding, so add combat.hiding");
    return;
  }
  const conditions = new Set(definition.sheet.live.conditions.map((condition) => condition.id));
  aware.lostWith?.forEach((condition, conditionIndex) => {
    if (!conditions.has(condition)) add([...path, "lostWith", conditionIndex], `Unknown condition "${condition}"`);
  });
  targetIsIssues(definition, aware.of, [...path, "of"], add);
}
