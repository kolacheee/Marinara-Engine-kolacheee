// Friendship with the people of the story, and romance (the owner, 2026-12-25: gifts people like or hate and small
// stories of their own; "romance should be locked behind player choice", never lost because somebody else was spent more
// time with). How a person feels about the player's character is one number: a townsperson's standing (their reputation),
// a companion's bond with the player (game-bonds.ts). Gifts, birthdays and the story move it. Romance is a choice of the
// player's at every step, and only the player ends one.
import { isJsonRecord } from "../utils/json-record.js";
import { readGmTagAttributes } from "../utils/skill-check-tag.js";
import { gameBondNamed } from "./game-bonds.js";
import { worldWareTrade } from "./world/shop-wares.js";
import type { WorldGatherKind } from "./world/gather.js";

export const GAME_GIFT_KINDS = Object.freeze([
  "meal",
  "wild",
  "paper",
  "charm",
  "dress",
  "arms",
  "remedy",
  "stuff",
] as const);
export type GameGiftKind = (typeof GAME_GIFT_KINDS)[number];
/** For the Game Master: "Mira loves ...". */
const KIND_WORDS: Record<GameGiftKind, string> = {
  meal: "good food and drink",
  wild: "things that grow (flowers, herbs, fruit)",
  paper: "books and writings",
  charm: "jewellery and trinkets",
  dress: "clothes",
  arms: "weapons and gear",
  remedy: "medicines and tonics",
  stuff: "useful odds and ends, materials and tools",
};
export type GameGiftTaste = "loves" | "likes" | "plain" | "hates";

/** What a thing is as a gift. `gathered`: the kind of spot it comes from, for what the land gives. */
export function gameGiftKind(name: string, category = "", gathered?: WorldGatherKind): GameGiftKind {
  if (gathered === "herb" || gathered === "crop") return "wild";
  if (gathered === "fish" || gathered === "game") return "meal";
  if (gathered) return "stuff";
  const trade = worldWareTrade(name, category);
  return trade === "ride" || trade === "music" || trade === "sundry" ? "stuff" : trade;
}

const keyOf = (name: string) => name.trim().toLowerCase();

/** What somebody loves, likes (two kinds) and hates to be given: the same every time for the same name. */
export function gameGiftTastes(name: string): { loves: GameGiftKind; likes: GameGiftKind[]; hates: GameGiftKind } {
  const left = [...GAME_GIFT_KINDS];
  let h = 2166136261;
  for (const letter of `gift:${keyOf(name)}`) h = Math.imul(h ^ letter.codePointAt(0)!, 16777619) >>> 0;
  const next = () => {
    h = Math.imul(h ^ (h >>> 13), 0x5bd1e995) >>> 0;
    return left.splice(h % left.length, 1)[0]!;
  };
  return { loves: next(), likes: [next(), next()], hates: next() };
}
export function gameGiftTaste(name: string, kind: GameGiftKind): GameGiftTaste {
  const tastes = gameGiftTastes(name);
  return kind === tastes.loves
    ? "loves"
    : tastes.likes.includes(kind)
      ? "likes"
      : kind === tastes.hates
        ? "hates"
        : "plain";
}

const GIFT_WORTH: Record<GameGiftTaste, number> = { loves: 14, likes: 7, plain: 3, hates: -8 };
/** What a gift does to how they feel. A birthday counts double, a fine piece a little more. */
export function gameGiftMoves(taste: GameGiftTaste, birthday: boolean, fine: boolean): number {
  const worth = GIFT_WORTH[taste] + (fine && taste !== "hates" ? 3 : 0);
  return birthday && worth > 0 ? worth * 2 : worth;
}
/** Gifts one person takes in a week. */
export const GAME_GIFTS_A_WEEK = 2;

export type GameFriendBand = "cold" | "stranger" | "known" | "friend" | "close" | "dear";
export const gameFriendBand = (value: number): GameFriendBand =>
  value <= -10
    ? "cold"
    : value < 10
      ? "stranger"
      : value < 30
        ? "known"
        : value < 60
          ? "friend"
          : value < 85
            ? "close"
            : "dear";
const BAND_WORDS: Record<GameFriendBand, string> = {
  cold: "is cold to",
  stranger: "hardly knows",
  known: "is getting to know",
  friend: "is a friend of",
  close: "is a close friend of",
  dear: "would trust their life to",
};

/** How they must feel before each chapter of their own small story is told. */
export const GAME_FRIEND_STORY_AT = Object.freeze([20, 45, 70]);

