import { expect, test } from "@playwright/test";
import { openGame } from "./game-ruleset-fight-fixture.js";
import { openMainMenu } from "./game-screen.js";

// Companion roster (hookup plan, phase 9 step 1): the main menu sends a member to the reserve, takes one back,
// and swaps one for one when the party of four is full.
test("the main menu rests, calls and swaps companions", async ({ page, request }, testInfo) => {
  test.setTimeout(180_000);
  const names = ["Ana", "Bo", "Cy"];
  const id = (name: string) => `npc:${name.toLowerCase()}`;
  const created = await request.post("/api/chats", { data: { name: "Roster", mode: "game", characterIds: [] } });
  const chatId = ((await created.json()) as { id: string }).id;
  const roster = async () => {
    const chat = (await request.get(`/api/chats/${chatId}`).then((r) => r.json())) as { metadata: unknown };
    const meta = (typeof chat.metadata === "string" ? JSON.parse(chat.metadata) : chat.metadata) as {
      gamePartyCharacterIds: string[];
      gameReserves?: Array<{ id: string }>;
      gameCharacterCards: Array<{ name: string }>;
    };
    return {
      party: meta.gamePartyCharacterIds,
      reserves: (meta.gameReserves ?? []).map((each) => each.id),
      cards: meta.gameCharacterCards.map((each) => each.name),
    };
  };
  try {
    await request.patch(`/api/chats/${chatId}/metadata`, {
      data: {
        gameId: `roster-${chatId}`,
        gameSessionStatus: "active",
        gameIntroPresented: true,
        gameImageAutoGenerationEnabled: false,
        enableAgents: false,
        gameSetupConfig: { genre: "fantasy", partyCharacterIds: names.map(id) },
        gamePartyCharacterIds: names.map(id),
        gameNpcs: [...names, "Dov"].map((name) => ({ id: id(name), name, description: "", met: true })),
        gameLoyalty: { ana: { value: 85 } },
        gameLifeSkills: { dov: { cooking: 60 } },
        gameCharacterCards: names.map((name) => ({ name, class: "Scout" })),
        gameReserves: [{ id: "npc:dov", name: "Dov", card: { name: "Dov", class: "Cook" }, post: { kind: "camp" } }],
      },
    });
    await request.post(`/api/chats/${chatId}/messages`, { data: { role: "assistant", content: "The camp is quiet." } });
    await openGame(page, chatId);
    const menu = await openMainMenu(page);
    const reserve = menu.getByRole("region", { name: "In reserve" });
    await expect(reserve.getByText("1 of 20")).toBeVisible();
    await expect(reserve.getByText("In good spirits · Cooking 3")).toBeVisible();
    await reserve.getByRole("button", { name: "Edit party" }).click();
    await expect(reserve.getByRole("status")).toContainText("Pick a member above");

    await menu.locator(".gm-member", { hasText: "Bo" }).click();
    await page.screenshot({ path: testInfo.outputPath("roster-swap.png") });
    await reserve.getByRole("button", { name: "Bo goes to the reserve and Dov joins the party" }).click();
    await expect(reserve.getByText("Bo", { exact: false }).first()).toBeVisible();
    await expect.poll(roster).toEqual({
      party: ["npc:ana", "npc:cy", "npc:dov"],
      reserves: ["npc:bo"],
      cards: ["Ana", "Cy", "Dov"],
    });

    await menu.locator(".gm-member", { hasText: "Cy" }).click();
    await menu.getByRole("button", { name: "Send Cy to the reserve" }).click();
    await expect(reserve.getByText("2 of 20")).toBeVisible();
    await reserve.getByRole("button", { name: "Bo joins the party" }).click();
    await expect.poll(roster).toEqual({
      party: ["npc:ana", "npc:dov", "npc:bo"],
      reserves: ["npc:cy"],
      cards: ["Ana", "Dov", "Bo"],
    });
    await page.screenshot({ path: testInfo.outputPath("roster-after.png") });

    // the sheet says how she feels about the company and what work she likes
    await reserve.getByRole("button", { name: "Done" }).click();
    await menu.locator(".gm-member", { hasText: "Ana" }).click();
    await menu.getByRole("button", { name: "Full character sheet" }).click();
    const feels = page.locator('[data-component="GameCharacterSheet.Loyalty"]');
    await expect(feels).toContainText("Devoted");
    await expect(feels).toContainText(/Likes .+, .+\. Dislikes .+\./u);
    await page.screenshot({ path: testInfo.outputPath("loyalty.png") });
    await page.keyboard.press("Escape");
    await expect(feels).toBeHidden();
    // and the sheet of somebody in reserve can be read too
    await page.keyboard.press("Escape");
    await reserve.getByRole("button", { name: "Open Cy's sheet" }).click();
    await expect(feels).toBeVisible();
    await page.screenshot({ path: testInfo.outputPath("reserve-sheet.png") });

    const full = await request.post("/api/game/roster/move", { data: { chatId, call: "npc:cy" } });
    expect([full.status(), ((await full.json()) as { why: string }).why]).toEqual([409, "full"]);
  } finally {
    await request.delete(`/api/chats/${chatId}`);
  }
});
