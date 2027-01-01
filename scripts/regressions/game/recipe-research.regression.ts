/**
 * Found recipes are researched before anyone can make them (owner, 2027-01-01, as in Kenshi): notes bought or found in a
 * ruin are only plans. One of the party works them out at a study desk in a settlement, which takes hours by the
 * recipe's level and teaches Research; from then on the company knows the recipe, whatever becomes of the notes. Notes
 * more than three levels past the researcher are too advanced yet.
 */
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  WORLD_GENERATOR_VERSION,
  WORLD_STARTER_KITS,
  gameLifeSkillBook,
  gameLifeSkillsOf,
  parseWorldKit,
  worldBriefSchema,
  worldRecipeNotes,
  worldRecipes,
  worldRecipesResearched,
  worldKitItems,
  rulesetItemBook,
} from "../../../packages/shared/src/index.js";

const dir = mkdtempSync(join(tmpdir(), "recipe-research-"));
process.env.DATA_DIR = dir;
process.env.FILE_STORAGE_DIR = join(dir, "files");
process.env.MARINARA_ENV_FILE = join(dir, ".env");
process.env.MARINARA_LITE = "true";
const { getDB, closeDB } = await import("../../../packages/server/src/db/connection.js");
const { createChatsStorage } = await import("../../../packages/server/src/services/storage/chats.storage.js");
const { createOverworld } = await import("../../../packages/server/src/services/game/overworld.service.js");
const { loadGameWorld } = await import("../../../packages/server/src/services/game/game-world.service.js");

