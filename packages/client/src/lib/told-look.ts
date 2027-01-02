import { worldTitleSex } from "@marinara-engine/shared";
import { worldAnimalFigure, worldAnimalTold, worldNameSex } from "@marinara-engine/shared";
import { figureLook, figureLookQuery, type EquippedWeapon, type FigureLook } from "./figure-look";

/** Words in a name that say what somebody is, not who: not enough to find them in the story by. */
const NO_NAME = new Set(
  (
    "the old young man woman boy girl from with lady lord ser sir dame madam mister miss mrs missus master mistress " +
    "brother sister father mother uncle aunt auntie grandfather grandmother captain sergeant lieutenant major general " +
    "colonel commander corporal private officer detective inspector doctor professor nurse chef king queen prince princess"
  ).split(" "),
);
/** Somebody whose work is to stand guard. */
const WATCH = /\b(?:guards?(?:man)?|watch(?:man)?|sentry|sentinel|soldier|halberdier)\b/i;

/** Heavy or rough work: likelier in a vest than in a long gown, and a man where nothing else is told. */
const LABOR =
  /\b(?:dock ?(?:hand|worker)s?|dockers?|porters?|stevedores?|laborers?|labourers?|carters?|engineers?|stokers?|navv(?:y|ies)|diggers?|toughs?|bravos?|thugs?|ruffians?|brutes?|blacksmith|miners?|lumberjack|bouncer|bruisers?|enforcers?|goons?|henchm[ae]n)\b/i;
