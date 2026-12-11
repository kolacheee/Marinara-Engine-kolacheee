// ──────────────────────────────────────────────
// Chat settings: which sections change this chat only and which change every chat (owner call 5, QC panel 7
// p8-12). Each section's header (and its row on phones and tablets) carries a small "This chat" or "All chats" tag.
// ──────────────────────────────────────────────

/** "chat": only this chat. "all": every chat. "both": this chat's choices plus settings that reach every chat. */
export type ChatSettingsSectionScope = "chat" | "all" | "both";

/** Sections whose every setting is app-wide (Impersonate's result, prompt and model are kept for all chats). */
const ALL_CHATS = new Set(["impersonate"]);

/**
 * Sections that mix the two: Agents picks this chat's agents, but an agent card's settings are the agent's own and
 * follow it into every chat; Regex scripts switch a character's scripts on or off wherever that character plays.
 */
const MIXED_SUFFIXES = ["-agents", "-scoped-regex"];

export function chatSettingsSectionScope(id: string | null | undefined): ChatSettingsSectionScope | null {
  if (!id || id.startsWith("control:")) return null;
  if (ALL_CHATS.has(id)) return "all";
  if (MIXED_SUFFIXES.some((suffix) => id.endsWith(suffix))) return "both";
  return "chat";
}

/**
 * Whether the list shows its group headers (Model, People, Memory…): the phone and tablet All settings list, and the
 * All view on computers (not Quick, not Edit, whose list is the arrangement being edited).
 */
export function chatSettingsShowsGroups({
  mobileView,
  desktop,
  quickView,
  editing,
}: {
  /** Phones and tablets upright: the sheet's view ("off" in Edit), else null. */
  mobileView: "off" | "quick" | "all" | "page" | null;
  desktop: boolean;
  quickView: boolean;
  editing: boolean;
}): boolean {
  if (mobileView !== null) return mobileView !== "off";
  return desktop && !quickView && !editing;
}

/** The view Chat settings opens on, on computers: Quick, like the phone sheet; a link to one section shows All. */
export function chatSettingsOpeningView(initialSection: string | null | undefined): "quick" | "all" {
  return initialSection ? "all" : "quick";
}
