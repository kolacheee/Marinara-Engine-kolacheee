// 3D Overworld (fork): an ambush in the wild ends in a battle. The party roams a ruleset game's wild with WASD
// until the land's creatures meet it; the ambush turn goes to the Game Master, who is told exactly which
// creatures came; its reply opens the fight with a [combat] tag, and the battle that starts holds exactly those
// creatures, even though the fight setup's model asked for others. A local model stands in for both calls, so
// nothing paid is called: what is proven is the Engine's whole path, not a model's obedience.
// Needs WebGL (headless Chromium with SwiftShader works).
import { expect, test, type Page } from "@playwright/test";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { readFileSync } from "node:fs";
import { WORLD_GENERATOR_VERSION, WORLD_STARTER_KITS, parseWorldKit } from "@marinara-engine/shared";
import { openGame } from "./game-ruleset-fight-fixture.js";

const NAMES = ["Ashby", "Wending", "Calder", "Ravel", "Brennock", "Sallow", "Merrow", "Tarn", "Hale", "Oakes"];
const MEETING = /the party meets the land's own creatures: ([^.]+)\./u;

function worldMeta() {
  const parsed = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.id === "high_fantasy")!);
  if (!parsed.ok) throw new Error("kit");
  const kit = parsed.kit;
  return {
    gameSessionStatus: "active",
    gameIntroPresented: true,
    gameImageAutoGenerationEnabled: false,
    gameStoryboardAutoIllustrationsEnabled: false,
    enableAgents: false,
    enableTools: false,
    gameWorldKit: kit,
    gameWorld: {
      seed: 21,
      generatorVersion: WORLD_GENERATOR_VERSION,
      grounding: "expand",
      brief: {
        briefVersion: 1 as const,
        premise: "A quiet season before trouble.",
        placeNames: kit.cultures.map((culture) => ({ culture: culture.id, names: NAMES })),
        peopleNames: [],
        groups: [],
        events: [],
      },
    },
    gameTime: { day: 100, hour: 11, minute: 0 },
  };
}

type Asked = { stream: boolean; text: string };

/** The local model: a story turn (streamed) is the Game Master, the fight's setup (not streamed) its blueprint. */
function localModel(asked: Asked[]) {
  return createServer(async (incoming: IncomingMessage, response: ServerResponse) => {
    const chunks: Buffer[] = [];
    for await (const chunk of incoming) chunks.push(Buffer.from(chunk));
    if (incoming.method !== "POST") {
      response.writeHead(404).end();
      return;
    }
    const body = JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
    const text = (body.messages ?? [])
      .map((message: { content?: unknown }) =>
        typeof message.content === "string" ? message.content : JSON.stringify(message.content ?? ""),
      )
      .join("\n");
    const stream = body.stream === true;
    asked.push({ stream, text });
    let content: string;
    if (stream) {
      // The Game Master: names what it was told met the party, as the prompt asks.
      const met = text.match(MEETING)?.[1] ?? "";
      const names = met
        .split(",")
        .map((part: string) =>
          part
            .replace(/\([^)]*\)/gu, "")
            .replace(/^\s*\d+\s*[x×]?\s*/iu, "")
            .trim(),
        )
        .filter(Boolean);
      content = names.length
        ? `Out of the long grass they come, fast and low. [combat: enemies="${names.join(", ")}"]`
        : "The road is quiet.";
    } else {
      // The fight's setup asks for the wrong foe on purpose: the Engine must keep the land's own creatures.
      content = JSON.stringify({ party: [{ name: "Juno" }], enemies: [{ name: "Glass Wader" }] });
    }
    if (stream) {
      response.writeHead(200, { "content-type": "text/event-stream", connection: "close" });
      const write = (delta: unknown, finishReason: string | null = null) =>
        response.write(`data: ${JSON.stringify({ choices: [{ index: 0, delta, finish_reason: finishReason }] })}\n\n`);
      write({ content });
      write({}, "stop");
      response.end("data: [DONE]\n\n");
      return;
    }
    response.setHeader("content-type", "application/json");
    response.end(
      JSON.stringify({
        id: "local-proof",
        object: "chat.completion",
        choices: [{ index: 0, message: { role: "assistant", content }, finish_reason: "stop" }],
        usage: { prompt_tokens: 10, completion_tokens: 5, total_tokens: 15 },
      }),
    );
  });
}

