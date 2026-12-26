// A community the story puts underground has its people on the map (Sonnet 1920s playtest, 2026-12-26: thirty-one lived in
// a crypt nobody was drawn in).
import assert from "node:assert/strict";
import {
  WORLD_GENERATOR_VERSION,
  WORLD_STARTER_KITS,
  compileGameWorld,
  gameDungeonMapSchema,
  gameDungeonMapPromptText,
  parseWorldKit,
  readGameDungeonTags,
  worldBelowFolkMap,
  worldBriefSchema,
  worldCast,
  worldLivedFolk,
  worldStoryFolk,
} from "../../../packages/shared/src/index.js";

const [tag] = readGameDungeonTags(
  `[map: kind="dungeon" name="The Crypt Commune" people="31" who="printers and their families in hiding"]`,
);
assert.deepEqual(tag, {
  kind: "dungeon",
  name: "The Crypt Commune",
  set: undefined,
  people: 31,
  who: "printers and their families in hiding",
});
assert.equal("people" in readGameDungeonTags(`[map: kind="cave" name="Wolf Den"]`)[0]!, false);

for (const { id } of WORLD_STARTER_KITS) {
  const read = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.id === id)!);
  assert.ok(read.ok);
  const brief = worldBriefSchema.parse({ briefVersion: 1, premise: read.kit.summary });
  const inputs = {
    kit: read.kit,
    brief,
    grounding: "expand" as const,
    seed: 5,
    generatorVersion: WORLD_GENERATOR_VERSION,
  };
  const game = { ...inputs, world: compileGameWorld(inputs) };
  const town = game.world.startId;
  for (const people of [2, 31]) {
    const told = { name: "The Crypt Commune", people, who: "printers in hiding" };
    const folk = worldStoryFolk(game, town, told)!;
    assert.equal(folk.people.length, Math.min(30, people), id);
    assert.equal(new Set(folk.people.map((person) => person.name)).size, folk.people.length);
    const own = new Set(worldCast(game, town).map((person) => person.id));
    assert.ok(folk.people.every((person) => !own.has(person.id)));
    const map = gameDungeonMapSchema.parse(worldBelowFolkMap(folk, 7, "m1", told));
    assert.deepEqual(worldLivedFolk(game, map.lived!), folk);
    const drawn = new Set(map.spots!.flatMap((spot) => spot.people.map((person) => person.id)));
    assert.ok(
      folk.people.filter((person) => drawn.has(person.id)).length >= Math.min(people, 24),
      `${id}: ${drawn.size}`,
    );
    assert.match(gameDungeonMapPromptText(map), new RegExp(`${people} of them: printers in hiding`, "u"));
  }
}
