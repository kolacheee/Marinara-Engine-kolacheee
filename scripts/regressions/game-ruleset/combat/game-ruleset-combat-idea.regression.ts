// "Do something else": what a player describes becomes one action of the ruleset's own, held to what the ruleset has,
// and nothing is spent until it is taken.
import assert from "node:assert/strict";
import {
  applyRulesetCombatChoice,
  createRulesetEncounter,
  rulesetEncounterSummary,
  RULESET_IDEA_ID,
  rulesetCanBeScared,
  rulesetCombatOptions,
  rulesetIdeaAction,
  rulesetIdeaParts,
  rulesetSheetBuildSchema,
  rulesetTakeIdea,
  type DirectedCombatView,
  type RulesetCombatAction,
} from "../../../../packages/shared/src/index.js";
import { fiveEText } from "../../fixtures/ruleset-harness.js";
import { makeTempStore } from "../../fixtures/temp-store.js";
import { parseRulesetDefinition } from "../../../../packages/shared/src/index.js";

const document = JSON.parse(fiveEText) as Record<string, any>;
document.id = "5e-idea";
const parsed = parseRulesetDefinition(structuredClone(document));
assert.ok(parsed.ok);
const { definition } = parsed;
const build = rulesetSheetBuildSchema.parse({
  abilities: { str: 18, dex: 14, con: 16, int: 10, wis: 10, cha: 10 },
  fields: { level: 7, ac: 14, speed: 30, hp_max: 60 },
  lists: {
    attacks: [
      { name: "Longsword", ability: "str", proficient: true, bonus: 0, damage: "1d8", damage_type: "slashing" },
    ],
  },
});
const fight = () =>
  createRulesetEncounter({
    definition,
    seed: 4,
    roller: () => 10,
    combatants: [
      { id: "brenna", name: "Brenna", side: "party", build },
      { id: "guard", name: "Guard", side: "enemy", build },
    ],
  });

const encounter = fight();
const brenna = encounter.combatants[0]!;
const parts = rulesetIdeaParts(definition, brenna);
assert.ok(parts.checks.length > 0 && parts.conditions.length > 0);
assert.ok(parts.attacks.some((one) => /Longsword/u.test(one.label)));
const [check] = parts.checks;
const prone = parts.conditions.find((one) => one.id === "prone")!;
const makes = (answer: Record<string, unknown>) => rulesetIdeaAction(definition, brenna, answer, `${RULESET_IDEA_ID}1`);

const kick = makes({
  label: " Kick the table  into them ",
  attacker: check!.id,
  defender: [check!.id, "nonsense"],
  condition: prone.id,
  rounds: 40,
  harm: "solid",
  push: 9,
})!;
assert.equal(kick.label, "Kick the table into them");
assert.deepEqual(kick.contest!.defender, [check!.id], "only checks the ruleset has");
assert.deepEqual(kick.contest!.applies, [{ condition: "prone", rounds: 2 }], "two rounds at most");
assert.equal(kick.contest!.push, 2);
assert.ok((kick.contest!.damage!.flat ?? 0) <= 5, "beside a condition, half a blow at most");
assert.equal(makes({ label: "Wish them gone", attacker: "wishing", defender: "will", condition: "dead" }), null);
assert.equal(makes({ label: "Dance", attacker: check!.id, defender: check!.id, harm: "none" }), null, "does nothing");
assert.equal(makes({ attacker: check!.id, defender: check!.id, condition: prone.id }), null, "has no name");
assert.ok(!parts.conditions.some((one) => ["unconscious", "paralyzed", "stunned"].includes(one.id)));

// It stands on the menu with odds, once, and the next one takes its place.
const offered = (id: string) => rulesetCombatOptions(definition, encounter, "brenna").find((one) => one.id === id);
const add = (make: RulesetCombatAction) => rulesetTakeIdea(encounter, "brenna", (_actor, id) => ({ ...make, id }));
encounter.turn = encounter.order.findIndex(
  (one) => (one as { id?: string }).id === "brenna" || one === ("brenna" as never),
);
const first = add(kick)!;
const shown = offered(first.id);
assert.ok(shown, "a choice of its own");
assert.equal(shown!.left, 1);
const second = add({ ...kick, label: "Throw sand" })!;
assert.notEqual(second.id, first.id);
assert.equal(brenna.actions.filter((one) => one.id.startsWith(RULESET_IDEA_ID)).length, 1);
assert.equal(brenna.uses[first.id], undefined);

