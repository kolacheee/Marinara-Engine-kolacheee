import { test, expect } from "@playwright/test";
import { openGame } from "./game-ruleset-fight-fixture.js";
import {
  WORLD_GENERATOR_VERSION,
  WORLD_STARTER_KITS,
  parseWorldKit,
  worldBriefSchema,
  compileGameWorld,
  worldKitItems,
  rulesetItemBook,
} from "../packages/shared/src/index.js";
import { openGamePage } from "./game-screen.js";

test("the Party pane shows a fifth person in reserve and hires from the tavern board", async ({
  page,
  request,
}, testInfo) => {
  test.setTimeout(180_000);
  const created = await request.post("/api/chats", {
    data: { name: "Hiring company", mode: "game", characterIds: [] },
  });
  expect(created.ok()).toBeTruthy();
  const { id: chatId } = await created.json();
  const read = async () => {
    const chat = await (await request.get(`/api/chats/${chatId}`)).json();
    return typeof chat.metadata === "string" ? JSON.parse(chat.metadata) : chat.metadata;
  };
  try {
    const parsed = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.id === "high_fantasy")!);
    expect(parsed.ok).toBeTruthy();
    if (!parsed.ok) throw new Error("Invalid fixture kit");
    const kit = parsed.kit;
    const brief = worldBriefSchema.parse({ briefVersion: 1, premise: "A quiet tavern.", places: [] });
    const world = compileGameWorld({ kit, seed: 5, grounding: "expand", brief });
    const town = world.places.find((place) => place.rank !== undefined)!;
    const items = worldKitItems(kit)!;
    const book = rulesetItemBook(items.definition, items.entries, { plain: "allow", actor: "player" });
    const coin = book.coins[0]!;
    const names = ["Alba", "Bram", "Cora", "Dara"];
    const saved = await request.patch(`/api/chats/${chatId}/metadata`, {
      data: {
        gameId: chatId,
        gameSessionStatus: "active",
        gameIntroPresented: true,
        gameImageAutoGenerationEnabled: false,
        enableAgents: false,
        enableTools: false,
        gameSetupConfig: { partyCharacterIds: [], genre: "fantasy", setting: town.name },
        gamePartyCharacterIds: [],
        gameCharacterCards: [{ name: "Hero" }, ...names.map((name) => ({ name }))],
        gameWorldKit: kit,
        gameWorld: { seed: 5, generatorVersion: WORLD_GENERATOR_VERSION, grounding: "expand", brief },
        gameTime: { day: 1, hour: 9, minute: 0 },
        gameInventory: [{ id: "purse", item: coin.item, name: coin.name, quantity: 100000 }],
      },
    });
    expect(saved.ok()).toBeTruthy();
    await request.post(`/api/chats/${chatId}/messages`, {
      data: {
        role: "assistant",
        content: `You arrive at the tavern. [place: name="${town.name}" size="town" result="ok"]`,
      },
    });
    for (const characterName of names) {
      const result = await request.post("/api/game/party/recruit", {
        data: { chatId, characterName, characterId: null },
      });
      expect(result.ok(), await result.text()).toBeTruthy();
    }
    expect((await read()).gameReserves.map((r: { name: string }) => r.name)).toEqual(["Dara"]);
    await openGame(page, chatId);
    const menu = await openGamePage(page, "Company");
    await menu.getByRole("tab", { name: "Hiring", exact: true }).click();
    const board = menu.getByRole("region", { name: "Tavern hiring board" });
    await expect(board).toBeVisible();
    const offered = await (await request.get(`/api/game/roster/hiring-board?chatId=${chatId}`)).json();
    const offer = offered.offers.find((one: { hired?: boolean }) => !one.hired);
    expect(offer).toBeTruthy();
    const before = await read();
    await expect(
      board
        .locator(`[data-hiring-offer="${offer.id}"]`)
        .getByText(
          /(?:Fishing|Mining|Woodcutting|Woodworking|Smithing|Herbalism|Medicine|Cooking|Tinkering|Salvaging|Trading|Enchanting) [2-5]/,
        )
        .first(),
    ).toBeVisible();
    await page.screenshot({ path: testInfo.outputPath("hiring-board.png") });
    await board.getByRole("button", { name: `Hire ${offer.name} for ${offer.feeSaid}`, exact: true }).click();
    await expect(board.getByRole("status")).toHaveText("The recruit joined your company.");
    await page.keyboard.press("Escape");
    const reserve = menu.getByRole("region", { name: "In reserve" });
    await expect(reserve.getByText("2 of 20")).toBeVisible();
    await expect(reserve.getByText("Dara", { exact: false }).first()).toBeVisible();
    await expect(reserve.getByText(offer.name, { exact: false }).first()).toBeVisible();
    const after = await read();
    expect(after.gamePartyCharacterIds).toEqual(before.gamePartyCharacterIds);
    expect(after.gameReserves.some((r: { name: string }) => r.name === offer.name)).toBeTruthy();
    expect(after.gameInventory).not.toEqual(before.gameInventory);
  } finally {
    await request.delete(`/api/chats/${chatId}?force=true`);
  }
});
