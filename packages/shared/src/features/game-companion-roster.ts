// Companion roster (hookup plan, phase 9; the owner 2026-12-22): a game holds more companions than its active party
// has room for. The active party stays what it was (gamePartyCharacterIds and gameCharacterCards), so everything
// that counts it (fights, food, wages, the Game Master) needs no change; a companion in reserve is kept whole beside
// it, card and all, and swapping moves them across. No model call.
import { isJsonRecord } from "../utils/json-record.js";
import { trimmedStringOrEmpty } from "../utils/trimmed-string.js";

/** The active party, the player included (the owner, 2026-12-22: four in every game). */
export const GAME_PARTY_SIZE = 4;
/** The whole company, active party and player included: a small guild. */
export const GAME_COMPANY_MAX = 24;
/** Reserves the party's own camp has room for; more need a bed somewhere. */
export const GAME_CAMP_RESERVES = 4;

/** Where a companion in reserve is: with the party's own camp, or posted to a place on the world map. */
export type GameReservePost = { kind: "camp" } | { kind: "place"; placeId: string };

export interface GameReserve {
  /** The party id: a library character's, or `npc:<slug>`. */
  id: string;
  name: string;
  /** Their game card as it was when they left the active party; null when they never had one. */
  card: Record<string, unknown> | null;
  post: GameReservePost;
}

export interface GameRoster {
  partyIds: string[];
  cards: Array<Record<string, unknown>>;
  reserves: GameReserve[];
  /** The camp's room, when it is not the usual four (a ship's berths). */
  campSize?: number;
}

/** Why a change to the roster was refused; the client says it in the player's language. */
export type GameRosterRefusal = "full" | "not-in-party" | "not-in-reserve" | "elsewhere" | "already-here" | "crowded";
export type GameRosterChange = { ok: true; roster: GameRoster } | { ok: false; why: GameRosterRefusal };

const nameKey = (value: unknown): string => trimmedStringOrEmpty(value).normalize("NFKC").toLowerCase();

/** Room left in the active party beside the player. A game begun before the limit may hold more than it: nobody is
 *  sent away for that, but nobody joins until there is room. */
export function gamePartyRoom(size: number, partyIds: readonly string[]): number {
  return Math.max(0, size - 1 - partyIds.length);
}

/** Room for one more person anywhere in the company. */
export function gameCompanyRoom(roster: Pick<GameRoster, "partyIds" | "reserves">): number {
  return Math.max(0, GAME_COMPANY_MAX - 1 - roster.partyIds.length - roster.reserves.length);
}

/** Room for one more reserve in the party's camp. */
export function gameCampRoom(
  reserves: readonly Pick<GameReserve, "post">[],
  /** The camp's room: four, or more aboard a ship with the beds for them (ships/lodgings.ts gameCampSize). */
  size = GAME_CAMP_RESERVES,
): number {
  return Math.max(0, size - reserves.filter((each) => each.post.kind === "camp").length);
}

export function gameReservesFromMetadata(meta: Record<string, unknown> | null | undefined): GameReserve[] {
  if (!Array.isArray(meta?.gameReserves)) return [];
  const seen = new Set<string>();
  return meta.gameReserves.flatMap((raw): GameReserve[] => {
    if (!isJsonRecord(raw)) return [];
    const id = trimmedStringOrEmpty(raw.id);
    const name = trimmedStringOrEmpty(raw.name);
    if (!id || !name || seen.has(id)) return [];
    seen.add(id);
    const placeId = isJsonRecord(raw.post) && raw.post.kind === "place" ? trimmedStringOrEmpty(raw.post.placeId) : "";
    return [
      {
        id,
        name,
        card: isJsonRecord(raw.card) ? raw.card : null,
        post: placeId ? { kind: "place", placeId } : { kind: "camp" },
      },
    ];
  });
}

/** Whether the party can reach a reserve now: one who travels with it always, a posted one only at their place. */
export function gameReserveHere(reserve: Pick<GameReserve, "post">, placeId: string | null | undefined): boolean {
  return reserve.post.kind === "camp" || (!!placeId && reserve.post.placeId === placeId);
}

/** Sends an active member to the reserve, with their card. */
export function gameRosterRest(
  roster: GameRoster,
  member: { id: string; name: string },
  post: GameReservePost = { kind: "camp" },
): GameRosterChange {
  if (!roster.partyIds.includes(member.id)) return { ok: false, why: "not-in-party" };
  if (post.kind === "camp" && !gameCampRoom(roster.reserves, roster.campSize)) return { ok: false, why: "crowded" };
  const at = roster.cards.findIndex((card) => nameKey(card.name) === nameKey(member.name));
  return {
    ok: true,
    roster: {
      partyIds: roster.partyIds.filter((id) => id !== member.id),
      cards: roster.cards.filter((_, index) => index !== at),
      reserves: [
        ...roster.reserves.filter((each) => each.id !== member.id),
        {
          id: member.id,
          name: member.name,
          card: roster.cards[at] ?? null,
          post,
        },
      ],
    },
  };
}

/** Brings a reserve into the active party, where they are and there is room. */
export function gameRosterCall(
  roster: GameRoster,
  id: string,
  at: { size: number; placeId?: string | null },
): GameRosterChange {
  const reserve = roster.reserves.find((each) => each.id === id);
  if (!reserve) return { ok: false, why: "not-in-reserve" };
  if (roster.partyIds.includes(id)) return { ok: false, why: "already-here" };
  if (!gameReserveHere(reserve, at.placeId)) return { ok: false, why: "elsewhere" };
  if (!gamePartyRoom(at.size, roster.partyIds)) return { ok: false, why: "full" };
  const others = roster.cards.filter((card) => nameKey(card.name) !== nameKey(reserve.name));
  return {
    ok: true,
    roster: {
      partyIds: [...roster.partyIds, id],
      cards: reserve.card ? [...others, reserve.card] : roster.cards,
      reserves: roster.reserves.filter((each) => each.id !== id),
    },
  };
}

