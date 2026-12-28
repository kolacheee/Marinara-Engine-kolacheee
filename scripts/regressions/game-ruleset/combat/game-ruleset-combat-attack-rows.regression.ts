// Capability API 1.909 in a pool fight: tags an attack list's rows carry (a pistol written into the list is a firearm), a
// row's own per-die target (a kick is harder than a punch), and healing that closes only some kinds of harm. Also the
// Game Master's pick for a boss, read out of an answer that explains itself first.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  applyRulesetCombatChoice,
  createRulesetEncounter,
  parseRulesetDefinition,
  rulesetCombatOptions,
  rulesetCombatant,
  rulesetSheetBuildSchema,
  type RulesetStatBlock,
} from "../../../../packages/shared/src/index.js";
import { getCapabilityPackageInstallIssue, manifest } from "../../fixtures/ruleset-harness.js";
import { readCombatCandidate } from "../../../../packages/server/src/services/game/combat-boss.service.js";

const doc = JSON.parse(
  readFileSync(new URL("../../../../docs/examples/rulesets/gravewatch.json", import.meta.url), "utf8"),
) as Record<string, any>;
delete doc.combat.initiative.each;
const gun = doc.items.tags[0].id as string;
const source = doc.combat.attacks[0];
const list = source.list as string;
doc.sheet.lists
  .find((one: any) => one.id === list)
  .columns.push({ id: "difficulty", label: "Difficulty", type: "number", min: 0, max: 10, default: 0 });
source.toHit.target = { column: "difficulty" };
source.tags = [{ when: { column: "trade", equals: "listen" }, tags: [gun] }];
doc.combat.damageKinds.remap = [{ when: { const: 1 }, from: "tear", to: "knock", tags: [gun] }];
doc.catalogs
  .find((one: any) => one.id === "charms")
  .entries.push({
    id: "knit",
    label: "Knit bruises",
    rows: [{ list: "charms", values: { name: "Knit bruises", notes: "Closes bruises." } }],
    mechanics: { kind: "heal", targets: "self", amount: { flat: 2 }, healsKinds: ["knock"] },
  });
doc.combat.abilities[0].always = [{ entry: "charms/knit" }];

const parsed = parseRulesetDefinition(doc);
assert.ok(parsed.ok, parsed.ok ? "" : parsed.issues.join("; "));
const definition = parsed.definition;
const refused = (edit: (wrong: Record<string, any>) => void) => {
  const wrong = structuredClone(doc);
  edit(wrong);
  assert.equal(parseRulesetDefinition(wrong).ok, false);
};
refused((wrong) => (wrong.combat.attacks[0].toHit.target = { column: "name" }));
refused((wrong) => (wrong.combat.attacks[0].tags[0].when.column = "nothing"));
const needed = /1\.909/u;
assert.match(String(getCapabilityPackageInstallIssue(manifest(908), doc)), needed);
assert.doesNotMatch(String(getCapabilityPackageInstallIssue(manifest(909), doc)), needed);

const build = rulesetSheetBuildSchema.parse({
  abilities: { sinew: 3, nerve: 2, warmth: 2 },
  skills: { dig: "rating_1", wrestle: "rating_2", ward: "rating_2" },
  lists: {
    [list]: [
      { name: "Spade", rating: "sinew", trade: "dig", dice: "2d10", harm: "tearing" },
      { name: "Pistol", rating: "sinew", trade: "listen", dice: "2d10", harm: "tearing" },
      { name: "Kick", rating: "sinew", trade: "wrestle", dice: "1d10", harm: "blunt", difficulty: 9 },
    ],
  },
});
const block = { health: 30, defense: 1, initiativeModifier: 0, actions: [] } as unknown as RulesetStatBlock;
const fight = (marks: string[] = []) => {
  let first = true;
  return createRulesetEncounter({
    definition,
    seed: 3,
    roller: () => (first ? ((first = false), 10) : 1),
    combatants: [
      { id: "ada", name: "Ada", side: "party", build, live: { wounds: { harm: { marks, overflow: 0 } } } as never },
      { id: "foe", name: "Ghoul", side: "enemy", block },
    ],
  } as never);
};
const swing = (label: string, face: number) => {
  const state = fight();
  state.turn = state.order.indexOf("ada");
  const option = rulesetCombatOptions(definition, state, "ada").find((one) => one.label === label);
  assert.ok(option, label);
  return applyRulesetCombatChoice(
    definition,
    state,
    { actorId: "ada", optionId: option.id, targetIds: ["foe"] },
    () => face,
  );
};
const kindOf = (label: string) => {
  const damage = swing(label, 8).events.find((event) => event.type === "damage");
  assert.ok(damage?.type === "damage");
  return JSON.stringify(damage);
};
assert.match(kindOf("Pistol"), /"remappedFrom":"tear"/u, "a firearm of the list is remapped");
assert.doesNotMatch(kindOf("Spade"), /remappedFrom/u, "a spade is not");
// Every die an 8: enough for a blow at the usual target, and never for a kick at 9.
const hit = (label: string, face: number) => {
  const attack = swing(label, face).events.find((event) => event.type === "attack");
  return attack?.type === "attack" && attack.outcome !== "miss";
};
assert.ok(hit("Spade", 8));
assert.ok(!hit("Kick", 8));
assert.ok(hit("Kick", 9));

