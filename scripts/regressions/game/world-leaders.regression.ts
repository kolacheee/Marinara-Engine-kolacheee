/**
 * The setting's own leaders and keepers, in every setting (the owner, 2027-01-02: lorebooks that list the leaders of
 * kingdoms and the like, and other posts such as the pastor of the church or the owner of the tavern).
 *
 *   - Every kit has a kind of group for a house of worship and one for an inn or tavern, so the lore's church and
 *     tavern are never left out of the world.
 *   - A group the setting gives a leader is led by them in the world's past and present; the world never makes up
 *     another in their place, and nobody steps down on their own in play.
 *   - The people the setting names live in the group's seat (a realm's in its capital) with the work the group gives
 *     them; a church or tavern's people work in a house of its name in the town, furnished as what it is.
 *   - They look as the setting describes them, to the Game Master and in 3D.
 *   - The Game Master hears the leader and named members.
 */
import assert from "node:assert/strict";

import {
  WORLD_STARTER_KITS,
  checkWorldBrief,
  compileGameWorld,
  parseWorldKit,
  worldCast,
  worldGroupHouse,
  worldHistory,
  worldOverviewPromptText,
  worldPersonSheet,
  worldPresent,
  worldRoleHinted,
  worldToldPersonNamed,
  worldTown,
  type GameWorld,
} from "../../../packages/shared/src/index.js";

const RULER = "Queen Maren Ostrava";
const COUNSEL = "Lord Tobin Vael";
const PASTOR = "Father Aldo Brenn";
const OWNER = "Old Meg Harlan";
const HAND = "Pip Sorrel";

// Titles and the lore's words say what a named member does.
for (const [name, look, role] of [
  ["Dr. Hong", "a virologist hunting a cure", "scientist"],
  ["Dr. Hong", undefined, "doctor"],
  ["CPT Andrés Hartley", undefined, "captain"],
  ["Sgt. Ruiz", "a former marine", "sergeant"],
  ["Jo Park", "keeps the trucks running as the group's mechanic", "mechanic"],
  ["General Store Sam", undefined, undefined],
  ["Mara", "quiet, keeps to herself", undefined],
] as const)
  assert.equal(worldRoleHinted(name, look), role, `${name}: hinted role`);

