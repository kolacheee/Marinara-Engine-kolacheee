// Lore leaders and keepers in a walk-in town (fork, 2027-01-02): a game whose setup names a realm's ruler, a church's
// priest and an inn's owner opens its town with those people in their own houses. A playtest: what it finds is filed
// through the dev chat (window.__devchat.file) into DEVNOTES_DIR. Needs WebGL (SwiftShader works).
import { expect, test } from "@playwright/test";
import { WORLD_GENERATOR_VERSION, WORLD_STARTER_KITS, parseWorldKit } from "@marinara-engine/shared";
import { openGame } from "./game-ruleset-fight-fixture.js";

const KIT = process.env.LORE_KIT || "high_fantasy";

test(`lore leaders and keepers in a ${KIT} town`, async ({ page, request }, testInfo) => {
  test.setTimeout(600_000);
  const parsed = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.id === KIT)!);
  if (!parsed.ok) throw new Error("kit");
  const kit = parsed.kit;
  const settlements = kit.layers.find((layer) => layer.settlements)!.id;
  const kind = (test: RegExp) => kit.groupKinds.find((each) => test.test(each.id))!.id;
  const brief = {
    briefVersion: 1 as const,
    premise: "Quarrels over the succession.",
    places: [
      { name: "Aldmark", layer: kit.layers[0]!.id, tags: [] },
      { name: "Hollin", layer: settlements, parent: "Aldmark", size: kit.sizes.at(-2)!.id, tags: [], start: true as const },
      { name: "Thornmere", layer: settlements, parent: "Aldmark", size: kit.sizes[0]!.id, tags: [] },
    ],
    placeNames: [{ culture: kit.cultures[0]!.id, names: ["Ashby", "Wending", "Calder", "Ravel", "Brennock", "Sallow"] }],
    groups: [
      { name: "The Crown of Aldmark", kind: kit.groupKinds[0]!.id, seat: "Aldmark", note: "rules the land", leader: "Queen Maren Ostrava", members: ["Lord Tobin Vael"] },
      { name: "St. Brigid's", kind: kind(/temple|church|chapel|shrine|parish|mosque/), seat: "Hollin", note: "the town's church", leader: "Father Aldo Brenn", looks: [{ name: "Father Aldo Brenn", look: "a tall, thin young man with red hair and freckles, in a white robe", habits: "up before dawn to pray; spends every evening at the Gilded Goose" }] },
      { name: "The Gilded Goose", kind: kind(/^inn$|tavern|bar|saloon|cantina|public_house|ale_house|coffee/), seat: "Hollin", note: "the inn on the square", leader: "Old Meg Harlan", members: ["Pip Sorrel"], looks: [{ name: "Old Meg Harlan", look: "a stout grey-haired woman in her sixties with an eyepatch and an apron" }, { name: "Pip Sorrel", look: "a skinny lad, the inn's cook" }] },
    ],
    peopleNames: [],
    events: [],
  };
  const created = await request.post("/api/chats", { data: { name: "Lore leaders", mode: "game", characterIds: [] } });
  const chatId = ((await created.json()) as { id: string }).id;
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const found: string[] = [];
  try {
    await request.patch(`/api/chats/${chatId}/metadata`, {
      data: {
        gameId: `lore-${chatId}`,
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
      data: { role: "assistant", content: 'The gates of Hollin. [place: name="Hollin" result="ok"]' },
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
      buildings: Array<{ id: string; name?: string; people: string[]; use?: string }>;
      people: Array<{ id: string; name: string; role: string; group?: string; look?: string; age?: string; sex?: string }>;
    };
    const town = ((await (await request.get(`/api/game/${chatId}/town`)).json()) as { town: Town }).town;
    const who = (id: string) => town.people.find((each) => each.id === id);
    for (const name of ["St. Brigid's", "The Gilded Goose"]) {
      const house = town.buildings.find((each) => each.name === name);
      const staff = (house?.people ?? []).map((id) => `${who(id)?.name} (${who(id)?.role}${who(id)?.look ? `, told: ${who(id)?.look}` : ""})`);
      found.push(`${name}: ${house ? `building ${house.id}, furnished as ${house.use ?? "nothing"}, staff ${staff.join(", ") || "none"}` : "NO BUILDING"}`);
    }
    const ruler = town.people.find((each) => each.name === "Queen Maren Ostrava");
    found.push(`Queen Maren in Hollin: ${ruler ? "yes (right only if Hollin is the realm's biggest city)" : "no, she lives in the capital"}`);
    // Each house on a 3D building, and walking in is a visit to it.
    const placed = await page.evaluate(() => (window as unknown as { __hd2dPlacing?: { byKey: Array<[string, string]> } }).__hd2dPlacing?.byKey ?? []);
    for (const name of ["St. Brigid's", "The Gilded Goose"]) {
      const house = town.buildings.find((each) => each.name === name);
      const key = placed.find(([, id]) => id === house?.id)?.[0];
      found.push(`${name} on a 3D building: ${key ?? "NOT PLACED"}`);
      if (!key) continue;
      const entered = await page.evaluate((key) => {
        const w = window as unknown as {
          __hd2d: {
            world: { P: { BENTRY: Array<{ bid: number }>; HOUSES: Array<{ plot?: number; door?: number[] }> } };
            __in: { enterHouse: (h: unknown) => unknown; leaveHouse: () => void };
          };
        };
        const P = w.__hd2d.world.P;
        const door = key.startsWith("b") ? P.BENTRY.find((e) => "b" + e.bid === key) : P.HOUSES.find((h) => h.door && "p" + h.plot === key);
        if (!door) return false;
        w.__hd2d.__in.enterHouse(door);
        return true;
      }, key);
      if (!entered) {
        found.push(`${name}: the test found no door for ${key}`);
        continue;
      }
      await expect
        .poll(async () => ((await (await request.get(`/api/game/${chatId}/town`)).json()) as { town: { visit: { to: string } | null } }).town.visit?.to ?? null, { timeout: 20_000 })
        .toBe(house!.id);
      await page.waitForTimeout(3000);
      await page.screenshot({ path: testInfo.outputPath(`lore-${house!.id}.png`) });
      found.push(`${name}: walking in is a visit to it`);
      await page.evaluate(() => (window as unknown as { __hd2d: { __in: { leaveHouse: () => void } } }).__hd2d.__in.leaveHouse());
      await page.waitForTimeout(1500);
    }
    found.push(`page errors: ${errors.length ? errors.slice(0, 3).join(" | ") : "none"}`);
    console.log(found.join("\n"));
    // The playtest's findings, filed through the dev chat.
    const filed = await page.evaluate(
      (note) =>
        (window as unknown as { __devchat?: { file(note: Record<string, unknown>): Promise<{ json: string }> } }).__devchat?.file({
          note,
          by: "agent:lore-leaders",
          marks: [],
        }) ?? null,
      `Lore leaders playtest (${KIT}): ${found.join("; ")}`,
    );
    console.log("dev chat:", JSON.stringify(filed));
    expect(found.filter((line) => /NO BUILDING|NOT PLACED|staff none|furnished as (?:nothing|workroom)/.test(line))).toEqual([]);
  } finally {
    await request.delete(`/api/chats/${chatId}`);
  }
});
