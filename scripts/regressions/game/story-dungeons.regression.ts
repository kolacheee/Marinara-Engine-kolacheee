/** Dungeons the story makes up get a spot on the map to travel to (the owner, 2026-12-25). */
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  namedDungeonSet,
  WORLD_GENERATOR_VERSION,
  WORLD_STARTER_KITS,
  parseWorldKit,
  readGameDungeonTags,
  roadsFrom,
  worldBriefSchema,
  worldRoamOpen,
  worldHistory,
  worldPresent,
  worldSites,
  WORLD_DAYS_PER_CELL,
  worldStoryDungeonSpot,
  worldBesideOnStarMap,
  worldStoryDungeonsText,
  worldTown,
  worldTrip,
} from "../../../packages/shared/src/index.js";

assert.deepEqual(
  readGameDungeonTags('[map: found name="The Drowned Mine" kind="cave" near="Hollin" way="north" days="2"]'),
  [{ reveal: true, name: "The Drowned Mine", found: { kind: "cave", near: "Hollin", way: "north", days: 2 } }],
);

// A look by the name: a pit is a mine, and what says nothing of itself is no crypt today.
for (const [name, kind, family, set] of [
  ["Kettle Pit", "dungeon", "modern", "cave_rock"],
  ["The Depot", "dungeon", "modern", "dungeon_sewer"],
  ["Wexley Barrow", "dungeon", "fantasy", "dungeon_crypt"],
  ["The Pale Throat", "cave", "fantasy", "cave_rock"],
  // (Sonnet D&D playtest, 2026-12-27: a watchtower with a crypt chapel in it)
  ["The Old Watchtower", "dungeon", "fantasy", "building_keep"],
  ["The Old Waystation", "dungeon", "fantasy", "building_manor"],
] as const)
  assert.equal(namedDungeonSet({ name, kind }, family).id, set, name);

// A hamlet between two towns has a road to both, and none to what lies behind one of them.
{
  const town = (id: string, x: number) => ({ id, rank: 0, at: { x, y: 10 } });
  const land = {
    world: { places: [town("near", 10), town("behind", 4), town("ahead", 18), { id: "cave", at: { x: 12, y: 10 } }] },
  };
  assert.deepEqual(
    roadsFrom(land as never, { x: 13, y: 10 }).map((place) => place.id),
    ["near", "ahead"],
  );
}

const dir = mkdtempSync(join(tmpdir(), "marinara-story-dungeons-"));
process.env.DATA_DIR = dir;
process.env.FILE_STORAGE_DIR = join(dir, "storage");
process.env.MARINARA_ENV_FILE = join(dir, ".env");
process.env.MARINARA_LITE = "true";
const { getDB, closeDB } = await import("../../../packages/server/src/db/connection.js");
const { createChatsStorage } = await import("../../../packages/server/src/services/storage/chats.storage.js");
const { createOverworld } = await import("../../../packages/server/src/services/game/overworld.service.js");
const { createGamePlaces } = await import("../../../packages/server/src/services/game/game-map.service.js");
const { loadGameWorld, saveGameWorldSnapshot } =
  await import("../../../packages/server/src/services/game/game-world.service.js");
const { keepStoryDungeons } = await import("../../../packages/server/src/services/game/story-dungeons.service.js");

