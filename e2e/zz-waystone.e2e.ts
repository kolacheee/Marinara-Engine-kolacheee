// Waystones and travel means on the 3D Overworld (fork, the owner 2026-12-18): a party walks to a wild waystone,
// touches it (it joins the party's network), and steps through to a town's stone in an hour. In space, a party
// without a ship cannot fast travel by jump lane; with a ship in its inventory it can, and a transit gate takes it
// between gate worlds without one.
import { expect, test, type APIRequestContext } from "@playwright/test";
import {
  WORLD_GENERATOR_VERSION,
  WORLD_STARTER_KITS,
  parseWorldKit,
  worldWaystones,
  worldGatherNodes,
  worldTransportLines,
  worldTransportTrip,
  type GameWorld,
} from "@marinara-engine/shared";
import { openGame } from "./game-ruleset-fight-fixture.js";

const NAMES = ["Ashby", "Wending", "Calder", "Ravel", "Brennock", "Sallow", "Merrow", "Tarn", "Hale", "Oakes"];
type Scene = {
  partyAt(): number[];
  haltRoam(on: boolean, at?: number[]): void;
  lookAt(x: number, y: number, d?: number): void;
};

async function makeGame(request: APIRequestContext, kitId: string) {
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
  const created = await request.post("/api/chats", {
    data: { name: `Waystone ${kitId}`, mode: "game", characterIds: [] },
  });
  const chatId = ((await created.json()) as { id: string }).id;
  await request.patch(`/api/chats/${chatId}/metadata`, {
    data: {
      gameId: `waystone-${chatId}`,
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
  await request.post(`/api/chats/${chatId}/messages`, { data: { role: "assistant", content: "The road waits." } });
  const game = ((await request.get(`/api/game/${chatId}/world`).then((r) => r.json())) as { world: GameWorld }).world;
  const meta = async () => {
    const m = ((await request.get(`/api/chats/${chatId}`).then((r) => r.json())) as { metadata: string | object })
      .metadata;
    return (typeof m === "string" ? JSON.parse(m) : m) as Record<string, unknown>;
  };
  return { chatId, game, meta };
}

/** A purse for the party (a step through the stones costs a toll, 2026-12-18). */
async function givePurse(request: import("@playwright/test").APIRequestContext, chatId: string) {
  const ow = (await request.get(`/api/game/${chatId}/overworld`).then((r) => r.json())) as {
    overworld: { fares?: { family: Array<{ name: string; value: number }> } };
  };
  const family = ow.overworld.fares?.family;
  if (!family?.length) return;
  const big = [...family].sort((a, b) => b.value - a.value)[0]!;
  await request.post(`/api/game/inventory`, { data: { chatId, ops: [{ op: "add", name: big.name, count: 500 }] } });
}

test("space: fast travel needs a ship; transit gates do not", async ({ request }) => {
  const { chatId, game, meta } = await makeGame(request, "space_opera");
  try {
    const ow = (await request.get(`/api/game/${chatId}/overworld`).then((r) => r.json())) as {
      overworld: { here: string; means?: string[] };
    };
    console.log("here", ow.overworld.here, "means", ow.overworld.means);
    expect(ow.overworld.means).toEqual(["gate"]);
    const other = game.world.links.find((link) => link.from === ow.overworld.here || link.to === ow.overworld.here)!;
    const to = other.from === ow.overworld.here ? other.to : other.from;
    const refused = await request.post(`/api/game/${chatId}/overworld/walk`, { data: { to } });
    const body = (await refused.json()) as { error: string; needs?: string };
    console.log("without a ship", refused.status(), body.error);
    expect(refused.status()).toBe(400);
    expect(body.needs).toBe("a ship");
    // A transit gate (town stone) world to another: no ship needed.
    const gates = worldWaystones(game).filter((stone) => stone.town);
    expect(gates.length).toBeGreaterThan(1);
    const start = game.world.places.find((place) => place.id === ow.overworld.here)!;
    const homeGate = gates.find((stone) => stone.town === start.id);
    if (homeGate) {
      const dest = gates.find((stone) => stone.id !== homeGate.id)!;
      await givePurse(request, chatId);
      const went = await request.post(`/api/game/${chatId}/overworld/act`, {
        data: { kind: "waystone", target: homeGate.id, to: dest.id },
      });
      console.log("by gate", went.status(), (await went.text()).slice(0, 200));
      expect(went.ok()).toBe(true);
      const after = await meta();
      expect((after.gameWorldWalk as { by: string; to: string }).to).toBe(dest.town);
      // the next fast travel starts from there: put the party back for the ship check
      await request.patch(`/api/chats/${chatId}/metadata`, { data: { gameWorldWalk: null } });
    } else console.log("start world has no gate; gate step skipped");
    // Space's equivalents of the land loop (2026-12-18): the place the party is at is worked from the card, and the
    // party rests aboard wherever it is.
    {
      const here = (await request.get(`/api/game/${chatId}/overworld`).then((r) => r.json())) as {
        overworld: { here: string };
      };
      const place = game.world.places.find((each) => each.id === here.overworld.here)!;
      const node = worldGatherNodes(game).find(
        (each) => Math.hypot(each.at.x - place.at.x, each.at.y - place.at.y) < 0.01,
      )!;
      expect(node).toBeTruthy();
      const took = await request.post(`/api/game/${chatId}/overworld/act`, {
        data: { kind: "gather", target: node.id },
      });
      console.log("orbit take", took.status(), (await took.text()).slice(0, 200));
      expect(took.ok()).toBe(true);
      const rested = await request.post(`/api/game/${chatId}/overworld/act`, { data: { kind: "camp" } });
      console.log("rest aboard", rested.status(), (await rested.text()).slice(0, 200));
      expect(rested.ok()).toBe(true);
    }
    // Big stations sell ships (the owner 2026-12-19): bought at the station's shop where it is big enough, the
    // starship opens the jump lanes; a smaller start station gets one handed over instead.
    {
      const here = (await request.get(`/api/game/${chatId}/overworld`).then((r) => r.json())) as {
        overworld: { here: string; supplyShop?: Array<{ supply: string; name: string; price: number }> };
      };
      const place = game.world.places.find((each) => each.id === here.overworld.here)!;
      const cars = (here.overworld.supplyShop ?? []).filter((good) => good.supply === "vehicle");
      console.log("station rank", place.rank, "vehicles", JSON.stringify(cars));
      if ((place.rank ?? 0) >= 2) expect(cars.length).toBeGreaterThan(0);
      const ship = cars.find((good) => /starship/i.test(good.name));
      if (ship) {
        await request.post(`/api/game/inventory`, {
          data: { chatId, ops: [{ op: "add", name: "credit", count: ship.price }] },
        });
        const bought = await request.post(`/api/game/${chatId}/overworld/act`, {
          data: { kind: "buy", item: ship.name, count: 5 },
        });
        console.log("bought ship", bought.status(), (await bought.text()).slice(0, 200));
        expect(bought.ok()).toBe(true);
        const inv = ((await meta()).gameInventory as Array<{ name: string; quantity: number }>).filter(
          (each) => each.name === ship.name,
        );
        expect(inv.reduce((sum, each) => sum + each.quantity, 0)).toBe(1);
      } else
        await request.post(`/api/game/inventory`, {
          data: { chatId, ops: [{ op: "add", name: "Starship", count: 1 }] },
        });
    }
    const means = (await request.get(`/api/game/${chatId}/overworld`).then((r) => r.json())) as {
      overworld: { means?: string[] };
    };
    expect(means.overworld.means).toContain("jump_lane");
    // With a ship the party roams the sector at the ship's pace, not at 2 days a cell (loop panel r3).
    {
      const ow = (await request.get(`/api/game/${chatId}/overworld`).then((r) => r.json())) as {
        overworld: { here: string; at?: { x: number; y: number } };
      };
      const from = ow.overworld.at ?? game.world.places.find((each) => each.id === ow.overworld.here)!.at;
      const clock = (m: Record<string, unknown>) => {
        const t = m.gameTime as { day: number; hour: number; minute: number };
        return t.day * 1440 + t.hour * 60 + t.minute;
      };
      const before = clock(await meta());
      const path = [0, 0.5, 1].map((d) => ({ x: from.x + d, y: from.y }));
      const roamed = await request.post(`/api/game/${chatId}/overworld/roam`, { data: { path } });
      const after = clock(await meta());
      console.log("roam with a ship", roamed.status(), after - before, "minutes");
      if (roamed.ok()) expect(after - before).toBeLessThan(12 * 60);
    }
    const ok = await request.post(`/api/game/${chatId}/overworld/walk`, { data: { to } });
    console.log("with a ship", ok.status());
    expect(ok.ok()).toBe(true);
  } finally {
    await request.delete(`/api/chats/${chatId}`);
  }
});

test("post-apocalyptic: no waystones; the caravan company takes the party for a fare", async ({ request }) => {
  const { chatId, game, meta } = await makeGame(request, "post_apocalyptic");
  try {
    expect(worldWaystones(game)).toHaveLength(0);
    const line = worldTransportLines(game).find((each) => each.id === "coach")!;
    expect(line.word).toBe("caravan company");
    const ow = (await request.get(`/api/game/${chatId}/overworld`).then((r) => r.json())) as {
      overworld: { here: string; fares?: { everyday: number; family: Array<{ name: string; value: number }> } };
    };
    // Put the party in a town with an office, by the walk route (an office town another office's caravans reach).
    let from = ow.overworld.here;
    if (!line.offices.includes(from)) {
      from = line.offices.find((id) =>
        worldTransportTrip(
          game,
          line,
          id,
          line.offices.find((o) => o !== id)!,
        ),
      )!;
      const walked = await request.post(`/api/game/${chatId}/overworld/walk`, { data: { to: from } });
      expect(walked.ok()).toBe(true);
    }
    const to = line.offices.find((id) => id !== from && worldTransportTrip(game, line, from, id))!;
    const trip = worldTransportTrip(game, line, from, to)!;
    console.log("hire", from, "->", to, trip.days, "days; fares", JSON.stringify(ow.overworld.fares));
    const fares = ow.overworld.fares;
    if (fares) {
      const broke = await request.post(`/api/game/${chatId}/overworld/act`, {
        data: { kind: "hire", line: "coach", to },
      });
      console.log("without money", broke.status(), (await broke.text()).slice(0, 160));
      expect(broke.status()).toBe(409);
      const big = [...fares.family].sort((a, b) => b.value - a.value)[0]!;
      await request.post(`/api/game/inventory`, { data: { chatId, ops: [{ op: "add", name: big.name, count: 500 }] } });
    }
    const hired = await request.post(`/api/game/${chatId}/overworld/act`, {
      data: { kind: "hire", line: "coach", to },
    });
    const body = (await hired.json()) as { fareSaid?: string; walk?: { by: string; to: string } };
    console.log("hired", hired.status(), JSON.stringify(body).slice(0, 300));
    expect(hired.ok()).toBe(true);
    expect(body.walk?.to).toBe(to);
    expect(body.walk?.by).toContain("took the caravan company");
    const after = await meta();
    expect((after.gameWorldWalk as { by: string }).by).toContain("caravan company");
  } finally {
    await request.delete(`/api/chats/${chatId}`);
  }
});

test("fantasy: touch a wild waystone, then step through to a town", async ({ page, request }, testInfo) => {
  test.setTimeout(600_000);
  const { chatId, game, meta } = await makeGame(request, "high_fantasy");
  try {
    await openGame(page, chatId);
    const map = page.locator("[data-overworld3d]");
    await expect(map).toHaveAttribute("data-overworld3d", "ready", { timeout: 400_000 });
    await page.waitForTimeout(1500);
    const start = await page.evaluate(() => (window as unknown as { __ow3dScene: Scene }).__ow3dScene.partyAt());
    const wild = worldWaystones(game)
      .filter((stone) => !stone.town && !stone.known)
      .sort(
        (a, b) =>
          Math.hypot(a.at.x - start[0]!, a.at.y - start[1]!) - Math.hypot(b.at.x - start[0]!, b.at.y - start[1]!),
      );
    expect(wild.length).toBeGreaterThan(0);
    let stone: (typeof wild)[number] | null = null;
    for (const each of wild.slice(0, 6)) {
      const goal = { x: each.at.x - 0.4, y: each.at.y };
      const dx = goal.x - start[0]!;
      const dy = goal.y - start[1]!;
      const n = Math.max(2, Math.ceil(Math.hypot(dx, dy) / 0.5));
      if (n > 63) continue;
      const path = Array.from({ length: n + 1 }, (_, i) => ({
        x: start[0]! + (dx * i) / n,
        y: start[1]! + (dy * i) / n,
      }));
      const res = await request.post(`/api/game/${chatId}/overworld/roam`, { data: { path } });
      const body = (await res.json()) as { met?: boolean };
      console.log("roam to", each.id, res.status(), JSON.stringify(body).slice(0, 120));
      if (res.ok() && !body.met) {
        stone = each;
        break;
      }
      if (res.ok() && body.met) throw new Error("met foes on the way: pick another seed");
    }
    expect(stone).toBeTruthy();
    const at = stone!;
    await page.evaluate(
      (p) => (window as unknown as { __ow3dScene: Scene }).__ow3dScene.haltRoam(false, p),
      [at.at.x - 0.4, at.at.y],
    );
    await page.evaluate(
      (p) => (window as unknown as { __ow3dScene: Scene }).__ow3dScene.lookAt(p[0]!, p[1]!, 9),
      [at.at.x, at.at.y],
    );
    const prompt = page.locator(`[data-gather-prompt="${at.id}"]`);
    await expect(prompt).toBeVisible({ timeout: 20_000 });
    await expect(prompt).toContainText("Hold E to use the waystone");
    await page.waitForTimeout(800);
    await page.screenshot({ path: testInfo.outputPath("waystone-prompt.png") });
    await page.keyboard.down("e");
    await page.waitForTimeout(1600);
    await page.keyboard.up("e");
    const panel = page.locator('[data-component="WorldOverworld.Waystones"]');
    await expect(panel).toBeVisible({ timeout: 20_000 });
    await expect(page.locator("[data-sonner-toast]").filter({ hasText: "network now" }).first()).toBeVisible({
      timeout: 20_000,
    });
    const touched = await meta();
    expect(touched.gameWaystones as string[]).toContain(at.id);
    await page.waitForTimeout(1200);
    await page.screenshot({ path: testInfo.outputPath("waystone-panel.png") });
    const before = touched.gameTime as { day: number; hour: number; minute: number };
    await givePurse(request, chatId);
    await page.waitForTimeout(800);
    await panel.getByRole("button", { name: "Travel" }).first().click();
    await expect(page.locator("[data-sonner-toast]").filter({ hasText: "Arrived at" }).first()).toBeVisible({
      timeout: 20_000,
    });
    const after = await meta();
    const walk = after.gameWorldWalk as { by?: string; to: string; at?: unknown };
    console.log("walk", JSON.stringify(walk), "time", JSON.stringify(before), JSON.stringify(after.gameTime));
    expect(walk.by).toContain("stepped through the waystone");
    expect(walk.by).toContain("toll");
    expect(after.gameWorldAt ?? null).toBeNull();
    expect(game.world.places.find((place) => place.id === walk.to)?.rank).toBeDefined();
    await page.waitForTimeout(2500);
    await page.screenshot({ path: testInfo.outputPath("waystone-arrived.png") });
  } finally {
    await request.delete(`/api/chats/${chatId}`);
  }
});

test("1920s: the rail is paid for by the ride", async ({ request }) => {
  const { chatId, game, meta } = await makeGame(request, "the_1920s");
  try {
    const ow = (await request.get(`/api/game/${chatId}/overworld`).then((r) => r.json())) as {
      overworld: { here: string };
    };
    const here = ow.overworld.here;
    const link = game.world.links.find(
      (each) => (each.from === here || each.to === here) && /rail|streetcar|steamship/u.test(each.way),
    );
    if (!link) {
      console.log(
        "no public line from the start town; fare check skipped",
        JSON.stringify(game.world.links.map((each) => each.way)),
      );
      return;
    }
    const to = link.from === here ? link.to : link.from;
    await givePurse(request, chatId);
    const went = await request.post(`/api/game/${chatId}/overworld/walk`, { data: { to } });
    console.log("by", link.way, went.status(), (await went.text()).slice(0, 160));
    expect(went.ok()).toBe(true);
    const lines = ((await meta()).gameActsPending as { lines: string[] } | undefined)?.lines ?? [];
    console.log("lines", JSON.stringify(lines));
    expect(lines.some((line) => /in fares/u.test(line))).toBe(true);
    // the party's own airplane flies it back, faster than the rail and with no fare (loop panel r3)
    await request.post(`/api/game/inventory`, {
      data: {
        chatId,
        ops: [
          { op: "add", name: "Airplane", count: 1 },
          { op: "add", name: "Petrol cans", count: 3 },
        ],
      },
    });
    const flew = await request.post(`/api/game/${chatId}/overworld/walk`, { data: { to: here } });
    const flown = (await flew.json()) as { walk?: { ways?: string[] } };
    console.log("flew", flew.status(), JSON.stringify(flown.walk?.ways));
    expect(flew.ok()).toBe(true);
    expect(flown.walk?.ways).toContain("airplane");
  } finally {
    await request.delete(`/api/chats/${chatId}`);
  }
});
