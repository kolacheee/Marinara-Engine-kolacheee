// Settlements underground (shared world/holds.ts): which place is one, where the seed adds them, what stays hidden, and the
// map with its people in it.
import assert from "node:assert/strict";
import { checkWorldBrief } from "../../../packages/shared/src/schemas/world-brief.schema.js";
import { parseWorldKit } from "../../../packages/shared/src/schemas/world-kit.schema.js";
import { WORLD_STARTER_KITS } from "../../../packages/shared/src/features/world/starter-kits.js";
import { compileGameWorld, type GameWorld } from "../../../packages/shared/src/features/world/game-world.js";
import { worldHoldKindOf, worldHoldLine } from "../../../packages/shared/src/features/world/hold-kinds.js";
import {
  withWorldHolds,
  worldHiddenHoldBy,
  worldHiddenHoldNamed,
  worldHiddenHoldsLine,
  worldHoldFound,
  worldHoldMap,
} from "../../../packages/shared/src/features/world/holds.js";
import { worldTownBelow } from "../../../packages/shared/src/features/world/below.js";
import { worldOverworld3dData } from "../../../packages/shared/src/features/world/overworld3d.js";
import { worldCast } from "../../../packages/shared/src/features/world/people.js";
import { worldSiteLocks } from "../../../packages/shared/src/features/world/sites.js";
import { withWorldStoryDungeons } from "../../../packages/shared/src/features/world/story-dungeons.js";
import { worldChildrenOf } from "../../../packages/shared/src/features/world/demographics.js";
import {
  gameDungeonOnWayOut,
  gameDungeonSpotsAt,
  worldChildParentId,
  dungeonFromGameDungeonMap,
  gameDungeonMapInArea,
  gameDungeonMapInRoom,
  gameDungeonMapPromptText,
  gameDungeonMapSchema,
  readGameDungeonAreaTag,
  readGameDungeonTags,
} from "../../../packages/shared/src/features/world/dungeon-map.js";

// ── What makes a place one ──
assert.equal(worldHoldKindOf("Karnvault", "a dwarven hold under the northern peaks"), "dwarf");
assert.equal(worldHoldKindOf("Ilshashar", "a drow city"), "drow");
assert.equal(worldHoldKindOf("Shelter 12", undefined), "bunker");
assert.equal(worldHoldKindOf("Saltdeep", "miners' town carved into the rock"), "human");
assert.equal(worldHoldKindOf("Millford", "a market town near the old dwarven mines"), null);
assert.equal(worldHoldKindOf("Hillgate", "trades with the dwarves of the hold"), null);
assert.equal(worldHoldKindOf("Cinder Falls", "A mill town with a logging road, and old caves in the hills."), null);
assert.equal(worldHoldKindOf("Anvil", "dwarves who live above ground"), null);

const make = (kitId: string, seed: number, brief: Record<string, unknown>): GameWorld => {
  const parsed = parseWorldKit(WORLD_STARTER_KITS.find((each) => each.id === kitId)!);
  assert.ok(parsed.ok);
  const checked = checkWorldBrief(parsed.kit, { briefVersion: 1, ...brief });
  assert.ok(checked.ok);
  const inputs = { kit: parsed.kit, seed, grounding: "expand" as const, brief: checked.brief };
  return withWorldHolds({ ...inputs, world: compileGameWorld(inputs) });
};

// ── A setting with dwarves and drow gets both, and the second is on no map ──
const world = make("high_fantasy", 14, { premise: "Dwarves and drow at war under the mountains." });
const hold = world.world.places.find((place) => place.hold?.kind === "dwarf" && place.rank !== undefined)!;
assert.ok(hold);
assert.ok(world.world.links.some((link) => link.to === hold.id || link.from === hold.id));
const secret = world.hiddenHolds!.find((each) => each.kind === "drow")!;
assert.ok(secret);
assert.ok(!world.world.places.some((place) => place.name === secret.name));
assert.match(worldHiddenHoldsLine(world, secret.at), /^HIDDEN from the player/u);
assert.equal(worldHiddenHoldsLine(world, { x: -50, y: -50 }), "");
assert.equal(worldHiddenHoldBy(world, [secret.at]), secret);
assert.equal(worldHiddenHoldNamed(world, secret.name.toUpperCase()), secret);
// it is laid out the same on every read
assert.deepEqual(
  make("high_fantasy", 14, { premise: "Dwarves and drow at war under the mountains." }).world.places,
  world.world.places,
);

// ── Found, it is a town on the map, and no longer told of as hidden ──
const found = withWorldStoryDungeons(world, {
  gameWorld: { dungeons: [{ id: "d1", message: "m", chat: "c", ...worldHoldFound(secret) }] },
});
const city = found.world.places.find((place) => place.name === secret.name)!;
assert.equal(city.hold?.style, secret.style);
assert.notEqual(city.rank, undefined);
assert.ok(!found.hiddenHolds!.includes(secret));

