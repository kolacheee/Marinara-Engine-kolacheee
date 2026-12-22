// The status boxes sit under the world map's own cards and place list: over them they covered the travel
// buttons and took clicks meant for the list (Codex playtest 21).
import { expect, test } from "@playwright/test";
import { WORLD_GENERATOR_VERSION, WORLD_STARTER_KITS, parseWorldKit } from "@marinara-engine/shared";
import { openGame } from "./game-ruleset-fight-fixture.js";

test("status boxes never cover the world map's place list", async ({ page, request }, testInfo) => {
  test.setTimeout(500_000);
  await page.setViewportSize({ width: 2000, height: 700 });
  const parsed = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.id === "high_fantasy")!);
  if (!parsed.ok) throw new Error("kit");
  const kit = parsed.kit;
  const names = ["Ashby", "Wending", "Calder", "Ravel", "Brennock", "Sallow", "Merrow", "Tarn", "Hale", "Oakes"];
  const brief = {
    briefVersion: 1 as const,
    premise: "A quiet season before trouble.",
    placeNames: kit.cultures.map((culture) => ({ culture: culture.id, names })),
    peopleNames: [],
    groups: [],
    events: [],
  };
  const created = await request.post("/api/chats", { data: { name: "Map HUD", mode: "game", characterIds: [] } });
  const chatId = ((await created.json()) as { id: string }).id;
  try {
    await request.patch(`/api/chats/${chatId}/metadata`, {
      data: {
        gameId: `hud-${chatId}`,
        gameSessionStatus: "active",
        gameIntroPresented: true,
        gameImageAutoGenerationEnabled: false,
        enableAgents: false,
        enableTools: false,
        gameWidgetState: Array.from({ length: 6 }, (_, i) => ({
          id: `box-${i}`,
          type: "gauge",
          label: `Box ${i}`,
          position: i % 2 ? "hud_left" : "hud_right",
          config: { startingValue: 20, value: 55, max: 100 },
        })),
        gameWorldKit: kit,
        gameWorld: { seed: 21, generatorVersion: WORLD_GENERATOR_VERSION, grounding: "expand", brief },
        gameTime: { day: 100, hour: 11, minute: 0 },
      },
    });
    await request.post(`/api/chats/${chatId}/messages`, { data: { role: "assistant", content: "The road waits." } });
    await openGame(page, chatId);
    await expect(page.locator("[data-overworld3d]")).toHaveAttribute("data-overworld3d", "ready", { timeout: 400_000 });
    const rail = page.locator('[data-game-widget-rail="right"]');
    await expect(rail.getByText("Box 0")).toBeVisible({ timeout: 20_000 });
    await page.getByRole("button", { name: "Places", exact: true }).click();
    await page.waitForTimeout(500);
    const seen = await page.evaluate(() => {
      const chrome = document.querySelector('[data-component="WorldOverworld.Chrome"]')!;
      const boxes = [...document.querySelectorAll("[data-game-widget-rail]")].map((el) => el.getBoundingClientRect());
      let shared = 0;
      const taken: string[] = [];
      for (const button of chrome.querySelectorAll("button")) {
        const r = button.getBoundingClientRect();
        const x = r.x + r.width / 2;
        const y = r.y + r.height / 2;
        // a row scrolled out of its list is not on screen
        const list = button.closest(".overflow-y-auto")?.getBoundingClientRect();
        if (list && (y < list.top || y > list.bottom)) continue;
        if (!r.width || !boxes.some((b) => x > b.left && x < b.right && y > b.top && y < b.bottom)) continue;
        shared += 1;
        if (document.elementFromPoint(x, y)?.closest("[data-game-widget-rail]")) taken.push(button.textContent ?? "");
      }
      return { shared, taken };
    });
    await page.screenshot({ path: testInfo.outputPath("map-hud.png") });
    expect(seen.shared, "the list and a box share some ground here").toBeGreaterThan(0);
    expect(seen.taken).toEqual([]);
  } finally {
    await request.delete(`/api/chats/${chatId}`);
  }
});
