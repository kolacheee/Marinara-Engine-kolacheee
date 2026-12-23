import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import { seedUIState } from "./ui-state-fixture.js";

// A Classic fight on a low laptop window: every fighter's whole card stays on the stage, also while a
// target is picked, clear of the map switch; a won fight says its loot and XP once.
const version = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")).version;
const bar = { mp: 30, maxMp: 30, attack: 8, defense: 5, level: 3, skills: [] };
const party = ["Mara Voss", "Dez", "Old Tamsin Rook"].map((name, i) => ({
  ...bar,
  ...(i ? {} : { attack: 4000 }),
  id: name,
  name,
  side: "player",
  hp: 90,
  maxHp: 90,
  speed: 10_000 - i,
}));
const foes = (count: number) =>
  ["Ripcord Kid", "Corporate Security Officer", "Drone", "Ganger", "Ripcord Kid 2"].slice(0, count).map((name) => ({
    ...bar,
    id: name,
    name,
    side: "enemy",
    hp: 12,
    maxHp: 12,
    speed: 1,
  }));

for (const count of [1, 2, 5]) {
  test(`Classic fight stage at 1440x757 against ${count}`, async ({ page, request }, testInfo) => {
    test.skip(!testInfo.project.name.includes("desktop"), "phones keep the stacked stage");
    test.setTimeout(150_000);
    await page.setViewportSize({ width: 1440, height: 757 });
    const enemies = foes(count);
    const created = await request.post("/api/game/create", {
      data: {
        name: "Stage fit",
        setupConfig: {
          genre: "Cyberpunk",
          setting: "An alley",
          tone: "Grim",
          difficulty: "normal",
          playerGoals: "Get out",
          gmMode: "standalone",
          rating: "sfw",
          partyCharacterIds: [],
          combatStyle: "classic",
          combatDirector: true,
        },
      },
    });
    expect(created.ok(), await created.text()).toBeTruthy();
    const chatId = (await created.json()).sessionChat.id as string;
    try {
      const message = await request.post(`/api/chats/${chatId}/messages`, {
        data: { role: "assistant", content: "They step out of the dark. [state: combat]" },
      });
      const anchor = (await message.json()).id as string;
      const start = await request.post("/api/game/combat/director/start", {
        data: { chatId, anchor, style: "classic", party, enemies },
      });
      expect(start.ok(), await start.text()).toBeTruthy();
      const patch = await request.patch(`/api/chats/${chatId}/metadata`, {
        data: {
          gameSessionStatus: "active",
          gameIntroPresented: true,
          gameActiveState: "combat",
          gameImageAutoGenerationEnabled: false,
          gameStoryboardAutoIllustrationsEnabled: false,
          gameCombatStyle: "classic",
          gameCombatState: {
            party,
            enemies,
            itemEffects: [],
            mechanics: [],
            dialogueCues: [],
            startMessageId: anchor,
            combatStyle: "classic",
          },
        },
      });
      expect(patch.ok(), await patch.text()).toBeTruthy();
      await page.route("**/api/app-settings/ui", (route) => route.fulfill({ json: { value: "" } }));
      await seedUIState(page, {
        hasCompletedOnboarding: true,
        sidebarOpen: false,
        rightPanelOpen: false,
        chatHelpSeenModes: ["game"],
        gameInstantTextReveal: true,
        weatherEffects: false,
        theme: "dark",
      });
      await page.addInitScript(
        ({ id, version }) => {
          localStorage.setItem("marinara-active-chat-id", id);
          localStorage.setItem("marinara:whats-new:seen-version", version);
        },
        { id: chatId, version },
      );
      await page.goto("/");
      const cards = page.locator("[data-stage-card]");
      await expect(cards).toHaveCount(count + party.length, { timeout: 40_000 });
      // How far any card stands past the scene it is in, or under the map switch at its top (40px), in px.
      const cutBy = () =>
        cards.evaluateAll((all) => {
          let worst = 0;
          for (const card of all) {
            const scene = card.closest(".overflow-y-auto")!.getBoundingClientRect();
            const box = card.getBoundingClientRect();
            worst = Math.max(worst, scene.top + 38 - box.top, box.bottom - scene.bottom);
          }
          return Math.round(worst);
        });
      const attack = page.getByRole("button", { name: /^Attack/ }).first();
      await expect(attack).toBeVisible({ timeout: 40_000 });
      await expect.poll(cutBy).toBeLessThanOrEqual(1);
      await page.screenshot({ path: testInfo.outputPath(`stage-${count}-menu.png`) });
      await attack.click();
      await expect(page.getByText("Select a target...")).toBeVisible();
      await expect.poll(cutBy).toBeLessThanOrEqual(1);
      await page.screenshot({ path: testInfo.outputPath(`stage-${count}-target.png`) });
      if (count === 1) {
        await cards.first().click();
        await expect(page.locator('[data-component="CombatSpoils"]')).toBeVisible({ timeout: 30_000 });
        await expect.poll(cutBy).toBeLessThanOrEqual(1);
        await page.screenshot({ path: testInfo.outputPath("stage-victory.png") });
        await expect(page.getByTestId("marinara-fight-panel")).not.toContainText("XP");
      }
    } finally {
      await request.delete(`/api/chats/${chatId}`);
    }
  });
}
