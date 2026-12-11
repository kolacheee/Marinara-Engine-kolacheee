// QC panel 7 owner calls 7 and 10: one message action order in every chat mode and on every device, "Regenerate with
// guidance" and Impersonate in Conversation, and the Trackers button beside Chat settings as the one Tracker panel
// switch in the new layout.
// regression-layout: source-path the action order is the order of JSX in each menu, so that text is what is checked.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { regenerateUsesGuidance } from "../../../packages/client/src/lib/guided-regenerate.ts";
import { matchSlashCommand } from "../../../packages/client/src/lib/slash-commands.ts";
import { MESSAGE_ACTION_ORDER } from "../../../packages/client/src/components/overhaul/message-buttons.ts";

const root = new URL("../../../", import.meta.url);
const client = (path: string) => readFileSync(new URL(`packages/client/src/${path}`, root), "utf8");
const between = (text: string, start: string, end: string) => {
  const from = text.indexOf(start);
  assert.ok(from >= 0, `missing ${start}`);
  const to = text.indexOf(end, from + start.length);
  assert.ok(to > from, `missing ${end} after ${start}`);
  return text.slice(from, to);
};

/** Each marker names one action; they must appear in the shared order (MESSAGE_ACTION_ORDER). */
function assertOrder(where: string, block: string, markers: Array<[(typeof MESSAGE_ACTION_ORDER)[number], string]>) {
  let last = -1;
  let lastRank = -1;
  for (const [action, marker] of markers) {
    const at = block.indexOf(marker, last + 1);
    assert.ok(at > last, `${where}: ${action} (${marker}) comes after the action before it`);
    const rank = MESSAGE_ACTION_ORDER.indexOf(action);
    assert.ok(rank >= lastRank, `${where}: the checked list itself follows MESSAGE_ACTION_ORDER at ${action}`);
    last = at;
    lastRank = rank;
  }
}

// The shared order starts with the hold sheet's big buttons and ends with Delete, mode extras just before it.
assert.deepEqual(MESSAGE_ACTION_ORDER.slice(0, 5), ["regenerate", "edit", "copy", "branch", "swipes"]);
assert.deepEqual(MESSAGE_ACTION_ORDER.slice(-2), ["mode-extras", "delete"]);

// ── Phone and tablet hold sheet: Regenerate, Edit, Copy, Branch, then the swipes and the list ──
const sheet = client("components/overhaul/MobileMessageSheet.tsx");
assertOrder("hold sheet", between(sheet, '<div className="ovm-sheet__quick">', "ovm-sheet__more"), [
  ["regenerate", 'localize("Regenerate")'],
  ["edit", 'localize("Edit")'],
  ["copy", 'localize("Copy")'],
  ["branch", 'localize("Branch")'],
  ["swipes", 'localize("Swipes")'],
]);

// ── Roleplay (and Visual novel, narrator-free replies): ⋯ menu and hold-sheet list ──
const rp = between(
  client("components/chat/ChatMessage.tsx"),
  "const rpActionsRowWithout = (onMessage",
  "const rpOnSheet = buttonsWhere(",
);
assertOrder("Roleplay ⋯ menu", rp, [
  ["regenerate", "<GuidedRegenerateActionBtn"],
  ["edit", "noodlepostcard.edit"],
  ["copy", "batch.copy"],
  ["branch", "branchFromHere"],
  ["speak", "speakAction"],
  ["translate", "chatmessage.translate"],
  ["regenerate-with-guidance", "<RegenerateWithGuidanceButton"],
  ["continue", "chatmessage.continue"],
  ["marks", "<MessageMarksAction"],
  ["hide", "<HideFromAIAction"],
  ["peek", "peekPrompt"],
  ["stored-guidance", "storedGuidance"],
  ["thinking", "openThinking"],
  ["mode-extras", "showOriginalBeforeRewrite"],
  ["mode-extras", "<ConversationStartAction"],
  ["mode-extras", "cloneFromHere"],
  ["delete", "batch.delete"],
]);

// ── Conversation: ⋯ menu and hold-sheet list; Reply and reactions are its extras, before Delete ──
const convo = client("components/chat/ConversationMessageActions.tsx");
const convoMenuMarkers: Array<[(typeof MESSAGE_ACTION_ORDER)[number], string]> = [
  ["regenerate", "regenerateAction"],
  ["edit", "noodlepostcard.edit"],
  ["copy", "batch.copy"],
  ["branch", "branchFromHere"],
  ["speak", "speakAction"],
  ["translate", "translateAction"],
  ["regenerate-with-guidance", "guidedAction"],
  ["continue", "continueAction"],
  ["marks", "<MessageMarksAction"],
  ["hide", "hideFromAi"],
  ["peek", "peekPrompt"],
  ["stored-guidance", "storedGuidance"],
  ["thinking", "onShowThinking"],
  ["mode-extras", "<ReplyToMessageButton"],
  ["mode-extras", "<ReactionAddButton"],
  ["delete", "batch.delete"],
];
assertOrder(
  "Conversation ⋯ menu",
  between(convo, '<div className="mari-message-actions" onClickCapture', "</FooterPopover>"),
  convoMenuMarkers,
);
assertOrder("Conversation hold sheet", between(convo, "        more={", "      />\n    );\n  }"), [
  ["speak", "{speakAction}"],
  ["translate", "chatmessage.translate"],
  ["regenerate-with-guidance", "{guidedAction}"],
  ["continue", "{continueAction}"],
  ["marks", "<MessageMarksAction"],
  ["hide", "hideFromAi"],
  ["peek", "peekPrompt"],
  ["stored-guidance", "storedGuidance"],
  ["thinking", "onShowThinking"],
  ["mode-extras", "<ReplyToMessageButton"],
  ["delete", "batch.delete"],
]);
// The hover bar: the shared buttons, then Reply, then Delete and ⋯.
assertOrder("Conversation hover bar", between(convo, 'className={cn("ov-cvh"', "{moreAnchor && marksOpen"), [
  ["edit", "noodlepostcard.edit"],
  ["copy", "batch.copy"],
  ["branch", "branchFromHere"],
  ["marks", "<MessageMarksAction"],
  ["hide", "hideFromAi"],
  ["mode-extras", "<ReplyToMessageButton"],
  ["delete", "batch.delete"],
]);

