import { figureLook, figureLookQuery, type EquippedWeapon, type FigureLook } from "./figure-look";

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
    .replace(/[*_]+/g, "")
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

const JOINS = /(?:[,;:\u2013\u2014]|(?<!\p{L})(?:and|while|then|but|with|beside|behind|as|or))\s*$/iu;
/** A name in the middle of a sentence: a capital word (and those after it) that nothing around it makes a thing's. */
const CAPITAL =
  /(?<![\p{L}'’-])\p{Lu}['’]?\p{L}(?:[\p{L}-]|['’](?!s(?!\p{L})))*(?:\s\p{Lu}(?:[\p{L}-]|['’](?!s(?!\p{L})))+)*/gu;
/** Words that open a sentence with a capital and are nobody. */
const OPENERS =
  /^(?:an?|the|this|that|these|those|his|her|their|its|your|you|he|she|they|it|we|one|two|three|four|another|both|each|all|some|none|behind|beside|before|after|across|above|below|beyond|under|near|next|nearby|inside|outside|at|in|on|by|from|with|to|of|for|and|but|or|so|then|now|when|while|where|as|if|there|here|only|still|just|even|once|suddenly|finally|meanwhile|somewhere|nothing|something|someone|somebody)$/i;

/** Who a sentence speaks of, in order, and where the words about each begin: "a bald man named Gorran, in an apron" from
 *  its "a", "Sella has white hair" from her name. The first one has the words before them too. */
