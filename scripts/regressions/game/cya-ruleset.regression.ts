// Choose Your Action by a tabletop ruleset's own rules (Capability API 1.882). Three small rulesets that fight in
// three ways: a roll under a number with hit points and a frightened party, a sum with stress and consequences, and
// a pool of dice against a danger that has no health at all.
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { readFileSync } from "node:fs";
import {
  commandCya,
  createRulesetCya,
  cyaArmedFoe,
  cyaContext,
  cyaDid,
  cyaEvenNumber,
  cyaFoeKinds,
  cyaLikely,
  cyaRecapLines,
  cyaRulesetLives,
  cyaRulesetProvider,
  cyaSummary,
  cyaView,
  defaultRulesetSheetBuild,
  fighterData,
  parseRulesetDefinition,
  readRulesetLive,
  startCya,
  cyaMoveThrown,
  worldCyaCreatures,
  applyRulesetSheetOp,
  applySheetCommandTags,
  rulesetCheckMarks,
  rulesetDreadFaced,
  type CyaState,
  type RulesetDefinition,
} from "../../../packages/shared/src/index.js";

process.env.DATA_DIR = mkdtempSync(join(tmpdir(), "cya-ruleset-"));
process.env.FILE_STORAGE_DIR = join(process.env.DATA_DIR, "storage");
const { narratedFoesLikely, narratedFoesPromptText, narratedHarmText, narratedRulesText } =
  await import("../../../packages/server/src/services/game/narrated-foes.service.js");
const { cyaCastPrompt } = await import("../../../packages/server/src/services/game/cya-cast.service.js");

import { contestCya, readCyaThrow, throwCya } from "../../../packages/shared/src/features/cya-ruleset/throws.js";

type Doc = Record<string, any>;
const five = JSON.parse(
  readFileSync(new URL("../../../docs/examples/rulesets/gravewatch.json", import.meta.url), "utf8"),
) as Doc;
const section = "main";
const skill = (id: string, ability = id) => ({ id, label: id[0]!.toUpperCase() + id.slice(1), section, ability });
const make = (doc: {
  resolution: Doc;
  abilities: Record<string, number>;
  saves?: string[];
  lists?: Doc[];
  live: Doc;
  cya: Doc;
  fields?: Doc[];
  rests?: Doc[];
  derived?: Doc[];
}) => {
  const abilities = Object.entries(doc.abilities).map(([id, start]) => ({
    id,
    label: id,
    section,
    min: -10,
    max: 100,
    default: start,
  }));
  const parsed = parseRulesetDefinition({
    schemaVersion: five.schemaVersion,
    id: "small",
    version: 1,
    name: "Small",
    coverage: five.coverage,
    resolution: {
      abilityModifier: { op: "identity" },
      proficiencyTiers: [{ id: "none", label: "None", flat: 0 }],
      ...doc.resolution,
    },
    sheet: {
      version: 1,
      sections: [{ id: section, label: "Main" }],
      abilities,
      skills: Object.keys(doc.abilities).map((id) => skill(id)),
      saves: (doc.saves ?? []).map((id) => skill(`${id}_save`, id)),
      fields: doc.fields ?? [],
      lists: doc.lists ?? [],
      derived: doc.derived ?? [],
      live: { pools: [], tracks: [], text: [], conditions: [], states: [], ...doc.live },
    },
    rests: doc.rests ?? [],
    gm: { ...five.gm, sheetSummary: undefined },
    cya: doc.cya,
  });
  assert.ok(parsed.ok, JSON.stringify(parsed, null, 1).slice(0, 3000));
  return parsed.definition;
};
const table = (definition: RulesetDefinition, foes: string[], seed = 7, lists: Doc = {}) => {
  const build = { ...defaultRulesetSheetBuild(definition), lists } as never;
  const live = undefined;
  const party = ["ada", "bo"].map((id) => ({ id, name: id, build, live }));
  const provider = cyaRulesetProvider(definition, Object.fromEntries(party.map((one) => [one.id, one])))!;
  const state = createRulesetCya({ id: "f", seed, definition, party, foes: foes.map((kind) => ({ kind })) })!;
  return { provider, build, state: startCya(provider, state) };
};
const codes = (state: CyaState) => state.log.map((entry) => entry.code ?? "text");
/** Plays a fight to its end with the first choice of everything, or with what `pick` says. */
const playOut = (
  { provider, state }: ReturnType<typeof table>,
  pick: (view: ReturnType<typeof cyaView>) => { action?: string; option?: string } = () => ({}),
  /** So many steps are enough, for a fight nobody can win. */
  steps?: number,
) => {
  let now = state;
  for (let turn = 0; turn < (steps ?? 400) && !now.outcome; turn++) {
    const view = cyaView(provider, now);
    assert.ok(JSON.stringify(now).length < 400_000);
    const said = pick(view);
    let done;
    if (view.asking) {
      const option =
        view.asking.options.find((one) => one.id === said.option) ?? view.asking.options.find((one) => !one.off)!;
      done = commandCya(provider, now, { type: "answer", asking: view.asking.id, option: option.id });
    } else {
      const open = view.actions.filter((one) => !one.off && one.uses !== "free");
      const action =
        open.find((one) => one.id === said.action) ?? open.find((one) => one.group === "attack") ?? open[0];
      done = action
        ? commandCya(provider, now, {
            type: "act",
            unit: view.turn!.unit,
            action: action.id,
            ...(action.targets ? { targets: [action.targets.ids[0]!] } : {}),
            ...(action.words === "required" ? { words: "A thing" } : {}),
          })
        : commandCya(provider, now, { type: "pass", unit: view.turn!.unit });
    }
    assert.ok(done.ok, JSON.stringify(done));
    now = done.state;
  }
  assert.ok(now.outcome || steps, `a fight that ends: ${codes(now).slice(-12).join(" ")}`);
  return now;
};
const refuses = (cya: Doc, words: RegExp, base: () => Doc) => {
  const doc = base();
  assert.throws(() => make({ ...doc, cya: { ...doc.cya, ...cya } } as never), words);
};

