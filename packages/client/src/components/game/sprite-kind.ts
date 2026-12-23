// `combatant.sprite` is populated either from a real avatar URL (player party,
// from the character sheet's `avatarUrl`) or from the encounter LLM, which is
// instructed to emit "emoji or brief visual description" (see
// `packages/server/src/services/game/combat-encounter-prompts.ts`). Treat the field as a
// shape-tagged value so the renderer picks `<img>`, an emoji glyph, or the
// initials fallback instead of stuffing free text into `<img src>`.
export type SpriteKind = { kind: "url"; value: string } | { kind: "emoji"; value: string } | { kind: "none" };

export function resolveSpriteKind(sprite: string | null | undefined): SpriteKind {
  if (!sprite) return { kind: "none" };
  const trimmed = sprite.trim();
  if (!trimmed) return { kind: "none" };
  if (/^(https?:|\/|data:|blob:)/i.test(trimmed)) return { kind: "url", value: trimmed };
  // Emoji / single glyph: short strings (≤12 chars to allow ZWJ sequences and
  // skin-tone modifiers) that contain at least one Extended_Pictographic codepoint.
  if (trimmed.length <= 12 && /\p{Extended_Pictographic}/u.test(trimmed)) {
    return { kind: "emoji", value: trimmed };
  }
  return { kind: "none" };
}
