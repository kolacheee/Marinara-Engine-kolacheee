import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import { openGame, seedFight, withImports } from "./game-ruleset-fight-fixture.js";

/**
 * The 3D combat board (fork, 3D pivot phase 7): with the 3D view on, a ruleset fight's board lies tipped back over
 * its ground drawn in 3D, the fighters standing up as cards, and a square is still picked by a click.
 * BOARD3D_ENVS picks the battlefields (comma list); screenshots land in the test's output.
 */
const ENVS = (process.env.BOARD3D_ENVS ?? "forest,ruins,cave").split(",");

for (const environment of ENVS) {
  test(`3D board: ${environment}`, async ({ page, request }, testInfo) => {
    test.setTimeout(180_000);
    const doc = JSON.parse(
      readFileSync(new URL("../docs/examples/rulesets/ember-roads.json", import.meta.url), "utf8"),
    );
    doc.id = `ember-board3d-${environment}`;
    await withImports(request, async (cleanup) => {
      const seeded = await seedFight(
        request,
        doc,
        { name: `Board ${environment}`, genre: "Fantasy", setting: "The road", tone: "Adventure" },
        {
          gameCharacterCards: [
            {
              name: "Juno",
              rulesetSheet: {
                v: 1,
                build: { abilities: { brawn: 1, wits: 3, heart: 0 }, fields: { toughness: 6 }, lists: {} },
              },
            },
          ],
        },
        { juno: { pools: { grit: { value: 11 } } } },
        "Wings beat in the dark ahead of the lantern.",
      );
      cleanup.push(seeded);
      const party = {
        id: "juno",
        name: "Juno",
        side: "player",
        hp: 40,
        maxHp: 40,
        attack: 8,
        defense: 4,
        speed: 30,
        level: 2,
      };
      const foes = [1, 2, 3].map((n) => ({
        id: `moth-${n}`,
        name: `Cinder-moth ${n}`,
        creature: "road_trouble/cinder-moth",
        side: "enemy",
        hp: 12,
        maxHp: 12,
        attack: 5,
        defense: 4,
        speed: 1,
        level: 1,
      }));
      const start = await request.post("/api/game/combat/director/start", {
        data: {
          chatId: seeded.chatId,
          anchor: seeded.anchor,
          style: "ruleset",
          positioned: true,
          party: [party],
          enemies: foes,
          environment,
        },
      });
      expect(start.ok(), await start.text()).toBeTruthy();
      const s = (await start.json()).session;
      // The party is set down where it was laid before the first turn.
      const deployed = await request.post("/api/game/combat/director/command", {
        data: {
          chatId: seeded.chatId,
          anchor: seeded.anchor,
          id: s.id,
          instanceId: s.instanceId,
          revision: s.revision,
          requestId: crypto.randomUUID(),
          command: { type: "deployed" },
        },
      });
      expect(deployed.ok(), await deployed.text()).toBeTruthy();
      const combat = await request.patch(`/api/chats/${seeded.chatId}/metadata`, {
        data: {
          gameActiveState: "combat",
          gameCombatState: {
            party: [party],
            enemies: foes,
            itemEffects: [],
            mechanics: [],
            dialogueCues: [],
            startMessageId: seeded.anchor,
            combatStyle: "tactical",
          },
        },
      });
      expect(combat.ok(), await combat.text()).toBeTruthy();
      await page.addInitScript(() => localStorage.setItem("marinara.overworld3d", "1"));
      page.on("console", (m) => {
        if (m.type() === "error" || m.text().includes("board3d")) console.log("[page]", m.text());
      });
      await openGame(page, seeded.chatId);
      const board = page.locator('[data-board-view="3d"]');
      await expect(board).toBeVisible({ timeout: 60_000 });
      await expect(page.locator('[data-board3d="ready"]')).toBeVisible({ timeout: 60_000 });
      await page.waitForTimeout(2500);
      console.log(
        "[board3d]",
        await page.evaluate(() => {
          const c = document.querySelector("[data-board3d-canvas]") as HTMLCanvasElement | null;
          const b = document.querySelector('[data-board-view="3d"]') as HTMLElement | null;
          const r = b?.parentElement as HTMLElement | null;
          return JSON.stringify({
            canvas: c && [c.width, c.height, c.clientWidth, c.clientHeight],
            board: b && [b.offsetLeft, b.offsetTop, b.offsetWidth, b.offsetHeight, b.style.cssText],
            room: r && [r.clientWidth, r.clientHeight, b?.style.perspective],
          });
        }),
      );
      await page.screenshot({ path: testInfo.outputPath(`board3d-${environment}.png`) });
      // A square is still picked where it is drawn: the one under the party's token reads as theirs.
      const juno = page.locator('[data-combatant="juno"]');
      const cell = await juno.getAttribute("data-cell");
      const square = page.locator(`button[data-cell="${cell}"]`);
      const box = await square.boundingBox();
      expect(box, "the party's square is on screen").toBeTruthy();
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
      // and a click on the token itself is one on its own square, not on the one drawn behind it
      const face = (await juno.locator("> div").first().boundingBox())!;
      for (const f of [0.2, 0.5, 0.8])
        expect(
          await page.evaluate(
            ([x, y]) => document.elementFromPoint(x!, y!)?.closest("[data-cell]")?.getAttribute("data-cell"),
            [face.x + face.width / 2, face.y + face.height * f],
          ),
          "the token stands for its own square",
        ).toBe(cell);
      await page.mouse.move(face.x + face.width / 2, face.y + face.height / 2);
      await page.screenshot({ path: testInfo.outputPath(`board3d-${environment}-hover.png`) });
      // Turned a quarter, the arrow keys follow the screen: right on screen is a step toward the board's top (y - 1),
      // down on screen a step toward its right (x + 1); and the turn is kept when the page is loaded again.
      await page.locator('[data-board3d-turn="1"]').click();
      await page.waitForTimeout(800);
      const [jx, jy] = cell!.split(",").map(Number) as [number, number];
      const press = async (key: string) => {
        await square.focus();
        await page.keyboard.press(key);
        return page.evaluate(() => (document.activeElement as HTMLElement | null)?.dataset.cell ?? null);
      };
      if (jy > 0) expect(await press("ArrowRight"), "right on screen is up the turned board").toBe(`${jx},${jy - 1}`);
      else expect(await press("ArrowLeft"), "left on screen is down the turned board").toBe(`${jx},${jy + 1}`);
      await page.reload();
      await expect(page.locator('[data-board3d="ready"]')).toBeVisible({ timeout: 60_000 });
      expect(
        await page
          .locator('[data-board-view="3d"]')
          .evaluate((el) => (el.firstElementChild as HTMLElement).style.transform),
        "the turn is kept",
      ).toContain("rotateZ(90deg)");
    });
  });
}

