/**
 * A change of shape told in the story (Sonnet Werewolf playtest N45, 2026-12-31): the shapes a ruleset gives everybody
 * like them (`combat.abilities[].always`) are used by name, paid for and kept on the sheet, one at a time; and a rest
 * answers to its name with either apostrophe, and to the world's word for a night.
 */
import assert from "node:assert/strict";
import {
  applySheetCommandTags,
  RULESET_CATALOG_ROW_KEY,
  rulesetRestNamed,
  rulesetSheetBuildSchema,
  type RulesetLiveStates,
} from "../../../packages/shared/src/index.js";
import { combatDirectorRoundsSchema } from "../../../packages/shared/src/schemas/combat-director.schema.js";
import { withAskedUse } from "../../../packages/server/src/services/game/asked-buys.js";
import { liveWithShapesTold } from "../../../packages/server/src/services/game/shapes-told.js";
import { fiveEText, parsed } from "../fixtures/ruleset-harness.js";

const doc = JSON.parse(fiveEText) as Record<string, any>;
doc.sheet.live.conditions.push({ id: "wolf", label: "Wolf shape" }, { id: "bear", label: "Bear shape" });
const shape = { oneAtATime: "shape", endable: { free: true } };
doc.combat.conditions = [
  ...(doc.combat.conditions ?? []),
  { condition: "wolf", abilities: { str: { add: 2 } }, ...shape },
  { condition: "bear", abilities: { str: { add: 4 } }, ...shape },
];
const source = doc.combat.abilities[0];
const list = doc.sheet.lists.find((one: any) => one.id === source.list);
doc.catalogs.push({
  id: "shapes",
  label: "Shapes",
  feeds: [list.id],
  entries: ["wolf", "bear"].map((id) => ({
    id,
    label: `Turn into a ${id}`,
    rows: [{ list: list.id, values: { name: `Turn into a ${id}` } }],
    mechanics: {
      kind: "buff",
      targets: "self",
      free: true,
      cost: [{ pool: "hit_dice", amount: 1 }],
      applies: [{ condition: id, duration: { rounds: 100 } }],
    },
  })),
});
source.always = [
  { entry: "shapes/wolf", who: { field: "level" } },
  { entry: "shapes/bear", who: { field: "level" } },
];
doc.rests[0].label = "A night’s sleep";
doc.world = { ...doc.world, night: [{ rest: doc.rests[1].id, label: "Until the sun is up" }] };
const definition = parsed(doc);
const build = rulesetSheetBuildSchema.parse({ fields: { level: 5, hp_max: 40 } });
let live: RulesetLiveStates = {};
const tell = (content: string) => {
  const told = applySheetCommandTags(content, {
    definition,
    cards: [{ name: "Ada", build }],
    live,
    playerName: "Ada",
    catalogs: {},
  } as Parameters<typeof applySheetCommandTags>[1]);
  live = told.live;
  return told.content;
};
assert.match(tell('[sheet: op="use" name="Turn into a wolf"]'), /result="ok" now="[^"]*4\/5[^"]*Wolf shape/u);
assert.deepEqual((live.ada as any).conditions, ["wolf"]);
assert.match(tell('[sheet: op="use" name="Turn into a bear"]'), /result="ok" now="[^"]*3\/5/u);
assert.deepEqual((live.ada as any).conditions, ["bear"], "one shape at a time");
tell('[sheet: op="condition" condition="Wolf shape" state="on"]');
assert.deepEqual((live.ada as any).conditions, ["wolf"], "by its condition too");
assert.match(tell('[sheet: op="use" name="Turn into a fish"]'), /unknown-entry/u);

// A roll after it in the same reply is thrown in the new shape, which is not paid for there (playtest N49).
const party = { definition, packageId: null, cards: [{ name: "Ada", build }], playerName: "Ada" };
const rolled = (content: string) => (liveWithShapesTold(party, {}, {}, content)?.ada as any)?.conditions;
const turn = '[sheet: op="use" name="Turn into a bear"]';
const check = '[skill_check: skill="Athletics" dc="12"]';
assert.deepEqual(rolled(`${turn} ${check}`), ["bear"]);
assert.equal((liveWithShapesTold(party, {}, {}, `${turn} ${check}`)?.ada as any).pools, undefined);
assert.equal(rolled(`${check} ${turn}`), undefined);

// A power the player says they use is paid for where the reply told it and left it off (playtests N45 and N49).
const rows = [{ name: "Turn into a wolf", [RULESET_CATALOG_ROW_KEY]: "shapes/wolf" }];
const holder = rulesetSheetBuildSchema.parse({ fields: { level: 5 }, lists: { [list.id]: rows } });
const shelf = { shapes: definition.catalogs!.find((one) => one.id === "shapes")!.entries! };
const asked = (content: string, said: string) => withAskedUse(content, definition, holder, shelf, said, "Ada");
const told = "You turn into a wolf.";
const paid = '[sheet: who="Ada" op="use" name="Turn into a wolf"]';
assert.equal(asked(told, "I use Turn into a wolf."), `${told}\n${paid}`);
assert.equal(asked(`${told} ${paid}`, "I use Turn into a wolf."), `${told} ${paid}`, "paid for already");
assert.equal(asked(told, "I won't use Turn into a wolf."), told);
assert.equal(asked("Nothing happens.", "I use Turn into a wolf."), "Nothing happens.");

assert.equal(rulesetRestNamed(definition, "A night's sleep")?.id, doc.rests[0].id);
assert.equal(rulesetRestNamed(definition, "Until the sun is up")?.id, doc.rests[1].id);
// A setup's "-1", without an end, refused the whole fight (Sonnet V20 playtest N44, 2026-12-31).
assert.equal(combatDirectorRoundsSchema.parse(-1), 0);
console.log("Shapes told in the story: ok");
