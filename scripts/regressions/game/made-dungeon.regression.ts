/**
 * The doors, traps and chests of a map drawn by hand (Capability API 1.889): what the edits refuse, what stands in the
 * way, keys and force, what a chest gives, traps that stop a walk, the Game Master's tags, and what a second visit finds.
 */
import assert from "node:assert/strict";

import {
  applyGameInventoryOps,
  normalizeGameInventoryStacks,
  DUNGEON_SETS,
  dungeonFromGameDungeonMap,
  dungeonPath,
  gameDungeonBeside,
  gameDungeonMapFromPlaceMap,
  gameDungeonMapSchema,
  gameDungeonToldText,
  gameDungeonUseLine,
  gameDungeonWalkSchema,
  madeDungeonPatch,
  madeDungeonPromptText,
  madeDungeonState,
  madeDungeonStateWithTag,
  madeDungeonWalk,
  madeDungeonWithTag,
  openGameDungeonThing,
  placeMapWithResidents,
  readMadeDungeonTags,
  worldEditsCapabilityMinor,
  worldEditsSchema,
} from "../../../packages/shared/src/index.js";

// A room (left), a one-cell passage with a door in it, and a second room.
const rows = ["#########", "#...#...#", "#.......#", "#...#...#", "#########"];
const hand = {
  id: "m1",
  place: "p1",
  width: 9,
  height: 5,
  ground: rows.join(""),
  entry: { x: 1, y: 2 },
  doors: [{ id: "d1", x: 4, y: 2, name: "iron door", key: "Rusty key" }],
  traps: [{ id: "t1", x: 6, y: 2, what: "darts fly from the wall", dc: 15 }],
  chests: [
    {
      id: "c1",
      x: 7,
      y: 1,
      holds: [{ item: "Silver ring" }, { item: "Torch", count: 3 }],
      money: "12 gold",
      locked: true as const,
      trap: { what: "green gas" },
    },
    { id: "c2", x: 1, y: 1 },
  ],
};
const edits = worldEditsSchema.parse({ editsVersion: 1, maps: [hand] });
assert.equal(worldEditsCapabilityMinor(edits), 889);
assert.equal(
  worldEditsSchema.safeParse({ editsVersion: 1, maps: [{ ...hand, traps: [{ id: "t1", x: 6, y: 2, what: "" }] }] })
    .success,
  false,
);

const enter = (metadata: Record<string, unknown>) =>
  gameDungeonMapSchema.parse(
    gameDungeonMapFromPlaceMap(
      edits.maps![0]!,
      "The Old Crypt",
      DUNGEON_SETS[0]!,
      "map-1",
      "p1",
      undefined,
      madeDungeonState(metadata, "p1"),
    ),
  );
let metadata: Record<string, unknown> = {};
let map = enter(metadata);
const way = (to: { x: number; y: number }) => dungeonPath(dungeonFromGameDungeonMap(map), map.at, to);
const keep = (next: typeof map) => {
  metadata = { ...metadata, ...madeDungeonPatch(metadata, next, map) };
  map = gameDungeonMapSchema.parse(next);
};

// The shut door is in the way; only its key opens it.
assert.equal(way({ x: 5, y: 2 }), null);
assert.deepEqual(
  openGameDungeonThing(map, "d1", () => false),
  { ok: false, why: "locked", name: "iron door" },
);
assert.equal(
  openGameDungeonThing(map, "d9", () => true),
  null,
);
keep({ ...map, at: { x: 3, y: 2 } });
assert.ok(gameDungeonBeside(map, { x: 4, y: 2 }));
const door = openGameDungeonThing(map, "d1", (key) => key === "Rusty key")!;
assert.ok(door.ok && door.key === "Rusty key");
assert.equal(gameDungeonUseLine(door), "They opened the iron door with the Rusty key.");
keep(door.map);
assert.ok(way({ x: 5, y: 2 }));

