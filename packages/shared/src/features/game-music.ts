// Music the party makes (fork, the owner 2027-01-02): performing in streets and inns for tips, the song each member plays,
// tipping a band to play a request, and an evening of music at home or in camp. Pure: the server rolls and pays, the
// towns show who plays. Instruments are goods (world/instruments.ts); the skill is the life skill "performing".
import type { GameInventoryQuality, GameInventoryStack } from "../utils/game-inventory-stacks.js";
import { gameInventoryBagKey } from "../utils/game-inventory-stacks.js";
import { recordOrEmpty } from "../utils/json-record.js";
import { gameGearKey } from "./game-gear-colors.js";
import { worldHomesPendingFromMetadata, WORLD_HOMES_PENDING_MAX } from "./world/homes.js";
import { worldInstrumentNamed } from "./world/instruments.js";

export const GAME_PERFORM_PLACES = Object.freeze(["street", "inn"] as const);
export type GamePerformPlace = (typeof GAME_PERFORM_PLACES)[number];

/** How long one performance takes, and how many a town will listen to in a day. */
export const GAME_PERFORM_MINUTES = 60;
export const GAME_PERFORM_A_DAY = 3;
/** What each further performance of the day draws beside the first. */
const TIRED = [1, 0.6, 0.35];

// ── A song of their own for each member ──

/** Made-up tunes only, none of the player's songs. */
export const GAME_SONG_NONE = "none";
/** The song the player chose for a member: a path in the songs folder, `none` for made-up tunes, or undefined for any song that fits. */
export function gameMemberSong(meta: Record<string, unknown> | null | undefined, name: string): string | undefined {
  const all = recordOrEmpty(meta?.gameMemberSongs);
  const key = gameGearKey(name);
  const song = Object.hasOwn(all, key) ? all[key] : undefined;
  return typeof song === "string" && song ? song : undefined;
}
/** Everybody's songs with one member's changed, for the chat's metadata. */
export function gameMemberSongsWith(
  meta: Record<string, unknown> | null | undefined,
  name: string,
  song: string | null,
): Record<string, string> {
  const key = gameGearKey(name);
  const others = Object.entries(recordOrEmpty(meta?.gameMemberSongs)).filter(
    (each): each is [string, string] => each[0] !== key && typeof each[1] === "string" && !!each[1],
  );
  return Object.fromEntries([...others, ...(song && key ? [[key, song] as [string, string]] : [])].slice(-100));
}

// ── Who can play ──

export interface GameInstrumentHeld {
  key: string;
  name: string;
  quality?: GameInventoryQuality;
}
const WORTH: Record<GameInventoryQuality | "common", number> = { crude: -1.5, common: 0, fine: 1, masterwork: 2 };

/** The instrument somebody plays: one they have equipped, else the best in their bag. `name` is undefined for the player,
 *  whose own things name no holder. */
export function gameInstrumentHeld(
  stacks: readonly GameInventoryStack[],
  name: string | undefined,
): GameInstrumentHeld | undefined {
  const bag = name === undefined ? undefined : gameInventoryBagKey(name);
  let best: { held: GameInstrumentHeld; worth: number } | undefined;
  for (const stack of stacks) {
    if ((stack.holder ? gameInventoryBagKey(stack.holder) : undefined) !== bag || stack.quantity < 1) continue;
    const key = worldInstrumentNamed(stack.name);
    if (!key) continue;
    const worth = (stack.equipped ? 10 : 0) + WORTH[stack.quality ?? "common"];
    if (!best || worth > best.worth)
      best = { held: { key, name: stack.name, ...(stack.quality ? { quality: stack.quality } : {}) }, worth };
  }
  return best?.held;
}

// ── A name as a musician ──

/** How well a town knows the party's music, from 0 to 100, by the town's id (game metadata `gameMusic.fame`). */
export type GameMusicFameBand = "unknown" | "noticed" | "liked" | "loved";
export const gameMusicFameBand = (fame: number): GameMusicFameBand =>
  fame >= 70 ? "loved" : fame >= 40 ? "liked" : fame >= 15 ? "noticed" : "unknown";
/** A town that has come this far to like the party's music thinks better of the party for it (its rulers too). */
export const GAME_MUSIC_FAME_MARKS: readonly number[] = Object.freeze([40, 70]);

export interface GameMusicKept {
  /** The day and town the performances below were given in. */
  day: number;
  town: string;
  sets: number;
  fame: Record<string, number>;
  /** The last day of an evening of music. */
  evening?: number;
}
export function gameMusicKept(
  meta: Record<string, unknown> | null | undefined,
  now: { day: number; town: string },
): GameMusicKept {
  const kept = recordOrEmpty(meta?.gameMusic);
  const today = kept.day === now.day && kept.town === now.town;
  const fame = Object.fromEntries(
    Object.entries(recordOrEmpty(kept.fame)).filter(
      (each): each is [string, number] => typeof each[1] === "number" && Number.isFinite(each[1]),
    ),
  );
  return {
    ...now,
    sets: today && typeof kept.sets === "number" ? kept.sets : 0,
    fame,
    ...(typeof kept.evening === "number" ? { evening: kept.evening } : {}),
  };
}

