import { figureLook } from "./figure-look";

/** Words in a name that say what somebody is, not who: not enough to find them in the story by. */
const NO_NAME = new Set(["the", "old", "young", "man", "woman", "boy", "girl", "from", "with", "lady", "lord"]);
/** Somebody whose work is to stand guard. */
const WATCH = /\b(?:guards?(?:man)?|watch(?:man)?|sentry|sentinel|soldier|halberdier)\b/i;

/** What the story itself says somebody looks like: the sentences that name them and speak of their looks, from the
 *  first on, so they stay the same person as it goes on. A sentence after the one that names them counts when it goes on
 *  about them ("A thief steps out. He wears a brown hood."). */
export function toldLook(name: string, story: readonly string[]): string {
  const words = name
    .toLowerCase()
    .split(/[^\p{L}]+/u)
    .filter((word) => word.length > 2 && !NO_NAME.has(word));
  if (!words.length) return "";
  const named = new RegExp(`(?<!\\p{L})(?:${words.join("|")})(?!\\p{L})`, "iu");
  const told: string[] = [];
  for (const text of story) {
    const sentences = text
      .replace(/\[[^\]]*\]/g, " ")
      .replace(/["“”][^"“”]*["“”]/g, " ")
      .split(/(?<=[.!?])\s+|\n+/);
    sentences.forEach((sentence, at) => {
      const theirs =
        named.test(sentence) || (at > 0 && /^\s*(?:he|she|they)\b/i.test(sentence) && named.test(sentences[at - 1]!));
      if (!theirs || told.length > 3) return;
      const { fem: _fem, ...looks } = figureLook(sentence);
      if (Object.keys(looks).length) told.push(sentence.trim());
    });
    if (told.length > 3) break;
  }
  return told.join(" ");
}

/** What a name alone says: a hooded thief wears the hood, and a guard of the old days stands in mail with a halberd. */
export const nameLook = (name: string, kit?: string | null) =>
  WATCH.test(name) && (kit ?? "high_fantasy") === "high_fantasy"
    ? `${name}, wearing a kettle helmet and mail armour, with a halberd`
    : name;
