// The old roads underground (shared world/deep-roads.ts): which places they join, their doors, and their maps.
import assert from "node:assert/strict";
import { checkWorldBrief } from "../../../packages/shared/src/schemas/world-brief.schema.js";
import { parseWorldKit } from "../../../packages/shared/src/schemas/world-kit.schema.js";
import { WORLD_STARTER_KITS } from "../../../packages/shared/src/features/world/starter-kits.js";
import { compileGameWorld, type GameWorld } from "../../../packages/shared/src/features/world/game-world.js";
import { withWorldHolds, worldHoldMap } from "../../../packages/shared/src/features/world/holds.js";
import {
  gameDungeonRoadAt,
  gameDungeonRoadEnd,
  withDeepRoadDoors,
  worldDeepRoadMap,
  worldDeepRoadNamed,
  worldDeepRoads,
  worldDeepRoadsAt,
  worldDeepRoadsLine,
} from "../../../packages/shared/src/features/world/deep-roads.js";
import { dungeonAreas, dungeonSiteFor } from "../../../packages/shared/src/features/world/dungeon-spawns.js";
import {
  dungeonFromGameDungeonMap,
  dungeonPath,
  gameDungeonMapSchema,
  gameDungeonOnWayDown,
  gameDungeonOnWayOut,
  gameDungeonOnWayUp,
} from "../../../packages/shared/src/features/world/dungeon-map.js";

const make = (kitId: string, seed: number, premise: string): GameWorld => {
  const parsed = parseWorldKit(WORLD_STARTER_KITS.find((each) => each.id === kitId)!);
  assert.ok(parsed.ok);
  const checked = checkWorldBrief(parsed.kit, { briefVersion: 1, premise });
  assert.ok(checked.ok);
  const inputs = { kit: parsed.kit, seed, grounding: "expand" as const, brief: checked.brief };
  return withWorldHolds({ ...inputs, world: compileGameWorld(inputs) });
};

let doors = 0;
let walked = 0;
for (const seed of [2, 3, 5, 7, 9, 14, 21]) {
  const game = make("high_fantasy", seed, "Dwarves and drow and old kingdoms.");
  const roads = worldDeepRoads(game);
  assert.deepEqual(roads, worldDeepRoads(game), "the same every time");
  for (const road of roads) {
    assert.ok(road.days <= 10 && road.stretches >= 1 && road.stretches <= 3);
    // Every stretch can be walked from one end to the other, and is left only at the ends of the whole road.
    for (let stretch = 1; stretch <= road.stretches; stretch++) {
      const map = worldDeepRoadMap({ road, seed: seed * 31, id: "m", stretch, at: 0 });
      assert.ok(gameDungeonMapSchema.safeParse(map).success);
      assert.ok(dungeonPath(dungeonFromGameDungeonMap(map), map.at, map.down!), `${road.name} ${stretch} is passable`);
      const east = { ...map, at: map.down! };
      assert.equal(gameDungeonOnWayOut(map), stretch === 1);
      assert.equal(gameDungeonOnWayUp(map), stretch > 1);
      assert.equal(gameDungeonOnWayOut(east), stretch === road.stretches);
      assert.equal(gameDungeonOnWayDown(east), stretch < road.stretches);
      assert.equal(gameDungeonRoadEnd(map), stretch === 1 ? 0 : null);
      assert.equal(gameDungeonRoadEnd(east), stretch === road.stretches ? 1 : null);
      walked++;
    }
  }
  for (const place of game.world.places.filter((each) => each.hold && each.rank !== undefined)) {
    const here = worldDeepRoadsAt(game, place.id);
    const map = withDeepRoadDoors(worldHoldMap(game, place.id, 5, "h")!, game, place.id);
    assert.ok(gameDungeonMapSchema.safeParse(map).success);
    assert.equal(map.roads?.length ?? 0, here.length);
    for (const [index, door] of (map.roads ?? []).entries()) {
      assert.ok(dungeonPath(dungeonFromGameDungeonMap(map), map.at, door), "its door can be walked to");
      assert.equal(gameDungeonRoadAt({ ...map, at: { x: door.x, y: door.y } })?.name, here[index]!.name);
      // A place nobody has found is not named on the door, and the Game Master is told to keep it quiet.
      const end = here[index]!.ends.find((each) => each.placeId !== place.id)!;
      assert.equal(door.to, end.placeId ? end.name : undefined);
      assert.equal(worldDeepRoadNamed(game, place.id, here[index]!.name)?.name, here[index]!.name);
      assert.ok(worldDeepRoadsLine(game, place.id).includes(here[index]!.name));
      doors++;
    }
  }
}
// Something lives along most stretches, and nothing at either end of one.
{
  const road = {
    name: "Ashby–Karnvault Deep Road",
    words: "",
    style: "road_dwarf",
    ends: [{ name: "Ashby" }, { name: "Karnvault" }] as const,
    days: 5,
    stretches: 3,
  };
  let held = 0;
  for (let seed = 1; seed <= 12; seed++) {
    const map = worldDeepRoadMap({ road, seed, id: "m", stretch: 1 + (seed % 3), at: 0 });
    const site = dungeonSiteFor({
      setId: map.set,
      name: map.name,
      setting: "high_fantasy",
      band: { low: 2, high: 5 },
      seed,
    })!;
    const areas = dungeonAreas(map, site, "high_fantasy");
    assert.ok(!areas[0]!.foes.length && !areas.at(-1)!.foes.length && !areas.some((area) => area.role === "heart"));
    if (areas.some((area) => area.foes.length)) held++;
  }
  assert.ok(held >= 9, `${held} of 12`);
}
assert.ok(doors > 2 && walked > 6, `${doors} doors, ${walked} stretches`);
assert.deepEqual(worldDeepRoads(make("modern_day", 3, "A quiet city.")), []);

console.log("world-deep-roads regression passed");
