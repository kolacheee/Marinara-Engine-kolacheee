// The fight is the one the story told: the names of `[foes: ...]`, and who a `[map: ...]` tag says is in a place.
import assert from "node:assert/strict";
import {
  dungeonPlaceSaid,
  dungeonSiteFor,
  toldBeside,
  toldFoeSpokenOf,
  readGameDungeonTags,
  readToldFoes,
  toldFoeCreature,
  toldAbsent,
  toldFoeEnemies,
  toldFoeLine,
  toldFoesAre,
} from "../../../packages/shared/src/index.js";
import {
  dungeonFightAsTold,
  dungeonFightEndPatch,
  dungeonHeldHere,
  dungeonSiteHere,
} from "../../../packages/server/src/services/game/dungeon-spawns.service.js";
import { marinaraBriefsAsTold } from "../../../packages/server/src/services/game/cya-marinara.service.js";
import { standingMessages } from "../../../packages/server/src/services/game/checkpoint.service.js";
import { gameDungeonSiteMap } from "../../../packages/shared/src/index.js";

// The tag, as a Game Master writes it.
assert.deepEqual(readToldFoes("They charge.\n[foes: 3 raiders; Vance the Red; two salted dead]\n[state: combat]"), [
  { name: "raiders", count: 3 },
  { name: "Vance the Red" },
  { name: "salted dead", count: 2 },
]);
assert.deepEqual(readToldFoes("[foes: 2x wolves, the wight]"), [{ name: "wolves", count: 2 }, { name: "wight" }]);
assert.deepEqual(readToldFoes("[foes: 40 rats]"), [{ name: "rats", count: 8 }], "never more than a fight holds");
assert.deepEqual(
  readToldFoes("[foes: 10 Toller spearman; 6 Toller archer]").map((one) => one.count),
  [5, 3],
  "some of every kind",
);
assert.deepEqual(readToldFoes("[foes: 2 robbers; place= indoors in a dark pumphouse]"), [
  { name: "robbers", count: 2 },
]);
assert.deepEqual(readToldFoes("[foes: ]"), []);
assert.deepEqual(readToldFoes("[foes: 3 raiders"), [], "a tag left open");
assert.equal(toldFoeLine(readToldFoes("[foes: 3 raiders; a wight]")), "3 × raiders, wight");

// The setup's enemies, held to it: no necromancer nobody told of, and none left out.
const raider = { id: "e1", name: "Salt Raider", creature: "Bandit", hp: 9 };
const enemies = toldFoeEnemies(readToldFoes("[foes: 3 raiders; Vance the Red]"), [
  raider,
  { id: "e2", name: "Vance the Red", creature: "Bandit Captain" },
  { id: "e3", name: "Morwen", creature: "Necromancer" },
]);
assert.deepEqual(
  enemies.map((one) => [one.name, one.creature]),
  [
    ["Salt Raider", "Bandit"],
    ["raider A", "Bandit"],
    ["raider B", "Bandit"],
    ["Vance the Red", "Bandit Captain"],
  ],
);
assert.equal(new Set(enemies.map((one) => one.id).filter(Boolean)).size, 2, "no id twice");
assert.equal(toldFoeEnemies([], [raider]).length, 1, "nobody named: as written");
// Its whole health, where the story gives it in numbers; what is left of it is something else.
const hulk = toldFoeEnemies(readToldFoes("[foes: Sludge Hulk (Strength 6, Brawl 4, Health 12, armor 2)]"), [
  { name: "Sludge Hulk", creature: "Greater Bane" },
]);
assert.equal(hulk[0]!.toldHealth, 12);
assert.equal(toldFoeEnemies(readToldFoes("[foes: Bandit (3 of 7 health left)]"), [raider])[0]!.toldHealth, undefined);
assert.equal(toldFoeEnemies(readToldFoes("[foes: Bandit (11 HP, club)]"), [raider])[0]!.toldHealth, 11);
// As many as the story told also in Choose Your Action, each with an id of its own.
const dogs = marinaraBriefsAsTold(readToldFoes("[foes: 2 feral dogs]"), [
  { id: "foe1", name: "Feral dog", marinara: { family: { familyId: "wolf" } } },
] as never);
assert.deepEqual(
  dogs.map((one) => [one.id, one.marinara?.family?.familyId]),
  [
    ["foe1", "wolf"],
    ["foe2", "wolf"],
  ],
);
// What a loaded save took back is told to nobody again.
assert.deepEqual(
  standingMessages([
    { id: "a", extra: {} },
    { id: "b", extra: JSON.stringify({ undoneByCheckpoint: { by: "save" } }) },
  ]).map((one) => one.id),
  ["a"],
);
// Who the page says cannot be in it, by the whole name or the first.
const absent = toldAbsent("He is still in the trunk. [foes: Vance][absent: Marcus Vale; rosa]\n[state: combat]");
assert.deepEqual(["Marcus", "Marcus Vale", "Rosa", "Rosalind", "Vance"].map(absent), [true, true, true, false, false]);
assert.equal(toldAbsent(undefined)("Marcus"), false);
assert.equal(toldAbsent("[absent: Marcus] They ride on. [absent: Pellin]")("Pellin Ardwick"), true, "each tag counts");
// Two of a kind told apart are the two written, with nobody added.
const ghouls = toldFoeEnemies(readToldFoes("[foes: Thick-necked ghoul with a tire iron; Bald ghoul]"), [
  { id: "g1", name: "Bald ghoul", creature: "Ghoul" },
  { id: "g2", name: "Ghoul enforcer", creature: "Ghoul" },
]);
assert.deepEqual(ghouls.map((one) => one.id).sort(), ["g1", "g2"]);

