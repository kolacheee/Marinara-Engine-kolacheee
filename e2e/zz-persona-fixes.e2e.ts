import { expect, test, type Page } from "@playwright/test";
import { readFileSync } from "node:fs";
import { isolateSyncedUISettings, seedUIState } from "./ui-state-fixture.js";

// Two things a persona could not do after the editors were redesigned: drop its picture, and keep
// every card field when it is made from a character. The whole path runs in the app, on its own server.
const APP_VERSION = (
  JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as { version: string }
).version;

async function prepare(page: Page) {
  await isolateSyncedUISettings(page);
  await seedUIState(page, { hasCompletedOnboarding: true, sidebarOpen: false, rightPanelOpen: false });
  await page.addInitScript((version) => localStorage.setItem("marinara:whats-new:seen-version", version), APP_VERSION);
  await page.goto("/");
}

async function open(page: Page, owner: "character" | "persona", id: string) {
  await page.evaluate(
    async ({ owner, id }) => {
      const { useUIStore } = await import("/src/stores/ui.store.ts" as string);
      if (owner === "character") useUIStore.getState().openCharacterDetail(id);
      else useUIStore.getState().openPersonaDetail(id);
    },
    { owner, id },
  );
  return page.locator(".mari-editor-shell");
}

/** A plain 64 by 64 picture, drawn by the page. */
const picture = (page: Page) =>
  page.evaluate(() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 64;
    const draw = canvas.getContext("2d")!;
    draw.fillStyle = "#4a7";
    draw.fillRect(0, 0, 64, 64);
    return canvas.toDataURL("image/png");
  });

test("a persona's picture can be removed, and stays gone", async ({ page }, testInfo) => {
  await prepare(page);
  const made = await page.request.post("/api/characters/personas", { data: { name: "Picture Persona" } });
  expect(made.ok(), await made.text()).toBeTruthy();
  const { id } = (await made.json()) as { id: string };
  const sent = await page.request.post(`/api/characters/personas/${id}/avatar`, {
    data: { avatar: await picture(page), filename: "picture.png" },
  });
  expect(sent.ok(), await sent.text()).toBeTruthy();
  const stored = async () =>
    ((await (await page.request.get(`/api/characters/personas/${id}`)).json()) as { avatarPath: string | null })
      .avatarPath;
  expect(await stored()).toBeTruthy();

  const editor = await open(page, "persona", id);
  const remove = editor.getByTitle("Remove avatar", { exact: true });
  await remove.click();
  const dialog = page.getByRole("dialog").filter({ hasText: "without deleting the persona" });
  await expect(dialog).toContainText("Picture Persona");
  await page.screenshot({ path: testInfo.outputPath("remove-picture-question.png") });

  // Saying no keeps it.
  await dialog.getByRole("button", { name: "Cancel", exact: true }).click();
  await expect(dialog).toBeHidden();
  expect(await stored()).toBeTruthy();

  await remove.click();
  await dialog.getByRole("button", { name: "Remove", exact: true }).click();
  await expect.poll(stored).toBeNull();
  await expect(remove).toBeHidden();
  await page.screenshot({ path: testInfo.outputPath("remove-picture-done.png") });
});

test("a persona made from a character keeps its card fields", async ({ page }) => {
  await prepare(page);
  const name = `Card ${Date.now()}`;
  const card = { description: "Tall.", personality: "Wry.", scenario: "A harbour.", mes_example: "Ahoy." };
  const made = await page.request.post("/api/characters", {
    data: { data: { name, ...card, extensions: { backstory: "Born at sea.", appearance: "Red coat." } } },
  });
  expect(made.ok(), await made.text()).toBeTruthy();
  const { id } = (await made.json()) as { id: string };
  const editor = await open(page, "character", id);
  await editor.getByRole("button", { name: "More", exact: true }).click();
  await page.getByRole("button", { name: "Import character as persona", exact: true }).click();
  const persona = async () =>
    ((await (await page.request.get("/api/characters/personas/list")).json()) as Record<string, unknown>[]).find(
      (entry) => String(entry.name).includes(name),
    );
  await expect.poll(persona).toBeTruthy();
  expect(await persona()).toMatchObject({ ...card, backstory: "Born at sea.", appearance: "Red coat." });
});
