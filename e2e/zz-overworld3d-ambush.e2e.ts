// 3D Overworld (fork, phase 2b): roaming the wild with WASD meets the land's own foes at random, in a
// Classic (MRPG) game from the Engine's bestiary and in a ruleset game from the ruleset's own. An ambush
// stops the party where it was met, says so on the map, and sends a turn for the Game Master to tell.
// Needs WebGL (headless Chromium with SwiftShader works).
import {
  expect,
  test,
  type APIRequestContext,
  type Page,
} from "@playwright/test";
import { readFileSync } from "node:fs";
import { createServer, type Server } from "node:http";
import {
  WORLD_GENERATOR_VERSION,
  WORLD_STARTER_KITS,
  parseWorldKit,
} from "@marinara-engine/shared";
import { openGame } from "./game-ruleset-fight-fixture.js";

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
];

/**
 * A local model (no paid provider): a Game Master turn (streamed) answers with the fight starting, and the
 * fight's setup (not streamed) answers with a blueprint whose enemies the Engine must replace with the ones
 * the land rolled. Every Game Master prompt is kept, to check the meeting was told.
 */
async function localModel(): Promise<{
  server: Server;
  baseUrl: string;
  told: string[];
}> {
  const told: string[] = [];
  const server = createServer(async (incoming, response) => {
    let body = "";
    for await (const chunk of incoming) body += chunk;
    if (incoming.method !== "POST") {
      response.writeHead(404).end();
      return;
    }
    const json = JSON.parse(body || "{}") as { stream?: boolean };
    if (json.stream) {
      told.push(body);
      response.writeHead(200, {
        "content-type": "text/event-stream",
        connection: "close",
      });
      const write = (delta: unknown, finishReason: string | null = null) =>
        response.write(
          `data: ${JSON.stringify({ choices: [{ index: 0, delta, finish_reason: finishReason }] })}\n\n`,
        );
      write({
        content:
          "Shapes break from the grass and circle the party. [state: combat]",
      });
      write({}, "stop");
      response.end("data: [DONE]\n\n");
      return;
    }
    const blueprint = {
      party: [{ name: "Player" }],
      enemies: [{ name: "Something in the grass", tier: "standard" }],
      environment: "open grassland",
      styleNotes: { environmentType: "plains" },
    };
    response.setHeader("Content-Type", "application/json");
    response.end(
      JSON.stringify({
        id: "local-proof",
        object: "chat.completion",
        choices: [
          {
            index: 0,
            message: { role: "assistant", content: JSON.stringify(blueprint) },
            finish_reason: "stop",
          },
        ],
        usage: { prompt_tokens: 10, completion_tokens: 5, total_tokens: 15 },
      }),
    );
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  if (!address || typeof address === "string")
    throw new Error("The model fixture did not bind");
  return { server, baseUrl: `http://127.0.0.1:${address.port}/v1`, told };
}

async function localConnection(request: APIRequestContext, baseUrl: string) {
  const connection = await request.post("/api/connections", {
    data: {
      name: "Ambush fixture",
      provider: "custom",
      baseUrl,
      apiKey: "synthetic-test-key",
      model: "ambush-fixture",
      maxContext: 32768,
      treatAsLocalEndpoint: true,
    },
  });
  expect(connection.ok(), await connection.text()).toBeTruthy();
  return (await connection.json()).id as string;
}

/** The ambush turn is told, the Game Master starts the fight, and the fight is exactly what the land rolled. */
async function battleStarts(
  page: Page,
  fight: ReturnType<typeof fightStarted>,
  told: string[],
  meetsWord: RegExp,
  enemyName: RegExp,
  shot: string,
) {
  await expect
    .poll(() => fight.enemies, { timeout: 300_000, intervals: [2000] })
    .toBeTruthy();
  expect(fight.status).toBe(200);
  const enemies = fight.enemies!;
  console.log("fight enemies:", enemies.map((one) => one.name).join(", "));
  expect(enemies.length).toBeGreaterThan(0);
  for (const enemy of enemies) expect(enemy.name).toMatch(enemyName);
  expect(enemies.some((one) => one.name === "Something in the grass")).toBe(
    false,
  );
  expect(told.some((body) => meetsWord.test(body))).toBe(true);
  // The battle screen opens on them (not the setup's refusal).
  await expect(
    page
      .getByText("Battle starts.")
      .or(page.getByText(enemies[0]!.name))
      .first(),
  ).toBeVisible({
    timeout: 60_000,
  });
  await expect(
    page.getByText("The combat decision could not be completed."),
  ).toHaveCount(0);
  await page.waitForTimeout(4000);
  await page.screenshot({ path: shot });
}

/** The fight set up for this page (the encounter init answer), once there is one. */
function fightStarted(page: Page) {
  const fight: { enemies?: Array<{ name: string }>; status?: number } = {};
  page.on("response", async (response) => {
    if (
      !response.url().includes("/api/encounter/init") ||
      response.request().method() !== "POST"
    )
      return;
    fight.status = response.status();
    const body = (await response.json().catch(() => null)) as {
      combatState?: { enemies?: Array<{ name: string }> };
    } | null;
    fight.enemies = body?.combatState?.enemies ?? [];
  });
  return fight;
}

function worldMeta() {
  const parsed = parseWorldKit(
    WORLD_STARTER_KITS.find((kit) => kit.id === "high_fantasy")!,
  );
  if (!parsed.ok) throw new Error("kit");
  const kit = parsed.kit;
  const brief = {
    briefVersion: 1 as const,
    premise: "A quiet season before trouble.",
    placeNames: kit.cultures.map((culture) => ({
      culture: culture.id,
      names: NAMES,
    })),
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
    gameWorld: {
      seed: 21,
      generatorVersion: WORLD_GENERATOR_VERSION,
      grounding: "expand",
      brief,
    },
    gameTime: { day: 100, hour: 11, minute: 0 },
  };
}

/** Walks the party out into the wild, a few seconds at a time, until something meets it. */
async function roamUntilAmbushed(
  page: Page,
  request: APIRequestContext,
  chatId: string,
) {
  const met: Array<{ met: boolean; at: { x: number; y: number } }> = [];
  page.on("response", async (response) => {
    if (
      !response.url().includes("/overworld/roam") ||
      response.request().method() !== "POST"
    )
      return;
    if (response.ok())
      met.push((await response.json()) as (typeof met)[number]);
    else console.log("roam refused", response.status(), await response.text());
  });
  await page.locator("[data-overworld3d] canvas").last().focus();
  // Keep going one way while the party moves; turn when it is blocked (water, walls) and nothing was posted.
  // West first: the start town (seed 21) has the sea on its east.
  const keys = ["a", "s", "w", "d"];
  let turn = 0;
  const spot = () => met.at(-1)?.at ?? { x: -99, y: -99 };
  for (let press = 0; press < 60; press++) {
    const from = spot();
    // the game may take the keyboard (its turn box), so the map is given it back each time
    await page.locator("[data-overworld3d] canvas").last().focus();
    await page.keyboard.down(keys[turn % 4]!);
    await page.waitForTimeout(3000);
    await page.keyboard.up(keys[turn % 4]!);
    await page.waitForTimeout(1500);
    if (met.some((one) => one.met)) break;
    const to = spot();
    if (Math.hypot(to.x - from.x, to.y - from.y) < 0.5 || press % 6 === 5)
      turn += 1 + (press % 2);
  }
  console.log(
    "roams",
    met.length,
    "ambushed",
    met.some((one) => one.met),
  );
  expect(met.some((one) => one.met)).toBe(true);
  // The roam answer that met something stops the party there. (The walk record itself may already be
  // marked fought: with a model connected the Game Master answers the ambush turn within seconds.)
  const hit = met.find((one) => one.met)!;
  const ow = (await request
    .get(`/api/game/${chatId}/overworld`)
    .then((r) => r.json())) as {
    overworld: { at?: { x: number; y: number } };
  };
  expect(ow.overworld.at).toEqual(hit.at);
  // the map's banner, unless the fight already took the screen (a Classic battle starts within a second or two)
  await expect(
    page.getByText(/Something stirs in the wild!|Battle starts\./u).first(),
  ).toBeVisible({ timeout: 20_000 });
  // No more walking until the meeting is told.
  const before = JSON.stringify(ow.overworld.at);
  const map = page.locator("[data-overworld3d] canvas").last();
  // (the battle may take the screen between the look and the focus; then there is no map left to walk on)
  if (
    await map.focus({ timeout: 5_000 }).then(
      () => true,
      () => false,
    )
  ) {
    await page.keyboard.down("d");
    await page.waitForTimeout(2000);
    await page.keyboard.up("d");
    await page.waitForTimeout(1500);
  }
  const after = (await request
    .get(`/api/game/${chatId}/overworld`)
    .then((r) => r.json())) as {
    overworld: { at?: unknown };
  };
  expect(JSON.stringify(after.overworld.at)).toBe(before);
  // The ambush went to the Game Master as the player's turn.
  const messages = (await request
    .get(`/api/chats/${chatId}/messages`)
    .then((r) => r.json())) as Array<{
    role: string;
    content: string;
  }>;
  expect(
    messages.some(
      (one) =>
        one.role === "user" && /Something stirs in the wild/u.test(one.content),
    ),
  ).toBe(true);
}

test("3D Overworld: roaming a Classic game's wild meets the land's foes", async ({
  page,
  request,
}, testInfo) => {
  test.setTimeout(900_000);
  const model = await localModel();
  const connectionId = await localConnection(request, model.baseUrl);
  const created = await request.post("/api/chats", {
    data: { name: "3D ambush", mode: "game", characterIds: [], connectionId },
  });
  const chatId = ((await created.json()) as { id: string }).id;
  try {
    await request.patch(`/api/chats/${chatId}/metadata`, {
      data: {
        ...worldMeta(),
        gameId: `ow3d-ambush-${chatId}`,
        gameSetupConfig: {
          marinaraClasses: true,
          genre: "fantasy",
          difficulty: "brutal",
        },
      },
    });
    await request.post(`/api/chats/${chatId}/messages`, {
      data: { role: "assistant", content: "The road waits." },
    });
    await page.addInitScript(() =>
      localStorage.setItem("marinara.overworld3d", "1"),
    );
    await openGame(page, chatId);
    await expect(page.locator("[data-overworld3d]")).toHaveAttribute(
      "data-overworld3d",
      "ready",
      { timeout: 400_000 },
    );
    const fight = fightStarted(page);
    await roamUntilAmbushed(page, request, chatId);
    await page.screenshot({ path: testInfo.outputPath("ambush-classic.png") });
    await battleStarts(
      page,
      fight,
      model.told,
      /meets the land's own foes/u,
      /./u,
      testInfo.outputPath("battle-classic.png"),
    );
  } finally {
    await request.delete(`/api/chats/${chatId}`);
    await request
      .delete(`/api/connections/${connectionId}`)
      .catch(() => undefined);
    model.server.closeAllConnections();
    model.server.close();
  }
});

test("3D Overworld: roaming a ruleset game's wild meets its bestiary's creatures", async ({
  page,
  request,
}, testInfo) => {
  test.setTimeout(900_000);
  const model = await localModel();
  const connectionId = await localConnection(request, model.baseUrl);
  const doc = JSON.parse(
    readFileSync(
      new URL("../docs/examples/rulesets/ember-roads.json", import.meta.url),
      "utf8",
    ),
  );
  doc.id = `ember-roads-wild-${Date.now()}`;
  // Habitats (Capability API 1.863): the jackal lives on open land and in the woods.
  const creatures = doc.catalogs.find(
    (one: { holds?: string }) => one.holds === "creatures",
  );
  for (const entry of creatures.entries)
    if (entry.id === "rust-jackal")
      entry.creature.habitats = ["grassland", "forest"];
  const imported = await request.post("/api/game-rulesets/import", {
    data: { definition: JSON.stringify(doc) },
  });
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
        ruleset: {
          id: rulesetId,
          version: doc.version ?? 1,
          packageId: null,
          options: {},
        },
      },
    },
  });
  expect(made.ok(), await made.text()).toBeTruthy();
  const chatId = (await made.json()).sessionChat.id as string;
  try {
    const attached = await request.patch(`/api/chats/${chatId}`, {
      data: { connectionId },
    });
    expect(attached.ok(), await attached.text()).toBeTruthy();
    // The player's Ember Roads sheet, so the ruleset's fight can read their numbers.
    const patched = await request.patch(`/api/chats/${chatId}/metadata`, {
      data: {
        ...worldMeta(),
        gameCharacterCards: [
          {
            name: "Player",
            rulesetSheet: {
              v: 1,
              build: {
                abilities: { brawn: 2, wits: 2, heart: 1 },
                fields: { toughness: 6 },
                lists: {},
              },
            },
          },
        ],
      },
    });
    expect(patched.ok(), await patched.text()).toBeTruthy();
    await request.post(`/api/chats/${chatId}/messages`, {
      data: { role: "assistant", content: "The road waits." },
    });
    await page.addInitScript(() =>
      localStorage.setItem("marinara.overworld3d", "1"),
    );
    await openGame(page, chatId);
    await expect(page.locator("[data-overworld3d]")).toHaveAttribute(
      "data-overworld3d",
      "ready",
      { timeout: 400_000 },
    );
    const fight = fightStarted(page);
    await roamUntilAmbushed(page, request, chatId);
    await page.screenshot({ path: testInfo.outputPath("ambush-ruleset.png") });
    await battleStarts(
      page,
      fight,
      model.told,
      /meets the land's own creatures/u,
      /^(Cinder Moth|Rust Jackal|Toll Warden)( [A-Z])?$/u,
      testInfo.outputPath("battle-ruleset.png"),
    );
    // What the Game Master was told: the ruleset's own creatures of that land, never the marsh's wader.
    const meetingPrompt = model.told.find((body) =>
      /meets the land's own creatures/u.test(body),
    )!;
    expect(meetingPrompt).toMatch(/Cinder Moth|Rust Jackal|Toll Warden/u);
    expect(meetingPrompt).not.toMatch(/Glass Wader/u);
  } finally {
    await request.delete(`/api/chats/${chatId}`);
    await request.delete(
      `/api/game-rulesets?rulesetId=${encodeURIComponent(rulesetId)}&force=true`,
    );
    await request
      .delete(`/api/connections/${connectionId}`)
      .catch(() => undefined);
    model.server.closeAllConnections();
    model.server.close();
  }
});
