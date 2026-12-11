// ──────────────────────────────────────────────
// "Regenerate with guidance" on a message (QC panel 7 owner call 7)
//
// One action in every chat mode's message menu and hold sheet: it regenerates the reply with the text in the
// message box as a one-time direction, whether or not "Guide swipes and regenerations with the message box" is on.
// The message menus sit many components below the chat, so they ask through an event and the chat (ChatArea)
// runs its own regenerate with the guidance forced on.
// ──────────────────────────────────────────────

export const GUIDED_REGENERATE_EVENT = "marinara:regenerate-guided";

export type GuidedRegenerateDetail = { messageId: string };

/** Ask the open chat to regenerate this message with the message box's text as its direction. */
export function requestGuidedRegenerate(messageId: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<GuidedRegenerateDetail>(GUIDED_REGENERATE_EVENT, { detail: { messageId } }));
}

/**
 * Whether a regenerate uses the message box's text as guidance: always for "Regenerate with guidance" (forced),
 * otherwise only with the setting on; never with an empty box, and never for a regenerate asked to be unguided.
 */
export function regenerateUsesGuidance(input: {
  text: string;
  settingOn: boolean;
  forced?: boolean;
  unguided?: boolean;
}): boolean {
  if (input.unguided) return false;
  if (!input.text.trim()) return false;
  return input.forced === true || input.settingOn;
}
