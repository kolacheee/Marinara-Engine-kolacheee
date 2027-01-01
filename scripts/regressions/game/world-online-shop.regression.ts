/**
 * Modern and sci-fi settings have shops that never shut and ordering online (owner, 2026-12-23): the parcel is paid for
 * with its delivery, comes hours later, and is picked up in the settlement it was ordered to. A fantasy world has
 * neither, and no counter lists the same food twice.
 */
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  WORLD_GENERATOR_VERSION,
  WORLD_STARTER_KITS,
  parseWorldKit,
  worldBriefSchema,
  worldOnlineDelivery,
  worldShopNeverShuts,
  worldShopOrdersFromMetadata,
} from "../../../packages/shared/src/index.js";

const dir = mkdtempSync(join(tmpdir(), "online-shop-"));
process.env.DATA_DIR = dir;
process.env.FILE_STORAGE_DIR = join(dir, "files");
process.env.MARINARA_ENV_FILE = join(dir, ".env");
process.env.MARINARA_LITE = "true";
const { getDB, closeDB } = await import("../../../packages/server/src/db/connection.js");
const { createChatsStorage } = await import("../../../packages/server/src/services/storage/chats.storage.js");
const { createOverworld } = await import("../../../packages/server/src/services/game/overworld.service.js");
const { gameHomeMoney } = await import("../../../packages/server/src/services/game/game-homes.service.js");
const { loadGameWorld } = await import("../../../packages/server/src/services/game/game-world.service.js");

const kitOf = (id: string) => {
  const parsed = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.id === id)!);
  assert.ok(parsed.ok, id);
  return parsed.kit;
};
for (const id of ["high_fantasy", "the_1920s", "post_apocalyptic", "wuxia_xianxia"]) {
  assert.equal(worldOnlineDelivery(kitOf(id)), null, id);
  assert.equal(worldShopNeverShuts(kitOf(id), "Convenience store", "a"), false, id);
}
for (const id of ["modern_day", "cyberpunk", "space_opera"]) {
  assert.ok(worldOnlineDelivery(kitOf(id))! > 0, id);
  assert.ok(worldShopNeverShuts(kitOf(id), "Convenience store", "a"), id);
  const open = Array.from({ length: 200 }, (_, n) => worldShopNeverShuts(kitOf(id), "Bookshop", `p${n}`));
  const count = open.filter(Boolean).length;
  assert.ok(count > 15 && count < 80, `some of ${id}'s other shops, not all: ${count} of 200`);
}

