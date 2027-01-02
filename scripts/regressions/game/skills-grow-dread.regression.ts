// What a percentile system asks for between fights (Capability API 1.882): skills that are ticked as they are used well
// and thrown for at a rest, a mind that breaks at what it sees outside a fight, and a weapon in the bags that is one in
// a fight.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  applyRulesetSheetOp,
  CyaFighters,
  defaultRulesetSheetBuild,
  evaluateRulesetSheet,
  parseRulesetDefinition,
  readRulesetLive,
  renderRulesetSheetBlock,
  rulesetSkillGrowsBy,
  type RulesetDefinition,
  type RulesetLiveState,
} from "../../../packages/shared/src/index.js";
import { getCapabilityPackageInstallIssue, manifest } from "../fixtures/ruleset-harness.js";
import { makeTempStore } from "../fixtures/temp-store.js";

const store = makeTempStore("skills-grow");
try {
  const { buildSkillCheckRulesetContext, resolveSkillCheckTagsInContent } =
    await import("../../../packages/server/src/services/game/skill-check-resolution.service.js");
  type Doc = Record<string, any>;
  const five = JSON.parse(
    readFileSync(new URL("../../../docs/examples/rulesets/gravewatch.json", import.meta.url), "utf8"),
  ) as Doc;
  const number = (id: string, start: number) => ({
    id,
    label: id,
    section: "main",
    type: "number",
    integer: true,
    min: 0,
    max: 99,
    default: start,
  });
  const skill = (id: string, label: string) => ({ id, label, section: "main", cap: { field: `${id}_value` } });
  const doc = (): Doc => ({
    schemaVersion: five.schemaVersion,
    id: "percentile",
    version: 1,
    name: "Percentile",
    coverage: five.coverage,
    resolution: {
      kind: "roll-against",
      against: "at-most",
      dice: { count: 1, sides: 100 },
      tens: { max: 2 },
      abilityModifier: { op: "identity" },
      proficiencyTiers: [{ id: "sheet", label: "Sheet", multiplier: 1 }],
      proficiency: { bonus: { const: 100 } },
      difficultyLadder: [{ label: "Regular", dc: 0 }],
      marks: [
        { on: ["always"], saves: ["nerve"], track: "sanity", goes: "down", amount: "stakes" },
        { on: ["always"], saves: ["nerve"], track: "today", amount: "stakes" },
      ],
    },
    sheet: {
      version: 1,
      sections: [{ id: "main", label: "Main" }],
      abilities: [{ id: "mind", label: "Mind", section: "main", min: 0, max: 100, default: 100 }],
      skills: [skill("sure", "Sure thing"), skill("hopeless", "Hopeless"), skill("lore", "Lore")],
      saves: [{ id: "nerve", label: "Nerve", section: "main", cap: { field: "nerve_value" } }],
      fields: [
        number("sure_value", 99),
        number("hopeless_value", 0),
        number("lore_value", 99),
        number("nerve_value", 0),
      ],
      lists: [
        {
          id: "weapons",
          label: "Weapons",
          section: "main",
          maxItems: 10,
          columns: [{ id: "name", label: "Name", type: "text", maxLength: 80 }],
        },
      ],
      derived: [],
      live: {
        pools: [{ id: "hp", label: "HP", max: { const: 12 } }],
        tracks: [
          { id: "sanity", label: "Sanity", min: 0, max: 99, default: 50 },
          { id: "today", label: "Lost today", min: 0, max: 99, default: 0 },
          { id: "morning", label: "This morning", min: 0, max: 99, default: 50 },
        ],
        text: [],
        conditions: [
          { id: "mad", label: "Bout of madness" },
          { id: "broken", label: "Broken" },
          { id: "gone", label: "Lost for good" },
        ],
        states: [],
      },
      improves: {
        rests: ["week"],
        always: 96,
        gain: { count: 1, sides: 10 },
        except: ["lore"],
      },
    },
    rests: [
      {
        id: "night",
        label: "Night",
        restore: [
          { track: "today", to: 0 },
          { track: "morning", as: "sanity" },
        ],
      },
      { id: "week", label: "Week" },
    ],
    gm: { ...five.gm, sheetSummary: undefined },
    cya: {
      compare: "bands",
      health: { how: "pool", pool: "hp", zero: { out: "down" } },
      weapons: {
        list: "weapons",
        name: "name",
        bare: { id: "fists", label: "Fists", skill: "sure", damage: "1d3" },
        known: [
          { id: "revolver", label: "Revolver", names: [".38 revolver"], skill: "sure", damage: "1d10", range: 1 },
        ],
      },
      actions: [{ id: "strike", label: "Strike", group: "attack", check: { weapon: true }, win: [{ harm: "weapon" }] }],
      dread: {
        save: "nerve",
        breaks: {
          at: 5,
          check: { abilities: ["mind"] },
          on: "success",
          conditions: ["mad"],
          rounds: "1d10",
          bouts: [{ label: "Runs", text: "They run without looking back.", does: "flees" }],
        },
        limits: [
          { track: "today", part: { of: "morning", share: 0.2 }, conditions: ["broken"], text: "Too much in one day." },
          { track: "sanity", falls: 0, conditions: ["gone"] },
        ],
      },
      foes: { grades: [{ id: "thug", label: "Thug", numbers: { any: 40 }, health: 8 }] },
    },
  });
  const read = (raw: Doc): RulesetDefinition => {
    const parsed = parseRulesetDefinition(raw);
    assert.ok(parsed.ok, JSON.stringify(parsed, null, 1).slice(0, 3000));
    return parsed.definition;
  };
  const definition = read(doc());
  const build = defaultRulesetSheetBuild(definition);
  const card = { name: "Bram", rulesetSheet: { v: 1, build } };
  const roll = async (tag: string, live: RulesetLiveState = {}) => {
    const context = {
      skills: null,
      attributes: null,
      sheetAttributes: {},
      ruleset: buildSkillCheckRulesetContext(definition, [card], card, { bram: live }),
    };
    const done = await resolveSkillCheckTagsInContent(tag, { loadContext: async () => context, rulesetPinned: true });
    return { done, live: done.live?.bram ?? live };
  };

  // ── Ticks ──
  assert.equal(rulesetSkillGrowsBy(definition, "sure"), "sure_value");
  assert.equal(rulesetSkillGrowsBy(definition, "lore"), undefined, "no use teaches it");
  let live: RulesetLiveState = {};
  for (let at = 0; at < 6; at++) live = (await roll(`[skill_check: skill="Sure thing" dc="0"]`, live)).live;
  assert.deepEqual(live.ticked, ["sure"], "ticked once, however often it is used");
  assert.equal(
    (await roll(`[skill_check: skill="Hopeless" dc="0"]`)).live.ticked,
    undefined,
    "a failure teaches nothing",
  );
  assert.equal((await roll(`[skill_check: skill="Lore" dc="0"]`)).live.ticked, undefined);

  const rest = (id: string, from: RulesetLiveState, thrown: number[], more: Doc = {}, on = build) => {
    const dice = [...thrown];
    const done = applyRulesetSheetOp(definition, on, from, { op: "rest", rest: id, ...more } as never, () =>
      dice.shift()!,
    );
    assert.ok(done.ok, JSON.stringify(done));
    return done;
  };
  const weak = structuredClone(build);
  weak.fields.sure_value = 40;
  const night = rest("night", live, [90, 6], {}, weak);
  assert.deepEqual([night.build, night.live.ticked], [undefined, ["sure"]], "a night teaches nothing");
  const better = rest("week", live, [90, 6], {}, weak);
  assert.equal(better.build?.fields.sure_value, 46);
  assert.equal(better.live.ticked, undefined, "and the tick is spent");
  assert.match(better.now, /Sure thing 90 against 40, up by 6 to 46/u);
  assert.equal(weak.fields.sure_value, 40, "the sheet it came from is left alone");
  const same = rest("week", live, [40], {}, weak);
  assert.deepEqual([same.build, same.live.ticked], [undefined, undefined]);
  assert.equal(
    rest("week", live, [97, 8], {}, { ...weak, fields: { ...weak.fields, sure_value: 98 } }).build?.fields.sure_value,
    99,
    "never past the field's most",
  );
  const held = rest("week", live, [90, 6], { keepTicks: true }, weak);
  assert.deepEqual([held.build, held.live.ticked], [undefined, ["sure"]], "a sheet that cannot be saved waits");
  assert.ok(!applyRulesetSheetOp(definition, build, {}, { op: "tick", skill: "Lore" }).ok);

  // The Rest button in a session that has only its recap yet: the skill grows on the card, kept with the recap.
  {
    const { getDB, closeDB } = await import("../../../packages/server/src/db/connection.js");
    const { createChatsStorage } = await import("../../../packages/server/src/services/storage/chats.storage.js");
    const { createGameRulesetsStorage } =
      await import("../../../packages/server/src/services/storage/game-rulesets.storage.js");
    const { restGameRulesetCharacter, writeGameRulesetLive } =
      await import("../../../packages/server/src/services/game/game-item-use.service.js");
    const db = await getDB();
    try {
      await createGameRulesetsStorage(db).put({
        rulesetId: "local/percentile",
        version: 1,
        sourceKind: "local",
        definition: JSON.stringify(doc()),
      });
      const chats = createChatsStorage(db);
      const chat = (await chats.create({ name: "Two", mode: "game", characterIds: [] }))!;
      await chats.patchMetadata(chat.id, {
        gameRuleset: { id: "local/percentile", version: 1, packageId: null, options: {} },
        gameCharacterCards: [{ name: "Bram", rulesetSheet: { v: 1, build: weak } }],
      });
      await chats.createMessage({ chatId: chat.id, role: "narrator", characterId: null, content: "Before this..." });
      await writeGameRulesetLive(db, chat.id, null, { bram: { ticked: ["sure"] } });
      const grown = await restGameRulesetCharacter(db, chat.id, "Bram", "week", (sides) => (sides === 100 ? 90 : 6));
      assert.ok(grown.ok && grown.grown, JSON.stringify(grown));
      assert.equal(grown.rulesetLive.bram?.ticked, undefined);
      const meta = (await chats.getById(chat.id))!.metadata as unknown;
      const cards = (typeof meta === "string" ? JSON.parse(meta) : meta).gameCharacterCards;
      assert.equal(cards[0].rulesetSheet.build.fields.sure_value, 46);
    } finally {
      await closeDB();
    }
  }

  // The Game Master reads the skills somebody is good at, though every one has the same rank.
  const good = structuredClone(build);
  good.fields.hopeless_value = 35;
  const told = renderRulesetSheetBlock(definition, { name: "Bram", build: good }, { ticked: ["hopeless"] });
  assert.match(told, /Skills: Main: Hopeless 35 \(ticked\)/u);
  assert.doesNotMatch(told, /Sure thing/u, "what everybody has goes without saying");

  // A counter that checks take from goes up and down like a pool; the day's count is no such thing.
  const back = applyRulesetSheetOp(
    definition,
    build,
    { tracks: { sanity: 90 } },
    { op: "restore", pool: "Sanity", amount: 4 },
  );
  assert.ok(back.ok && back.live.tracks?.sanity === 94, JSON.stringify(back));
  assert.ok(!applyRulesetSheetOp(definition, build, {}, { op: "restore", pool: "today", amount: 1 }).ok);

  // The sheet's number stands: a situation is a step there, not points on the number.
  const eased = await roll(`[skill_check: skill="Sure thing" dc="-90"]`);
  assert.equal(eased.done.live?.bram?.ticked?.[0], "sure", "rolled against 99, not 9");

  // ── Dread ──
  const track = (now: RulesetLiveState, id: string) =>
    readRulesetLive(definition, build, now).tracks.find((one) => one.id === id)?.value;
  const mild = await roll(`[skill_check: skill="Nerve" dc="0" stakes="0/2"]`);
  assert.equal(track(mild.live, "sanity"), 48);
  assert.deepEqual(mild.live.conditions, undefined, "a small loss is only that");
  const hard = await roll(`[skill_check: skill="Nerve" dc="0" stakes="0/12"]`);
  assert.equal(track(hard.live, "sanity"), 38);
  assert.deepEqual([...(hard.live.conditions ?? [])].sort(), ["broken", "mad"]);
  assert.match(hard.done.results![0]!.marked!, /Bout of madness, Runs\. They run without looking back\./u);
  assert.match(hard.done.results![0]!.marked!, /Broken\. Too much in one day\./u);
  const last = await roll(`[skill_check: skill="Nerve" dc="0" stakes="0/60"]`, { tracks: { sanity: 9 } });
  assert.ok(last.live.conditions?.includes("gone"));
  const slept = rest("night", hard.live, []);
  assert.deepEqual([track(slept.live, "today"), track(slept.live, "morning")], [0, 38], "a new day is counted afresh");

  // ── Weapons in the bags ──
  const bag = (name: string, quantity = 1) => ({ item: { category: "gear" }, quantity, worn: false, name });
  const arms = (items: Doc[], rows: Doc[] = []) => {
    const own = { build: { ...build, lists: { weapons: rows } }, items };
    const fighters = new CyaFighters(definition, definition.cya!, { ada: own as never });
    return fighters.arms({ id: "ada", name: "Ada", side: "party", run: "player", meters: [], marks: [] });
  };
  assert.deepEqual(
    arms([bag("Webley .38 revolver"), bag("Rope"), bag("Revolver", 0)]).map((one) => one.label),
    ["Webley .38 revolver", "Fists"],
  );
  assert.equal(arms([bag("Revolver")], [{ name: "Revolver" }]).length, 2, "one written on the sheet as well is one");

  // ── What a definition may not say ──
  const refuses = (change: (raw: Doc) => void, words: RegExp) => {
    const raw = doc();
    change(raw);
    assert.throws(() => read(raw), words);
  };
  refuses((raw) => (raw.sheet.improves.rests = ["month"]), /Unknown rest/u);
  refuses((raw) => (raw.sheet.improves.fields = { sure: "nowhere" }), /is no number field/u);
  refuses((raw) => (raw.rests[0].restore[1].as = "nothing"), /is no counter to read/u);
  refuses((raw) => (raw.rests[0].restore[1].to = 3), /exactly one of/u);
  refuses((raw) => (raw.cya.dread.limits[0].track = "nothing"), /Unknown track/u);
  const issue = (minor: number, raw: Doc) =>
    getCapabilityPackageInstallIssue(manifest(minor) as never, raw as never, undefined as never) ?? "";
  const plain = doc();
  delete plain.cya;
  assert.match(issue(881, read(plain)), /"improves".*1\.882/u);
  assert.doesNotMatch(issue(882, read(plain)), /1\.882/u);
  assert.equal(evaluateRulesetSheet(definition, build).skillMods.sure, 99);
} finally {
  await store.remove();
}
console.log("Skills that grow by use, a mind that breaks outside a fight, and weapons out of the bags.");
