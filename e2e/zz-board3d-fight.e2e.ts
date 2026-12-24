import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import type { TacticalCombatState } from "../packages/shared/src/index.js";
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

/** Whole tactical fights on the 3D board, played as a player would: pick a fighter, pick a lit square near a foe, strike,
 *  end the turn, until somebody wins. Every square that may be moved to must take the click made on it.
 *  BOARD3D_ENVS picks the battlefields, BOARD3D_TURN the view; each round leaves a picture in the test's output. */
for (const spec of ENVS) {
  const [base, kit] = spec.split("@") as [string, string?];
  const set = base.startsWith("set:") ? base.slice(4) : null;
  const environment = set ? envOfSet(set) : base === "town" ? "city" : base;
  test(`3D tactical fight: ${spec}`, async ({ page, request }, testInfo) => {
    test.setTimeout(900_000);
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error" && /board3d|THREE|WebGL/i.test(m.text())) errors.push(m.text());
    });
    let chatId: string | undefined;
    try {
      const created = await request.post("/api/game/create", {
        data: {
          name: `Tactical ${environment}`,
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
      // The place is known before the fight starts, so the board is laid for it (a sewer's or a lava cave's liquid).
      if (set) await request.patch(`/api/chats/${chatId}/metadata`, { data: { gameDungeonMap: mapOf(set) } });
      const started = await request.post("/api/game/combat/tactical/start", {
        data: { chatId, party, enemies, environment, formation: "line" },
      });
      expect(started.ok(), await started.text()).toBeTruthy();
      const state = (await started.json()).state as TacticalCombatState;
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
        ({ id, version }) => {
          localStorage.setItem("marinara-active-chat-id", id);
          localStorage.setItem("marinara:whats-new:seen-version", version);
          localStorage.setItem("marinara.overworld3d", "1");
        },
        { id: chatId, version },
      );
      await page.goto("/");
      const battle = page.locator('[data-component="TacticalCombatUI"]');
      await expect(battle.locator('[data-board-view="3d"]')).toBeVisible({ timeout: 60_000 });
      await expect(battle.locator('[data-board3d="ready"]')).toBeVisible({ timeout: 60_000 });
      await page.waitForTimeout(2000);
      void kit;
      for (let k = 0; k < TURN; k++) {
        await page.locator('[data-board3d-turn="1"]').click();
        await page.waitForTimeout(1200);
      }
      const places = async () =>
        battle.locator("button[aria-label*=' HP, row ']").evaluateAll((els) =>
          els.map((e) => {
            const label = e.getAttribute("aria-label")!;
            const [, name, hp, row, col] = label.match(/^(.*?),.* (\d+) of \d+ HP, row (\d+), column (\d+)/)!;
            return { name: name!, hp: Number(hp), x: Number(col) - 1, y: Number(row) - 1 };
          }),
        );
      const foe = (name: string) => name.startsWith("Gnoll");
      const missed: string[] = [];
      let strikes = 0;
      let moves = 0;
      let over = false;
      // a plain click on its middle, as a hand would make it (drawn without a graphics card, a frame takes seconds, and
      // Playwright's own checked click gives up)
      const click = async (target: ReturnType<typeof page.locator>, what: string) => {
        // Once it stands still, counted in drawn frames: without a graphics card there are one or two a second, and a
        // fighter's quarter-second walk lasts many.
        await target.evaluate(async (el) => {
          const box = () => {
            const r = el.getBoundingClientRect();
            return [r.left, r.top, r.width, r.height].map((v) => Math.round(v)).join();
          };
          let was = box();
          for (let still = 0, k = 0; still < 8 && k < 60; k++) {
            await new Promise((ok) => requestAnimationFrame(ok));
            const now = box();
            still = now === was ? still + 1 : 0;
            was = now;
          }
        });
        const box = await target.boundingBox({ timeout: 8_000 });
        expect(box, `${what}: not on screen`).not.toBeNull();
        // where it shows: somebody in front may stand over its middle, and a player clicks what they see of it
        const spot = await target.evaluate((el) => {
          const r = el.getBoundingClientRect();
          for (const fy of [0.5, 0.3, 0.7, 0.15, 0.85])
            for (const fx of [0.5, 0.3, 0.7, 0.15, 0.85]) {
              const [x, y] = [r.left + r.width * fx, r.top + r.height * fy];
              if (el.contains(document.elementFromPoint(x, y))) return { x, y };
            }
          return null;
        });
        if (!spot) console.log("[covered]", what);
        await page.mouse.click(spot?.x ?? box!.x + box!.width / 2, spot?.y ?? box!.y + box!.height / 2);
      };
      // Clicks count for nothing while a blow or the enemies' turn plays out: End Turn is off just as long.
      const settled = async () => {
        await page.waitForTimeout(600);
        await expect(async () => {
          const on = await battle
            .getByRole("button", { name: "End turn" })
            .isEnabled({ timeout: 500 })
            .catch(() => false);
          expect(on || !(await places()).some((u) => !foe(u.name)) || !(await places()).some((u) => foe(u.name))).toBe(
            true,
          );
        }).toPass({ timeout: 90_000 });
      };
      for (let round = 1; round <= 25 && !over; round++) {
        await settled(); // the enemies' turn plays out first
        for (const name of ["Ana", "Bo"]) {
          const now = await places();
          if (!now.some((u) => foe(u.name)) || !now.some((u) => !foe(u.name))) {
            over = true;
            break;
          }
          const me = now.find((u) => u.name === name);
          if (!me) continue;
          const own = battle.getByRole("button", { name: new RegExp(`^${name},`) }).first();
          await click(own, `${name} picked`);
          const wait = battle.getByRole("button", { name: "Wait", exact: true });
          await expect(wait, `${name} is picked by a click`).toBeVisible({ timeout: 15_000 });
          const lit = battle.locator('button:has(> span[style*="tc-move-range"])');
          // Which lit squares do not take a click on their middle (something stands or lies over them)?
          const covered = await lit.evaluateAll((els) =>
            els.flatMap((e) => {
              const r = e.getBoundingClientRect();
              const at = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)?.closest("button");
              const spot = (n?: Element | null) => n?.getAttribute("aria-label")?.match(/row \d+, column \d+/)?.[0];
              return at === e || spot(at) === spot(e)
                ? []
                : [
                    `${e.getAttribute("aria-label")} <- ${at?.getAttribute("aria-label") ?? at?.className ?? "nothing"}`,
                  ];
            }),
          );
          missed.push(...covered.map((c) => `r${round} ${name}: ${c}`));
          const attack = battle.getByRole("button", { name: "Attack", exact: true });
          if (!(await attack.isVisible())) {
            const cells = await lit.evaluateAll((els) =>
              els.flatMap((e, i) => {
                const m = e.getAttribute("aria-label")!.match(/row (\d+), column (\d+)/)!;
                // not one whose middle a friend stands over: a click there picks the friend
                const r = e.getBoundingClientRect();
                const over = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)?.closest("button");
                if (/^(Ana|Bo),/.test(over?.getAttribute("aria-label") ?? "")) return [];
                return [{ i, x: Number(m[2]) - 1, y: Number(m[1]) - 1 }];
              }),
            );
            const foes = now.filter((u) => foe(u.name));
            const taken = new Set(now.map((u) => `${u.x},${u.y}`));
            const near = (c: { x: number; y: number }) =>
              Math.min(...foes.map((f) => Math.abs(f.x - c.x) + Math.abs(f.y - c.y)));
            const best = cells.filter((c) => !taken.has(`${c.x},${c.y}`)).sort((a, b) => near(a) - near(b))[0];
            if (best && near(best) < near(me)) {
              await click(lit.nth(best.i), `${name} to ${best.x},${best.y}`);
              moves++;
              await expect(battle.getByRole("button", { name: "Move here" }), `${name}'s move is picked`).toBeVisible();
            }
          }
          if (await attack.isVisible()) {
            await click(attack, "Attack");
            const marks = battle.locator("button[aria-label*=' HP, row ']:has(.animate-pulse)");
            await marks.first().waitFor({ timeout: 5_000 });
            await click(marks.first(), `${name}'s target`);
            // the first target is picked already, and a click on it strikes at once; another one is only picked by it
            const confirm = battle.locator(".gm-fighttarget").getByRole("button", { name: /^Attack/ });
            await page.waitForTimeout(1500);
            if ((await confirm.isVisible()) && (await confirm.isEnabled())) await click(confirm, "Confirm");
            strikes++;
          } else await click(wait, "Wait");
          await settled();
        }
        await page.screenshot({
          path: testInfo.outputPath(`fight-${spec.replace(/[:@]/g, "-")}-r${String(round).padStart(2, "0")}.png`),
        });
        // the round ends by itself once both have acted
      }
      await page.screenshot({ path: testInfo.outputPath(`fight-${spec.replace(/[:@]/g, "-")}-end.png`) });
      const left = await places();
      console.log(
        "[fight]",
        JSON.stringify({
          spec,
          strikes,
          moves,
          over,
          left,
          errors,
          missed: [...new Set(missed)].slice(0, 25),
          misses: missed.length,
        }),
      );
      expect(errors, "errors while fighting").toEqual([]);
      expect(strikes, "nobody was ever struck").toBeGreaterThan(0);
    } finally {
      if (chatId) await request.delete(`/api/chats/${chatId}?force=true`).catch(() => undefined);
    }
  });
}