let kits = 0;
for (const input of WORLD_STARTER_KITS) {
  const parsed = parseWorldKit(input);
  assert.ok(parsed.ok, input.id);
  const kit = parsed.kit;
  const what = kit.id;
  const worship = kit.groupKinds.find((kind) => worldGroupHouse({ name: "", kind: kind.id }) === "worship");
  const drink = kit.groupKinds.find((kind) => worldGroupHouse({ name: "", kind: kind.id }) === "drink");
  assert.ok(worship, `${what}: a kind of group for a church or temple (${kit.groupKinds.map((k) => k.id).join(", ")})`);
  assert.ok(drink, `${what}: a kind of group for an inn or tavern (${kit.groupKinds.map((k) => k.id).join(", ")})`);
  const power = kit.groupKinds.find((kind) => !worldGroupHouse({ name: "", kind: kind.id }))!;
  const settlements = kit.layers.find((layer) => layer.settlements)!;
  const top = kit.layers[0]!;
  assert.notEqual(top.id, settlements.id, `${what}: a land above its settlements`);
  const biggest = kit.sizes.at(-1)!.id;
  const checked = checkWorldBrief(kit, {
    briefVersion: 1,
    premise: "x",
    places: [
      { name: "Aldmark", layer: top.id, tags: [] },
      { name: "Ashby", layer: settlements.id, parent: "Aldmark", size: biggest, tags: [] },
      {
        name: "Wending",
        layer: settlements.id,
        parent: "Aldmark",
        size: kit.sizes[Math.min(2, kit.sizes.length - 1)]!.id,
        tags: [],
      },
      { name: "Calder", layer: settlements.id, parent: "Aldmark", tags: [] },
    ],
    groups: [
      {
        name: "The Crown of Aldmark",
        kind: power.id,
        seat: "Aldmark",
        note: "rules the land",
        leader: RULER,
        members: [COUNSEL],
      },
      {
        name: "St. Brigid's",
        kind: worship.id,
        seat: "Wending",
        leader: PASTOR,
        looks: [{ name: PASTOR, look: "a tall, thin young man with red hair and freckles" }],
      },
      {
        name: "The Rusty Anchor",
        kind: drink.id,
        seat: "Wending",
        leader: OWNER,
        members: [HAND],
        looks: [
          { name: OWNER, look: "a stout grey-haired woman in her sixties with an eyepatch" },
          { name: HAND, look: "a skinny lad, the tavern's cook" },
        ],
      },
    ],
    placeNames: [
      {
        culture: kit.cultures[0]!.id,
        names: ["Ashby", "Wending", "Calder", "Ravel", "Brennock", "Sallow", "Dunmere", "Orrin", "Tamsk", "Vell"],
      },
    ],
  });
  assert.ok(checked.ok, `${what}: ${JSON.stringify(!checked.ok && checked)}`);
  assert.equal(checked.brief.groups.length, 3, `${what}: the lore's three groups are kept`);
  const inputs = { kit, seed: 101, grounding: "expand" as const, brief: checked.brief, generatorVersion: 9 };
  const world = { ...inputs, world: compileGameWorld(inputs) } as GameWorld;
  const place = (name: string) => world.world.places.find((each) => each.name === name)!;

  // Leaders as told, in the past and after two years of play.
  const history = worldHistory(world);
  assert.equal(history.leaders["The Crown of Aldmark"]?.name, RULER, `${what}: the realm's ruler is the lore's`);
  assert.equal(history.leaders["St. Brigid's"]?.name, PASTOR, `${what}: the church's priest is the lore's`);
  assert.equal(history.leaders["The Rusty Anchor"]?.name, OWNER, `${what}: the tavern's owner is the lore's`);
  const ledger = [{ at: "Calder" }, ...Array.from({ length: 26 }, () => ({ days: "28" }))] as unknown as Parameters<
    typeof worldPresent
  >[1];
  const present = worldPresent(world, ledger);
  for (const [group, leader] of [
    ["The Crown of Aldmark", RULER],
    ["St. Brigid's", PASTOR],
    ["The Rusty Anchor", OWNER],
  ])
    assert.equal(present.leaders[group]?.name, leader, `${what}: ${leader} still leads ${group} after two years`);

  // The people: the ruler and counsel in the capital, the pastor, owner and hand in Wending.
  const capital = worldCast(world, place("Ashby").id);
  const ruler = capital.find((each) => each.name === RULER);
  assert.ok(ruler, `${what}: ${RULER} lives in the capital`);
  assert.equal(ruler.group, "The Crown of Aldmark");
  assert.equal(ruler.sex, "woman", `${what}: a queen is a woman`);
  assert.ok(
    capital.some((each) => each.name === COUNSEL && each.group === "The Crown of Aldmark"),
    `${what}: ${COUNSEL} lives in the capital`,
  );
  const town = worldCast(world, place("Wending").id);
  const pastor = town.find((each) => each.name === PASTOR);
  const owner = town.find((each) => each.name === OWNER);
  assert.ok(
    pastor && owner && town.some((each) => each.name === HAND),
    `${what}: the church's and tavern's people live in Wending`,
  );
  assert.equal(pastor.sex, "man", `${what}: a father is a man`);
  // As the setting describes them: their looks told in place of drawn ones, and what they say of sex and age.
  assert.equal(owner.look, "a stout grey-haired woman in her sixties with an eyepatch", `${what}: the owner's looks`);
  assert.equal(owner.sex, "woman", `${what}: the owner is told as a woman`);
  assert.equal(owner.age, "old", `${what}: a woman in her sixties is old`);
  assert.ok(worldPersonSheet(kit, owner).includes("eyepatch"), `${what}: the Game Master hears her looks`);
  assert.ok(!worldPersonSheet(kit, owner).includes(owner.hair), `${what}: no drawn hair beside told looks`);
  assert.equal(worldToldPersonNamed(world, OWNER)?.id, owner.id, `${what}: she is found by name`);
  assert.equal(worldToldPersonNamed(world, PASTOR)?.look, "a tall, thin young man with red hair and freckles");
  assert.equal(new Set(town.map((each) => each.name)).size, town.length, `${what}: nobody drawn shares their names`);
  for (const drawn of [...town, ...capital].filter(
    (each) => ![RULER, COUNSEL, PASTOR, OWNER, HAND].includes(each.name),
  ))
    assert.ok(
      !/^(?:Maren|Tobin|Aldo|Meg|Pip)\b/.test(drawn.name.replace(/^\S+\s/, "")),
      `${what}: ${drawn.name} shares a told first name`,
    );
  // What the lore hints they do (the owner, 2027-01-02: "Dr. Hong" plays a scientist).
  assert.equal(town.find((each) => each.name === HAND)?.role, "cook at The Rusty Anchor", `${what}: the hand cooks`);
  assert.equal(capital.find((each) => each.name === COUNSEL)?.role, "member of The Crown of Aldmark");
  console.log(`${what}: ${ruler.role} / ${pastor.role} / ${owner.role}`);

  // Their houses in the town.
  const laid = worldTown(world, place("Wending").id);
  assert.ok(laid, `${what}: Wending has a town`);
  const church = laid.buildings.find((each) => each.name === "St. Brigid's");
  const tavern = laid.buildings.find((each) => each.name === "The Rusty Anchor");
  assert.ok(church?.people.includes(pastor.id), `${what}: the pastor works in St. Brigid's`);
  assert.ok(tavern?.people.includes(owner.id), `${what}: the owner works in The Rusty Anchor`);
  assert.equal(church.use, "worship", `${what}: St. Brigid's is furnished as a church`);
  assert.ok(
    tavern.use && /tavern|inn|cafe|restaurant/.test(tavern.use),
    `${what}: The Rusty Anchor is furnished as ${tavern.use}`,
  );

  // What the Game Master hears.
  const overview = worldOverviewPromptText(world);
  assert.ok(
    overview.includes(`led by ${RULER}`) && overview.includes(COUNSEL),
    `${what}: the overview tells the ruler and counsel`,
  );
  assert.ok(
    overview.includes(`led by ${PASTOR}`) && overview.includes(`led by ${OWNER}`),
    `${what}: the overview tells the keepers`,
  );
  kits++;
}
console.log(`world-leaders: ok (${kits} kits)`);
