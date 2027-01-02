// Lore leaders and keepers in a walk-in town (fork, 2027-01-02): a game whose setup names a realm's ruler, a church's
// priest and an inn's owner opens its town with those people in their own houses. A playtest: what it finds is filed
// through the dev chat (window.__devchat.file) into DEVNOTES_DIR. Needs WebGL (SwiftShader works).
import { expect, test } from "@playwright/test";
import { WORLD_GENERATOR_VERSION, WORLD_STARTER_KITS, parseWorldKit } from "@marinara-engine/shared";
import { openGame } from "./game-ruleset-fight-fixture.js";

const KIT = "zombie_outbreak";

test("captives in a zombie town: the lab's specimens and a held prisoner", async ({ page, request }, testInfo) => {
  test.setTimeout(600_000);
  const parsed = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.id === KIT)!);
  if (!parsed.ok) throw new Error("kit");
  const kit = parsed.kit;
  const settlements = kit.layers.find((layer) => layer.settlements)!.id;
  const kind = (test: RegExp) => kit.groupKinds.find((each) => test.test(each.id))!.id;
  const brief = {
    briefVersion: 1 as const,
    premise: "Survivors hold out in Seattle.",
    places: [
      { name: "Seattle", layer: settlements, size: kit.sizes.at(-1)!.id, tags: [], start: true as const },
      { name: "Tacoma", layer: settlements, tags: [] },
    ],
    placeNames: [
      { culture: kit.cultures[0]!.id, names: ["Ashby", "Wending", "Calder", "Ravel", "Brennock", "Sallow"] },
    ],
    groups: [
      {
        name: "Haven",
        kind: kind(/survivor|settle|commun/),
        seat: "Seattle",
        note: "an established community at the university",
        leader: "CPT Andrés Hartley",
        members: ["Dr. Kylie Hong", "SN Crisanto Ortiz"],
        looks: [
          {
            name: "Dr. Kylie Hong",
            look: "Biomedical scientist before the apocalypse. Taiwanese-American, black hair, dull gray eyes, thin frame",
            manner: "genius; uncoordinated; abrasive",
          },
        ],
      },
      {
        name: "SERPENTES",
        kind: kind(/raid/),
        seat: "Seattle",
        note: "raiders who kill and pillage freely",
        leader: "Marcus Cobra Ranta",
        members: ["Python", "Medic"],
        looks: [
          {
            name: "Medic",
            look: "a nurse before the apocalypse; short blonde hair, light blue eyes, athletic physique",
            manner: "terrified, lonely",
            held: "imprisoned in the Snake Pit by SERPENTES",
          },
        ],
      },
    ],
    peopleNames: [],
    events: [],
  };
  const created = await request.post("/api/chats", { data: { name: "Lore captives", mode: "game", characterIds: [] } });
  const chatId = ((await created.json()) as { id: string }).id;
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const found: string[] = [];
  try {
    await request.patch(`/api/chats/${chatId}/metadata`, {
      data: {
        gameId: `captives-${chatId}`,
        gamePartyCharacterIds: ["npc:ana"],
        gameNpcs: [{ id: "npc:ana", name: "Ana", description: "", met: true }],
        gameSessionStatus: "active",
        gameIntroPresented: true,
        gameImageAutoGenerationEnabled: false,
        enableAgents: false,
        enableTools: false,
        gameWorldKit: kit,
        gameWorld: { seed: 20270102, generatorVersion: WORLD_GENERATOR_VERSION, grounding: "expand", brief },
        gameTime: { day: 100, hour: Number(process.env.LORE_HOUR ?? 11), minute: 0 },
      },
    });
    await request.post(`/api/chats/${chatId}/messages`, { data: { role: "user", content: "We ride on." } });
    await request.post(`/api/chats/${chatId}/messages`, {
      data: { role: "assistant", content: 'The barricades of Seattle. [place: name="Seattle" result="ok"]' },
    });
    await openGame(page, chatId);
    await expect(page.getByRole("region", { name: "Overworld", exact: true })).toBeVisible({ timeout: 40_000 });
    await page.getByRole("button", { name: /: the party is here$/u }).press("Enter");
    await page.getByRole("button", { name: /^Enter /u }).click();
    await expect(page.getByTestId("hd2d-town")).toBeVisible({ timeout: 60_000 });
    await page.waitForFunction(() => (window as unknown as { __hd2d?: { world?: unknown } }).__hd2d?.world, null, {
      timeout: 400_000,
    });
    await expect(page.locator(".hd2d-busy").first()).toHaveClass(/\boff\b/u, { timeout: 120_000 });
    await page.waitForTimeout(4000);
    await page.screenshot({ path: testInfo.outputPath("lore-town.png") });

    type Town = {
      buildings: Array<{
        id: string;
        name?: string;
        people: string[];
        use?: string;
        held?: Array<{ kind: string; what: string; hold: string; by?: string }>;
      }>;
      people: Array<{ id: string; name: string; role: string }>;
    };
    const town = ((await (await request.get(`/api/game/${chatId}/town`)).json()) as { town: Town }).town;
    const holding = town.buildings.filter((each) => each.held?.length);
    for (const house of holding)
      found.push(
        `${house.name ?? house.id} holds ${house.held!.map((each) => `${each.what} (${each.hold}${each.by ? `, by ${each.by}` : ""})`).join(", ")}`,
      );
    if (!holding.length) found.push("NO CAPTIVES in any building");
    const placed = await page.evaluate(
      () => (window as unknown as { __hd2dPlacing?: { byKey: Array<[string, string]> } }).__hd2dPlacing?.byKey ?? [],
    );
    for (const house of holding) {
      const key = placed.find(([, id]) => id === house.id)?.[0];
      found.push(`${house.name ?? house.id} on a 3D building: ${key ?? "NOT PLACED"}`);
      if (!key) continue;
      // (walked to, and in at its door: the building may stand on another part of a big city)
      const entered = await page.evaluate(
        (key) =>
          (window as unknown as { __hd2d: { goTo: (to: string | number, inside?: boolean) => boolean } }).__hd2d.goTo(
            /^p\d+$/u.test(key) ? Number(key.slice(1)) : key,
            true,
          ),
        key,
      );
      if (entered)
        await page
          .waitForFunction(() => !!(window as unknown as { __hd2d: { __in: { IN?: unknown } } }).__hd2d.__in.IN, null, {
            timeout: 120_000,
          })
          .catch(() => undefined);
      found.push(`${house.name ?? house.id}: walk in ${entered ? "started" : "refused"}`);
      if (!entered) {
        found.push(`${house.name ?? house.id}: the test found no door for ${key}`);
        continue;
      }
      await page.waitForTimeout(6000);
      if (
        !(await page.evaluate(() => !!(window as unknown as { __hd2d: { __in: { IN?: unknown } } }).__hd2d.__in.IN))
      ) {
        found.push(`${house.name ?? house.id}: DID NOT GET INSIDE`);
        await page.screenshot({ path: testInfo.outputPath(`captives-${house.id}-outside.png`) });
        continue;
      }
      const pieces = await page.evaluate(() => {
        const w = window as unknown as {
          __hd2d: {
            __in: { IN?: { pl: { floors: Array<{ props: Array<{ type: string; room: number; who?: string }> }> } } };
          };
        };
        const IN = w.__hd2d.__in.IN;
        return IN
          ? IN.pl.floors.flatMap((F) =>
              F.props
                .filter((p) => p.type.startsWith("held"))
                .map(
                  (p) =>
                    `${p.type}${p.who ? ` (${p.who})` : ""} floor ${(F as unknown as { f: number }).f} at ${(p as unknown as { x: number }).x},${(p as unknown as { y: number }).y}`,
                ),
            )
          : ["(no room hook)"];
      });
      found.push(`${house.name ?? house.id} inside: ${pieces.join(", ") || "NO PIECES"}`);
      await page.screenshot({ path: testInfo.outputPath(`captives-${house.id}.png`) });
      // and close up: the party stood in front of the first captive's piece
      const moved = await page.evaluate(() => {
        const IN = (
          window as unknown as {
            __hd2d: {
              __in: {
                IN?: {
                  pl: {
                    floors: Array<{
                      f: number;
                      props: Array<{ type: string; x: number; y: number; w: number; h: number }>;
                    }>;
                  };
                  I: { Di: number };
                  W: {
                    f: number;
                    lead: {
                      pos: { set(x: number, y: number): void; x: number; y: number };
                      last?: { copy(v: unknown): void };
                      queue?: unknown[];
                    };
                  };
                };
              };
            };
          }
        ).__hd2d.__in.IN;
        if (!IN) return false;
        for (const F of IN.pl.floors)
          for (const p of F.props)
            if (p.type.startsWith("held") && F.f === IN.W.f) {
              IN.W.lead.pos.set(p.x + p.w + 0.6, IN.I.Di - p.y - p.h / 2);
              IN.W.lead.last?.copy(IN.W.lead.pos);
              if (IN.W.lead.queue) IN.W.lead.queue.length = 0;
              return true;
            }
        return false;
      });
      if (moved) {
        await page.waitForTimeout(2500);
        await page.screenshot({ path: testInfo.outputPath(`captives-${house.id}-close.png`) });
      }
      await page.evaluate(() => {
        const inner = (window as unknown as { __hd2d: { __in: { IN?: unknown; leaveHouse: () => void } } }).__hd2d.__in;
        if (inner.IN) inner.leaveHouse();
      });
      await page.waitForTimeout(1500);
    }
    found.push(`page errors: ${errors.length ? errors.slice(0, 3).join(" | ") : "none"}`);
    console.log(found.join("\n"));
    // The playtest's findings, filed through the dev chat.
    const filed = await page.evaluate(
      (note) =>
        (
          window as unknown as { __devchat?: { file(note: Record<string, unknown>): Promise<{ json: string }> } }
        ).__devchat?.file({
          note,
          by: "agent:lore-captives",
          marks: [],
        }) ?? null,
      `Captives playtest (zombie town): ${found.join("; ")}`,
    );
    console.log("dev chat:", JSON.stringify(filed));
    expect(found.filter((line) => /NO CAPTIVES|NO PIECES|NOT PLACED/.test(line))).toEqual([]);
  } finally {
    await request.delete(`/api/chats/${chatId}`);
  }
});