/** A foe two levels up right in front of the party's fighter, seen with the board turned a quarter: the one behind is
 *  raised clear of it, or its card would be covered whole. The squares are staged in the answer the page is given. */
test("3D board: a fighter behind one on higher ground is seen", async ({ page, request }, testInfo) => {
  test.setTimeout(180_000);
  const doc = JSON.parse(readFileSync(new URL("../docs/examples/rulesets/ember-roads.json", import.meta.url), "utf8"));
  doc.id = "ember-board3d-step";
  await withImports(request, async (cleanup) => {
    const seeded = await seedFight(
      request,
      doc,
      { name: "Board step", genre: "Fantasy", setting: "The road", tone: "Adventure" },
      {
        gameCharacterCards: [
          {
            name: "Juno",
            rulesetSheet: {
              v: 1,
              build: { abilities: { brawn: 1, wits: 3, heart: 0 }, fields: { toughness: 6 }, lists: {} },
            },
          },
        ],
      },
      { juno: { pools: { grit: { value: 11 } } } },
      "Wings beat in the dark ahead of the lantern.",
    );
    cleanup.push(seeded);
    const body = { hp: 40, maxHp: 40, attack: 8, defense: 4, speed: 30, level: 2 };
    const party = { ...body, id: "juno", name: "Juno", side: "player" };
    const foe = { ...body, id: "moth-1", name: "Cinder-moth", creature: "road_trouble/cinder-moth", side: "enemy" };
    const start = await request.post("/api/game/combat/director/start", {
      data: {
        chatId: seeded.chatId,
        anchor: seeded.anchor,
        style: "ruleset",
        positioned: true,
        party: [party],
        enemies: [foe],
        environment: "plains",
      },
    });
    expect(start.ok(), await start.text()).toBeTruthy();
    const combat = await request.patch(`/api/chats/${seeded.chatId}/metadata`, {
      data: {
        gameActiveState: "combat",
        gameCombatState: {
          party: [party],
          enemies: [foe],
          itemEffects: [],
          mechanics: [],
          dialogueCues: [],
          startMessageId: seeded.anchor,
          combatStyle: "tactical",
        },
      },
    });
    expect(combat.ok(), await combat.text()).toBeTruthy();
    await page.route(/\/api\/game\/combat\/director\/(start|state)/, async (route) => {
      const response = await route.fetch();
      const json = await response.json();
      const view = json.session?.ruleset;
      if (view?.grid) {
        const { grid } = view;
        for (const [id, x] of [
          ["juno", 3],
          ["moth-1", 4],
        ] as const)
          Object.assign(
            view.combatants.find((c: { id: string }) => c.id === id),
            { x, y: 3 },
          );
        grid.elevation = Array.from({ length: grid.height }, () => Array<number>(grid.width).fill(0));
        grid.elevation[3][4] = 2;
        grid.tiles[3][3] = grid.tiles[3][4] = "plains";
      }
      await route.fulfill({ response, json });
    });
    await page.addInitScript(() => {
      localStorage.setItem("marinara.overworld3d", "1");
      localStorage.setItem("marinara.board3d.turn", "1");
    });
    await openGame(page, seeded.chatId);
    await expect(page.locator('[data-board3d="ready"]')).toBeVisible({ timeout: 60_000 });
    await page.waitForTimeout(1500);
    await page.screenshot({ path: testInfo.outputPath("board3d-step.png") });
    await expect(page.locator('[data-combatant="juno"]')).toHaveAttribute("data-cell", "3,3");
    await expect(page.locator('[data-combatant="moth-1"]')).toHaveAttribute("data-cell", "4,3");
    const behind = (await page.locator('[data-combatant="juno"] > div').first().boundingBox())!;
    const front = (await page.locator('[data-combatant="moth-1"] > div').first().boundingBox())!;
    expect(front.y - behind.y, "the one behind shows above the one in front").toBeGreaterThan(behind.height * 0.2);
    const bar = (await page.locator('[data-combatant="juno"] [data-health-bar]').boundingBox())!;
    expect(bar.y + bar.height, "the health bar of the one behind is not covered").toBeLessThan(front.y);
  });
});
