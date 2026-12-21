import { expect, test, type Route } from "@playwright/test";
import { seedUIState } from "./ui-state-fixture.js";

/**
 * What's New records its release as it opens, while the app is still taking the server's saved settings. That copy
 * still held the last release's mark, overwrote the new one and was never told: the window came back on every load
 * (fork Codex playtest 15, F04). The mark must reach the server so a reload stays quiet.
 */
test("What's New stays closed after a reload once it has been seen", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  // The server's copy: newer than this browser's, from before this release.
  let saved = JSON.stringify({
    browserKeys: { "marinara:whats-new:seen-version": "0.0.1" },
    __updatedAt: Date.now() + 60_000,
  });
  await page.route(/\/api\/app-settings\/ui$/, async (route: Route) => {
    if (route.request().method() === "PUT") {
      saved = (route.request().postDataJSON() as { value: string }).value;
      return route.fulfill({ json: { ok: true } });
    }
    return route.fulfill({ json: { value: saved } });
  });
  await page.route(/\/api\/app-settings\/mari-season-[a-z]+$/, (route) => route.fulfill({ json: { value: "" } }));
  await seedUIState(page, { hasCompletedOnboarding: true, rightPanelOpen: false, sidebarOpen: false });
  // This browser saw the last release and has agreed with the server before (first load only).
  await page.addInitScript(() => {
    if (sessionStorage.getItem("seeded")) return;
    sessionStorage.setItem("seeded", "1");
    localStorage.setItem("marinara:whats-new:seen-version", "0.0.1");
    localStorage.setItem("marinara:shared-browser-keys:merged", "1");
    localStorage.setItem("marinara-engine-ui-updated-at", String(Date.now() - 60_000));
  });

  await page.goto("/");
  const dialog = page.getByRole("dialog", { name: /What's New|updated/i });
  await expect(dialog).toBeVisible({ timeout: 30_000 });
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  // The mark reached the server.
  await expect
    .poll(
      () =>
        (JSON.parse(saved) as { browserKeys?: Record<string, string> }).browserKeys?.[
          "marinara:whats-new:seen-version"
        ],
      {
        timeout: 15_000,
      },
    )
    .not.toBe("0.0.1");

  await page.reload();
  await page.waitForTimeout(5_000);
  await expect(dialog).toHaveCount(0);
});
