import { gameInDungeon, gameRosterPlace } from "./game-roster-place.js";
// Game: moving companions between the active party and the reserve (hookup plan, phase 9). The rules are shared
// (game-companion-roster.ts); here they are applied to the freshest committed metadata, with the chat's own
// characterIds mirror, and no model call.
import { z } from "zod";
import {
  gameCampSize,
  GAME_PARTY_SIZE,
  companyAway,
  companyFromMetadata,
  gameReservesFromMetadata,
  gameRosterCall,
  gameRosterRest,
  gameRosterSwap,
  type GameReserve,
  type GameRosterRefusal,
  type GameSetupConfig,
} from "@marinara-engine/shared";
import type { DB } from "../../db/connection.js";
import { isPartyNpcId } from "../generation/game-party-utils.js";
import { createCharactersStorage } from "../storage/characters.storage.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { parseMeta } from "./game-chat-records.js";
import {
  buildPartyNpcId,
  findExistingGameCharacterCardIndex,
  getStoredPartyCharacterIds,
  syncSetupConfigPartyIds,
} from "./game-party-roster.js";

export const gameRosterMoveSchema = z
  .object({
    chatId: z.string().min(1),
    /** The active member who goes to the reserve. */
    rest: z.string().min(1).optional(),
    /** The reserve who joins the active party. With both, they change places. */
    call: z.string().min(1).optional(),
  })
  .refine((move) => move.rest || move.call, "Say who rests or who joins");

export type GameRosterMoveRefusal = GameRosterRefusal | "fighting" | "dungeon" | "captive";

export interface GameRosterMoveInput {
  /** Fresh metadata read inside the patchMetadata queue. */
  current: Record<string, unknown>;
  chatCharacterIds: string[];
  rest?: { id: string; name: string };
  call?: string;
  placeId?: string;
}

/** The move as a metadata patch, or why it can't be made. */
export function moveInGameMetadata(input: GameRosterMoveInput):
  | {
      ok: true;
      patch: {
        gameSetupConfig: GameSetupConfig;
        gamePartyCharacterIds: string[];
        gameCharacterCards: Array<Record<string, unknown>>;
        gameReserves: GameReserve[];
      };
      characterIds: string[];
    }
  | { ok: false; why: GameRosterMoveRefusal } {
  const { current, rest, call } = input;
  // who fights is settled when a fight starts; nobody walks in or out of one
  if (current.gameActiveState === "combat") return { ok: false, why: "fighting" };
  // the camp and the towns are outside: nobody reaches the party, or is sent back, until it leaves the dungeon
  if (gameInDungeon(current)) return { ok: false, why: "dungeon" };
  // someone held captive comes back only once freed, by a fight won where they are held or a ransom
  if (call && companyFromMetadata(current).members[call]?.captive) return { ok: false, why: "captive" };
  // someone sent with a company cart is on its road until it arrives (playtest 2026-12-22: they could be called in)
  if (call && companyAway(companyFromMetadata(current), call)) return { ok: false, why: "elsewhere" };
  const setup = (current.gameSetupConfig ?? {}) as GameSetupConfig;
  const cards = Array.isArray(current.gameCharacterCards)
    ? (current.gameCharacterCards as Array<Record<string, unknown>>)
    : [];
  const roster = {
    partyIds: getStoredPartyCharacterIds(current, setup, input.chatCharacterIds),
    cards,
    reserves: gameReservesFromMetadata(current),
    campSize: gameCampSize(current),
  };
  // the card may carry a shorter or longer form of the member's name; the reserve keeps the card's own
  const cardName = rest && cards[findExistingGameCharacterCardIndex(cards, rest.name)]?.name;
  const out = rest && {
    id: rest.id,
    name: typeof cardName === "string" ? cardName : rest.name,
  };
  const at = { size: GAME_PARTY_SIZE, placeId: input.placeId };
  const change =
    out && call
      ? gameRosterSwap(roster, out, call, at)
      : out
        ? gameRosterRest(roster, out)
        : gameRosterCall(roster, call ?? "", at);
  if (!change.ok) return change;
  const { partyIds, cards: nextCards, reserves } = change.roster;
  return {
    ok: true,
    patch: {
      gameSetupConfig: syncSetupConfigPartyIds(setup, partyIds),
      gamePartyCharacterIds: partyIds,
      gameCharacterCards: nextCards,
      gameReserves: reserves,
    },
    characterIds: partyIds.filter((id) => !isPartyNpcId(id)),
  };
}

class RosterRefused extends Error {
  constructor(readonly why: GameRosterMoveRefusal) {
    super(why);
  }
}

export const parseGameJsonList = (raw: unknown): string[] => {
  try {
    const list: unknown = typeof raw === "string" ? JSON.parse(raw) : raw;
    return Array.isArray(list) ? list.filter((id): id is string => typeof id === "string") : [];
  } catch {
    return [];
  }
};

/** What an active member is called: a library character's own name, or the game's name for one of its people. */
export async function gameRosterMemberName(db: DB, meta: Record<string, unknown>, id: string): Promise<string | null> {
  if (isPartyNpcId(id)) {
    const people = [meta.gameNpcs, meta.gameCharacterCards].flatMap((list) => (Array.isArray(list) ? list : []));
    const found = people.find(
      (one: { name?: unknown }) => typeof one?.name === "string" && buildPartyNpcId(one.name) === id,
    );
    return (found as { name: string } | undefined)?.name.trim() ?? null;
  }
  const [row] = await createCharactersStorage(db).getByIds([id]);
  if (!row) return null;
  const data = parseMeta(row.data);
  return typeof data.name === "string" && data.name.trim() ? data.name.trim() : null;
}

export async function moveGameRoster(db: DB, move: z.infer<typeof gameRosterMoveSchema>) {
  const chats = createChatsStorage(db);
  const chat = await chats.getById(move.chatId);
  if (!chat || (chat.mode as string) !== "game") return { ok: false as const, why: "no-game" as const };
  const meta = parseMeta(chat.metadata);
  const restName = move.rest ? await gameRosterMemberName(db, meta, move.rest) : null;
  if (move.rest && !restName) return { ok: false as const, why: "not-in-party" as const };
  try {
    const sessionChat = await chats.patchMetadataWithCharacterIds(move.chatId, async (current) => {
      const moved = moveInGameMetadata({
        current: current as Record<string, unknown>,
        chatCharacterIds: parseGameJsonList(chat.characterIds),
        placeId: (await gameRosterPlace(db, move.chatId, current)).id,
        ...(move.rest && restName ? { rest: { id: move.rest, name: restName } } : {}),
        ...(move.call ? { call: move.call } : {}),
      });
      // thrown, so a refused move writes nothing
      if (!moved.ok) throw new RosterRefused(moved.why);
      const company = companyFromMetadata(current);
      if (move.call) delete company.members[move.call];
      if (move.rest) {
        const time = current.gameTime as { day: number; hour: number; minute: number } | undefined;
        company.members[move.rest] = {
          since: time ? time.day * 1440 + time.hour * 60 + time.minute : 1440,
          wagePerDay: 0,
          morale: 50,
        };
      }
      return { metadata: { ...moved.patch, gameCompany: company }, characterIds: moved.characterIds };
    });
    return { ok: true as const, sessionChat };
  } catch (error) {
    if (error instanceof RosterRefused) return { ok: false as const, why: error.why };
    throw error;
  }
}
