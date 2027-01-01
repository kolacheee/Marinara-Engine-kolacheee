// A part of a world the model writes for its maker: what it wrote is checked against the world with the maker's own
// changes, and comes back as entries that can be added as they stand.
import assert from "node:assert/strict";
import {
  WORLD_STARTER_KITS,
  checkStoryScript,
  checkWorldBrief,
  compileGameWorld,
  parseWorldKit,
  worldCast,
  worldEditIssues,
  worldEditsSchema,
  worldPlaceReach,
  worldTerrainEntries,
  type GameWorld,
  type WorldEdits,
} from "../../../packages/shared/src/index.js";
import {
  buildWorldPartPrompt,
  readWrittenWorldPart,
  worldPartDraft,
  type WorldPart,
} from "../../../packages/server/src/services/game/world-part-writer.js";

const read = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.id === "high_fantasy"));
assert.ok(read.ok);
const { kit } = read;
const brief = checkWorldBrief(kit, { briefVersion: 1, premise: kit.summary, places: [], placeNames: [], events: [] });
assert.ok(brief.ok);
const make = (edits?: WorldEdits): GameWorld => {
  const inputs = { kit, seed: 21, grounding: "expand" as const, brief: brief.brief, ...(edits ? { edits } : {}) };
  return { ...inputs, world: compileGameWorld(inputs) };
};
const plain = make();
const home = plain.world.places.find((place) => place.id === plain.world.startId)!;
const depth = kit.layers.findIndex((each) => each.settlements);
const inner = kit.layers[depth + 1]!.id;

// The maker's own unsaved changes are the world it writes into.
const mine = worldEditsSchema.parse({
  editsVersion: 1,
  addedPeople: [{ id: `${home.id}-e1`, placeId: home.id, name: "Wren Harrow", role: "ferryman" }],
});
const draft = worldPartDraft(plain, mine, null);
assert.ok(draft.ok);
const ask = (part: WorldPart, data: unknown, place?: string) =>
  readWrittenWorldPart(
    { part, ask: "anything", game: draft.game, story: draft.story, ...(place ? { place } : {}) },
    data,
  );
const prompt = buildWorldPartPrompt({ part: "people", ask: "a rival for Wren", game: draft.game, story: null });
assert.ok(prompt.user.includes(`${home.id}-e1: Wren Harrow, ferryman`), "it is told who is there");
assert.ok(prompt.user.includes(`${home.id}: ${home.name}`));

// People: ids go on from the maker's, empty fields fall away.
const people = ask("people", {
  people: [{ place: home.id, name: "Odo Marl", role: "bargee", sex: "man", secret: "He sank it.", leads: "" }],
});
assert.ok(people.ok && "people" in people.value);
assert.deepEqual(people.value.people, [
  { id: `${home.id}-e2`, placeId: home.id, name: "Odo Marl", role: "bargee", sex: "man", secret: "He sank it." },
]);
const nowhere = ask("people", { people: [{ place: "zz9", name: "Odo Marl" }] });
assert.ok(!nowhere.ok && /no place "zz9"/.test(nowhere.issues.join(" ")));

// A whole world's description may speak of nobody; an ask for people may not come back empty.
const described = { part: "people" as const, ask: "A quiet river country.", game: plain, story: null };
assert.ok(readWrittenWorldPart({ ...described, described: true }, { people: [] }).ok);
assert.ok(!readWrittenWorldPart(described, { people: [] }).ok);
assert.match(buildWorldPartPrompt({ ...described, described: true }).system, /Make nobody else/);

// Places: a village off to the east stands on land of its own, an inn inside its settlement.
const places = ask("places", {
  places: [
    { name: "Marlwick", layer: kit.layers[depth]!.id, near: home.id, direction: "east", far: "day" },
    { name: "The Drowned Lantern", layer: inner, near: home.id, far: "in", note: "An inn." },
  ],
});
assert.ok(places.ok && "places" in places.value, JSON.stringify(places));
const [village, inn] = places.value.places;
assert.equal(village!.parentId, home.parentId ?? undefined);
assert.ok(village!.at.x > home.at.x || home.at.x > plain.world.width - 6, "it stands to the east");
const { world } = plain;
const ground = world.terrain[parseInt(world.ground[village!.at.y * world.width + village!.at.x]!, 36)];
assert.equal(worldTerrainEntries(kit).find((entry) => entry.id === ground)?.kind ?? "open", "open");
assert.deepEqual(inn!.at, home.at);
assert.equal(inn!.parentId, home.id);
assert.deepEqual(worldEditIssues(plain, { ...mine, added: places.value.places }), []);

// Out in the land means out of every settlement's own ground, where the overworld would not show it.
const cave = ask("places", {
  places: [{ name: "Gull Cave", layer: inner, near: home.id, direction: "south", far: "close" }],
});
assert.ok(cave.ok && "places" in cave.value, JSON.stringify(cave));
for (const town of plain.world.places.filter((place) => place.rank !== undefined)) {
  const [{ at }] = cave.value.places as [{ at: { x: number; y: number } }];
  assert.ok(Math.hypot(at.x - town.at.x, at.y - town.at.y) > worldPlaceReach(town), `clear of ${town.name}`);
}
const nothing = { part: "places" as const, ask: "A quiet river country.", game: plain, story: null };
assert.ok(readWrittenWorldPart({ ...nothing, described: true }, { places: [] }).ok, "a description may name no place");
assert.ok(!readWrittenWorldPart(nothing, { places: [] }).ok);
assert.match(buildWorldPartPrompt({ ...nothing, described: true }).system, /make no settlement/);

