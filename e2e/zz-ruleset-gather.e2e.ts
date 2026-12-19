// A ruleset's own gathering lines and recipes (Capability API 1.870, read ahead on the fork) on the 3D Overworld:
// the world map lists the ruleset's recipes in place of the setting's, a workshop recipe turns the ruleset's own
// items into another in a town, and a gathering spot rolls the ruleset's loot table instead of the setting's yield.
import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import {
  WORLD_GENERATOR_VERSION,
  WORLD_STARTER_KITS,
  parseWorldKit,
  worldGatherNodes,
  type GameWorld,
} from "@marinara-engine/shared";
import { withImports } from "./game-ruleset-fight-fixture.js";

const NAMES = ["Ashby", "Wending", "Calder", "Ravel", "Brennock", "Sallow", "Merrow", "Tarn", "Hale", "Oakes"];
const HABITATS = [
  "grassland",
  "forest",
  "desert",
  "snow",
  "swamp",
  "mountain",
  "coast",
  "ruins",
  "underground",
  "urban",
];

test("a ruleset's gathering lines and recipes on the world map", async ({ request }) => {
  test.setTimeout(300_000);
  await withImports(request, async (cleanup) => {
    const doc = JSON.parse(readFileSync(new URL("../docs/examples/rulesets/gravewatch.json", import.meta.url), "utf8"));
    doc.id = "gravewatch-gather-e2e";
    doc.items.gathering = [{ table: "grave_goods", habitats: HABITATS }];
    doc.items.recipes = [
      {
        id: "tonic_from_pages",
        label: "Steep the litany into a tonic",
        station: "workshop",
        inputs: [{ item: "kit/litany-page", count: 2 }],
        output: { item: "kit/warming-tonic", count: 1 },
        minutes: 45,
      },
    ];
    const imported = await request.post("/api/game-rulesets/import", { data: { definition: JSON.stringify(doc) } });
    expect(imported.ok(), await imported.text()).toBeTruthy();
    const rulesetId = (await imported.json()).rulesetId as string;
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
    const created = await request.post("/api/chats", {
      data: { name: "Ruleset gather", mode: "game", characterIds: [] },
    });
    const chatId = ((await created.json()) as { id: string }).id;
    cleanup.push({ chatId, rulesetId, anchor: "" });
    const patched = await request.patch(`/api/chats/${chatId}/metadata`, {
      data: {
        gameId: `rgather-${chatId}`,
        gameSessionStatus: "active",
        gameIntroPresented: true,
        gameImageAutoGenerationEnabled: false,
        enableAgents: false,
        enableTools: false,
        gameRuleset: { id: rulesetId, version: 1, packageId: null, options: {} },
        gameWorldKit: kit,
        gameWorld: { seed: 21, generatorVersion: WORLD_GENERATOR_VERSION, grounding: "expand", brief },
        gameTime: { day: 100, hour: 11, minute: 0 },
      },
    });
    expect(patched.ok(), await patched.text()).toBeTruthy();
    await request.post(`/api/chats/${chatId}/messages`, { data: { role: "assistant", content: "The road waits." } });
    const meta = async () => {
      const m = ((await request.get(`/api/chats/${chatId}`).then((r) => r.json())) as { metadata: string | object })
        .metadata;
      return (typeof m === "string" ? JSON.parse(m) : m) as Record<string, unknown>;
    };
    const game = ((await request.get(`/api/game/${chatId}/world`).then((r) => r.json())) as { world: GameWorld }).world;
    const ow = (await request.get(`/api/game/${chatId}/overworld`).then((r) => r.json())) as {
      overworld: { here: string; recipes?: Array<{ id: string; station: string; inputs: Array<{ item: string }> }> };
    };
    console.log("recipes", JSON.stringify(ow.overworld.recipes));
    // the town shop still sells the setting's supplies, priced in the ruleset's money (loop panel r3)
    const shop = (ow.overworld as { supplyShop?: Array<{ name: string; said: string }> }).supplyShop ?? [];
    console.log("ruleset shop", JSON.stringify(shop));
    expect(shop.length).toBeGreaterThan(0);
    expect(ow.overworld.recipes?.map((recipe) => recipe.id)).toEqual(["tonic_from_pages"]);
    expect(ow.overworld.recipes![0]!.station).toBe("town");
    // the setting's own recipes are gone
    const remedy = await request.post(`/api/game/${chatId}/overworld/act`, {
      data: { kind: "craft", recipe: "remedy" },
    });
    expect(remedy.status()).toBe(404);

    // Make it in the starting town from two of the ruleset's own pages.
    const page = ow.overworld.recipes![0]!.inputs[0]!.item;
    await request.patch(`/api/chats/${chatId}/metadata`, {
      data: { gameInventory: [{ id: "st-pages", name: page, item: "kit/litany-page", quantity: 2 }] },
    });
    const made = await request.post(`/api/game/${chatId}/overworld/act`, {
      data: { kind: "craft", recipe: "tonic_from_pages" },
    });
    const madeBody = await made.text();
    console.log("craft", made.status(), madeBody.slice(0, 300));
    expect(made.ok(), madeBody).toBeTruthy();
    const afterCraft = JSON.stringify((await meta()).gameInventory);
    expect(afterCraft).toContain("kit/warming-tonic");
    expect(afterCraft).not.toContain("st-pages");

    // Walk out to the nearest gathering spot and take from it: the ruleset's grave goods come up.
    const start = game.world.places.find((place) => place.id === ow.overworld.here)!.at;
    const nodes = [...worldGatherNodes(game)].sort(
      (a, b) => Math.hypot(a.at.x - start.x, a.at.y - start.y) - Math.hypot(b.at.x - start.x, b.at.y - start.y),
    );
    let target: (typeof nodes)[number] | null = null;
    for (const node of nodes.slice(0, 12)) {
      const dx = node.at.x - start.x;
      const dy = node.at.y - start.y;
      const n = Math.max(2, Math.ceil(Math.hypot(dx, dy) / 0.5));
      if (n > 60) break;
      const path = Array.from({ length: n + 1 }, (_, i) => ({ x: start.x + (dx * i) / n, y: start.y + (dy * i) / n }));
      const res = await request.post(`/api/game/${chatId}/overworld/roam`, { data: { path } });
      const body = (await res.json()) as { met?: boolean };
      if (res.ok() && !body.met) {
        target = node;
        break;
      }
      await request.patch(`/api/chats/${chatId}/metadata`, { data: { gameWorldWalk: null } });
    }
    expect(target, "a gathering spot in reach").not.toBeNull();
    const before = (await meta()).gameInventory as Array<{ item?: string; quantity?: number }>;
    const took = await request.post(`/api/game/${chatId}/overworld/act`, {
      data: { kind: "gather", target: target!.id },
    });
    const tookBody = await took.text();
    console.log("gather", target!.id, target!.kind, took.status(), tookBody.slice(0, 300));
    expect(took.ok(), tookBody).toBeTruthy();
    const after = await meta();
    const lines = (after.gameActsPending as { lines: string[] }).lines;
    console.log("lines", JSON.stringify(lines));
    expect(lines.some((line) => line.startsWith("gathered ") || line.includes("gathered "))).toBe(true);
    const stacks = after.gameInventory as Array<{ item?: string; name: string; quantity?: number }>;
    console.log("inventory", JSON.stringify(stacks.map((stack) => [stack.name, stack.item])));
    const count = (list: Array<{ item?: string; quantity?: number }>) =>
      list
        .filter((stack) => stack.item?.startsWith("kit/") || stack.item?.startsWith("coin:"))
        .reduce((sum, stack) => sum + (stack.quantity ?? 1), 0);
    expect(count(stacks)).toBeGreaterThan(count(before));
    expect(JSON.stringify(stacks)).not.toMatch(/Wild herbs|Ore|Timber/u);
  });
});
