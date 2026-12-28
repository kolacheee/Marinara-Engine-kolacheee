// Readers that walk a ruleset document or a catalog file and visit where a key is written. They know nothing of the
// schema, so the import check, the package gate and the client share them without loading it.

/** Keys under which an author writes free data, never a save: a field's value labels, a value map
 *  (a sheet row's values, a borrowed catalog's `from.sheet.values`) and a resolution override's
 *  patch. Their keys are the author's own strings, so a map there may read `{ save, onSuccess }`. */
const RULESET_FREE_DATA_KEYS = new Set(["valueLabels", "values", "set"]);

/** Every basic save (Capability API 1.855) inside `value`. Each save that can be basic is the
 *  object under a `save` key (an action's, a creature action's, a clause's, a damage part's), so
 *  only those are read, and the free-data maps above are skipped. `visit` gets the path of its
 *  `onSuccess`. The import check and the package gate both read saves by this, so they agree. */
export function eachRulesetBasicSave(
  value: unknown,
  visit: (path: (string | number)[]) => void,
  path: (string | number)[] = [],
  depth = 0,
): void {
  if (depth > 40 || value === null || typeof value !== "object") return;
  if (Array.isArray(value)) {
    value.forEach((one, index) => eachRulesetBasicSave(one, visit, [...path, index], depth + 1));
    return;
  }
  for (const [key, one] of Object.entries(value)) {
    if (RULESET_FREE_DATA_KEYS.has(key)) continue;
    if (key === "save" && one !== null && typeof one === "object" && !Array.isArray(one)) {
      const save = one as Record<string, unknown>;
      if (save.onSuccess === "basic" && typeof save.save === "string") visit([...path, key, "onSuccess"]);
    }
    eachRulesetBasicSave(one, visit, [...path, key], depth + 1);
  }
}

/** Every price an action carries (Capability API 1.856) and every `lighter: true` in a ruleset or a
 *  catalog file: `actions` holding a positive number or a `{ column }`, and `lighter` set to true.
 *  Read by position, never by key name anywhere: only the objects that accept the keys are looked
 *  at (an entry's `mechanics`, a creature's actions and `onDeath`, an item's `attack`, `use`,
 *  `useTable` and `moreUses` rows, and `combat.contests` and `combat.abilities`), because many
 *  maps are keyed by ids the author chose, and a field or a budget may be called `actions`.
 *  `visit` gets the path of the key. The import check and the package gate read these alike. */
export function eachRulesetActionPrice856(document: unknown, visit: (path: (string | number)[]) => void): void {
  const plain = (value: unknown): Record<string, unknown> | undefined =>
    value !== null && typeof value === "object" && !Array.isArray(value)
      ? (value as Record<string, unknown>)
      : undefined;
  const list = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);
  /** One object that accepts the keys. */
  const read = (value: unknown, path: (string | number)[]) => {
    const one = plain(value);
    if (!one) return;
    const price = one.actions;
    if ((typeof price === "number" && price > 0) || typeof plain(price)?.column === "string") {
      visit([...path, "actions"]);
    }
    if (one.lighter === true) visit([...path, "lighter"]);
  };
  const each = (value: unknown, path: (string | number)[], inside: (one: unknown, at: (string | number)[]) => void) =>
    list(value).forEach((one, index) => inside(one, [...path, index]));
  const entry = (value: unknown, at: (string | number)[]) => {
    const one = plain(value);
    if (!one) return;
    read(one.mechanics, [...at, "mechanics"]);
    const creature = plain(one.creature);
    if (creature) {
      each(creature.actions, [...at, "creature", "actions"], read);
      read(creature.onDeath, [...at, "creature", "onDeath"]);
    }
    const item = plain(one.item);
    if (item) {
      read(item.attack, [...at, "item", "attack"]);
      read(item.use, [...at, "item", "use"]);
      each(item.useTable, [...at, "item", "useTable"], (row, where) => read(plain(row)?.use, [...where, "use"]));
      each(item.moreUses, [...at, "item", "moreUses"], (row, where) => read(plain(row)?.use, [...where, "use"]));
    }
  };
  const root = plain(document);
  if (!root) return;
  each(root.entries, ["entries"], entry);
  each(root.catalogs, ["catalogs"], (catalog, at) => each(plain(catalog)?.entries, [...at, "entries"], entry));
  const combat = plain(root.combat);
  each(combat?.contests, ["combat", "contests"], read);
  each(combat?.abilities, ["combat", "abilities"], read);
}

