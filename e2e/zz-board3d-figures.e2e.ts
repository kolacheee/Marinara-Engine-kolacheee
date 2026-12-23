import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import { parseWorldKit, WORLD_STARTER_KITS, type TacticalCombatState } from "../packages/shared/src/index.js";
import { seedUIState } from "./ui-state-fixture.js";

/** The fighters of the 3D combat board as 3D figures (fork): whoever has a 3D body stands there as one and its picture
 *  is not drawn, and a strike is acted out before its number shows. FIGURES_KIT and FIGURES_FOES (comma list) pick the
 *  setting and the foes; pictures land in the test's output. */
const version = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")).version;
const KIT = process.env.FIGURES_KIT ?? "high_fantasy";
const FOES = (process.env.FIGURES_FOES ?? "Wolf,Goblin,Bandit Captain,Giant Spider").split(",");
const ENV = process.env.FIGURES_ENV ?? "forest";
const unit = (id: string, name: string, side: "player" | "enemy") => ({
  id,
  name,
  hp: 30,
  maxHp: 30,
  mp: 10,
  maxMp: 10,
  attack: 7,
  defense: 4,
  speed: side === "player" ? 9 : 4,
  level: 1,
  side,
});

test("3D figures fight on the 3D board", async ({ page, request }, testInfo) => {
  test.setTimeout(180_000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error" && /board3d|THREE|WebGL/i.test(m.text())) errors.push(m.text());
  });
  let chatId: string | undefined;
  try {
    const created = await request.post("/api/game/create", {
      data: {
        name: "3D figures",
        setupConfig: {
          genre: "Fantasy",
          setting: "A pass",
          tone: "Adventure",
          difficulty: "normal",
          playerGoals: "Hold",
          gmMode: "standalone",
          rating: "sfw",
          partyCharacterIds: [],
          combatStyle: "tactical",
          tacticalBattlefield: { seed: 11, size: "medium" },
        },
      },
    });
    expect(created.ok(), await created.text()).toBeTruthy();
    chatId = (await created.json()).sessionChat.id as string;
    const party = ["Ana", "Bo", "Cy", "Dee"].map((name) => unit(name.toLowerCase(), name, "player"));
    const enemies = FOES.map((name, i) => unit(`f${i}`, name, "enemy"));
    const parsed = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.id === KIT)!);
    if (parsed.ok) await request.patch(`/api/chats/${chatId}/metadata`, { data: { gameWorldKit: parsed.kit } });
    const started = await request.post("/api/game/combat/tactical/start", {
      data: { chatId, party, enemies, environment: ENV, formation: "line" },
    });
    expect(started.ok(), await started.text()).toBeTruthy();
    const state = (await started.json()).state as TacticalCombatState;
    // The first of each side face each other in the middle, on level ground, so that one can strike.
    const [mx, my] = [Math.floor(state.grid.tiles[0]!.length / 2), Math.floor(state.grid.tiles.length / 2)];
    const place = (id: string, x: number, y: number) => {
      const one = state.units.find((u) => u.id === id);
      if (!one) return;
      Object.assign(one, { x, y });
      state.grid.tiles[y]![x] = "plains";
      if (state.grid.elevation) state.grid.elevation[y]![x] = 0;
    };
    ["ana", "bo", "cy", "dee"].forEach((id, i) => place(id, mx - 3 + i * 2, my + 1 + (i % 2)));
    enemies.forEach((foe, i) => place(foe.id, mx - 3 + i * 2, my - (i % 2)));
    const message = await request.post(`/api/chats/${chatId}/messages`, {
      data: { role: "assistant", content: "An ambush in the pass. [state: combat]" },
    });
    const patched = await request.patch(`/api/chats/${chatId}/metadata`, {
      data: {
        gameSessionStatus: "active",
        gameIntroPresented: true,
        gameActiveState: "combat",
        gameImageAutoGenerationEnabled: false,
        gameStoryboardAutoIllustrationsEnabled: false,
        gameCombatStyle: "tactical",
        gameCombatState: {
          party,
          enemies,
          startMessageId: (await message.json()).id,
          combatStyle: "tactical",
          sceneEnvironmentType: ENV,
          formation: "line",
        },
        gameTacticalCombatSnapshot: state,
      },
    });
    expect(patched.ok(), await patched.text()).toBeTruthy();
    await page.route("**/api/app-settings/ui", (route) => route.fulfill({ json: { value: "" } }));
    await seedUIState(page, {
      hasCompletedOnboarding: true,
      sidebarOpen: false,
      rightPanelOpen: false,
      chatHelpSeenModes: ["game"],
      gameInstantTextReveal: true,
      weatherEffects: false,
    });
    await page.addInitScript(
      ({ id, version }) => {
        localStorage.setItem("marinara-active-chat-id", id);
        localStorage.setItem("marinara:whats-new:seen-version", version);
        localStorage.setItem("marinara.overworld3d", "1");
      },
      { id: chatId, version },
    );
    await page.goto("/");
    const battle = page.locator('[data-component="TacticalCombatUI"]');
    await expect(battle.locator('[data-board3d="ready"]')).toBeVisible({ timeout: 60_000 });
    const standing = () =>
      battle
        .locator("[data-board3d]")
        .first()
        .evaluate(
          (el, ids) => {
            const api = (el as HTMLElement & { board3d?: { figure(id: string): boolean } }).board3d;
            return ids.filter((id) => api?.figure(id));
          },
          [...party, ...enemies].map((one) => one.id),
        );
    await expect.poll(standing, { timeout: 60_000 }).toHaveLength(party.length + enemies.length);
    // no picture is drawn where a figure stands
    await expect(battle.locator("button[aria-label*=' HP, row '] img")).toHaveCount(0);
    await page.waitForTimeout(1500);
    await page.screenshot({ path: testInfo.outputPath(`figures-${KIT}.png`) });

    await battle.getByRole("button", { name: /^Ana,/ }).first().click({ force: true });
    await battle.getByRole("button", { name: "Attack", exact: true }).click();
    await page.screenshot({ path: testInfo.outputPath(`figures-${KIT}-aim.png`) });
    await battle.locator("button[aria-label*=' HP, row ']:has(.animate-pulse)").first().click({ force: true });
    await battle.getByRole("button", { name: "Confirm", exact: true }).click();
    for (let i = 0; i < 6; i++) {
      await page.waitForTimeout(250);
      await page.screenshot({ path: testInfo.outputPath(`figures-${KIT}-strike-${i}.png`) });
    }
    await expect(battle.getByRole("button", { name: "End Turn" })).toBeEnabled({ timeout: 60_000 });
    expect(errors, "errors on the board").toEqual([]);
  } finally {
    if (chatId) await request.delete(`/api/chats/${chatId}?force=true`).catch(() => undefined);
  }
});