// Where both sides have no checks to roll, it is one of their own blows, harder to land, that leaves a condition.
const unchecked: typeof brenna = { ...brenna, checks: undefined };
const own = brenna.actions.find((one) => one.kind === "attack" && one.damage)!;
const trip = rulesetIdeaAction(
  definition,
  unchecked,
  { label: "Trip them with the blade", attack: own.id, condition: "prone", harm: "solid" },
  `${RULESET_IDEA_ID}1`,
)!;
assert.equal(trip.kind, "attack");
assert.equal(trip.toHit, own.toHit! - 2);
assert.deepEqual(trip.applies, [{ condition: "prone", duration: { rounds: 1 } }]);
assert.equal(rulesetIdeaAction(definition, unchecked, { label: "Shout" }, `${RULESET_IDEA_ID}1`), null);

// With checks as well, one done with a weapon is that weapon's blow, at its own odds and reach (a GURPS playtest,
// 2026-12-27: two braced shots became a wrestling match nobody was near enough for).
const aimed = makes({ label: "Fire a braced shot", attack: own.id, attacker: check!.id, defender: check!.id })!;
assert.deepEqual([aimed.kind, aimed.toHit, aimed.applies], ["attack", own.toHit, own.applies]);

// Recalling what a foe is (a Pathfinder playtest, 2027-01-01: refused, as it did nothing to the enemy).
{
  const wise = createRulesetEncounter({
    definition,
    seed: 4,
    roller: () => 10,
    combatants: [
      { id: "brenna", name: "Brenna", side: "party", build },
      {
        id: "husk",
        name: "Husk",
        side: "enemy",
        block: {
          health: 20,
          defense: 12,
          initiativeModifier: 1,
          checks: { [check!.id]: -30 },
          saves: { str: 3, dex: -2 },
          vulnerable: ["radiant"],
          immune: ["poison"],
          actions: [{ id: "claw", name: "Claw", budget: "action", toHit: 3, damage: { dice: "1d8" } }],
        },
      },
    ] as never,
  });
  wise.turn = wise.order.indexOf("brenna");
  const recall = rulesetTakeIdea(wise, "brenna", (actor, id) =>
    rulesetIdeaAction(definition, actor, { label: "Recall what husks fear", attacker: check!.id, learn: true }, id),
  )!;
  const said = rulesetCombatOptions(definition, wise, "brenna").find((one) => one.id === recall.id)!;
  assert.equal(said.tries?.learns, true);
  const step = applyRulesetCombatChoice(
    definition,
    wise,
    { actorId: "brenna", optionId: recall.id, targetIds: ["husk"] },
    () => 10,
  );
  const found = step.events.find((event) => event.type === "studied");
  assert.ok(found?.type === "studied");
  assert.deepEqual(
    [found.defense, found.vulnerable, found.immune, found.weakest],
    [12, ["radiant"], ["poison"], "dex"],
  );
}

// Snatching a thing away (a D&D playtest, 2026-12-27: a villain's spell book could not be taken): a weapon of theirs
// lies at the taker's feet and swings no more, anything else is told to the story, and the menu says what is rolled.
for (const [thing, down] of [
  ["his old longsword", 1],
  ["the spell book", 0],
] as const) {
  const taking = createRulesetEncounter({
    definition,
    seed: 4,
    roller: () => 10,
    combatants: [
      { id: "brenna", name: "Brenna", side: "party", build },
      {
        id: "guard",
        name: "Guard",
        side: "enemy",
        block: {
          health: 20,
          defense: 12,
          initiativeModifier: 1,
          checks: { [check!.id]: -30 },
          actions: [{ id: "sword", name: "Longsword", budget: "action", toHit: 3, damage: { dice: "1d8" } }],
        },
      },
    ] as never,
  });
  taking.turn = taking.order.indexOf("brenna");
  const grab = rulesetTakeIdea(taking, "brenna", (actor, id) =>
    rulesetIdeaAction(
      definition,
      actor,
      { label: "Snatch it", attacker: check!.id, defender: check!.id, take: thing },
      id,
    ),
  )!;
  assert.equal(grab.kind, "contest");
  const choice = rulesetCombatOptions(definition, taking, "brenna").find((one) => one.id === grab.id)!;
  assert.deepEqual(choice.tries, { rolls: check!.label, against: check!.label, snatches: thing });
  const step = applyRulesetCombatChoice(
    definition,
    taking,
    { actorId: "brenna", optionId: grab.id, targetIds: ["guard"] },
    () => 10,
  );
  const event = step.events.find((one) => one.type === "takenAway");
  assert.ok(event, JSON.stringify(step.events));
  assert.equal(step.state.combatants.find((one) => one.id === "guard")!.dropped?.length ?? 0, down);
  assert.deepEqual(rulesetEncounterSummary(definition, step.state).snatched, [
    { by: "Brenna", from: "Guard", thing: down ? "Longsword" : thing },
  ]);
}
assert.equal(
  rulesetIdeaAction(definition, unchecked, { label: "Snatch it", take: "the key" }, `${RULESET_IDEA_ID}1`)!.damage,
  undefined,
  "without checks it is a blow that takes the thing and hurts nobody",
);

