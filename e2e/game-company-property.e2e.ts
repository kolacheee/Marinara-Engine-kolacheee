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

test("rent a stall, install a workbench, and use the convoy both ways", async ({ page, request }) => {
  test.setTimeout(180_000);
  const created = await request.post("/api/chats", {
    data: { name: "Company property", mode: "game", characterIds: [] },
  });
  expect(created.ok()).toBeTruthy();
  const { id: chatId } = await created.json();
  try {
    const parsed = parseWorldKit(WORLD_STARTER_KITS.find((k) => k.id === "high_fantasy")!);
    expect(parsed.ok).toBeTruthy();
    if (!parsed.ok) throw new Error("Invalid kit fixture");
    const kit = parsed.kit;
    const brief = worldBriefSchema.parse({ briefVersion: 1, premise: "A quiet market.", places: [] });
    const world = compileGameWorld({ kit, seed: 5, grounding: "expand", brief });
    const town = world.places.find((p) => p.rank !== undefined)!;
    const items = worldKitItems(kit)!;
    const book = rulesetItemBook(items.definition, items.entries, { plain: "allow", actor: "player" });
    const coin = book.coins[0]!;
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
        gameCharacterCards: [{ name: "Hero" }],
        gameWorldKit: kit,
        gameWorld: { seed: 5, generatorVersion: WORLD_GENERATOR_VERSION, grounding: "expand", brief },
        gameTime: { day: 1, hour: 9, minute: 0 },
        gameInventory: [
          { id: "purse", item: coin.item, name: coin.name, quantity: 100000 },
          { id: "hammer", name: "Company hammer", quantity: 1 },
        ],
      },
    });
    expect(saved.ok()).toBeTruthy();
    await request.post(`/api/chats/${chatId}/messages`, {
      data: { role: "assistant", content: `At the market. [place: name="${town.name}" size="town" result="ok"]` },
    });
    await openGame(page, chatId);
    const pane = page.locator(".ov-gpane");
    await pane.getByRole("tab", { name: "Party", exact: true }).click();
    const company = pane.getByRole("region", { name: "Company", exact: true });
    await company.getByRole("button", { name: /^Rent Stall for/ }).click();
    await expect(company.getByText("stall on the market street", { exact: false })).toBeVisible();
    await company.getByRole("button", { name: /^Install Workbench/ }).click();
    await expect(company.getByText("Stations: Workbench", { exact: true })).toBeVisible();
    await company.getByRole("button", { name: "Move one Company hammer", exact: true }).click();
    await expect
      .poll(async () => {
        const response = await request.get(`/api/game/roster/company?chatId=${chatId}`);
        return (await response.json()).company.stashes[town.id].items.some(
          (s: { name: string }) => s.name === "Company hammer",
        );
      })
      .toBe(true);
    await company.getByLabel("Move to", { exact: true }).selectOption("holder:");
    await company.getByRole("button", { name: "Move one Company hammer", exact: true }).click();
    await expect
      .poll(async () => {
        const response = await request.get(`/api/game/roster/company?chatId=${chatId}`);
        const view = await response.json();
        return (
          view.inventory.some((s: { name: string; holder?: string }) => s.name === "Company hammer" && !s.holder) &&
          !view.company.stashes[town.id].items.some((s: { name: string }) => s.name === "Company hammer")
        );
      })
      .toBe(true);
  } finally {
    await request.delete(`/api/chats/${chatId}?force=true`);
  }
});
