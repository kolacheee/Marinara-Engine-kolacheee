import { figureLook } from "./figure-look";

/** Words in a name that say what somebody is, not who: not enough to find them in the story by. */
const NO_NAME = new Set(["the", "old", "young", "man", "woman", "boy", "girl", "from", "with", "lady", "lord"]);
/** Somebody whose work is to stand guard. */
const WATCH = /\b(?:guards?(?:man)?|watch(?:man)?|sentry|sentinel|soldier|halberdier)\b/i;

/** Heavy or rough work: likelier in a vest than in a long gown, and a man where nothing else is told. */
const LABOR =
  /\b(?:dock ?(?:hand|worker)s?|dockers?|porters?|stevedores?|laborers?|labourers?|carters?|toughs?|bravos?|thugs?|ruffians?|brutes?|blacksmith|miners?|lumberjack|bouncer)\b/i;
const PERSON = /\b(?:(man|boy|fellow|lad|gentleman|youth)|(woman|girl|lady|lass|maiden))\b(?!['’]s)/i;
const THEIRS = /\b(?:(he|his|him|himself)|(she|her|hers|herself))\b/i;
/** The narration alone, sentence by sentence: no tags and nothing that was said out loud. */
const sentencesOf = (text: string) =>
  text
    .replace(/\[[^\]]*\]/g, " ")
    .replace(/["“”][^"“”]*["“”]/g, " ")
    .split(/(?<=[.!?])\s+|\n+/);

/** The words of a name somebody can be found in the story by; of a long one the last, which the others of their kind
 *  don't share ("Lantern Road Tough", "Lantern Road Bravo"). */
const wordsOf = (name: string) => {
  const words = name
    .toLowerCase()
    .split(/[^\p{L}]+/u)
    .filter((word) => word.length > 2 && !NO_NAME.has(word));
  return words.length > 2 ? words.slice(-1) : words;
};

/** Who the narration had just shown when somebody first spoke ("A thin young man looks up." and then their words). */
function shownBefore(name: string, story: readonly string[]): string {
  const words = wordsOf(name);
  if (!words.length) return "";
  const speaks = new RegExp(`^\\s*\\[[^\\]]*(?<!\\p{L})(?:${words.join("|")})(?!\\p{L})[^\\]]*\\]`, "imu");
  for (const text of story) {
    const first = text.search(speaks);
    if (first < 0) continue;
    const last =
      sentencesOf(text.slice(0, first))
        .filter((sentence) => sentence.trim())
        .at(-1) ?? "";
    return /^\s*(?:an?|the)\s/i.test(last) && PERSON.test(last.slice(0, 80)) ? last.trim() : "";
  }
  return "";
}

/** Whether the story speaks of somebody as a woman (true) or a man (false): what it calls them right after their name,
 *  the he or she that goes on about them, and who it had just shown when they first spoke. */
export function toldFem(name: string, story: readonly string[]): boolean | undefined {
  const words = wordsOf(name);
  if (!words.length) return undefined;
  const named = new RegExp(`(?<!\\p{L})(?:${words.join("|")})(?!\\p{L})`, "iu");
  let she = 0;
  let he = 0;
  const count = (found: RegExpExecArray | null, by: number) => {
    if (found?.[1]) he += by;
    else if (found?.[2]) she += by;
  };
  count(PERSON.exec(shownBefore(name, story)), 3);
  for (const text of story) {
    const sentences = sentencesOf(text);
    sentences.forEach((sentence, at) => {
      const own = named.exec(sentence);
      if (own) {
        const after = sentence.slice(own.index + own[0].length);
        const called = /^(?:\s\p{L}+)?,?\s(?:(?:is|was)\s)?an?\s(.{0,60})/u.exec(after);
        count(called && PERSON.exec(called[1]!), 4);
        // up to the next name, which the word after it may be about
        count(THEIRS.exec(after.split(/\s\p{Lu}/u)[0]!.slice(0, 60)), 1);
      } else if (at > 0 && named.test(sentences[at - 1]!)) count(/^\s*(?:(he)|(she))\b/i.exec(sentence), 2);
    });
  }
  return she === he ? undefined : she > he;
}

/** What the story itself says somebody looks like: the sentences that name them and speak of their looks, from the
 *  first on, so they stay the same person as it goes on. A sentence after the one that names them counts when it goes on
 *  about them ("A thief steps out. He wears a brown hood."). */
export function toldLook(name: string, story: readonly string[]): string {
  const words = wordsOf(name);
  if (!words.length) return "";
  const named = new RegExp(`(?<!\\p{L})(?:${words.join("|")})(?!\\p{L})`, "iu");
  const told: string[] = [shownBefore(name, story)].filter(Boolean);
  for (const text of story) {
    const sentences = sentencesOf(text);
    sentences.forEach((sentence, at) => {
      const theirs =
        named.test(sentence) || (at > 0 && /^\s*(?:he|she|they)\b/i.test(sentence) && named.test(sentences[at - 1]!));
      if (!theirs || told.length > 3) return;
      const { fem: _fem, ...looks } = figureLook(sentence);
      if (Object.keys(looks).length) told.push(sentence.trim());
    });
    if (told.length > 3) break;
  }
  const fem = toldFem(name, story);
  if (fem !== undefined) told.unshift(fem ? "A woman." : "A man.");
  return told.join(" ");
}

/** What a name alone says: a hooded thief wears the hood, and a guard of the old days stands in mail with a halberd. */
export const nameLook = (name: string, kit?: string | null) =>
  WATCH.test(name) && (kit ?? "high_fantasy") === "high_fantasy"
    ? `${name}, wearing a kettle helmet and mail armour, with a halberd`
    : LABOR.test(name) && !/\b(?:woman|girl|lady)\b/i.test(name)
      ? `${name}, a man wearing a vest`
      : name;
