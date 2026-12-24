// Dev chat (fork, development builds only): F1 on the 3D Overworld takes the frame before the window opens, keys
// stay out of the game while it is open, marks + note are saved into DEVNOTES_DIR (.devnotes/) with the game state,
// Esc lets the game go on, and playtesting agents save the same note through window.__devchat.file().
// Run with DEVNOTES_DIR set (the dev server writes there). Needs WebGL (SwiftShader works).
import { mkdirSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";
import { WORLD_GENERATOR_VERSION, WORLD_STARTER_KITS, parseWorldKit } from "@marinara-engine/shared";
import { openGame } from "./game-ruleset-fight-fixture.js";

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

const DIR = process.env.DEVNOTES_DIR ?? "";
type Note = {
  id: string;
  status: string;
  by: string;
  note: string;
  screenshot: string;
  marks: unknown[];
  state: Record<string, unknown>;
};
const notes = (): Note[] =>
  (mkdirSync(DIR, { recursive: true }), readdirSync(DIR))
    .filter((name) => name.endsWith(".json"))
    .sort()
    .map((name) => JSON.parse(readFileSync(join(DIR, name), "utf8")) as Note);

test("F1 dev chat on the 3D Overworld saves a note with its frame and state", async ({ page, request }, testInfo) => {
  test.skip(!DIR, "set DEVNOTES_DIR");
  test.setTimeout(600_000);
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
  const created = await request.post("/api/chats", { data: { name: "Dev chat", mode: "game", characterIds: [] } });
  const chatId = ((await created.json()) as { id: string }).id;
  await request.patch(`/api/chats/${chatId}/metadata`, {
    data: {
      gameId: `devchat-${chatId}`,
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
  await page.addInitScript(() => localStorage.setItem("marinara.overworld3d", "1"));
  await page.setViewportSize({ width: 1280, height: 800 });
  await openGame(page, chatId);
  const map = page.locator("[data-overworld3d]");
  await expect(map).toHaveAttribute("data-overworld3d", "ready", { timeout: 400_000 });
  await page.waitForTimeout(1500);
  const before = notes().length;

  // F1: the frame first, then the window (not in the frame)
  await page.locator("[data-overworld3d] canvas").last().focus();
  const t0 = Date.now();
  await page.keyboard.press("F1");
  const dialog = page.getByRole("dialog", { name: "Dev chat" });
  await expect(dialog).toBeVisible({ timeout: 30_000 });
  console.log("F1 -> window", Date.now() - t0, "ms");
  await expect(dialog.getByRole("textbox")).toBeFocused();
  await page.waitForTimeout(300);
  await page.screenshot({ path: testInfo.outputPath("devchat-1-open.png") });

  // keys typed here stay out of the game: the party does not move and the text box gets them
  const partyAt = () =>
    page.evaluate(() => (window as unknown as { __ow3dScene?: { partyAt(): number[] } }).__ow3dScene?.partyAt());
  const p0 = await partyAt();
  for (const key of ["d", "d", "w", "s"]) {
    await page.keyboard.down(key);
    await page.waitForTimeout(400);
    await page.keyboard.up(key);
  }
  expect(await partyAt()).toEqual(p0);
  await dialog.getByRole("textbox").fill("");

  // a box on the shot
  await dialog.getByTitle("Mark the problem").click();
  const area = page.locator(".cursor-crosshair");
  await expect(area).toBeVisible();
  const box = (await area.boundingBox())!;
  await page.mouse.move(box.x + box.width * 0.42, box.y + box.height * 0.38);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.58, box.y + box.height * 0.55, { steps: 6 });
  await page.mouse.up();
  await page.screenshot({ path: testInfo.outputPath("devchat-2-marking.png") });
  await page.getByRole("button", { name: "Done" }).click();
  await dialog.getByRole("textbox").fill("The town in the box looks squashed (dev chat e2e)");
  await page.screenshot({ path: testInfo.outputPath("devchat-3-note.png") });
  await page.keyboard.press("Enter");
  await expect(dialog).toBeHidden({ timeout: 30_000 });

  const saved = notes();
  expect(saved.length).toBe(before + 1);
  const note = saved.at(-1)!;
  console.log("capture took", JSON.stringify((note as unknown as { capture: unknown }).capture));
  console.log("saved", JSON.stringify({ ...note, state: Object.keys(note.state) }, null, 1).slice(0, 1500));
  expect(note.status).toBe("new");
  expect(note.by).toBe("player");
  expect(note.marks).toHaveLength(1);
  expect(note.state.chatId).toBe(chatId);
  expect(note.state.views).toContain("WorldOverworld");
  expect((note.state.scene as { target: number[] }).target).toHaveLength(2);
  expect((note.state.world as { seed: number }).seed).toBe(21);
  expect(readFileSync(join(DIR, `${note.id}.png`)).length).toBeGreaterThan(10_000);
  expect(readFileSync(join(DIR, `${note.id}.raw.png`)).length).toBeGreaterThan(10_000);

  // Esc and the game goes on: the map walks again
  const t1 = Date.now();
  await page.keyboard.press("F1");
  await expect(dialog).toBeVisible({ timeout: 30_000 });
  console.log("second F1 -> window", Date.now() - t1, "ms");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  expect(notes().length).toBe(before + 1);

  // a playtesting agent: the same note, no window
  const filed = await page.evaluate(() =>
    (
      window as unknown as { __devchat: { file(note: Record<string, unknown>): Promise<{ json: string }> } }
    ).__devchat.file({
      note: "Agent: river edge flickers here",
      by: "agent:panel-1",
      marks: [{ kind: "arrow", x1: 100, y1: 100, x2: 400, y2: 300 }],
    }),
  );
  const agentNote = JSON.parse(readFileSync(filed.json, "utf8")) as Note;
  expect(agentNote.by).toBe("agent:panel-1");
  expect(agentNote.state.chatId).toBe(chatId);
  await page.waitForTimeout(300);
  await page.screenshot({ path: testInfo.outputPath("devchat-4-after.png") });
});