// Help for a friend: only who needs it is offered, and only what helps them is made.
const aided = createRulesetEncounter({
  definition,
  seed: 4,
  roller: () => 10,
  combatants: [
    { id: "brenna", name: "Brenna", side: "party", build },
    { id: "tam", name: "Tam", side: "party", build },
    { id: "guard", name: "Guard", side: "enemy", build },
  ],
});
const helper = aided.combatants.find((one) => one.id === "brenna")!;
const tam = aided.combatants.find((one) => one.id === "tam")!;
assert.deepEqual(rulesetIdeaParts(definition, helper, aided).friends, []);
tam.dying = true;
tam.tracked.push({ condition: "prone" } as never);
assert.deepEqual(rulesetIdeaParts(definition, helper, aided).friends, [
  { name: "Tam", dying: true, conditions: ["prone"] },
]);
const bind = rulesetIdeaAction(definition, helper, { label: "Bind the wound", help: "steady" }, "idea:1")!;
assert.deepEqual([bind.targets.side, bind.stabilizes ?? bind.contest?.stabilizes], ["ally", true]);
const lift = rulesetIdeaAction(definition, helper, { label: "Pull Tam up", help: "prone" }, "idea:1")!;
assert.deepEqual(lift.ends, { conditions: ["prone"], count: 1 });
assert.equal(rulesetIdeaAction(definition, helper, { label: "Raise the dead", help: "dead" }, "idea:1"), null);

// Scaring a foe off is a check won, and only of one that could run: never a fresh soldier.
assert.equal(makes({ label: "Roar", attacker: check!.id, defender: check!.id, scare: true })!.contest!.routs, true);
const beasts = createRulesetEncounter({
  definition,
  seed: 4,
  roller: () => 10,
  combatants: [
    { id: "brenna", name: "Brenna", side: "party", build },
    ...(["bear", "soldier"] as const).map((id) => ({
      id,
      name: id,
      side: "enemy" as const,
      block: {
        health: 20,
        defense: 12,
        initiativeModifier: 1,
        mind: id === "bear" ? "instinct" : "tactical",
        actions: [],
      },
    })),
  ] as never,
});
const foe = (id: string) => beasts.combatants.find((one) => one.id === id)!;
assert.equal(rulesetCanBeScared(definition, beasts, foe("bear")), true);
assert.equal(rulesetCanBeScared(definition, beasts, foe("soldier")), false);
assert.equal(rulesetCanBeScared(definition, beasts, foe("brenna")), false);
foe("soldier").health!.value = 5;
assert.equal(rulesetCanBeScared(definition, beasts, foe("soldier")), true, "badly hurt");
foe("soldier").steadfast = true;
assert.equal(rulesetCanBeScared(definition, beasts, foe("soldier")), false, "a boss stays");

