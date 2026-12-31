// One round of a told fight for a ruleset whose fights are only Choose Your Action (Call of Cthulhu, Fate, Trophy Dark):
// the same round that `narrated-round.service.ts` throws for fights on numbers, played by the ruleset's `cya` rules. Left
// to the Game Master, rolled harm never reached a foe, points were spent for nothing and an aspect was made that nobody
// wrote down (Sonnet Call of Cthulhu, Fate and Trophy Dark playtests, 2026-12-29).
import {
  createRulesetCya,
  cyaContext,
  cyaFoeKinds,
  type CyaAction,
  type CyaLogEntry,
  type CyaOption,
  type CyaRoll,
  type CyaRulesetMember,
  cyaRulesetProvider,
  type CyaState,
  type CyaUnit,
  fighterData,
  marinaraRandom,
  type RulesetCyaAction,
  type RulesetCyaProvider,
  type RulesetDefinition,
  type RulesetSheetOp,
  type SkillCheckResult,
} from "@marinara-engine/shared";
import {
  TOLD_ASPECT,
  TOLD_MAKES_TEXT,
  askedFor,
  askedOfEach,
  TOLD_NEW_NAME,
  withToldAspect,
  type ToldAction,
  type ToldEffect,
  type ToldKeep,
  type ToldRound,
} from "./narrated-round.service.js";

/** How many actions of each party member are thrown, and how many things a foe does in its turn. */
const ACTIONS = 18;
const FOE_ACTS = 3;
const SCENE = "Scene";
const FOES = "Foes";