// What a name means among a bestiary's creatures.
const list = ["Bandit", "Bandit Captain", "Skeleton", "Zombie", "Wight", "Wolf"].map((label) => ({ label }));
const means = (name: string) => toldFoeCreature(name, list)?.label;
assert.equal(means("wolves"), "Wolf");
assert.equal(means("the salt wight"), "Wight");
assert.equal(means("raiders"), "Bandit");
assert.match(means("salted dead")!, /Skeleton|Zombie/u);
assert.equal(means("the clockwork"), undefined);
assert.ok(toldFoesAre([{ name: "wolves" }], "3 × Wolf"));
assert.ok(!toldFoesAre([{ name: "wolves" }, { name: "raiders" }], "3 × Wolf"));

// Who is in a place, said as it opens.
assert.deepEqual(
  readGameDungeonTags('[map: kind="dungeon" name="Salt Crypt" foes="raiders, salted dead" boss="Vance"]'),
  [{ name: "Salt Crypt", kind: "dungeon", set: undefined, foes: "raiders, salted dead", boss: "Vance" }],
);
assert.ok(!("foes" in readGameDungeonTags('[map: kind="dungeon" name="Salt Crypt"]')[0]!));
const site = (holder?: string) =>
  dungeonSiteFor({
    setId: "crypt",
    name: "Salt Crypt",
    setting: "high_fantasy",
    band: { low: 4, high: 8 },
    seed: 5,
    ...(holder ? { holder } : {}),
  })!;
assert.equal(site("cutpurse").holder, "cutpurse");
assert.equal(site("no-such-family").holder, site().holder);