const db = await getDB();
const chats = createChatsStorage(db);
const overworld = createOverworld(db);
try {
  const game = async (id: string) => {
    const chat = (await chats.create({ name: id, mode: "game", characterIds: [] }))!;
    await chats.patchMetadata(chat.id, {
      gameWorldKit: kitOf(id),
      gameWorld: {
        seed: 5,
        generatorVersion: WORLD_GENERATOR_VERSION,
        grounding: "expand",
        brief: worldBriefSchema.parse({ briefVersion: 1, premise: "A busy port.", places: [] }),
      },
      gameSetupConfig: { genre: id, partyCharacterIds: [] },
      gameCharacterCards: [{ name: "Hero" }],
      gameTime: { day: 1, hour: 23, minute: 0 },
    });
    const meta = async () => JSON.parse((await chats.getById(chat.id))!.metadata as string) as Record<string, any>;
    const world = (await loadGameWorld(db, chat.id, await meta()))!;
    const towns = world.world.places.filter((place) => place.rank !== undefined);
    const town = towns.reduce((small, each) => (each.rank! < small.rank! ? each : small));
    await chats.createMessage({
      chatId: chat.id,
      role: "assistant",
      content: `[place: name="${town.name}" result="ok"]`,
    });
    const money = (await gameHomeMoney(db, chat.id))!;
    const coin = money.family.reduce((small, each) => (each.value < small.value ? each : small));
    await chats.patchMetadata(chat.id, {
      gamePurseStarted: true,
      gameSupplies: { started: true, away: 0, dark: 0, short: {} },
      gameInventory: [{ id: "purse", name: coin.name, item: coin.item, quantity: 90_000 }],
    });
    return { id: chat.id, meta, town, towns, coin };
  };
  const read = async (id: string) => (await overworld.readOverworld(id)) as Record<string, any>;
  const held = (meta: Record<string, any>, name: string) =>
    (meta.gameInventory as Array<{ name: string; quantity?: number }>)
      .filter((stack) => stack.name === name)
      .reduce((sum, stack) => sum + (stack.quantity ?? 1), 0);

  const space = await game("space_opera");
  const seen = await read(space.id);
  const { onlineShop, supplyShop } = seen.overworld ?? seen;
  assert.ok(
    onlineShop.goods.length >=
      supplyShop.filter((good: any) => good.supply !== "recipe" && !["arms", "ride"].includes(good.trade)).length - 1,
  );
  assert.ok(!onlineShop.goods.some((good: any) => good.supply === "vehicle" || good.supply === "recipe"));
  // Everything with a price lies on some counter, not only supplies (Sonnet playtests, 2026-12-24).
  assert.ok(supplyShop.some((good: any) => good.name === "Med Patch" && good.trade === "remedy"));
  assert.ok(!supplyShop.some((good: any) => good.name === "Blaster Pistol"), "too dear for the smallest place");
  assert.ok(!onlineShop.goods.some((good: any) => good.trade === "arms"), "arms are bought in person");
  const same = (name: string) => name.toLowerCase().replace(/s$/, "");
  const names = supplyShop.map((good: any) => same(good.name));
  assert.equal(new Set(names).size, names.length, `nothing listed twice: ${names.join(", ")}`);

  const want = onlineShop.goods[0];
  const before = held(await space.meta(), space.coin.name);
  const ordered = (await overworld.actOverworld(space.id, { kind: "order", item: want.name, count: 3 })) as any;
  assert.match(ordered.line ?? JSON.stringify(ordered), /ordered 3 × /);
  let now = await space.meta();
  assert.equal(held(now, want.name), 0, "nothing in hand yet");
  assert.equal(before - held(now, space.coin.name), 3 * want.price + onlineShop.fee.value, "paid with the delivery");
  assert.equal(worldShopOrdersFromMetadata(now).length, 1);
  assert.match(now.gameActsPending.lines.join("\n"), /online/, "the Game Master hears of it");
  assert.ok(!("line" in ((await overworld.actOverworld(space.id, { kind: "collect" })) as object)), "not come yet");
  // It comes; a party short of food eats from the parcel.
  const food = want.supply === "provisions";
  await chats.patchMetadata(space.id, {
    gameTime: { day: 3, hour: 2, minute: 0 },
    gameSupplies: { started: true, away: 0, dark: 0, short: food ? { provisions: 2 } : {} },
  });
  const collected = (await overworld.actOverworld(space.id, { kind: "collect" })) as any;
  assert.match(collected.line ?? JSON.stringify(collected), /picked up 3 × /);
  now = await space.meta();
  assert.equal(worldShopOrdersFromMetadata(now).length, 0);
  assert.ok(held(now, want.name) >= 1 && held(now, want.name) <= 3);
  assert.equal(now.gameSupplies.short.provisions, undefined, "fed from the parcel");

  const old = await game("high_fantasy");
  const oldSeen = await read(old.id);
  assert.equal((oldSeen.overworld ?? oldSeen).onlineShop, undefined);
  assert.ok(
    !("line" in ((await overworld.actOverworld(old.id, { kind: "order", item: "Torch", count: 1 })) as object)),
  );
  // A spot the story put in the town, then told as outside it: the party is out in the land there, in none of the town's
  // beds (Pathfinder playtest N56, 2026-12-31: a river bank forty minutes out was drawn as a room in the town).
  for (const added of [false, true]) {
    const { id: chatId, town, meta } = await game("high_fantasy");
    const say = (content: string) => chats.createMessage({ chatId, role: "assistant", characterId: null, content });
    // (a house of their own in that town is no bed out there either)
    await say(`[world: owned="a small house" place="${town.name}" owner="Hero" how="bought" result="ok"]`);
    const seen = async () => {
      const there = await read(chatId);
      return (there.overworld ?? there).lodging;
    };
    assert.ok((await seen())?.home, "a bed of their own in the town");
    if (added)
      await say(
        `[world: fact="place" name="Heron Bank" in="${town.name}" result="ok"] [place: name="${town.name}" result="ok"]`,
      );
    await chats.patchMetadata(chatId, { gameWorldView: "town" });
    await say(`[world: minutes="40" result="ok"] [place: name="Heron Bank" out="yes" result="ok"]`);
    const names = ["Heron Bank"];
    await overworld.overworldTripTold(chatId, names[0]!, 40 / 1440, names[0], names, true, true, undefined, true);
    assert.equal((await meta()).gameWorldView, "overworld", `${added}`);
    assert.equal((await meta()).gameWorldAt?.place, "Heron Bank");
    assert.equal(await seen(), undefined, "no bed out there");
  }
  // A trip told as far as the road leaves the town's streets on the screen (Sonnet cyberpunk playtest, 2026-12-24).
  {
    const { id: chatId, town, towns, meta } = await game("cyberpunk");
    const to = towns.find((each) => each.id !== town.id)!;
    await chats.patchMetadata(chatId, { gameWorldView: "town" });
    await overworld.overworldTripTold(chatId, town.name, 0.1);
    assert.equal((await meta()).gameWorldView, "town", "a place it is at is no road");
    await overworld.overworldTripTold(chatId, `The road to ${to.name}`, 0.1);
    assert.equal((await meta()).gameWorldView, "overworld");
    // a halt on that road stands on it too (Sonnet army playtest, 2026-12-26)
    await chats.patchMetadata(chatId, { gameWorldAt: null });
    await overworld.overworldTripTold(chatId, "Mile Nine Diner", 0.1);
    assert.equal((await meta()).gameWorldAt, null);
    await overworld.overworldTripTold(chatId, "Mile Nine Diner", 0.1, `The road to ${to.name}`);
    const stands = (await meta()).gameWorldAt;
    assert.equal(stands.place, "Mile Nine Diner");
    await chats.createMessage({
      chatId,
      role: "assistant",
      characterId: null,
      content: `On the way. [place: name="Mile Nine Diner" result="ok"] [place: name="The Ruined Watchtower" result="ok"]`,
    });
    // out there already, the next place told is where that spot now is, without a new walk
    await overworld.overworldTripTold(chatId, "The Ruined Watchtower", 0);
    assert.deepEqual((await meta()).gameWorldAt, { ...stands, place: "The Ruined Watchtower" });
    // a road and a ford told together lie out of town though no hours were written (Sonnet D&D playtest, 2026-12-27)
    await chats.patchMetadata(chatId, { gameWorldAt: null });
    await overworld.overworldTripTold(chatId, "The Fox Ford", 0);
    assert.equal((await meta()).gameWorldAt, null);
    await overworld.overworldTripTold(chatId, "The Fox Ford", 0, undefined, [
      "The road to the fox milestone",
      "The Fox Ford",
    ]);
    assert.equal((await meta()).gameWorldAt.place, "The Fox Ford");
    // out of the town from a spot kept inside it: the streets leave the screen too (Trophy Dark playtest N41, 2026-12-31)
    await chats.patchMetadata(chatId, {
      gameWorldView: "town",
      gameWorldAt: { ...town.at, near: town.id, place: "North Stile" },
    });
    await overworld.overworldTripTold(chatId, "The White Cuts", 0, undefined, [], true, false, undefined, true);
    const cuts = await meta();
    assert.deepEqual([cuts.gameWorldView, cuts.gameWorldAt.place], ["overworld", "The White Cuts"]);
    assert.ok(cuts.gameWorldAt.x !== town.at.x || cuts.gameWorldAt.y !== town.at.y);
    // home at a spot the story was in before it left (Genesys playtest N42, 2026-12-31), not at one told outside
    await chats.createMessage({
      chatId,
      role: "assistant",
      characterId: null,
      content:
        '[place: name="Tin Clinic" result="ok"] [place: name="The White Cuts" out="yes" result="ok"] [place: name="The Kiln" result="ok"]',
    });
    await overworld.overworldTownTold(chatId, "The Kiln");
    assert.ok((await meta()).gameWorldAt);
    await chats.patchMetadata(chatId, () => ({ gameWorldView: "overworld" }));
    await overworld.overworldTownTold(chatId, "Tin Clinic");
    assert.equal((await meta()).gameWorldView, "town", "the screen goes in with the story");
    assert.equal((await meta()).gameWorldAt, null);
    // ... or at the one it left by the map from (Pathfinder playtest N100, 2027-01-01)
    await chats.createMessage({
      chatId,
      role: "assistant",
      characterId: null,
      content: '[place: name="Oxen Row" result="ok"] [place: name="Drowned Hall" result="ok"]',
    });
    await chats.patchMetadata(chatId, () => ({
      gameWorldView: "overworld",
      gameWorldAt: { ...cuts.gameWorldAt, place: "Oxen Row" },
    }));
    await overworld.overworldTownTold(chatId, "Drowned Hall");
    assert.ok((await meta()).gameWorldAt, "a place never told in the town leaves it out there");
    await chats.createMessage({
      chatId,
      role: "assistant",
      characterId: null,
      content: '[place: name="Oxen Row" result="ok"]',
    });
    await overworld.overworldTownTold(chatId, "Oxen Row");
    assert.equal((await meta()).gameWorldAt, null);
    // ... or up out of a dungeon to a room of the town the same reply came to (Pathfinder playtest N102, 2027-01-01)
    await chats.patchMetadata(chatId, () => ({ gameWorldView: "overworld" }));
    await overworld.overworldTownTold(chatId, "Blue Heron", undefined, { names: [town.name, "Blue Heron"] });
    assert.equal((await meta()).gameWorldView, "overworld", "the player's own look at the map stays open");
    await overworld.overworldTownTold(chatId, "Blue Heron", undefined, {
      names: [town.name, "Blue Heron"],
      dungeon: true,
    });
    assert.equal((await meta()).gameWorldView, "town");
  }
} finally {
  await closeDB();
  rmSync(dir, { recursive: true, force: true });
}