// ── Its people and its map ──
const people = worldCast(world, hold.id);
assert.deepEqual(
  people.slice(0, 3).map((person) => person.role),
  ["thane", "trader", "alehouse keeper"],
);
assert.ok(people.every((person) => person.kind === "dwarf"));
const map = gameDungeonMapSchema.parse(worldHoldMap(world, hold.id, 7, "map"));
// Beside the door is at the door.
{
  const { x, y } = map.entrance;
  assert.ok(
    gameDungeonOnWayOut({ ...map, at: { x: x + 1, y } }) && !gameDungeonOnWayOut({ ...map, at: { x: x + 2, y } }),
  );
}
// Who lives there begins in the sleeping room, on open floor.
{
  const home = gameDungeonMapInRoom(map, ["beds", "homes"]);
  const room = map.rooms[map.roomInfo!.findIndex((info) => info.use === "beds")]!;
  assert.ok(home.at.x >= room.x && home.at.x < room.x + room.w && home.at.y >= room.y && home.at.y < room.y + room.h);
  const cells = dungeonFromGameDungeonMap(home);
  const at = home.at.y * home.width + home.at.x;
  assert.ok(cells.ground[at] === "floor" && !cells.blocked?.has(at));
  assert.deepEqual(gameDungeonMapInRoom(map, ["nothing"]), map);
  // The story takes them on by an area's number or its name, or by the place it names.
  const beds = map.roomInfo!.findIndex((info) => info.use === "beds") + 1;
  const name = map.roomInfo![beds - 1]!.name;
  assert.equal(readGameDungeonAreaTag(`[map: area=2] They go on. [map: area=${beds}]`, map), beds);
  assert.equal(readGameDungeonAreaTag(`[map: area="${name}"]`, map), beds);
  assert.equal(readGameDungeonAreaTag(`[place: name="${name}" result="ok"]`, map), beds);
  assert.equal(readGameDungeonAreaTag(`[place: name="Hollin"] [map: area=99] [map: unlock area=2]`, map), 0);
  assert.equal(gameDungeonMapInArea(home, beds), home, "already there");
  assert.deepEqual(readGameDungeonTags(`[map: area="${name}"]`), [], "never read as a map to go into");
  assert.match(gameDungeonMapPromptText(map), /\[map: area=N\]/u);
}
// The children their families tell of are about in the hall by day and in bed by night.
{
  const kids = worldChildrenOf(people);
  assert.deepEqual(
    worldChildrenOf([{ id: "p1", family: "married to Ada, 3 children at home: Bo (12), Cy (a baby), Di (5)" }]),
    [
      { id: "p1-k0", name: "Bo", years: 12, parentId: "p1" },
      { id: "p1-k1", name: "Di", years: 5, parentId: "p1" },
    ],
  );
  const about = (hour: number) =>
    gameDungeonSpotsAt(map, hour).filter((spot) => spot.people.some((person) => worldChildParentId(person.id)));
  assert.ok(kids.length > 0 && about(12).length === kids.length && about(23).length === kids.length);
  assert.match(gameDungeonMapPromptText(map, 12), /\(a child\)/u);
}
assert.deepEqual(map.lived, { settlementId: hold.id, folk: hold.id });
assert.equal(map.style, hold.hold!.style);
assert.ok(map.spots!.length >= people.length && map.pieces!.length > 20);
assert.match(worldHoldLine(hold), /no sky, sun, rain or snow/u);
assert.equal(worldTownBelow(world, hold.id), null);
const drawn = worldOverworld3dData(world).places.find((place) => place.id === hold.id)!;
assert.deepEqual([drawn.site, drawn.rank, drawn.words], [true, undefined, "dwarf hold"]);

// ── Bunkers: one the setting names, and a sealed one nobody has opened ──
const waste = make("post_apocalyptic", 5, {
  premise: "Survivors in a bunker.",
  places: [{ name: "Shelter 12", layer: "settlement", note: "the survivors' home" }],
});
assert.equal(waste.world.places.find((place) => place.name === "Shelter 12")?.hold?.kind, "bunker");
assert.ok(!waste.world.places.some((place) => place.hold && place.rank !== undefined && /^h/u.test(place.id)));
const shut = waste.hiddenHolds!.find((each) => each.sealed)!;
const noticed = withWorldStoryDungeons(waste, {
  gameWorld: { dungeons: [{ id: "d1", message: "m", chat: "c", ...worldHoldFound(shut) }] },
});
const door = noticed.world.places.find((place) => place.name === shut.name)!;
assert.equal(worldSiteLocks(noticed, null, []).get(door.id), "sealed");
assert.equal(worldSiteLocks(noticed, null, [`[map: reveal name="${shut.name}"]`]).get(door.id), undefined);

// ── A setting that calls for none has none ──
for (const kitId of ["wuxia_xianxia", "modern_day", "the_1920s", "space_opera"]) {
  const plain = make(kitId, 3, { premise: "A quiet place." });
  assert.ok(!plain.world.places.some((place) => place.hold) && !plain.hiddenHolds, kitId);
}
// A world of only its maker's own places gets none of these.
{
  const inputs = { ...waste, edits: { editsVersion: 3 as const, onlyMade: true as const } };
  const own = withWorldHolds({ ...inputs, world: compileGameWorld(inputs) });
  assert.deepEqual(
    own.world.places.filter((place) => place.hold).map((place) => place.name),
    ["Shelter 12"],
  );
  assert.equal(worldHiddenHoldsLine(own, own.world.places[0]!.at), "");
}

const cozy = make("high_fantasy", 14, { premise: "A cozy slice of life among bakers." });
assert.ok(!cozy.hiddenHolds?.some((each) => each.kind === "drow"));
console.log("World holds regression passed.");