// Through the fight's own route: words go in, a choice comes back, and nobody has acted.
const store = makeTempStore("ruleset-idea");
try {
  const { default: Fastify } = await import("../../../../packages/server/node_modules/fastify/fastify.js");
  const { getDB } = await import("../../../../packages/server/src/db/connection.js");
  const { createChatsStorage } = await import("../../../../packages/server/src/services/storage/chats.storage.js");
  const { createGameRulesetsStorage } =
    await import("../../../../packages/server/src/services/storage/game-rulesets.storage.js");
  const { combatDirectorRoutes } = await import("../../../../packages/server/src/routes/combat-director.routes.js");
  const { buildCombatIdeaPrompt } =
    await import("../../../../packages/server/src/services/game/combat-idea.service.js");
  const db = await getDB();
  const app = Fastify();
  app.decorate("db", db);
  let answer: Record<string, unknown> = {};
  let prompt = "";
  await app.register(combatDirectorRoutes, {
    prefix: "/combat",
    askIdea: async (_db, _chat, rules, state, words) => {
      prompt = buildCombatIdeaPrompt(rules, state, words, "A table stands by the fire.")[1]!.content;
      return answer;
    },
  });
  const id = "local/5e-idea";
  await createGameRulesetsStorage(db).put({
    rulesetId: id,
    version: definition.version,
    sourceKind: "local",
    definition: JSON.stringify(document),
  });
  const chats = createChatsStorage(db);
  const chat = await chats.create({ name: "Idea", mode: "game", characterIds: [] });
  const anchor = await chats.createMessage({ chatId: chat.id, role: "assistant", content: "[state: combat]" });
  await chats.patchMetadata(chat.id, {
    gameSetupConfig: { combatDirector: true, difficulty: "Normal" },
    gameRuleset: { id, version: definition.version, packageId: null, options: {} },
    gameCharacterCards: [{ name: "Brenna", rulesetSheet: { v: 1, build } }],
  });
  const unit = (name: string, side: string, speed: number) => ({
    id: name.toLowerCase(),
    name,
    side,
    hp: 30,
    maxHp: 30,
    attack: 8,
    defense: 6,
    speed,
    level: 3,
    skills: [],
  });
  const post = (url: string, payload: unknown) => app.inject({ method: "POST", url, payload } as never);
  const started = await post("/combat/start", {
    chatId: chat.id,
    anchor: anchor.id,
    style: "ruleset",
    party: [unit("Brenna", "player", 9)],
    enemies: [unit("Guard", "enemy", 1)],
  });
  assert.equal(started.statusCode, 200, started.body);
  let s = started.json().session as DirectedCombatView;
  let count = 0;
  const send = (command: unknown) =>
    post("/combat/command", {
      chatId: chat.id,
      anchor: anchor.id,
      id: s.id,
      instanceId: s.instanceId,
      revision: s.revision,
      requestId: `r${++count}`,
      command,
    });
  for (let at = 0; at < 12 && s.ruleset!.actorId !== "brenna"; at++)
    s = (await send({ type: "continue" })).json().session;
  assert.equal(s.ruleset!.actorId, "brenna");
  const before = { revision: s.revision, events: s.ruleset!.events?.length };
  const idea = { type: "idea", unitId: "brenna", words: "I kick the table into the guard's legs" };
  answer = { no: "There is no table here." };
  const refused = await send(idea);
  assert.equal(refused.statusCode, 400);
  assert.deepEqual(refused.json(), { error: "There is no table here.", code: "ruleset_combat_idea" });
  answer = { label: "Nothing at all" };
  assert.equal((await send(idea)).json().code, "ruleset_combat_idea_failed");
  assert.equal((await send({ ...idea, unitId: "guard" })).json().code, "ruleset_combat_idea_cannot_act");
  answer = { label: "Kick the table", attacker: check!.id, defender: check!.id, condition: "prone" };
  const taken = await send(idea);
  assert.equal(taken.statusCode, 200, taken.body);
  s = taken.json().session;
  const option = s.ruleset!.options!.find((one) => one.id.startsWith(RULESET_IDEA_ID))!;
  assert.equal(option.label, "Kick the table");
  assert.ok(option.forecast?.hitChance, "with its odds");
  assert.equal(s.ruleset!.actorId, "brenna", "still their turn");
  assert.equal(s.ruleset!.events?.length, before.events, "nothing has happened yet");
  assert.match(prompt, /kick the table into the guard's legs/u);
  assert.ok(JSON.parse(prompt).menu.length > 0, "with what is on the menu anyway");
  assert.ok(!prompt.includes('"seed"'));
  const done = await send({ type: "ruleset", optionId: option.id, targetIds: [option.targetIds[0]] });
  assert.equal(done.statusCode, 200, done.body);
  s = done.json().session;
  assert.ok(JSON.stringify(s.ruleset!.events).includes("Kick the table"), "played like any other action");
  assert.ok(
    !(s.ruleset!.options ?? []).some((one) => one.id === option.id && one.left !== 0 && one.ready !== undefined),
  );
  await app.close();
} finally {
  await store.remove();
}
console.log("ruleset combat idea: ok");
