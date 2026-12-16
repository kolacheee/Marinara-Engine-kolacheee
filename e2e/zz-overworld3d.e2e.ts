// 3D Overworld (fork, phase 1): a game in each setting draws its world in 3D behind the dev flag.
// Needs WebGL (headless Chromium with SwiftShader works). Shots go to the test's output folder.
import { expect, test } from "@playwright/test";
import { WORLD_GENERATOR_VERSION, WORLD_STARTER_KITS, parseWorldKit } from "@marinara-engine/shared";
import { openGame } from "./game-ruleset-fight-fixture.js";

const KITS = (process.env.OW3D_KITS ?? "high_fantasy,wuxia_xianxia,post_apocalyptic,modern_day,cyberpunk,space_opera").split(",");
const NAMES = ["Ashby", "Wending", "Calder", "Ravel", "Brennock", "Sallow", "Merrow", "Tarn", "Hale", "Oakes", "Vell", "Corbin"];

for (const kitId of KITS)
  test(`3D Overworld draws a ${kitId} world`, async ({ page, request }, testInfo) => {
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
        },
      });
      await page.addInitScript(() => localStorage.setItem("marinara.overworld3d", "1"));
      await openGame(page, chatId);
      const map = page.locator("[data-overworld3d]");
      await expect(map).toBeVisible({ timeout: 60_000 });
      await expect(map).toHaveAttribute("data-overworld3d", "ready", { timeout: 400_000 });
      await page.waitForTimeout(1500);
      await page.screenshot({ path: testInfo.outputPath(`ow3d-${kitId}.png`) });
      expect(errors).toEqual([]);
    } finally {
      await request.delete(`/api/chats/${chatId}`);
    }
  });
