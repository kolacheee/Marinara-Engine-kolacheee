// 3D Overworld danger view (region spawns, fork): the land's level bands over the map in a Classic game, and the
// band editor on a settlement's card saves the creator's own band. Shots go to the test's output folder.
import { expect, test } from "@playwright/test";
import { WORLD_GENERATOR_VERSION, WORLD_STARTER_KITS, parseWorldKit } from "@marinara-engine/shared";
import { openGame } from "./game-ruleset-fight-fixture.js";
import { openPlaces } from "./game-screen.js";

const KITS = "high_fantasy".split(",");
const NAMES = [
  "Ashby",
  "Wending",
  "Calder",
  "Ravel",
  "Brennock",
  "Sallow",
  "Merrow",
  "Tarn",
  "Hale",
  "Oakes",
  "Vell",
  "Corbin",
];

for (const kitId of KITS)
  test(`ow3d danger ${kitId}`, async ({ page, request }, testInfo) => {
    test.setTimeout(600_000);
    const parsed = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.id === kitId)!);
    if (!parsed.ok) throw new Error("kit");
    const kit = parsed.kit;
    const brief = {
      briefVersion: 1 as const,
      premise: "A quiet season before trouble.",
      placeNames: kit.cultures.map((culture) => ({ culture: culture.id, names: NAMES })),
      peopleNames: [],
      groups: [],
      events: [],
    };
    const created = await request.post("/api/chats", { data: { name: `3D ${kitId}`, mode: "game", characterIds: [] } });
    const chatId = ((await created.json()) as { id: string }).id;
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error" && message.text().includes("overworld3d")) errors.push(message.text());
    });
    try {
      await request.patch(`/api/chats/${chatId}/metadata`, {
        data: {
          gameId: `ow3d-${chatId}`,
          gameSessionStatus: "active",
          gameIntroPresented: true,
          gameImageAutoGenerationEnabled: false,
          enableAgents: false,
          enableTools: false,
          gameWorldKit: kit,
          gameWorld: { seed: 21, generatorVersion: WORLD_GENERATOR_VERSION, grounding: "expand", brief },
          gameTime: { day: 100, hour: 11, minute: 0 },
          gameSetupConfig: { marinaraClasses: true, genre: "fantasy" },
        },
      });
      // a told turn, so the game waits on the player and the party may walk
      await request.post(`/api/chats/${chatId}/messages`, { data: { role: "assistant", content: "The road waits." } });
      // money for the fares of public lines (a metro or a bus is paid for by the ride)
      {
        const ow = (await request.get(`/api/game/${chatId}/overworld`).then((r) => r.json())) as {
          overworld: { fares?: { family: Array<{ name: string; value: number }> } } | null;
        };
        const big = [...(ow.overworld?.fares?.family ?? [])].sort((a, b) => b.value - a.value)[0];
        if (big)
          await request.post(`/api/game/inventory`, {
            data: { chatId, ops: [{ op: "add", name: big.name, count: 200 }] },
          });
      }
      await page.addInitScript(() => localStorage.setItem("marinara.overworld3d", "1"));
      await openGame(page, chatId);
      const map = page.locator("[data-overworld3d]");
      await expect(map).toBeVisible({ timeout: 60_000 });
      await expect(map).toHaveAttribute("data-overworld3d", "ready", { timeout: 400_000 });
      await page.waitForTimeout(1500);
      await page.screenshot({ path: testInfo.outputPath(`ow3d-${kitId}.png`) });
      if (kitId !== "space_opera") {
        // Phase 2: a click on the map's open ground picks nothing; a place chosen from the list is ringed, its card
        // stands over it, and walking there moves the party along the road and the game to that place.
        const list = await openPlaces(page);
        const other = list.locator("li button").filter({ hasNotText: "You are here" }).first();
        // the row tells the kind and the days after the name
        const name = (
          await other
            .locator("span")
            .first()
            .evaluate((el) => el.firstChild?.textContent ?? "")
        ).trim();
        await other.click();
        const card = page.locator('[data-component="WorldOverworld.Card"]');
        await expect(card).toContainText(name);
        await page.waitForTimeout(2500);
        await page.screenshot({ path: testInfo.outputPath(`ow3d-${kitId}-card.png`) });
        const danger = page.locator('[data-component="WorldOverworld.Danger"]');
        await expect(danger).toBeVisible({ timeout: 20_000 });
        await danger.click();
        await expect(card.locator('[data-component="WorldOverworld.Band"]')).toBeVisible();
        await page.waitForTimeout(2500);
        await page.screenshot({ path: testInfo.outputPath(`ow3d-danger.png`) });
        const band = card.locator('[data-component="WorldOverworld.Band"]');
        await band.locator("input").first().fill("7");
        await band.locator("input").nth(1).fill("9");
        await band.getByRole("button", { name: "Save band" }).click();
        await expect(band).toContainText("level 7 to 9", { timeout: 20_000 });
        await page.waitForTimeout(1500);
        await page.screenshot({ path: testInfo.outputPath(`ow3d-danger-saved.png`) });
      }
    } finally {
      await request.delete(`/api/chats/${chatId}`);
    }
  });
