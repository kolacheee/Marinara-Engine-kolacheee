// ──────────────────────────────────────────────
// The message box's placeholder, one rule for every device
//
// Each mode starts its placeholder with the same words on every device ("Message @Wren", "Write your response").
// The send-key hint is added when a keyboard is there to press it (a computer, or a touch screen with a keyboard or
// trackpad), whatever the width or zoom: the modifier keys where Enter makes a new line, "Enter to send" where Enter
// sends, so each mode says which key sends (QC panel 7, p1-16, p4-07). Only "/ for commands" is left out where the box is
// too narrow for it, and a box too narrow even for the send keys keeps only the first words. The parts are joined
// with " · " in every mode (QC panel 6, p1-12).
// ──────────────────────────────────────────────

type Translate = (key: string, options?: Record<string, unknown>) => string;

export type ComposerPlaceholderInput = {
  mode: "conversation" | "roleplay";
  /** Who a Conversation message goes to ("@Wren", a group chat's name); empty when nobody. */
  names?: string;
  /** Enter does not send, and a keyboard is there: say which keys do. */
  sendHint: boolean;
  /** Enter sends, and a keyboard is there: say so. */
  enterSends?: boolean;
  /** ⌘ on Apple devices, Ctrl elsewhere. */
  mod: string;
  /** The box is too narrow for "/ for commands". */
  narrow: boolean;
  /** The box is too narrow for the send keys as well: only the first words are shown. */
  tight?: boolean;
};

export function composerPlaceholder(t: Translate, input: ComposerPlaceholderInput): string {
  const base =
    input.mode === "roleplay"
      ? t("chat.input.placeholder.roleplay")
      : input.names
        ? t("chat.input.placeholder.conversation", { names: input.names })
        : t("chat.input.placeholder.conversationNobody");
  if (input.tight) return base;
  if (input.sendHint) {
    return input.narrow
      ? t("chat.input.placeholder.withSendKey", { base, mod: input.mod })
      : t("chat.input.placeholder.withSendKeyAndCommands", { base, mod: input.mod });
  }
  if (input.enterSends) {
    return input.narrow
      ? t("chat.input.placeholder.withEnterKey", { base })
      : t("chat.input.placeholder.withEnterKeyAndCommands", { base });
  }
  return input.narrow ? base : t("chat.input.placeholder.withCommands", { base });
}