/** The keys under which a condition an action puts on is written, as one entry or a list of them. */
const RULESET_APPLIES_KEYS = ["applies", "appliesSelf", "saved"] as const;

/** Keys holding the author's own data, whose inner names and columns are theirs: a creature's sheet and
 *  its lists, an entry's rows, a combat attack list's `always` rows. A list of rows called `applies`
 *  with the columns `condition` and `duration` is no condition put on. */
const RULESET_AUTHOR_DATA_KEYS = new Set([...RULESET_FREE_DATA_KEYS, "sheet", "lists", "rows", "always"]);

/** The only places in a ruleset or a catalog file that put conditions on: a catalog entry (a file's
 *  `entries`, the ruleset's own and each catalog's inline ones) and `combat.conditions`. The top-level
 *  `sheet`, `items`, `battle` and the rest hold none. Paths in the result are the document's own. */
export function rulesetAppliedScope(document: unknown): unknown {
  const root =
    document !== null && typeof document === "object" && !Array.isArray(document)
      ? (document as Record<string, any>)
      : {};
  return {
    entries: root.entries,
    catalogs: Array.isArray(root.catalogs)
      ? root.catalogs.map((catalog: any) => ({ entries: catalog?.entries }))
      : undefined,
    combat: { conditions: root.combat?.conditions },
  };
}

/** Where one condition an action puts on is written, for `eachRulesetApplied`. */
export interface RulesetAppliedSite {
  /** The entry's own path, and the list it is in. */
  path: (string | number)[];
  list: Record<string, unknown>[];
  /** Which of `RULESET_APPLIES_KEYS` it is under, and whether that key's own object rolls a save, or
   *  is the `failedBy` of one that does. */
  key: string;
  rollsSave: boolean;
  failedBy: boolean;
  /** The object that key is on, and for a charge's, the action it charges, whose drop or slay it keeps. */
  holder: Record<string, unknown>;
  outer?: Record<string, unknown>;
}

/** Every condition an action puts on inside `value`: an object with a `condition` and a `duration`
 *  under one of `RULESET_APPLIES_KEYS`, wherever the key is written. Read by that shape and that key, so
 *  a map keyed by an author's own ids is no list of them. `visit` also gets whether the object holding
 *  the list rolls a save (it has one), or is the `failedBy` of one that does. */
export function eachRulesetApplied(
  value: unknown,
  visit: (entry: Record<string, unknown>, site: RulesetAppliedSite) => void,
  path: (string | number)[] = [],
  holder?: { key: string; parent: Record<string, unknown> },
  depth = 0,
): void {
  if (depth > 40 || value === null || typeof value !== "object") return;
  if (Array.isArray(value)) {
    value.forEach((one, index) => eachRulesetApplied(one, visit, [...path, index], holder, depth + 1));
    return;
  }
  const node = value as Record<string, unknown>;
  for (const [key, one] of Object.entries(node)) {
    if (RULESET_AUTHOR_DATA_KEYS.has(key)) continue;
    if ((RULESET_APPLIES_KEYS as readonly string[]).includes(key)) {
      const single = one !== null && typeof one === "object" && !Array.isArray(one);
      const list = (Array.isArray(one) ? one : single ? [one] : []).filter(
        (entry): entry is Record<string, unknown> =>
          entry !== null &&
          typeof entry === "object" &&
          typeof (entry as Record<string, unknown>).condition === "string" &&
          (entry as Record<string, unknown>).duration !== undefined,
      );
      const failedBy = holder?.key === "failedBy";
      // An engulf's own save is the one its action rolls (1.403).
      const engulfs = (node.engulf as Record<string, unknown> | undefined)?.save !== undefined;
      // A charge with no save of its own rolls its action's (1.186).
      const charges = holder?.key === "charge" && holder.parent.save !== undefined;
      list.forEach((entry) =>
        visit(entry, {
          path: [...path, key, ...(Array.isArray(one) ? [(one as unknown[]).indexOf(entry)] : [])],
          list,
          key,
          rollsSave: node.save !== undefined || engulfs || charges || (failedBy && holder?.parent.save !== undefined),
          failedBy,
          holder: node,
          ...(holder?.key === "charge" ? { outer: holder.parent } : {}),
        }),
      );
    }
    eachRulesetApplied(one, visit, [...path, key], { key, parent: node }, depth + 1);
  }
}

