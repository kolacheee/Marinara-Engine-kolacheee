import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import { parseWorldKit, WORLD_STARTER_KITS, type TacticalCombatState } from "../packages/shared/src/index.js";
import { seedUIState } from "./ui-state-fixture.js";

/**
 * The 3D combat board on a Classic tactical fight (fork, 3D pivot phase 7): the board lies tipped back over its
 * ground drawn in 3D, the units standing up as cards, and a unit is still picked by a click.
 * BOARD3D_ENVS picks the battlefields (comma list); an entry "set:<dungeon set>" fights inside a dungeon of that
 * set (the party's map seeded on the chat), "town" fights in a town's streets. Screenshots land in the test's output.
 */
const version = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")).version;
const ENVS = (process.env.BOARD3D_ENVS ?? "forest,mountains").split(",");
/** Quarter turns of the view to make (by its turn button) before the checks. */
const TURN = Number(process.env.BOARD3D_TURN ?? 0);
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

const envOfSet = (set: string) =>
  set.startsWith("cave_") ? "cave" : set.startsWith("station_") ? "spaceship" : "dungeon";
/** A small dungeon map of one set where the party stands (only its set matters to the board). */
const mapOf = (set: string) => ({
  id: `board3d-${set}`,
  name: "The deep",
  set,
  seed: 7,
  width: 4,
  height: 4,
  ground: "................",
  props: "----------------",
  rooms: [{ x: 0, y: 0, w: 4, h: 4 }],
  entrance: { x: 0, y: 0 },
  at: { x: 1, y: 1 },
});