// ── Rolled under a number: answers, hit points, guns, luck and dread ──
const under = (): Doc => ({
  resolution: {
    kind: "roll-against",
    against: "at-most",
    dice: { count: 1, sides: 100 },
    tens: { max: 2 },
    difficultyLadder: [
      { label: "Regular", dc: 0 },
      { label: "Hard", dc: 0, divide: 2 },
    ],
    criticalSuccess: [{ from: 1, to: 1 }],
    criticalFailure: [{ from: 100, to: 100 }],
    outcomes: {
      by: "fraction",
      tiers: [
        { id: "critical", label: "Critical", on: "critical-success", success: true, critical: true },
        { id: "extreme", label: "Extreme", atLeast: 5, success: true },
        { id: "hard", label: "Hard", atLeast: 2, success: true },
        { id: "regular", label: "Regular", atLeast: 1, success: true },
        { id: "failure", label: "Failure" },
        { id: "fumble", label: "Fumble", on: "critical-failure", critical: true },
      ],
    },
    marks: [{ on: ["always"], saves: ["nerve_save"], track: "sanity", goes: "down", amount: "stakes" }],
    buys: [{ id: "luck", label: "Luck", track: "luck", bonus: 1, most: 99 }],
  },
  abilities: { brawl: 60, dodge: 40, shoot: 70, con: 50, nerve: 50, speed: 8 },
  saves: ["nerve"],
  lists: [
    {
      id: "weapons",
      label: "Weapons",
      section,
      maxItems: 10,
      columns: [
        { id: "name", label: "Name", type: "text", maxLength: 80 },
        { id: "damage", label: "Damage", type: "text", maxLength: 80 },
      ],
    },
  ],
  live: {
    pools: [{ id: "hp", label: "HP", max: { const: 12 } }],
    tracks: [
      { id: "sanity", label: "Sanity", min: 0, max: 99, default: 50 },
      { id: "luck", label: "Luck", min: 0, max: 99, default: 50 },
    ],
    conditions: [
      { id: "major", label: "Major wound" },
      { id: "dead", label: "Dead" },
    ],
  },
  cya: {
    compare: "bands",
    order: { by: { ability: "speed" }, ready: 50 },
    turn: { main: 1, bonus: 1 },
    shows: ["sanity", "luck"],
    best: ["critical", "extreme"],
    health: {
      how: "pool",
      pool: "hp",
      major: { part: 0.5, conditions: ["major"], check: { skills: ["con"] }, fails: { out: "down" } },
      zero: { out: "down" },
      zeroMajor: { out: "dying" },
      whole: { out: "dead", conditions: ["dead"] },
      dying: { skills: ["con"] },
      dead: ["dead"],
    },
    weapons: {
      list: "weapons",
      name: "name",
      damage: "damage",
      bare: { id: "fists", label: "Fists", skill: "brawl", damage: "1d3" },
      known: [
        { id: "knife", label: "Knife", skill: "brawl", damage: "1d6", impales: true },
        {
          id: "revolver",
          label: "Revolver",
          names: [".38"],
          skill: "shoot",
          damage: "1d10",
          range: 1,
          shots: 2,
          jams: 100,
          volley: 2,
          impales: true,
        },
      ],
      reload: { label: "Reload" },
      volley: "Shots",
    },
    crowded: { after: 1, dice: 1 },
    range: { near: { zones: 0, dice: 1 }, steps: ["Hard"] },
    zones: { usual: ["Doorway", "Hall", "Stairs"], foes: 2 },
    actions: [
      {
        id: "strike",
        label: "Strike",
        group: "attack",
        weapon: "melee",
        check: { weapon: true },
        answers: ["dodge", "back"],
        win: [{ harm: "weapon" }],
      },
      {
        id: "fire",
        label: "Shoot",
        group: "attack",
        weapon: "ranged",
        check: { weapon: true },
        answers: ["dive"],
        win: [{ harm: "weapon" }],
      },
      { id: "move", label: "Move", at: "zone", uses: "bonus" },
      {
        id: "aid",
        label: "First aid",
        at: "ally",
        fallen: true,
        check: { skills: ["con"] },
        win: [{ steady: true }, { heal: "1" }],
      },
      { id: "flee", label: "Run", group: "leave", at: "nobody", win: [{ chase: true }] },
    ],
    answers: [
      { id: "dodge", label: "Dodge", check: { skills: ["dodge"] }, ties: "target" },
      {
        id: "back",
        label: "Fight back",
        check: { skills: ["brawl"] },
        ties: "actor",
        armed: true,
        win: [{ harm: "weapon" }],
      },
      {
        id: "dive",
        label: "Dive",
        check: { skills: ["dodge"] },
        against: "ranged",
        first: { dice: -1 },
        always: [{ to: "actor", loses: "turn" }],
      },
    ],
    spends: [{ buy: "luck" }],
    dread: {
      save: "nerve_save",
      breaks: { at: 5, rounds: "1d4", bouts: [{ label: "Panic", text: "They run.", does: "flees" }] },
    },
    chase: {
      speed: { ability: "speed" },
      away: 4,
      run: { label: "Run on" },
      open: ["Open street"],
      hazards: [{ id: "wall", label: "A wall", check: { skills: ["con"] }, lose: [{ to: "actor", harm: "1d3" }] }],
    },
    foes: {
      grades: [
        {
          id: "thug",
          label: "Thug",
          numbers: { any: 40, speed: 7 },
          health: 10,
          moves: [{ action: "strike", label: "Club", skill: "brawl", damage: "1d6" }],
        },
      ],
      creatures: [
        {
          id: "ghoul",
          label: "Ghoul",
          numbers: { any: 40, speed: 9 },
          health: 13,
          armor: 1,
          attacks: 2,
          mind: "alien",
          dread: "0/1d6",
          threat: 1.5,
          moves: [{ action: "strike", label: "Claws", damage: "1d6" }],
        },
      ],
    },
  },
});
{
  const definition = make(under() as never);
  const guns = {
    weapons: [
      { name: "Webley .38", damage: "" },
      { name: "Odd stick", damage: "1d4" },
    ],
  };
  // A Game Master who tells the fight instead is given these rules: only the ghoul is dreadful, only at first sight.
  const told = (round: number) =>
    narratedRulesText(
      { foes: ["Thug", "Ghoul"].map((name) => ({ name, left: 1 })), page: "", round },
      { definition, cards: [{ name: "Ada" }] as never, creatures: worldCyaCreatures(definition.cya!, true) },
    );
  assert.match(told(1), /Whoever sees Ghoul .*who="Ada" stakes="0\/1d6"/u);
  assert.doesNotMatch(told(1), /sees Thug/u);
  assert.doesNotMatch(told(2), /Whoever sees/u);
  assert.match(told(2), /At no health left a character /u);
  const start = table(definition, ["thug", "ghoul"], 3, guns);
  const view = cyaView(start.provider, start.state);
  assert.equal(view.units.length, 4);
  // Somebody with a gun is ahead of the rest.
  assert.equal(view.turn!.unit, "ada");
  assert.ok(view.actions.some((one) => one.id === "fire~revolver"));
  // Two rooms away only the gun reaches, and it is a step harder.
  assert.ok(!view.actions.some((one) => one.id.startsWith("strike") && !one.off));
  assert.ok(view.units[0]!.meters.some((one) => one.id === "sanity"));
  assert.ok(codes(start.state).includes("dread"));
  // What seeing the ghoul cost is on the sheet.
  assert.ok(!JSON.stringify(view).includes('"foe":{'));

  const asked = new Set<string>();
  const seen = new Set<string>();
  for (let seed = 1; seed <= 60; seed++) {
    const one = table(definition, seed % 2 ? ["thug", "thug"] : ["ghoul"], seed, seed % 3 ? guns : {});
    const end = playOut(one, (look) => {
      if (look.asking) {
        asked.add(look.asking.kind);
        return look.asking.kind === "spend" ? { option: look.asking.options[1]?.id } : {};
      }
      const zone = look.actions.find((each) => each.id === "move");
      return look.actions.some((each) => each.group === "attack") || !zone ? {} : { action: "move" };
    });
    codes(end).forEach((code) => seen.add(code));
    const lives = cyaRulesetLives(end);
    for (const id of ["ada", "bo"]) {
      const live = readRulesetLive(definition, one.build, lives[id] as never);
      const unit = end.units.find((each) => each.id === id)!;
      assert.equal(
        live.pools[0]!.value,
        unit.meters.find((each) => each.id === "hp")!.value,
        "the sheet keeps the wound",
      );
      if (unit.out === "dead") assert.ok(live.conditions.find((each) => each.id === "dead")!.active);
    }
  }
  assert.ok(asked.has("answer") && asked.has("spend"), [...asked].join());
  for (const code of [
    "harm_rolled",
    "fails_alone",
    "spends",
    "reloads",
    "out_down",
    "out_dying",
    "answered",
    "moves",
    "bout",
    "condition",
  ])
    assert.ok(seen.has(code), `${code} in ${[...seen].join(" ")}`);

  // Running away is a chase over places of its own, and it ends.
  const fled = playOut(table(definition, ["thug"], 5), (look) => ({
    action: look.actions.some((one) => one.id === "run") ? "run" : "flee",
  }));
  assert.ok(codes(fled).includes("chase"));
}

// ── Health that goes on below nothing, cuts that go deeper, shock and reeling (1.885) ──
{
  const doc = under();
  doc.live.tracks.push({ id: "under", label: "Below nothing", min: 0, max: 1000, default: 0 });
  doc.live.pools[0].below = "under";
  doc.cya.health = {
    how: "pool",
    pool: "hp",
    major: { part: 0.5, check: { skills: ["con"] }, reels: ["major"] },
    zero: { out: "down" },
    dead: ["dead"],
    deeper: { cut: 1.5 },
    shock: 4,
    below: { stay: { skills: ["con"] }, holds: { skills: ["con"] }, ends: 3 },
  };
  doc.cya.zones = { usual: ["Hall", "Stairs"], foes: 0 };
  doc.cya.foes.grades[0].moves[0] = { ...doc.cya.foes.grades[0].moves[0], damage: "2d6", kind: "cut" };
  const definition = make(doc as never);
  const seen = new Set<string>();
  let stood = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const one = table(definition, ["thug", "thug", "thug"], seed);
    const end = playOut(one, (look) => {
      if (look.units.some((each) => !each.out && each.meters.find((one) => one.id === "hp")?.value === 0)) stood += 1;
      if (look.asking) return {};
      const hit = look.actions.find((each) => each.group === "attack");
      const zone = look.actions.find((each) => each.id === "move");
      return hit ? { action: hit.id } : zone ? { action: "move" } : {};
    });
    codes(end).forEach((code) => seen.add(code));
    for (const id of ["ada", "bo"]) {
      const live = readRulesetLive(definition, one.build, cyaRulesetLives(end)[id] as never);
      const past = live.tracks.find((each) => each.id === "under")!.value;
      const unit = end.units.find((each) => each.id === id)!;
      if (past > 0) assert.equal(live.pools[0]!.value, 0, "nothing is left where something is below it");
      if (past >= live.pools[0]!.max * 3) assert.equal(unit.out, "dead");
      for (const lean of fighterData(unit).leans ?? []) if (lean.shock) assert.ok(lean.bonus! >= -4);
    }
  }
  for (const code of ["below", "out_down", "out_dead", "condition", "loses_turn"]) assert.ok(seen.has(code), code);
  assert.ok(stood > 0, "somebody with nothing left is still on their feet");
  const wrong = under();
  wrong.live.pools[0].below = "nope";
  assert.throws(() => make(wrong as never), /nope/);
}

// ── Answers by a number the sheet works out, and one only for whoever has a shield (1.885) ──
{
  const offered = (shield: number) => {
    const doc = under();
    doc.derived = [
      { id: "guard", label: "Guard", section, op: "sum", of: [{ const: 80 }] },
      { id: "shield", label: "Shields", section, op: "sum", of: [{ const: shield }] },
    ];
    doc.cya.zones.foes = 0;
    doc.cya.actions[0].answers = ["duck", "bar", "take"];
    doc.cya.answers.push(
      { id: "duck", label: "Duck", check: { derived: ["guard"] }, ties: "target" },
      { id: "bar", label: "Bar the way", check: { derived: ["guard"] }, when: { derived: "shield" } },
      { id: "take", label: "Take it" },
    );
    const found = new Set<string>();
    playOut(table(make(doc as never), ["thug", "thug"], 4), (view) => {
      if (view.asking?.kind === "answer") view.asking.options.forEach((one) => found.add(`${one.label} ${one.chance}`));
      return {};
    });
    return [...found].sort().map((one) => one.replace(/ (?:undefined|Guard.*80.*)$/u, ""));
  };
  assert.deepEqual(offered(0), ["Duck", "Take it"]);
  assert.deepEqual(offered(1), ["Bar the way", "Duck", "Take it"]);
}