/** Walks one way while the party moves and turns when it is blocked (water, walls), until something meets it. */
async function roamUntilAmbushed(page: Page, roams: ReadonlyArray<{ met?: boolean; at?: { x: number; y: number } }>) {
  await page.locator("[data-overworld3d] canvas").last().focus();
  // West first: the start town (seed 21) has the sea on its east.
  const keys = ["a", "s", "w", "d"];
  let turn = 0;
  const spot = () => roams.at(-1)?.at ?? { x: -99, y: -99 };
  for (let press = 0; press < 70; press++) {
    const from = spot();
    // the game may take the keyboard (its turn box), so the map is given it back each time
    await page.locator("[data-overworld3d] canvas").last().focus();
    await page.keyboard.down(keys[turn % 4]!);
    await page.waitForTimeout(3000);
    await page.keyboard.up(keys[turn % 4]!);
    await page.waitForTimeout(1500);
    if (roams.some((one) => one.met)) return;
    const to = spot();
    if (Math.hypot(to.x - from.x, to.y - from.y) < 0.5 || press % 6 === 5) turn += 1 + (press % 2);
  }
}

test("3D Overworld: an ambush in a ruleset game's wild starts a battle with the creatures that met the party", async ({
  page,
  request,
}, testInfo) => {
  test.setTimeout(900_000);
  const asked: Asked[] = [];
  const model = localModel(asked);
  await new Promise<void>((resolve) => model.listen(0, "127.0.0.1", resolve));
  const address = model.address();
  if (!address || typeof address === "string") throw new Error("The model fixture did not bind");

  const doc = JSON.parse(readFileSync(new URL("../docs/examples/rulesets/ember-roads.json", import.meta.url), "utf8"));
  doc.id = `ember-roads-wild-fight-${Date.now()}`;
  const creatures = doc.catalogs.find((one: { holds?: string }) => one.holds === "creatures");
  for (const entry of creatures.entries)
    if (entry.id === "rust-jackal") entry.creature.habitats = ["grassland", "forest"];
  const imported = await request.post("/api/game-rulesets/import", { data: { definition: JSON.stringify(doc) } });
  expect(imported.ok(), await imported.text()).toBeTruthy();
  const rulesetId = (await imported.json()).rulesetId as string;
  const connection = await request.post("/api/connections", {
    data: {
      name: "Local wild fight fixture",
      provider: "custom",
      baseUrl: `http://127.0.0.1:${address.port}/v1`,
      apiKey: "synthetic-test-key",
      model: "wild-fight-fixture",
      maxContext: 32768,
      treatAsLocalEndpoint: true,
    },
  });
  expect(connection.ok(), await connection.text()).toBeTruthy();
  const connectionId = (await connection.json()).id as string;
  const made = await request.post("/api/game/create", {
    data: {
      name: "3D ambush battle",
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
  const roams: Array<{ met?: boolean; at?: { x: number; y: number } }> = [];
  page.on("response", async (response) => {
    if (!response.url().includes("/overworld/roam") || response.request().method() !== "POST") return;
    if (response.ok()) roams.push((await response.json()) as { met?: boolean; at?: { x: number; y: number } });
  });
  const fightCalls: string[] = [];
  page.on("response", (response) => {
    if (/\/api\/(encounter|game\/combat)/u.test(response.url()))
      fightCalls.push(`${response.request().method()} ${response.url().replace(/^.*\/api/u, "")} ${response.status()}`);
  });
  const inits: Array<{ status: number; body: string }> = [];
  page.on("response", async (response) => {
    if (!response.url().includes("/encounter/init")) return;
    inits.push({ status: response.status(), body: await response.text().catch(() => "") });
  });
  try {
    expect((await request.patch(`/api/chats/${chatId}`, { data: { connectionId } })).ok()).toBeTruthy();
    // A party member with a ruleset sheet, so the battle can read the party's numbers.
    const patched = await request.patch(`/api/chats/${chatId}/metadata`, {
      data: {
        ...worldMeta(),
        gameCharacterCards: [
          {
            name: "Juno",
            rulesetSheet: {
              v: 1,
              build: { abilities: { brawn: 2, wits: 2, heart: 1 }, fields: { toughness: 6 }, lists: {} },
            },
          },
        ],
      },
    });
    expect(patched.ok(), await patched.text()).toBeTruthy();
    const live = await request.patch(`/api/chats/${chatId}/game-state`, {
      data: { manual: true, location: "Roads", rulesetLive: { juno: { pools: { grit: { value: 11 } } } } },
    });
    expect(live.ok(), await live.text()).toBeTruthy();
    await request.post(`/api/chats/${chatId}/messages`, { data: { role: "assistant", content: "The road waits." } });
    await page.addInitScript(() => localStorage.setItem("marinara.overworld3d", "1"));
    await openGame(page, chatId);
    await expect(page.locator("[data-overworld3d]")).toHaveAttribute("data-overworld3d", "ready", { timeout: 400_000 });

    await roamUntilAmbushed(page, roams);
    expect(
      roams.some((one) => one.met),
      "the party was never ambushed",
    ).toBe(true);
    await page.screenshot({ path: testInfo.outputPath("1-ambushed.png") });

    // The Game Master is told exactly what met the party.
    const toldGm = () => asked.find((one) => one.stream && MEETING.test(one.text));
    await expect
      .poll(() => !!toldGm(), { timeout: 120_000 })
      .toBe(true)
      .catch((error) => {
        for (const one of asked) console.log("asked", one.stream, one.text.slice(-1500));
        throw error;
      });
    const meeting = toldGm()!.text.match(MEETING)![1]!;
    console.log("meeting told to the GM:", meeting);
    // Its reply opens the fight.
    await expect
      .poll(
        async () => {
          const messages = (await (await request.get(`/api/chats/${chatId}/messages`)).json()) as Array<{
            role: string;
            content: string;
          }>;
          return messages.some((one) => one.role === "assistant" && /\[combat:/u.test(one.content));
        },
        { timeout: 120_000 },
      )
      .toBe(true);
    await page.screenshot({ path: testInfo.outputPath("2-gm-reply.png") });

    // The battle starts, and its foes are the land's own creatures, not the setup model's.
    const metadata = async () => {
      const row = await (await request.get(`/api/chats/${chatId}`)).json();
      return (typeof row.metadata === "string" ? JSON.parse(row.metadata) : row.metadata) as Record<string, any>;
    };
    await expect
      .poll(async () => ((await metadata()).gameCombatState?.enemies ?? []).length, { timeout: 180_000 })
      .toBeGreaterThan(0);
    const enemyNames = ((await metadata()).gameCombatState.enemies as Array<{ name: string }>).map((one) => one.name);
    console.log("battle enemies:", enemyNames.join(", "), "| fight calls:", fightCalls.join(" ; "));
    expect(enemyNames.join(" ")).not.toMatch(/Glass Wader/u);
    for (const name of enemyNames) expect(meeting).toContain(name.replace(/ [A-Z]$/u, ""));
    await expect(page.getByText("Round 1", { exact: false }).first()).toBeVisible({ timeout: 60_000 });
    await expect(page.getByText(enemyNames[0]!, { exact: false }).first()).toBeVisible();
    await expect(page.getByText(/Glass Wader/u)).toHaveCount(0);
    await page.waitForTimeout(2000);
    await page.screenshot({ path: testInfo.outputPath("3-battle.png") });
    expect((await metadata()).gameRegionWalkFought, "the meeting is marked fought").toBeTruthy();
  } finally {
    await request.delete(`/api/chats/${chatId}`);
    await request.delete(`/api/game-rulesets?rulesetId=${encodeURIComponent(rulesetId)}&force=true`);
    await request.delete(`/api/connections/${connectionId}`);
    model.close();
  }
});
