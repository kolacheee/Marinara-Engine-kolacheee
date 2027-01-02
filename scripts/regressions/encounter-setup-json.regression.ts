/**
 * A fight's setup is JSON a model wrote. One that broke a line inside a string ("Shape Dru" / "id", and the first Start combat failed) is read with the break escaped,
 * and nothing else about the reading changes.
 */
import assert from "node:assert/strict";

const { parseJSON, escapeRawStringBreaks } =
  await import("../../packages/server/src/services/game/combat-encounter-blueprint.js");

const broken = '```json\n{"party":[{"name":"Shape Dru\nid","note":"a\ttab"}],"enemies":[]}\n```';
assert.deepEqual(parseJSON(broken), { party: [{ name: "Shape Dru\nid", note: "a\ttab" }], enemies: [] });
// Breaks between values are JSON's own whitespace and stay as they are.
assert.equal(escapeRawStringBreaks('{\n  "a": "b\\"\n"\n}'), '{\n  "a": "b\\"\\n"\n}');
assert.deepEqual(parseJSON('{\n"a": 1\n}'), { a: 1 });
// A comma after the last item is left out, one inside a text stays.
assert.deepEqual(parseJSON('{"a": [1, 2,], "b": "x, ]",\n}'), { a: [1, 2], b: "x, ]" });
// What is wrong for another reason is still refused.
assert.throws(() => parseJSON('{"a": tru}'));
assert.throws(() => parseJSON("no json here"));

// "Nothing" written as null is left out, so the fight opens.
const { combatDirectorStartSchema } = await import("../../packages/shared/src/schemas/combat-director.schema.js");
const begun = combatDirectorStartSchema.shape.itemEffects.parse([
  { name: "Lance Battery", target: "enemy", type: "damage", description: "A spare charge.", power: null, status: null },
]);
assert.equal(begun[0]!.status, undefined);
assert.deepEqual(combatDirectorStartSchema.shape.itemEffects.parse(undefined), []);

console.log("Encounter setup JSON: raw line breaks inside strings read, everything else unchanged.");
