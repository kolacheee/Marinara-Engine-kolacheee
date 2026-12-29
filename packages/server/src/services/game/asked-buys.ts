// What the player said they pay on a roll, put on the check the reply asks for. The Game Master told an aspect being
// invoked and left it out of the check, so nothing was paid and nothing was gained (Sonnet Fate playtest, 2026-12-29).
import { createSkillCheckTagRegex, type RulesetDefinition } from "@marinara-engine/shared";

const PAYS = "(?:spend|use|burn|pay|invoke|call on|push)";
const named = (text: string, word: string) => new RegExp(`(?<!\\p{L})${word}`, "iu").test(text);

/** The purchase the player's words ask for, by its id: every longer word of its name, and that it is being paid. */
export function askedBuy({ resolution }: RulesetDefinition, said: string): string | null {
  const buy = resolution.buys?.find(({ label }) => {
    const words = label.match(/\p{L}{4,}/gu) ?? [];
    if (!words.length || !words.every((word) => named(said, word))) return false;
    return (
      words.length > 1 || new RegExp(`(?<!\\p{L})${PAYS}(?:\\s+\\S+){0,4}\\s+${words[0]}(?!\\p{L})`, "iu").test(said)
    );
  });
  return buy?.id ?? null;
}

/** The reply with it on the first check of the player's own that isn't rolled yet and names no purchase. */
export function withAskedBuy(content: string, definition: RulesetDefinition, said: string, player: string): string {
  const buy = askedBuy(definition, said);
  if (!buy) return content;
  const own = player.trim().toLowerCase();
  let done = false;
  return content.replace(createSkillCheckTagRegex(), (tag: string) => {
    if (done || /\s(?:buy|total|result|rolls)\s*=/iu.test(tag)) return tag;
    const who = /\swho\s*=\s*"([^"]*)"/iu.exec(tag)?.[1]?.trim().toLowerCase();
    if (who && who !== own && who !== "player" && !own.startsWith(`${who} `)) return tag;
    done = true;
    return tag.replace(/\s*\]$/u, ` buy="${buy}"]`);
  });
}
