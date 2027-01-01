/**
 * HD-2D towns (fork).
 *
 *   - Only fantasy-family games open their settlements as HD-2D towns; the rest keep the 2D town.
 *   - A settlement's town spec is read from the world, the same every time: villages are villages, towns
 *     towns or walled towns, the biggest settlements cities of 5,000 to 120,000, twice the size
 *     in an industrial age, and a real city as many as were counted in it that year; every spec stays inside the
 *     generator's ranges.
 *   - A visit to a building the world never named carries its words and is told by them.
 *   - A town's plan is kept as first seen; its chronicle is drawn over it.
 *   - The party's spot is kept one per settlement, the latest first, at most WORLD_TOWN_HD2D_SPOTS_MAX.
 */
import assert from "node:assert/strict";

import {
  WORLD_STARTER_KITS,
  WORLD_TOWN_HD2D_CITY_MAX,
  WORLD_TOWN_HD2D_SPOTS_MAX,
  WORLD_TOWN_SPOT,
  checkWorldBrief,
  compileGameWorld,
  parseWorldKit,
  worldTown,
  worldTownHd2d,
  worldTownHd2dSpec,
  worldTownHd2dSpotsWith,
  worldTownHd2dSpecSchema,
  worldTownHd2dKeptWith,
  worldTownHd2dKeptFromMetadata,
  worldTownHd2dChronicle,
  worldTownChronicle,
  worldTownVisitSchema,
  worldTownVisitText,
  type GameWorld,
  type WorldTownHd2dSpot,
  applyWorldTags,
  readWorldLedger,
  worldPresent,
} from "../../packages/shared/src/index.js";

const gameOf = (id: string, seed: number): GameWorld => {
  const parsed = parseWorldKit(WORLD_STARTER_KITS.find((each) => each.id === id)!);
  assert.ok(parsed.ok);
  const kit = parsed.kit;
  const checked = checkWorldBrief(kit, { briefVersion: 1, premise: "x" });
  assert.ok(checked.ok);
  const inputs = { kit, seed, grounding: "expand" as const, brief: checked.brief };
  return { ...inputs, world: compileGameWorld(inputs) };
};

for (const kit of WORLD_STARTER_KITS) {
  const game = gameOf(kit.id, 41);
  assert.equal(worldTownHd2d(game), true, `${kit.id}: every setting opens HD-2D towns (2D towns retired)`);
}

{
  // The same place, the same rank: a capital by how it is doing, twice that in an industrial age, a real one counted.
  const capital = (id: string, prosperity: "struggling" | "modest" | "thriving", counted?: number) => {
    const game = gameOf(id, 41);
    const place = game.world.places.filter((each) => each.rank !== undefined).sort((a, b) => b.rank! - a.rank!)[0]!;
    place.rank = game.kit.sizes.length - 1;
    if (counted)
      game.brief = {
        ...game.brief,
        earth: { cities: [{ name: place.name, country: "x", cell: 0, pop: counted }] },
      } as unknown as GameWorld["brief"];
    return worldTownHd2dSpec(game, place.id, prosperity)!.cpop;
  };
  assert.deepEqual(
    [
      capital("high_fantasy", "struggling"),
      capital("high_fantasy", "modest"),
      capital("high_fantasy", "thriving"),
      capital("modern_day", "modest"),
      capital("modern_day", "thriving"),
      capital("high_fantasy", "modest", 63400),
      capital("modern_day", "modest", 9_000_000),
    ],
    // a modern city of more than sixty thousand is walked in districts, each drawn for its share (town-districts)
    [20000, 40000, 80000, 40000, 53000, 63000, 60000],
  );
}

const fantasy = WORLD_STARTER_KITS.filter((kit) => kit.family === "fantasy");
assert.ok(fantasy.length > 0);
let cities = 0;
let lakes = 0;
let villages = 0;
for (const kit of fantasy)
  for (const seed of [41, 42, 43]) {
    const game = gameOf(kit.id, seed);
    const top = Math.max(1, game.kit.sizes.length - 1);
    for (const place of game.world.places.filter((each) => each.rank !== undefined)) {
      const spec = worldTownHd2dSpec(game, place.id)!;
      const label = `${kit.id}/${seed} ${place.name}`;
      assert.deepEqual(worldTownHd2dSpec(game, place.id), spec, `${label}: the same world, the same spec`);
      assert.ok(spec.seed >= 1 && spec.seed <= 99991, label);
      assert.ok([0, 1, 2].includes(spec.rank), label);
      assert.ok(
        spec.cpop === 0 || (spec.cpop >= 5000 && spec.cpop <= WORLD_TOWN_HD2D_CITY_MAX && spec.rank === 2),
        label,
      );
      assert.ok(spec.cyear >= 1100 && spec.cyear <= 1600, label);
      if (place.rank! / top < 0.45) assert.ok(spec.rank === 0 && !spec.cpop, `${label}: a small place is a village`);
      // (a size the kit calls a town or a village stays one, however high it stands: town-hd2d.ts)
      const townSized = /\b(?:town|village|hamlet)\b/iu.test(game.kit.sizes[place.rank!]?.label ?? "");
      if (place.rank! / top >= 0.7 && !townSized) assert.ok(spec.cpop > 0, `${label}: a big place is a city`);
      // A lake's shore is never the sea's: a lake town keeps the shore layout and is drawn as a lake.
      if (spec.lake) {
        lakes++;
        assert.ok(spec.basis === "port" || spec.basis === "fishing", `${label}: a lake town lives by its water`);
        assert.equal(spec.csite, "lake", label);
      } else assert.notEqual(spec.csite, "lake", label);
      assert.ok(worldTownHd2dSpecSchema.safeParse(spec).success, `${label}: every spec is one the game keeps`);
      if (spec.cpop) cities++;
      if (!spec.cpop && spec.rank === 0) villages++;
    }
  }