function peopleIn(sentence: string, self: RegExp): Array<{ from: number; own: boolean }> {
  const found: Array<{ from: number; own: boolean }> = [];
  for (const match of sentence.matchAll(CAPITAL)) {
    const before = sentence.slice(0, match.index);
    const after = sentence.slice(match.index + match[0].length);
    const own = self.test(match[0]);
    if (!own) {
      const opens = !before.trim();
      const words = match[0].split(/\s/);
      if (opens && words.length === 1 && OPENERS.test(words[0]!)) continue;
      // the word that opens a sentence is a name only where something is said of it as of somebody
      if (opens && !/^(?:,|['’]s\s|\s(?:is|was|has|had|wears|carries|holds|\p{Ll}+s)\s)/u.test(after)) continue;
      // "an Exchequer coat", "ink-stained Exchequer grey": a thing's name and nobody's
      if (!opens && !JOINS.test(before) && !/^(?:,|\s(?:who|with|in|is|was|has|wears|carries)\s)/u.test(after))
        continue;
    }
    // "a blond young man, Dunn" and "a thin woman named Sella" begin with their looks
    const lead =
      /(?:^|[,;:\u2013\u2014]\s*|\s)((?:an?|the|one|another)\s[^,;:\u2013\u2014.]{1,70}?(?:,|\s(?:named|called))?\s*)$/iu.exec(
        before,
      );
    const from =
      lead && /(?:,|named|called)\s*$/.test(lead[1]!) && PERSON.test(lead[1]!)
        ? match.index - lead[1]!.length
        : match.index;
    found.push({ from: Math.max(from, 0), own });
  }
  // a name written small ("the lantern road tough"), or in capitals
  if (!found.some((each) => each.own)) {
    const at = self.exec(sentence);
    if (at) found.push({ from: at.index, own: true });
  }
  found.sort((a, b) => a.from - b.from);
  if (found[0]) found[0].from = 0;
  return found;
}

/** The words of the story that are about one person: of a sentence that speaks of several only their own part, and the
 *  "He ..." or "His hair ..." that follows where it goes on about them. */
function wordsAbout(self: RegExp, sentences: readonly string[], at: number): string {
  const sentence = sentences[at]!;
  if (self.test(sentence)) {
    const people = peopleIn(sentence, self);
    return people
      .map(({ from, own }, i) => (own ? sentence.slice(from, people[i + 1]?.from) : ""))
      .filter(Boolean)
      .join(" ")
      .replace(/[\s,;:\u2013\u2014]+(?:and|while|then|but|with|beside|behind|as|or)?\s*$/u, "")
      .trim();
  }
  if (at < 1 || !/^\s*(?:he|she|they|his|her|their)\b/i.test(sentence) || !self.test(sentences[at - 1]!)) return "";
  // after a sentence about several, "He" is whoever it was mostly about: the first
  if (!peopleIn(sentences[at - 1]!, self)[0]?.own) return "";
  // up to the next name: "He nods to Sella, whose red coat..."
  const next = [...sentence.matchAll(CAPITAL)].find((match) => match.index > 0 && !OPENERS.test(match[0]));
  return sentence.slice(0, next?.index);
}

/** Who the narration had just shown when somebody first spoke ("A thin young man looks up." and then their words). */
function shownBefore(name: string, story: readonly string[]): string {
  const words = wordsOf(name);
  if (!words.length) return "";
  const speaks = new RegExp(`^\\s*\\[[^\\]]*(?<!\\p{L})(?:${words.join("|")})(?!\\p{L})[^\\]]*\\]`, "imu");
  for (const text of story) {
    const first = text.search(speaks);
    if (first < 0) continue;
    const before = sentencesOf(text.slice(0, first)).filter((sentence) => sentence.trim());
    // "She waves you over." goes on about whoever the sentence before it showed
    let at = before.length - 1;
    while (at > 0 && /^\s*(?:he|she|his|her)\b/i.test(before[at]!)) at -= 1;
    // "Behind the counter, a heavyset woman looks up."
    const last = (before[at] ?? "").replace(
      /^\s*(?:behind|at|in|on|inside|across|near|beside|under|by|from|beyond)\s[^,]{1,60},\s(?=an?\s)/i,
      "",
    );
    if (!/^\s*(?:an?|the)\s/i.test(last) || !PERSON.test(last.slice(0, 80))) return "";
    // "A thin old woman in a red shawl, Sable Wynn, waits beside him." shows somebody else than who speaks next
    if (peopleIn(last, new RegExp(`(?<!\\p{L})(?:${words.join("|")})(?!\\p{L})`, "iu")).some((each) => !each.own))
      return "";
    return [last, ...before.slice(at + 1)].map((sentence) => sentence.trim()).join(" ");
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
      } else if (wordsAbout(named, sentences, at)) count(/^\s*(?:(he|his)|(she|her))\b/i.exec(sentence), 2);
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
    sentences.forEach((_, at) => {
      if (told.length > 3) return;
      const theirs = wordsAbout(named, sentences, at);
      const { fem: _fem, ...looks } = figureLook(theirs);
      if (Object.keys(looks).length) told.push(`${theirs.replace(/[.!?]+$/, "")}.`);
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

/** What a card says of somebody, with what the story says where the card leaves open how they look or whether they are a
 *  man or a woman. */
export function aboutWithStory(name: string, about: string | undefined, story: readonly string[]): string | undefined {
  const known = figureLook(about);
  if (known.fem !== undefined) {
    // a card that says who they are but not all of how they look: the story's words fill in the rest, and only that
    const more = toldLook(name, story)
      .split(/(?<=[.!?])\s+/)
      .filter((words) => {
        const { fem: _fem, folk: _folk, ...looks } = figureLook(words);
        const parts = Object.keys(looks) as Array<keyof FigureLook>;
        return parts.length > 0 && parts.every((part) => known[part] === undefined);
      });
    return more.length ? [about, ...more].join(" ") : about;
  }
  const fem = Object.keys(known).length ? toldFem(name, story) : undefined;
  const told = Object.keys(known).length
    ? fem === undefined
      ? ""
      : fem
        ? "A woman."
        : "A man."
    : toldLook(name, story);
  return told ? [told, about].filter(Boolean).join(" ") : about;
}

/** Men whose first name ends as a woman's often does. */
const HIS =
  /^(?:luca|joshua|ezra|noah|elijah|jonah|micah|nikita|ilya|misha|sasha|andrea|garth|blaine|wayne|shane|dane|zane|duane|jermaine|antoine|etienne|owen|bowen|rowen|gawaine|rhys|emrys|louis|dennis)$/i;
/** A name alone makes some likelier a woman: a picture for "Marta" is likelier right as a woman's than as whoever the
 *  name happens to make. */
export function femByName(name: string): true | undefined {
  const first = name.trim().split(/\s+/)[0] ?? "";
  return (!HIS.test(first) && /(?:a|elle|enne|ette|ine|lyn|wen|ys)$/iu.test(first)) || undefined;
}

/** A companion's look for their figure (figureLookQuery), the same wherever they are drawn: in the party, in the reserve
 *  and on the board they were hired from. */
export function companionLook(
  name: string,
  about: string | undefined,
  weapon?: EquippedWeapon,
  kit?: string | null,
): string {
  const query = figureLookQuery(about, weapon, kit);
  const look = (query ? JSON.parse(query) : {}) as FigureLook;
  look.fem ??= femByName(name);
  return look.fem === undefined ? query : JSON.stringify(look);
}

/** Whether a fight's foes were told as men or as women all together ("two men step out"), by the last who spoke of it. */
function toldGroup(story: readonly string[]): boolean | undefined {
  for (const text of story.slice(-3).reverse()) {
    const men = /\b(?:men|guys|lads|brothers|gentlemen)\b/i.test(text);
    const women = /\b(?:women|ladies|sisters|girls)\b/i.test(text);
    if (men !== women) return women;
  }
  return undefined;
}

/** Somebody who is a foe and has no name yet. */
const STRANGER =
  /\b(?:attackers?|assailants?|ambushers?|aggressors?|raiders?|bandits?|robbers?|muggers?|scavengers?|intruders?|strangers?|figure|foe|enemy)\b/i;
/** Whether the latest of the story calls an attacker it does not name he or she. */
function toldStranger(story: readonly string[]): boolean | undefined {
  for (const text of story.slice(-2).reverse()) {
    const sentences = sentencesOf(text);
    let she = 0;
    let he = 0;
    sentences.forEach((sentence, at) => {
      const own = STRANGER.exec(sentence);
      if (!own) return;
      const rest = sentence.slice(own.index + own[0].length).split(/\s\p{Lu}/u)[0]!;
      const next = /^\s*(?:(he|his)|(she|her))\b/i.exec(sentences[at + 1] ?? "");
      const said = THEIRS.exec(rest) ?? next;
      if (said?.[1]) he += 1;
      else if (said?.[2]) she += 1;
    });
    if (she !== he) return she > he;
  }
  return undefined;
}

/** How a foe looks: what the story told, over what their name says. A beard in the name settles it. */
export function foeLook(name: string, story: readonly string[]): FigureLook | undefined {
  const called = figureLook(name);
  const told = figureLook(toldLook(name, story));
  const look: FigureLook = { ...called, ...told };
  if (called.beard) Object.assign(look, { fem: false, beard: called.beard });
  look.fem ??= toldGroup(story) ?? toldStranger(story);
  if (look.fem === undefined) delete look.fem;
  return Object.keys(look).length ? look : undefined;
}