// A Classic game, before the Game Master's next page: the site is not kept yet.
{
  const map = gameDungeonSiteMap({ setId: "crypt", name: "Salt Crypt", siteSeed: 5, id: "m1" })!;
  const setup = { marinaraClasses: true, genre: "fantasy", setting: "high fantasy" };
  const meta: Record<string, unknown> = { gameDungeonMap: map, gameSetupConfig: setup };
  const here = dungeonSiteHere({ meta, setup, world: null })!;
  assert.ok(here?.fresh);
  const area = here.areas.find((one) => one.foes.length)!;
  const room = map.rooms[area.area - 1]!;
  const inRoom = { ...map, at: { x: room.x + Math.floor(room.w / 2), y: room.y + Math.floor(room.h / 2) } };
  meta.gameDungeonMap = inRoom;
  const held = dungeonHeldHere({ meta, setup, world: null })!;
  assert.ok(held?.area, "somebody holds the room");
  assert.deepEqual(dungeonFightAsTold(held, "[foes: 3 clockwork dancers] [state: combat]"), [
    { name: "clockwork dancers", count: 3 },
  ]);
  assert.deepEqual(dungeonFightAsTold(held, "They charge. [state: combat]"), [], "it never heard who holds the place");
  const kept = { ...held, area: { ...held.area!, site: { ...held.area!.site, fresh: false } } };
  assert.equal(dungeonFightAsTold(kept, "They charge. [state: combat]"), null, "told who holds it: they fight");
  assert.equal(
    dungeonFightAsTold({ ...held, met: true }, "[foes: 3 clockwork dancers]"),
    null,
    "they reached the party",
  );
  assert.deepEqual(dungeonFightAsTold(null, "[foes: a wight]"), [{ name: "wight", count: 1 }]);

  // Won, the room is cleared, though the site was new when the fight began.
  const began = { ...meta, gameDungeonFight: held.fight, gameDungeonSites: { [here.key]: held.area!.site.state } };
  const won = dungeonFightEndPatch(began, "victory") as { gameDungeonSites?: Record<string, { cleared: object }> };
  assert.ok(Object.keys(Object.values(won.gameDungeonSites ?? {})[0]?.cleared ?? {}).length, "the room is cleared");

  // The story's own holders, from the tag that opened it.
  const told = dungeonSiteHere({
    meta,
    setup,
    world: null,
    replies: ['[map: kind="dungeon" name="Salt Crypt" foes="bandits"]'],
  })!;
  assert.ok(told.state.holder, "a family of the bestiary is found for them");
  assert.equal(told.site.holder, told.state.holder);
}
// One foe named and then described is one; two names that share a word are two.
assert.deepEqual(readToldFoes("[foes: Bear; black bear raiding the bait carcasses]"), [{ name: "Bear" }]);
assert.equal(readToldFoes("[foes: guard; guard captain]").length, 2);
// Spoken of beside the place, with no tag naming them (three raiders told, a necromancer met).
{
  const page = "The Salt Crypt has a gatehouse. Three raiders hold it. The raiders came to the Salt Crypt at dusk.";
  assert.equal(toldFoeSpokenOf(toldBeside(page, dungeonPlaceSaid("The Salt Crypt")!)), "raider");
  assert.equal(toldFoeSpokenOf("The inn is warm. The priest nods. The priest smiles."), undefined);
  assert.equal(toldFoeSpokenOf("A wolf howls somewhere."), undefined, "in passing");
}
// Five told foes who share their company's name are five, each the one written for them (a Genesys game fought eight).
{
  const names = ["Officer", "Grapple Gunner", "Contractor", "Contractor", "Recovery Drone"].map((one) => ({
    name: `Herstel ${one}`,
  }));
  const told = "[foes: Herstel Officer; Herstel Grapple Gunner; 2 Herstel contractors; Herstel recovery drone]";
  const built = toldFoeEnemies(readToldFoes(told), names);
  assert.equal(built.length, 5);
  assert.deepEqual(new Set(built.map((one) => one.name)), new Set(names.map((one) => one.name)));
}
// Those told apart in a bracket are the ones counted before it (two ghouls were fought as three).
assert.deepEqual(readToldFoes("[foes: 2 van ghouls (Big ghoul with the plastic; Ghoul with the pin)]"), [
  { name: "Big ghoul with the plastic" },
  { name: "Ghoul with the pin" },
]);
assert.deepEqual(readToldFoes("[foes: 3 raiders (one with a bow, two with axes), a wolf]"), [
  { name: "raiders", count: 3 },
  { name: "wolf", count: 1 },
]);
assert.deepEqual(readToldFoes("[foes: Hunter (Bat); Hunter (Scarf)]"), [
  { name: "Hunter (Bat)" },
  { name: "Hunter (Scarf)" },
]);
// A name and what its bearer is are one foe, though parted by a comma like two.
const byComma = (list: string) => readToldFoes(`[foes: ${list}]`).map((foe) => foe.name);
assert.deepEqual(byComma("Old Teeth, Lupine in war form"), ["Old Teeth, Lupine in war form"]);
assert.deepEqual(byComma("Old Teeth, a werewolf, two ghouls"), ["Old Teeth, a werewolf", "ghouls"]);
assert.deepEqual(byComma("Earl Haskins, Jamal Petrov"), ["Earl Haskins", "Jamal Petrov"]);
assert.deepEqual(byComma("Vance the Red, 3 raiders"), ["Vance the Red", "raiders"]);
assert.deepEqual(byComma("Dire Wolf, goblin archer"), ["Dire Wolf", "goblin archer"]);
// The grown one, not the young one a bestiary happens to list first.
const lupines = [{ label: "Young Lupine" }, { label: "Lupine" }];
assert.equal(toldFoeCreature("Lupine in war form", lupines)?.label, "Lupine");
assert.equal(toldFoeCreature("a young Lupine", lupines)?.label, "Young Lupine");
// Told with bare hands, it brings no weapon of its kind.
const bare = toldFoeEnemies(readToldFoes("[foes: Davy (unarmed, bare fists and kicks); Vance the Red]"), [
  { id: "e1", name: "Davy" },
  { id: "e2", name: "Vance the Red" },
]);
assert.deepEqual(
  bare.map((one) => one.unarmed),
  [true, undefined],
);
assert.deepEqual(
  toldFoeEnemies(readToldFoes("[foes: Davy (armed with a knife)]"), [{ id: "e1", name: "Davy" }]).map(
    (one) => one.armed,
  ),
  ["a knife"],
);
assert.equal(readToldFoes("[foes: Sivrel, a human cutpurse armed with a knife]").length, 1, "a name and what they are");
assert.equal(
  toldFoeEnemies(readToldFoes("[foes: Sivrel, a human cutpurse armed with a knife]"), [
    { id: "e1", name: "Sivrel" },
  ])[0]!.armed,
  "a knife",
);
assert.equal(
  toldFoeEnemies(readToldFoes("[foes: Sivrel, a human cutpurse armed with a knife]"), [
    { id: "e1", name: "Sivrel, human cutpurse", creature: "bestiary/bandit" },
  ])[0]!.name,
  "Sivrel",
);
assert.equal(readToldFoes("[foes: Wolf, a guard]").length, 2);
assert.equal(readToldFoes("[foes: 1 weak, inexperienced pirate scout armed with a shock baton]").length, 1);
assert.equal(readToldFoes("[foes: 2 hooded guards, wolf]").length, 2);
assert.equal(readToldFoes("[foes: Risen Pilgrim, a level 0 zombie]").length, 1);
assert.equal(readToldFoes("[foes: Brask; 2 robbers; indoors in a dark pumphouse with an iron cover]").length, 2);
assert.equal(
  readToldFoes("[foes: Grey Coat, baton-wielding collector; second collector]").length,
  2,
  "and the one beside",
);
assert.deepEqual(
  readToldFoes("[foes: 3 outlaws (cutpurse, standard, level 2)]").map((foe) => foe.count),
  [3],
  "three alike, as the Engine lists them",
);
console.log("told foes: ok");
