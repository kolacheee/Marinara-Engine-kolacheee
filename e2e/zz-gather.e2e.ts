// Gathering on the 3D Overworld (gameplay plan foundation): the party walks to a node near its start, the take
// prompt shows, holding E takes from it with no model call (the item lands in the inventory, the clock moves,
// the node shows taken and a line waits for the Game Master's next turn), and a second take is refused.
import { WORLD_RECIPE_BOOK } from "../packages/shared/src/features/world/recipe-book.js";
import { expect, test } from "@playwright/test";
import {
  WORLD_GENERATOR_VERSION,
  WORLD_STARTER_KITS,
  compileGameWorld,
  parseWorldKit,
  worldSpecialOrder,
  worldTownTaste,
  type GameWorld,
} from "@marinara-engine/shared";
import { openGame } from "./game-ruleset-fight-fixture.js";
import { chooseOption } from "./select-field.js";
import { openGamePage, openPlaces } from "./game-screen.js";

const KIT = process.env.GATHER_KIT ?? "high_fantasy";
const NAMES = ["Ashby", "Wending", "Calder", "Ravel", "Brennock", "Sallow", "Merrow", "Tarn", "Hale", "Oakes"];
type Scene = {
  partyAt(): number[];
  nodeList(): Array<{ id: string; at: { x: number; y: number }; taken: boolean }>;
  haltRoam(on: boolean, at?: number[]): void;
  lookAt(x: number, y: number, d?: number): void;
};