// ── No defense that cannot work is offered, and a blow that misses by itself was not dodged (Sonnet GURPS playtest) ──
{
  const doc = under();
  doc.derived = [{ id: "guard", label: "Guard", section, op: "sum", of: [{ const: -11 }] }];
  doc.cya.zones.foes = 0;
  doc.cya.actions[0].answers = ["duck", "take"];
  doc.cya.answers.push(
    { id: "duck", label: "Duck", check: { derived: ["guard"] }, ties: "target" },
    { id: "take", label: "Take it" },
  );
  let asked = 0;
  playOut(table(make(doc as never), ["thug"], 4), (view) => {
    if (view.asking?.kind === "answer") asked++;
    return {};
  });
  assert.equal(asked, 0, "nothing to ask of somebody with no defense left");
  doc.derived[0].of[0].const = 80;
  const done = playOut(table(make(doc as never), ["thug", "thug"], 4));
  const misses = done.log.filter((entry) => entry.code === "fails" && entry.target);
  assert.ok(misses.length > 0 && misses.every((entry) => entry.rolls?.length === 1));
  assert.ok(done.log.filter((entry) => entry.code === "answered").every((entry) => entry.rolls?.[0]?.good === false));
}

// ── Foes out of arm's reach: the plain blow is still listed, and says why not (Sonnet GURPS playtest, 2026-12-26) ──
{
  const doc = under();
  doc.cya.zones.foes = 1;
  const { provider, state } = table(make(doc as never), ["thug"], 4);
  let now = state;
  for (let turn = 0; turn < 20 && cyaView(provider, now).turn?.unit !== "ada"; turn++) {
    const view = cyaView(provider, now);
    const done = view.asking
      ? commandCya(provider, now, {
          type: "answer",
          asking: view.asking.id,
          option: view.asking.options.find((one) => !one.off)!.id,
        })
      : commandCya(provider, now, { type: "pass", unit: view.turn!.unit });
    assert.ok(done.ok);
    now = done.state;
  }
  const near = now.units[2]!.at === now.units[0]!.at;
  const fists = cyaView(provider, now).actions.filter((one) => one.id.startsWith("strike~"));
  assert.ok(fists.length > 0);
  assert.ok(fists.every((one) => (near ? !one.off : one.off === "reach" && !one.targets)));
}

// ── Two people talking against each other: whoever makes it by more (1.892) ──
{
  const doc = under();
  const definition = make(doc as never);
  const plainThrow = throwCya(definition, { label: "Skill", value: 60, isSave: false }, (sides) => Math.min(sides, 5));
  const thrown = (total: number, dc: number) => readCyaThrow(definition, { ...plainThrow, total, dc }, {});
  const settled = (compare: "bands" | "margins") =>
    contestCya(definition, compare, thrown(20, 60), thrown(50, 60), "target", false).stands;
  assert.equal(settled("margins"), "actor");
  assert.equal(contestCya(definition, "margins", thrown(50, 60), thrown(20, 60), "target", false).stands, "target");
  assert.equal(contestCya(definition, "margins", thrown(50, 60), thrown(50, 60), "target", false).stands, "target");
}

// ── What the story puts in somebody's hands is what they fight with ──
{
  const definition = make(under() as never);
  const cya = definition.cya!;
  const { fighters } = cyaRulesetProvider(definition, {})!;
  const [thug] = cya.foes.grades;
  const armed = cyaArmedFoe(cya, fighters, thug!, ["a nickel-plated .38", "a bad mood"]);
  assert.deepEqual(
    armed.moves.map((move) => [move.action, move.label, move.damage, move.range]),
    [
      ["fire", "Revolver", "1d10", 1],
      ["strike", "Fists", "1d3", undefined],
    ],
  );
  assert.equal(armed.numbers.shoot, 40, "as good with it as with what they usually have");
  // What other people do without a weapon, somebody armed by the story knows too; claws and spells are nobody else's.
  const other = { ...thug!, id: "scout", moves: [{ action: "move", label: "Slips away" }] } as never;
  const wider = { ...cya, foes: { ...cya.foes, grades: [...cya.foes.grades, other] } };
  assert.ok(cyaArmedFoe(wider, fighters, thug!, ["knife"]).moves.some((move) => move.label === "Slips away"));
  // Their own name goes before a list told of the whole group.
  assert.equal(cyaArmedFoe(cya, fighters, thug!, ["knife"], "Cultist with a revolver").moves[0]!.label, "Revolver");
  assert.equal(cyaArmedFoe(cya, fighters, thug!, ["a bad mood"]), thug);
  assert.equal(
    cyaArmedFoe(cya, fighters, thug!, undefined, "Man with a hunting knife").moves[0]!.label,
    "Hunting knife",
  );
  const [ghoul] = cya.foes.creatures;
  assert.equal(cyaArmedFoe(cya, fighters, ghoul!, ["knife"]), ghoul, "claws stay claws");
  const state = createRulesetCya({
    id: "f",
    seed: 3,
    definition,
    party: [{ id: "ada", name: "Ada", build: defaultRulesetSheetBuild(definition), live: undefined }],
    foes: [{ kind: "thug", name: "Gray Coat", arms: ["knife"], looks: "man of sixty, heavyset" }],
    zones: ["Here"],
  })!;
  assert.equal(state.units[1]!.looks, "man of sixty, heavyset", "drawn as the story has them");
  assert.equal(fighterData(state.units[1]!).foe!.moves[0]!.label, "Knife");
  // Told in the story instead, the Game Master hears what it would do, and nothing of the fight changes.
  const provider = cyaRulesetProvider(definition, {
    ada: { id: "ada", name: "Ada", build: defaultRulesetSheetBuild(definition), live: undefined },
  })!;
  const before = JSON.stringify(state);
  const likely = provider.foresee(state, state.units[1]!.id, { left: 1, page: "The knife flashes." }, 3);
  assert.match(likely[0]!.text, /^Knife at Ada/u);
  // Its dice can be thrown on the side, and nothing after that one move is played.
  const thrown = cyaMoveThrown(provider, state, state.units[1]!.id, likely[0]!.action, likely[0]!.target);
  assert.ok(thrown.some((entry) => entry.code === "succeeds" || entry.code === "fails"));
  assert.equal(thrown.filter((entry) => entry.code === "does").length, 1);
  assert.equal(JSON.stringify(state), before);
  // Badly hurt, it fights another way from its next turn on, and says so once (1.894).
  const foe = fighterData(state.units[1]!).foe!;
  foe.phase = { at: 0.5, text: "He throws the knife away and bites." };
  foe.moves = foe.moves.map((move, at) => ({ ...move, inPhase: at > 0 }));
  assert.match(provider.foresee(state, state.units[1]!.id, { left: 1, page: "" }, 3)[0]!.text, /^Knife/u);
  fighterData(state.units[1]!).phased = true;
  assert.ok(
    !provider.foresee(state, state.units[1]!.id, { left: 1, page: "" }, 3).some((one) => one.text.startsWith("Knife")),
  );
}

// ── A foe weighs what each move is likely to achieve, by the ruleset's own dice ──
{
  const doc = under();
  const definition = make(doc as never);
  const cya = definition.cya!;
  cya.actions.push({
    id: "urge",
    label: "Urge on",
    at: "ally",
    by: "foe",
    group: "act",
    uses: "main",
    win: [],
  } as never);
  const urge = cya.actions.at(-1)!;
  urge.win = [{ to: "target", next: { bonus: 0, dice: 2, dark: 0, until: "roll", for: "actions" } }] as never;
  const party = [{ id: "ada", name: "Ada", build: defaultRulesetSheetBuild(definition), live: undefined }];
  const state = createRulesetCya({
    id: "w",
    seed: 5,
    definition,
    party,
    foes: [
      { kind: "thug", name: "Boss" },
      { kind: "thug", name: "Brute" },
    ],
    zones: ["Here"],
  })!;
  const provider = cyaRulesetProvider(definition, { ada: party[0]! })!;
  const [ada, boss, brute] = state.units;
  const foe = structuredClone(fighterData(boss!).foe!);
  fighterData(boss!).foe = foe;
  foe.mind = "leader";
  const strike = foe.moves.find((one) => one.action === "strike")!;
  const list = (moves: object[]) => {
    foe.moves = moves as never;
    return provider.foresee(state, boss!.id, { left: 1, page: "" }, 3).map((one) => one.text);
  };
  const [weak, strong] = [
    { ...strike, label: "Pats", damage: "1", weight: 3 },
    { ...strike, label: "Smashes", damage: "1d10", weight: 3 },
  ];
  assert.match(list([weak, strong])[0]!, /^Smashes at Ada/u);
  // A mighty blow it can hardly land is worth less than a plain one it can.
  foe.numbers.hopeless = 1;
  const wild = { ...strong, label: "Haymaker", skill: "hopeless" };
  assert.match(list([wild, { ...weak, label: "Jabs", damage: "1d6" }])[0]!, /^Jabs at Ada/u);
  // Helping its own is on the list, and it beats a blow that does next to nothing.
  const helps = { action: "urge", label: "Shouts orders", weight: 3 };
  assert.match(list([helps, wild])[0]!, /^Shouts orders at Brute \(to help Brute\)/u);
  assert.match(list([helps, strong])[0]!, /^Smashes at Ada/u);
  assert.equal(brute!.out, undefined);
  assert.equal(fighterData(ada!).lost, undefined, "nothing tried out has happened");
}

