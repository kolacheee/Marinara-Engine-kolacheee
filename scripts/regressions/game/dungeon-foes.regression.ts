/**
 * The foes on a dungeon's map (Capability API 1.890): what the edits refuse, the rounds they walk, seeing and touching the
 * party, the Game Master's tags, and who is left after a fight.
 */
import assert from "node:assert/strict";

import {
  DUNGEON_FOE_CALM,
  DUNGEON_SETS,
  dungeonFoeWalk,
  dungeonFromGameDungeonMap,
  dungeonSees,
  gameDungeonFoeGonePatch,
  gameDungeonFoeMoves,
  gameDungeonFoes,
  gameDungeonFoesPromptText,
  gameDungeonFoeTagsPatch,
  gameDungeonMapFromPlaceMap,
  gameDungeonMapSchema,
  readGameDungeonFoeTags,
  worldEditsCapabilityMinor,
  worldEditsSchema,
  type DungeonFoeMark,
  marinaraFoeFighters,
  toldFoeEnemies,
} from "../../../packages/shared/src/index.js";
import {
  dungeonFightEndPatch,
  dungeonFoeMarks,
  dungeonPlacedTold,
  dungeonHeldHere,
  dungeonMetPatch,
  gameDungeonFightOver,
} from "../../../packages/server/src/services/game/dungeon-spawns.service.js";

// A room, a passage with a door in it, a second room.
const rows = [
  "################",
  "#......#.......#",
  "#......#.......#",
  "#..............#",
  "#......#.......#",
  "#......#.......#",
  "################",
];
const hand = {
  id: "m1",
  place: "p1",
  width: 16,
  height: 7,
  ground: rows.join(""),
  entry: { x: 1, y: 3 },
  doors: [{ id: "d1", x: 7, y: 3, name: "iron door" }],
  foes: [
    { id: "f1", x: 9, y: 1, creature: "Bandit", count: 3, level: 4, path: [{ x: 14, y: 1 }], sight: 5 },
    { id: "f2", x: 13, y: 5, creature: "hound", name: "Old Fang", tier: "elite" as const },
  ],
};
const edits = worldEditsSchema.parse({ editsVersion: 1, maps: [hand] });
assert.equal(worldEditsCapabilityMinor(edits), 890);
const refused = (foe: Record<string, unknown>) =>
  !worldEditsSchema.safeParse({ editsVersion: 1, maps: [{ ...hand, foes: [{ ...hand.foes[0], ...foe }] }] }).success;
assert.ok(refused({ count: 0 }) && refused({ creature: 'a "b"' }) && refused({ id: "x1" }) && refused({ sight: 99 }));

const map = gameDungeonMapSchema.parse(
  gameDungeonMapFromPlaceMap(edits.maps![0]!, "The Old Crypt", DUNGEON_SETS[0]!, "map-1", "p1"),
);
const cells = dungeonFromGameDungeonMap(map);
const opened = dungeonFromGameDungeonMap({
  ...map,
  doors: map.doors!.map((door) => ({ ...door, open: true as const })),
});

// A wall and a shut door hide the party; an open door does not.
assert.equal(dungeonSees(cells, { x: 9, y: 3 }, { x: 5, y: 3 }), false);
assert.equal(dungeonSees(opened, { x: 9, y: 3 }, { x: 5, y: 3 }), true);
assert.equal(dungeonSees(opened, { x: 9, y: 1 }, { x: 5, y: 1 }), false);