/** "Dace's man": somebody's hired muscle. */
const HIRED = /['’]s (?:man|men|boys?|lads?|muscle)$/i;
const PERSON =
  /\b(?:(man|boy|fellow|lad|gentleman|youth|brother|father|son|uncle|grandfather|husband|widower|monk|nobleman|swordsman|fisherman)|(woman|girl|lady|lass|maiden|sister|mother|daughter|aunt|grandmother|wife|widow|nun|noblewoman|swordswoman|fisherwoman))\b(?!['’]s)/i;
/** Whoever does something is not the "him" or the "her" it is done to: "Haoran glances at her". */
const THEIRS =
  /\b(?:(he|his|himself)|(she|hers|herself|her(?=\s(?!and\b|or\b|as\b|with\b|to\b|from\b|in\b)\p{Ll})))\b/iu;
/** The narration alone, sentence by sentence: no tags and nothing that was said out loud. */
const sentencesOf = (text: string) =>
  text
    .replace(/\[[^\]]*\]/g, " ")
    .replace(/["“”][^"“”]*["“”]/g, " ")
    .replace(/[*_]+/g, "")
    .split(/(?<=[.!?])\s+|\n+/);

/** The words of a name somebody can be found in the story by; of a long one the last, which the others of their kind
 *  don't share ("Lantern Road Tough", "Lantern Road Bravo"). */
const wordsOf = (whole: string): string[] => {
  // "Merriweather's minder" is the minder, not Merriweather
  const name = whole.replace(/^(?:\p{Lu}[\p{L}-]*\s)*\p{Lu}[\p{L}-]*['’]s?\s+(?=\p{Ll})/u, "");
  // "Millwife of the unmapped holding" is the millwife, not the holding
  const [head, ...rest] = name.split(/\s(?:of|from|at|in|by)\s/iu);
  if (rest.length) {
    const own = wordsOf(head!);
    if (own.length) return own;
  }
  const words = name
    .toLowerCase()
    .split(/[^\p{L}]+/u)
    .filter((word) => word.length > 2 && !NO_NAME.has(word));
  return words.length > 2 ? words.slice(-1) : words;
};
/** Called by what they are and by no name of their own: "Millwife of the unmapped holding", "Rosai dancer". */
const isNameless = (name: string) => /\s\p{Ll}/u.test(name);

/** Two of a story called Ivo: "Ivo" alone is the one last named in full, and nobody's looks before that. The other's
 *  name is written out, which passes them over. */
function withoutNamesakes(name: string, story: readonly string[], everybody: readonly string[]): readonly string[] {
  const [first, ...more] = name.trim().split(/\s+/);
  if (!more.length || !/^\p{Lu}\p{L}+$/u.test(first!)) return story;
  const full = new RegExp(`(?<![\\p{L}'’-])${first}(?:\\s(\\p{Lu}[\\p{L}'’-]*\\p{L}))?(?!\\p{L})`, "gu");
  const own = more.map((each) => each.toLowerCase());
  const isOther = (last: string | undefined) => !!last && !own.includes(last.toLowerCase().replace(/['’]s$/, ""));
  const others = everybody.filter((each) => each.startsWith(`${first} `) && isOther(each.trim().split(/\s+/).at(-1)));
  const inStory = story.flatMap((text) => [...text.matchAll(full)].map((match) => match[1])).filter(isOther);
  // ("Ivo Then" is no name: somebody is told of by both more than once, or is known to the game)
  const other = others[0]?.split(/\s+/).at(-1) ?? inStory.find((last, i) => inStory.indexOf(last) !== i);
  if (!other) return story;
  let theirs = true;
  return story.map((text) =>
    text.replace(full, (found: string, last: string | undefined) => {
      if (last) theirs = isOther(last);
      return !last && theirs ? `${found} ${other}` : found;
    }),
  );
}

/** Finds somebody by their name in the story, and passes over those who share a part of it: with two of the Cao family
 *  about, "Cao Meilin" is not Cao Haoran. */
interface Self {
  exec: (text: string) => { index: number; 0: string } | null;
  test: (text: string) => boolean;
}
function selfOf(name: string): Self | null {
  const words = wordsOf(name);
  if (!words.length) return null;
  const full = name.toLowerCase();
  const exec: Self["exec"] = (text) => {
    for (const match of text.matchAll(new RegExp(`(?<!\\p{L})(?:${words.join("|")})(?!\\p{L})`, "giu"))) {
      if (words.length > 1) {
        const before = /(\p{Lu}[\p{L}'’-]*)\s$/u.exec(text.slice(0, match.index));
        const after = /^\s(\p{Lu}[\p{L}'’-]*)/u.exec(text.slice(match.index + match[0].length));
        const other = (word: string | undefined) =>
          !!word && word.length > 1 && !full.includes(word.toLowerCase()) && !NO_NAME.has(word.toLowerCase());
        // a capital before it may only open the sentence ("Then Haoran")
        const opens = before && !text.slice(0, before.index).trim();
        if (other(after?.[1]) || (!opens && other(before?.[1]))) continue;
      }
      return match;
    }
    return null;
  };
  return { exec, test: (text) => exec(text) !== null };
}

const JOINS = /(?:[,;:\u2013\u2014]|(?<!\p{L})(?:and|while|then|but|with|beside|behind|as|or))\s*$/iu;
/** A name in the middle of a sentence: a capital word (and those after it) that nothing around it makes a thing's. */
const CAPITAL =
  /(?<![\p{L}'’-])\p{Lu}['’]?\p{L}(?:[\p{L}-]|['’](?!s(?!\p{L})))*(?:\s\p{Lu}(?:[\p{L}-]|['’](?!s(?!\p{L})))+)*/gu;
/** Words that open a sentence with a capital and are nobody. */
const OPENERS =
  /^(?:an?|the|this|that|these|those|his|her|their|its|your|you|he|she|they|it|we|one|two|three|four|another|both|each|all|some|none|behind|beside|before|after|across|above|below|beyond|under|near|next|nearby|inside|outside|at|in|on|by|from|with|to|of|for|and|but|or|so|then|now|when|while|where|as|if|there|here|only|still|just|even|once|suddenly|finally|meanwhile|somewhere|nothing|something|someone|somebody)$/i;

/** Who a sentence speaks of, in order, and where the words about each begin: "a bald man named Gorran, in an apron" from
 *  its "a", "Sella has white hair" from her name. The first one has the words before them too. */
function peopleIn(sentence: string, self: Self): Array<{ from: number; own: boolean }> {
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
function wordsAbout(self: Self, sentences: readonly string[], at: number): string {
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

/** "In the yard, a broad woman in a sacking apron has stopped dead." */
const STEPS_UP = new RegExp(
  `(?:^|[,;:\u2013\u2014]\\s|\\b(?:it['’]s|is|stands|sits|waits|leans|comes|steps|appears|kneels|works)\\s)(an?\\s(?:[\\p{L}'-]+,?\\s){0,5}?(?:man|woman|boy|girl|youth|lad|lass|fellow|lady)\\b.*)$`,
  "iu",
);
/** The person that sentence brings in, and what the next ones go on to say of "He" or "She". */
function steppedUp(sentences: readonly string[], at: number): string {
  const more = sentences.slice(at + 1);
  const end = more.findIndex((sentence) => !/^\s*(?:he|she|his|her)\b/i.test(sentence));
  return [STEPS_UP.exec(sentences[at]!)![1]!, ...more.slice(0, end < 0 ? undefined : end)]
    .map((sentence) => sentence.trim())
    .join(" ");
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
    // whoever goes by no name is the last person the text brought in, some sentences back
    if (isNameless(name)) {
      const back = before.findLastIndex((sentence) => STEPS_UP.test(sentence));
      if (back >= 0) return steppedUp(before, back);
    }
    // "A woman in her fifties runs it, ...": and then some more of what she does, with nobody else about
    const self = new RegExp(`(?<!\\p{L})(?:${words.join("|")})(?!\\p{L})`, "iu");
    const back = before.findLastIndex((sentence) => STEPS_UP.test(sentence));
    if (
      back >= 0 &&
      !/\b(?:leaves|leaving|ha[ds] left|passes|gone|hurries (?:off|away)|walks (?:off|out|away|past))\b/i.test(
        before[back]!,
      ) &&
      /\b(?:he|she)\b/i.test(before[back + 1] ?? "") &&
      back < before.length - 1 &&
      !before.slice(back).some((sentence) => peopleIn(sentence, self).some((each) => !each.own))
    )
      return steppedUp(before, back);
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

/** What the story has told of somebody so far. Above nothing they are a woman, below it a man: `firm` counts the words
 *  that say so ("a wiry young man"), `loose` the he and she near their name, which may be about somebody else. */
export interface Telling {
  firm: number;
  loose: number;
  /** The sentences with their looks, the first told first. */
  words: string[];
}
const MOST_WORDS = 6;

/** What the story tells of somebody, with what it had told before (`kept`): a long game shows only its last messages, and
 *  nobody may turn into somebody else because the page they were described on is not loaded. `party`: they were there
 *  from the start, so whoever is shown before their first words is somebody else. */
export function tell(
  name: string,
  told: readonly string[],
  kept?: Telling,
  party = false,
  everybody: readonly string[] = [],
): Telling {
  const named = selfOf(name);
  if (!named) return kept ?? { firm: 0, loose: 0, words: [] };
  const story = withoutNamesakes(name, told, everybody);
  let firm = 0;
  let loose = 0;
  const side = (found: RegExpExecArray | null) => (found?.[1] ? -1 : found?.[2] ? 1 : 0);
  const shown = party ? "" : shownBefore(name, story);
  firm += side(PERSON.exec(shown)) * 3;
  const words: string[] = [shown].filter(Boolean);
  for (const text of story) {
    const sentences = sentencesOf(text);
    sentences.forEach((sentence, at) => {
      const own = named.exec(sentence);
      const theirs = wordsAbout(named, sentences, at);
      if (own) {
        const after = sentence.slice(own.index + own[0].length);
        // "Obi, a big man in his sixties", "her sister Wenna", "a wiry young man named Haoran"
        const called = /^(?:\s\p{L}+)?,?\s(?:(?:is|was)\s)?an?\s(.{0,60})/u.exec(after);
        firm += side(called && PERSON.exec(called[1]!)) * 4;
        const before = /(?:^|\s)(?:an?|the|his|her|their|your|my)\s([^,;:.]{0,60}?)(?:,|\s(?:named|called))?\s$/iu.exec(
          sentence.slice(0, own.index),
        );
        const last = before?.[1]!.match(/\S+$/)?.[0];
        firm += side(last ? PERSON.exec(last) : null) * 4;
        // up to the next name, which the word after it may be about
        loose += side(THEIRS.exec(after.split(/\s\p{Lu}/u)[0]!.slice(0, 60)));
      } else if (theirs) loose += side(/^\s*(?:(he|his)|(she|her))\b/i.exec(sentence)) * 2;
      if (words.length < MOST_WORDS && theirs && hasLooks(figureLook(theirs)))
        words.push(`${theirs.replace(/[.!?]+$/, "")}.`);
    });
  }
  if (!kept) return { firm, loose, words };
  const stronger = (was: number, now: number) => (Math.abs(now) > Math.abs(was) ? now : was);
  return {
    firm: stronger(kept.firm, firm),
    // a few more words the other way don't turn anybody round
    loose:
      kept.loose * loose < 0 && Math.abs(loose) < Math.abs(kept.loose) + 4 ? kept.loose : stronger(kept.loose, loose),
    words: [...new Set([...kept.words, ...words])].slice(0, MOST_WORDS),
  };
}
const femOf = ({ firm, loose }: Telling): boolean | undefined => (firm ? firm > 0 : loose ? loose > 0 : undefined);
const hasLooks = ({ fem: _fem, folk: _folk, ...looks }: FigureLook) => Object.keys(looks).length > 0;

/** Whether the story speaks of somebody as a woman (true) or a man (false). */
export const toldFem = (name: string, story: readonly string[]): boolean | undefined => femOf(tell(name, story));

/** Parts told together: whoever is known in a coat keeps its colour when a red shirt is told of later. */
const TOGETHER: ReadonlyArray<ReadonlyArray<keyof FigureLook>> = [
  ["top", "topColor", "underColor", "trimColor", "frontColor"],
  ["bottom", "bottomColor"],
  ["hat", "hatColor"],
  ["belt", "beltColor"],
  ["hair"],
  ["hairColor", "hairStreak"],
];
/** What is known of somebody, with what is told after it where that is still open. */
export function withTold(known: FigureLook, more: FigureLook): FigureLook {
  const { fem, folk: _folk, ...rest } = more;
  const look: Record<string, unknown> = { ...known };
  if (known.fem === undefined && fem !== undefined) look.fem = fem;
  for (const [part, value] of Object.entries(rest) as Array<[keyof FigureLook, unknown]>) {
    if (part === "extras") look.extras = [...new Set([...(known.extras ?? []), ...(more.extras ?? [])])];
    else if (known[part] === undefined) {
      const main = TOGETHER.find((parts) => parts.includes(part))?.[0];
      // (a colour of another garment than the one known)
      if (main && main !== part && known[main] !== undefined && more[main] !== known[main]) continue;
      look[part] = value;
    }
  }
  if (look.fem === true) delete look.beard;
  return look as FigureLook;
}

/** How somebody looks: as their card or the journal says, then as the story told, the first word of each part first. */
export function lookTold(about: string | FigureLook | undefined, telling?: Telling): FigureLook {
  const known = typeof about === "object" ? about : figureLook(about);
  if (!telling) return known;
  const fem = known.fem ?? femOf(telling);
  const start =
    fem === undefined || known.fem !== undefined
      ? known
      : { ...(typeof about === "object" ? about : figureLook(about, fem)), fem };
  return telling.words.reduce((look, words) => withTold(look, figureLook(words, look.fem)), start);
}

const CALLINGS: ReadonlyArray<readonly [NonNullable<FigureLook["calling"]>, RegExp]> = [
  [
    "fighter",
    /\b(?:fighter|soldier|warrior|knight|paladin|barbarian|mercenary|sellsword|veteran|man-at-arms|guardsman)\b/iu,
  ],
  ["scout", /\b(?:thief|rogue|ranger|scout|hunter|huntress|archer|burglar|assassin|trapper)\b/iu],
  ["priest", /\b(?:cleric|priest|priestess|acolyte|chaplain)\b/iu],
  ["mage", /\b(?:magic-user|mage|wizard|sorcerer|sorceress|warlock|witch|spellcaster|illusionist)\b/iu],
  ["druid", /\b(?:druid|shaman)\b/iu],
];
/** What somebody is by the first of these words that says it, and in it by what it names first (playtest N98, 2027-01-01:
 *  an old soldier stood in every scene in a wizard's robes and hat, as his name happened to fall). */
function callingOf(words: readonly unknown[]): FigureLook["calling"] {
  for (const each of words) {
    if (typeof each !== "string") continue;
    const named = CALLINGS.map(([calling, said]) => ({ calling, at: each.search(said) })).filter(({ at }) => at >= 0);
    if (named.length) return named.sort((a, b) => a.at - b.at)[0]!.calling;
  }
  return undefined;
}

/** What is told of somebody with their own name out of it, where the name is an animal's: a person called Rook or Robin
 *  is no bird for it. */
export function withoutAnimalName(words: string, name: string): string {
  const parts = name.split(/\s+/u).filter(Boolean);
  if (!parts.some((part) => worldAnimalFigure(part))) return words;
  const own = parts.map((part) => part.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&")).join("|");
  return words.replace(new RegExp(`(?<!\\p{L})(?:${own})(?!\\p{L})`, "gu"), "they");
}

/** What somebody's card says of their looks, with what the card made for this game says of who they are. */
export function cardLook(
  about: string | undefined,
  card?: { shortDescription?: unknown; extra?: unknown; class?: unknown },
  name = "",
): FigureLook {
  about &&= withoutAnimalName(about, name);
  const extra =
    card?.extra && typeof card.extra === "object" ? Object.values(card.extra as Record<string, unknown>) : [];
  const short = withoutAnimalName(typeof card?.shortDescription === "string" ? card.shortDescription : "", name);
  const plain = figureLook(about);
  const fem =
    plain.fem ?? femOfWords(...extra.map((each) => (typeof each === "string" ? each : ""))) ?? figureLook(short).fem;
  const known = plain.fem === undefined && fem !== undefined ? { ...figureLook(about, fem), fem } : plain;
  // a trade or a weapon in the short words is not how they look
  const { folk: _folk, arm: _arm, ...more } = figureLook(short, fem);
  // a card is somebody's: "a young mouse from the mill" is no mouse underfoot
  const texts = [about, short, ...extra]
    .filter((each): each is string => typeof each === "string")
    .map((each) => withoutAnimalName(each, name));
  const animal = known.race || more.race ? undefined : texts.map((each) => worldAnimalTold(each, true)).find(Boolean);
  const calling = callingOf([card?.class, about, short]);
  return {
    ...withTold(known, more),
    ...(calling ? { calling } : {}),
    ...(animal ? { race: "animalfolk", animal } : {}),
  };
}

const NAME = "\\p{Lu}[\\p{L}'’-]+(?:\\s(?:(?:of|the|von|van|de)\\s)?\\p{Lu}[\\p{L}'’-]+){0,2}";
const NAMES_SELF = [
  new RegExp(
    `\\b(?:[Mm]y name(?:['’]s| is)|[Nn]ame['’]s|I am called|I['’]m called|[Tt]hey call me|[Cc]all me)\\s(${NAME})`,
    "u",
  ),
  new RegExp(`(?:^|["“.!?]\\s*)(${NAME})[.,!]\\s+(?:[Tt]hat(?:['’]s| is) (?:my|the) name)`, "u"),
];
/** The name somebody told of themselves, for a speaker the Game Master goes on calling by what they are ("Millwife of the
 *  unmapped holding"). Undefined for whoever has a name. */
export function spokenName(speaker: string, story: readonly string[]): string | undefined {
  if (!isNameless(speaker)) return undefined;
  for (const text of story)
    for (const line of text.split("\n")) {
      const [, tag, words] = /^\s*\[([^\]]+)\](.*)$/u.exec(line) ?? [];
      if (tag?.trim().toLowerCase() !== speaker.trim().toLowerCase()) continue;
      const found = NAMES_SELF.map((own) => own.exec(words!)?.[1]).find(Boolean);
      if (found) return found;
    }
  return undefined;
}

/** Everybody the story called by what they are until they said their name: that name, and what they were called. */
export function namesTold(story: readonly string[]): Array<[name: string, called: string]> {
  const tags = new Set(
    story.flatMap((text) => [...text.matchAll(/^\s*\[([^\]:]+)\]/gmu)].map((match) => match[1]!.trim())),
  );
  return [...tags].flatMap((tag): Array<[string, string]> => {
    const name = spokenName(tag, story);
    return name ? [[name, tag]] : [];
  });
}

/** A woman (true) or a man (false) as the journal has it written: "female", "he/him". */
export function femOfWords(...words: Array<string | null | undefined>): boolean | undefined {
  for (const said of words) {
    if (/^\W*(?:f(?:emale|em)?|wom[ae]n|girl|she)\b/i.test(said ?? "")) return true;
    if (/^\W*(?:m(?:ale|asc)?|m[ae]n|boy|he)\b/i.test(said ?? "")) return false;
  }
  return undefined;
}

/** What the story itself says somebody looks like, in its own words. */
export function toldLook(name: string, story: readonly string[]): string {
  const telling = tell(name, story);
  const fem = femOf(telling);
  return [...(fem === undefined ? [] : [fem ? "A woman." : "A man."]), ...telling.words].join(" ");
}

/** What a name alone says: a hooded thief wears the hood, and a guard of the old days stands in mail with a halberd. */
export const nameLook = (name: string, kit?: string | null) =>
  WATCH.test(name) && (kit ?? "high_fantasy") === "high_fantasy"
    ? `${name}, wearing a kettle helmet and mail armour, with a halberd`
    : LABOR.test(name) && !/\b(?:woman|girl|lady)\b/i.test(name)
      ? `${name}, a man wearing a vest`
      : HIRED.test(name)
        ? `a thug, a man`
        : name;

/** What somebody is called, or a first name most people know. */
const TITLE =
  /^(?:ser|dr|doctor|captain|sergeant|detective|inspector|officer|professor|old|young|master|elder|the|big|little)$/i;
const HIS =
  /^(?:luca|joss|toby|tobyn|tobias|hesketh|joshua|ezra|noah|elijah|jonah|micah|nikita|ilya|misha|sasha|andrea|garth|blaine|wayne|shane|dane|zane|duane|jermaine|antoine|etienne|owen|bowen|rowen|gawaine|rhys|emrys|louis|dennis|obi|kofi|kwame|chidi|emeka|tunde|ade|jamal|malik|omar|ali|ahmed|hassan|ibrahim|yusuf|karim|tariq|rashid|amir|farid|raj|ravi|arjun|vikram|sanjay|hiro|kenji|takeshi|akira|haruto|ren|daichi|minho|james|john|robert|michael|william|david|richard|joseph|joe|thomas|tom|charles|charlie|daniel|dan|matthew|mark|marcus|anthony|tony|steven|paul|andrew|george|kevin|brian|edward|eddie|ronald|timothy|jason|jeffrey|ryan|jacob|jack|gary|nicholas|nick|eric|jonathan|stephen|larry|justin|scott|brandon|benjamin|ben|samuel|sam|frank|gregory|raymond|ray|patrick|dennis|jerry|walter|peter|harold|henry|harry|carl|karl|arthur|roger|albert|bruce|billy|ralph|roy|eugene|russell|philip|vincent|vince|rosco|roscoe|leon|leo|lev|max|felix|hugo|oscar|otto|victor|viktor|ivan|boris|dmitri|sergei|pavel|anton|mateo|diego|carlos|juan|jose|miguel|pedro|luis|jorge|marco|antonio|giovanni|lorenzo|matteo|pierre|jean|jacques|henri|bram|aldric|alaric|cedric|gareth|edric|osric|godric|roland|tristan|lancelot|percival|bjorn|erik|leif|olaf|ragnar|sven|gunnar|harald|finn|sean|liam|declan|cormac|conor|dax|jax|kane|dirk|grant|vance|silas|jasper|desmond|theodore|theo|ambrose|cyrus|ezekiel|amos|abel|caleb|gideon|solomon|isaac|abraham|moses|dmitry|tobias|elias|matthias|lucas|corin|torin|dorian|damian|adrian|julian|fabian|sebastian)$/i;
const HER =
  /^(?:mae|maude?|maudry|maudie|may|june|rose|ruth|joan|jean|jane|anne?|alice|grace|hope|faith|joy|dawn|pearl|opal|ruby|hazel|ivy|iris|violet|lily|daisy|peggy|betty|dorothy|dot|mary|margaret|elizabeth|beth|susan|sue|karen|nancy|helen|sharon|carol|kathleen|kate|catherine|katherine|rachel|heather|judith|judy|megan|frances|janet|doris|gloria|evelyn|vivian|marion|miriam|esther|naomi|abigail|hannah|sarah|leah|deborah|rebecca|agnes|edith|mabel|ethel|florence|beatrice|eleanor|constance|prudence|charity|gwen|bronwen|carys|astrid|ingrid|sigrid|freya|greer|brigid|siobhan|aoife|niamh|saoirse|fatima|aisha|zahra|layla|leila|amina|yasmin|priya|anjali|sakura|yuki|hana|aiko|keiko|yumi|rin|mei|ling|lan|xiu|yue|hua|fang|ying|lian|ngozi|chioma|abeni|carmen|soledad|dolores|mercedes|isabel|ines|pilar|celeste|simone|margot|colette|odette|claire|nell|tess|bess|jess|meg|peg)$/i;
/** Chinese given names in Latin letters, read by their syllables: Haoran and Tie Bao are men's, Meilin a woman's. */
const SURNAME =
  /^(?:cao|chen|cheng|deng|du|duan|fan|feng|gao|gu|guo|han|he|hu|huang|jia|jiang|jin|kong|lei|li|liang|lin|liu|lu|luo|ma|mei|meng|mo|murong|ouyang|pan|peng|qian|qin|qiu|ren|shen|shi|sima|song|su|sun|tang|tian|wang|wei|wen|wu|xia|xiao|xie|xu|xue|yan|yang|yao|ye|yin|yu|yuan|yue|zhang|zhao|zheng|zhong|zhou|zhu|zhuge)$/i;
const HIS_SYLLABLE =
  /^(?:hao|qiang|gang|jian|long|peng|lei|bao|zhong|guo|yong|biao|hu|jun|wei|tao|bin|kai|rong|cheng|dong|gui|shan|zhi|hong|ran|tie|da)+$/i;
const HER_SYLLABLE =
  /^(?:mei|lan|ling|xia|yan|fang|hua|juan|xiu|ying|lian|yue|xue|lin|ting|na|li|qing|rou|die|zhen|hui|min|er|shu|yi)+$/i;
/** A name alone makes some likelier a woman or a man: a picture for "Marta" is likelier right as a woman's than as
 *  whoever the name happens to make. Undefined for a name that says nothing. */
export function femByName(name: string): boolean | undefined {
  const words = name
    .trim()
    .split(/\s+/)
    .map((word) => word.replace(/[^\p{L}'’-]/gu, ""))
    .filter(Boolean);
  const titled = worldTitleSex(name);
  if (titled) return titled === "woman";
  while (words.length > 1 && TITLE.test(words[0]!)) words.shift();
  const first = words[0] ?? "";
  if (words.length > 1 && words.length < 4 && SURNAME.test(first)) {
    const given = words.slice(1).join("");
    const his = HIS_SYLLABLE.test(given);
    if (his !== HER_SYLLABLE.test(given)) return !his;
  }
  if (/(?:wife|woman|maid|mistress)$/iu.test(first)) return true;
  if (HIS.test(first)) return false;
  return HER.test(first) || /(?:a|elle|enne|ette|ine|lyn|wen|ys)$/iu.test(first)
    ? true
    : ({ woman: true, man: false } as const)[worldNameSex(first)!];
}

/** A companion's look for their figure (figureLookQuery), the same wherever they are drawn: in the party, in the reserve
 *  and on the board they were hired from. */
export function companionLook(
  name: string,
  about: string | FigureLook | undefined,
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

/** Somebody of a kind, not a person with a name of their own. */
const isAnybody = (name: string) =>
  isNameless(name) || [WATCH, LABOR, HIRED, STRANGER].some((kind) => kind.test(name)) || /\d/.test(name);
/** The last person the fight's own reply brought in with no name ("it's a wiry young woman with a cropped head"), for the
 *  one foe with a name that nothing was told of (Sonnet company game, 2026-12-25: Dace was drawn as a bearded man). */
function broughtIn(name: string, story: readonly string[], foes: readonly string[]): string {
  const isUnknown = (foe: string) => {
    if (isAnybody(foe)) return false;
    const { firm, words } = tell(foe, story);
    return !firm && !words.length;
  };
  if (!isUnknown(name) || foes.some((foe) => foe !== name && isUnknown(foe))) return "";
  const nobody: Self = { exec: () => null, test: () => false };
  const sentences = sentencesOf(story.at(-1) ?? "").filter((sentence) => sentence.trim());
  const at = sentences.findLastIndex(
    (sentence) => STEPS_UP.test(sentence) && !peopleIn(sentence, selfOf(name) ?? nobody).some((each) => !each.own),
  );
  return at < 0 ? "" : steppedUp(sentences, at);
}

/** What the Game Master wrote of a foe's looks when the fight was set up ("red-haired woman knight in pale grey plate");
 *  nothing where that is an emoji or a picture's address. */
export const foeWords = (sprite: string | undefined) =>
  sprite && /\p{L}{3}/u.test(sprite) && !/^(?:https?:|data:|blob:|\/)|\.(?:png|webp|jpe?g|gif|avif)$/i.test(sprite)
    ? sprite
    : "";

/** How a foe looks: as the fight's own words have it, then as the story told, then as their name says. A beard in the name
 *  settles it. */
export function foeLook(
  name: string,
  story: readonly string[],
  said = "",
  everybody: readonly string[] = [],
  foes: readonly string[] = [name],
): FigureLook | undefined {
  const called = figureLook(name);
  // "🕺 gold-haired barefoot fae youth": the picture before the words says a man or a woman too, and they begin like a card's
  const sex = /[\u{1F57A}\u{1F468}\u{1F474}\u{1F9D4}\u{1F934}]|\u2642/u.test(said)
    ? false
    : /[\u{1F483}\u{1F469}\u{1F475}\u{1F478}]|\u2640/u.test(said)
      ? true
      : undefined;
  const words = said.replace(/^[^\p{L}]+/u, "");
  const plain = figureLook(/^(?:an?|the)\s/i.test(words) ? words : words && `a ${words}`);
  const known = plain.fem === undefined && sex !== undefined ? { ...plain, fem: sex } : plain;
  let told = lookTold(known, tell(name, story, undefined, false, everybody));
  const shown = Object.keys(plain).length ? "" : broughtIn(name, story, foes);
  if (shown) {
    const seen = figureLook(shown);
    const fem = known.fem ?? called.fem;
    if (fem === undefined || seen.fem === undefined || fem === seen.fem)
      told = withTold({ ...known, ...seen, ...(fem === undefined ? {} : { fem }) }, told);
  }
  const look: FigureLook = { ...called, ...told };
  if (called.beard) Object.assign(look, { fem: false, beard: called.beard });
  // told by their work alone, they come in what is worn to it, not in a gentleman's coat ("burly labourer, wet sleeves,
  // iron bar" had a tricorn and a sword, Sonnet company game, 2026-12-25)
  if (look.folk && !look.top && !look.fem) Object.assign(look, { top: "vest", topColor: look.topColor ?? "#5a4a3c" });
  const titled = worldTitleSex(name);
  if (titled) look.fem = titled === "woman";
  look.fem ??= toldGroup(story) ?? toldStranger(story);
  if (look.fem === undefined) delete look.fem;
  return Object.keys(look).length ? look : undefined;
}
