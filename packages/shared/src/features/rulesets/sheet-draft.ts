// A companion who joins a running game on a ruleset, with nothing on their sheet: what the model is asked for, and what
// of its answer goes on the sheet. It works from any ruleset's own fields, skills and lists, and takes somebody already
// in the party as the measure of how strong the newcomer may be.
import {
  rowsFromCatalogEntry,
  type RulesetCatalogEntry,
  type RulesetDefinition,
  type RulesetSheetBuild,
} from "../../schemas/ruleset.schema.js";
import { RULESET_CATALOG_ROW_KEY } from "../../schemas/ruleset-entry-issues.js";
import { recordOrEmpty } from "../../utils/json-record.js";
import { defaultRulesetSheetBuild } from "./sheet-math.js";
import {
  rulesetBuilderInitialize,
  rulesetBuilderRoll,
  rulesetBuilderStepVisible,
  rulesetSheetBuildIsBlank,
} from "./sheet-builder.js";

type RulesetSheetField = RulesetDefinition["sheet"]["fields"][number];
type Scalar = string | number | boolean;
type Entries = Readonly<Record<string, readonly RulesetCatalogEntry[]>>;

/** Fields, names of a catalog and characters of the measure's sheet told at most. */
const FIELDS_MAX = 90;
const NAMES_MAX = 70;
const MEASURE_MAX = 7000;

const plain = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

/** The catalogs whose entries write rows on a sheet: gifts, feats, spells, trades. */
const rowCatalogs = (definition: RulesetDefinition) =>
  (definition.catalogs ?? []).filter((catalog) => catalog.holds !== "creatures" && catalog.holds !== "items");

/** The catalogs `rulesetSheetDraftPrompt` wants the entries of. */
export const rulesetSheetDraftCatalogs = (definition: RulesetDefinition): string[] =>
  rowCatalogs(definition).map((catalog) => catalog.id);

function fieldWords(field: RulesetSheetField): string {
  const kind =
    field.type === "number"
      ? `number ${field.min} to ${field.max}`
      : field.type === "enum"
        ? `one of ${field.values.slice(0, 40).join(" | ")}`
        : field.type === "boolean"
          ? "true or false"
          : "text";
  return `${field.id} (${field.label}: ${kind})`;
}

/** The sheet of somebody in the party without what nobody would copy: empty fields and long notes. */
function measureOf(definition: RulesetDefinition, build: RulesetSheetBuild): string {
  const blank = defaultRulesetSheetBuild(definition);
  const short = (value: unknown) => (typeof value === "string" && value.length > 80 ? `${value.slice(0, 79)}…` : value);
  const lists = Object.fromEntries(
    Object.entries(build.lists)
      .filter(([, rows]) => rows.length)
      .map(([id, rows]) => [
        id,
        rows
          .slice(0, 12)
          .map((row) =>
            Object.fromEntries(
              Object.entries(row).flatMap(([key, value]) => (value === "" ? [] : [[key, short(value)]])),
            ),
          ),
      ]),
  );
  const fields = Object.fromEntries(
    Object.entries(build.fields).flatMap(([id, value]) =>
      value === blank.fields[id] || value === "" ? [] : [[id, short(value)]],
    ),
  );
  return JSON.stringify({ abilities: build.abilities, skills: build.skills, saves: build.saves, fields, lists }).slice(
    0,
    MEASURE_MAX,
  );
}