// ── Game log lines and Professor Mari's replies ──
const game = client("components/game/GameNarration.tsx");
for (const block of game.split("{/* The order every chat mode shares").slice(1)) {
  assertOrder("Game log line", block.slice(0, 400), [
    ["edit", "{editButtons}"],
    ["copy", "{copyButton}"],
    ["branch", "{branchButton}"],
    ["translate", "{translateButton}"],
    ["peek", "{peekPromptButton}"],
    ["delete", "{deleteButton}"],
  ]);
}
assert.equal(game.split("{/* The order every chat mode shares").length, 3, "both Game log layouts share the order");
assertOrder(
  "Professor Mari reply",
  between(client("components/chat/mari/CompactMariMessage.tsx"), "function MariReplyActions", "\n}\n"),
  [
    ["regenerate", "chatmessage.regenerate"],
    ["copy", "copyLabel}"],
    ["delete", "batch.delete"],
  ],
);

// ── Regenerate with guidance: the box's text, whatever the setting, never an empty box ──
assert.equal(regenerateUsesGuidance({ text: "make her laugh", settingOn: false, forced: true }), true);
assert.equal(regenerateUsesGuidance({ text: "   ", settingOn: true, forced: true }), false);
assert.equal(
  regenerateUsesGuidance({ text: "make her laugh", settingOn: false }),
  false,
  "plain Regenerate: setting off",
);
assert.equal(regenerateUsesGuidance({ text: "make her laugh", settingOn: true }), true, "plain Regenerate: setting on");
assert.equal(regenerateUsesGuidance({ text: "x", settingOn: true, forced: true, unguided: true }), false);
const chatArea = client("components/chat/ChatArea.tsx");
assert.match(chatArea, /addEventListener\(GUIDED_REGENERATE_EVENT/u, "the chat answers Regenerate with guidance");
assert.match(chatArea, /options\?\.guided && !currentInput\.trim\(\)[\s\S]{0,200}regenerateWithGuidance\.needsText/u);

// ── Impersonate in Conversation: the Quick reply's command and /impersonate are available there ──
for (const command of ["/impersonate_post wave", "/impersonate wave", "/imp"])
  assert.ok(matchSlashCommand(command, { mode: "conversation" }), `${command} runs in Conversation`);
const convoInput = client("components/chat/ConversationInput.tsx");
assert.doesNotMatch(convoInput, /CONVERSATION_HIDDEN_SLASH_COMMANDS/u, "Conversation no longer hides /impersonate");
assert.match(
  convoInput,
  /if \(showQuickReplyImpersonate\) \{[\s\S]*?id: "impersonate"/u,
  "Conversation Quick replies list Impersonate",
);
assert.doesNotMatch(
  readFileSync(new URL("packages/server/src/routes/generate.routes.ts", root), "utf8"),
  /Impersonate is not available in Conversation mode/u,
);

// ── Trackers button: beside Chat settings on computers and phones; the Quick switch and new-layout dice are gone ──
const desktopBar = client("components/overhaul/OverhaulTopBar.tsx");
assert.match(
  desktopBar,
  /<TopBarChatSettingsButton\s+chat=\{activeChat\}[\s\S]{0,1200}trackersButtonShown\(activeChat\)[\s\S]{0,120}<TrackersButton/u,
);
const phoneBar = client("components/overhaul/MobileTopBar.tsx");
assert.match(
  phoneBar,
  /data-window-opener=\{CHAT_SETTINGS_WINDOW_ID\}[\s\S]{0,400}<TrackersButton chatId=\{activeChat\.id\} touch/u,
);
const trackers = client("components/overhaul/TrackersButton.tsx");
assert.match(trackers, /if \(chat\?\.mode !== "roleplay"\) return false;/u, "Trackers only where the panel exists");
assert.match(trackers, /setChatTrackerPanelShown\(chatId, !shown\)/u);
const drawer = client("features/chat-settings/ChatSettingsDrawer.tsx");
assert.doesNotMatch(between(drawer, "const quickSwitches: MobileQuickSwitch[] = [", "];"), /id: "trackers"/u);
assert.match(drawer, /const trackerPanelButton =\s+trackerPanelToggleAvailable && !overhaulActive \?/u);
console.log("One message action order everywhere; guided regenerate and Impersonate in Conversation; Trackers button.");
