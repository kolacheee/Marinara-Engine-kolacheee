// 3D Overworld (fork, phase 1): a game in each setting draws its world in 3D behind the dev flag.
// Needs WebGL (headless Chromium with SwiftShader works). Shots go to the test's output folder.
import { expect, test } from "@playwright/test";
import {
  WORLD_GENERATOR_VERSION,
  WORLD_STARTER_KITS,
  parseWorldKit,
  worldSites,
  type GameWorld,
} from "@marinara-engine/shared";
import { openGame } from "./game-ruleset-fight-fixture.js";
import { seedUIState } from "./ui-state-fixture.js";
import { openPlaces } from "./game-screen.js";

const KITS = (
  process.env.OW3D_KITS ?? "high_fantasy,wuxia_xianxia,post_apocalyptic,modern_day,cyberpunk,space_opera"
).split(",");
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
  test(`3D Overworld draws a ${kitId} world`, async ({ page, request }, testInfo) => {
    // ponytail: software WebGL rebuilds the wuxia world in about two minutes after each reload, so its full walk
    // (map, town, roam, dungeon, back) runs past ten; a GPU runner would need far less.
    test.setTimeout(900_000);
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
        const here = await request.get(`/api/game/${chatId}/overworld`).then((r) => r.json());
        const from = (here as { overworld: { here: string } }).overworld.here;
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
        const walk = card.getByRole("button", { name: "Walk there" });
        if (await walk.count()) {
          await expect(walk).toBeEnabled({ timeout: 20_000 });
          await walk.click();
          await page.waitForTimeout(1500);
          await page.screenshot({ path: testInfo.outputPath(`ow3d-${kitId}-walking.png`) });
          await expect(page.getByText(/Walked to/u)).toBeVisible({ timeout: 60_000 });
          await page.waitForTimeout(1500);
          await page.screenshot({ path: testInfo.outputPath(`ow3d-${kitId}-arrived.png`) });
          const after = (await request.get(`/api/game/${chatId}/overworld`).then((r) => r.json())) as {
            overworld: { here: string; walk: { to: string } | null };
          };
          console.log(kitId, "walked", from, "->", after.overworld.walk?.to, name);
          expect(after.overworld.walk?.to).toBeTruthy();
          expect(after.overworld.walk?.to).not.toBe(from);
        }
        // Phase 3: the place the party walked to opens (an HD-2D town where the setting has them, else the
        // town view), and leaving it brings the 3D map back.
        if (await walk.count()) {
          await openPlaces(page);
          await list.getByRole("button").filter({ hasText: "You are here" }).first().click();
          const enter = card.getByRole("button", { name: /^Enter / });
          await expect(enter).toBeVisible({ timeout: 20_000 });
          await enter.click();
          const town = page.locator('[data-testid="hd2d-town"], [data-component="TownView"]').first();
          await expect(town).toBeVisible({ timeout: 240_000 });
          await page.waitForTimeout(3000);
          await page.screenshot({ path: testInfo.outputPath(`ow3d-${kitId}-town.png`) });
          await (await openPlaces(page)).getByRole("button", { name: /^Leave town/u }).click();
          await expect(page.locator("[data-overworld3d]")).toHaveAttribute("data-overworld3d", "ready", {
            timeout: 400_000,
          });
        }
        // Phase 2b: WASD roams the party off the roads; each walked stretch is sent and the clock moves.
        const before = (await request.get(`/api/game/${chatId}/overworld`).then((r) => r.json())) as {
          overworld: { at?: { x: number; y: number }; walk?: { met?: unknown } };
        };
        console.log(
          kitId,
          "before roam: met",
          JSON.stringify(before.overworld.walk?.met ?? null),
          "canWalk/state",
          JSON.stringify(Object.keys(before.overworld)),
        );
        const t0 = ((await request.get(`/api/chats/${chatId}`).then((r) => r.json())) as { metadata: string | object })
          .metadata;
        page.on("response", async (r) => {
          if (r.url().includes("/overworld/roam"))
            console.log(
              "roam POST",
              r.request().postData()?.slice(0, 300),
              r.status(),
              // The browser may have let the body go already; a log line never fails the test.
              (await r.text().catch(() => "")).slice(0, 200),
            );
        });
        await page.locator("[data-overworld3d] canvas").last().focus();
        console.log("focused", await page.evaluate(() => document.activeElement?.tagName));
        let at: { x: number; y: number } | undefined;
        const partyAt = () =>
          page.evaluate(() => (window as unknown as { __ow3dScene?: { partyAt(): number[] } }).__ow3dScene?.partyAt());
        for (const key of ["d", "a", "w", "s"]) {
          console.log("party before", key, JSON.stringify(await partyAt()));
          await page.keyboard.down(key);
          await page.waitForTimeout(3000);
          console.log("party held", key, JSON.stringify(await partyAt()));
          await page.keyboard.up(key);
          await page.waitForTimeout(2500);
          console.log("party after", key, JSON.stringify(await partyAt()));
          const now = (await request.get(`/api/game/${chatId}/overworld`).then((r) => r.json())) as {
            overworld: { at?: { x: number; y: number } };
          };
          at = now.overworld.at;
          if (at && JSON.stringify(at) !== JSON.stringify(before.overworld.at)) break;
        }
        console.log(kitId, "roamed to", JSON.stringify(at));
        await page.screenshot({ path: testInfo.outputPath(`ow3d-${kitId}-roam.png`) });
        expect(at).toBeTruthy();
        const t1 = ((await request.get(`/api/chats/${chatId}`).then((r) => r.json())) as { metadata: string | object })
          .metadata;
        const clock = (m: string | object) => JSON.stringify((typeof m === "string" ? JSON.parse(m) : m).gameTime);
        console.log(kitId, "clock", clock(t0), "->", clock(t1));
        expect(clock(t1)).not.toBe(clock(t0));
      }
      if (kitId === "high_fantasy") {
        // Phase 3: the Game Master holds a storm over the place the party is at; the 3D map shows it there.
        await openPlaces(page);
        const hereRow = page
          .locator('[data-component="GamePlaces"]')
          .getByRole("button")
          .filter({ hasText: /You are here|Nearest/u });
        const hereName = (
          await hereRow
            .locator("span")
            .first()
            .evaluate((el) => el.firstChild?.textContent ?? "")
        ).trim();
        await page.keyboard.press("Escape");
        await request.post(`/api/chats/${chatId}/messages`, {
          data: { role: "assistant", content: `Thunder rolls in. [environment: place="${hereName}" weather="storm"]` },
        });
        // The test fixture turns the weather off; this step is about it.
        await seedUIState(page, { weatherEffects: true }, "merge");
        await page.reload();
        await expect(page.locator("[data-overworld3d]")).toHaveAttribute("data-overworld3d", "ready", {
          timeout: 400_000,
        });
        await page.waitForTimeout(2500);
        const held = (await request.get(`/api/game/${chatId}/overworld`).then((r) => r.json())) as {
          overworld: { weathers?: Record<string, string> };
        };
        expect(Object.values(held.overworld.weathers ?? {})).toContain("storm");
        // The scene draws it: its weather layer is on.
        const drawn = await page.evaluate(() => {
          const api = (
            window as { __ow3dScene?: { scene: { getObjectByName(n: string): { visible: boolean } | undefined } } }
          ).__ow3dScene;
          const layer = api?.scene.getObjectByName("weather") as { visible: boolean; userData: unknown } | undefined;
          return {
            visible: layer?.visible ?? null,
            set: layer?.userData,
          };
        });
        console.log("weather layer drawn:", JSON.stringify(drawn), JSON.stringify(held.overworld.weathers));
        expect(drawn.visible).toBe(true);
        await page.screenshot({ path: testInfo.outputPath(`ow3d-${kitId}-storm-held.png`) });
        // night and winter from the game's clock
        await request.patch(`/api/chats/${chatId}/metadata`, { data: { gameTime: { day: 10, hour: 22, minute: 0 } } });
        await page.reload();
        await expect(page.locator("[data-overworld3d]")).toHaveAttribute("data-overworld3d", "ready", {
          timeout: 400_000,
        });
        await page.waitForTimeout(1500);
        await page.screenshot({ path: testInfo.outputPath(`ow3d-${kitId}-winter-night.png`) });
      }
      if (kitId !== "space_opera") {
        // Phase 3: a dungeon site the party walks to opens its dungeon from the 3D map, and leaving brings the map back.
        const game = ((await request.get(`/api/game/${chatId}/world`).then((r) => r.json())) as { world: GameWorld })
          .world;
        const now = (await request.get(`/api/game/${chatId}/overworld`).then((r) => r.json())) as {
          overworld: { here: string };
        };
        const from = game.world.places.find((place) => place.id === now.overworld.here)!;
        const sites = [...worldSites(game)].sort(
          (a, b) =>
            Math.hypot(a.at.x - from.at.x, a.at.y - from.at.y) - Math.hypot(b.at.x - from.at.x, b.at.y - from.at.y),
        );
        let site: (typeof sites)[number] | undefined;
        for (const each of sites.slice(0, 6)) {
          const res = await request.post(`/api/game/${chatId}/overworld/walk`, { data: { to: each.id } });
          if (res.ok()) {
            site = each;
            break;
          }
          console.log(kitId, "no walk to site", each.name, res.status(), (await res.text()).slice(0, 160));
        }
        console.log(kitId, "sites", sites.length, "walk to", site?.name);
        // ponytail: some worlds keep every near site off the ways (reached only by roaming); the dungeon step is then
        // left to the settings that have one on a road, rather than scripting a roam through the wild here.
        if (!site) testInfo.annotations.push({ type: "skip-dungeon", description: `${kitId}: no site on a way` });
        if (site) {
          await request.post(`/api/chats/${chatId}/messages`, {
            data: { role: "assistant", content: "The way opens." },
          });
          await page.reload();
          await expect(page.locator("[data-overworld3d]")).toHaveAttribute("data-overworld3d", "ready", {
            timeout: 400_000,
          });
          await openPlaces(page);
          await page
            .locator('[data-component="GamePlaces"]')
            .getByRole("button")
            .filter({ hasText: "You are here" })
            .first()
            .click();
          const card = page.locator('[data-component="WorldOverworld.Card"]');
          await expect(card).toContainText(site!.name);
          const enter = card.getByRole("button", { name: /^Enter / });
          await expect(enter).toBeEnabled({ timeout: 20_000 });
          await enter.click();
          const dungeon = page.locator('[data-component="DungeonMapView"]');
          await expect(dungeon).toBeVisible({ timeout: 120_000 });
          await page.waitForTimeout(2500);
          // Phase 6: the dungeon is drawn in 3D, and a click on a floor cell walks the party there.
          await expect(page.locator("[data-dungeon3d]")).toHaveAttribute("data-dungeon3d", "ready", {
            timeout: 200_000,
          });
          await page.waitForTimeout(2500);
          await page.screenshot({ path: testInfo.outputPath(`ow3d-${kitId}-dungeon.png`) });
          type Dg = { partyAt(): { x: number; y: number }; screenOf(x: number, y: number): { x: number; y: number } };
          const start = await page.evaluate(() => (window as unknown as { __dungeon3d: Dg }).__dungeon3d.partyAt());
          let moved = false;
          for (const [dx, dy] of [
            [2, 0],
            [-2, 0],
            [0, 2],
            [0, -2],
            [1, 1],
            [-1, 1],
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
          ] as const) {
            const pt = await page.evaluate(
              ([x, y]) => (window as unknown as { __dungeon3d: Dg }).__dungeon3d.screenOf(x, y),
              [start.x + dx, start.y + dy] as const,
            );
            const box = (await page.locator("[data-dungeon3d-canvas]").boundingBox())!;
            await page.mouse.click(box.x + pt.x, box.y + pt.y);
            await page.waitForTimeout(2500);
            const now = await page.evaluate(() => (window as unknown as { __dungeon3d: Dg }).__dungeon3d.partyAt());
            if (now.x !== start.x || now.y !== start.y) {
              moved = true;
              break;
            }
          }
          expect(moved, "a click walks the party in the 3D dungeon").toBe(true);
          await page.screenshot({ path: testInfo.outputPath(`ow3d-${kitId}-dungeon-walked.png`) });
          // back to the way out to leave
          const back = await page.evaluate(
            ([x, y]) => (window as unknown as { __dungeon3d: Dg }).__dungeon3d.screenOf(x, y),
            [start.x, start.y] as const,
          );
          const box2 = (await page.locator("[data-dungeon3d-canvas]").boundingBox())!;
          await page.mouse.click(box2.x + back.x, box2.y + back.y);
          await page.waitForTimeout(3000);
          const leave = page.getByRole("button", { name: /^Leave/ }).first();
          await expect(leave).toBeEnabled({ timeout: 30_000 });
          await leave.click();
          await expect(page.locator("[data-overworld3d]")).toHaveAttribute("data-overworld3d", "ready", {
            timeout: 400_000,
          });
          console.log(kitId, "entered and left", site!.name);
        }
      }
      expect(errors).toEqual([]);
    } finally {
      await request.delete(`/api/chats/${chatId}`);
    }
  });