export function rulesetSheetDraftPrompt(
  definition: RulesetDefinition,
  input: {
    name: string;
    /** Who they are: their card, or what the story said of them. */
    who: string;
    /** Somebody in the party to measure them by. */
    measure?: { name: string; build: RulesetSheetBuild } | null;
    entries?: Entries;
    /** The weapons and armor they may bring along, by name. */
    gear?: readonly string[];
  },
): string {
  const { sheet, resolution } = definition;
  const measured = input.measure && !rulesetSheetBuildIsBlank(definition, input.measure.build) ? input.measure : null;
  const abilities = sheet.abilities.filter((ability) => !ability.value);
  const catalogs = rowCatalogs(definition).flatMap((catalog) => {
    const names = (input.entries?.[catalog.id] ?? []).slice(0, NAMES_MAX).map((entry) => entry.label);
    return names.length ? [`- ${catalog.label}: ${names.join("; ")}`] : [];
  });
  return [
    `You fill in the character sheet of ${input.name}, who joins the party of a game of ${definition.name}. Answer with one JSON object and nothing else.`,
    `{"abilities": {id: number}, "skills": {id: tier id}, "saves": {id: tier id}, "fields": {id: value}, "picks": ["name of an entry"], "lists": {id: [{column: value}]}}. Leave out what does not apply.`,
    ...(abilities.length
      ? [
          `Abilities: ${abilities.map((one) => `${one.id} (${one.label}, ${one.min} to ${one.max}, usually ${one.default})`).join("; ")}.`,
        ]
      : []),
    ...(sheet.skills.length ? [`Skills: ${sheet.skills.map((one) => `${one.id} (${one.label})`).join("; ")}.`] : []),
    ...(sheet.saves?.length ? [`Saves: ${sheet.saves.map((one) => `${one.id} (${one.label})`).join("; ")}.`] : []),
    `Tiers, weakest first: ${resolution.proficiencyTiers.map((tier) => `${tier.id} (${tier.label})`).join("; ")}.`,
    `Fields: ${sheet.fields.slice(0, FIELDS_MAX).map(fieldWords).join("; ")}.`,
    ...(sheet.lists.length
      ? [
          `Lists, for what no entry below covers: ${sheet.lists.map((list) => `${list.id} (${list.label}: ${list.columns.map((column) => column.id).join(", ")})`).join("; ")}.`,
        ]
      : []),
    ...(catalogs.length ? [`Entries to pick from, by their exact name:\n${catalogs.join("\n")}`] : []),
    ...(input.gear?.length
      ? [
          `Add "gear": ["name"], the weapons, armor and shield they bring along, by their exact name and at most five: what the story says they carry, or else what somebody like them has, and nothing for one who bears no arms. Write no weapon of theirs in a list. To choose from: ${input.gear.join("; ")}.`,
        ]
      : []),
    measured
      ? `They are as strong as ${measured.name}, never stronger, and good at other things where the story says so. ${measured.name}'s sheet, for the form and the measure: ${measureOf(definition, measured.build)}`
      : "They are a capable beginner by these rules.",
    `Only what fits who they are; nothing invented that the story would contradict.`,
    `Who they are:\n${input.who.slice(0, 6000)}`,
  ].join("\n\n");
}

const scalar = (value: unknown): value is Scalar =>
  typeof value === "string" || typeof value === "boolean" || (typeof value === "number" && Number.isFinite(value));

/** A value as a field or a list's column holds it, or nothing where it cannot. */
function held(
  field: RulesetSheetField | RulesetDefinition["sheet"]["lists"][number]["columns"][number],
  value: unknown,
) {
  if (!scalar(value)) return undefined;
  if (field.type === "number") {
    const number = Math.round(Number(value));
    return Number.isFinite(number) && value !== "" && typeof value !== "boolean"
      ? Math.max(field.min ?? -Infinity, Math.min(field.max ?? Infinity, number))
      : undefined;
  }
  if (field.type === "boolean") return typeof value === "boolean" ? value : undefined;
  if (field.type === "enum") {
    const said = plain(String(value));
    return field.values.find((one) => one === value) ?? field.values.find((one) => plain(one) === said);
  }
  // (an entry's own gap, "Legal or Warfare (choose) Lore", has nobody here to fill it)
  return String(value)
    .replace(/\s*\(choose\)/giu, "")
    .trim()
    .slice(0, field.type === "text" ? field.maxLength : 240);
}

/**
 * The dice a character of this ruleset rolls when they are made, rolled for a newcomer, and the starting values that
 * come of them. A number nobody named had been the measure's own roll: three hired hands had the 1 hit point of the
 * hero, whatever their Hit Die (Old-School playtest N110, 2027-01-02). Abilities stay as the story has them.
 */