test(`gathering on the 3D Overworld (${KIT})`, async ({ page, request }, testInfo) => {
  test.setTimeout(900_000);
  const parsed = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.id === KIT)!);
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
  const created = await request.post("/api/chats", { data: { name: `Gather ${KIT}`, mode: "game", characterIds: [] } });
  const chatId = ((await created.json()) as { id: string }).id;
  const meta = async () => {
    const m = ((await request.get(`/api/chats/${chatId}`).then((r) => r.json())) as { metadata: string | object })
      .metadata;
    return (typeof m === "string" ? JSON.parse(m) : m) as Record<string, unknown>;
  };
  try {
    await request.patch(`/api/chats/${chatId}/metadata`, {
      data: {
        gameId: `gather-${chatId}`,
        // life skills: Ana has mined, cut and picked for years, the rest have not
        gameCharacterCards: [{ name: "Ana" }, { name: "Bo" }],
        gameLifeSkills: {
          ana: {
            herbalism: 400,
            mining: 400,
            woodcutting: 400,
            salvaging: 400,
            fishing: 400,
            smithing: 400,
            tinkering: 400,
          },
          bo: { medicine: 19 },
        },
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
    await openGame(page, chatId);
    const map = page.locator("[data-overworld3d]");
    await expect(map).toHaveAttribute("data-overworld3d", "ready", { timeout: 400_000 });
    await page.waitForTimeout(1500);
    const start = await page.evaluate(() => (window as unknown as { __ow3dScene: Scene }).__ow3dScene.partyAt());
    const nodes = await page.evaluate(() => (window as unknown as { __ow3dScene: Scene }).__ow3dScene.nodeList());
    console.log("party", JSON.stringify(start), "nodes", nodes.length);
    expect(nodes.length).toBeGreaterThan(5);
    // Walk (through the Engine's own roam check) to the nearest node in the wild that a straight walk reaches: near a
    // settlement (a capital's own ground is three cells across) the party takes rooms instead of making camp.
    const drawn = (await request.get(`/api/game/${chatId}/world`).then((r) => r.json())) as {
      world: { world: { places: Array<{ rank?: number; at: { x: number; y: number } }> } };
    };
    const towns = drawn.world.world.places.filter((place) => place.rank !== undefined);
    const wild = nodes.filter((n) => towns.every((town) => Math.hypot(n.at.x - town.at.x, n.at.y - town.at.y) > 3.3));
    const byDistance = [...wild].sort(
      (a, b) => Math.hypot(a.at.x - start[0]!, a.at.y - start[1]!) - Math.hypot(b.at.x - start[0]!, b.at.y - start[1]!),
    );
    let target: (typeof nodes)[number] | null = null;
    for (const node of byDistance.slice(0, 12)) {
      const dx = node.at.x - start[0]!;
      const dy = node.at.y - start[1]!;
      const n = Math.max(2, Math.ceil(Math.hypot(dx, dy) / 0.5));
      if (n > 60) break;
      const path = Array.from({ length: n + 1 }, (_, i) => ({
        x: start[0]! + (dx * i) / n,
        y: start[1]! + (dy * i) / n,
      }));
      const res = await request.post(`/api/game/${chatId}/overworld/roam`, { data: { path } });
      const body = (await res.json()) as { met?: boolean; error?: string };
      console.log("roam to", node.id, res.status(), JSON.stringify(body).slice(0, 160));
      if (res.ok() && !body.met) {
        target = node;
        break;
      }
      if (res.ok() && body.met) throw new Error("met foes on the way: pick another seed");
    }
    expect(target).toBeTruthy();
    const node = target!;
    // The scene's party goes where the Engine now has it, by the node.
    await page.evaluate(
      (at) => (window as unknown as { __ow3dScene: Scene }).__ow3dScene.haltRoam(false, at),
      [node.at.x - 0.3, node.at.y],
    );
    await page.evaluate(
      (at) => (window as unknown as { __ow3dScene: Scene }).__ow3dScene.lookAt(at[0]!, at[1]!, 11),
      [node.at.x, node.at.y],
    );
    const prompt = page.locator(`[data-gather-prompt="${node.id}"]`);
    await expect(prompt).toBeVisible({ timeout: 20_000 });
    await page.waitForTimeout(800);
    await page.screenshot({ path: testInfo.outputPath(`gather-${KIT}-prompt.png`) });
    const before = await meta();
    // The starting stock and purse are in the bags from the first look at the map, before any walk.
    console.log("starting bags", JSON.stringify(before.gameInventory).slice(0, 400));
    expect((before.gameSupplies as { started?: boolean } | undefined)?.started).toBe(true);
    expect(before.gamePurseStarted).toBe(true);
    expect((before.gameInventory as unknown[] | undefined)?.length ?? 0).toBeGreaterThan(1);
    page.on("response", async (r) => {
      if (r.url().includes("/overworld/act"))
        console.log("act", r.request().postData()?.slice(0, 160), r.status(), (await r.text()).slice(0, 200));
    });
    page.on("console", (m) => {
      if (m.type() === "error" || m.text().includes("[gather]")) console.log("console error", m.text().slice(0, 200));
    });
    await page.locator("[data-overworld3d] canvas").last().focus();
    await page.keyboard.down("e");
    await page.waitForTimeout(900);
    await page.keyboard.up("e");
    // the work plays out in real time before anything is taken (30 s a game hour, 2027-01-01)
    const workBar = page.locator('[data-component="OverworldWorkBar"]');
    await expect(workBar).toBeVisible();
    await page.waitForTimeout(3000);
    await page.screenshot({ path: testInfo.outputPath(`gather-${KIT}-working.png`) });
    await expect(page.getByText(/^(\+\d+ |\d+ × .+(rare|legendary) find)/u).first()).toBeVisible({ timeout: 60_000 });
    await expect(workBar).toBeHidden();
    await page.waitForTimeout(800);
    await page.screenshot({ path: testInfo.outputPath(`gather-${KIT}-taken.png`) });
    const after = await meta();
    console.log("inventory", JSON.stringify(after.gameInventory).slice(0, 300));
    console.log(
      "pending",
      JSON.stringify(after.gameActsPending),
      "clock",
      JSON.stringify(before.gameTime),
      "->",
      JSON.stringify(after.gameTime),
    );
    expect(JSON.stringify(after.gameInventory)).not.toBe(JSON.stringify(before.gameInventory));
    // one gathering line (the roam there also used supplies: those lines say "set out", "used", "short" or "low")
    expect(
      (after.gameActsPending as { lines: string[] }).lines.filter(
        (line) => !/^(set out|used|ran short|rested without|the party is now)|running low/u.test(line),
      ).length,
    ).toBe(1);
    // whoever is best at it does the work, by name (the land by the start is too easy to teach her anything more)
    expect((after.gameActsPending as { lines: string[] }).lines.some((line) => /^Ana (?!got)/u.test(line))).toBe(true);
    expect(JSON.stringify(after.gameTime)).not.toBe(JSON.stringify(before.gameTime));
    expect(Object.keys(after.gameNodesTaken as object)).toContain(node.id);
    // Collections: the World tab's journal counts what was taken.
    const wj = (await request.get(`/api/game/${chatId}/world-journal`).then((r) => r.json())) as {
      journal: { collection?: Array<{ item: string; count: number }> };
    };
    console.log("collection", JSON.stringify(wj.journal.collection));
    expect(wj.journal.collection?.length).toBeGreaterThanOrEqual(1); // and a rare find, if there was one
    // Taken: the prompt goes, and the Engine refuses a second take until it grows back.
    await expect(prompt).toBeHidden({ timeout: 10_000 });
    const again = await request.post(`/api/game/${chatId}/overworld/act`, {
      data: { kind: "gather", target: node.id, at: node.at },
    });
    expect(again.status()).toBe(409);
    // Step 4: the land seen is kept; the rest lies under a light fog.
    const ow = (await request.get(`/api/game/${chatId}/overworld`).then((r) => r.json())) as {
      overworld: { seen?: string };
    };
    const seen = ow.overworld.seen ?? "";
    console.log("seen", seen.length, seen.replace(/A/gu, "").length);
    expect(seen.replace(/A/gu, "").length).toBeGreaterThan(2);
    expect(seen.replace(/_/gu, "").length).toBeGreaterThan(seen.length / 2);
    await page.evaluate(
      (at) => (window as unknown as { __ow3dScene: Scene }).__ow3dScene.lookAt(at[0]!, at[1]!, 40),
      [start[0]!, start[1]!],
    );
    await page.waitForTimeout(1500);
    await page.screenshot({ path: testInfo.outputPath(`gather-${KIT}-fog.png`) });
    // Step 2: camp and craft. The fantasy remedy takes 3 Wild herbs at a campfire in the wild.
    await request.post(`/api/game/inventory`, {
      data: { chatId, ops: [{ op: "add", name: "Wild herbs", count: 3 }] },
    });
    const menu = await openGamePage(page, "Camp and craft");
    const recipe = (name: string) => menu.locator(".gm-recipes").getByRole("button", { name });
    await recipe("Herbal remedy").click();
    const remedy = menu.locator(".gm-recipe");
    await expect(remedy.getByRole("button", { name: "Craft" })).toBeEnabled({ timeout: 20_000 });
    // the panel says who will make it; Ana is asked instead, and then Bo again, who gets better at it
    const who = remedy.getByRole("combobox");
    await expect(remedy).toContainText("Medicine level 1");
    await chooseOption(page, who, "Ana");
    await expect(remedy).toContainText("Ana: Medicine level 1");
    await chooseOption(page, who, "Bo");
    await expect(remedy).toContainText("Bo: Medicine level 1");
    // Ana knows the forge and the workbench, and shows Bo
    await expect(remedy).not.toContainText("Learns faster");
    await page.screenshot({ path: testInfo.outputPath(`gather-${KIT}-craft.png`) });
    await remedy.getByRole("button", { name: "Craft" }).click();
    // the bar floats over the open menu while Bo works
    await expect(page.locator('[data-component="OverworldWorkBar"]')).toContainText("Making Herbal remedy (Bo)");
    await page.screenshot({ path: testInfo.outputPath(`gather-${KIT}-crafting.png`) });
    await expect(page.getByText(/Bo made 1 × Herbal remedy at camp/u).first()).toBeVisible({ timeout: 60_000 });
    await expect(page.getByText("Bo's Medicine improved to level 2")).toBeVisible();
    await expect(remedy).toContainText("Bo: Medicine level 2");
    await page.screenshot({ path: testInfo.outputPath(`gather-${KIT}-level.png`) });
    // a workshop recipe is refused out here
    const ingot = await request.post(`/api/game/${chatId}/overworld/act`, { data: { kind: "craft", recipe: "ingot" } });
    expect(ingot.status()).toBe(409);
    await menu.getByRole("button", { name: "Make camp and rest" }).click();
    await expect(page.getByText(/made camp and rested/u).first()).toBeVisible({ timeout: 20_000 });
    const done = await meta();
    console.log("after camp", JSON.stringify(done.gameActsPending), JSON.stringify(done.gameTime));
    const lines = (done.gameActsPending as { lines: string[] }).lines;
    expect(lines.some((line) => line.includes("Herbal remedy"))).toBe(true);
    expect(lines.some((line) => line.includes("made camp"))).toBe(true);
    expect(JSON.stringify(done.gameInventory)).toContain("Herbal remedy");
    // Supplies (supplies.ts): the first camp set the party out with a stock, a tent among it, and the panel shows them.
    const supplies = done.gameSupplies as { started?: boolean; away: number };
    console.log(
      "supplies",
      JSON.stringify(supplies),
      JSON.stringify(lines.filter((line) => /set out|used|short/u.test(line))),
    );
    expect(supplies.started).toBe(true);
    expect(lines.some((line) => line.startsWith("set out with"))).toBe(true);
    const owNow = await (await request.get(`/api/game/${chatId}/overworld`)).json();
    const list = owNow.overworld.supplies as Array<{ id: string; held: number }>;
    console.log("overworld supplies", JSON.stringify(list), owNow.overworld.sight);
    expect(list.find((each) => each.id === "provisions")!.held).toBeGreaterThan(0);
    expect(list.find((each) => each.id === "tent")!.held).toBe(1);
    await page.reload();
    await expect(page.locator("[data-overworld3d]")).toHaveAttribute("data-overworld3d", "ready", { timeout: 400_000 });
    await openGamePage(page, "Camp and craft");
    await expect(menu.getByRole("list", { name: "Supplies" })).toContainText("Provisions", { timeout: 20_000 });
    await page.screenshot({ path: testInfo.outputPath(`gather-${KIT}-supplies.png`) });
    // Step 3: back in town, a gathering order is handed in for the game's money.
    const back = await meta();
    const stoodNow = (back.gameWorldWalk as { at: { x: number; y: number } }).at;
    const town = { x: start[0]!, y: start[1]! };
    // stopped a couple of cells short of the town: the card's Walk in takes the party the rest of the way
    const gap = Math.hypot(town.x - stoodNow.x, town.y - stoodNow.y);
    const short = gap > 3.4 ? 3.4 / gap : 0; // outside a capital's own ground
    const home = { x: town.x + (stoodNow.x - town.x) * short, y: town.y + (stoodNow.y - town.y) * short };
    const steps = Math.max(2, Math.ceil(Math.hypot(home.x - stoodNow.x, home.y - stoodNow.y) / 0.5));
    const way = Array.from({ length: steps + 1 }, (_, i) => ({
      x: stoodNow.x + ((home.x - stoodNow.x) * i) / steps,
      y: stoodNow.y + ((home.y - stoodNow.y) * i) / steps,
    }));
    const returned = await request.post(`/api/game/${chatId}/overworld/roam`, { data: { path: way } });
    console.log("back to town", returned.status());
    expect(returned.ok()).toBe(true);
    await page.reload();
    await expect(page.locator("[data-overworld3d]")).toHaveAttribute("data-overworld3d", "ready", { timeout: 400_000 });
    await openPlaces(page);
    await page
      .locator('[data-component="GamePlaces"]')
      .getByRole("button")
      .filter({ hasText: /You are here|Nearest/ })
      .first()
      .click();
    if (short) {
      const walkIn = page.locator('[data-component="WorldOverworld.WalkIn"]');
      await expect(walkIn).toBeEnabled({ timeout: 20_000 });
      await walkIn.click();
      await expect(walkIn).toBeHidden({ timeout: 30_000 });
      const inTown = (await meta()).gameWorldWalk as { at: { x: number; y: number } };
      console.log("walked in", JSON.stringify(inTown.at), "town", JSON.stringify(town));
    }
    const jobs = page.locator('[data-component="WorldOverworld.Jobs"]');
    await expect(jobs).toBeVisible({ timeout: 20_000 });
    const order = (await jobs.locator("li span").first().textContent())!;
    const wanted = /Bring (\d+) × (.+) \(you have/u.exec(order)!;
    console.log("order", order);
    await request.post(`/api/game/inventory`, {
      data: { chatId, ops: [{ op: "add", name: wanted[2], count: Number(wanted[1]) }] },
    });
    // the card's counts come from the chat: open the camp page once to read them again
    await openGamePage(page, "Camp and craft");
    await page.keyboard.press("Escape");
    await page.keyboard.press("Escape");
    const handIn = jobs.locator("li").first().getByRole("button", { name: "Hand in" });
    await expect(handIn).toBeEnabled({ timeout: 20_000 });
    await page.screenshot({ path: testInfo.outputPath(`gather-${KIT}-jobs.png`) });
    await handIn.click();
    await expect(page.getByText(/filled a gathering order/u).first()).toBeVisible({ timeout: 20_000 });
    const paid = await meta();
    console.log("after job", JSON.stringify(paid.gameActsPending), JSON.stringify(paid.gameInventory).slice(0, 400));
    expect((paid.gameJobsDone as string[]).length).toBe(1);
    // Supplies for sale in town (supplies.ts): bought on the town card, paid in the game's coins, no GM turn.
    await page.locator('[data-component="WorldOverworld.SupplyShop"]').click({ timeout: 20_000 });
    const shop = page.locator('[data-component="GameShop"]');
    await expect(shop).toBeVisible();
    console.log("supply shop", (await shop.textContent())?.slice(0, 300));
    await page.screenshot({ path: testInfo.outputPath(`gather-${KIT}-supply-shop.png`) });
    await shop.getByRole("button", { name: "Buy 1" }).click();
    await expect(page.getByText(/bought 1 × /u).first()).toBeVisible({ timeout: 20_000 });
    const bought = await meta();
    const boughtLines = (bought.gameActsPending as { lines: string[] }).lines;
    console.log("after buy", JSON.stringify(boughtLines.slice(-2)));
    expect(boughtLines.some((line) => line.startsWith("bought 1 × "))).toBe(true);
    await page.keyboard.press("Escape");
    // A day's paid shift (gather.ts worldTownWork): eight hours pass, the wage comes in coins, once a day.
    const work = page.locator('[data-component="WorldOverworld.Work"]');
    await expect(work).toBeVisible({ timeout: 20_000 });
    // nobody hires at night (06:00 to 17:00): start the shift in the morning
    const clock = bought.gameTime as { day: number; hour: number; minute: number };
    await request.patch(`/api/chats/${chatId}/metadata`, { data: { gameTime: { ...clock, hour: 9, minute: 0 } } });
    // The card names the pay, and the line afterwards says the same (Codex playtest 21).
    const pay = /Pays the party about (.+)$/u.exec((await work.locator("span").first().textContent())!)![1]!;
    const shiftFrom = String((bought.gameTime as { day: number; hour: number } | undefined)?.hour ?? "");
    await work.getByRole("button", { name: "Work a shift" }).click();
    await expect(page.getByText(/worked 8 hours in /u).first()).toBeVisible({ timeout: 20_000 });
    const worked = await meta();
    console.log(
      "after work",
      shiftFrom,
      JSON.stringify(worked.gameTime),
      JSON.stringify((worked.gameActsPending as { lines: string[] }).lines.slice(-1)),
    );
    expect((worked.gameJobsDone as string[]).some((id) => id.startsWith("work:"))).toBe(true);
    console.log("pay said", pay);
    expect((worked.gameActsPending as { lines: string[] }).lines.at(-1)).toContain(`for ${pay}`);
    await expect(work.getByRole("button", { name: "Work a shift" })).toBeDisabled({ timeout: 20_000 });
    // A night in town (loop panel r3: camp was refused in town and the shift till morning): rooms for the night,
    // paid in coins, eight hours of rest.
    {
      const lodging = page.locator('[data-component="WorldOverworld.Lodging"]');
      await expect(lodging).toBeVisible({ timeout: 20_000 });
      await lodging.getByRole("button", { name: "Take rooms" }).click();
      await expect(page.getByText(/took rooms for the night in /u).first()).toBeVisible({ timeout: 20_000 });
      const slept = await meta();
      console.log("after rooms", JSON.stringify((slept.gameActsPending as { lines: string[] }).lines.slice(-1)));
    }
    // Food bought while the party has gone without (the owner 2026-12-19: starving lasts until fed): eaten at once,
    // and the shortage is over.
    {
      const ow = (await request.get(`/api/game/${chatId}/overworld`).then((r) => r.json())) as {
        overworld: {
          supplyShop?: Array<{ supply: string; name: string; price: number }>;
          fares?: { family: Array<{ name: string; value: number }> };
        };
      };
      const food = ow.overworld.supplyShop?.find((good) => good.supply === "provisions");
      const big = [...(ow.overworld.fares?.family ?? [])].sort((a, b) => b.value - a.value)[0];
      if (food && big) {
        await request.post(`/api/game/inventory`, {
          data: { chatId, ops: [{ op: "add", name: big.name, count: 20 }] },
        });
        const before = (await meta()).gameSupplies as { short?: Record<string, number> };
        await request.patch(`/api/chats/${chatId}/metadata`, {
          data: { gameSupplies: { ...before, short: { ...(before.short ?? {}), provisions: 2 } } },
        });
        const ate = await request.post(`/api/game/${chatId}/overworld/act`, {
          data: { kind: "buy", item: food.name, count: 8 },
        });
        const said = (await ate.json()) as { line?: string };
        console.log("bought while starving", ate.status(), said.line);
        expect(ate.ok()).toBe(true);
        expect(said.line).toMatch(/ate \d+ at once/u);
        const after = (await meta()).gameSupplies as { short?: Record<string, number> };
        expect(after.short?.provisions ?? 0).toBe(0);
      } else console.log("no food for sale here; starving-buy step skipped");
    }
  } finally {
    await request.delete(`/api/chats/${chatId}`);
  }
});

test("a space station lets rooms, and the bunks aboard are free", async ({ request }) => {
  const parsed = parseWorldKit(WORLD_STARTER_KITS.find((each) => each.id === "space_opera")!);
  if (!parsed.ok) throw new Error("kit");
  const created = await request.post("/api/chats", { data: { name: "Station rooms", mode: "game", characterIds: [] } });
  const chatId = ((await created.json()) as { id: string }).id;
  try {
    await request.patch(`/api/chats/${chatId}/metadata`, {
      data: {
        gameId: `station-${chatId}`,
        // Bo gave notice fifteen days ago, Ana trusts the company with anything (loyalty, phase 9)
        gameSetupConfig: { genre: "space opera", partyCharacterIds: ["npc:ana", "npc:bo"] },
        gamePartyCharacterIds: ["npc:ana", "npc:bo"],
        gameCharacterCards: [{ name: "Ana" }, { name: "Bo" }],
        gameNpcs: ["Ana", "Bo"].map((name) => ({ id: `npc:${name.toLowerCase()}`, name, description: "", met: true })),
        gameLoyalty: { ana: { value: 90 }, bo: { value: 5, warned: 85 } },
        gameSessionStatus: "active",
        gameWorldKit: parsed.kit,
        gameWorld: {
          seed: 21,
          generatorVersion: WORLD_GENERATOR_VERSION,
          grounding: "expand",
          brief: {
            briefVersion: 1,
            premise: "A quiet season before trouble.",
            placeNames: parsed.kit.cultures.map((culture) => ({ culture: culture.id, names: NAMES })),
            peopleNames: [],
            groups: [],
            events: [],
          },
        },
        gameTime: { day: 100, hour: 20, minute: 0 },
      },
    });
    type Read = { overworld: { lodging?: { price: number; said: string }; supplyPurse?: { value: number } } };
    const read = async () => ((await (await request.get(`/api/game/${chatId}/overworld`)).json()) as Read).overworld;
    const before = await read();
    console.log("station", JSON.stringify(before.lodging), JSON.stringify(before.supplyPurse));
    expect(before.lodging!.price).toBeGreaterThan(0);
    const { metadata } = (await (await request.get(`/api/chats/${chatId}`)).json()) as { metadata: string | object };
    const company = (typeof metadata === "string" ? JSON.parse(metadata) : metadata) as {
      gamePartyCharacterIds: string[];
      gameCharacterCards: Array<{ name: string }>;
      gameActsPending: { lines: string[] };
    };
    console.log("company", JSON.stringify(company.gamePartyCharacterIds), company.gameActsPending.lines);
    expect(company.gamePartyCharacterIds).toEqual(["npc:ana"]);
    expect(company.gameCharacterCards.map((card) => card.name)).toEqual(["Ana"]);
    expect(company.gameActsPending.lines.join("\n")).toMatch(/personal matter[\s\S]*lost Bo/u);
    const act = async (data: object) => {
      const res = await request.post(`/api/game/${chatId}/overworld/act`, { data });
      const body = (await res.json()) as { line: string; rest?: string };
      console.log(res.status(), body.line, body.rest);
      return body;
    };
    expect((await act({ kind: "camp" })).line).toContain("rested aboard");
    expect((await read()).supplyPurse!.value).toBe(before.supplyPurse!.value);
    expect((await act({ kind: "camp", rooms: true })).line).toContain(`for ${before.lodging!.said}`);
    expect((await read()).supplyPurse!.value).toBe(before.supplyPurse!.value - before.lodging!.price);
  } finally {
    await request.delete(`/api/chats/${chatId}`);
  }
});

test("a town's special order takes a well made thing and pays for it", async ({ page, request }, testInfo) => {
  test.setTimeout(600_000);
  const parsed = parseWorldKit(WORLD_STARTER_KITS.find((each) => each.id === "high_fantasy")!);
  if (!parsed.ok) throw new Error("kit");
  const { kit } = parsed;
  const created = await request.post("/api/chats", { data: { name: "Special order", mode: "game", characterIds: [] } });
  const chatId = ((await created.json()) as { id: string }).id;
  try {
    const brief = {
      briefVersion: 1 as const,
      premise: "A quiet season before trouble.",
      placeNames: kit.cultures.map((culture) => ({ culture: culture.id, names: NAMES })),
      peopleNames: [],
      groups: [],
      events: [],
    };
    const day = 100;
    let order: ReturnType<typeof worldSpecialOrder> = null;
    let game!: GameWorld;
    for (let seed = 21; seed < 41 && !order; seed++) {
      const stored = { seed, generatorVersion: WORLD_GENERATOR_VERSION, grounding: "expand" as const, brief };
      game = { kit, ...stored, world: compileGameWorld({ kit, ...stored }) };
      await request.patch(`/api/chats/${chatId}/metadata`, {
        data: {
          gameId: `order-${chatId}`,
          gameSessionStatus: "active",
          gameIntroPresented: true,
          gameImageAutoGenerationEnabled: false,
          enableAgents: false,
          enableTools: false,
          gameWorldKit: kit,
          gameWorld: stored,
          gameTime: { day, hour: 9, minute: 0 },
        },
      });
      const read = await request.get(`/api/game/${chatId}/overworld`);
      const here = ((await read.json()) as { overworld: { here: string } }).overworld.here;
      order = here ? worldSpecialOrder(game, here, day) : null;
    }
    console.log("order", JSON.stringify(order), JSON.stringify(worldTownTaste(game, order!.town, day)));
    const read = async () =>
      (
        (await (await request.get(`/api/game/${chatId}/overworld`)).json()) as {
          overworld: { supplyPurse: { value: number } };
        }
      ).overworld;
    const bag = async () => {
      const { metadata } = (await (await request.get(`/api/chats/${chatId}`)).json()) as { metadata: string | object };
      const meta = (typeof metadata === "string" ? JSON.parse(metadata) : metadata) as {
        gameInventory: Array<{ name: string; quality?: string }>;
      };
      return meta.gameInventory;
    };
    const kept = await bag();
    const made = (id: string, quality: string) => ({
      id,
      name: order!.item,
      quantity: order!.count,
      quality,
      maker: "Ana",
    });
    const hold = (stacks: object[]) =>
      request.patch(`/api/chats/${chatId}/metadata`, { data: { gameInventory: [...kept, ...stacks] } });
    const handIn = () => request.post(`/api/game/${chatId}/overworld/act`, { data: { kind: "job", job: order!.id } });
    // a crude one is turned away
    await hold([made("crude", "crude")]);
    expect((await handIn()).status()).toBe(409);
    await hold([made("crude", "crude"), made("best", "masterwork")]);
    const before = (await read()).supplyPurse.value;

    await request.post(`/api/chats/${chatId}/messages`, { data: { role: "assistant", content: "The road waits." } });
    await openGame(page, chatId);
    await expect(page.locator("[data-overworld3d]")).toHaveAttribute("data-overworld3d", "ready", { timeout: 400_000 });
    await openPlaces(page);
    await page
      .locator('[data-component="GamePlaces"]')
      .getByRole("button")
      .filter({ hasText: /You are here|Nearest/ })
      .first()
      .click();
    const card = page.locator('[data-component="WorldOverworld.SpecialOrder"]');
    await expect(card).toContainText(order!.item, { timeout: 20_000 });
    await expect(card).toContainText(/Pays \d+/u);
    await expect(page.locator('[data-component="WorldOverworld.Taste"]')).toBeVisible();
    await card.scrollIntoViewIfNeeded();
    await page.screenshot({ path: testInfo.outputPath("special-order.png") });
    // a recipe to find: the tonic is refused until its recipe is held, and the shop sells one
    const tonic = () => request.post(`/api/game/${chatId}/overworld/act`, { data: { kind: "craft", recipe: "tonic" } });
    expect(((await (await tonic()).json()) as { error: string }).error).toContain("yet to find the recipe");
    await page.locator('[data-component="WorldOverworld.SupplyShop"]').click();
    const shop = page.locator('[data-component="GameShop"]');
    const goods = (await read()).supplyShop as Array<{ name: string; supply: string }>;
    const notes = goods.find((good) => good.supply === "recipe")!.name;
    await expect(shop).toContainText(notes);
    // food for a long walk is bought at once, with what it costs together and how long it lasts
    const food = goods.find((good) => good.supply === "provisions")!.name;
    await shop.locator("li button").filter({ hasText: food }).first().click();
    await shop.getByLabel(`How many ${food}`).fill("14");
    await expect(shop.getByRole("button", { name: "Buy 14" })).toBeVisible();
    await expect(shop).toContainText(/Feeds the party\s*\d+ days/u);
    await page.screenshot({ path: testInfo.outputPath("buy-many.png") });
    await page.keyboard.press("Escape");
    await openGamePage(page, "Camp and craft");
    await expect(page.getByText("more recipes to find", { exact: false })).toBeVisible();
    await page.screenshot({ path: testInfo.outputPath("recipes-to-find.png") });
    await page.keyboard.press("Escape");
    await page.keyboard.press("Escape");
    const buy = await request.post(`/api/game/${chatId}/overworld/act`, {
      data: { kind: "buy", item: notes, count: 1 },
    });
    console.log("recipe", buy.status(), await buy.text().then((text) => text.slice(0, 160)));
    if (buy.ok()) {
      const recipe = WORLD_RECIPE_BOOK.fantasy!.find((each) => `Recipe: ${each.output.item}` === notes)!.id;
      const made = await request.post(`/api/game/${chatId}/overworld/act`, { data: { kind: "craft", recipe } });
      expect(((await made.json()) as { error: string }).error).toContain("Not enough");
    }
    await card.getByRole("button", { name: "Hand in" }).click();
    await expect(page.getByText(/filled a special order/u).first()).toBeVisible({ timeout: 20_000 });
    expect((await bag()).filter((stack) => stack.name === order!.item).map((stack) => stack.quality)).toEqual([
      "crude",
    ]);
    expect((await read()).supplyPurse.value).toBeGreaterThan(before);
    expect((await handIn()).status()).toBe(409);
  } finally {
    await request.delete(`/api/chats/${chatId}`);
  }
});