// Two bruises go and the tear stays; with only a tear, it isn't offered.
{
  const state = fight(["tear", "knock", "knock"]);
  const knit = rulesetCombatOptions(definition, state, "ada").find((one) => one.label === "Knit bruises");
  assert.ok(knit);
  const { state: after } = applyRulesetCombatChoice(
    definition,
    state,
    { actorId: "ada", optionId: knit.id, targetIds: ["ada"] },
    () => 5,
  );
  assert.deepEqual(rulesetCombatant(after, "ada")!.sheet!.live.wounds!.harm!.marks, ["tear"]);
  assert.ok(!rulesetCombatOptions(definition, fight(["tear"]), "ada").some((one) => one.label === "Knit bruises"));
}

// Held to what carries a tag (1.910): the spade is put away, and with no such row at hand it stays in use.
{
  const held = structuredClone(doc);
  const id = held.combat.conditions[0].condition as string;
  held.combat.conditions = [{ condition: id, behavior: { attacksWith: [gun] } }];
  const tagless = /1\.910/u;
  assert.match(String(getCapabilityPackageInstallIssue(manifest(909), held)), tagless);
  assert.doesNotMatch(String(getCapabilityPackageInstallIssue(manifest(910), held)), tagless);
  const read = parseRulesetDefinition(held);
  assert.ok(read.ok, read.ok ? "" : read.issues.join("; "));
  const offered = (rows: typeof build) => {
    const state = createRulesetEncounter({
      definition: read.definition,
      seed: 3,
      roller: () => 5,
      combatants: [
        { id: "ada", name: "Ada", side: "party", build: rows, live: { conditions: [id] } as never },
        { id: "foe", name: "Ghoul", side: "enemy", block },
      ],
    } as never);
    state.turn = state.order.indexOf("ada");
    return rulesetCombatOptions(read.definition, state, "ada").flatMap((one) =>
      one.kind === "attack" ? [one.label] : [],
    );
  };
  assert.deepEqual(offered(build), ["Pistol"]);
  const unarmed = structuredClone(build);
  unarmed.lists[list] = unarmed.lists[list]!.filter((row) => row.name !== "Pistol");
  assert.ok(offered(unarmed).includes("Spade"));
}

// What a rider adds to weapons with a tag it also adds to the rows whose own tags carry it, and to no other row.
{
  const sharp = structuredClone(doc);
  sharp.catalogs
    .find((one: any) => one.id === "charms")
    .entries.push({
      id: "marksman",
      label: "Marksman",
      rows: [{ list: "charms", values: { name: "Marksman", notes: "Better with guns." } }],
      mechanics: { kind: "rider", rider: { on: "hit", oncePer: "hit", weapons: { tags: [gun] }, amount: { flat: 1 } } },
    });
  sharp.combat.abilities[0].always.push({ entry: "charms/marksman" });
  const read = parseRulesetDefinition(sharp);
  assert.ok(read.ok, read.ok ? "" : read.issues.join("; "));
  const state = createRulesetEncounter({
    definition: read.definition,
    seed: 3,
    roller: () => 5,
    combatants: [
      { id: "ada", name: "Ada", side: "party", build },
      { id: "foe", name: "Ghoul", side: "enemy", block },
    ],
  } as never);
  const ada = rulesetCombatant(state, "ada");
  assert.deepEqual(
    ada?.riders?.map((rider) => rider.actions),
    [["attack:0:1"]],
  );
}

const ids = ["attack:0:1", "attack:0:12", "pass"];
assert.equal(readCombatCandidate('{"candidateId":"attack:0:12"}', ids), "attack:0:12");
assert.equal(readCombatCandidate('The Black Dancer hates fire. {"candidateId": "attack:0:1"}', ids), "attack:0:1");
assert.equal(readCombatCandidate('It uses "attack:0:12" on Ruth.', ids), "attack:0:12");
assert.equal(readCombatCandidate("It might pass or strike.", ids), undefined);
assert.equal(readCombatCandidate('{"candidateId":"attack:9:9"}', ids), undefined);
console.log("Attack rows: tags, their own target, and healing by kind.");
