// Chat settings on computers is laid out like phones and tablets (owner call 5, QC panel 7 p2-16, p5-08, p8-07, p8-12):
// - it opens on Quick (as the phone sheet opens on its Quick page), and a link to one section opens the whole list;
// - the All view carries the phone list's group headers (Model, People, Memory…), on computers as on phones;
// - every section says whether it changes this chat or every chat ("This chat" / "All chats").
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  chatSettingsOpeningView,
  chatSettingsSectionScope,
  chatSettingsShowsGroups,
} from "../../../packages/client/src/features/chat-settings/section-scope.js";

const en = JSON.parse(
  readFileSync(new URL("../../../packages/client/src/localization/locales/en.json", import.meta.url), "utf8"),
) as Record<string, string>;

// The scope table: app-wide Impersonate, mixed Agents and Regex, the rest this chat's.
assert.equal(chatSettingsSectionScope("impersonate"), "all");
for (const id of ["roleplay-agents", "game-agents", "conversation-agents", "roleplay-scoped-regex"])
  assert.equal(chatSettingsSectionScope(id), "both", `${id} mixes this chat's and every chat's settings`);
for (const id of ["connection", "advanced-parameters", "roleplay-persona", "roleplay-agent-activity", "chat-theme"])
  assert.equal(chatSettingsSectionScope(id), "chat", `${id} changes this chat only`);
assert.equal(chatSettingsSectionScope("control:x:trackers-control"), null, "chat controls carry no tag");
for (const key of ["thisChat", "allChats", "chatHelp", "allHelp", "bothHelp", "listNote"])
  assert.ok(en[`chat.settings.scope.${key}`], `chat.settings.scope.${key} is in en.json`);
// The last group is not called "This chat" any more: the tag uses those words.
assert.notEqual(en["chat.settings.groups.thisChat"], "This chat");

// Group headers: computers' All view and the phone list; not Quick, not Edit, not the phone's Edit (view "off").
const groups = (mobileView: "off" | "quick" | "all" | "page" | null, quickView = false, editing = false) =>
  chatSettingsShowsGroups({ mobileView, desktop: mobileView === null, quickView, editing });
assert.equal(groups(null), true, "computers' All view shows the groups");
assert.equal(groups(null, true), false, "computers' Quick view shows the pinned sections only");
assert.equal(groups(null, false, true), false, "Edit lists the arrangement without groups");
assert.equal(groups("all"), true);
assert.equal(groups("off"), false);

// Computers open on Quick; a link to one section opens All.
assert.equal(chatSettingsOpeningView(undefined), "quick");
assert.equal(chatSettingsOpeningView("autonomous"), "all");

console.log("chat settings scope and groups regression passed");
