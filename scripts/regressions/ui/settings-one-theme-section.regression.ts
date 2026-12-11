import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Everything about the look sits in one Theme section in Settings › Appearance (owner's call on the QC panel 7 board):
// Color scheme, Visual style, CSS themes and Chat widget style, in that order. CSS themes and Chat widget style keep
// their own anchors inside Theme, so search and links still land on them, and a phone opens the Theme page for them.

const { OVERHAUL_SETTINGS_TABS, OVERHAUL_NESTED_SECTIONS, overhaulSettingsPageSection, overhaulSettingsTabFor } =
  await import("../../../packages/client/src/components/overhaul/settings-tabs.js");

const appearance = OVERHAUL_SETTINGS_TABS.find((tab) => tab.id === "appearance")!;
for (const [nested, parent] of Object.entries(OVERHAUL_NESTED_SECTIONS)) {
  assert.equal(parent, "app-style");
  assert.ok(appearance.sections.includes(nested as never), `${nested} stays on the Appearance tab`);
  assert.equal(overhaulSettingsTabFor(nested), "appearance", `${nested} still opens the Appearance tab`);
  assert.equal(overhaulSettingsPageSection(nested as never), "app-style", `a phone opens Theme for ${nested}`);
}
assert.equal(overhaulSettingsPageSection("text-scale"), "text-scale");
// Theme first, then the two parts drawn inside it.
assert.deepEqual(appearance.sections.slice(0, 3), ["app-style", "theme-library", "chat-widgets"]);

// In the Theme section's markup: Color scheme, then Visual style, then CSS themes, then the chat widget style.
const panel = readFileSync(
  new URL("../../../packages/client/src/components/panels/SettingsPanel.tsx", import.meta.url),
  "utf8",
);
const themeStart = panel.indexOf('{...getSettingsSectionAnchorProps("app-style")}');
const order = [
  'getSettingsControlAnchorId("theme-mode")',
  'getSettingsControlAnchorId("visual-theme")',
  "{afterTheme}",
  '{...getSettingsSectionAnchorProps("chat-widgets")}',
  'getSettingsControlAnchorId("overhaul-layout")',
].map((needle) => panel.indexOf(needle, themeStart));
assert.ok(themeStart > 0 && order.every((at) => at > themeStart), "every part is inside Theme");
assert.deepEqual([...order].sort((a, b) => a - b), order, "Color scheme, Visual style, CSS themes, Chat widget style");
const fontsAt = panel.indexOf('{...getSettingsSectionAnchorProps("text-scale")}', themeStart);
assert.ok(order.at(-1)! < fontsAt, "the Theme section closes before Fonts & text size");
// CSS themes never renders on its own in the new layout: always inside Theme.
assert.match(panel, /if \(id === "theme-library"\) continue;/);

console.log("settings-one-theme-section: ok");