// ── Romance ──

export const GAME_ROMANCE_STAGES = Object.freeze(["interest", "courting", "together", "pledged"] as const);
export type GameRomanceStage = (typeof GAME_ROMANCE_STAGES)[number];
/** How somebody must feel before the player can ask for each step, and how many days since the one before. */
export const GAME_ROMANCE_NEEDS: Readonly<Record<GameRomanceStage, { value: number; days: number }>> = Object.freeze({
  interest: { value: -9, days: 0 },
  courting: { value: 25, days: 1 },
  together: { value: 50, days: 3 },
  pledged: { value: 80, days: 14 },
});

export interface GameFriend {
  /** The game days of the last gifts. */
  gifts?: number[];
  /** Kinds of gifts tried on them, so what the player has learnt of their taste. */
  tried?: GameGiftKind[];
  /** Chapters of their own story told before this session. */
  told?: number;
  romance?: { stage: GameRomanceStage; since: number };
}
/** Kept in the game's metadata as `gameFriends`, by lower-case name. */
export type GameFriendBook = Record<string, GameFriend>;

export function gameFriendBook(meta: Record<string, unknown> | null | undefined): GameFriendBook {
  const out: GameFriendBook = {};
  for (const [name, kept] of Object.entries(isJsonRecord(meta?.gameFriends) ? meta.gameFriends : {})) {
    if (!isJsonRecord(kept)) continue;
    const romance = isJsonRecord(kept.romance) ? kept.romance : null;
    const stage = GAME_ROMANCE_STAGES.find((each) => each === romance?.stage);
    out[keyOf(name)] = {
      ...(Array.isArray(kept.gifts) ? { gifts: kept.gifts.filter((day) => typeof day === "number") } : {}),
      ...(Array.isArray(kept.tried)
        ? { tried: GAME_GIFT_KINDS.filter((kind) => (kept.tried as unknown[]).includes(kind)) }
        : {}),
      ...(typeof kept.told === "number" ? { told: kept.told } : {}),
      ...(stage ? { romance: { stage, since: typeof romance!.since === "number" ? romance!.since : 1 } } : {}),
    };
  }
  return out;
}

/** The step after the one a romance is at, and what it still needs. Null when there is none. */
export function gameRomanceNext(
  friend: GameFriend | undefined,
  value: number,
  day: number,
): { stage: GameRomanceStage; ready: boolean; wait?: "closeness" | "days" } | null {
  const now = friend?.romance;
  const stage = GAME_ROMANCE_STAGES[now ? GAME_ROMANCE_STAGES.indexOf(now.stage) + 1 : 0];
  if (!stage) return null;
  const needs = GAME_ROMANCE_NEEDS[stage];
  const wait = value < needs.value ? "closeness" : now && day - now.since < needs.days ? "days" : undefined;
  return { stage, ready: !wait, ...(wait ? { wait } : {}) };
}

const YOUNG =
  "child|boy|girl|kid|toddler|teen(?:ager)?|schoolgirl|schoolboy|urchin|infant|baby|adolescent|youngster|lad|lass";
const UNDER =
  "one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen";