// ── A sum: aspects, stress, consequences, conceding ──
const sum = (): Doc => ({
  resolution: {
    kind: "dice-sum",
    dice: { count: 4, sides: 3, faces: [-1, 0, 1] },
    advantage: false,
    naturals: { check: "none", save: "none" },
    difficultyLadder: [{ label: "Mediocre", dc: 0 }],
    outcomes: {
      by: "margin",
      tiers: [
        { id: "style", label: "With style", atLeast: 3, success: true, critical: true },
        { id: "success", label: "Success", atLeast: 1, success: true },
        { id: "tie", label: "Tie", atLeast: 0, success: true },
        { id: "failure", label: "Failure" },
      ],
    },
    buys: [{ id: "invoke", label: "Invoke", track: "fate", bonus: 2 }],
  },
  abilities: { fight: 3, athletics: 2, provoke: 1, will: 1 },
  lists: [
    {
      id: "aspects",
      label: "Aspects",
      section,
      maxItems: 5,
      columns: [{ id: "name", label: "Name", type: "text", maxLength: 80 }],
    },
    {
      id: "stunts",
      label: "Stunts",
      section,
      maxItems: 5,
      columns: [
        { id: "name", label: "Name", type: "text", maxLength: 80 },
        { id: "skill", label: "Skill", type: "text", maxLength: 80 },
        { id: "bonus", label: "Bonus", type: "number", min: 0, max: 9 },
        {
          id: "helps",
          label: "Helps with",
          type: "enum",
          values: ["any", "attack", "defend", "other"],
          default: "any",
        },
        { id: "against", label: "Against", type: "enum", values: ["anybody", "hurt"], default: "anybody" },
      ],
    },
  ],
  live: {
    tracks: [
      ...["body", "mind"].map((id) => ({
        id,
        label: id,
        min: 0,
        max: { const: 2 },
        boxes: { penalty: { by: "filled", table: [[0, 0]] } },
        kinds: [{ id: "stress", label: "S", severity: 0 }],
        fill: "indexed",
        onFull: "refuse",
      })),
      { id: "mild", label: "Mild", min: 0, max: 1, default: 0 },
      { id: "severe", label: "Severe", min: 0, max: 1, default: 0 },
      { id: "fate", label: "Fate points", min: 0, max: 20, default: 3 },
    ],
    conditions: [{ id: "taken_out", label: "Taken out" }],
    text: [{ id: "mild_note", label: "Mild", maxLength: 200 }],
  },
  cya: {
    compare: "totals",
    order: { by: { skill: "fight" } },
    shows: ["fate"],
    health: {
      how: "boxes",
      kinds: [
        { id: "physical", label: "Physical", boxes: "body" },
        { id: "mental", label: "Mental", boxes: "mind" },
      ],
      consequences: [
        { track: "mild", takes: 2, note: "mild_note" },
        { track: "severe", takes: 6 },
      ],
      zero: { out: "down", conditions: ["taken_out"] },
    },
    actions: [
      {
        id: "attack",
        label: "Attack",
        group: "attack",
        check: { skills: ["fight", "provoke"] },
        answers: ["defend"],
        kinds: { provoke: "mental" },
        win: [{ harm: "margin" }],
        tie: [{ to: "actor", opening: { label: "Boost", kind: "boost", free: 1, fleeting: true, on: "place" } }],
      },
      {
        id: "advantage",
        label: "Create an advantage",
        words: "required",
        check: { skills: ["athletics"] },
        answers: ["defend"],
        win: [
          { bands: ["success"], opening: { free: 1 } },
          { bands: ["style"], opening: { free: 2 } },
        ],
      },
      {
        id: "full",
        label: "Full defense",
        at: "self",
        win: [{ to: "actor", next: { bonus: 2, until: "turn", for: "answers" } }],
      },
    ],
    answers: [{ id: "defend", label: "Defend", check: { skills: ["athletics", "will"] }, ties: "tie" }],
    invoke: {
      label: "Invoke",
      bonus: 2,
      reroll: "Roll again",
      buy: "invoke",
      lists: [{ list: "aspects", name: "name" }],
    },
    bonuses: [{ list: "stunts", name: "name", skill: "skill", bonus: "bonus", on: "helps", against: "against" }],
    pool: 1,
    concede: { label: "Concede", marks: [{ track: "fate", by: 1 }], perConsequence: true },
    foes: {
      grades: [
        {
          id: "fair",
          label: "Fair",
          numbers: { any: 1, fight: 2 },
          health: { body: 2, mild: 1 },
          moves: [{ action: "attack", label: "Sword", skill: "fight" }],
        },
      ],
    },
  },
});
{
  const definition = make(sum() as never);
  // With no list of weapons, a person's own moves go by what the story gave them.
  {
    const { fighters } = cyaRulesetProvider(definition, {})!;
    const cya = definition.cya!;
    const fair = cya.foes.grades[0]!;
    const armed = cyaArmedFoe(cya, fighters, { ...fair, mind: "person" }, undefined, "Duellist with a rapier");
    assert.equal(armed.moves[0]!.label, "Rapier");
    const both = {
      ...fair,
      mind: "person" as const,
      moves: [...fair.moves, { ...fair.moves[0]!, label: "Shot", range: 2, weight: 3 }],
    };
    const labels = (name: string) =>
      cyaArmedFoe(cya, fighters, both, undefined, name).moves.map((move) => [move.label, move.weight]);
    assert.deepEqual(labels("Duellist with a rapier"), [["Rapier", 3]]);
    assert.deepEqual(labels("Bodyguard with revolver"), [
      ["Revolver", 5],
      ["Sword", 1],
    ]);
    assert.deepEqual(labels("Masked man"), [
      ["Sword", 3],
      ["Shot", 3],
    ]);
  }
  // A hit told in a story is so many shifts: one box that holds it, else the consequences it takes, else they are out.
  {
    const build = defaultRulesetSheetBuild(definition);
    const hit = (content: string, live = {}) => {
      const done = applySheetCommandTags(content, {
        definition,
        cards: [{ name: "Ada", build }],
        playerName: "Ada",
        live,
      });
      return { live: done.live, said: done.outcomes.map((one) => (one.ok ? one.now : one.reason)) };
    };
    const tag = (shifts: number) => `[sheet: op="damage" track="body" kind="stress" amount="${shifts}"]`;
    assert.deepEqual(hit(tag(2)).said, ["body 1/2"]);
    assert.deepEqual(hit(tag(4)).said, ["body 1/2, Mild 1"]);
    assert.deepEqual(hit(tag(4) + tag(7)).said, ["body 1/2, Mild 1", "body 2/2, Severe 1"]);
    assert.deepEqual(hit(tag(4) + tag(7) + tag(1)).said.at(-1), "no-box");
    // A box named with no amount is one mark on it.
    assert.deepEqual(hit('[sheet: op="damage" track="body" kind="stress" box="2"]').said, ["body 1/2"]);
    assert.match(narratedHarmText(definition), /amount="N".*N is the shifts of the hit/su);
    assert.match(narratedHarmText(definition), /op="note" field="Mild"/u);
    // The player of a told fight is offered an aspect to pay for (Sonnet Fate playtest, 2026-12-27).
    const told = { foes: [], round: 2, page: "", out: [] };
    assert.match(
      narratedRulesText(told, { definition, cards: [], creatures: [] }),
      /Invoke: it takes 1 from .* gives \+2 .*buy="invoke"/su,
    );
  }
  const lists = {
    aspects: [{ name: "Last of the watch" }],
    stunts: [{ name: "Heavy hand", skill: "Fight", bonus: 2 }],
  };
  const start = table(definition, ["fair", "fair"], 11, lists);
  const look = cyaView(start.provider, start.state);
  assert.ok(look.actions.find((one) => one.id === "attack")!.extras!.some((one) => one.label === "Heavy hand"));
  assert.equal(look.units.find((one) => one.id === "foe2")!.name, "Fair 2");

  // A stunt is offered only for what it helps with, and one for the wounded does nothing against somebody whole (1.885).
  {
    const kept = {
      stunts: [
        { name: "Parry only", skill: "Fight", bonus: 2, helps: "defend" },
        { name: "Finisher", skill: "Fight", bonus: 2, helps: "attack", against: "hurt" },
      ],
    };
    const one = table(definition, ["fair"], 11, kept);
    const view = cyaView(one.provider, one.state);
    const extras = view.actions.find((each) => each.id === "attack")!.extras!;
    assert.deepEqual(
      extras.map((each) => each.label),
      ["Finisher"],
    );
    const done = commandCya(one.provider, one.state, {
      type: "act",
      unit: view.turn!.unit,
      action: "attack",
      targets: ["foe1"],
      extras: [extras[0]!.id],
    });
    assert.ok(done.ok && codes(done.state).includes("no_use"));
  }

  // Whoever is hurt names the wound, and whoever gives way says how.
  {
    let named = false;
    for (let seed = 1; seed < 40 && !named; seed++) {
      const one = table(definition, ["fair", "fair", "fair"], seed, lists);
      let now = one.state;
      for (let step = 0; step < 60 && !now.outcome && !named; step++) {
        const view = cyaView(one.provider, now);
        const wound = view.asking?.kind === "harm" && view.asking.options.find((each) => each.words);
        const done = view.asking
          ? commandCya(one.provider, now, {
              type: "answer",
              asking: view.asking.id,
              option: (wound || view.asking.options[0]!).id,
              ...(wound ? { words: "Cracked ribs" } : {}),
            })
          : commandCya(one.provider, now, { type: "pass", unit: view.turn!.unit });
        assert.ok(done.ok);
        now = done.state;
        if (wound) named = now.openings.some((each) => each.label.endsWith(": Cracked ribs"));
      }
    }
    assert.ok(named, "a wound in the player's own words");
    const left = commandCya(start.provider, start.state, {
      type: "act",
      unit: look.turn!.unit,
      action: "concede",
      words: "Out by the window",
    });
    assert.ok(left.ok && left.state.log.some((each) => each.values?.words === "Out by the window"));
  }

  // An aspect that was made carries its free uses, and conceding pays.
  let made: CyaState | null = null;
  for (let seed = 1; seed < 40 && !made; seed++) {
    const one = table(definition, ["fair"], seed, lists);
    const done = commandCya(one.provider, one.state, {
      type: "act",
      unit: "ada",
      action: "advantage",
      targets: ["foe1"],
      words: "Sand in the eyes",
    });
    if (
      done.ok &&
      done.state.openings.some(
        (each) => each.label === "Sand in the eyes" && each.on === "foe1" && (each.free?.party ?? 0) > 0,
      )
    )
      made = done.state;
  }
  assert.ok(made, "an aspect is made");
  const conceding = commandCya(start.provider, start.state, { type: "act", unit: look.turn!.unit, action: "concede" });
  assert.ok(conceding.ok);
  const gone = conceding.state.units.find((one) => one.id === look.turn!.unit)!;
  assert.equal(gone.out, "conceded");
  assert.equal(
    readRulesetLive(definition, start.build, fighterData(gone).live as never).tracks.find((one) => one.id === "fate")!
      .value,
    4,
  );

  const asked = new Set<string>();
  const seen = new Set<string>();
  for (let seed = 1; seed <= 60; seed++) {
    const one = table(definition, ["fair", "fair"], seed, lists);
    const end = playOut(one, (view) => {
      if (view.asking) asked.add(view.asking.kind);
      if (view.asking?.kind === "spend") return { option: view.asking.options[1]?.id };
      return seed % 3 === 0 ? { action: "advantage" } : {};
    });
    codes(end).forEach((code) => seen.add(code));
    // Every opponent does something with its turn: an advantage of theirs was refused for want of typed words.
    for (const foe of end.units.filter((each) => each.side === "foe" && !each.out))
      for (let round = 1; round < end.round; round++)
        assert.ok(
          end.log.some((entry) => entry.actor === foe.id && entry.round === round && entry.code === "does"),
          `seed ${seed}: ${foe.name} acts in round ${round}`,
        );
    for (const entry of end.log.filter((each) => each.code === "foes_spend"))
      assert.ok(Number(entry.values?.left) >= 0);
    for (const unit of end.units.filter((each) => each.side === "party")) {
      const live = readRulesetLive(definition, one.build, fighterData(unit).live as never);
      for (const track of live.tracks) assert.ok(track.value >= track.min && track.value <= track.max);
      if (live.tracks.find((track) => track.id === "mild")!.value)
        assert.ok(live.text.find((text) => text.id === "mild_note")!.value);
      if (unit.out === "down") assert.ok(live.conditions[0]!.active);
    }
  }
  assert.deepEqual([...asked].sort(), ["answer", "choice", "harm", "spend"]);
  for (const code of ["consequence", "spends", "foes_spend", "opening", "ties", "out_down"])
    assert.ok(seen.has(code), `${code} in ${[...seen].join(" ")}`);
}