export function rollRulesetSheetDraft(
  definition: RulesetDefinition,
  drafted: RulesetSheetBuild,
  die: (sides: number) => number,
): RulesetSheetBuild {
  const steps = definition.sheet.builder?.steps ?? [];
  let build = drafted;
  for (const step of steps) {
    if (step.kind !== "roll" || !rulesetBuilderStepVisible(definition, step, build)) continue;
    for (const roll of step.rolls) {
      if (roll.field === undefined || roll.gain) continue;
      const sets = Array.from({ length: roll.best ?? 1 }, () =>
        Array.from({ length: roll.dice.count }, () => die(roll.dice.sides)),
      );
      build = rulesetBuilderRoll(definition, build, {}, step.id, roll.id, sets).build;
    }
  }
  // (a ruleset without such dice keeps the starting values as they were written)
  if (build === drafted) return drafted;
  for (const step of steps)
    if (step.kind === "initialize" && rulesetBuilderStepVisible(definition, step, build))
      build = rulesetBuilderInitialize(definition, build, {}, {}, step.id).build;
  return build;
}

/** The sheet the answer makes, every value held to what the ruleset allows and the whole to the measure's strength.
 *  Null when there is nothing in it to put on a sheet. */
export function readRulesetSheetDraft(
  definition: RulesetDefinition,
  answer: unknown,
  input: { measure?: RulesetSheetBuild | null; entries?: Entries } = {},
): RulesetSheetBuild | null {
  const { sheet, resolution } = definition;
  const said = recordOrEmpty(answer);
  const build = defaultRulesetSheetBuild(definition);
  const measure = input.measure && !rulesetSheetBuildIsBlank(definition, input.measure) ? input.measure : null;

  const own = sheet.abilities.filter((ability) => !ability.value);
  const abilities = recordOrEmpty(said.abilities);
  for (const ability of own) {
    const value = Number(abilities[ability.id] ?? NaN);
    if (Number.isFinite(value))
      build.abilities[ability.id] = Math.max(ability.min, Math.min(ability.max, Math.round(value)));
  }
  // As strong as the measure all told: the highest come down first.
  const total = (scores: Record<string, number>) => own.reduce((sum, one) => sum + (scores[one.id] ?? one.default), 0);
  if (measure)
    for (let over = total(build.abilities) - total(measure.abilities); over > 0; over--) {
      const top = own
        .filter((one) => build.abilities[one.id]! > one.min)
        .sort((a, b) => build.abilities[b.id]! - build.abilities[a.id]!)[0];
      if (!top) break;
      build.abilities[top.id]!--;
    }

  const tiers = resolution.proficiencyTiers;
  const rank = (id: string) => tiers.findIndex((tier) => tier.id === id);
  const ranked = (from: unknown, known: ReadonlyArray<{ id: string }>, most: Record<string, string> | undefined) => {
    const got = Object.entries(recordOrEmpty(from)).flatMap(([id, tier]) => {
      const found = tiers.find((one) => one.id === tier || plain(one.label) === plain(String(tier)));
      return found && rank(found.id) > 0 && known.some((one) => one.id === id) ? [{ id, tier: found.id }] : [];
    });
    if (most) {
      const highest = Math.max(1, ...Object.values(most).map(rank));
      for (const one of got) if (rank(one.tier) > highest) one.tier = tiers[highest]!.id;
      const room = Object.values(most).reduce((sum, tier) => sum + Math.max(0, rank(tier)), 0);
      got.sort((a, b) => rank(b.tier) - rank(a.tier));
      let spent = 0;
      for (let at = 0; at < got.length; at++) {
        spent += rank(got[at]!.tier);
        if (spent > room) {
          got.length = at;
          break;
        }
      }
    }
    return Object.fromEntries(got.map((one) => [one.id, one.tier]));
  };
  build.skills = ranked(said.skills, sheet.skills, measure?.skills);
  build.saves = ranked(said.saves, sheet.saves ?? [], measure?.saves);

  const fields = recordOrEmpty(said.fields);
  for (const field of sheet.fields) {
    const value = held(field, fields[field.id]);
    if (value !== undefined && value !== "") build.fields[field.id] = value;
    // A number nobody named is the measure's: the level the party is at, the points it has.
    // (but not its magic: a hired teamster had a wizard's spell slots, Pathfinder playtest N100, 2027-01-01)
    else if (
      field.type === "number" &&
      measure &&
      typeof measure.fields[field.id] === "number" &&
      !/\b(?:slots?|spells?|cantrips?|magic|mana|casting|focus)\b/iu.test(field.label)
    )
      build.fields[field.id] = measure.fields[field.id]!;
    if (field.type === "number" && measure && /level|tier|points|\bxp\b|experience/iu.test(field.label)) {
      const cap = measure.fields[field.id];
      if (typeof cap === "number" && (build.fields[field.id] as number) > cap) build.fields[field.id] = cap;
    }
  }

  const rowsOf = (id: string) => (build.lists[id] ??= []) as Array<Record<string, Scalar>>;
  const add = (listId: string, row: Record<string, unknown>) => {
    const list = sheet.lists.find((one) => one.id === listId);
    if (!list || rowsOf(listId).length >= list.maxItems) return;
    const made: Record<string, Scalar> = {};
    for (const column of list.columns) {
      const value = held(column, row[column.id]) ?? column.default;
      if (value !== undefined) made[column.id] = value as Scalar;
    }
    // Where it came from stays with it: its uses are priced and healed by that, and a rest gives them back.
    const ref = row[RULESET_CATALOG_ROW_KEY];
    if (typeof ref === "string") made[RULESET_CATALOG_ROW_KEY] = ref;
    const first = list.columns.find((column) => column.type === "text");
    const called = first ? plain(String(made[first.id] ?? "")) : "";
    if (first && (!called || rowsOf(listId).some((other) => plain(String(other[first.id] ?? "")) === called))) return;
    rowsOf(listId).push(made);
  };
  const entries = Object.entries(input.entries ?? {}).flatMap(([catalog, all]) =>
    all.map((entry) => ({ catalog, entry })),
  );
  const take = ({ catalog, entry }: (typeof entries)[number]) => {
    for (const { list, row } of rowsFromCatalogEntry(catalog, entry)) add(list, row);
  };
  /** The one entry a written row is, by its name in a list that entry writes to. */
  const entryOf = (listId: string, row: Record<string, unknown>) => {
    const first = sheet.lists.find((one) => one.id === listId)?.columns.find((column) => column.type === "text");
    const name = first ? plain(String(row[first.id] ?? "")) : "";
    if (!first || !name) return undefined;
    const same = entries.filter(
      ({ entry }) =>
        plain(entry.label) === name &&
        entry.rows?.some((one) => one.list === listId && plain(String(one.values[first.id] ?? "")) === name),
    );
    return same.length === 1 ? same[0] : undefined;
  };
  for (const pick of Array.isArray(said.picks) ? said.picks.slice(0, 24) : []) {
    const wanted = plain(String(pick));
    const found = entries.find((one) => plain(one.entry.label) === wanted || one.entry.id === pick);
    if (!found) continue;
    const { entry } = found;
    take(found);
    for (const [id, value] of Object.entries(entry.grants?.sets ?? {})) {
      const field = sheet.fields.find((one) => one.id === id);
      const kept = field && held(field, value);
      if (kept !== undefined) build.fields[id] = kept;
    }
  }
  for (const [id, rows] of Object.entries(recordOrEmpty(said.lists)))
    if (Array.isArray(rows))
      for (const row of rows.slice(0, 16)) {
        // (a fighter's Second Wind written by hand healed nothing and waited for a night: D&D playtest, 2027-01-01)
        const written = recordOrEmpty(row);
        const known = entryOf(id, written);
        if (known) take(known);
        else add(id, written);
      }
  for (const [id, rows] of Object.entries(build.lists)) if (!rows.length) delete build.lists[id];

  return rulesetSheetBuildIsBlank(definition, build) ? null : build;
}