const JOIN = "(?!(?:whose|who|with|of|for|and|to|from|in|after|by)\\b)";
/** Words that give an age under eighteen. */
const MINOR_AGE = [
  /\b(?:teenaged?|underaged?|preteen|adolescent|in (?:his|her|their) (?:early |mid |late )?teens|minor child)\b/iu,
  new RegExp(`\\b(?:\\d|1[0-7]|${UNDER})[- ]years?[- ]old\\b`, "iu"),
  new RegExp(
    `\\bage[ds]?\\b["':\\s]*(?:of\\s+)?(?:\\d|1[0-7]|${UNDER})\\b(?!\\s*(?:hundred|thousand|centur|decades?|[-–]))`,
    "iu",
  ),
];
/** What a child is called, which some call the grown as well ("a serving girl"): an adult age beside it settles it. */
const MINOR_WORD = [
  new RegExp(`^\\s*["']?(?:an?|the)?\\s*(?:${JOIN}[\\p{L}-]+,?\\s+){0,4}(?:${YOUNG})\\b`, "iu"),
  new RegExp(
    `\\b(?:is|as) (?:an?|the|only an?|just an?|still an?) (?:${JOIN}[\\p{L}-]+,?\\s+){0,3}(?:${YOUNG})\\b`,
    "iu",
  ),
];
const GROWN =
  /\b(?:in (?:his|her|their) (?:early |mid |late )?(?:twenties|thirties|forties|fifties|sixties|seventies|eighties)|(?:1[89]|[2-9]\d|\d{3,})[- ]years?[- ]old|age[ds]?\b["':\s]*(?:1[89]|[2-9]\d|\d{3,})|twenty|thirty|forty|fifty|sixty|adult|grown (?:man|woman))\b/iu;
/** Whether what is written of somebody says they are not an adult. Each text is read by itself. Nobody it fits can ever
 *  be courted; the Game Master can say so too (step="never"). */
export function gameToldMinor(about: readonly string[]): boolean {
  if (about.some((text) => MINOR_AGE.some((each) => each.test(text)))) return true;
  return !about.some((text) => GROWN.test(text)) && about.some((text) => MINOR_WORD.some((each) => each.test(text)));
}

export interface GameFriendTold {
  /** Chapters of each person's story the replies told. */
  told: Record<string, number>;
  /** Whom the player's own words began to court, asked about until the player answers. */
  asked: string[];
  /** Who can never be courted. */
  never: string[];
}
const TAG = /\[(friend|romance):([^[\]]*)\]/giu;
/** What the replies say of friends: `[friend: name="" told="1"]`, `[romance: with="" step="asked|never"]`. An asking is
 *  read from the latest replies only. */
export function gameFriendsTold(replies: readonly string[], names: readonly string[]): GameFriendTold {
  const out: GameFriendTold = { told: {}, asked: [], never: [] };
  replies.forEach((reply, index) => {
    for (const [, tag, body] of reply.matchAll(TAG)) {
      const values = new Map(
        readGmTagAttributes(body ?? "").map((each) => [
          each.key.trim().toLowerCase(),
          each.rawValue.trim().replace(/^["']|["']$/gu, ""),
        ]),
      );
      const who = gameBondNamed(names, values.get("name") ?? values.get("with"));
      if (!who) continue;
      if (tag!.toLowerCase() === "friend") {
        const chapter = Number(values.get("told"));
        if (chapter >= 1 && chapter <= GAME_FRIEND_STORY_AT.length)
          out.told[keyOf(who)] = Math.max(out.told[keyOf(who)] ?? 0, Math.round(chapter));
      } else if (values.get("step")?.toLowerCase() === "never") out.never.push(who);
      else if (values.get("step")?.toLowerCase() === "asked" && index >= replies.length - 4) out.asked.push(who);
    }
  });
  return { ...out, asked: [...new Set(out.asked)], never: [...new Set(out.never)] };
}

export interface GameFriendNow {
  name: string;
  companion: boolean;
  value: number;
  /** Chapters of their story told so far. */
  told: number;
  romance?: GameRomanceStage;
  never?: boolean;
  /** A companion the maker wrote and nothing has moved yet: how close they are is in the maker's words, not here. */
  untold?: boolean;
  /** With the party, or in the scene the last reply told. */
  here: boolean;
}

const STAGE_WORDS: Record<GameRomanceStage, string> = {
  interest:
    "the player has shown an interest: they may notice, flirt back, be shy or careful, as they are. No declaration, no kiss",
  courting: "they are courting: time alone, small gestures, a first kiss when a scene earns it",
  together: "they are together, and everyone near them knows it",
  pledged: "they are pledged to each other for good",
};
const CHAPTERS = [
  "something from their life they rarely speak of",
  "a trouble of their own they could use a hand with",
  "how it comes out, and what they make of their life after it",
];

/** For the Game Master: how the people near feel about the player's character, whose own story is ready to be told, and
 *  the rules of romance. */
export function gameFriendsText(people: readonly GameFriendNow[], player: string, pairing: boolean): string {
  const near = people.filter((each) => each.here);
  const felt = near.filter((each) => !each.untold && (each.companion || gameFriendBand(each.value) !== "stranger"));
  const ready = near.find(
    (each) =>
      !each.companion && each.told < GAME_FRIEND_STORY_AT.length && each.value >= GAME_FRIEND_STORY_AT[each.told]!,
  );
  const courted = people.filter((each) => each.romance);
  return [
    ...(felt.length
      ? [
          `How those here feel about ${player}: ${felt
            .slice(0, 14)
            .map((each) => `${each.name} ${BAND_WORDS[gameFriendBand(each.value)]} ${player}`)
            .join(
              "; ",
            )}. Friends seek ${player} out, remember what was said, tease, worry and ask for things; strangers do not.`,
        ]
      : []),
    ...(people.some((each) => each.companion)
      ? [
          `When something happens between ${player} and a companion, move it like any bond: [bond: a="${player}" b="Name" by="-20 to 20" why="a few words"].`,
        ]
      : []),
    ...(ready
      ? [
          `${ready.name} trusts ${player} enough for part ${ready.told + 1} of 3 of a small story of their own: ${CHAPTERS[ready.told]}. Invent it from who they are, keep it small and human, and let it come up when a scene has room. Once it is told, add [friend: name="${ready.name}" told="${ready.told + 1}"].`,
        ]
      : []),
    `Romance is the player's choice alone. ${
      courted.length
        ? `The player has chosen: ${courted.map((each) => `${each.name}, ${STAGE_WORDS[each.romance!]}`).join("; ")}. Go no further than that with any of them until the player takes the next step, however well a scene goes, and never let one of them break it off, stray, or be paired with somebody else; a quarrel can be mended.`
        : "The player has chosen nobody."
    } Everyone else is a friend, an ally or neither: none of them confesses love to ${player}, kisses them or pines for them, and friendship is not a rival to any romance: nobody is lost to ${player} because time was spent with others. If the player's own words clearly court somebody not listed, let that person answer warmly without settling anything, and add [romance: with="Name" step="asked"], so the player is asked if they mean it. Only adults: if it is anyone who is or might be under eighteen, nothing romantic happens at all and you add [romance: with="Name" step="never"].`,
    ...(people.filter((each) => each.companion).length > 1
      ? [
          pairing
            ? `Companions may fall for one another when the story brings them to it, slowly${courted.length ? `, but never ${courted.map((each) => each.name).join(" or ")}` : ""}.`
            : "Companions do not fall in love with one another: the player has that turned off.",
        ]
      : []),
  ].join("\n");
}

/** One person the player can get to know, for the journal. */
export interface GameFriendRow {
  name: string;
  companion: boolean;
  band: GameFriendBand;
  /** What their gifts taught the player. */
  tastes: Array<{ kind: GameGiftKind; taste: GameGiftTaste }>;
  birthday?: true;
  here: boolean;
  /** Why no gift can be given now. */
  noGift?: "away" | "enough" | "today";
  romance?: GameRomanceStage;
  /** The next step the player can ask for, or what it waits for; left out for anybody who cannot be courted. */
  next?: { stage: GameRomanceStage; ready: boolean; wait?: "closeness" | "days" };
  /** The story asks the player if they mean it. */
  asked?: true;
}

/** What the Game Master is told on the turn that gives a gift. */
export const gameGiftNote = (gift: {
  player: string;
  to: string;
  item: string;
  taste: GameGiftTaste;
  kind: GameGiftKind;
  birthday: boolean;
}) =>
  `${gift.player} gives ${gift.to} ${gift.item}. The Engine has taken it from the bags and counted what it does between them, so add no inventory, reputation or bond tag for it. ${gift.to} ${
    gift.taste === "plain" ? "has no strong feelings about" : gift.taste
  } ${KIND_WORDS[gift.kind]}${gift.birthday ? ", and today is their birthday" : ""}: show it in what they do and say, in their own way${gift.taste === "hates" ? ", even if they are polite about it" : ""}.`;

/** What the Game Master is told on the turn that takes a step in a romance, or ends one. */
export function gameRomanceNote(
  step: GameRomanceStage | "end" | "only",
  player: string,
  name: string,
  others: string[],
): string {
  if (step === "end")
    return `The player ends the romance with ${name}. ${name} takes it as they would, with dignity, and can stay a friend. It is over: do not reopen it.`;
  if (step === "only")
    return `${player} promises to be with ${name} alone. ${others.length ? `What was with ${others.join(" and ")} is over, and they are told or hear of it; they take it as they would. ` : ""}It is ${player}'s own choice, and ${name} knows what it means.`;
  const asks: Record<GameRomanceStage, string> = {
    interest: `The player shows ${name} that they are interested in them. ${name} notices; nothing is settled.`,
    courting: `The player asks ${name} to be courted, or asks them out. ${name} has come to feel the same and says yes, in their own way.`,
    together: `The player asks ${name} to be together. ${name} wants it too and says yes, in their own way.`,
    pledged: `The player asks ${name} to pledge themselves to each other for good (a marriage, an oath, a shared home: what fits the world). ${name} says yes.`,
  };
  return asks[step];
}