/** One out, one in, as a single change: refused whole, never half done. The one who leaves takes the other's post,
 *  so a swap at a home leaves someone there. */
export function gameRosterSwap(
  roster: GameRoster,
  out: { id: string; name: string },
  inId: string,
  at: { size: number; placeId?: string | null },
): GameRosterChange {
  const reserve = roster.reserves.find((each) => each.id === inId);
  if (!reserve) return { ok: false, why: "not-in-reserve" };
  // the one coming in frees their bed first, so a full camp still swaps
  const others = {
    ...roster,
    reserves: roster.reserves.filter((each) => each.id !== inId),
  };
  const left = gameRosterRest(others, out, reserve.post);
  const rested: GameRosterChange = left.ok
    ? {
        ok: true,
        roster: {
          ...left.roster,
          reserves: [reserve, ...left.roster.reserves],
        },
      }
    : left;
  if (!rested.ok) return rested;
  // a party over the limit from before it existed may still swap one for one
  const size = Math.max(at.size, roster.partyIds.length + 1);
  return gameRosterCall(rested.roster, inId, { ...at, size });
}

/** Read the active party through its existing lists. Reserves keep their cards separately; exclude them
 * even from a stale chat mirror or card list. Older games may have more than four active members. */
export function activeGamePartyFromMetadata(
  meta: Record<string, unknown> | null | undefined,
  fallbackIds: readonly string[] = [],
): Pick<GameRoster, "partyIds" | "cards"> {
  const reserves = gameReservesFromMetadata(meta);
  const reserveIds = new Set(reserves.map((reserve) => reserve.id));
  const reserveNames = new Set(
    reserves.flatMap((reserve) => [nameKey(reserve.name), nameKey(reserve.card?.name)]).filter(Boolean),
  );
  const setup = isJsonRecord(meta?.gameSetupConfig) ? meta.gameSetupConfig : {};
  const rawIds = Array.isArray(meta?.gamePartyCharacterIds)
    ? meta.gamePartyCharacterIds
    : [...(Array.isArray(setup.partyCharacterIds) ? setup.partyCharacterIds : []), ...fallbackIds];
  return {
    partyIds: [
      ...new Set(rawIds.filter((id): id is string => typeof id === "string" && !!id.trim() && !reserveIds.has(id))),
    ],
    cards: (Array.isArray(meta?.gameCharacterCards) ? meta.gameCharacterCards : []).filter(
      (card): card is Record<string, unknown> => isJsonRecord(card) && !reserveNames.has(nameKey(card.name)),
    ),
  };
}

export const activeGamePartyIds = (
  meta: Record<string, unknown> | null | undefined,
  fallbackIds: readonly string[] = [],
) => activeGamePartyFromMetadata(meta, fallbackIds).partyIds;
export const activeGamePartyCards = (meta: Record<string, unknown> | null | undefined) =>
  activeGamePartyFromMetadata(meta).cards;

/** How well somebody has to think of the party before they might ask to travel with it: rescued and healed, or
 *  helped a few times. */
export const GAME_JOIN_REPUTATION = 35;

/** Who the party has won over and might ask to join, for the Game Master; empty when nobody would or the company
 *  is full. The three who think best of it are named. */
export function gameMayJoinLine(meta: Record<string, unknown> | null | undefined, player?: string | null): string {
  const { partyIds, cards } = activeGamePartyFromMetadata(meta);
  const reserves = gameReservesFromMetadata(meta);
  if (!gameCompanyRoom({ partyIds, reserves })) return "";
  const company = new Set(
    [player, ...cards.map((card) => card.name), ...reserves.map((each) => each.name)].map(nameKey),
  );
  const people = (Array.isArray(meta?.gameNpcs) ? meta.gameNpcs : [])
    .filter(isJsonRecord)
    .filter(
      (npc) =>
        typeof npc.reputation === "number" &&
        npc.reputation >= GAME_JOIN_REPUTATION &&
        nameKey(npc.name) &&
        !company.has(nameKey(npc.name)),
    )
    .sort((a, b) => (b.reputation as number) - (a.reputation as number))
    .slice(0, 3)
    .map((npc) => trimmedStringOrEmpty(npc.name));
  if (!people.length) return "";
  const waits = gamePartyRoom(GAME_PARTY_SIZE, partyIds)
    ? ""
    : " The active party is full, so they would wait in reserve.";
  return `Won over by the party: ${people.join(", ")}. If they are here and free to leave their life behind, one may ask to join, once; add them with party_change only when the player says yes.${waits}`;
}

/** A settlement's board uses the world's cast and currency words. */
export interface GameHiringOffer {
  id: string;
  name: string;
  look: string;
  line: string;
  fee: number;
  feeSaid: string;
  hired?: boolean;
  /** How someone the setting describes fights, from their trade: kept on their party card when hired. */
  temperament?: string;
}
export type GameHiringReason = "place" | "unavailable" | "combat" | "dungeon" | "full" | "bed" | "offer" | "money";
export interface GameHiringBoard {
  offers: GameHiringOffer[];
  placeName: string;
  /** Display names for posted reserves in this world. */
  placeNames: Record<string, string>;
  refreshDay: number;
  companyFull: boolean;
  /** The party, its camp and any beds here are taken. */
  noBed?: boolean;
  reason?: GameHiringReason;
}