// ── Armor over boxes stops the harm it is for; aspects kept in fields; and the rest a fight ends with ──
{
  const doc = sum() as Doc;
  doc.fields = [{ id: "concept", label: "Concept", type: "text", maxLength: 80 }];
  doc.live.tracks.find((one: Doc) => one.id === "fate").default = 2;
  doc.rests = [
    { id: "scene", label: "Scene", restore: [{ track: "body", to: "min" }] },
    { id: "day", label: "Day", restore: [{ track: "fate", to: "start", least: true }] },
  ];
  doc.cya.after = "scene";
  doc.cya.invoke.fields = ["concept"];
  doc.cya.health.armorKinds = ["physical"];
  doc.cya.foes.grades[0].armor = 90;
  doc.cya.foes.grades[0].health = { body: 2, mind: 1 };
  const definition = make(doc as never);
  assert.equal(definition.cya!.after, "scene");
  const seen = new Set<string>();
  let own = false;
  for (let seed = 1; seed <= 25; seed++) {
    const one = table(definition, ["fair"], seed);
    (one.build as Doc).fields = { concept: "Last of the watch" };
    const end = playOut(
      one,
      (view) => {
        const option =
          view.asking?.kind === "choice"
            ? view.asking.options.find((each) => /fight/iu.test(each.label))
            : view.asking?.kind === "spend"
              ? view.asking.options.find((each) => each.label.includes("Last of the watch"))
              : undefined;
        own ||= view.asking?.kind === "spend" && !!option;
        return option ? { option: option.id } : seed % 2 ? {} : { action: "advantage" };
      },
      40,
    );
    for (const entry of end.log) if (entry.actor === "foe1") seen.add(entry.code ?? "");
  }
  assert.ok(own, "an aspect kept in a field can be invoked");
  assert.ok(seen.has("armor_held") && !seen.has("harm") && !seen.has("harm_rolled"), [...seen].join(" "));
  // A rest that puts a counter back to its start never takes any away when it is told so.
  const build = defaultRulesetSheetBuild(definition);
  const fate = (from: number) => {
    const live = { tracks: { fate: from } } as never;
    const done = applyRulesetSheetOp(definition, build, live, { op: "rest", rest: "day" });
    assert.ok(done.ok);
    return readRulesetLive(definition, build, done.live).tracks.find((one) => one.id === "fate")!.value;
  };
  assert.deepEqual([fate(0), fate(2), fate(5)], [2, 2, 5]);
  refuses({ after: "nap" }, /Unknown rest/u, sum);
}

