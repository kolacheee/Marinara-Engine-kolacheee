// 3D Overworld (fork, phase 2b): roaming the wild with WASD meets the land's own foes at random, in a
// Classic (MRPG) game from the Engine's bestiary and in a ruleset game from the ruleset's own. An ambush
// stops the party where it was met, says so on the map, and sends a turn for the Game Master to tell.
// Needs WebGL (headless Chromium with SwiftShader works).
import { expect, test, type APIRequestContext, type Page } from "@playwright/test";
import { readFileSync } from "node:fs";
import { WORLD_GENERATOR_VERSION, WORLD_STARTER_KITS, parseWorldKit } from "@marinara-engine/shared";
import { openGame } from "./game-ruleset-fight-fixture.js";

const NAMES = ["Ashby", "Wending", "Calder", "Ravel", "Brennock", "Sallow", "Merrow", "Tarn", "Hale", "Oakes"];

function worldMeta() {
  const parsed = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.id === "high_fantasy")!);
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
  return {
    gameSessionStatus: "active",
    gameIntroPresented: true,
    gameImageAutoGenerationEnabled: false,
    enableAgents: false,
    enableTools: false,
    gameWorldKit: kit,
    gameWorld: { seed: 21, generatorVersion: WORLD_GENERATOR_VERSION, grounding: "expand", brief },
    gameTime: { day: 100, hour: 11, minute: 0 },
  };
}

/** Walks the party out into the wild, a few seconds at a time, until something meets it. */
async function roamUntilAmbushed(page: Page, request: APIRequestContext, chatId: string) {
  const met: Array<{ met: boolean; at: { x: number; y: number } }> = [];
  page.on("response", async (response) => {
    if (!response.url().includes("/overworld/roam") || response.request().method() !== "POST") return;
    if (response.ok()) met.push((await response.json()) as (typeof met)[number]);
    else console.log("roam refused", response.status(), await response.text());
  });
  await page.locator("[data-overworld3d] canvas").last().focus();
  const route = ["d", "d", "s", "s", "a", "a", "a", "w", "w", "w", "d", "d", "d", "d", "s", "s", "s", "s"];
  for (const key of [...route, ...route]) {
    await page.keyboard.down(key);
    await page.waitForTimeout(2500);
    await page.keyboard.up(key);
    await page.waitForTimeout(1500);
    if (met.some((one) => one.met)) break;
  }
  console.log(
    "roams",
    met.length,
    "ambushed",
    met.some((one) => one.met),
  );
  expect(met.some((one) => one.met)).toBe(true);
  const ow = (await request.get(`/api/game/${chatId}/overworld`).then((r) => r.json())) as {
    overworld: { walk: { met?: { x: number; y: number } } | null; at?: { x: number; y: number } };
  };
  expect(ow.overworld.walk?.met).toBeTruthy();
  // Stopped where it was met.
  expect(Math.round(ow.overworld.at!.x)).toBe(ow.overworld.walk!.met!.x);
  expect(Math.round(ow.overworld.at!.y)).toBe(ow.overworld.walk!.met!.y);
  await expect(page.getByText(/Something stirs in the wild!/u)).toBeVisible({ timeout: 20_000 });
  // No more walking until the meeting is told.
  const before = JSON.stringify(ow.overworld.at);
  await page.locator("[data-overworld3d] canvas").last().focus();
  await page.keyboard.down("d");
  await page.waitForTimeout(2000);
  await page.keyboard.up("d");
  await page.waitForTimeout(1500);
  const after = (await request.get(`/api/game/${chatId}/overworld`).then((r) => r.json())) as {
    overworld: { at?: unknown };
  };
  expect(JSON.stringify(after.overworld.at)).toBe(before);
  // The ambush went to the Game Master as the player's turn.
  const messages = (await request.get(`/api/chats/${chatId}/messages`).then((r) => r.json())) as Array<{
    role: string;
    content: string;
  }>;
  expect(messages.some((one) => one.role === "user" && /Something stirs in the wild/u.test(one.content))).toBe(true);
}