// A hidden trap stops the walk on it, once.
const sprung = madeDungeonWalk(map, way({ x: 7, y: 2 })!);
assert.deepEqual(sprung.map.at, { x: 6, y: 2 });
assert.deepEqual(sprung.trap, { area: 0, dc: 15, what: "darts fly from the wall" });
// Found first, it is walked round and does nothing.
const found = madeDungeonWithTag(map, readMadeDungeonTags('[trap: found id="t1"]')[0]!);
const round = dungeonPath(dungeonFromGameDungeonMap(found), found.at, { x: 7, y: 2 })!;
assert.ok(round && !round.some((step) => step.x === 6 && step.y === 2));
assert.equal(madeDungeonWalk(found, round).trap, undefined);
assert.equal(madeDungeonWithTag(found, { does: "disarmed", id: "t1" }).traps, undefined);
keep(sprung.map);

// The Game Master is told what is where and what the party has not found.
const told = madeDungeonPromptText(map, ["Perception"]);
assert.match(
  told,
  /c1, the chest \(locked, DC 13 to pick or force; holds Silver ring, 3 Torch, 12 gold; a hidden trap: green gas/,
);
assert.match(told, /d1, the iron door \(open\)/);
assert.match(told, /Perception check/);

// A locked chest without a key stays shut; forced, it gives what it holds and its trap goes off.
const shut = openGameDungeonThing(map, "c1", () => true)!;
assert.ok(!shut.ok && shut.why === "locked");
const chest = openGameDungeonThing(map, "c1", () => false, true)!;
assert.ok(chest.ok && chest.money === "12 gold" && chest.holds?.length === 2 && chest.trap?.what === "green gas");
assert.match(gameDungeonUseLine(chest), /took Silver ring, 3 Torch, 12 gold, in their bags already\. It was trapped/);
keep(chest.map);
const again = openGameDungeonThing(map, "c1", () => true, true)!;
assert.ok(!again.ok && again.why === "empty");
// A letter in a chest carries its text into the bag, where the player reads it (Capability API 1.981).
const letter = { item: "Old letter", text: 'Meet me at the mill.\nBring the "blue" key.' };
const lettered = worldEditsSchema.parse({
  editsVersion: 1,
  maps: [{ ...hand, chests: [{ id: "c1", x: 7, y: 1, holds: [letter, { item: "Torch", text: "" }] }] }],
});
assert.equal(worldEditsCapabilityMinor(lettered), 981);
const letterMap = gameDungeonMapSchema.parse(
  gameDungeonMapFromPlaceMap(lettered.maps![0]!, "The Old Crypt", DUNGEON_SETS[0]!, "map-2", "p1", undefined, null),
);
assert.match(madeDungeonPromptText(letterMap), /The Old letter reads: "Meet me at the mill\. Bring/u);
const read = openGameDungeonThing(letterMap, "c1", () => false)!;
assert.ok(read.ok && read.holds?.[0]?.text === letter.text && read.holds[1]?.text === undefined);
assert.match(gameDungeonUseLine(read), /The Old letter reads: "Meet me/u);
let ids = 0;
const withText = (text?: string) => ({ op: "add" as const, name: "Letter", count: 1, ...(text ? { text } : {}) });
const bag = applyGameInventoryOps(
  [],
  [withText("One"), withText("Two"), withText("Two"), withText()],
  () => `s${++ids}`,
);
assert.deepEqual(
  normalizeGameInventoryStacks(bag.stacks).map(({ text, quantity }) => [text, quantity]),
  [
    ["One", 1],
    ["Two", 2],
    [undefined, 1],
  ],
);

// Unlocked by a tag, it opens by hand.
const plain = openGameDungeonThing(map, "c2", () => false)!;
assert.ok(plain.ok && plain.holds?.length === 0);

// A second visit finds it as it was left.
map = enter(metadata);
assert.equal(map.doors![0]!.open, true);
assert.equal(map.traps, undefined);
assert.ok(map.chests![0]!.empty && !map.chests![0]!.locked && !map.chests![0]!.trap);
assert.equal(map.chests![1]!.empty, undefined);

// The story unlocks a door of a place the party is not in.
const [tag] = readMadeDungeonTags(
  '[map: unlock id="d1" place="The Old Crypt"] [map: unlock area=2] [trap: found area=1]',
);
assert.deepEqual(tag, { does: "unlock", id: "d1", place: "The Old Crypt" });
assert.equal(readMadeDungeonTags("[map: unlock area=2] [trap: found area=1]").length, 0);
assert.equal(enter(madeDungeonStateWithTag({}, "p1", tag!)).doors![0]!.open, true);
assert.equal(enter({}).doors![0]!.open, undefined);

// What was opened is told even after the party has left.
const walk = gameDungeonWalkSchema.parse({
  id: "w",
  map: "map-1",
  from: map.at,
  to: map.at,
  minutes: 0,
  cells: 0,
  place: "p1",
  opened: ["d1"],
  did: ["They opened the iron door with the Rusty key."],
});
assert.match(gameDungeonToldText(null, walk, "The Old Crypt"), /opened the iron door.*has left The Old Crypt/);
assert.match(gameDungeonToldText(map, walk, null), /^The party is in The Old Crypt\. They opened/);
console.log("made-dungeon ok");

// Whoever lives at a place stands on its map though its maker drew no spot for them, and nobody twice.
{
  const drawn = { id: "m9", place: "p1", width: 9, height: 5, ground: rows.join(""), entry: { x: 1, y: 2 } } as never;
  const first = placeMapWithResidents(drawn, ["own-ann"]);
  assert.match(JSON.stringify(first), /own-ann/);
  assert.equal(JSON.stringify(placeMapWithResidents(first, ["own-ann"])).split("own-ann").length, 2);
  assert.deepEqual(placeMapWithResidents(drawn, []), drawn);
}
// A maker's own objects need the Engine that knows them, and keep their slot past the ninth.
{
  const words = { props: [null, null, null, null, null, null, null, null, "Portrait", "Mirror", "Oddment"] };
  const own = { id: "m8", place: "p1", width: 9, height: 5, ground: rows.join(""), entry: { x: 1, y: 2 }, words };
  const edits = worldEditsSchema.parse({
    editsVersion: 1,
    maps: [
      {
        ...own,
        props: [
          { tile: "dn_prop8", x: 1, y: 1 },
          { tile: "dn_prop10", x: 2, y: 1 },
        ],
      },
    ],
  });
  assert.equal(worldEditsCapabilityMinor(edits), 981);
  const set = DUNGEON_SETS.find((each) => each.id === "building_manor")!;
  const map = gameDungeonMapSchema.parse(
    gameDungeonMapFromPlaceMap(edits.maps![0]!, "Manor", set, "a", "p1", undefined, null),
  );
  assert.deepEqual(
    dungeonFromGameDungeonMap(map).props.filter((prop) => prop >= 0),
    [8, 10],
  );
}

// A text is read where it stands, on a wall too, and the Game Master knows what it says (Capability API 1.982).
const written = worldEditsSchema.parse({
  editsVersion: 1,
  maps: [{ ...hand, texts: [{ id: "n1", x: 1, y: 0, name: "the inscription", text: "Here lies\nno one." }] }],
});
assert.equal(worldEditsCapabilityMinor(written), 982);
const carved = gameDungeonMapSchema.parse(
  gameDungeonMapFromPlaceMap(written.maps![0]!, "The Old Crypt", DUNGEON_SETS[0]!, "map-1", "p1", undefined, null),
);
assert.match(madeDungeonPromptText(carved), /n1, the inscription \(not read yet\).*Here lies no one/u);
const readIt = openGameDungeonThing(carved, "n1", () => false);
assert.ok(readIt?.ok && readIt.text === "Here lies\nno one." && readIt.map.texts![0]!.read);
assert.match(gameDungeonUseLine(readIt), /The player read the inscription/u);
assert.equal(openGameDungeonThing(readIt.map, "n1", () => false)?.ok && readIt.map.texts!.length, 1);
assert.deepEqual(readMadeDungeonTags('[map: open id="n1"]'), [{ does: "open", id: "n1" }]);
