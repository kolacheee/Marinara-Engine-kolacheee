import { expect, type Locator, type Page } from "@playwright/test";

// Getting about the Game Mode screen: the menu and its pages, the Act box and the Places window.

/** A button of the bar at the bottom (the party's), or of the story window while that is open. */
function hint(page: Page, name: string) {
  return page.locator(".gm-hints, .gm-story").getByRole("button", { name, exact: true }).first();
}

/** Opens the game menu, on its first page, and returns it. */
export async function openMainMenu(page: Page): Promise<Locator> {
  const menu = page.locator('[data-component="GameMenu"]');
  if (!(await menu.isVisible())) {
    // the bar gives way to the story's window while that is open
    const open = page.locator(".gm-hints").getByRole("button", { name: "Menu", exact: true });
    await expect(open.or(page.locator(".gm-story")).first()).toBeVisible({ timeout: 40_000 });
    if (await open.isVisible()) await open.click();
    else await page.keyboard.press("Escape");
  }
  await expect(menu).toBeVisible();
  return menu;
}

/** Opens a page of the game menu ("Journal", "Company") and returns the menu. */
export async function openGamePage(page: Page, name: string): Promise<Locator> {
  const menu = await openMainMenu(page);
  await menu.getByRole("button", { name, exact: true }).first().click();
  return menu;
}

export async function openGameJournal(page: Page) {
  await openGamePage(page, "Journal");
}

/** Opens the Act box and returns where the player types. */
export async function openAct(page: Page): Promise<Locator> {
  const input = page.getByPlaceholder("What do you do?", { exact: true });
  if (!(await input.isVisible())) {
    const act = hint(page, "Act");
    await expect(act).toBeVisible({ timeout: 40_000 });
    await act.click();
  }
  await expect(input).toBeVisible();
  return input;
}

/** Says or does something: types it into the Act box and sends the turn. */
export async function takeGameTurn(page: Page, said: string) {
  await (await openAct(page)).fill(said);
  await page.getByRole("button", { name: "Send game turn", exact: true }).click();
}

/** Opens the Places window (or the town's Fast travel) and returns it. */
export async function openPlaces(page: Page): Promise<Locator> {
  const button = hint(page, "Places");
  if (!(await button.isVisible())) await page.keyboard.press("h");
  await button.click();
  const places = page.locator('[data-component="GamePlaces"]');
  await expect(places).toBeVisible();
  return places;
}