/** Every use of the keys of Capability API 1.860 in a ruleset or a catalog file: `value` on a combat
 *  condition, `perValue` and `kind` on the modifiers of a condition, a level, an item and an applied
 *  effect and `perValue` on a condition's budget, and a whole-number `value` or an `on` on a condition an
 *  action puts on. Read by position, never by key name alone: only the objects that accept the keys are
 *  looked at, because a field, a budget or a map may use the same names as ids the author chose, and an
 *  applied `value` that is a reference (1.274) is not new. `visit` gets the path of the key. The import
 *  check and the package gate read these alike. */
export function eachRulesetConditionValue860(document: unknown, visit: (path: (string | number)[]) => void): void {
  const plain = (value: unknown): Record<string, unknown> | undefined =>
    value !== null && typeof value === "object" && !Array.isArray(value)
      ? (value as Record<string, unknown>)
      : undefined;
  const list = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);
  const each = (value: unknown, path: (string | number)[], inside: (one: unknown, at: (string | number)[]) => void) =>
    list(value).forEach((one, index) => inside(one, [...path, index]));
  const modifiers = (holder: unknown, path: (string | number)[]) =>
    each(plain(holder)?.modifiers, [...path, "modifiers"], (one, at) => {
      const modifier = plain(one);
      if (modifier?.perValue !== undefined) visit([...at, "perValue"]);
      if (modifier?.kind !== undefined) visit([...at, "kind"]);
    });
  const entry = (value: unknown, at: (string | number)[]) => {
    const one = plain(value);
    if (!one) return;
    modifiers(plain(one.mechanics)?.contextual, [...at, "mechanics", "contextual"]);
    const item = plain(one.item);
    if (item) {
      modifiers(item.worn, [...at, "item", "worn"]);
      modifiers(item.carried, [...at, "item", "carried"]);
      each(item.requires, [...at, "item", "requires"], (row, where) =>
        modifiers(plain(row)?.otherwise, [...where, "otherwise"]),
      );
      // Each place an item writes a use.
      const use = (holder: unknown, where: (string | number)[]) =>
        modifiers(plain(plain(holder)?.use)?.contextual, [...where, "use", "contextual"]);
      use(item, [...at, "item"]);
      each(item.useTable, [...at, "item", "useTable"], use);
      each(item.moreUses, [...at, "item", "moreUses"], use);
    }
  };
  const root = plain(document);
  if (!root) return;
  each(root.entries, ["entries"], entry);
  each(root.catalogs, ["catalogs"], (catalog, at) => each(plain(catalog)?.entries, [...at, "entries"], entry));
  const combat = plain(root.combat);
  each(combat?.conditions, ["combat", "conditions"], (condition, at) => {
    const one = plain(condition);
    if (!one) return;
    if (one.value !== undefined) visit([...at, "value"]);
    modifiers(one, at);
    each(one.budgets, [...at, "budgets"], (budget, where) => {
      if (plain(budget)?.perValue !== undefined) visit([...where, "perValue"]);
    });
  });
  each(combat?.levels, ["combat", "levels"], modifiers);
  eachRulesetApplied(rulesetAppliedScope(document), (applied, site) => {
    if (typeof applied.value === "number") visit([...site.path, "value"]);
    if (applied.on !== undefined) visit([...site.path, "on"]);
  });
}
