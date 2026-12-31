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
  worldPlaceNearest,
  worldPlaceReach,
  worldRoadPoint,
  worldLandEntered,
  worldLandNamed,
  applyGamePlaceTags,
  worldLeftByRoad,
  worldSetOut,
  worldWildSpot,
  worldRoadTo,
  worldRoadTold,
  worldRoamOpen,
  worldRoamSteps,
  worldRoute,
  worldWalkWild,
  type GameWorld,
} from "../../../packages/shared/src/index.js";

// the reach grows with the town and never falls below the least
assert.equal(worldPlaceReach({}), WORLD_ROAM_AT_PLACE);
assert.equal(worldPlaceReach({ rank: 0 }), WORLD_ROAM_AT_PLACE);
for (let rank = 1; rank <= 4; rank++) assert.ok(worldPlaceReach({ rank }) >= worldPlaceReach({ rank: rank - 1 }));
assert.ok(worldPlaceReach({ rank: 4 }) > 2.8, "a capital reaches past its third cell");

// inside a town's reach a site a step nearer doesn't take its name, unless the party stands at the site
{
  const town = { id: "town", at: { x: 10, y: 10 }, rank: 1 };
  const site = { id: "site", at: { x: 11.4, y: 10 } };
  const at = (x: number) => worldPlaceNearest([town, site], { x, y: 10 })?.id;
  assert.deepEqual([at(10), at(10.75), at(11.2), at(13)], ["town", "town", "site", "site"]);
}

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

// the outskirts cost between the streets' pace and the open road's
{
  const inputs = { kit, seed: 3, grounding: "expand" as const, brief: checked.brief };
  const game: GameWorld = { ...inputs, world: compileGameWorld(inputs) };
  let seen = 0;
  for (const town of game.world.places.filter((place) => place.rank !== undefined)) {
    const edge = worldPlaceReach(town);
    const others = game.world.places.filter((place) => place.rank !== undefined && place !== town);
    const spot = (out: number) => ({ x: town.at.x + edge + out, y: town.at.y });
    if (others.some((place) => Math.hypot(place.at.x - spot(2).x, place.at.y - spot(2).y) < 8)) continue;
    const cost = (from: number, to: number) => {
      const walked = worldRoamSteps(game, spot(from), [spot(to)]);
      return "error" in walked ? undefined : walked.days / Math.abs(to - from);
    };
    const near = cost(0.2, 0);
    const far = cost(2.4, 2.2);
    if (near === undefined || far === undefined || far <= WORLD_STREET_DAYS_PER_CELL * 2) continue;
    assert.ok(near < far / 2, `${town.name}: beside its walls ${near}, on the road ${far}`);
    // a walk with an end to it (nightfall) stops on its way there, at that hour to the minute
    const road = [2.3, 2.6, 2.9].map(spot);
    const whole = worldRoamSteps(game, spot(2.2), road);
    if (!("error" in whole)) {
      const half = worldRoamSteps(game, spot(2.2), road, 1, whole.days / 2);
      assert.ok(!("error" in half) && half.cut && Math.abs(half.days - whole.days / 2) < 1e-9);
      assert.ok(!whole.cut && half.at.x > spot(2.2).x && half.at.x < whole.at.x);
    }
    seen++;
  }
  assert.ok(seen >= 1, "a town's outskirts were walked");
}