for (const spec of ENVS) {
  // "plains~storm" stages that weather on the board, "town@cyber" a town street in that setting, "mansion@cyber" a room in it (all through the
  // backdrop's rebuild handle, after the plain board is shot).
  // "plains^step" stands the second fighter two levels up, right in front of the first with BOARD3D_TURN=1.
  // "plains^hide" stands Bo right behind a gnoll, whose tall picture has to turn see-through for him to show.
  const [plainSpec, staged] = spec.split("^") as [string, string?];
  const [entry, weather] = plainSpec.split("~") as [string, string?];
  const [base, kit] = entry.split("@") as [string, string?];
  const set = base.startsWith("set:") ? base.slice(4) : null;
  const environment = set ? envOfSet(set) : base === "town" ? "city" : base;
  test(`3D tactical board: ${spec}`, async ({ page, request }, testInfo) => {
    test.setTimeout(150_000);
    let chatId: string | undefined;
    try {
      const created = await request.post("/api/game/create", {
        data: {
          name: `Tactical ${environment}`,
          setupConfig: {
            genre: process.env.BOARD3D_GENRE ?? "Fantasy",
            setting: "A pass",
            tone: "Adventure",
            difficulty: "normal",
            playerGoals: "Hold",
            gmMode: "standalone",
            rating: "sfw",
            partyCharacterIds: [],
            combatStyle: "tactical",
            tacticalBattlefield: { seed: 11, size: (process.env.BOARD3D_SIZE ?? "medium") as "medium" },
          },
        },
      });
      expect(created.ok(), await created.text()).toBeTruthy();
      chatId = (await created.json()).sessionChat.id as string;
      const party = [unit("ana", "Ana", "player"), unit("bo", "Bo", "player")];
      const enemies = [
        unit("g1", "Gnoll", "enemy"),
        unit("g2", "Gnoll Brute", "enemy"),
        unit("g3", "Gnoll Archer", "enemy"),
      ];
      // BOARD3D_KIT=high_fantasy: the game plays in a setting, so people are drawn as its figures.
      const starter = WORLD_STARTER_KITS.find((k) => k.id === process.env.BOARD3D_KIT);
      const parsed = starter && parseWorldKit(starter);
      if (parsed?.ok) await request.patch(`/api/chats/${chatId}/metadata`, { data: { gameWorldKit: parsed.kit } });
      // The place is known before the fight starts, so the board is laid for it (a sewer's or a lava cave's liquid).
      if (set) await request.patch(`/api/chats/${chatId}/metadata`, { data: { gameDungeonMap: mapOf(set) } });
      const started = await request.post("/api/game/combat/tactical/start", {
        data: { chatId, party, enemies, environment, formation: "line" },
      });
      expect(started.ok(), await started.text()).toBeTruthy();
      const state = (await started.json()).state as TacticalCombatState;
      if (staged === "step") {
        const [back, front] = state.units.filter((u) => u.side === "party");
        const rows = state.grid.tiles.length;
        const cols = state.grid.tiles[0]!.length;
        state.grid.elevation = Array.from({ length: rows }, () => Array<number>(cols).fill(0));
        state.grid.elevation[front!.y]![front!.x] = 2;
        for (const u of [back!, front!]) state.grid.tiles[u.y]![u.x] = "plains";
      }
      if (staged === "hide") {
        const bo = state.units.find((u) => u.id === "bo")!;
        const gnoll = state.units.find((u) => u.id === "g1")!;
        const [x, y] = [Math.floor(state.grid.tiles[0]!.length / 2), Math.floor(state.grid.tiles.length / 2)];
        Object.assign(bo, { x, y });
        Object.assign(gnoll, { x, y: y + 1 });
        for (const u of [bo, gnoll]) {
          state.grid.tiles[u.y]![u.x] = "plains";
          if (state.grid.elevation) state.grid.elevation[u.y]![u.x] = 0;
        }
      }
      const message = await request.post(`/api/chats/${chatId}/messages`, {
        data: { role: "assistant", content: "Gnolls in the pass. [state: combat]" },
      });
      expect(message.ok(), await message.text()).toBeTruthy();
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
            sceneEnvironmentType: environment,
            formation: "line",
          },
          gameTacticalCombatSnapshot: state,
          ...(set ? { gameDungeonMap: mapOf(set) } : {}),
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
        ({ id, version, cliffs }) => {
          localStorage.setItem("marinara-active-chat-id", id);
          localStorage.setItem("marinara:whats-new:seen-version", version);
          localStorage.setItem("marinara.overworld3d", "1");
          if (cliffs) localStorage.setItem("marinara.board3d.cliffs", "1");
        },
        { id: chatId, version, cliffs: process.env.BOARD3D_CLIFFS === "1" },
      );
      await page.goto("/");
      const battle = page.locator('[data-component="TacticalCombatUI"]');
      await expect(battle.locator('[data-board-view="3d"]')).toBeVisible({ timeout: 60_000 });
      await expect(battle.locator('[data-board3d="ready"]')).toBeVisible({ timeout: 60_000 });
      await page.waitForTimeout(2500);
      const shot = spec.replace(":", "-").replace("~", "-").replace("@", "-").replace("^", "-");
      // turned first: a turn rebuilds from the board's own props, which would drop a test's injected weather or kit
      for (let k = 0; k < TURN; k++) {
        await page.locator('[data-board3d-turn="1"]').click();
        await page.waitForTimeout(1500);
      }
      if (weather || kit) {
        await page.evaluate(
          ({ weather, kit, town }) => {
            const host = document.querySelector('[data-board3d="ready"]') as
              (HTMLElement & { board3d?: { rebuild(p: Record<string, unknown>): void } }) | null;
            host?.board3d?.rebuild({
              ...(weather
                ? { weather: { type: weather, wind: "windy", visibility: "reduced", exposure: "exposed" } }
                : {}),
              ...(kit ? { place: { dungeonSet: null, town, kit } } : {}),
            });
          },
          { weather, kit, town: base === "town" },
        );
        await page.waitForTimeout(2500);
      }
      // The frame must show a drawn board, not a blank one (a capture before the first render passed unseen once):
      // the board's region of the page has to vary, not be one flat colour.
      let spread = 0;
      for (let k = 0; k < 10 && spread < 8; k++) {
        const png = (await page.screenshot({ clip: { x: 60, y: 120, width: 800, height: 600 } })).toString("base64");
        spread = await page.evaluate(async (b64) => {
          const img = await createImageBitmap(await (await fetch(`data:image/png;base64,${b64}`)).blob());
          const c = new OffscreenCanvas(img.width, img.height).getContext("2d")!;
          c.drawImage(img, 0, 0);
          const d = c.getImageData(0, 0, img.width, img.height).data;
          let n = 0,
            s = 0,
            s2 = 0;
          for (let i = 0; i < d.length; i += 64) {
            const l = (d[i]! + d[i + 1]! + d[i + 2]!) / 3;
            n++;
            s += l;
            s2 += l * l;
          }
          return Math.sqrt(s2 / n - (s / n) ** 2);
        }, png);
        if (spread < 8) await page.waitForTimeout(1500);
      }
      expect(spread, "the board drew nothing").toBeGreaterThanOrEqual(8);
      // The drawn board must sit under the squares: its middle row lies in the screen plane, so with the camera fitted to
      // the room it lands where the layout puts it, to a pixel (a camera left unfitted once drew every board oversized).
      const frame = await page.evaluate(() => {
        const host = document.querySelector('[data-board3d="ready"]') as
          | (HTMLElement & {
              board3d?: { frame(): { got: Record<string, number>; want: Record<string, number> } | null };
            })
          | null;
        return host?.board3d?.frame() ?? null;
      });
      expect(frame, "the board's handle answers").not.toBeNull();
      for (const k of ["left", "right", "cy"])
        expect(Math.abs(frame!.got[k]! - frame!.want[k]!), `board ${k} off its squares`).toBeLessThan(3);
      // The squares' top left corner (turned with the view) must lie where the drawn board has it, so a turn is not mirrored.
      const corner = await page.evaluate(() => {
        const grid = document.querySelector(
          '[data-board-view="3d"] [style*="grid-template-columns"]',
        ) as HTMLElement | null;
        const host = document.querySelector('[data-board3d="ready"]') as HTMLElement | null;
        if (!grid || !host) return null;
        const m = document.createElement("div");
        Object.assign(m.style, { position: "absolute", left: "0", top: "0", width: "1px", height: "1px" });
        grid.appendChild(m);
        const r = m.getBoundingClientRect(),
          h = host.getBoundingClientRect();
        m.remove();
        return [r.left - h.left, r.top - h.top];
      });
      expect(corner, "the squares' grid is found").not.toBeNull();
      expect(
        Math.hypot(
          corner![0]! - (frame as unknown as { corner: [number, number] }).corner[0],
          corner![1]! - (frame as unknown as { corner: [number, number] }).corner[1],
        ),
        "the board's corner off its squares' corner",
      ).toBeLessThan(4);
      // Every point over the squares takes a click: tipped back, the planes they lie on once caught one in five.
      const lost = await page.evaluate(() => {
        const cells = [
          ...document.querySelectorAll('[data-board-view="3d"] [style*="grid-template-columns"] > button'),
        ];
        let n = 0;
        for (const cell of cells) {
          const r = cell.getBoundingClientRect();
          for (const [fx, fy] of [
            [0.5, 0.5],
            [0.4, 0.3],
            [0.6, 0.4],
            [0.4, 0.6],
            [0.6, 0.7],
          ] as const) {
            const at = document.elementFromPoint(r.left + r.width * fx, r.top + r.height * fy);
            if (at && at.closest('[data-board-view="3d"]') && !at.closest("button, [data-combatant]")) n++;
          }
        }
        return cells.length ? n : -1;
      });
      expect(lost, "points on the board that take no click").toBe(0);
      if (TURN === 1) {
        // Bo stands right in front of Ana in this view: her bar still shows, and neither token is stretched.
        const token = (name: RegExp) => battle.getByRole("button", { name }).first();
        const bar = (await token(/^Ana/).locator("[data-unit-bar]").boundingBox())!;
        const front = (await token(/^Bo/).locator("> div.rounded-full.aspect-square").boundingBox())!;
        expect(bar.y + bar.height, "the health bar of the one behind is covered").toBeLessThan(front.y);
        expect(Math.abs(front.height / front.width - 1), "a token is stretched").toBeLessThan(0.08);
      }
      if (staged === "hide") {
        const art = (name: string) => battle.getByRole("button", { name }).first().locator("[data-creature-art]");
        const seen = (name: string) => art(name).evaluate((el) => Number(getComputedStyle(el.parentElement!).opacity));
        await expect(art("Gnoll,"), "the gnoll is drawn by its art").toHaveCount(1);
        await expect.poll(() => seen("Gnoll,"), "the gnoll in front of Bo is see-through").toBeLessThan(0.8);
      }
      await page.screenshot({ path: testInfo.outputPath(`tactical3d-${shot}.png`) });
      // A unit standing up is still picked by a click on it.
      await battle.getByRole("button", { name: /^Ana/ }).first().click();
      await page.waitForTimeout(600);
      await page.screenshot({ path: testInfo.outputPath(`tactical3d-${shot}-picked.png`) });
    } finally {
      if (chatId) await request.delete(`/api/chats/${chatId}?force=true`).catch(() => undefined);
    }
  });
}
