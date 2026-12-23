/**
 * A settlement's reach on the map: a big town counts the party as at it as far out as its houses and walls are drawn,
 * not only a step and a half from its middle. Its streets are walked at street pace there, and the Game Master is told
 * the party is at it rather than "near" it (playtest, 2026-12-23: inside Longling's walls, nearly three cells from its
 * middle, the map said "Walk closer to go in" and a walk across its streets took nine hours).
 */
import assert from "node:assert/strict";

import {
  WORLD_ROAM_AT_PLACE,
  WORLD_STARTER_KITS,
  WORLD_STREET_DAYS_PER_CELL,
  checkWorldBrief,
  compileGameWorld,
  parseWorldKit,
  worldPlaceReach,
  worldRoamOpen,
  worldRoamSteps,
  worldWalkWild,
  type GameWorld,
} from "../../../packages/shared/src/index.js";

// the reach grows with the town and never falls below the least
assert.equal(worldPlaceReach({}), WORLD_ROAM_AT_PLACE);
assert.equal(worldPlaceReach({ rank: 0 }), WORLD_ROAM_AT_PLACE);
for (let rank = 1; rank <= 4; rank++) assert.ok(worldPlaceReach({ rank }) >= worldPlaceReach({ rank: rank - 1 }));
assert.ok(worldPlaceReach({ rank: 4 }) > 2.8, "a capital reaches past its third cell");

const parsed = parseWorldKit(WORLD_STARTER_KITS.find((each) => each.id === "high_fantasy")!);
assert.ok(parsed.ok);
const kit = parsed.kit;
const checked = checkWorldBrief(kit, {
  briefVersion: 1,
  premise: "x",
  peopleNames: kit.cultures.map((culture) => ({
    culture: culture.id,
    given: ["Ama", "Tobin", "Hesk", "Mira", "Oswin", "Bryn", "Calla", "Doran"],
    family: ["Holt", "Drey", "Marrow", "Vane"],
    order: "given-family" as const,
  })),
});
assert.ok(checked.ok);
let tested = 0;
for (let seed = 1; seed <= 12 && tested < 3; seed++) {
  const inputs = { kit, seed, grounding: "expand" as const, brief: checked.brief };
  const game: GameWorld = { ...inputs, world: compileGameWorld(inputs) };
  const big = game.world.places.filter((place) => (place.rank ?? 0) >= 3);
  for (const town of big) {
    // a walkable spot past the least reach but within the town's, a straight step from one nearer its middle
    const reach = worldPlaceReach(town);
    const spot = [
      [2, 0],
      [-2, 0],
      [0, 2],
      [0, -2],
    ]
      .map(([dx, dy]) => ({ x: town.at.x + dx!, y: town.at.y + dy! }))
      .find((at) => Math.hypot(at.x - town.at.x, at.y - town.at.y) <= reach && worldRoamOpen(game, at));
    if (!spot) continue;
    const inner = { x: (spot.x + town.at.x) / 2, y: (spot.y + town.at.y) / 2 };
    if (!worldRoamOpen(game, inner)) continue;
    const walked = worldRoamSteps(game, inner, [spot]);
    if ("error" in walked) continue;
    assert.ok(walked.days <= WORLD_STREET_DAYS_PER_CELL + 1e-9, `${town.name}: its streets at street pace`);
    assert.equal(
      worldWalkWild(game, { id: "w", from: town.id, to: town.id, days: 0, ways: [], at: spot }),
      "",
      `${town.name}: the party is at it`,
    );
    tested++;
  }
}
assert.ok(tested >= 1, "a big town was walked");