/** The town's rulers hear that its people like the party's music: a good turn to them, written into the world with the next
 *  reply, as the player's own changes are (homes.ts). */
export function addGameMusicTags(
  meta: Record<string, unknown>,
  keeper: string,
  note: string,
): { gameHomesPending?: string[] } {
  const pending = worldHomesPendingFromMetadata(meta);
  const plain = (text: string) => text.replace(/["\[\]]/gu, "").slice(0, 160);
  return pending.length >= WORLD_HOMES_PENDING_MAX
    ? {}
    : { gameHomesPending: [...pending, `[world: deed="help" group="${plain(keeper)}" note="${plain(note)}"]`] };
}

// ── The performance ──

/** When there is anybody to play to: the street by day and evening, an inn from noon until late. */
export const gamePerformOpen = (place: GamePerformPlace, hour: number): boolean =>
  place === "street" ? hour >= 7 && hour < 22 : hour >= 12 || hour < 1;

/** How many people stop to listen. `rank` is the settlement's size (0 is a hamlet). */
export function gamePerformCrowd(at: {
  place: GamePerformPlace;
  rank: number;
  hour: number;
  fame: number;
  sets: number;
  festival: boolean;
}): number {
  const busy =
    at.place === "street" ? (at.hour >= 10 && at.hour < 19 ? 1 : 0.6) : at.hour >= 18 || at.hour < 1 ? 1.2 : 0.6;
  const people = 7 + 6 * Math.min(6, Math.max(0, at.rank));
  return Math.max(
    2,
    Math.round(
      people *
        busy *
        (0.7 + at.fame / 80) *
        (at.festival ? 1.6 : 1) *
        (TIRED[Math.min(TIRED.length - 1, at.sets)] ?? 1),
    ),
  );
}

export type GamePerformResult = "poor" | "fair" | "good" | "superb";
const RESULTS: Record<GamePerformResult, { tips: number; fame: number }> = {
  poor: { tips: 0.4, fame: -2 },
  fair: { tips: 1, fame: 2 },
  good: { tips: 1.5, fame: 4 },
  superb: { tips: 2.2, fame: 7 },
};

/** How it went: the best player leads, a good instrument helps, each further player fills out the sound, and luck does the
 *  rest. `roll` is from 0 to 1. `everyday` is an everyday price in the game's money. */
export function gamePerform(args: {
  players: ReadonlyArray<{ level: number; quality?: GameInventoryQuality }>;
  crowd: number;
  everyday: number;
  roll: number;
}): { result: GamePerformResult; tips: number; fame: number } {
  const each = args.players.map(({ level, quality }) => level + WORTH[quality ?? "common"]).sort((a, b) => b - a);
  const skill = (each[0] ?? 0) + Math.min(1.5, 0.5 * (each.length - 1));
  const score = skill + args.roll * 6 - 3;
  const result: GamePerformResult = score < 0 ? "poor" : score < 4.5 ? "fair" : score < 8.5 ? "good" : "superb";
  const { tips, fame } = RESULTS[result];
  return {
    result,
    tips: Math.max(1, Math.round(args.everyday * 0.03 * args.crowd * (0.6 + 0.14 * Math.max(0, skill)) * tips)),
    fame,
  };
}
/** How hard it is to play to a crowd, for what the players learn. */
export const gamePerformDifficulty = (crowd: number): number => Math.min(10, 1 + Math.round(crowd / 6));

/** What a band asks to play a song somebody chooses. */
export const gameRequestTip = (everyday: number): number => Math.max(1, Math.round(everyday * 0.15));

// ── An evening of music ──

/** What an evening with music does for every companion who hears it: more when the player knows their craft. */
export const gameEveningLift = (level: number): number => (level >= 6 ? 2 : 1);
export const GAME_EVENING_MINUTES = 30;

// ── What the game's server and its screens say to each other ──

export type GameMusicMove =
  { kind: "perform"; place: GamePerformPlace; names: string[]; song?: string } | { kind: "request"; song: string };

export interface GameMusicView {
  town: string | null;
  members: Array<{ name: string; level: number; instrument: GameInstrumentHeld | null }>;
  fame: number;
  left: number;
  open: Record<GamePerformPlace, boolean>;
  crowd: Record<GamePerformPlace, number>;
  tip: { said: string; can: boolean } | null;
  purse?: string;
  /** The time after a performance. */
  time?: string;
  last?: {
    result: GamePerformResult;
    crowd: number;
    said: string;
    fame: GameMusicFameBand;
    /** The town's opinion rose to this. */
    rose?: boolean;
    learned?: Array<{ name: string; level: number }>;
  };
}