const mark = (at: Partial<DungeonFoeMark>): DungeonFoeMark => ({
  id: "f1",
  name: "Bandit",
  x: 9,
  y: 1,
  path: [{ x: 14, y: 1 }],
  sight: 5,
  members: [{ name: "Bandit" }],
  ...at,
});
/** The foes of a map as the party has just taken its first look at it from a cell. */
const opening = (map: typeof opened, marks: Parameters<typeof dungeonFoeWalk>[1], at: { x: number; y: number }) => {
  const of = dungeonFoeWalk(map, marks, at);
  of.step(0.05, at);
  return of;
};
/** So many seconds with the party standing at a cell; who touched it, and after how long. */
const run = (of: ReturnType<typeof dungeonFoeWalk>, seconds: number, at: { x: number; y: number }) => {
  for (let t = 0; t < seconds; t += 0.05) {
    const touched = of.step(0.05, at);
    if (touched) return { touched, t };
  }
  return null;
};
// Unseen, it walks its round and never leaves it.
const round = opening(cells, [mark({})], { x: 1, y: 3 });
let furthest = 0;
for (let t = 0; t < 30; t += 0.05) {
  assert.equal(round.step(0.05, { x: 1, y: 3 }), null);
  const [foe] = round.foes();
  assert.equal(foe!.y, 1);
  assert.equal(foe!.after, false);
  furthest = Math.max(furthest, foe!.x);
}
assert.equal(furthest, 14);
// In sight, it comes and touches the party, and then lets it be for a while.
const chase = opening(opened, [mark({ path: [] })], { x: 1, y: 3 });
const reached = run(chase, 10, { x: 13, y: 1 });
assert.equal(reached?.touched, "f1");
assert.ok(reached!.t > 0.5 && reached!.t < 3, `${reached!.t}`);
chase.calm("f1");
// A party that stays where it was is left alone; once it has moved on, it is fair game again.
assert.equal(run(chase, 20, { x: 13, y: 1 }), null);
assert.equal(run(chase, 20, { x: 12, y: 1 })?.touched, "f1");
chase.calm("f1");
const again = run(chase, 20, { x: 10, y: 1 });
assert.ok(again && again.t >= DUNGEON_FOE_CALM - 0.1);
// Blind, it only has whoever walks into it, even between two frames.
const blind = opening(opened, [mark({ path: [], sight: 0 })], { x: 11, y: 1 });
assert.equal(run(blind, 7, { x: 11, y: 1 }), null);
assert.equal(run(blind, 7, { x: 12, y: 1 }), null);
assert.equal(blind.step(0.05, { x: 8, y: 1 }), "f1");
// One the party starts beside waits for it to move, and then gives it time to go.
const beside = opening(opened, [mark({ path: [] })], { x: 10, y: 1 });
assert.equal(run(beside, 20, { x: 10, y: 1 }), null);
assert.ok(run(beside, 20, { x: 11, y: 1 })!.t >= DUNGEON_FOE_CALM - 0.1);
// Out of sight for long enough, it goes back to where it stood.
const lost = opening(opened, [mark({ path: [] })], { x: 1, y: 1 });
run(lost, 1, { x: 13, y: 1 });
assert.ok(lost.foes()[0]!.after);
run(lost, 20, { x: 1, y: 1 });
assert.deepEqual([lost.foes()[0]!.after, lost.foes()[0]!.x, lost.foes()[0]!.y], [false, 9, 1]);

// The marks of a game: a Marinara game's own families.
const setup = { marinaraClasses: true, genre: "fantasy", setting: "fantasy" };
let meta: Record<string, unknown> = { gameSetupConfig: setup, gameDungeonMap: map };
const input = () => ({ meta, setup, world: null });
let marks = await dungeonFoeMarks(input());
assert.deepEqual(
  marks.map(({ id, name, members, path, sight }) => [id, name, members.length, path.length, sight]),
  [
    ["f1", "3 × Bandit", 3, 1, 5],
    ["f2", "Old Fang", 1, 0, 6],
  ],
);

// Out of reach of anybody, no fight is theirs; touched, it is with exactly those.
assert.equal(dungeonHeldHere(input()), null);
assert.equal(dungeonMetPatch(meta, marks, { map: "map-9", foe: "f1", x: 2, y: 3 }), null);
const met = dungeonMetPatch(meta, marks, { map: "map-1", foe: "f1", x: 4, y: 3 })!;
meta = { ...meta, ...met.patch };
assert.deepEqual(met.map.at, { x: 4, y: 3 });
const held = dungeonHeldHere(input())!;
assert.deepEqual(held.fight, { key: "p1", area: 0, foe: "f1" });
if (held.setting) {
  assert.equal(held.foes.length, 3);
  assert.ok(held.foes.every((foe) => foe.level === 4));
}
// Fled, they are still there; beaten, they are gone, and stay gone when the party comes back.
meta = { ...meta, gameDungeonFight: held.fight };
assert.equal(gameDungeonFoes({ ...meta, ...dungeonFightEndPatch(meta, "flee") }, map).length, 2);
meta = { ...meta, ...dungeonFightEndPatch(meta, "victory") };
assert.equal(meta.gameDungeonMet, null);
// The story hears which group it was, until another fight ends.
assert.deepEqual(gameDungeonFightOver(meta), { place: "p1", thing: "f1" });
assert.equal(gameDungeonFightOver({ ...meta, ...dungeonFightEndPatch(meta, "victory") }), null);
assert.deepEqual(
  gameDungeonFoes(meta, { ...map, id: "map-2" }).map((foe) => foe.id),
  ["f2"],
);
assert.deepEqual(gameDungeonFoes(gameDungeonFoeGonePatch(meta, map, "f2"), map), []);