// ── A pool that keeps the highest: no health, a danger to get past, and what the dark dice take ──
const pool = (): Doc => ({
  resolution: {
    kind: "dice-highest",
    die: { sides: 6 },
    pool: { min: 0, max: 10 },
    keep: 1,
    zeroDice: "fail",
    dark: { label: "Dark", max: 6, outcome: "light" },
    situationalDice: { min: 0, max: 5 },
    difficultyLadder: [{ label: "Risk", dc: 4 }],
    outcomes: {
      by: "total",
      tiers: [
        { id: "clean", label: "Clean", atLeast: 6, success: true },
        { id: "cost", label: "At a cost", atLeast: 4, success: true },
        { id: "worse", label: "Worse" },
      ],
    },
    marks: [{ on: ["dark-highest"], track: "ruin" }],
  },
  abilities: { risk: 1 },
  live: {
    tracks: [{ id: "ruin", label: "Ruin", min: 0, max: 6, default: 1 }],
    conditions: [{ id: "lost", label: "Lost" }],
  },
  cya: {
    health: { how: "steps", label: "Danger" },
    shows: ["ruin"],
    actions: [
      {
        id: "face",
        label: "Face it",
        group: "attack",
        check: { skills: ["risk"] },
        extras: [
          { id: "bargain", label: "A devil's bargain", dice: 1 },
          { id: "body", label: "Risk mind or body", dark: 1 },
        ],
        win: [{ step: 1 }, { bands: ["cost"], say: "It costs them something." }],
        lose: [{ to: "actor", mark: { track: "ruin", by: 1 } }],
      },
    ],
    spends: [{ id: "more", label: "Risk more", again: { dark: 1 }, times: 3 }],
    ends: [{ track: "ruin", at: "max", out: "left", conditions: ["lost"] }],
    foes: { grades: [{ id: "beast", label: "Beast", mind: "alien", numbers: {}, health: 16 }] },
  },
});
{
  const definition = make(pool() as never);
  const outs = new Set<string>();
  for (let seed = 1; seed <= 40; seed++) {
    const one = table(definition, ["beast"], seed);
    const end = playOut(one, (view) => (view.asking?.kind === "spend" ? { option: view.asking.options[1]?.id } : {}));
    outs.add(end.outcome!.kind);
    for (const unit of end.units.filter((each) => each.out === "left")) {
      const live = readRulesetLive(definition, one.build, fighterData(unit).live as never);
      assert.equal(live.tracks[0]!.value, 6);
      assert.ok(live.conditions[0]!.active);
    }
  }
  assert.ok(outs.has("won") && outs.size > 1, [...outs].join());
  const start = table(definition, ["beast"], 2);
  const risked = commandCya(start.provider, start.state, {
    type: "act",
    unit: "ada",
    action: "face",
    targets: ["foe1"],
    extras: ["bargain", "body"],
  });
  assert.ok(risked.ok);
  const rolls = (risked.state.asking?.rolls ?? risked.state.log.find((entry) => entry.rolls)!.rolls)!;
  assert.equal(rolls[0]!.faces.length, 3);
  assert.equal(rolls[0]!.dark, 1);
}
// A die taken off is off the throw as the button said, a hold is shown and ends with whoever has it, and the Game Master
// is told what was taken with an action and what it marked (Sonnet Trophy playtest, 2026-12-29).
{
  const doc = pool();
  doc.cya.actions.push({
    id: "seize",
    label: "Takes hold",
    group: "attack",
    by: "foe",
    win: [{ loses: "held" }, { next: { dark: 1, dice: -1 } }],
  });
  doc.cya.foes.grades[0].moves = [{ action: "seize", label: "Takes hold", weight: 1 }];
  doc.cya.foes.grades[0].health = 1;
  doc.cya.actions[0].extras[0].cost = { track: "ruin", by: 1 };
  const definition = make(doc as never);
  let [thrown, shown, kept] = [false, false, false];
  let recap = "";
  for (let seed = 1; seed <= 30; seed++) {
    let last: ReturnType<typeof cyaView> | undefined;
    const start = table(definition, ["beast", "beast"], seed);
    const end = playOut(
      start,
      (view) => {
        const held = view.units.find((one) => one.held);
        if (held) {
          shown = true;
          assert.equal(held.held!.with, "Takes hold");
          assert.ok(held.held!.id.startsWith("foe"));
        }
        last = view;
        return {};
      },
      60,
    );
    assert.ok(last);
    recap += cyaSummary(end).cya!.lines.join("\n");
    kept ||= codes(end).includes("loses_turn");
    for (const entry of end.log)
      for (const roll of entry.rolls ?? [])
        if (roll.why?.some((one) => one.dice === -1)) {
          thrown = true;
          assert.equal(roll.faces.length, roll.dark, "the light die is gone, and only dark ones are thrown");
        }
  }
  assert.ok(thrown && shown && kept, [thrown, shown, kept].join());
  const hold = table(definition, ["beast", "beast"], 2);
  Object.assign(fighterData(hold.state.units.find((one) => one.id === "bo")!), {
    lost: 1,
    heldBy: { id: "foe1", with: "Takes hold" },
  });
  hold.state.units.find((one) => one.id === "foe1")!.out = "gone";
  const passed = commandCya(hold.provider, hold.state, { type: "pass", unit: "ada" });
  assert.ok(passed.ok);
  assert.ok(codes(passed.state).includes("freed") && !codes(passed.state).includes("loses_turn"));
  assert.match(recap, /loses the turn/u);
  const bought = commandCya(table(definition, ["beast"], 2).provider, table(definition, ["beast"], 2).state, {
    type: "act",
    unit: "ada",
    action: "face",
    targets: ["foe1"],
    extras: ["bargain"],
  });
  assert.ok(bought.ok);
  assert.match(cyaRecapLines(bought.state).join("\n"), /A devil's bargain/u);
}
// Told in the story, the Game Master knows which check is dark and how many successes the danger still needs (Sonnet Trophy
// Dark playtest, 2026-12-27).
{
  const doc = pool() as Doc;
  doc.cya.actions[0].dark = 1;
  const nearer = { id: "menace", label: "Closes in", group: "attack", by: "foe", win: [{ next: { dark: 1 } }] };
  doc.cya.actions.push(nearer);
  doc.cya.foes.grades[0].moves = [{ action: "menace", label: "Closes in", weight: 1 }];
  const definition = make(doc as never);
  const fight = { foes: [{ name: "Beast", left: 0.5 }], round: 2, page: "", out: [] };
  const build = defaultRulesetSheetBuild(definition);
  const party = {
    definition,
    cards: [{ name: "Ada", build }],
    rawCards: [{ name: "Ada", rulesetSheet: { v: 1, build } }],
    playerName: "Ada",
    live: null,
    partyCatalogs: {},
    bestiary: {},
    creatures: [{ ref: "cya/beast", label: "Beast" }] as never,
    difficulty: "normal",
  };
  assert.match(narratedRulesText(fight, party), /Face it: \[skill_check: skill="Risk" dark="1" who="Name"\]/u);
  assert.match(narratedFoesPromptText(narratedFoesLikely(fight, party)), /successes still needed \d+ of \d+/u);
}

// ── What somebody never learned is no choice beside what serves as well, and nobody lends themselves a hand ──
{
  const doc = pool() as Doc;
  doc.resolution.proficiencyTiers = [
    { id: "none", label: "None", flat: 0 },
    { id: "known", label: "Known", flat: 0 },
  ];
  doc.abilities = { risk: 1, brute: 1, sneak: 1 };
  doc.cya.actions[0].check = { skills: ["risk", "brute", "sneak"] };
  doc.cya.actions.push({ id: "help", label: "Help somebody", at: "ally", win: [{ next: { dice: 1 } }] });
  const definition = make(doc as never);
  const asked = (skills: Record<string, string>) => {
    const build = { ...defaultRulesetSheetBuild(definition), skills } as never;
    const party = ["ada", "bo"].map((id) => ({ id, name: id, build, live: undefined }));
    const provider = cyaRulesetProvider(definition, Object.fromEntries(party.map((one) => [one.id, one])))!;
    const state = startCya(
      provider,
      createRulesetCya({ id: "f", seed: 3, definition, party, foes: [{ kind: "beast" }] })!,
    );
    const unit = cyaView(provider, state).turn!.unit;
    const help = cyaView(provider, state).actions.find((one) => one.id === "help")!;
    assert.deepEqual(
      help.targets!.ids,
      ["ada", "bo"].filter((id) => id !== unit),
    );
    const done = commandCya(provider, state, { type: "act", unit, action: "face", targets: ["foe1"] });
    assert.ok(done.ok);
    return cyaView(provider, done.state).asking?.options.map((one) => one.label) ?? [];
  };
  assert.equal(asked({}).length, 3, "all three are open to somebody who learned none");
  assert.ok(!asked({ sneak: "known" }).some((label) => /risk|brute/u.test(label)));
}

// ── A danger that grows back does it only once something is gone, and never past what it was ──
{
  const doc = pool() as Doc;
  doc.cya.actions.push(
    { id: "menace", label: "Closes in", group: "attack", by: "foe", win: [{ next: { dark: 1 } }] },
    { id: "swell", label: "Grows back", by: "foe", at: "self", win: [{ to: "actor", step: -1 }] },
  );
  doc.cya.foes.grades[0].moves = [
    { action: "menace", label: "Closes in", weight: 1 },
    { action: "swell", label: "Grows back", weight: 20 },
  ];
  doc.cya.foes.grades[0].health = 6;
  const definition = make(doc as never);
  let grown = 0;
  for (let seed = 1; seed <= 8; seed++) {
    let left = 6;
    for (const entry of playOut(table(definition, ["beast"], seed), undefined, 60).log) {
      if (entry.code !== "steps") continue;
      const now = entry.values!.left as number;
      if (now > left) grown += 1;
      if (entry.tone === "bad") assert.ok(now === left + 1 && now <= 6, `${left} to ${now}`);
      left = now;
    }
  }
  assert.ok(grown > 0);
}

// ── Dark dice that count on a tie and are held against Ruin, and what only the ruined may do ──
{
  const doc = pool() as Doc;
  doc.resolution.dark = { label: "Dark", max: 6, ties: true };
  doc.resolution.marks = [{ on: ["dark-highest"], track: "ruin", over: "ruin" }];
  doc.cya.actions[0].dark = 1;
  doc.cya.actions[0].lose = [{ to: "actor", next: { dark: 2, dice: -1 } }];
  doc.cya.actions.push({
    id: "betray",
    label: "Turn on them",
    at: "nobody",
    stands: { track: "ruin", atLeast: 5 },
    win: [{ to: "actor", mark: { track: "ruin", by: -1 } }],
  });
  const definition = make(doc as never);
  const fallen = (rolls: number[], ruin: number) =>
    rulesetCheckMarks(
      definition,
      {},
      { rolls, success: true, darkHighest: true } as never,
      undefined,
      () => 1,
      () => ruin,
    ).length;
  assert.deepEqual([fallen([2, 4], 3), fallen([2, 4], 4), fallen([6, 6], 5)], [1, 0, 1]);
  let dark = 0;
  let offered = 0;
  for (let seed = 1; seed <= 30; seed++) {
    const one = table(definition, ["beast"], seed);
    playOut(one, (view) => {
      const actor = view.units.find((unit) => unit.id === view.turn?.unit);
      const ruin = actor?.meters.find((gauge) => gauge.label === "Ruin")?.value ?? 0;
      const there = view.actions.some((each) => each.id === "betray");
      if (!view.asking && actor?.side === "party") assert.equal(there, ruin >= 5, `Ruin ${ruin}`);
      offered += Number(there);
      for (const entry of view.log) for (const roll of entry.rolls ?? []) dark = Math.max(dark, roll.dark ?? 0);
      return {};
    });
  }
  assert.ok(dark >= 3, "a failure makes the next roll darker");
  assert.ok(offered, "somebody was ruined enough to be offered it");
  doc.cya.actions[1].stands.track = "nope";
  assert.throws(() => make(doc as never), /Unknown track/u);
}

// ── Somebody of the story at the party's side, who has no sheet (Sonnet Trophy playtest, 2026-12-26) ──
const helped = pool();
helped.cya.actions.push({ id: "help", label: "Help somebody", at: "ally", win: [{ next: { dice: 1 } }] });
for (const definition of [make(helped as never), make(under() as never)]) {
  const { cya } = definition as RulesetDefinition & { cya: NonNullable<RulesetDefinition["cya"]> };
  const kind = [...cya.foes.grades, ...cya.foes.creatures][0]!.id;
  const build = defaultRulesetSheetBuild(definition);
  const party = ["ada", "bo"].map((id) => ({ id, name: id, build, live: undefined }));
  const provider = cyaRulesetProvider(definition, Object.fromEntries(party.map((one) => [one.id, one])))!;
  let lost = 0;
  let does = 0;
  for (let seed = 1; seed <= 12; seed++) {
    const state = createRulesetCya({
      id: "f",
      seed,
      definition,
      party,
      foes: Array.from({ length: 4 }, () => ({ kind, at: "zone1" })),
      allies: [{ kind, name: "Edric" }],
    })!;
    const now = playOut({ provider, build: build as never, state: startCya(provider, state) });
    const edric = now.units.find((unit) => unit.helper)!;
    assert.equal(edric.side, "party");
    assert.equal(edric.run, "auto", "he is never handed to the player");
    does += Number(now.log.some((entry) => entry.actor === edric.id && entry.code === "does"));
    assert.ok(!Object.keys(cyaRulesetLives(now)).some((id) => id === edric.id && cyaRulesetLives(now)[id]));
    if (now.outcome?.kind !== "lost") continue;
    lost += 1;
    // A lost fight is lived through, unless death is for good in this game.
    provider.spare(now);
    for (const unit of now.units)
      if (unit.side === "party" && unit.out && unit.out !== "fled") assert.equal(unit.spared, true);
    const again = createRulesetCya({
      id: "g",
      seed,
      definition,
      party: party.map((one) => ({ ...one, live: cyaRulesetLives(now)[one.id] })),
      foes: [{ kind }],
    })!;
    assert.ok(
      again.units.every((unit) => !unit.out),
      "fit to go on",
    );
  }
  assert.ok(does >= 6, `he does something in most of them: ${does}`);
  assert.ok(lost, "some of these are lost");
}

// ── What a file may not say ──
refuses({ shows: ["nope"] }, /Unknown counter/u, sum);
refuses({ spends: [{ buy: "gold" }] }, /Unknown buy/u, sum);
refuses({ best: ["great"] }, /Unknown band/u, sum);
refuses({ zones: undefined }, /no zones/u, under);
{
  const doc = sum();
  doc.cya.foes.grades[0].health = 5;
  assert.throws(() => make(doc as never), /boxes by track/u);
}
// ── What the menu says of an empty gun and of a friend who lies elsewhere, and a horror the story asked for already
//    (Sonnet Call of Cthulhu playtest, 2026-12-28) ──
{
  const definition = make(under() as never);
  const guns = {
    weapons: [
      { name: "Webley .38", damage: "" },
      { name: "Knife", damage: "" },
    ],
  };
  const { provider, state } = table(definition, ["thug"], 3, guns);
  assert.equal(cyaView(provider, state).turn!.unit, "ada");
  const [ada, bo, thug] = state.units as [CyaState["units"][0], CyaState["units"][0], CyaState["units"][0]];
  const offered = (id: string) => cyaView(provider, state).actions.find((one) => one.id === id);
  assert.equal(offered("fire~revolver")!.off, undefined);
  assert.deepEqual(offered("fire~revolver")!.damage, [1, 10]);
  fighterData(ada).shots = { revolver: 0 };
  assert.equal(offered("fire~revolver")!.off, "empty");
  assert.ok(offered("reload~revolver"));
  assert.ok(!commandCya(provider, state, { type: "act", unit: "ada", action: "fire~revolver", targets: [thug.id] }).ok);
  fighterData(ada).jammed = ["revolver"];
  assert.equal(offered("fire~revolver")!.off, "jammed");
  // What was fired is told once, as the fight ends.
  assert.deepEqual(provider.rounds(state), []);
  fighterData(ada).fired = { revolver: 1 };
  fighterData(ada).shots = { revolver: 1 };
  assert.match(provider.rounds(state)[0]!, /^ada fired 1 shot with the .+\. It has 1 of 2 left loaded\.$/u);

  assert.equal(offered("aid"), undefined);
  bo.out = "dying";
  assert.deepEqual(offered("aid")!.targets!.ids, ["bo"]);
  bo.at = "zone2";
  assert.equal(offered("aid")!.off, "reach");

  const page =
    '[skill_check: skill="nerve_save" dc="50" rolls="71" result="failure" who="ada"] It crawls up the stairs.';
  assert.deepEqual(rulesetDreadFaced(definition, page), ["ada"]);
  assert.deepEqual(rulesetDreadFaced(definition, '[skill_check: skill="nerve_save" stakes="0/1d6"]'), []);
  const build = { ...defaultRulesetSheetBuild(definition), lists: {} } as never;
  const party = ["ada", "bo"].map((id) => ({
    id,
    name: id,
    build,
    live: undefined,
    ...(id === "ada" ? { faced: ["ghoul"] } : {}),
  }));
  const met = cyaRulesetProvider(definition, Object.fromEntries(party.map((one) => [one.id, one])))!;
  const begun = startCya(met, createRulesetCya({ id: "g", seed: 3, definition, party, foes: [{ kind: "ghoul" }] })!);
  assert.deepEqual(
    begun.log.filter((entry) => entry.code === "dread").map((entry) => entry.actor),
    ["bo"],
  );
}

// ── What the audits of Call of Cthulhu and Fate found (2026-12-28) ──
type Unit = CyaState["units"][0];
type Inner = {
  harm: (ctx: unknown, job: object) => void;
  choose: (ctx: unknown, unit: Unit, actions: unknown[]) => { action: string; targets?: string[] } | null;
  steadied: (unit: Unit) => void;
  entangled: (state: unknown, shooter: Unit, target: Unit) => boolean;
};
{
  // Whoever shoots goes as near as they shoot well from and no nearer; whoever has a club goes all the way.
  const doc = under();
  doc.cya.foes.grades.push({
    ...doc.cya.foes.grades[0],
    id: "gunman",
    label: "Gunman",
    moves: [
      { action: "fire", label: "Pistol", skill: "shoot", damage: "1", range: 1, weight: 3 },
      { action: "strike", label: "Fists", skill: "brawl", damage: "1", weight: 1 },
    ],
  });
  doc.cya.foes.grades[0].moves[0].damage = "1";
  const definition = make(doc as never);
  const nearest = (kind: string) => {
    const { provider, state } = table(definition, [kind], 4);
    let now = state;
    while (now.round < 4 && !now.outcome) {
      const { asking, turn } = cyaView(provider, now);
      const done = commandCya(
        provider,
        now,
        asking
          ? { type: "answer", asking: asking.id, option: asking.options[0]!.id }
          : { type: "pass", unit: turn!.unit },
      );
      assert.ok(done.ok);
      now = done.state;
    }
    assert.ok(now.log.some((entry) => entry.actor === "foe1" && entry.code === "does"));
    return now.units.find((one) => one.id === "foe1")!.at;
  };
  assert.equal(nearest("gunman"), "zone2");
  assert.equal(nearest("thug"), "zone1");
}
{
  const doc = under();
  doc.live.conditions.push({ id: "bleeding", label: "Bleeding" });
  doc.cya.conditions = [{ id: "floored", label: "On the floor", against: { dice: 1 } }];
  doc.cya.health.major = { part: 0.5, conditions: ["major", "floored"] };
  doc.cya.actions.push({
    id: "throw",
    label: "Throw down",
    group: "attack",
    check: { skills: ["brawl"] },
    versus: { number: { ability: "speed" }, dice: -1, most: 1 },
    win: [{ condition: { id: "floored", turns: 1 } }],
  });
  const definition = make(doc as never);
  const { provider, state } = table(definition, ["thug", "ghoul"], 3);
  const inner = provider as unknown as Inner;
  const [ada, bo, thug, ghoul] = state.units as [Unit, Unit, Unit, Unit];
  const ctx = cyaContext(state);
  for (const unit of state.units) unit.at = "zone1";

  // One step bigger than one can throw is still one that can be thrown, two is not.
  const aims = () => provider.actions(ctx, ada).find((one) => one.id === "throw")?.targets?.ids;
  assert.deepEqual(aims(), [thug.id, ghoul.id]);
  fighterData(ghoul).foe = { ...fighterData(ghoul).foe!, numbers: { any: 40, speed: 10 } };
  assert.deepEqual(aims(), [thug.id]);

  // A heavy blow knocks down for as long as being thrown does, and its wound stays.
  const hit = (unit: Unit, amount: number) =>
    inner.harm(ctx, { do: "harm", unit: unit.id, by: thug.id, amount, name: "Club" });
  state.turn = { unit: thug.id, main: 1, bonus: 0 };
  hit(ada, 6);
  assert.equal(ada.out, undefined);
  assert.ok(ada.marks.includes("On the floor") && ada.marks.includes("Major wound"));
  provider.end(ctx, ada);
  assert.ok(!ada.marks.includes("On the floor") && ada.marks.includes("Major wound"));

  // One brought from an earlier fight counts when health runs out; without one they are only down.
  const before = fighterData(ada);
  ada.data = { live: before.live };
  provider.fighters.refresh(ada);
  hit(ada, 5);
  assert.equal(ada.out, undefined);
  hit(ada, 5);
  assert.equal(ada.out, "dying");
  for (const amount of [5, 5, 5]) hit(bo, amount);
  assert.equal(bo.out, "down");

  // The first roll to live comes a round after the fall, and a companion gets to them before it.
  const dying = () => {
    for (let at = 0; at < 12; at++) provider.round(ctx);
    return ada.out;
  };
  assert.equal(fighterData(ada).fell, state.round);
  assert.equal(dying(), "dying");
  bo.out = undefined;
  bo.run = "auto";
  state.order = ["bo"];
  state.next = 1;
  const does = () => inner.choose(ctx, bo, provider.actions(ctx, bo));
  assert.deepEqual(does(), { action: "aid", targets: ["ada"] });
  ada.at = "zone2";
  assert.deepEqual(does(), { action: "move", targets: ["zone2"] });
  fighterData(ada).steady = true;
  assert.notEqual(does()?.action, "aid");
  assert.notEqual(does()?.action, "move", "nobody runs to a friend who is out of danger");
  delete fighterData(ada).steady;
  // Out of danger they are down, not dying, and the sheet says so too (Sonnet Call of Cthulhu playtest, 2026-12-29).
  const saved = structuredClone(ada);
  inner.steadied(ada);
  assert.equal(ada.out, "down");
  assert.ok(fighterData(ada).steady);
  Object.assign(ada, saved);
  delete fighterData(ada).steady;
  state.round += 1;
  assert.equal(dying(), "dead");

  // A shot at somebody a friend has just fought hand to hand is one into the fray, and only then.
  fighterData(ghoul).close = { with: bo.id, round: state.round };
  bo.at = ghoul.at = "zone1";
  assert.equal(inner.entangled(state, ada, ghoul), true);
  assert.equal(inner.entangled(state, bo, ghoul), false, "one's own fight is no hindrance");
  assert.equal(inner.entangled(state, ada, thug), false);
  bo.at = "zone2";
  assert.equal(inner.entangled(state, ada, ghoul), false);
}
{
  const definition = make(sum() as never);
  const free = (count: number) => [
    { id: "sand", kind: "aspect", label: "Sand in the eyes", on: "foe1", free: { party: count } },
  ];
  // A blow that already lands may be made heavier with every free use there is, and nothing is asked of who has none.
  let stacked = 0;
  let softened = 0;
  for (let seed = 1; seed < 60 && (!stacked || !softened); seed++) {
    const one = table(definition, ["fair"], seed);
    // Nobody pays with points here, so what is offered is the free ones.
    one.provider.fighters.sheet(one.state.units[0]!, { op: "track", track: "fate", by: -3 });
    one.provider.fighters.sheet(one.state.units[1]!, { op: "track", track: "fate", by: -3 });
    one.state.data = { ...one.state.data, pool: 0 };
    one.state.openings = free(3) as never;
    let now = one.state;
    const used: number[] = [];
    let kind = "";
    for (let step = 0; step < 14 && !now.outcome; step++) {
      const view = cyaView(one.provider, now);
      const { asking } = view;
      const invoke = asking?.kind === "spend" && asking.options.find((each) => each.id.startsWith("invoke~free"));
      if (asking?.kind === "spend") kind ||= asking.code!;
      if (invoke) used.push(now.log.length);
      const done = commandCya(
        one.provider,
        now,
        asking
          ? {
              type: "answer",
              asking: asking.id,
              option: (invoke || asking.options.find((each) => each.id !== "concede")!).id,
            }
          : used.length
            ? { type: "pass", unit: view.turn!.unit }
            : { type: "act", unit: view.turn!.unit, action: "attack", targets: ["foe1"] },
      );
      assert.ok(done.ok);
      now = done.state;
      const harm = now.log.find((entry) => entry.code === "harm" && entry.actor === "foe1");
      if (harm && used.length === 3 && kind === "spend_won") {
        assert.ok(Number(harm.values!.amount) >= 7, "three uses of two on top of what it won by");
        stacked += 1;
        break;
      }
    }
  }
  assert.ok(stacked, "more than one free use on a roll that was won");
  // A lost defense is softened: what gets through is less by what was used, though it still lands.
  for (let seed = 1; seed < 200 && !softened; seed++) {
    const one = table(definition, ["fair"], seed);
    const foe = one.state.units.find((each) => each.id === "foe1")!;
    fighterData(foe).foe = { ...fighterData(foe).foe!, numbers: { any: 1, fight: 9 } };
    one.state.openings = free(1) as never;
    let now = one.state;
    for (let step = 0; step < 6 && !softened; step++) {
      const view = cyaView(one.provider, now);
      const { asking } = view;
      const invoke = asking?.code === "spend_lost" && asking.options.find((each) => each.id.startsWith("invoke~free"));
      const [mine, theirs] = asking?.rolls ?? [];
      const done = commandCya(
        one.provider,
        now,
        asking
          ? { type: "answer", asking: asking.id, option: (invoke || asking.options[0]!).id }
          : { type: "pass", unit: view.turn!.unit },
      );
      assert.ok(done.ok);
      now = done.state;
      if (!invoke || !mine || !theirs) continue;
      const lead = Math.abs(mine.total - theirs.total);
      // Whatever else is offered is left alone.
      for (let more = 0; now.asking?.kind === "spend" && more < 5; more++) {
        const kept = commandCya(one.provider, now, { type: "answer", asking: now.asking.id, option: "keep" });
        assert.ok(kept.ok);
        now = kept.state;
      }
      const harm = now.log.findLast((entry) => entry.code === "harm");
      if (lead > 2) {
        assert.equal(harm?.values?.amount, lead - 2);
        softened += 1;
      }
    }
  }
  assert.ok(softened, "a defense that still fails lets less through");
}
{
  // Beaten bloody is badly hurt however calm somebody is: the track that is struck counts, not the other one.
  const doc = sum();
  doc.cya.foes.grades[0].health = { body: 2, mind: 4, mild: 1 };
  doc.cya.foes.grades[0].mind = "leader";
  const { provider, state } = table(make(doc as never), ["fair"], 2);
  const foe = state.units.find((one) => one.id === "foe1")!;
  assert.equal(provider.fighters.part(foe), 1);
  fighterData(foe).boxes!.body = [true, true];
  provider.fighters.refresh(foe);
  assert.ok(Math.abs(provider.fighters.part(foe) - 1 / 3) < 0.01);
  fighterData(foe).foe = { ...fighterData(foe).foe!, phase: { at: 0.5, text: "The smile is gone." } };
  provider.begin(cyaContext(state), foe);
  assert.ok(fighterData(foe).phased, "the second half of the fight begins");
  fighterData(foe).boxes!.mild = [true];
  provider.fighters.refresh(foe);
  for (let at = 0; at < 40 && !foe.out; at++) provider.begin(cyaContext(state), foe);
  assert.ok(foe.out === "yielded" || foe.out === "fled", "a leader who has lost knows it");
}
{
  // Two things by turns are a habit too, where there is a third to do.
  const { state } = table(make(under() as never), ["ghoul"], 2);
  const foe = state.units.find((one) => one.id === "foe1")!;
  const facts = ["a", "b", "c"].map((id) => ({
    action: { id, label: id, group: "attack", uses: "main", targets: { ids: ["ada"], min: 1, max: 1 } } as const,
    weight: 3,
    harm: 1,
    conditions: [],
    stops: false,
  }));
  for (const id of ["a", "b", "a", "b"]) cyaDid(foe, id);
  const wants = cyaLikely(cyaContext(state), foe, facts as never, () => 1).map((one) => one.action.id);
  assert.deepEqual(wants, ["c", "a", "b"]);
}
{
  // Whoever picks the foes is told how many of each are a match for this party.
  const doc = under();
  doc.cya.foes.creatures.push({ ...doc.cya.foes.creatures[0], id: "giant", label: "Giant", health: 60, attacks: 4 });
  const definition = make(doc as never);
  const build = { ...defaultRulesetSheetBuild(definition), lists: {} } as never;
  const party = ["ada", "bo"].map((id) => ({ id, name: id, build, live: undefined }));
  const evenFor = (members: typeof party) => {
    const count = cyaEvenNumber(definition, members)!;
    return Object.fromEntries(cyaFoeKinds(definition.cya!).map((kind) => [kind.id, count(kind)]));
  };
  const two = evenFor(party);
  assert.ok(two.thug! > two.ghoul! && two.ghoul! > two.giant! && two.giant! > 0, JSON.stringify(two));
  assert.ok(evenFor(party.slice(0, 1)).thug! < two.thug!, "one alone is matched by fewer");
  assert.equal(cyaEvenNumber(make(pool() as never), party), null, "a danger without health is not counted so");
  const prompt = (even?: Record<string, number>) =>
    String(cyaCastPrompt(definition, definition.cya!, [], ["ada", "bo"], undefined, undefined, even)[0]!.content);
  assert.match(prompt(two), /- thug: Thug, even at [\d.]+/u);
  assert.match(prompt(two), /between half and three quarters of an even fight/u);
  assert.match(prompt(), /- ghoul: Ghoul, threat 1.5/u);
}

console.info("Choose Your Action rulesets: ok");
process.exit(0);

// ── What a foe simply is cannot be cleared away; a full defense ends with the round; marked boxes keep their place ──
{
  const doc = sum();
  const cya = doc.cya as { actions: Doc[]; foes: { grades: Doc[] } };
  cya.actions.push({
    id: "clear",
    label: "Clear away an aspect",
    at: "opening",
    check: { skills: ["athletics"] },
    win: [{ remove: true }],
  });
  cya.foes.grades[0]!.openings = [{ label: "Paid well", kind: "aspect", seen: true }];
  const { provider, state } = table(make(doc as never), ["fair"], 11);
  state.openings.push({ id: "sand", kind: "aspect", label: "Sand", on: "place", free: {} });
  const own = state.openings.find((one) => one.label === "Paid well");
  assert.ok(own, "the foe's own aspect is there to be used");
  const clear = cyaView(provider, state).actions.find((one) => one.id === "clear");
  assert.deepEqual(clear?.targets?.ids, ["sand"]);

  let now = state;
  const who = cyaView(provider, now).turn!.unit;
  const did = commandCya(provider, now, { type: "act", unit: who, action: "full" });
  assert.ok(did.ok);
  now = did.state;
  const leans = () => now.units.find((one) => one.id === who)!.leans?.length ?? 0;
  assert.equal(leans(), 1);
  for (let step = 0; step < 30 && !now.outcome; step++) {
    const view = cyaView(provider, now);
    if (view.turn?.unit === who && !view.asking && now.round > 1) break;
    const done = commandCya(
      provider,
      now,
      view.asking
        ? { type: "answer", asking: view.asking.id, option: view.asking.options.find((one) => !one.off)!.id }
        : { type: "pass", unit: view.turn!.unit },
    );
    assert.ok(done.ok);
    now = done.state;
  }
  assert.ok(now.round > 1);
  assert.equal(leans(), 0, "their next turn shows no bonus that is over");

  const foe = now.units.find((one) => one.id === "foe1")!;
  fighterData(foe).boxes = { body: [false, true] };
  provider.fighters.refresh(foe);
  assert.deepEqual(foe.meters.find((one) => one.id === "body")?.filled, [false, true]);
}