// a trip told as far as the road moves the party along it, short of its end
{
  const inputs = { kit, seed: 3, grounding: "expand" as const, brief: checked.brief };
  const world = compileGameWorld(inputs);
  const link = world.links.find((each) => (each.path?.length ?? 0) > 6 && each.days > 1);
  assert.ok(link, "two settlements with a laid road");
  const [from, to] = [link.from, link.to].map((id) => world.places.find((place) => place.id === id)!) as [
    (typeof world.places)[number],
    (typeof world.places)[number],
  ];
  assert.equal(worldRoadTo(world, `The road to ${to.name}`)?.id, to.id);
  assert.equal(worldRoadTo(world, `The Highway toward the ${to.name}, at dusk`)?.id, to.id);
  assert.equal(worldRoadTo(world, `${to.name} market`), undefined, "in the town, not on the way to it");
  // a land's name leads to a town of that land (Sonnet captain playtest, 2026-12-26)
  const land = world.places.find((place) => place.id === to.parentId)!;
  assert.equal(land.rank, undefined);
  const there = worldRoadTo(world, `The road to ${land.name}`);
  assert.equal(there?.parentId, land.id);
  // a halt on the road has a name of its own; a town reached after it ends the road
  const told = (...names: string[]) => names.map((name) => `[place: name="${name}" result="ok"]`).join(" and then ");
  const road = `The road to ${to.name}`;
  assert.equal(worldRoadTold(world, told(road, "Harrowstone Waystation")), road);
  assert.equal(worldRoadTold(world, told(road, to.name)), undefined);
  assert.equal(worldRoadTold(world, told("Harrowstone Waystation")), undefined);
  // out into land the world lists no place in: the same spot each time, clear of every settlement, and never for a street
  const wild = worldWildSpot({ kit, world } as never, from.at, "The road to the Drowned Abbey", 1)!;
  assert.deepEqual(worldWildSpot({ kit, world } as never, from.at, "The road to the Drowned Abbey", 1), wild);
  assert.ok(
    world.places.every(
      (each) => each.rank === undefined || Math.hypot(each.at.x - wild.x, each.at.y - wild.y) > worldPlaceReach(each),
    ),
  );
  assert.ok(worldWildSpot({ kit, world } as never, from.at, "The Hollow Wood", 0));
  // a walk of minutes ends just past the town's edge, not cells away (playtests N28 and N29, 2026-12-31: the town left was "3 days" off)
  {
    const near = worldWildSpot({ kit, world } as never, from.at, "First Milestone", 24 / 1440)!;
    const d = Math.hypot(near.x - from.at.x, near.y - from.at.y);
    assert.ok(
      d <= Math.max(3, worldPlaceReach(from) + 0.7) + 1.5,
      `a short walk ends near the town (${d.toFixed(1)} cells)`,
    );
  }
  assert.ok(worldWildSpot({ kit, world } as never, from.at, "The scrub", 0));
  // Told as outside (`out="yes"`), whatever it is called and however near (playtests N38 and N39, 2026-12-31).
  assert.equal(worldWildSpot({ kit, world } as never, from.at, "The Blazes", 10 / 1440, undefined, true), null);
  assert.ok(worldWildSpot({ kit, world } as never, from.at, "The Blazes", 0, undefined, true, false, true));
  assert.equal(worldLeftByRoad("I walk out through the gate onto the road.", "Mill Road"), true);
  assert.equal(worldLeftByRoad("I head out to Harbor Road.", "Harbor Road"), false, "a street");
  assert.equal(worldLeftByRoad("I walk out through the gate onto the road.", "Old Gate"), false);
  const outside = applyGamePlaceTags('[place: name="The Blazes" out="yes"]', () => undefined);
  assert.deepEqual(
    [outside.place, outside.content],
    [{ name: "The Blazes", out: true }, '[place: name="The Blazes" out="yes" result="ok"]'],
  );
  // Out of the town by the player's own word, to a place whose name says nothing of it.
  const out = (name: string, days: number, setOut: boolean) =>
    worldWildSpot({ kit, world } as never, from.at, name, days, undefined, false, setOut);
  assert.ok(out("Third Mile", 45 / 1440, true));
  assert.equal(out("Third Mile", 45 / 1440, false), null);
  assert.equal(out("Third Mile", 0, true), null, "no walk told");
  assert.equal(out("The Blue Boar Inn", 45 / 1440, true), null);
  assert.ok(worldSetOut("I leave by the King's Road.", "[state: travel_rest] The gate falls behind."));
  assert.ok(!worldSetOut("I leave by the King's Road.", "The gate is shut."));
  assert.ok(!worldSetOut("I leave the town hall and rest.", "[state: travel_rest]"));
  for (const site of [
    "Dunnet Farm",
    "Old Mill on the River Road",
    "The Ambush Bend",
    "The Old Toll-Fort",
    "Ridge Watchtower",
  ]) {
    assert.ok(worldWildSpot({ kit, world } as never, from.at, site, 0.12), site);
    assert.equal(worldWildSpot({ kit, world } as never, from.at, site, 0), null, "no walk told");
  }
  for (const street of ["Abbey Road", "East Market", "The Railway Inn", "The high road house"])
    assert.equal(worldWildSpot({ kit, world } as never, from.at, street, 1), null, street);
  // A whole land of the world told, and none of its places: over its edge from where the party was, never at whichever
  // town lies nearest its middle (Sonnet Trophy playtest, 2026-12-26: a hamlet thirteen days off).
  {
    const game = { kit, world } as never;
    const lands = world.places.filter((place) => worldLandNamed(game, place.name)?.id === place.id);
    const inside = (id: string | null, land: string): boolean =>
      !!id && (id === land || inside(world.places.find((each) => each.id === id)?.parentId ?? null, land));
    const next = lands.find(
      (place) =>
        !inside(from.id, place.id) &&
        world.places.some((each) => each.parentId === place.id && each.rank !== undefined),
    )!;
    const over = worldLandEntered(game, from.at, next.name, 0.03)!;
    const gone = Math.hypot(over.x - from.at.x, over.y - from.at.y);
    assert.ok(gone > 0 && gone < 14, `a short way out: ${gone}`);
    assert.ok(
      world.places.every(
        (each) => each.rank === undefined || Math.hypot(each.at.x - over.x, each.at.y - over.y) > worldPlaceReach(each),
      ),
    );
    const own = lands.find((place) => inside(from.id, place.id))!;
    assert.deepEqual(worldLandEntered(game, from.at, own.name, 2), { x: from.at.x, y: from.at.y }, "in it already");
    assert.equal(worldLandEntered(game, from.at, to.name, 2), null, "a town is no land");
  }
  const days = worldRoute(world, from.id, to.id)!.days;
  const left = (at: { x: number; y: number } | null) => Math.hypot(at!.x - to.at.x, at!.y - to.at.y);
  const third = worldRoadPoint(world, from.id, to.id, days / 3);
  // a town on the way is walked past, not camped in
  const passed = {
    ...world,
    places: [...world.places, { ...to, id: "half-way", name: "Half Way", rank: 0, size: "capital", at: third! }],
  };
  const beside = worldRoadPoint(passed, from.id, to.id, days / 3)!;
  assert.ok(Math.hypot(beside.x - third!.x, beside.y - third!.y) > worldPlaceReach(passed.places.at(-1)!));
  const more = worldRoadPoint(world, from.id, to.id, days / 3, third);
  assert.ok(left(third) < left(from.at) && left(more) < left(third), "each day's walk goes further");
  assert.ok(left(worldRoadPoint(world, from.id, to.id, days * 9)) > 0, "the story arrives, not the clock");
  // a lane between two stations has no road laid: straight along it, and half way when no time is told
  const lane = {
    ...world,
    links: [{ from: from.id, to: to.id, way: link.way, days: 40 }],
  };
  const half = worldRoadPoint(lane, from.id, to.id, 0);
  assert.ok(Math.abs(left(half) - left(from.at) / 2) < 1, "half way along the lane");
  assert.ok(left(worldRoadPoint(lane, from.id, to.id, 0.1)) < left(from.at), "a few hours out of the dock");
}