// The Game Master's tags.
const tags = readGameDungeonFoeTags(
  'x [foe: place creature="Goblin" count="2" tier="elite" to="2,1" path="2,5; d1"] [foe: send id="f2" to="entrance"] [foe: patrol id=f2] [foe: gone id="zz"]',
);
assert.deepEqual(
  tags.map((tag) => tag.does),
  ["place", "send", "patrol"],
);
marks = await dungeonFoeMarks(input());
meta = { ...meta, ...gameDungeonFoeTagsPatch(meta, { ...map, at: { x: 5, y: 5 } }, tags, marks) };
const now = gameDungeonFoes(meta, map);
// (f2 is behind the shut door: it cannot get to the entrance, and stays)
assert.deepEqual(
  now.map(({ id, x, y }) => [id, x, y]),
  [
    ["f2", 13, 5],
    ["f1", 2, 1],
  ],
);
assert.deepEqual([now[1]!.count, now[1]!.tier, now[1]!.path?.[0]], [2, "elite", { x: 2, y: 5 }]);
assert.deepEqual(readGameDungeonFoeTags('[foe: patrol id="f1" path="1,1 (5, 1) area 2; area 3"]')[0]?.path, [
  "1,1",
  "(5, 1) area 2",
  "area 3",
]);
assert.deepEqual(readGameDungeonFoeTags('[foe: patrol id="f1" path="4,9 12,9"]')[0]?.path, ["4,9", "12,9"]);
const sent = gameDungeonFoeTagsPatch(meta, map, readGameDungeonFoeTags('[foe: patrol id="f1" path="1,1; 5,1"]'), marks);
assert.deepEqual(
  gameDungeonFoes({ ...meta, ...sent }, map).find((foe) => foe.id === "f1"),
  { id: "f1", x: 1, y: 1, creature: "Goblin", count: 2, tier: "elite", path: [{ x: 5, y: 1 }] },
);
// Those who hold an area are only sent.
const area = gameDungeonFoeTagsPatch(meta, map, readGameDungeonFoeTags('[foe: send id="a2" to="9,5"]'), [
  mark({ id: "a2", x: 9, y: 1 }),
]);
assert.deepEqual(gameDungeonFoeMoves({ ...meta, ...area }, map), { a2: { x: 9, y: 5, path: [] } });

const told = gameDungeonFoesPromptText(map, map.foes!, marks, true);
assert.match(told, /f1: 3 × Bandit, level 4, at 9,1, walking to 14,1 and back\./);
assert.match(told, /f2: Old Fang \(hound\), elite, at 13,5, standing there\./);

// A written setting has no bestiary: the placed group is still people, and fights in its own number and name (live
// playtest, 2026-12-31: three grey wolves on the map, and a fourth enemy named after their kind).
const smugglers = { id: "f1", x: 9, y: 1, creature: "Bruiser", name: "Whistle Cave Smugglers", count: 3 };
const strange = { gameDungeonMap: { ...map, foes: [smugglers] } };
const strangeSetup = { genre: "coastal_mystery" };
const drawn = (await dungeonFoeMarks({ ...input(), meta: strange, setup: strangeSetup })).find(({ id }) => id === "f1");
assert.deepEqual(
  drawn?.members.map(({ person }) => person),
  [true, true, true],
);
assert.deepEqual(
  toldFoeEnemies(
    [dungeonPlacedTold(smugglers)],
    [1, 2, 3].map((n) => ({ name: `Whistle Cave Smuggler ${n}` })).concat({ name: "Bruiser" }),
  ).map(({ name }) => name),
  ["Whistle Cave Smuggler 1", "Whistle Cave Smuggler 2", "Whistle Cave Smuggler 3"],
);
const crowd = marinaraFoeFighters({
  foes: [1, 2, 3].map((n) => ({ id: `s${n}`, name: `Smuggler ${n}` })),
  partyLevels: [1],
  partyAverageHp: 30,
  difficulty: "normal",
  keepNumber: 3,
  soften: true,
});
assert.equal(crowd.fighters.length, 3);
assert.ok(crowd.fighters.every((foe) => foe.mods.some((mod) => mod.source === "crowd" && mod.pct! < 0)));

// A boss and the helpers placed beside it fight together, and are gone together.
const court = [
  { id: "f1", x: 9, y: 1, creature: "Goblin" },
  { id: "f2", x: 9, y: 2, creature: "Goblin", count: 2 },
  { id: "f3", x: 2, y: 1, creature: "Goblin" },
];
const throne = { gameDungeonMap: { ...map, foes: court }, gameDungeonMet: { map: map.id, foe: "f1" } };
const both = dungeonHeldHere({ ...input(), meta: { ...meta, gameDungeonFoes: undefined, ...throne } })!;
assert.deepEqual(both.fight.with, ["f2"]);
const after = dungeonFightEndPatch({ ...throne, gameDungeonFight: both.fight }, "victory");
assert.deepEqual(
  gameDungeonFoes({ ...throne, ...after }, { ...map, foes: court }).map(({ id }) => id),
  ["f3"],
);
// A story's own fight, where nothing is fitted: who leads is no weaker than those they lead.
{
  const brief = (id: string, familyId: string, tier: "elite" | "standard", level: number, maxHp: number) => ({
    id,
    name: id,
    hp: maxHp,
    maxHp,
    marinara: { family: { familyId, tier, level } },
  });
  for (const level of [1, 3]) {
    const band = marinaraFoeFighters({
      foes: [
        brief("grim", "cutpurse", "elite", 1, 46),
        brief("one", "cutpurse", "standard", level, 20),
        brief("two", "cutpurse", "standard", level, 18),
      ] as never,
      partyLevels: [1, 1, 1],
      partyAverageHp: 30,
      difficulty: "normal",
      keepAll: true,
      setting: "high_fantasy",
    }).fighters;
    assert.ok(
      band.length === 3 && band.slice(1).every((foe) => foe.level <= band[0]!.level && foe.maxHp < band[0]!.maxHp),
    );
  }
}
console.log("dungeon foes: ok");