const db = await getDB();
try {
  const chats = createChatsStorage(db);
  for (const id of ["high_fantasy", "modern_day", "space_opera", "cyberpunk"]) {
    const parsed = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.id === id)!);
    assert.ok(parsed.ok, id);
    const chat = (await chats.create({ name: id, mode: "game", characterIds: [] }))!;
    await chats.patchMetadata(chat.id, {
      gameWorldKit: parsed.kit,
      gameWorld: {
        seed: 5,
        generatorVersion: WORLD_GENERATOR_VERSION,
        grounding: "expand",
        brief: worldBriefSchema.parse({ briefVersion: 1, premise: "A busy port.", places: [] }),
      },
      gameSetupConfig: { genre: id, partyCharacterIds: [] },
      gameTime: { day: 1, hour: 9, minute: 0 },
    });
    const meta = async () => JSON.parse((await chats.getById(chat.id))!.metadata as string) as Record<string, any>;
    await saveGameWorldSnapshot(db, chat.id, await meta());
    const world = async () => (await loadGameWorld(db, chat.id, await meta()))!;
    const first = await world();
    const town = first.world.places.find((place) => place.rank !== undefined)!;
    const tell = async (content: string) => {
      const reply = (await chats.createMessage({ chatId: chat.id, role: "assistant", content }))!;
      await keepStoryDungeons(db, { chatId: chat.id, messageId: reply.id, reply: content });
      return reply.id as string;
    };
    const dungeons = async () => (await world()).world.places.filter((place) => place.dungeon && !place.hold);

    // A quest tells of one: it stands on ground the party can walk, near the town, and can be travelled to.
    const quest = await tell(
      `[place: name="${town.name}" result="ok"] Go there. [map: found name="The Pale Throat" kind="cave" near="${town.name}"]`,
    );
    const [throat] = await dungeons();
    assert.equal(throat?.name, "The Pale Throat", id);
    const now = await world();
    assert.ok(worldRoamOpen(first, throat!.at), `${id}: it can be walked to`);
    assert.ok(Math.hypot(throat!.at.x - town.at.x, throat!.at.y - town.at.y) < 8, `${id}: near the town`);
    assert.ok(worldSites(now).some((site) => site.id === throat!.id));
    assert.ok(worldTrip(now, town.id, throat!.id)!.days > 0, `${id}: a trip leads there`);
    assert.equal(now.world.places.length, first.world.places.length + 1, "the rest of the world stands");

    // Told of and gone to in one reply, the party stands at it, out of the town's streets.
    assert.equal((await meta()).gameWorldAt ?? null, null, `${id}: only told of so far`);
    await chats.patchMetadata(chat.id, { gameWorldView: "town" });
    const gone = await tell(
      `[place: name="The road to Cairn Hollin"] [map: found name="Cairn Hollin" kind="cave"] [place: name="Cairn Hollin" result="ok"]`,
    );
    const cairn = (await dungeons()).find((place) => place.name === "Cairn Hollin")!;
    assert.equal((await meta()).gameWorldAt?.near, cairn.id, `${id}: it came to the cairn`);
    assert.equal((await meta()).gameWorldView, "overworld");
    // Named by its place tag alone, it is gone to as well.
    await chats.patchMetadata(chat.id, { gameWorldView: "town" });
    await createOverworld(db).overworldTripTold(chat.id, "The Pale Throat", 0.1);
    assert.equal((await meta()).gameWorldAt?.near, throat!.id);
    assert.equal((await meta()).gameWorldView, "overworld");
    // A road forty minutes out that the reply put on the map joined to the town is out of it, and a milestone always is;
    // a road merely named is a street (playtest N25, 2026-12-31: "Upland Road" stayed the town's streets on screen).
    // On a star map it is still on the colony's world, never out in open space.
    for (const [name, days, joined, out] of [
      ["Upland Road", 40 / 1440, true, true],
      ["Abbey Road", 40 / 1440, false, false],
      ["First Milestone", 0, false, true],
      ["Mill Lane", 0, true, false],
    ] as const) {
      await chats.patchMetadata(chat.id, { gameWorldView: "town", gameWorldAt: null });
      await createOverworld(db).overworldTripTold(chat.id, name, days, name, [name], joined);
      assert.equal((await meta()).gameWorldView, out && id !== "space_opera" ? "overworld" : "town", `${id}: ${name}`);
    }
    // Told in orbit over a world or drifting off it, the ship is at that world on the star map, whatever it was at
    // before, and out of its streets; and from a sun no lane touches it can still fly on (space playtest, 2027-01-02).
    if (id === "space_opera") {
      const far = first.world.places.findLast((place) => place.rank !== undefined && place.id !== town.id)!;
      assert.equal(worldBesideOnStarMap(first, `The ${far.name} lane`, 6)?.id, far.id, "six days flown on its lane");
      assert.equal(worldBesideOnStarMap(first, `The ${far.name} lane`, 0.2), undefined, "only set out on it");
      for (const name of [`${far.name} orbit`, `Nebula off ${far.name}`]) {
        await chats.patchMetadata(chat.id, { gameWorldView: "town", gameWorldAt: null });
        await createOverworld(db).overworldTripTold(
          chat.id,
          name,
          2 / 24,
          undefined,
          [name],
          false,
          false,
          undefined,
          true,
        );
        const now = await meta();
        assert.deepEqual(
          [now.gameWorldView, now.gameWorldAt?.near, now.gameWorldAt?.place],
          ["overworld", far.id, name],
        );
      }
      const sun = first.world.places.find(
        (place) => !first.world.links.some((link) => link.from === place.id || link.to === place.id),
      );
      if (sun) assert.ok(worldTrip(first, sun.id, far.id), `${sun.name}: a way on`);
      await chats.patchMetadata(chat.id, { gameWorldView: "town", gameWorldAt: null });
    }
    // A spot named out in the land before is gone back to from beside another town, not made again there (Werewolf
    // playtest 2027-01-01: "Gravel Tongue" by one town came up a second time outside another).
    const upland = (
      (await meta()).gameOutSpots as { x: number; y: number; near: string; place: string }[] | undefined
    )?.find((each) => each.place === "Upland Road");
    if (id !== "space_opera") assert.ok(upland, `${id}: the spot out in the land is kept`);
    const other = first.world.places.find((place) => place.rank !== undefined && place.id !== upland?.near);
    if (upland && other) {
      await chats.patchMetadata(chat.id, {
        gameWorldView: "overworld",
        gameWorldAt: { ...other.at, near: other.id, place: other.name },
      });
      await createOverworld(db).overworldTripTold(
        chat.id,
        "Upland Road",
        3 / 24,
        "Upland Road",
        ["Upland Road"],
        false,
        false,
        undefined,
        true,
      );
      const back = (await meta()).gameWorldAt as { x: number; y: number; near: string };
      assert.deepEqual(
        [back.x, back.y, back.near],
        [upland.x, upland.y, upland.near],
        `${id}: back at the spot it knew`,
      );
    }
    await chats.removeMessage(gone);
    await keepStoryDungeons(db, { chatId: chat.id, messageId: gone, reply: "Nothing." });
    await chats.patchMetadata(chat.id, { gameWorldAt: null });

    // One only noted as a fact of the world is told of too; an inn is not one.
    const noted = await tell(
      `[world: fact="place" name="Gallowmere Cairn" in="${town.name}" result="ok"] [world: fact="place" name="The Grey Goose" in="${town.name}" result="ok"]`,
    );
    assert.deepEqual(
      (await dungeons()).map((place) => place.name),
      ["The Pale Throat", "Gallowmere Cairn"],
    );
    await keepStoryDungeons(db, { chatId: chat.id, messageId: noted, reply: "Nothing." });

    assert.match(worldStoryDungeonsText(now), /The Pale Throat \([\d.]+ (?:days|h) from .+\)/u, `${id}: how far it is`);

    // Told again it stays; the same reply told without it takes it away.
    await keepStoryDungeons(db, { chatId: chat.id, messageId: quest, reply: '[map: found name="the pale throat"]' });
    assert.deepEqual((await dungeons())[0]?.at, throat!.at);
    await keepStoryDungeons(db, { chatId: chat.id, messageId: quest, reply: "Nothing." });
    assert.deepEqual(await dungeons(), []);
    assert.equal("dungeons" in (await meta()).gameWorld, false);

    // Found far off and reached in minutes, it moves to where the walk ended (playtest N40, 2026-12-31).
    const foundWheel = await tell(`[map: found name="Split Wheel" kind="dungeon" near="${town.name}" days="3"]`);
    const farWheel = (await dungeons()).find((each) => each.name === "Split Wheel")!;
    const townAt = town.at;
    const off = (at: { x: number; y: number }) => Math.hypot(at.x - townAt.x, at.y - townAt.y);
    const cameWheel = await tell(
      '[map: kind="dungeon" name="Split Wheel"] [world: minutes="18"] The mill stands by the road.',
    );
    const nearWheel = (await dungeons()).find((each) => each.name === "Split Wheel")!;
    assert.ok(off(nearWheel.at) <= Math.max(2, off(farWheel.at) / 2), `${id}: walked to in 18 minutes, it is near`);
    await chats.removeMessage(cameWheel);
    await chats.removeMessage(foundWheel);
    await tell("Back in town.");
    // A town's own crypt stays in town; a ruin gone into from there gets a spot, and the party stands at it.
    await tell('[map: kind="dungeon" name="The Old Crypt"]');
    assert.deepEqual(await dungeons(), [], "a crypt under the town");
    const opened = await tell('[map: kind="dungeon" name="The Broken Gate"]');
    const [gate] = await dungeons();
    assert.equal(gate?.name, "The Broken Gate");
    const overworld = createOverworld(db);
    assert.equal((await overworld.overworldPlace(chat.id, await meta(), await world())).here, gate!.id);
    // Out at the ruin nobody lets rooms; a reply that comes back to town asks what the town's card does.
    const rooms = async (place?: string) => overworld.overworldRoomsAsk(chat.id, await meta(), await world(), place);
    assert.equal(await rooms(), null);
    assert.ok((await rooms(town.name))!.price > 0, `${id}: rooms on the way back into town`);
    const entered = (await createGamePlaces(db).enterDungeonMap(chat.id, { place: gate!.id })) as any;
    assert.equal(entered.map?.name, "The Broken Gate", JSON.stringify(entered).slice(0, 200));

    // A town the story invents: on the map with a road to it, a town to walk in, the past left as it was.
    const added = async () =>
      (await world()).world.places.filter((place) => place.rank !== undefined && place.byHand && !place.hold);
    const past = JSON.stringify(worldHistory(first));
    await tell(`[map: found name="Mallow Reach" kind="village" near="${town.name}" days="1"]`);
    const [reach] = await added();
    assert.equal(reach?.name, "Mallow Reach", `${id}: a village told of`);
    // told only hours off, it stands nearer than one told days away (playtest N98, 2027-01-01)
    const apart = (days: number) => {
      const at = worldStoryDungeonSpot(first, "Fennick Cross", town.at, { town: true, days })!;
      return Math.hypot(at.x - town.at.x, at.y - town.at.y);
    };
    assert.ok(apart(0.1) < apart(WORLD_DAYS_PER_CELL[first.kit.scale] * 6), `${id}: hours off is near`);
    const wider = await world();
    assert.ok(worldTrip(wider, town.id, reach!.id)!.days > 0, `${id}: a road leads there`);
    assert.ok(worldTown(wider, reach!.id), `${id}: it has streets`);
    assert.equal(JSON.stringify(worldHistory(wider)), past, `${id}: its history stands`);
    assert.ok(worldPresent(wider, []), `${id}: the weeks since play began`);
    assert.match(worldStoryDungeonsText(wider), /Settlements the story put on the map.*Mallow Reach/u);
    // One the party only turns up in, a day's road on, tagged with a town's size; no building or landing is one.
    const size = first.kit.sizes[1]!.id;
    const come = async (name: string, days: number) => {
      const content = `[place: name="${name}" size="${size}" result="ok"] You arrive.`;
      const reply = (await chats.createMessage({ chatId: chat.id, role: "assistant", content }))!;
      await keepStoryDungeons(db, {
        chatId: chat.id,
        messageId: reply.id,
        reply: content,
        arrived: { name, size, days },
      });
    };
    await come("The Lucky Eel Inn", 1);
    await come(`${town.name} Landing`, 1);
    // an inn the story put in the town, whatever size the way back to it is told with
    await tell(`[world: fact="place" name="Brass Eel" in="${town.name}" result="ok"] You take the corner table.`);
    await come("Brass Eel", 1);
    await come("Yanbo Quay", 0);
    assert.equal((await added()).length, 1, `${id}: no town of them`);
    await come("Yanbo Quay", 1);
    const quay = (await added())[1]!;
    assert.equal(quay.name, "Yanbo Quay");
    assert.equal((await overworld.overworldPlace(chat.id, await meta(), await world())).here, quay.id, `${id}: there`);
    // Two hours from a town that is a part of it; by a hold, which only lies nearest on the map, a town of its own.
    const hold = (await world()).world.places.find((place) => place.rank !== undefined && place.hold);
    if (hold) {
      await come("Lowmere", 0.08);
      assert.equal((await added()).length, 2, `${id}: no town beside a town`);
      await tell(`[place: name="${hold.name}" result="ok"] The gate of the hold.`);
      await come("Lowmere", 0.08);
      assert.equal((await added())[2]?.name, "Lowmere", `${id}: a town by the hold`);
    }

    // A deleted reply takes its dungeon with it at the next one.
    await chats.removeMessage(opened);
    await tell("The road is quiet.");
    assert.deepEqual(await dungeons(), []);
  }
  console.log("story-dungeons: ok");
} finally {
  await closeDB();
  rmSync(dir, { recursive: true, force: true });
}