test("3D Overworld: roaming a Classic game's wild meets the land's foes", async ({ page, request }, testInfo) => {
  test.setTimeout(600_000);
  const created = await request.post("/api/chats", { data: { name: "3D ambush", mode: "game", characterIds: [] } });
  const chatId = ((await created.json()) as { id: string }).id;
  try {
    await request.patch(`/api/chats/${chatId}/metadata`, {
      data: {
        ...worldMeta(),
        gameId: `ow3d-ambush-${chatId}`,
        gameSetupConfig: { marinaraClasses: true, genre: "fantasy", difficulty: "brutal" },
      },
    });
    await request.post(`/api/chats/${chatId}/messages`, { data: { role: "assistant", content: "The road waits." } });
    await page.addInitScript(() => localStorage.setItem("marinara.overworld3d", "1"));
    await openGame(page, chatId);
    await expect(page.locator("[data-overworld3d]")).toHaveAttribute("data-overworld3d", "ready", { timeout: 400_000 });
    await roamUntilAmbushed(page, request, chatId);
    await page.screenshot({ path: testInfo.outputPath("ambush-classic.png") });
  } finally {
    await request.delete(`/api/chats/${chatId}`);
  }
});

test("3D Overworld: roaming a ruleset game's wild meets its bestiary's creatures", async ({
  page,
  request,
}, testInfo) => {
  test.setTimeout(600_000);
  const doc = JSON.parse(readFileSync(new URL("../docs/examples/rulesets/ember-roads.json", import.meta.url), "utf8"));
  doc.id = `ember-roads-wild-${Date.now()}`;
  // Habitats (Capability API 1.863): the jackal lives on open land and in the woods.
  const creatures = doc.catalogs.find((one: { holds?: string }) => one.holds === "creatures");
  for (const entry of creatures.entries)
    if (entry.id === "rust-jackal") entry.creature.habitats = ["grassland", "forest"];
  const imported = await request.post("/api/game-rulesets/import", { data: { definition: JSON.stringify(doc) } });
  expect(imported.ok(), await imported.text()).toBeTruthy();
  const rulesetId = (await imported.json()).rulesetId as string;
  const made = await request.post("/api/game/create", {
    data: {
      name: "3D ruleset ambush",
      setupConfig: {
        genre: "fantasy",
        setting: "Roads",
        tone: "grim",
        difficulty: "brutal",
        playerGoals: "Get through",
        gmMode: "standalone",
        rating: "sfw",
        partyCharacterIds: [],
        combatStyle: "classic",
        combatDirector: true,
        gmBossControl: false,
        ruleset: { id: rulesetId, version: doc.version ?? 1, packageId: null, options: {} },
      },
    },
  });
  expect(made.ok(), await made.text()).toBeTruthy();
  const chatId = (await made.json()).sessionChat.id as string;
  try {
    const patched = await request.patch(`/api/chats/${chatId}/metadata`, { data: worldMeta() });
    expect(patched.ok(), await patched.text()).toBeTruthy();
    await request.post(`/api/chats/${chatId}/messages`, { data: { role: "assistant", content: "The road waits." } });
    await page.addInitScript(() => localStorage.setItem("marinara.overworld3d", "1"));
    await openGame(page, chatId);
    await expect(page.locator("[data-overworld3d]")).toHaveAttribute("data-overworld3d", "ready", { timeout: 400_000 });
    await roamUntilAmbushed(page, request, chatId);
    await page.screenshot({ path: testInfo.outputPath("ambush-ruleset.png") });
    // What the Game Master is told: exactly the ruleset's creatures (debug route).
    const told = await request.get(`/api/game/${chatId}/overworld/meeting`);
    expect(told.ok(), await told.text()).toBeTruthy();
    const meeting = (await told.json()) as { text: string };
    console.log("meeting:", meeting.text);
    expect(meeting.text).toMatch(/Cinder Moth|Rust Jackal|Toll Warden/u);
    expect(meeting.text).not.toMatch(/Glass Wader/u);
  } finally {
    await request.delete(`/api/chats/${chatId}`);
    await request.delete(`/api/game-rulesets?rulesetId=${encodeURIComponent(rulesetId)}&force=true`);
  }
});
