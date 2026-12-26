// Who lives under a town (the owner, 2026-12-25): a community with names, hours, a trader and a bed, behind a door in the
// tunnels that nobody is shown while it is hidden; the same on every visit, and no two styles laid out alike.
import assert from "node:assert/strict";
import {
  UNDERGROUND_PIECES,
  UNDERGROUND_STYLES,
  WORLD_STARTER_KITS,
  checkWorldBrief,
  compileGameWorld,
  dungeonAreaAt,
  dungeonFromGameDungeonMap,
  dungeonWalkable,
  gameDungeonAtGate,
  gameDungeonMapPromptText,
  gameDungeonMapSchema,
  gameDungeonNoticesGate,
  gameDungeonOnWayOut,
  gameDungeonSiteMap,
  gameDungeonSpotsAt,
  parseWorldKit,
  withBelowGate,
  worldBelowFolk,
  worldBelowFolkKnown,
  worldBelowFolkLine,
  worldBelowFolkMap,
  worldBelowFolkNamed,
  worldChildParentId,
  worldTownBelow,
  type GameDungeonMap,
  type GameWorld,
  type WorldBelowFolk,
} from "../../../packages/shared/src/index.js";

const worldOf = (kitId: string, seed: number, brief: Record<string, unknown> = {}): GameWorld => {
  const parsed = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.id === kitId)!);
  assert.ok(parsed.ok, kitId);
  const checked = checkWorldBrief(parsed.kit, { briefVersion: 1, premise: "A land of old towns.", ...brief });
  assert.ok(checked.ok, kitId);
  const inputs = { kit: parsed.kit, seed, grounding: "expand" as const, brief: checked.brief };
  return { ...inputs, world: compileGameWorld(inputs) };
};
const reached = (map: GameDungeonMap) => {
  const made = dungeonFromGameDungeonMap(map);
  const seen = new Set([map.entrance.y * map.width + map.entrance.x]);
  for (const cell of seen)
    for (const [dx, dy] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ] as const) {
      const [x, y] = [(cell % map.width) + dx, Math.floor(cell / map.width) + dy];
      if (dungeonWalkable(made, x, y)) seen.add(y * map.width + x);
    }
  return seen;
};

const met: Array<[GameWorld, WorldBelowFolk]> = [];
for (const kit of ["high_fantasy", "modern_day", "post_apocalyptic", "cyberpunk", "wuxia_xianxia"])
  for (let seed = 1; seed <= 6; seed++) {
    const world = worldOf(kit, seed);
    for (const place of world.world.places) {
      const folk = worldBelowFolk(world, place.id);
      if (folk) met.push([world, folk]);
    }
  }
assert.ok(met.length >= 12, `few towns have anybody under them: ${met.length}`);
assert.ok(new Set(met.map(([, folk]) => folk.style)).size >= 4, "they all look alike");
for (const [world, folk] of met) {
  assert.deepEqual(worldBelowFolk(world, folk.settlementId), folk, "the same people on every visit");
  assert.ok(folk.people.length >= 6, `${folk.name}: ${folk.people.length} people`);
  assert.equal(worldBelowFolkNamed(world, folk.settlementId, folk.name.replace(/^The /u, "the "))?.id, folk.id);
}
const all = [
  ...met.map(([, folk]) => folk),
  ...UNDERGROUND_STYLES.filter((style) => ["undercity", "warren"].includes(style.set)).map((style) => ({
    ...met[0]![1],
    style: style.id,
  })),
];
all.forEach((folk, index) => {
  const map = gameDungeonMapSchema.parse(worldBelowFolkMap(folk, 100 + index, "m"));
  const label = `${folk.style} ${100 + index}`;
  const seen = reached(map);
  assert.ok(gameDungeonOnWayOut(map), label);
  assert.ok((map.pieces?.length ?? 0) >= 14, `${label}: ${map.pieces?.length} pieces`);
  const own = map.pieces!.filter((piece) => UNDERGROUND_PIECES[piece.name]!.styles).length;
  if (Object.values(UNDERGROUND_PIECES).some((piece) => piece.styles?.includes(folk.style)))
    assert.ok(own >= 1, `${label}: nothing of its own`);
  // Whoever is there at an hour stands where the party can walk up to them, each in one place.
  for (const hour of [3, 9, 15, 21]) {
    const here = gameDungeonSpotsAt(map, hour);
    const names = here.flatMap((spot) => spot.people.map((person) => person.id));
    const grown = names.filter((id) => !worldChildParentId(id));
    assert.equal(grown.length, folk.people.length, `${label} at ${hour}: ${names.length} people`);
    assert.equal(new Set(names).size, names.length);
    for (const spot of here) assert.ok(seen.has(spot.y * map.width + spot.x), `${label}: ${spot.name} out of reach`);
  }
});

// Its door: at the back of a chamber of the tunnels; hidden, it is seen only from close by.
const [world, someone] = met[0]!;
const below = worldTownBelow(world, someone.settlementId)!;
for (let seed = 1; seed <= 25; seed++) {
  const tunnels = gameDungeonSiteMap({ setId: "dungeon_sewer", name: below.name, siteSeed: seed, id: "t" });
  const hiding = { ...someone, hidden: true };
  const map = gameDungeonMapSchema.parse(withBelowGate(tunnels, hiding, worldBelowFolkKnown({}, hiding)));
  assert.ok(map.gate?.hidden, `seed ${seed}: no door`);
  const { x, y } = map.gate;
  assert.ok(reached(map).has(y * map.width + x), `seed ${seed}: a door nobody can reach`);
  assert.ok(dungeonAreaAt(map, x, y) > 1);
  assert.equal(gameDungeonAtGate({ ...map, at: { x, y } }), false, "a hidden door opened");
  assert.equal(gameDungeonNoticesGate(map, [map.entrance]), false);
  assert.ok(gameDungeonNoticesGate(map, [{ x, y: y + 1 }]));
  assert.ok(gameDungeonAtGate({ ...withBelowGate(tunnels, hiding, true), at: { x, y } }));
  assert.match(gameDungeonMapPromptText(map), /hidden door .* has not found it/su);
}
assert.ok(worldBelowFolkKnown({ gameBelowFound: [someone.id] }, { ...someone, hidden: true }));
assert.match(worldBelowFolkLine({ ...someone, hidden: true }, below, false), /^HIDDEN from the player/u);

// Vampires in a modern city have a court down there, and a game that wants no trouble has no thieves' market.
const night = { premise: "Vampires rule a modern city by night; the Nosferatu keep to its sewers." };
const courts = Array.from({ length: 8 }, (_, i) => worldOf("modern_supernatural", i + 1, night)).flatMap((each) =>
  each.world.places.flatMap((place) => worldBelowFolk(each, place.id) ?? []),
);
assert.ok(courts.some((folk) => folk.style.startsWith("vampire_") && folk.hidden && folk.nocturnal));
const calm = { premise: "A cozy slice of life in a quiet land, no war." };
for (let seed = 1; seed <= 8; seed++) {
  const each = worldOf("high_fantasy", seed, calm);
  for (const place of each.world.places) assert.notEqual(worldBelowFolk(each, place.id)?.style, "thieves_den");
}
