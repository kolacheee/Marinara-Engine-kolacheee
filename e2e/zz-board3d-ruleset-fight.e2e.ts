import { expect, test, type Locator } from "@playwright/test";
import { readFileSync } from "node:fs";
import { openGame, seedFight, withImports } from "./game-ruleset-fight-fixture.js";

/**
 * A ruleset fight on the 3D board, played by the mouse: walk to a lit square, strike a foe by a click on its token,
 * end the turn. Each click has to do what it was made for. BOARD3D_ENVS picks the battlefields (comma list).
 */
const ENVS = (process.env.BOARD3D_ENVS ?? "forest,plains^behind").split(",");

for (const spec of ENVS) {
  // "plains^behind" shows a foe right in front of a square Juno can walk to: a click on the foe is for that square.
  const [environment, staged] = spec.split("^") as [string, string?];
  test(`3D ruleset fight: ${spec}`, async ({ page, request }, testInfo) => {
    test.setTimeout(600_000);
    const doc = JSON.parse(
      readFileSync(new URL("../docs/examples/rulesets/ember-roads.json", import.meta.url), "utf8"),
    );
    doc.id = `ember-board3d-fight-${environment}`;
    // Grit enough to last the fight: this is about the mouse, not the odds.
    JSON.stringify(doc, (_key, value) => {
      if (value?.id === "grit_max") value.of[0].const = 60;
      return value;
    });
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
                build: {
                  abilities: { brawn: 3, wits: 1, heart: 0 },
                  fields: { toughness: 6 },
                  lists: { gear: [{ name: "Road axe", swing: "brawn", damage: "1d6", harm: "cut" }] },
                },
              },
            },
          ],
        },
        { juno: { pools: { grit: { value: 60 } } } },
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
      const foes = [1, 2].map((n) => ({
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
      let behind: { x: number; y: number } | null = null;
      if (staged === "behind")
        await page.route(/\/api\/game\/combat\/director\/(start|state|command)/, async (route) => {
          const response = await route.fetch();
          const json = await response.json();
          const view = json.session?.ruleset;
          const walk = view?.options?.find((o: { kind: string }) => o.kind === "move");
          if (walk?.cells?.length && view.controller === "manual") {
            const taken = (x: number, y: number) =>
              view.combatants.some((c: { x: number; y: number }) => c.x === x && c.y === y);
            type At = { x: number; y: number };
            const to = walk.cells.find((c: At) => c.y + 1 < view.grid.height && !taken(c.x, c.y + 1));
            behind = { x: to.x, y: to.y };
            Object.assign(
              view.combatants.find((c: { id: string }) => c.id === "moth-1"),
              { x: to.x, y: to.y + 1 },
            );
            walk.cells = walk.cells.filter((c: At) => c.x !== to.x || c.y !== to.y + 1);
            view.grid.elevation = Array.from({ length: view.grid.height }, () =>
              Array<number>(view.grid.width).fill(0),
            );
          }
          await route.fulfill({ response, json });
        });
      await openGame(page, seeded.chatId);
      await expect(page.locator('[data-board3d="ready"]')).toBeVisible({ timeout: 60_000 });
      const board = page.getByRole("group", { name: "Battlefield" });
      const state = async () => {
        const got = await request.get(
          `/api/game/combat/director/state?chatId=${seeded.chatId}&anchor=${seeded.anchor}`,
        );
        return (await got.json()).session;
      };
      /** A click on what shows of something: a token's face, or the part of a square nobody stands over. */
      const click = async (target: Locator, what: string) => {
        const spot = await target.evaluate(async (el) => {
          for (let k = 0; k < 6; k++) await new Promise((ok) => requestAnimationFrame(ok));
          const r = el.getBoundingClientRect();
          const mine = el.closest("[data-cell]")?.getAttribute("data-cell");
          for (const fy of [0.5, 0.3, 0.7, 0.15, 0.85])
            for (const fx of [0.5, 0.3, 0.7, 0.15, 0.85]) {
              const [x, y] = [r.left + r.width * fx, r.top + r.height * fy];
              if (document.elementFromPoint(x, y)?.closest("[data-cell]")?.getAttribute("data-cell") === mine)
                return { x, y };
            }
          return null;
        });
        expect(spot, `${what}: nothing of it shows`).not.toBeNull();
        await page.mouse.click(spot!.x, spot!.y);
      };
      const command = () =>
        page.waitForResponse(
          (r) =>
            r.url().endsWith("/api/game/combat/director/command") &&
            r.request().postDataJSON().command.type === "ruleset",
          { timeout: 20_000 },
        );
      if (staged === "behind") {
        await page.getByRole("button", { name: /^Move/ }).click();
        await expect(board.locator('button[aria-label*="Can be walked to"]').first()).toBeVisible();
        expect(behind, "a square was staged").not.toBeNull();
        const { x, y } = behind!;
        await expect(page.locator('[data-combatant="moth-1"]')).toHaveAttribute("data-cell", `${x},${y + 1}`);
        await page.waitForTimeout(1200);
        const over = await page.evaluate(
          ({ to, foe }) => {
            const r = document.querySelector(`button[data-cell="${to}"]`)!.getBoundingClientRect();
            for (let fy = 0.95; fy > 0; fy -= 0.05) {
              const at = { x: r.left + r.width / 2, y: r.top + r.height * fy };
              const stack = document.elementsFromPoint(at.x, at.y);
              const square = stack.find((el) => el.matches("button[data-cell]"));
              if (
                stack[0]?.closest("[data-combatant]")?.getAttribute("data-cell") === foe &&
                square?.getAttribute("data-cell") === to
              )
                return at;
            }
            return null;
          },
          { to: `${x},${y}`, foe: `${x},${y + 1}` },
        );
        expect(over, "the foe covers some of the square behind it").not.toBeNull();
        await page.mouse.move(over!.x, over!.y);
        await page.waitForTimeout(600);
        await page.screenshot({ path: testInfo.outputPath("ruleset-behind.png") });
        const sent = command();
        await page.mouse.click(over!.x, over!.y);
        expect((await sent).request().postDataJSON().command.to, "the walk goes behind the foe").toEqual({ x, y });
        return;
      }
      let [walks, strikes, turns] = [0, 0, 0];
      for (let turn = 1; turn <= 14; turn++) {
        const now = await state();
        if (now.outcome) break;
        const axe = page.getByRole("button", { name: /^Road axe/ });
        const end = page.getByRole("button", { name: /^End turn/i });
        // the others' turns play out; they may end the fight
        await expect(async () => {
          expect((await end.isEnabled({ timeout: 500 }).catch(() => false)) || !!(await state()).outcome).toBe(true);
        }).toPass({ timeout: 60_000 });
        if ((await state()).outcome) break;
        const strike = async () => {
          if (!(await axe.isVisible()) || !(await axe.isEnabled())) return false;
          await axe.click();
          const marked = board.locator('button[aria-label*="Can be chosen as a target"]');
          await page.waitForTimeout(500);
          if (!(await marked.count())) {
            await page.keyboard.press("Escape");
            return false;
          }
          const cell = await marked.first().getAttribute("data-cell");
          const sent = command();
          await click(page.locator(`[data-combatant][data-cell="${cell}"] > div`).first(), `the foe on ${cell}`);
          expect((await sent).ok(), "the strike is taken").toBeTruthy();
          strikes++;
          await page.waitForTimeout(1200);
          return true;
        };
        if (!(await strike()) && !(await state()).outcome) {
          const move = page.getByRole("button", { name: /^Move/ });
          if (await move.isEnabled().catch(() => false)) {
            await move.click();
            const lit = board.locator('button[aria-label*="Can be walked to"]');
            await expect(lit.first()).toBeVisible();
            const foes = now.ruleset.combatants.filter(
              (c: { side: string; defeated?: boolean }) => c.side === "enemy" && !c.defeated,
            );
            const cells = await lit.evaluateAll((els) => els.map((e) => e.getAttribute("data-cell")!));
            const far = (cell: string) => {
              const [x, y] = cell.split(",").map(Number);
              return Math.min(
                ...foes.map((f: { x: number; y: number }) => Math.max(Math.abs(f.x - x!), Math.abs(f.y - y!))),
              );
            };
            const to = cells.sort((p, q) => far(p) - far(q))[0]!;
            const sent = command();
            await click(board.locator(`button[data-cell="${to}"]`), `the square ${to}`);
            const body = (await sent).request().postDataJSON().command;
            expect(`${body.to.x},${body.to.y}`, "the walk goes to the square clicked").toBe(to);
            walks++;
            await page.waitForTimeout(1200);
            await strike();
          }
        }
        await page.screenshot({
          path: testInfo.outputPath(`ruleset-${environment}-${String(turn).padStart(2, "0")}.png`),
        });
        if ((await state()).outcome) break;
        if (await end.isEnabled().catch(() => false)) {
          const sent = command();
          await end.click();
          await sent;
          turns++;
        }
        await page.waitForTimeout(1500);
      }
      console.log(
        "[ruleset fight]",
        JSON.stringify({ environment, turns, walks, strikes, outcome: (await state()).outcome ?? null }),
      );
      expect(walks, "nobody ever walked").toBeGreaterThan(0);
      expect(strikes, "nobody was ever struck").toBeGreaterThan(0);
    });
  });
}