// Generated worlds have lakes (small closed water bodies, whatever the kit calls its water), and towns on them.
for (let seed = 1; seed <= 40 && !lakes; seed++) {
  const game = gameOf(fantasy[0]!.id, seed);
  for (const place of game.world.places)
    if (place.rank !== undefined && worldTownHd2dSpec(game, place.id)?.lake) lakes++;
}
assert.ok(lakes > 0, "some towns stand on a lake");
assert.ok(cities > 0 && villages > 0, "the ladder runs from villages to cities");
assert.equal(worldTownHd2dSpec(gameOf(fantasy[0]!.id, 41), "nowhere"), null);

// ── A spot visit is told by its words ──
const game = gameOf(fantasy[0]!.id, 41);
const settlement = game.world.places.find((each) => each.rank !== undefined)!;
const town = worldTown(game, settlement.id)!;
const visit = worldTownVisitSchema.parse({
  id: "v1",
  settlementId: settlement.id,
  to: WORLD_TOWN_SPOT,
  minutes: 3,
  label: "a goldsmith's shop in St Giles",
});
assert.match(worldTownVisitText(game, town, visit, 12), /walked to a goldsmith's shop in St Giles\./u);
assert.equal(worldTownVisitSchema.safeParse({ ...visit, label: "x".repeat(121) }).success, false);
// somebody gone up to inside a building the world knows is told as being there
const roomed = town.buildings.find((each) => each.name);
if (roomed)
  assert.ok(
    worldTownVisitText(game, town, worldTownVisitSchema.parse({ ...visit, to: roomed.id, label: "Mira" }), 12).includes(
      `walked to ${roomed.name}, and up to Mira.`,
    ),
  );
// a ride on the elevated railway is told as one, with its minutes and the fare left to the story
assert.match(
  worldTownVisitText(
    game,
    town,
    worldTownVisitSchema.parse({
      ...visit,
      label: "Clark and Lake station",
      rode: { line: "Loop Elevated", from: "Quincy", minutes: 9 },
    }),
    12,
  ),
  /taken the Loop Elevated from Quincy to Clark and Lake station \(about 9 minutes.*fare/u,
);

// ── One spot a settlement, latest first ──
let spots: WorldTownHd2dSpot[] = [];
for (let i = 0; i < WORLD_TOWN_HD2D_SPOTS_MAX + 5; i++)
  spots = worldTownHd2dSpotsWith(spots, { settlementId: `s${i}`, c: 0, x: i, y: 1 });
assert.equal(spots.length, WORLD_TOWN_HD2D_SPOTS_MAX);
spots = worldTownHd2dSpotsWith(spots, { settlementId: "s10", c: 2, x: 5, y: 6 });
assert.equal(spots[0]!.settlementId, "s10");
assert.equal(spots.filter((each) => each.settlementId === "s10").length, 1);

// ── The town as first seen: every world's spec keeps, and a kept town is never replaced ──
const first = worldTownHd2dSpec(game, settlement.id)!;
assert.ok(worldTownHd2dSpecSchema.safeParse(first).success, "a world's spec is one the game keeps");
let kept = worldTownHd2dKeptWith([], { settlementId: settlement.id, spec: first });
kept = worldTownHd2dKeptWith(kept, { settlementId: settlement.id, spec: { ...first, rank: 2, cpop: 20000 } });
assert.equal(kept.length, 1);
assert.deepEqual(kept[0]!.spec, first, "the plan stays as first seen");
assert.deepEqual(worldTownHd2dKeptFromMetadata({ gameTownHd2dKept: [...kept, { settlementId: "x" }] }), kept);

// ── What the 3D town draws of its chronicle ──
const quiet = worldTownHd2dChronicle(null, "modest");
assert.equal(quiet.empty + quiet.ruined + quiet.refugees, 0);
assert.equal(quiet.camp || quiet.burialGround || quiet.memorial, false);
const drawn = worldTownHd2dChronicle(worldTownChronicle(game, settlement.id), "struggling");
assert.equal(drawn.prosperity, "struggling");
assert.ok(drawn.empty >= 0 && drawn.empty <= 1 && drawn.ruined >= 0 && drawn.ruined <= 1);

console.log("world-towns-hd2d: ok");

// Where the story puts a town's buildings (fork): a new place's `near` and a `stands` fact reach the town's
// building, the last word standing; a town that is not the world's refuses the fact.
{
  const game = gameOf("high_fantasy", 41);
  const town = game.world.places.find((place) => place.rank !== undefined)!;
  const reply = applyWorldTags(
    `[world: fact="place" name="The Gilded Goose" in="${town.name}" near="the church"] [world: fact="stands" name="The Gilded Goose" in="${town.name}" near="the square"] [world: fact="stands" name="x" in="Nowhere at all" near="y"]`,
    game,
    [],
  );
  assert.match(reply, /reason="unknown-place"/);
  const present = worldPresent(game, readWorldLedger([reply]));
  const goose = worldTown(game, town.id, present)!.buildings.find((building) => building.name === "The Gilded Goose");
  assert.equal(goose?.near, "the square");
}