const key = (name: string) => name.trim().toLowerCase();
/** Words that may stand in the list of what lasts, which is parted by these marks. */
const plain = (text: string) =>
  text
    .replace(/["“”[\]]/gu, "")
    .replace(/[,;=]/gu, " ")
    .replace(/\s+/gu, " ")
    .trim();
const quoted = (text: string) => text.replace(/["[\]]/gu, "").trim();
const signed = (value: number) => (value > 0 ? `+${value}` : `${value}`);

/** What a foe can still take: health, successes against it, or its free boxes counted by what each holds. */
interface Capacity {
  value: number;
  max: number;
}

function foeBoxes(definition: RulesetDefinition, unit: CyaUnit): Array<{ row: boolean[]; at: number; worth: number }> {
  const health = definition.cya!.health;
  if (health.how !== "boxes") return [];
  const { boxes = {} } = fighterData(unit);
  const seen = new Set<string>();
  return [
    ...health.kinds.flatMap((kind) => (kind.boxes ? [{ id: kind.boxes, takes: 0 }] : [])),
    ...health.consequences.map((one) => ({ id: one.track, takes: one.takes })),
  ].flatMap(({ id, takes }) => {
    const row = boxes[id];
    if (!row || seen.has(id)) return [];
    seen.add(id);
    return row.map((_, at) => ({ row, at, worth: takes || (health.worth === "place" ? at + 1 : 1) }));
  });
}

function capacityOf(definition: RulesetDefinition, unit: CyaUnit): Capacity {
  const { foe, left } = fighterData(unit);
  if (typeof foe?.health === "number") return { value: unit.out ? 0 : (left ?? foe.health), max: foe.health };
  const boxes = foeBoxes(definition, unit);
  const max = boxes.reduce((sum, one) => sum + one.worth, 0);
  const value = boxes.reduce((sum, { row, at, worth }) => sum + (row[at] ? 0 : worth), 0);
  // One hit more takes out whoever has nothing left to mark.
  return { value: unit.out ? 0 : value + 1, max: max + 1 };
}

/** Marks a foe as hurt as the story left it. */
function hurtTo(definition: RulesetDefinition, unit: CyaUnit, foe: { left: number; full?: number }): void {
  const data = fighterData(unit);
  if (typeof data.foe?.health === "number") {
    if (foe.full && foe.full !== data.foe.health) data.foe = { ...data.foe, health: foe.full };
    data.left = Math.max(1, Math.round((data.foe.health as number) * Math.min(1, foe.left)));
    return;
  }
  const { max } = capacityOf(definition, unit);
  const taken = max - Math.max(1, Math.round(max * Math.min(1, foe.left)));
  const boxes = foeBoxes(definition, unit);
  let best: { off: number; count: number; set: number } | undefined;
  for (let set = 0; set < 2 ** Math.min(10, boxes.length); set++) {
    const marked = boxes.filter((_, at) => set & (1 << at));
    const off = Math.abs(marked.reduce((sum, one) => sum + one.worth, 0) - taken);
    if (!best || off < best.off || (off === best.off && marked.length < best.count))
      best = { off, count: marked.length, set };
  }
  boxes.forEach(({ row, at }, index) => {
    if (best && best.set & (1 << index)) row[at] = true;
  });
}

type Kept = Map<string, string[]>;

/** What lasts from one reply to the next and stands on no sheet, by whose it is: aspects in play, a turn that is lost,
 *  dice on the next roll, shots left in a gun. Written so that the Game Master can read it too. */
function lasting(definition: RulesetDefinition, provider: RulesetCyaProvider, state: CyaState): Kept {
  const cya = definition.cya!;
  const kept: Kept = new Map();
  const nameOf = (id: string) => state.units.find((one) => one.id === id)?.name ?? "";
  const put = (owner: string, item: string) => kept.set(owner, [...(kept.get(owner) ?? []), item]);
  for (const unit of state.units) {
    if (unit.out && unit.side === "foe") continue;
    const data = unit.out ? { shots: fighterData(unit).shots, jammed: fighterData(unit).jammed } : fighterData(unit);
    for (const [id, turns] of Object.entries(data.on ?? {}))
      if (turns > 0) put(unit.name, `${plain(provider.fighters.conditionLabel(id))} for ${turns} turns`);
      else if (unit.side === "foe") put(unit.name, plain(provider.fighters.conditionLabel(id)));
    if (data.lost) {
      const holder = data.heldBy && nameOf(data.heldBy.id);
      put(unit.name, `loses the next turn${holder ? ` held by ${plain(holder)}` : ""}`);
    } else if (data.spared) put(unit.name, "has just lost a turn");
    for (const lean of data.leans ?? []) {
      // What lasts until their next turn is over when they have it.
      if (lean.until === "turn") continue;
      const by = [
        lean.bonus ? `bonus ${signed(lean.bonus)}` : "",
        lean.dice ? `dice ${signed(lean.dice)}` : "",
        lean.dark ? `dark ${signed(lean.dark)}` : "",
      ].filter(Boolean);
      if (by.length)
        put(unit.name, `next roll ${by.join(" ")} for ${lean.for}${lean.from ? ` from ${plain(lean.from)}` : ""}`);
    }
    for (const arm of provider.fighters.arms(unit)) {
      const shots = data.shots?.[arm.id];
      if (arm.shots && shots !== undefined && shots < arm.shots)
        put(unit.name, `${plain(arm.label)} ${shots} shots left`);
      if (data.jammed?.includes(arm.id)) put(unit.name, `${plain(arm.label)} jammed`);
    }
    for (const [id, times] of Object.entries(data.done ?? {})) {
      const counted =
        cya.actions.find((one) => one.id === id)?.times ?? data.foe?.moves[Number(/^move(\d+)$/u.exec(id)?.[1])]?.times;
      if (counted) put(unit.name, `did ${id} ${times} times`);
    }
  }
  for (const one of state.openings) {
    const free = one.free?.party ?? 0;
    if (one.hidden || (one.data?.fleeting && !free && !one.free?.foe)) continue;
    const owner = one.on ? nameOf(one.on) || SCENE : SCENE;
    kept.set(
      owner,
      withToldAspect(
        kept.get(owner) ?? [],
        `“${plain(one.label)}” party ${free} foes ${one.free?.foe ?? 0}${one.data?.fleeting ? " fleeting" : ""}`,
      ),
    );
  }
  if (cya.pool) put(FOES, `points ${Number((state.data as { pool?: number } | undefined)?.pool ?? 0)}`);
  return kept;
}

/** Puts that back into a fight set up anew. */
function restore(
  definition: RulesetDefinition,
  provider: RulesetCyaProvider,
  state: CyaState,
  kept: ReadonlyMap<string, string[]>,
) {
  const cya = definition.cya!;
  const itemsOf = (name: string) => kept.get(key(name)) ?? [];
  const opening = (item: string, on: CyaUnit | undefined, at: number): boolean => {
    const read = TOLD_ASPECT.exec(item);
    if (!read) return false;
    const [, label, party, foe, fleeting] = read;
    const free = { party: Number(party), foe: Number(foe) };
    const own = state.openings.find((one) => one.on === on?.id && plain(one.label) === label);
    if (own) {
      own.free = free;
      delete own.hidden;
    } else
      state.openings.push({
        id: `told${at}`,
        kind: "aspect",
        label: label!,
        free,
        ...(on ? { on: on.id } : {}),
        ...(fleeting ? { data: { fleeting: true } } : {}),
      });
    return true;
  };
  let made = 0;
  for (const item of itemsOf(SCENE)) opening(item, undefined, ++made);
  if (cya.pool) {
    const points = itemsOf(FOES).flatMap((item) => /^points (\d+)$/u.exec(item)?.[1] ?? [])[0];
    const usual = cya.pool * state.units.filter((unit) => unit.side === "party").length;
    (state.data ??= {}).pool = points === undefined ? usual : Number(points);
  }
  const labels = new Map(
    [...cya.conditions, ...definition.sheet.live.conditions].map((one) => [plain(one.label), one.id] as const),
  );
  for (const unit of state.units) {
    const data = fighterData(unit);
    for (const item of itemsOf(unit.name)) {
      if (opening(item, unit, ++made)) continue;
      const turns = /^(.+) for (\d+) turns$/u.exec(item);
      const condition = labels.get(turns?.[1] ?? item);
      if (condition) {
        data.on = { ...data.on, [condition]: Number(turns?.[2] ?? 0) };
        continue;
      }
      const lost = /^loses the next turn(?: held by (.+))?$/u.exec(item);
      if (lost) {
        const holder = lost[1] ? state.units.find((one) => plain(one.name) === lost[1]) : undefined;
        // Whoever held them is out of it: they are free.
        if (lost[1] && !holder) continue;
        data.lost = 1;
        if (holder) data.heldBy = { id: holder.id, with: "" };
        continue;
      }
      if (item === "has just lost a turn") {
        data.spared = true;
        continue;
      }
      const lean = /^next roll (.+?) for (any|actions|answers|shots)(?: from (.+))?$/u.exec(item);
      if (lean) {
        const by = (what: string) => Number(new RegExp(`${what} ([+-]?\\d+)`, "u").exec(lean[1]!)?.[1] ?? 0);
        data.leans = [
          ...(data.leans ?? []),
          {
            ...(by("bonus") ? { bonus: by("bonus") } : {}),
            ...(by("dice") ? { dice: by("dice") } : {}),
            ...(by("dark") ? { dark: by("dark") } : {}),
            until: "roll",
            for: lean[2] as "any",
            ...(lean[3] ? { from: lean[3] } : {}),
            key: item,
          },
        ];
        continue;
      }
      const did = /^did (\S+) (\d+) times$/u.exec(item);
      if (did) {
        data.done = { ...data.done, [did[1]!]: Number(did[2]) };
        continue;
      }
      const gun = /^(.+?) (?:(\d+) shots left|jammed)$/u.exec(item);
      const arm = gun && provider.fighters.arms(unit).find((one) => plain(one.label) === gun[1]);
      if (arm && gun[2] !== undefined) data.shots = { ...data.shots, [arm.id]: Number(gun[2]) };
      else if (arm) data.jammed = [...(data.jammed ?? []), arm.id];
    }
    provider.fighters.refresh(unit);
  }
}

/** What changed among those things, by whose they are. */
function changed(before: Kept, after: Kept): ToldKeep[] {
  return [...new Set([...before.keys(), ...after.keys()])].flatMap((who) => {
    const [had, has] = [before.get(who) ?? [], after.get(who) ?? []];
    const gone = had.filter((item) => !has.includes(item));
    // The same once more is new as well: the roll that used up the one before it left somebody without the next (Sonnet
    // Trophy playtest, 2026-12-29).
    const copies = (items: readonly string[], item: string) => items.filter((one) => one === item).length;
    const add = [...new Set(has)].filter((item) => copies(has, item) > copies(had, item));
    return gone.length || add.length ? [{ who, gone, add }] : [];
  });
}

/** One command of the fight on a sheet, as the tag that does the same in a reply. */
function tagOf(definition: RulesetDefinition, name: string, op: RulesetSheetOp, from: string): string | null {
  const { pools, tracks, conditions, states, text } = definition.sheet.live;
  const labelOf = (among: ReadonlyArray<{ id: string; label: string }>, id: string) =>
    quoted(among.find((one) => one.id === id)?.label ?? id);
  const tag = (body: string) => `[sheet: who="${quoted(name)}" op="${op.op}" ${body}]`;
  const by = from ? ` from="${quoted(from)}"` : "";
  switch (op.op) {
    case "spend":
    case "restore":
    case "damage":
    case "temp":
      if ("track" in op)
        return tag(
          `track="${labelOf(tracks, op.track)}" kind="${op.kind}" amount="${op.amount}"${op.box ? ` box="${op.box}"` : ""}${by}`,
        );
      return tag(`pool="${labelOf(pools, op.pool)}" amount="${op.amount}"${op.op === "damage" ? by : ""}`);
    case "track":
      return tag(
        `track="${labelOf(tracks, op.track)}" ${op.to !== undefined ? `to="${op.to}"` : `by="${signed(op.by ?? 0)}"`}`,
      );
    case "condition":
      return tag(`condition="${labelOf(conditions, op.condition)}" state="${op.active ? "on" : "off"}"`);
    case "state":
      return tag(`state="${labelOf(states, op.state)}" value="${quoted(op.value)}"`);
    case "note":
      return tag(`field="${labelOf(text, op.field)}" value="${quoted(op.value)}"`);
    default:
      return null;
  }
}

const harmIn = (sheets: ReadonlyMap<string, string[]>) =>
  [...sheets.values()]
    .flat()
    .reduce(
      (sum, tag) =>
        sum +
        (/op="(?:damage|track)"/u.test(tag) ? Math.abs(Number(/(?:box|amount|by)="([^"]+)"/u.exec(tag)?.[1] ?? 0)) : 0),
      0,
    );

/** Whether a dark die is the highest of a throw, ties going to it where the ruleset says so. */
function darkLeads({ resolution }: RulesetDefinition, dark: readonly number[], light: readonly number[]): boolean {
  const [most, other] = [Math.max(0, ...dark), Math.max(0, ...light)];
  const ties = resolution.kind === "dice-highest" && !!resolution.dark?.ties;
  return !!dark.length && (most > other || (ties && most === other));
}

/** Why a roll by itself moved a counter: the ruleset's own mark for a dark die that is the highest. */
function markedBy(
  definition: RulesetDefinition,
  log: readonly CyaLogEntry[],
  actor: string,
  counter: string,
  /** What the counter read before: a mark held against one is only the die's when the die showed more. */
  before: number,
): string {
  const { resolution, sheet } = definition;
  if (resolution.kind !== "dice-highest" || !resolution.dark) return "";
  const roll = log.flatMap((entry) => entry.rolls ?? []).find((one) => one.who === actor && one.dark);
  const track = sheet.live.tracks.find((one) => one.label === counter)?.id;
  const marked = resolution.marks?.some(
    (mark) =>
      mark.track === track &&
      mark.on.includes("dark-highest") &&
      (mark.over === undefined || Math.max(0, ...(roll?.faces ?? [])) > before),
  );
  if (!roll || !marked) return "";
  const at = roll.faces.length - (roll.dark ?? 0);
  return darkLeads(definition, roll.faces.slice(at), roll.faces.slice(0, at))
    ? ` (a ${resolution.dark.label} die was the highest)`
    : "";
}

/** A throw of the fight as the story's dice card shows one. */
function cardOf(definition: RulesetDefinition, roll: CyaRoll, name: string, dealt: string): SkillCheckResult {
  const { resolution } = definition;
  const faces = resolution.kind === "dice-sum" ? resolution.dice.faces : undefined;
  const rolls = faces ? roll.faces.map((face) => Math.max(0, faces.indexOf(face)) + 1) : roll.faces;
  const thrown = roll.faces.reduce((sum, face) => sum + face, 0);
  const highest = resolution.kind === "dice-highest";
  const dark = highest ? (roll.dark ?? 0) : 0;
  const [light, black] = [rolls.slice(0, rolls.length - dark), dark ? rolls.slice(-dark) : []];
  // Where the highest die decides, what it has to show for any success at all.
  const least =
    resolution.kind === "dice-highest" && resolution.outcomes?.by === "total"
      ? Math.min(...resolution.outcomes.tiers.flatMap((tier) => (tier.success && tier.atLeast ? [tier.atLeast] : [])))
      : Infinity;
  return {
    skill: roll.label,
    who: name,
    dc: roll.against ?? (Number.isFinite(least) ? least : 0),
    rolls,
    usedRoll: roll.total,
    modifier: resolution.kind === "dice-sum" ? roll.total - thrown : 0,
    total: roll.total,
    success: !!roll.good,
    criticalSuccess: false,
    criticalFailure: false,
    rollMode: "normal",
    resolution: resolution.kind === "dice-pool" ? "successes" : "sum",
    dice: faces ? `${rolls.length}d${faces.length}` : roll.dice,
    ...(faces ? { faces: [...faces] } : {}),
    ...(roll.result ? { outcome: roll.result } : {}),
    ...(roll.note ? { bought: roll.note } : {}),
    ...(resolution.kind === "roll-against" ? { against: "at-most" as const } : {}),
    // (without a die of their own the lower of two counts)
    ...(highest ? { highest: 1, ...(roll.total < Math.max(...rolls) ? { zeroDice: true } : {}) } : {}),
    ...(dark
      ? {
          dark,
          ...(resolution.kind === "dice-highest" && resolution.dark ? { darkLabel: resolution.dark.label } : {}),
          ...(darkLeads(definition, black, light) ? { darkHighest: true } : {}),
        }
      : {}),
    ...(dealt ? { damage: dealt } : {}),
  };
}

const rollText = ({ total, against }: CyaRoll) => `${total}${against === undefined ? "" : ` against ${against}`}`;

/** A foe's throw with what it was thrown against: a number, what the other side threw, or both. */
function thrownText(own: CyaRoll, other: CyaRoll | undefined, name: string): string {
  if (!other) return own.against === undefined ? "" : `rolled ${rollText(own)}`;
  // Each thrown against the other: said once.
  if (own.against === other.total && other.against === own.total)
    return `rolled ${own.total} against ${name}'s ${other.label} ${other.total}`;
  return `rolled ${rollText(own)}, ${name}'s ${other.label} ${rollText(other)}`;
}

const OUT: Record<string, string> = {
  down: "goes down",
  dying: "goes down, dying",
  dead: "dies",
  fled: "gets away and is out of the fight",
  yielded: "gives up",
  conceded: "gives in",
  gone: "is overcome",
  left: "is lost to it",
};

/** What came of it in words, from the fight's own log. A foe's harm is said as what it costs its health. */
function saidOf(
  definition: RulesetDefinition,
  before: CyaState,
  after: CyaState,
  log: readonly CyaLogEntry[],
  attack: boolean,
  harms: ReadonlyMap<string, number>,
): string {
  const nameOf = (id?: string) => after.units.find((one) => one.id === id)?.name ?? "";
  const foe = (id?: string) => after.units.find((one) => one.id === id)?.side === "foe";
  const said = log.flatMap((entry): string[] => {
    const { code = "", values = {}, actor } = entry;
    const who = nameOf(actor);
    const result = entry.rolls?.find((roll) => roll.who === actor)?.result;
    // How it was rolled: against the other side's roll, or against a number.
    const [own, other] = [
      entry.rolls?.find((roll) => roll.who === actor),
      entry.rolls?.find((roll) => roll.who !== actor),
    ];
    const rolled = foe(actor) && own ? thrownText(own, other, nameOf(other?.who)) : "";
    const as = result || rolled ? ` (${[result, rolled].filter(Boolean).join(", ")})` : "";
    if (code === "succeeds") return [`${attack ? "hit" : "works"}${as}`];
    if (code === "ties") return [`a tie${rolled ? ` (${rolled})` : ""}`];
    if (code === "fails" || code === "fails_alone") return [`${attack ? "miss" : "fails"}${as}`];
    if (code === "answered") {
      // One of the party's own roll has its dice card. What it lost to is said nowhere else.
      const beatenBy = rolled || (other && foe(other.who) ? `${other.label} rolled ${rollText(other)}` : "");
      return [
        `${nameOf(entry.target)} turns it aside${values.answer ? ` with ${values.answer}` : ""}${beatenBy ? ` (${beatenBy})` : ""}`,
      ];
    }
    if (code === "harm" || code === "harm_rolled") return foe(actor) ? [] : [`${who} takes ${values.amount} harm`];
    if (code === "armored" || code === "armor_held") return [`${who}'s armor stops it`];
    if (code === "unhurt") return [`${who} is not hurt`];
    if (code === "heals") return [`${who} recovers ${values.amount}`];
    if (code === "condition") return [`${who} is now ${values.condition}`];
    if (code === "condition_off") return [`${who} is no longer ${values.condition}`];
    if (code === "consequence") return [`${who} suffers ${values.consequence}`];
    if (code === "opening")
      return [values.opening === TOLD_NEW_NAME ? TOLD_MAKES_TEXT : `brings "${values.opening}" into play`];
    if (code === "opening_gone") return [`"${values.opening}" is gone`];
    if (code === "leans" || code === "leans_turn")
      return [`${who}'s next ${code === "leans" ? "roll" : "rolls until their next turn"}: ${values.by}`];
    if (code === "marks")
      return [
        `${who}: ${values.counter} ${values.by}${markedBy(definition, log, actor ?? "", String(values.counter), Number(values.was ?? 0))}`,
      ];
    if (code === "invokes" || code === "foes_spend" || code === "spends")
      return [`${who} uses ${values.what}${values.cost ? ` (${values.cost})` : ""}`];
    if (code === "checks" && result) return [`${who} rolls ${values.check}: ${result}`];
    if (code === "jams") return [`the ${values.weapon} jams`];
    if (code === "reloads") return ["reloaded"];
    if (code === "clears") return ["working again"];
    if (code === "steady") return [`${who} is out of danger`];
    if (code === "back") return [`${who} is back on their feet`];
    if (code === "found") return [`finds "${values.opening}"`];
    if (code === "nothing_found") return ["finds nothing more"];
    if (code === "chase") return ["breaks away, with the others after them"];
    if (code === "no_use") return [`${values.what} is of no use here`];
    if (code === "helpless") return [`can do nothing: ${values.condition}`];
    if (code === "loses_turn") return ["loses this turn"];
    if (code === "slips") return [`${who} shakes it off`];
    if (code === "freed") return [`${who} is free again`];
    if (code.startsWith("bout_") || code === "comes_round" || code === "bout") return [];
    // (in a game where nobody of the party dies for good)
    if (code === "out_dead" && after.units.find((one) => one.id === actor)?.out === "down")
      return [`${who} goes down, out cold and badly hurt`];
    if (code.startsWith("out_")) return [`${who} ${OUT[code.slice(4)] ?? "is out of the fight"}`];
    return !code && entry.text ? [entry.text.replace(/\s*\.$/u, "")] : [];
  });
  for (const unit of after.units) {
    const was = before.units.find((one) => one.id === unit.id)!;
    const harm = harms.get(unit.id) ?? 0;
    if (harm && !unit.out) said.push(`${unit.name}'s health ${harm > 0 ? `-${harm}` : `+${-harm}`}`);
    if (!unit.out && fighterData(unit).lost && !fighterData(was).lost)
      said.push(`${unit.name} loses the next turn${fighterData(unit).heldBy ? ", held fast" : ""}`);
  }
  return [...new Set(said)].join(", ");
}

export interface ToldCyaFoe {
  name: string;
  left: number;
  full?: number;
  /** The ruleset's kind it fights as. */
  kind?: string;
}

/** The round thrown: what each of the party's actions would do, and what every foe does. */
export async function throwToldCyaRound(input: {
  definition: RulesetDefinition;
  party: readonly CyaRulesetMember[];
  foes: readonly ToldCyaFoe[];
  /** The player's own character, by id. */
  player?: string;
  /** What the last reply left on everybody, by name in small letters. */
  kept: ReadonlyMap<string, string[]>;
  asked?: string;
  /** Whether somebody of the party may die for good. */
  deadly: boolean;
  round: number;
  seed: string;
}): Promise<ToldRound | null> {
  const { definition, player, seed } = input;
  const { cya } = definition;
  if (!cya) return null;
  const party = input.party.map((one) => ({ ...one, run: "auto" as const }));
  const provider = cyaRulesetProvider(definition, Object.fromEntries(party.map((one) => [one.id, one])));
  const grades = cya.foes.grades;
  const usual = grades[Math.min(grades.length - 1, input.foes.length > 2 ? 0 : 1)] ?? cyaFoeKinds(cya)[0];
  const first = createRulesetCya({
    id: "told",
    seed: 1,
    definition,
    party,
    foes: input.foes.map((foe) => ({ kind: foe.kind ?? usual?.id ?? "", name: foe.name })),
    // One place for everybody: the story says who stands where.
    zones: ["Here"],
  });
  if (!provider || !first) return null;
  const foeUnits = first.units.filter((unit) => unit.side === "foe");
  if (foeUnits.length !== input.foes.length) return null;
  first.round = Math.max(1, input.round);
  foeUnits.forEach((unit, at) => hurtTo(definition, unit, input.foes[at]!));
  // What an aspect of a foe's own is anyway need not be written down.
  const usually = new Set(
    [...lasting(definition, provider, first)].flatMap(([who, items]) => items.map((one) => `${who}/${one}`)),
  );
  restore(definition, provider, first, input.kept);
  const keptOf = (state: CyaState): Kept =>
    new Map(
      [...lasting(definition, provider, state)].map(
        ([who, items]) => [who, items.filter((one) => !one.startsWith("“") || !usually.has(`${who}/${one}`))] as const,
      ),
    );

  const asked = key(input.asked ?? "");
  const mentions = (label: string, text = asked) =>
    label
      .toLowerCase()
      .split(/[^\p{L}\p{N}]+/u)
      .filter((word) => word.length > 3 && text.includes(word)).length;
  // What the player asks for each of the party: the sentences that name them, and for the player's own character those
  // that name nobody. A friend's bargain was asked for by name and never thrown.
  const spokenOf = askedOfEach(input.asked ?? "", party, player);
  const says = (label: string) =>
    new RegExp(`(?<!\\p{L})${label.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, ".")}(?!\\p{L})`, "u").test(asked);
  const seedOf = (what: string) => Math.floor(marinaraRandom(`${seed}:${what}`)() * 2 ** 31);

  // Every command the fight gives a sheet is written down as it is given.
  let ops: Array<{ unit: string; op: RulesetSheetOp }> = [];
  const write = provider.fighters.sheet.bind(provider.fighters);
  provider.fighters.sheet = (unit, op, roll) => {
    const done = write(unit, op, roll);
    if (done) ops.push({ unit: unit.id, op });
    return done;
  };

  let base = first;
  const queue = first.units
    .filter((unit) => unit.side === "party" && !unit.out)
    .map((unit) => unit.id)
    .sort((a, b) => Number(b === player) - Number(a === player));

  /** Whoever is asked something answers as the Engine's own fighters do; the player's character pays for a better roll
   *  only where the player spoke of it. */
  const settle = (state: CyaState, actor: string) => {
    const ctx = cyaContext(state);
    let paid = false;
    // Of what the player's character may use, only what the player said is used, each once: a Boost went with the aspect
    // that was asked for, and in a defense nobody spoke of (Sonnet Fate playtest, 2026-12-29).
    const verb = cya.invoke?.label ?? "";
    const speech = player === undefined ? "" : (spokenOf.get(player) ?? "");
    const invoked = new Set<string>();
    const invoking = (option: CyaOption) => /^(?:invoke|again)~/u.test(option.id);
    const aspectOf = (option: CyaOption) => option.label.slice(option.label.indexOf(": ") + 2);
    const named = (option: CyaOption, spoken = speech) => {
      const said = aspectOf(option)
        .split(/[^\p{L}\p{N}]+/u)
        .filter((word) => word.length > 3).length;
      const heard = mentions(aspectOf(option), spoken);
      return heard > 0 && heard * 2 >= said ? heard : 0;
    };
    // (an aspect the player named that would change nothing is not swapped for another)
    const own = party.find((one) => one.id === player)?.build;
    const namesOne = [
      ...base.openings.map((one) => one.label),
      ...(cya.invoke?.fields ?? []).map((field) => String(own?.fields[field] ?? "")),
      ...(cya.invoke?.lists ?? []).flatMap(({ list, name }) =>
        (own?.lists[list] ?? []).map((row) => String((row as Record<string, unknown>)[name] ?? "")),
      ),
    ].some((label) => label && named({ id: "", label: `: ${label}` }));
    const wants = actor === player && !!verb && mentions(verb, speech) > 0;
    // Whoever the player named with a free use has it before the others: a friend sent in with one struck without it
    // (Sonnet Fate playtest, 2026-12-29).
    const claimed = (option: CyaOption) => queue.filter((id) => named(option, spokenOf.get(id) ?? "") > 0);
    const placeFor = (option: CyaOption) => {
      const claims = claimed(option);
      return [...claims, ...queue.filter((id) => !claims.includes(id))].indexOf(actor);
    };
    const friends = actor !== player && queue.includes(actor) ? (spokenOf.get(actor) ?? "") : "";
    for (let step = 0; state.asking && step < 40; step++) {
      const { asking } = state;
      // One free use of an aspect is one roll better: the first of the party has it, and the player comes first.
      const free = (option: CyaOption) => {
        const [what = "", how, id] = option.id.split("~") as [string?, string?, string?];
        if (!/^(?:invoke|again)$/u.test(what) || how !== "free") return Infinity;
        const left = base.openings.find((one) => one.id === id)?.free?.party ?? Infinity;
        // (what is promised to somebody's own blow is not spent on a defense as well)
        return queue.includes(actor) || !asking.unit || !queue.includes(asking.unit)
          ? left
          : left > claimed(option).length
            ? Infinity
            : -1;
      };
      const options = asking.options.filter((one) => !one.off && free(one) > placeFor(one));
      const best = options.length > 1 ? provider.decide(ctx, asking, options) : options[0]?.id;
      let picked: CyaOption | undefined = options.find((one) => one.id === best) ?? options[0];
      if (asking.kind === "spend" && asking.unit === player && options.some(invoking)) {
        const open = actor === player ? options.filter((one) => invoking(one) && !invoked.has(aspectOf(one))) : [];
        const [spoken] = open.filter((one) => named(one) > 0).sort((a, b) => named(b) - named(a));
        const any = wants && !invoked.size && !namesOne ? open[0] : undefined;
        picked = spoken ?? any ?? options.find((one) => one.id === "keep") ?? picked;
        if (picked && invoking(picked)) invoked.add(aspectOf(picked));
      } else if (asking.kind === "spend" && asking.unit === actor && friends && options.some(invoking)) {
        const [spoken] = options
          .filter((one) => invoking(one) && !invoked.has(aspectOf(one)) && named(one, friends) > 0)
          .sort((a, b) => named(b, friends) - named(a, friends));
        picked = spoken ?? picked;
        if (picked && invoking(picked)) invoked.add(aspectOf(picked));
      } else if (asking.kind === "answer" && asking.unit && queue.includes(asking.unit)) {
        // How the player said they meet a blow, "she dodges", is how they meet it.
        const words = spokenOf.get(asking.unit) ?? "";
        picked = options.find((one) => askedFor(words, one.label)) ?? picked;
      } else if (
        asking.kind === "spend" &&
        asking.unit === actor &&
        queue.includes(actor) &&
        picked?.id === "keep" &&
        !paid
      ) {
        // (of several aspects the one the player spoke of most, and only for whom it was spoken of)
        const words = spokenOf.get(actor) ?? "";
        const wanted = options
          .filter(
            (one) =>
              (one.cost || one.id.startsWith("invoke~")) &&
              (mentions(one.cost ?? "", words) || mentions(one.label, words)),
          )
          .sort((a, b) => mentions(b.label, words) - mentions(a.label, words))[0];
        if (wanted) [picked, paid] = [wanted, true];
      }
      state.asking = null;
      if (picked) provider.answer(ctx, asking, picked);
    }
    state.asking = null;
    if (wants && !invoked.size && state.log.some((entry) => entry.rolls?.some((roll) => roll.who === actor)))
      state.log.push({ text: `${verb} would change nothing here, so nothing is spent` } as CyaLogEntry);
  };

  /** Where nobody of the party dies for good, what would have killed them leaves them down. */
  const spare = (unit: CyaUnit) => {
    const { health } = cya;
    if (unit.side !== "party" || unit.out !== "dead" || health.how !== "pool" || !health.dead?.length) return;
    const dead = health.dead;
    if (!ops.some(({ unit: id, op }) => id === unit.id && op.op === "condition" && dead.includes(op.condition))) return;
    for (const id of dead) provider.fighters.hold(unit, id, false);
    ops = ops.filter(
      ({ unit: id, op }) =>
        id !== unit.id || !((op.op === "condition" && dead.includes(op.condition)) || op.op === "state"),
    );
    for (const id of health.zero.conditions ?? []) provider.fighters.hold(unit, id, true);
    for (const [state, value] of Object.entries(health.zero.states ?? {}))
      provider.fighters.sheet(unit, { op: "state", state, value });
    unit.out = "down";
    provider.fighters.refresh(unit);
  };

  const nameOf = (state: CyaState, id?: string) => state.units.find((one) => one.id === id)?.name ?? "";
  const isParty = (id: string) => party.some((one) => one.id === id);
  /** One stretch of the fight on a copy, and everything it changed. */
  const played = (from: CyaState, what: string, blame: string, attack: boolean, act: (state: CyaState) => void) => {
    const state = structuredClone(from);
    Object.assign(state, { seed: seedOf(what), drawn: 0, log: [], asking: null, outcome: null });
    ops = [];
    act(state);
    if (!input.deadly) for (const unit of state.units) spare(unit);
    const harms = new Map(
      state.units.flatMap((unit) => {
        if (unit.side !== "foe") return [];
        const was = capacityOf(
          definition,
          from.units.find((one) => one.id === unit.id)!,
        ).value;
        const harm = was - capacityOf(definition, unit).value;
        return harm ? [[unit.id, harm] as const] : [];
      }),
    );
    const sheets = new Map<string, string[]>();
    // A foe's throw is named with the harm it did.
    const threw = state.log.find((entry) => entry.rolls?.length && foeUnits.some((foe) => foe.id === entry.actor));
    const own = threw?.rolls?.find((roll) => roll.who === threw.actor);
    const other = threw?.rolls?.find((roll) => roll.who !== threw.actor);
    const text =
      own && blame.startsWith(`${nameOf(state, threw!.actor)}: `) && thrownText(own, other, nameOf(state, other?.who));
    const how = text ? ` (${text})` : "";
    for (const [at, { unit, op }] of ops.entries()) {
      // Of a condition that came and went only what is true in the end is written.
      if (
        op.op === "condition" &&
        ops
          .slice(at + 1)
          .some((later) => later.unit === unit && later.op.op === "condition" && later.op.condition === op.condition)
      )
        continue;
      // Whoever is hurt by their own attack was struck back.
      const back = blame.startsWith(`${nameOf(state, unit)}: `)
        ? state.log.find((entry) => entry.code === "answered" && entry.actor === unit)
        : undefined;
      const tag = tagOf(
        definition,
        nameOf(state, unit),
        op,
        back ? `${nameOf(state, back.target)}: ${String(back.values?.answer ?? "")}` : `${blame}${how}`,
      );
      if (tag) sheets.set(unit, [...(sheets.get(unit) ?? []), tag]);
    }
    return {
      state,
      harms,
      sheets,
      said: saidOf(definition, from, state, state.log, attack, harms),
      keeps: changed(keptOf(from), keptOf(state)),
    };
  };

  // Each of the party begins their turn: a turn that is lost, somebody helpless.
  const cannot = new Map<string, string>();
  const ends: NonNullable<ToldRound["ends"]> = [];
  for (const { id } of party) {
    const unit = base.units.find((one) => one.id === id)!;
    if (unit.out) continue;
    let ready = true;
    const begun = played(base, `${id}:begin`, "", false, (state) => {
      const ctx = cyaContext(state);
      ready = !!provider.begin(ctx, ctx.unit(id)!);
    });
    base = begun.state;
    if (!ready) cannot.set(id, begun.said || "can do nothing this turn");
    const sheet = begun.sheets.get(id) ?? [];
    if (sheet.length) ends.push({ id, member: unit.name, said: begun.said, sheet, keeps: [] });
  }
  base.log = [];
  const baseKept = keptOf(base);

  /** What an action leaves on somebody until their next turn, which counts in what the foes do to them. */
  const guards: Array<{ by: string; label: string; member: string; data: Record<string, unknown> }> = [];
  const told: ToldRound["party"] = [];
  let runs = false;
  const offers = new Map<string, string>();
  /** ("I bring Edwin round" names both of them: the one who was asked first is told) */
  const answered = new Set<string>();
  for (const { id } of party) {
    const unit = base.units.find((one) => one.id === id)!;
    const why = cannot.get(id);
    if (unit.out || why) {
      told.push({ id, name: unit.name, down: true, ...(why ? { why } : {}), actions: [] });
      continue;
    }
    const shown = provider.actions(cyaContext(structuredClone(base)), structuredClone(unit));
    const menu = shown
      .filter((action) => !action.off && action.id !== "concede" && action.uses !== "free")
      .filter((action) => {
        const chases = cya.actions.find((one) => one.id === action.id)?.win?.some((effect) => effect.chase);
        runs ||= !!chases;
        return !chases;
      });
    // What is asked of them that they cannot do now has its reason: a second First Aid did nothing without a word.
    const refused: string[] = [];
    const words = spokenOf.get(id) ?? "";
    const openTo = (def: RulesetCyaAction) => menu.some((action) => action.id.split("~")[0] === def.id);
    const calls = (def: RulesetCyaAction) =>
      (def.check?.skills ?? []).filter((skill) => askedFor(words, provider.fighters.label("skill", skill)));
    const spentUp = (def: RulesetCyaAction) => !!def.times && (fighterData(unit).done?.[def.id] ?? 0) >= def.times;
    const wanted = cya.actions.filter(
      (def) =>
        (def.by ?? "party") === "party" &&
        def.at !== "zone" &&
        def.group !== "leave" &&
        !def.has &&
        def.needs?.on !== "actor" &&
        !answered.has(def.id) &&
        !openTo(def) &&
        (askedFor(words, def.label) || calls(def).length > 0),
    );
    const settled = new Set(cya.actions.filter(openTo).flatMap(calls));
    for (const def of wanted.sort((a, b) => Number(spentUp(b)) - Number(spentUp(a)))) {
      const by = calls(def);
      if (by.some((skill) => settled.has(skill))) continue;
      for (const skill of by) settled.add(skill);
      const off = shown.find((action) => action.id.split("~")[0] === def.id)?.off;
      const reason = spentUp(def)
        ? "it was already tried as often as this fight allows"
        : off === "empty"
          ? "the weapon is empty and has to be reloaded first"
          : off === "jammed"
            ? "the weapon is jammed and has to be cleared first"
            : off === "cost"
              ? "there is not enough left to pay for it"
              : "nobody here is in need of it or open to it";
      answered.add(def.id);
      refused.push(`${def.label} (${reason})`);
    }
    const label = (action: CyaAction) => action.label.replace(/\s*\(\d+\/\d+\)$/u, "");
    // With something added to it, an action is thrown as one of its own: a stunt, or what the player asked for.
    // What can be done with several skills is thrown with each that the player named, or the best few of their own.
    const skillsFor = (action: CyaAction): CyaOption[] => {
      const def = cya.actions.find((one) => one.id === action.id.split("~")[0]);
      const of = def?.check?.skills ?? [];
      if (!def || of.length < 2 || def.check?.weapon) return [];
      const option = (skill: string) => ({ id: `with~skill~${skill}`, label: provider.fighters.label("skill", skill) });
      const spoken = of.map(option).filter((one) => says(one.label));
      if (spoken.length || id !== player || def.words !== "required") return spoken;
      return provider.fighters
        .choices(unit, def.check!)
        .slice(0, 3)
        .flatMap((one) => (one.type === "skill" ? [option(one.id)] : []));
    };
    // What the player asked for in so many words is not left for the Game Master to overlook.
    const insisted = (action: CyaAction) =>
      (action.extras ?? []).some((one) => {
        const said = one.label.split(/[^\p{L}\p{N}]+/u).filter((word) => word.length > 3).length;
        return !one.off && !one.id.startsWith("stunt~") && said > 0 && mentions(one.label, spokenOf.get(id)!) === said;
      });
    const each = menu.flatMap((action) => [
      ...((id === player && skillsFor(action).length) || insisted(action)
        ? []
        : [{ action, extra: undefined as CyaOption | undefined }]),
      ...skillsFor(action).map((extra) => ({ action, extra })),
      ...(action.extras ?? [])
        .filter((one) => !one.off && (one.id.startsWith("stunt~") || mentions(one.label, spokenOf.get(id)!)))
        .map((extra) => ({ action, extra })),
    ]);
    if (id === player) {
      // What a better roll is paid with, where the sheet still has it.
      for (const buy of definition.resolution.buys ?? []) {
        const invokes = cya.invoke?.buy === buy.id;
        if (!invokes && !cya.spends.some((one) => "buy" in one && one.buy === buy.id)) continue;
        const { pools, tracks } = definition.sheet.live;
        const counter = [...pools, ...tracks].find((one) => one.id === (buy.track ?? buy.pool))?.label ?? buy.label;
        const left = provider.fighters.value(unit, buy.track ? { track: buy.track } : { pool: buy.pool! });
        if (buy.goes !== "down" || left > 0)
          offers.set(
            invokes ? `${cya.invoke!.label} an aspect` : buy.label,
            invokes
              ? `takes ${buy.cost} from ${counter} where it makes the difference; name in the choice the aspect that helps, one that is true of them, the scene or a foe`
              : `takes from ${counter} what makes the difference`,
          );
      }
      for (const extra of menu.flatMap((action) => action.extras ?? []))
        if (!extra.off && !extra.id.startsWith("stunt~") && !mentions(extra.label, spokenOf.get(id)!))
          offers.set(extra.label, extra.text ?? "");
    }
    const dying = base.units.some((one) => one.side === "party" && one.out === "dying");
    const rank = ({ action }: (typeof each)[number]) =>
      asked && mentions(label(action))
        ? -1
        : dying && /aid|round/u.test(action.id)
          ? 0
          : action.group === "attack"
            ? 1
            : 2;
    const actions: ToldAction[] = [];
    for (const { action, extra } of each.sort((a, b) => rank(a) - rank(b)).slice(0, ACTIONS)) {
      // (other requests are served in between)
      await new Promise((resolve) => setImmediate(resolve));
      const def = cya.actions.find((one) => one.id === action.id.split("~")[0]);
      const aims = action.targets?.ids ?? [];
      const things = def?.at === "opening" ? aims : [];
      const foes = aims.filter((one) => foeUnits.some((foe) => foe.id === one));
      const friends = aims.filter(isParty);
      const side: ToldAction["side"] =
        things.length || !aims.length ? "self" : foes.length && def?.at !== "anyone" ? "foe" : "friend";
      const attack = action.group === "attack";
      for (const thing of things.length ? things : [undefined]) {
        const at = new Map<string, ToldEffect>();
        const keeps = new Map<string, ToldKeep[]>();
        const named = `${label(action)}${extra ? ` with ${extra.label}` : ""}${thing ? `: ${base.openings.find((one) => one.id === thing)?.label ?? ""}` : ""}`;
        for (const target of thing ? [thing] : side === "self" ? [undefined] : side === "foe" ? foes : friends) {
          const done = played(
            base,
            `${id}:${action.id}:${extra?.id ?? ""}:${target ?? ""}`,
            `${unit.name}: ${label(action)}`,
            attack,
            (state) => {
              const ctx = cyaContext(state);
              const actor = ctx.unit(id)!;
              state.turn = { unit: id, main: 1, bonus: 0 };
              provider.act(ctx, actor, action, {
                ...(target ? { targets: [target] } : {}),
                ...(extra ? { extras: [extra.id] } : {}),
                ...(def?.words === "required" ||
                (def?.words && def.win?.some((one) => one.opening && !one.opening.label))
                  ? { words: TOLD_NEW_NAME }
                  : {}),
              });
              settle(state, id);
              // What they took on for so many turns has had one of them.
              if (!actor.out) provider.end(ctx, actor);
            },
          );
          const aim = target && !thing ? target : id;
          // A roll that something was paid for stands for the one before it.
          const thrown: CyaRoll[] = [];
          let paid = false;
          for (const { code = "", rolls: shown = [] } of done.state.log) {
            const own = shown.filter((one) => one.who === id);
            if (!own.length) continue;
            const pays = /^(?:invokes|spends)$/u.test(code);
            if (paid) thrown.pop();
            thrown.push(...own);
            paid = pays;
          }
          // Several shots are a throw each, and what they did stands on the last that hit.
          const rolls = attack ? thrown : thrown.slice(-1);
          const hit = rolls.map((one) => !!one.good).lastIndexOf(true);
          const harm = done.harms.get(aim) ?? 0;
          // (whoever goes down of a wound has no health left, which is more than the blow did)
          const dealt = done.state.log.reduce(
            (sum, { code, actor, values }) =>
              /^harm(?:_rolled)?$/u.test(code ?? "") && actor === aim ? sum + (Number(values?.amount) || 0) : sum,
            0,
          );
          const after = done.state.units.find((one) => one.id === aim)!;
          const before = base.units.find((one) => one.id === aim)!;
          at.set(aim, {
            said: done.said,
            harm: Math.max(0, harm),
            sheet: [],
            cards: rolls.map((roll, nth) =>
              cardOf(
                definition,
                roll,
                unit.name,
                harm > 0 && nth === (hit < 0 ? rolls.length - 1 : hit) ? String(dealt || harm) : "",
              ),
            ),
            ...(after.side === "foe" && !after.out && fighterData(after).lost ? { stops: true as const } : {}),
            ...(before.out === "dying" && after.out !== "dying" ? { saved: true as const } : {}),
            all: [...done.sheets.values()].flat(),
          });
          keeps.set(aim, done.keeps);
          for (const other of done.state.units) {
            if (side === "foe" || other.side !== "party" || other.out) continue;
            const [was, now] = [fighterData(base.units.find((one) => one.id === other.id)!), fighterData(other)];
            const leans = (now.leans ?? []).filter((one) => one.until === "turn");
            const fresh = Object.keys(now.on ?? {}).some((one) => !(one in (was.on ?? {})));
            if (leans.length || fresh)
              guards.push({
                by: `${id}:${named}@${aim}`,
                label: `${unit.name} does ${named}`,
                member: other.id,
                data: { leans: [...(was.leans ?? []), ...leans], on: { ...now.on } },
              });
          }
        }
        if (![...at.values()].some((one) => one.said || one.all?.length)) continue;
        actions.push({
          label: named,
          side,
          most: 1,
          strikes: 1,
          cost: action.cost ?? "",
          ...(extra?.text
            ? { when: `${extra.id.startsWith("stunt~") ? "only where this is so: " : ""}${extra.text.slice(0, 160)}` }
            : {}),
          throws: [{ at, own: [], keeps }],
        });
      }
    }
    told.push({ id, name: unit.name, down: false, actions, ...(refused.length ? { cannot: refused } : {}) });
  }

  // The foes act one after another, each seeing what the ones before it did.
  let running = base;
  const foes: ToldRound["foes"] = [];
  for (const { id, name } of foeUnits) {
    await new Promise((resolve) => setImmediate(resolve));
    const { value, max } = capacityOf(
      definition,
      base.units.find((one) => one.id === id)!,
    );
    const does: string[] = [];
    const effects: ToldRound["foes"][number]["effects"] = [];
    let budget: { main?: number; bonus?: number } | null = null;
    const begun = played(running, `${id}:begin`, name, false, (state) => {
      const ctx = cyaContext(state);
      budget = provider.begin(ctx, ctx.unit(id)!);
    });
    running = begun.state;
    if (begun.said) does.push(begun.said);
    if (begun.keeps.length || begun.harms.size)
      effects.push({ member: id, sheet: [], keeps: begun.keeps, self: begun.harms.get(id) ?? 0 });
    let main = (budget as { main?: number } | null)?.main ?? (budget ? 1 : 0);
    for (let act = 0; act < FOE_ACTS && main > 0; act++, main--) {
      const self = running.units.find((one) => one.id === id)!;
      if (self.out || !running.units.some((one) => one.side === "party" && !one.out)) break;
      const look = structuredClone(running);
      Object.assign(look, { seed: seedOf(`${id}:mind:${act}`), drawn: 0, turn: { unit: id, main: 1, bonus: 0 } });
      const ctx = cyaContext(look);
      const mind = ctx.unit(id)!;
      const menu = provider.actions(ctx, mind).filter((one) => !one.off);
      const pick = provider.choose(ctx, mind, menu);
      const move = pick && menu.find((one) => one.id === pick.action);
      if (!pick || !move) break;
      const aim = pick.targets?.[0];
      const go = (from: CyaState) =>
        played(from, `${id}:${act}`, `${name}: ${move.label}`, move.group === "attack", (state) => {
          const acting = cyaContext(state);
          state.turn = { unit: id, main: 1, bonus: 0 };
          Object.assign(fighterData(acting.unit(id)!), {
            last: fighterData(mind).last,
            recent: fighterData(mind).recent,
          });
          provider.act(acting, acting.unit(id)!, move, pick);
          settle(state, id);
        });
      const done = go(running);
      const unless = guards
        .filter((guard) => guard.member === aim)
        .map((guard) => {
          const kept = structuredClone(running);
          Object.assign(fighterData(kept.units.find((one) => one.id === aim)!), structuredClone(guard.data));
          return { guard, other: go(kept) };
        })
        // (dice that fall otherwise behind cover never make the cover the worse place to be)
        .filter(({ other }) => other.said !== done.said && harmIn(other.sheets) <= harmIn(done.sheets));
      const alike = new Map<string, string[]>();
      for (const { guard, other } of unless) alike.set(other.said, [...(alike.get(other.said) ?? []), guard.label]);
      does.push(
        `${move.label}${aim ? ` at ${nameOf(running, aim)}` : ""}${done.said ? `: ${done.said}` : ""}${[...alike]
          .map(
            ([said, by]) =>
              ` (but if ${[...new Set(by)].join(" or ")} in this reply: ${said || "nothing comes of it"})`,
          )
          .join("")}`,
      );
      const told = (one: ReturnType<typeof go>) => ({
        sheet: [...one.sheets.values()].flat(),
        keeps: one.keeps,
        self: one.harms.get(id) ?? 0,
        lines: [
          {
            who: name,
            what: move.label,
            results: aim ? [{ to: nameOf(running, aim), ...(one.said ? { text: one.said } : {}) }] : [],
          },
        ],
      });
      effects.push({
        member: aim ?? id,
        ...told(done),
        ...(unless.length ? { unless: unless.map(({ guard, other }) => ({ by: guard.by, ...told(other) })) } : {}),
      });
      running = done.state;
    }
    const last = running.units.find((one) => one.id === id)!;
    if (!last.out) {
      const ended = played(running, `${id}:end`, name, false, (state) => {
        const ctx = cyaContext(state);
        provider.end(ctx, ctx.unit(id)!);
      });
      running = ended.state;
      if (ended.keeps.length) effects.push({ member: id, sheet: [], keeps: ended.keeps, self: 0 });
    }
    foes.push({ id, name, value, max, held: baseKept.get(name) ?? [], does, effects });
  }

  // Whoever lay dying as the round began is asked at its end whether they live.
  const lying = first.units.filter((one) => one.side === "party" && one.out === "dying");
  if (lying.length) {
    const closing = structuredClone(base);
    const done = played(closing, "round", "", false, (state) => provider.round(cyaContext(state)));
    for (const unit of lying) {
      const roll = done.state.log.find((entry) => entry.actor === unit.id && entry.rolls?.length)?.rolls?.[0];
      const now = done.state.units.find((one) => one.id === unit.id)?.out;
      ends.push({
        id: unit.id,
        member: unit.name,
        said: `${now === "dead" ? "dies" : now === "down" ? "stops fighting for breath and lies out cold" : "holds on, still dying"}${roll?.against !== undefined ? ` (${roll.label}: ${roll.total} against ${roll.against})` : ""}`,
        sheet: done.sheets.get(unit.id) ?? [],
        keeps: [],
        unlessSaved: true,
      });
    }
  }
  const { pools, tracks } = definition.sheet.live;
  const invoked = definition.resolution.buys?.find((one) => one.id === cya.invoke?.buy);
  const counter = [...pools, ...tracks].find((one) => one.id === (invoked?.track ?? invoked?.pool))?.label;
  return {
    foes,
    party: told,
    kept: baseKept,
    ends,
    order: [SCENE, FOES],
    shared: { scene: SCENE, foes: FOES, ...(counter ? { counter } : {}) },
    ...(runs ? { runs: true as const } : {}),
    offers,
  };
}
