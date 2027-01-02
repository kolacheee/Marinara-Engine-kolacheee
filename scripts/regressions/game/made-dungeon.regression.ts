/**
 * The doors, traps and chests of a map drawn by hand (Capability API 1.889): what the edits refuse, what stands in the
 * way, keys and force, what a chest gives, traps that stop a walk, the Game Master's tags, and what a second visit finds.
 * Generated floors get their searchable containers the same way (dungeon-finds.ts, 2027-01-02).
 */
import assert from "node:assert/strict";

import {
  DUNGEON_SETS,
  WORLD_STARTER_KITS,
  checkWorldBrief,
  compileGameWorld,
  dungeonLore,
  dungeonStrangers,
  dungeonSecrets,
  dungeonHazards,
  dungeonHazardWalkLines,
  dungeonHazardsPromptText,
  useGameDungeonFixture,
  generateDungeonMap,
  gameDungeonMapFromDungeon,
  dungeonSecretsPromptText,
  gameDungeonSecretFound,
  dungeonStrangersPromptText,
  parseWorldKit,
  worldSites,
  dungeonFinds,
  dungeonMapWords,
  dungeonSetForPlace,
  gameDungeonSiteMap,
  madeDungeonKey,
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
// A generated floor: its chests, desks and crates are things to open, filled from the setting's loot; a locked one's
// key, where it has one on the floor, is in another that is not locked; what was taken stays taken on a second visit.
const loot = { common: ["Rope"], uncommon: ["Lantern"], rare: ["Silver ring"], epic: ["Crown"], legendary: ["Relic"] };
const hall = { ...gameDungeonSiteMap({ setId: "building_keep", name: "Old keep", siteSeed: 1007, id: "g1" }), place: "k1" };
const finds = dungeonFinds(hall, { loot, coin: "copper" });
assert.ok((finds.chests?.length ?? 0) >= 2, "a keep has things to search");
assert.deepEqual(dungeonFinds(hall, { loot, coin: "copper" }), finds, "the same floor holds the same finds");
const cells = dungeonFromGameDungeonMap(hall);
for (const chest of finds.chests!) {
  assert.ok(cells.props[chest.y * cells.width + chest.x]! >= 0, "a find is a prop the floor already draws");
  if (chest.key && !chest.locked) assert.fail("a key only on a locked one");
  if (chest.key) assert.ok(finds.chests!.some((other) => !other.locked && other.holds.some((held) => held.item === chest.key)));
}
const cave = { ...gameDungeonSiteMap({ setId: "cave_lava", name: "Fire cave", siteSeed: 1007, id: "g2" }), place: "c1" };
assert.deepEqual(dungeonFinds(cave, { loot, coin: "copper" }), {}, "a cave nobody lives in has no treasure");
const onKeep = { ...hall, ...finds };
const first = finds.chests!.find((chest) => !chest.locked)!;
const opened = openGameDungeonThing(onKeep, first.id, () => false);
assert.ok(opened?.ok && opened.map);
const kept2 = madeDungeonPatch({}, opened.map, onKeep);
assert.ok(kept2.gameMadeDungeons, "a generated floor keeps what became of its finds");
assert.match(madeDungeonKey(hall)!, /^k1[@#]\d$/u, "kept by place and level");
const revisit = dungeonFinds(hall, { loot, coin: "copper", metadata: kept2 });
assert.equal(revisit.chests!.find((chest) => chest.id === first.id)!.empty, true, "what was taken stays taken");
// A sub-setting's condition is kept on the floor and said in its words (zombie ivy, nuclear-winter frost).
const iced = gameDungeonMapSchema.parse({ ...hall, variant: "frozen" });
assert.match(dungeonMapWords(dungeonFromGameDungeonMap(iced)), /icicles/u);
assert.doesNotMatch(dungeonMapWords(dungeonFromGameDungeonMap(hall)), /icicles/u);
// Sub-settings' own places to explore: a Wild West silver mine and Boot Hill, a pirate's hidden cove.
assert.equal(dungeonSetForPlace({ name: "Dead Horse", tags: ["silver_mine"] }, "jazz_age")?.id, "cave_rock");
assert.equal(dungeonSetForPlace({ name: "Boot Hill", tags: ["boot_hill"] }, "jazz_age")?.id, "dungeon_crypt");
assert.equal(dungeonSetForPlace({ name: "Cutthroat Cove", tags: ["hidden_cove"] }, "fantasy")?.id, "cave_rock");
assert.equal(dungeonSetForPlace({ name: "The Lucky Star", tags: ["saloon"] }, "jazz_age"), null);
// Step 2: a planned building's locked room gets a real door, its key in a container outside every locked room.
{
  const keep = { ...gameDungeonSiteMap({ setId: "building_keep", name: "Old keep", siteSeed: 3007, id: "g3" }), place: "k2" };
  assert.ok(keep.locks?.length, "this keep plans a locked room");
  const shut = dungeonFinds(keep, { loot, coin: "copper" });
  const door = shut.doors![0]!;
  assert.ok(door.key && shut.chests!.some((chest) => !chest.locked && chest.holds.some((held) => held.item === door.key)));
  assert.equal(shut.locks, undefined, "the plan's own lock gives way to the door");
  const walled = { ...keep, ...shut };
  // The door stands in a one-cell doorway, walls on both sides, and shuts its room off until it is opened.
  const cellsOf = (map: typeof walled) => dungeonFromGameDungeonMap(map);
  const closedCells = cellsOf(walled);
  const wallAt = (x: number, y: number) => ["wall", "rock"].includes(closedCells.ground[y * closedCells.width + x]!);
  assert.ok((wallAt(door.x - 1, door.y) && wallAt(door.x + 1, door.y)) || (wallAt(door.x, door.y - 1) && wallAt(door.x, door.y + 1)), "the door is in a wall");
  const reached = (map: typeof walled) => {
    const cells = cellsOf(map);
    return cells.rooms.filter((room) => {
      for (let y = room.y; y < room.y + room.h; y++)
        for (let x = room.x; x < room.x + room.w; x++)
          if (cells.ground[y * cells.width + x] === "floor" && cells.props[y * cells.width + x] < 0)
            return !!dungeonPath(cells, map.at, { x, y }) || (x === map.at.x && y === map.at.y);
      return false;
    }).length;
  };
  const opened = { ...walled, doors: walled.doors!.map((each) => ({ ...each, open: true as const })) };
  assert.ok(reached(walled) < reached(opened), "a closed door shuts its room off");
  assert.match(madeDungeonPromptText(walled), new RegExp(`opens with the ${door.key}`, "u"), "the GM knows the door and its key");
  // A carved floor with a room that has one way in may lock it too.
  const sewer = { ...gameDungeonSiteMap({ setId: "dungeon_sewer", name: "Old sewer", siteSeed: 7007, id: "g4" }), place: "s1" };
  assert.ok(dungeonFinds(sewer, { loot, coin: "copper" }).doors?.length, "a carved sewer can shut a room");
}
// Step 4: a page from the world's history goes in a desk, shelf or grave, and is kept on the map the game saves.
{
  const letter = { title: "Old letter with a map", text: "A rough map on it marks Grey Barrow, to the north of Old keep.", place: "site9" };
  const read = dungeonFinds(hall, { loot, coin: "copper", lore: [letter] });
  const holder = read.chests!.find((chest) => chest.lore);
  assert.ok(holder, "a reading find holds the letter");
  assert.deepEqual(holder.lore, letter);
  assert.ok(holder.empty || holder.holds.some((held) => held.item === letter.title), "the letter is among what it holds");
  assert.deepEqual(gameDungeonMapSchema.parse({ ...hall, ...read }).chests!.find((chest) => chest.lore)!.lore, letter, "the saved map keeps it");
}
// A page tells a place's own story from the world (its town's founding and fortunes), and a map page the story of
// the place it marks, which it reveals only while the party does not know it yet.
{
  const kit = parseWorldKit(WORLD_STARTER_KITS.find((each) => each.id === "high_fantasy")!);
  assert.ok(kit.ok);
  const checked = checkWorldBrief(kit.kit, {
    briefVersion: 1,
    premise: "x",
    peopleNames: kit.kit.cultures.map((culture) => ({ culture: culture.id, given: ["Ama", "Tobin"], family: ["Holt"], order: "given-family" as const })),
  });
  assert.ok(checked.ok);
  const inputs = { kit: kit.kit, seed: 11, grounding: "expand" as const, brief: checked.brief };
  const game = { ...inputs, world: compileGameWorld(inputs) };
  const site = worldSites(game)[0]!;
  const pages = dungeonLore(game, site.id, []);
  assert.match(pages[0]!.text, new RegExp(`^It tells the story of ${site.name}\\. When `, "u"), "the page tells how the place began");
  const mapPage = pages.find((page) => page.place)!;
  assert.ok(mapPage, "a nearby place the party has not found is marked");
  const marked = game.world.places.find((place) => place.id === mapPage.place)!;
  assert.match(mapPage.text, new RegExp(`marks ${marked.name}, to the [a-z-]+ of ${site.name}\\. \\S`, "u"), "and tells that place's story too");
  assert.deepEqual(dungeonLore(game, site.id, []), pages, "the same place always holds the same pages");
  assert.ok(!dungeonLore(game, site.id, [mapPage.place!]).some((page) => page.place === mapPage.place), "a known place is not marked again");
}
// Step 5: people who are not hostile stand on open floor, raiders keep a prisoner, and what each knows is true.
{
  const names = { given: ["Ama", "Tobin", "Mira", "Oswin"], family: ["Holt", "Drey"], order: "given-family" as const };
  let prisoners = 0, rivals = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const base = { ...gameDungeonSiteMap({ setId: "building_keep", name: "Old keep", siteSeed: seed * 1000 + 7, id: `s${seed}` }), place: `k${seed}` };
    const floor = { ...base, ...dungeonFinds(base, { loot, coin: "copper" }) };
    const met = dungeonStrangers(floor, { raiders: true, origin: "keep", names });
    assert.deepEqual(dungeonStrangers(floor, { raiders: true, origin: "keep", names }), met, "the same floor, the same people");
    const cells = dungeonFromGameDungeonMap(floor);
    for (const group of met) {
      assert.equal(cells.ground[group.y * cells.width + group.x], "floor");
      assert.ok(cells.props[group.y * cells.width + group.x]! < 0, "nobody stands on a prop");
      assert.notEqual(group.kind, "hermit", "raiders drive hermits out");
      if (group.kind === "prisoner") prisoners++;
      if (group.kind === "rivals") (rivals++, assert.equal(group.names.length, 3));
      if (group.knows?.includes(" key ")) assert.ok(floor.chests!.some((chest) => group.knows!.includes(chest.name)));
    }
    if (met.length) assert.match(dungeonStrangersPromptText({ ...floor, strangers: met }), /NOT HOSTILE[\s\S]*In (area \d+|a passage): /u);
  }
  assert.ok(prisoners >= 5 && rivals >= 3, `raiders keep prisoners and rival parties turn up (${prisoners}, ${rivals})`);
  assert.deepEqual(dungeonStrangers(hall, { raiders: false, origin: "keep", names: { ...names, given: [] } }), [], "no names, nobody");
}
// Hidden doors (dungeon step 6): a shortcut saves a long walk, a hidden room holds a stash, both stay shut until found,
// and what was found stays found on the next visit.
{
  let shortcuts = 0, rooms = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const base = { ...gameDungeonSiteMap({ setId: "building_keep", name: "Old keep", siteSeed: seed * 1000 + 7, id: `s${seed}` }), place: `k${seed}` };
    const floor = { ...base, ...dungeonFinds(base, { loot, coin: "copper" }) };
    const hid = dungeonSecrets(floor, { loot, coin: "copper" });
    assert.deepEqual(dungeonSecrets(floor, { loot, coin: "copper" }), hid, "the same floor, the same secrets");
    if (!hid.secrets) continue;
    const map = { ...floor, ...hid };
    const cells = dungeonFromGameDungeonMap(map);
    for (const secret of map.secrets!) {
      assert.notEqual(cells.ground[secret.y * cells.width + secret.x], "floor", "a secret door is shut until found");
      const opened = gameDungeonSecretFound(map, secret.id);
      const after = dungeonFromGameDungeonMap(opened);
      assert.equal(after.ground[secret.y * after.width + secret.x], "floor", "found, the door opens");
      assert.ok(opened.secrets!.find((each) => each.id === secret.id)!.found);
      if (secret.kind === "shortcut") {
        shortcuts++;
const len = 1 + (secret.room ? secret.room.w * secret.room.h : 0);
        const across = !secret.room ? after.ground[(secret.y - 1) * after.width + secret.x] === "floor" && after.ground[(secret.y + 1) * after.width + secret.x] === "floor" : secret.room.h > 1;
        const [a, b] = across
          ? [{ x: secret.x, y: secret.y - 1 }, { x: secret.x, y: secret.y + len }]
          : [{ x: secret.x - 1, y: secret.y }, { x: secret.x + len, y: secret.y }];
        assert.ok((dungeonPath(cells, a, b)?.length ?? 99) >= 12 && dungeonPath(after, a, b)!.length <= len + 1, "a shortcut saves a long walk");
      } else {
        rooms++;
        assert.ok(secret.stash && !map.chests!.some((chest) => chest.id === secret.stash!.id), "the stash is not on the map before");
        assert.ok(opened.chests!.some((chest) => chest.id === secret.stash!.id), "found, the stash is on the map");
        const side = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => ({ x: secret.x + dx!, y: secret.y + dy! })).find((c) => cells.ground[c.y * cells.width + c.x] === "floor")!;
        assert.ok(dungeonPath(after, side, secret.room!.x === secret.stash.x && secret.room!.y === secret.stash.y ? { x: secret.room!.x + 1, y: secret.room!.y } : secret.room!), "the party can walk in beside the stash");
      }
      // the Game Master's tag opens it as well, and the next visit finds it open
      const tagged = madeDungeonWithTag(map, readMadeDungeonTags(`[secret: found id="${secret.id}"]`)[0]!);
      assert.ok(tagged.secrets!.find((each) => each.id === secret.id)!.found, "the tag opens it");
      const stored = madeDungeonPatch({}, opened, map);
      const again = { ...floor, ...dungeonSecrets(floor, { loot, coin: "copper", metadata: stored as Record<string, unknown> }) };
      assert.ok(again.secrets!.find((each) => each.id === secret.id)!.found, "found stays found");
    }
    assert.match(dungeonSecretsPromptText(map, ["Perception"]), /HIDDEN ON THIS MAP[\s\S]*Perception check/u);
  }
  assert.ok(shortcuts >= 5 && rooms >= 5, `keeps get shortcuts and hidden rooms (${shortcuts}, ${rooms})`);
  const cave = { ...gameDungeonSiteMap({ setId: "cave_rock", name: "Cave", siteSeed: 5, id: "cv" }), place: "cv" };
  assert.ok(!(dungeonSecrets(cave, { loot }).secrets ?? []).some((secret) => secret.kind === "room"), "no hidden rooms in caves");
}
// Hazards and fixtures (dungeon step 7): rubble, barred gates and flooded passages have no lock and open only by force or by
// their lever or valve, which the party reaches without passing them; dark rooms and bad air are told with the walk.
{
  const seen = { rubble: 0, bar: 0, flood: 0, dark: 0, gas: 0 };
  for (const set of ["building_keep", "dungeon_sewer", "dungeon_crypt", "cave_rock"])
    for (let seed = 1; seed <= 12; seed++) {
      let floor = { ...gameDungeonMapFromDungeon(generateDungeonMap(set, seed, "medium"), "Site", "qc"), place: `${set}${seed}` };
      floor = { ...floor, ...dungeonFinds(floor, { loot, coin: "copper", traps: true }) };
      const got = dungeonHazards(floor);
      assert.deepEqual(dungeonHazards(floor), got, "the same floor, the same hazards");
      if (!got.doors && !got.hazards) continue;
      const map = { ...floor, ...got };
      for (const door of (map.doors ?? []).filter((each) => each.how)) {
        seen[door.how!]++;
        assert.equal(door.key, undefined);
        const tried = openGameDungeonThing({ ...map, at: door }, door.id, () => true);
        assert.ok(tried && !tried.ok, `the ${door.name} has no lock a key opens`);
        assert.ok(openGameDungeonThing(map, door.id, () => false, true)?.ok, "force opens it");
        if (door.by) {
          const fixture = map.fixtures!.find((each) => each.id === door.by)!;
          assert.equal(fixture.opens, door.id);
          const cells = dungeonFromGameDungeonMap(map);
          assert.ok(dungeonPath(cells, cells.entrance, { x: fixture.x, y: fixture.y + 1 }), `the ${fixture.name} is reached without passing the ${door.name}`);
          const used = useGameDungeonFixture(map, fixture.id)!;
          assert.ok(used.map.doors!.find((each) => each.id === door.id)!.open, `the ${fixture.name} opens the ${door.name}`);
          if (door.how === "flood") {
            assert.equal(map.ground[door.y * map.width + door.x], "~", "a flooded passage is water");
            assert.equal(used.map.ground[door.y * map.width + door.x], ".", "the valve drains it");
          }
          const stored = madeDungeonPatch({}, used.map, map) as Record<string, unknown>;
          const again = { ...floor, ...dungeonHazards(floor, { metadata: stored }) };
          assert.ok(again.doors!.find((each) => each.id === door.id)!.open && again.fixtures!.find((each) => each.id === fixture.id)!.used, "what was used stays used");
        }
      }
      for (const hazard of map.hazards ?? []) {
        seen[hazard.kind]++;
        const room = map.rooms[hazard.room]!;
        const inside = { x: room.x + 1, y: room.y + 1 };
        const lines = dungeonHazardWalkLines(map, [inside], { x: room.x - 5, y: room.y - 5 });
        assert.match(lines.join(" "), hazard.kind === "dark" ? /pitch dark/u : /air is bad[\s\S]*save/u, "walking in is told");
        assert.deepEqual(dungeonHazardWalkLines(map, [inside], inside), [], "staying in the room is not told again");
      }
      assert.match(dungeonHazardsPromptText(map) + madeDungeonPromptText(map), /FIXTURES AND HAZARDS|rubble|barred|flooded/u);
    }
  assert.ok(Object.values(seen).every((count) => count >= 2), `every kind turns up (${JSON.stringify(seen)})`);
}
console.log("made-dungeon ok");

// Whoever lives at a place stands on its map though its maker drew no spot for them, and nobody twice.
{
  const drawn = { id: "m9", place: "p1", width: 9, height: 5, ground: rows.join(""), entry: { x: 1, y: 2 } } as never;
  const first = placeMapWithResidents(drawn, ["own-ann"]);
  assert.match(JSON.stringify(first), /own-ann/);
  assert.equal(JSON.stringify(placeMapWithResidents(first, ["own-ann"])).split("own-ann").length, 2);
  assert.deepEqual(placeMapWithResidents(drawn, []), drawn);
}
