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

test("rent a stall, install a workbench, and use the convoy both ways", async ({ page, request }, testInfo) => {
  test.setTimeout(240_000);
  page.setDefaultTimeout(30_000);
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
        gameReserves: [
          { id: "npc:dov", name: "Dov", card: { name: "Dov" }, post: { kind: "place", placeId: town.id } },
          { id: "npc:eda", name: "Eda", card: { name: "Eda" }, post: { kind: "camp" } },
        ],
        gameLoyalty: { eda: { value: 5 } },
        gameWorldKit: kit,
        gameWorld: { seed: 5, generatorVersion: WORLD_GENERATOR_VERSION, grounding: "expand", brief },
        gameTime: { day: 1, hour: 9, minute: 0 },
        gameInventory: [
          { id: "purse", item: coin.item, name: coin.name, quantity: 100000 },
          { id: "hammer", name: "Company hammer", quantity: 1 },
          ...["Miner's pick", "Axe", "Fishing rod", "Herb knife"].map((name, n) => ({
            id: `tool-${n}`,
            name,
            holder: "Dov",
            quantity: 1,
          })),
        ],
      },
    });
    expect(saved.ok()).toBeTruthy();
    await request.post(`/api/chats/${chatId}/messages`, {
      data: { role: "assistant", content: `At the market. [place: name="${town.name}" size="town" result="ok"]` },
    });
    await openGame(page, chatId);
    const menu = await openGamePage(page, "Company");
    await menu.getByRole("tab", { name: "Property and jobs", exact: true }).click();
    const company = menu.getByRole("region", { name: "Company", exact: true });
    await company.getByRole("button", { name: /^Rent Stall for/ }).click();
    await expect(company.getByText(/^stall on the market street ·/)).toBeVisible();
    await company.getByText(/^Improve /).click();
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
    // Dov has the stall's only bed; a home of the company's own has four more, and can be improved
    await expect(company.getByText("Beds: 0 free of 1")).toBeVisible();
    await expect(company.getByRole("button", { name: "Post here" })).toBeDisabled();
    await company.getByText("Buy or rent a building").click();
    await company
      .getByRole("button", { name: /^Buy ·/ })
      .first()
      .click();
    await expect(company.getByText("Beds: 4 free of 5")).toBeVisible();
    await company
      .getByText(/^Improve /)
      .last()
      .click();
    await company.getByRole("button", { name: /^Add 2 beds ·/ }).click();
    await expect(company.getByText("Beds: 6 free of 7")).toBeVisible();
    await company.getByRole("button", { name: /^Bigger store ·/ }).click();
    await expect(company.getByText("2 more beds, store 50% bigger")).toBeVisible();
    await page.screenshot({ path: testInfo.outputPath("upgrades.png") });
    // everyone waiting, and what the company has, on one page
    await menu.getByRole("tab", { name: "Overview", exact: true }).click();
    const overview = menu.locator(".gm-company");
    const here = overview.getByRole("region", { name: town.name });
    // the player names the company; Escape gives up the renaming, not the page
    await overview.getByRole("button", { name: "Name your company" }).click();
    await overview.getByLabel("Company name").fill("Not this");
    await page.keyboard.press("Escape");
    await expect(overview.getByLabel("Company name")).toBeHidden();
    await overview.getByRole("button", { name: "Name your company" }).click();
    await overview.getByLabel("Company name").fill("The Gilded Lanterns");
    await overview.getByLabel("Company name").press("Enter");
    await expect(overview.getByRole("heading", { name: "The Gilded Lanterns" })).toBeVisible();
    await expect(pane.getByText(/The Gilded Lanterns \d+ of \d+/)).toBeAttached();
    await page.screenshot({ path: testInfo.outputPath("named.png") });
    await expect(here).toContainText("Rented for");
    await expect(here).toContainText("Workbench");
    await expect(overview.getByRole("region", { name: "Camp" })).toContainText("Close to leaving");
    await here.getByLabel("Dov's job").selectOption("craft");
    await expect
      .poll(async () => {
        const response = await request.get(`/api/game/roster/company?chatId=${chatId}`);
        return (await response.json()).company.members["npc:dov"].job;
      })
      .toMatchObject({ kind: "craft", station: "workbench", recipe: expect.any(String) });
    await expect(here.getByLabel("Dov's job")).toHaveValue("craft");
    const makes = here.getByLabel("What Dov makes");
    await makes.selectOption({ index: 1 });
    const second = await makes.locator("option").nth(1).getAttribute("value");
    await expect(makes).toHaveValue(second!);
    await page.screenshot({ path: testInfo.outputPath("overview.png") });
    // a gatherer brings what they are told to, of what the land gives and they have the tool for
    await here.getByLabel("Dov's job").selectOption("gather");
    const gathers = here.getByLabel("What Dov gathers");
    await expect(gathers).toHaveValue("");
    await gathers.selectOption({ index: 1 });
    const item = await gathers.locator("option").nth(1).getAttribute("value");
    await expect
      .poll(async () => {
        const response = await request.get(`/api/game/roster/company?chatId=${chatId}`);
        return (await response.json()).company.members["npc:dov"].job;
      })
      .toEqual({ kind: "gather", item });
    await page.screenshot({ path: testInfo.outputPath("gathers.png") });
    await menu.getByRole("tab", { name: "Property and jobs", exact: true }).click();
    // a cart, a week's permit, and a trip to another settlement with Dov selling
    await company.getByText("Carts and trading permits").click();
    await company.getByRole("button", { name: /^Buy a cart ·/ }).click();
    await expect(company.getByText(/^Carts here: 1 /)).toBeVisible();
    await company.getByRole("button", { name: /^Permit for a week ·/ }).click();
    await expect(company.getByText(/^Trading permit good through day \d+$/)).toBeVisible();
    await expect(company.getByText(/^Pays well for: .*Has plenty of: /)).toBeVisible();
    await company.getByRole("checkbox", { name: /^Dov/ }).check();
    await expect(company.getByText("Dov (sells)")).toBeVisible();
    // the seller needs that town's permit too, and it can be bought from here
    await expect(company.getByText(/^No trading permit in /)).toBeVisible();
    await company.getByRole("button", { name: /: Permit for a week ·/ }).click();
    await expect(company.getByText(/^Trading permit in .+ good through day \d+\.$/)).toBeVisible();
    await company.getByRole("button", { name: "Send Cart 1 with the stash's goods" }).click();
    await expect(company.getByText(/^Cart 1 is on the road to .+, arriving on day \d+\.$/)).toBeVisible();
    await page.screenshot({ path: testInfo.outputPath("cart.png") });
  } finally {
    await request.delete(`/api/chats/${chatId}?force=true`);
  }
});