// A place the maker put enemies in is the one a `[map:]` tag of its name opens, and no market is told of in an orchard.
{
  const { storyDungeonPlace } = await import("../../../packages/server/src/services/game/story-dungeons.service.js");
  const { marketPlaceIn } = await import("../../../packages/server/src/services/game/game-market.service.js");
  const town = { id: "p1", name: "Pitchwick", layer: "l", rank: 1, at: { x: 1, y: 1 } };
  const mine = { id: "e2", name: "Old Sallow Mine", layer: "l", parentId: "p1", at: { x: 1, y: 1 } };
  const orchard = { ...mine, id: "e3", name: "Tansy Orchard" };
  const held = { ...mine, foes: { who: "The Sallow Men" } };
  const world = { kit: { sizes: [], layers: [] }, world: { startId: "p1", places: [town, held, orchard] } } as never;
  assert.equal(storyDungeonPlace(world, "Old Sallow Mine"), "e2");
  assert.equal(
    storyDungeonPlace({ world: { startId: "p1", places: [town, mine] } } as never, "Old Sallow Mine"),
    undefined,
  );
  assert.deepEqual(marketPlaceIn(world, { name: "Tansy Orchard", size: "village" } as never, [] as never), {
    name: "Tansy Orchard",
  });
  assert.equal(marketPlaceIn(world, null, [{ id: "village" }] as never)?.name, "Pitchwick");
}