const parsed = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.id === "high_fantasy")!);
assert.ok(parsed.ok);
const db = await getDB();
const chats = createChatsStorage(db);
const overworld = createOverworld(db);
try {
  const chat = (await chats.create({ name: "research", mode: "game", characterIds: [] }))!;
  await chats.patchMetadata(chat.id, {
    gameWorldKit: parsed.kit,
    gameWorld: {
      seed: 5,
      generatorVersion: WORLD_GENERATOR_VERSION,
      grounding: "expand",
      brief: worldBriefSchema.parse({ briefVersion: 1, premise: "A market town.", places: [] }),
    },
    gameSetupConfig: { genre: "high_fantasy", partyCharacterIds: [] },
    gameCharacterCards: [{ name: "Hero" }],
    gameTime: { day: 1, hour: 9, minute: 0 },
  });
  const meta = async () => JSON.parse((await chats.getById(chat.id))!.metadata as string) as Record<string, any>;
  const world = (await loadGameWorld(db, chat.id, await meta()))!;
  const town = world.world.places.find((place) => place.rank !== undefined)!;
  await chats.createMessage({
    chatId: chat.id,
    role: "assistant",
    content: `[place: name="${town.name}" result="ok"]`,
  });
  const recipes = worldRecipes(world);
  const tonic = recipes.find((recipe) => recipe.id === "tonic")!; // a town's recipe, level 4
  const sword = recipes.find((recipe) => recipe.source === "ruin" && recipe.difficulty! >= 8)!;
  const stack = (name: string, quantity: number) => ({ id: name, name, quantity });
  await chats.patchMetadata(chat.id, {
    gameInventory: [
      stack(worldRecipeNotes(tonic), 1),
      stack(worldRecipeNotes(sword), 1),
      ...tonic.inputs.map((input) => stack(input.item, input.count * 2)),
    ],
  });
  const act = async (body: Record<string, unknown>) => (await overworld.actOverworld(chat.id, body as never)) as any;
  const refusal = (answer: any) => String(answer?.body?.error ?? answer?.error ?? "");

  // holding the notes is not knowing the recipe
  assert.match(refusal(await act({ kind: "craft", recipe: tonic.id })), /researched/);
  // a ruin's master work is beyond a beginner
  assert.match(refusal(await act({ kind: "research", recipe: sword.id })), /Research level/);
  assert.deepEqual(worldRecipesResearched(await meta()), []);

  const before = await meta();
  const done = await act({ kind: "research", recipe: tonic.id });
  assert.match(done.line ?? JSON.stringify(done), /researched the notes for/);
  const after = await meta();
  assert.deepEqual(worldRecipesResearched(after), [tonic.id]);
  const hours = (after.gameTime.day - before.gameTime.day) * 24 + after.gameTime.hour - before.gameTime.hour;
  assert.equal(hours, 6, "an hour and a half for each of the recipe's four levels");
  assert.ok((gameLifeSkillsOf(gameLifeSkillBook(after), "Hero").research ?? 0) > 0, "the researcher learns Research");
  assert.match(after.gameActsPending.lines.join("\n"), /can now make it/, "the Game Master hears of it");
  // once researched, it stays known without the notes
  assert.match(refusal(await act({ kind: "research", recipe: tonic.id })), /already knows/);
  await chats.patchMetadata(chat.id, {
    gameInventory: (after.gameInventory as Array<{ name: string }>).filter(
      (each) => each.name !== worldRecipeNotes(tonic),
    ),
  });
  const made = await act({ kind: "craft", recipe: tonic.id });
  assert.match(made.line ?? JSON.stringify(made), new RegExp(`made 1 × .*${tonic.output.item}`));
  // Bench work (the owner, 2027-01-01): a town's public workshops open by daylight only and charge a small fee; a
  // workshop of the company's own there works at any hour its windows or lamps light it.
  const forge = recipes.find((each) => each.station === "forge" && !each.legendary)!;
  const coin = worldKitItems(parsed.kit)!;
  const coins = rulesetItemBook(coin.definition, coin.entries, { plain: "allow", actor: "player" }).coins[0]!;
  const bench = async (hour: number, company?: Record<string, unknown>) => {
    await chats.patchMetadata(chat.id, {
      gameTime: { day: 40, hour, minute: 0 },
      gameRecipesResearched: [tonic.id, forge.id],
      gameInventory: [
        { id: "purse", item: coins.item, name: coins.name, quantity: 100000 },
        ...forge.inputs.map((input) => stack(input.item, input.count)),
      ],
      gameCompany: company ?? null,
    });
    return act({ kind: "craft", recipe: forge.id });
  };
  assert.match(refusal(await bench(23)), /public workshops are closed until 6:00/, "closed at night");
  const byDay = await bench(10);
  assert.match(byDay.line ?? JSON.stringify(byDay), /in a public workshop for /, "open by day, for a fee");
  const purse = ((await meta()).gameInventory as Array<{ id: string; quantity: number }>).find(
    (each) => each.id === "purse",
  );
  assert.ok(purse && purse.quantity < 100000, "the fee is paid");
  const shop = (lighting: { windows: number; lamps: number }, fuel: boolean) => ({
    buildings: [
      {
        placeId: town.id,
        words: "a smithy",
        owners: ["Hero"],
        how: "bought",
        price: 10,
        day: 1,
        kind: "workshop",
        stations: ["forge"],
        shop: false,
        rentPerMonth: 0,
        nextRentDay: 999,
        lighting,
      },
    ],
    stashes: { [town.id]: { items: fuel ? [{ id: "oil", name: "Lamp oil", quantity: 5 }] : [], money: 0, orders: [] } },
    members: {},
    supplies: [],
    currency: [],
  });
  assert.match(
    refusal(await bench(23, shop({ windows: 1, lamps: 0 }, false))),
    /too dark to work in \(no lamps and it's night\)/,
  );
  const lit = await bench(23, shop({ windows: 0, lamps: 2 }, true));
  assert.match(lit.line ?? JSON.stringify(lit), /in the smithy$/, "its own lit workshop works at night, for free");
  const dim = await bench(10, shop({ windows: 1, lamps: 0 }, false));
  assert.match(dim.line ?? JSON.stringify(dim), /in the smithy \(in dim light\)/);
  console.log("recipe research regressions passed");
} finally {
  await closeDB();
  rmSync(dir, { recursive: true, force: true });
}