// Quests: new ids clear of the ones there, and what comes after them renamed with them.
const story = checkStoryScript(draft.game, {
  storyVersion: 1,
  quests: [{ id: "q1", title: "Old", summary: "An old quest.", steps: [{ text: "Do it", done: { on: "gm" } }] }],
});
assert.ok(story.ok);
const quests = readWrittenWorldPart(
  { part: "quests", ask: "two", game: draft.game, story: story.story },
  {
    quests: [
      {
        id: "q1",
        title: "The ferry",
        summary: "Find the ferry.",
        main: false,
        steps: [{ text: "Go", done: { on: "arrive", place: home.id }, tell: null }],
      },
      {
        id: "q2",
        title: "Across",
        summary: "Cross over.",
        after: ["q1"],
        steps: [{ text: "Ask Wren", done: { on: "meet", person: `${home.id}-e1` } }],
        limit: { hours: 48, tell: "The flood comes." },
        fails: { on: "gm", tell: "The river takes it." },
        onFail: [{ tell: "Wren never forgives them." }],
      },
      {
        id: "q3",
        title: "Without a boat",
        summary: "Find another way.",
        after: [{ quest: "q2", is: "failed" }],
        steps: [
          { text: "Swim", done: { on: "gm" } },
          { text: "Beat the drowned", done: { on: "fight", outcome: "victory" } },
        ],
      },
    ],
  },
);
assert.ok(quests.ok && "quests" in quests.value, JSON.stringify(quests));
assert.deepEqual(
  quests.value.quests.map(({ id, after }) => [id, after]),
  [
    ["q2", undefined],
    ["q3", ["q2"]],
    ["q4", [{ quest: "q3", is: "failed" }]],
  ],
);
assert.deepEqual(quests.value.quests[1]!.fails, [{ on: { on: "gm" }, tell: "The river takes it." }]);
assert.deepEqual(quests.value.quests[1]!.limit, { hours: 48, tell: "The flood comes." });
assert.equal(quests.value.quests[1]!.onFail?.length, 1);

// The main questline a described world gets ends the story with its last quest.
{
  const step = { text: "Do it", done: { on: "gm" } };
  const line = readWrittenWorldPart(
    { part: "quests", ask: "a lost lamp", described: true, game: draft.game, story: null },
    {
      quests: [
        { id: "q1", title: "Lost", summary: "Find it.", main: true, steps: [step] },
        {
          id: "q2",
          title: "Lit",
          summary: "Light it.",
          main: true,
          after: ["q1"],
          steps: [step],
          reward: [{ tell: "Everyone cheers." }],
          ending: { title: "The light", epilogue: "The boats come home." },
        },
      ],
    },
  );
  assert.ok(line.ok && "quests" in line.value, JSON.stringify(line));
  assert.deepEqual(line.value.quests[1]!.reward?.at(-1), { ending: "the-end" });
  assert.equal(line.value.endings?.[0]?.title, "The light");
}

// A described choice gives every ending the words name, and a twist comes out before it.
{
  const step = { text: "Do it", done: { on: "gm" } };
  const line = readWrittenWorldPart(
    { part: "quests", ask: "keep the lamp or sell it", described: true, game: draft.game, story: null },
    {
      quests: [
        { id: "q1", title: "Lost", summary: "Find it.", main: true, steps: [step] },
        { id: "q2", title: "Lit", summary: "Light it.", main: true, after: ["q1"], steps: [step] },
      ],
      choice: {
        text: "What becomes of the lamp?",
        options: [
          { text: 'Keep the "lamp"', tell: "It burns.", ending: { title: "Light", epilogue: "The boats come home." } },
          { text: "Sell it", tell: "It is gone.", ending: { title: "Dark", epilogue: "No boat comes." } },
        ],
      },
      twists: [{ truth: "The keeper broke it.", hint: "Cut hands.", hintAfter: "q1", revealAfter: "q2" }],
      intro: "It opens on the quay at night.",
    },
  );
  assert.ok(line.ok && "quests" in line.value, JSON.stringify(line));
  const { quests: told, endings, choices, twists, intro } = line.value;
  assert.deepEqual(
    endings?.map((each) => each.title),
    ["Light", "Dark"],
  );
  assert.equal(choices?.[0]?.options[0]?.text, "Keep the lamp");
  assert.deepEqual(choices?.[0]?.options[1]?.do, [{ ending: endings![1]!.id }]);
  assert.deepEqual(told[0]!.reward, [{ hint: twists![0]!.id }]);
  assert.deepEqual(told[1]!.reward, [{ reveal: twists![0]!.id }, { choose: choices![0]!.id }]);
  assert.equal(intro?.text, "It opens on the quay at night.");
}

// How a town is built, what people know, and the opening.
const town = ask("town", { plan: { walled: true, houses: "stone", made_up: 1 } }, home.id);
assert.ok(town.ok && "plan" in town.value);
assert.deepEqual(town.value.plan, { walled: true, houses: "stone" });
assert.ok(ask("knowledge", { knowledge: [{ person: `${home.id}-e1`, text: "The ferry sank." }] }).ok);
assert.ok(!ask("opening", { intro: {} }).ok);
assert.ok(ask("opening", { intro: { text: "You wake on the ferry." } }).ok);

// Nobody drawn for the world shares the name of someone its maker wrote.
const drawn = worldCast(plain, home.id).find((person) => person.named)!;
const other = plain.world.places.find((place) => place.rank !== undefined && place.id !== home.id)!;
const twice = make(
  worldEditsSchema.parse({
    editsVersion: 1,
    addedPeople: [{ id: `${other.id}-e1`, placeId: other.id, name: drawn.name }],
  }),
);
const now = worldCast(twice, home.id);
assert.ok(!now.some((person) => person.name === drawn.name));
assert.equal(now.find((person) => person.id === drawn.id)?.role, drawn.role, "only the name is another");
console.log("world-part-writer regression passed");
