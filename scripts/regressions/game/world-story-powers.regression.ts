// The setup's own factions become groups of the world, and its word on war the brief's: a hidden feud can be fought,
// helped and kept from a player who knows nothing of it (Sonnet supernatural playtest, 2026-12-25).
import assert from "node:assert/strict";
import {
  applyWorldTags,
  compileGameWorld,
  parseWorldKit,
  readWorldLedger,
  worldBriefSchema,
  worldGroupsUnknown,
  worldHomeLine,
  worldJournal,
  worldPresent,
  worldWarNow,
  WORLD_GENERATOR_VERSION,
  WORLD_STARTER_KITS,
  type GameWorld,
} from "../../../packages/shared/src/index.js";
import { briefWithStoryPowers, setupSecretsKept } from "../../../packages/server/src/services/game/story-powers.js";

const parsed = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.id === "modern_supernatural")!);
assert.ok(parsed.ok);
const { kit } = parsed;
const input = {
  seed: 5,
  generatorVersion: WORLD_GENERATOR_VERSION,
  grounding: "expand" as const,
  brief: worldBriefSchema.parse({ briefVersion: 1, premise: "A city.", places: [], placeNames: [] }),
  kit,
};
const game = { ...input, world: compileGameWorld(input) } as GameWorld;
const seat = game.world.places.find((place) => place.id === game.world.startId)!.name;

const factions = [
  { name: "Court of Saint Agathe", goal: "Keep the waterfront", hidden: true },
  { name: "Greywater Pack", goal: "Protect their families", kind: "pack", hidden: true },
  { name: "Nobody in Particular", goal: "Be left alone" },
];
const war = { chance: "coming", sides: ["Court of Saint Agathe", "Greywater Pack"], over: "the truce", hidden: true };
const brief = briefWithStoryPowers(game, { factions, war, seat });
assert.deepEqual(
  brief.groups.map((group) => [group.name, group.kind, group.rivals]),
  [
    ["Court of Saint Agathe", "court_of_the_night", ["Greywater Pack"]],
    ["Greywater Pack", "pack", ["Court of Saint Agathe"]],
  ],
  "a faction of no kind the setting has stays the story's alone",
);
assert.ok(worldBriefSchema.safeParse(brief).success);
assert.equal(briefWithStoryPowers(game, {}), game.brief);
assert.equal(briefWithStoryPowers({ kit, brief }, { war: { chance: "never" } }).war?.chance, "coming");

const feud: GameWorld = { ...game, world: { ...game.world }, brief };
const at = (replies: string[]) => worldPresent(feud, readWorldLedger(replies));
const season = Array.from({ length: 12 }, () => '[world: days="7" result="ok"]');
const present = at(season);
assert.equal(worldWarNow(present)?.mode ?? present.wars?.[0]?.mode, "hidden");
assert.deepEqual(worldGroupsUnknown(feud, present), ["Court of Saint Agathe", "Greywater Pack"]);
assert.doesNotMatch(JSON.stringify(worldJournal(feud, present, { name: seat })), /Agathe|Greywater/u);

// A deed for one of them counts, and from then on the party knows of it.
const deed = applyWorldTags(
  '[world: deed="help" group="Court of Saint Agathe" note="a hearing under their roof"]',
  feud,
  [],
);
assert.match(JSON.stringify(deed), /result=\\"ok\\"/u);
const known = at([`[world: deed="help" group="Court of Saint Agathe" note="a hearing" result="ok"]`]);
assert.deepEqual(worldGroupsUnknown(feud, known), ["Greywater Pack"]);

// Two sides only the setting speaks of can still be at war; a city's slice of life has none.
const spoken: GameWorld = {
  ...game,
  // the present is kept by world
  world: { ...game.world },
  brief: { ...game.brief, war: { chance: "open", sides: ["The Pale Host", "The Ash Choir"] } },
};
assert.deepEqual(worldPresent(spoken, readWorldLedger(season)).wars?.[0]?.sides, ["The Pale Host", "The Ash Choir"]);

// A home rented since before the game is rented, not owned.
const [flat] =
  at([`[world: place="${seat}" owned="a small rented flat on Marrow Lane" owner="Elias" how="start" result="ok"]`])
    .homes ?? [];
assert.deepEqual([flat?.how, flat?.since], ["rented", "start"]);
const [room] =
  at([
    `[world: place="${seat}" owned="a top-floor flat" owner="Noor" how="start" price="190 dollars a month" result="ok"]`,
  ]).homes ?? [];
assert.equal(worldHomeLine(room!), "Noor rents a top-floor flat for 190 dollars a month");
const [house] =
  at([`[world: place="${seat}" owned="a house on Bell Street" owner="Noor" how="start" result="ok"]`]).homes ?? [];
assert.equal(house?.how, "start");

// What the player reads before the first turn gives no hidden side away.
{
  const cards = [{ name: "Sam", shortDescription: "A night barman. A delivery pulls him into the town's hidden war." }];
  const widgets = [
    { id: "feud_clock", label: "Feud Tension" },
    { id: "rent", label: "Rent money" },
  ];
  const secret = { factions: [{ name: "The Greywater Pack", goal: "", hidden: true }], clocks: [] };
  const kept = setupSecretsKept({ cards, widgets }, secret);
  assert.deepEqual(kept.cards[0]?.shortDescription, "A night barman.");
  assert.deepEqual(
    kept.widgets.map((each) => each.id),
    ["rent"],
  );
  assert.deepEqual(setupSecretsKept({ cards, widgets }, { factions: [] }).widgets, widgets, "nothing hidden");
}

console.log("world-story-powers regression passed");
