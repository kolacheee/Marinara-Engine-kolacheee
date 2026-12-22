// Companion roster (hookup plan, phase 9; the owner 2026-12-22): a game holds more companions than its active party
// has room for. The active party stays what it was (gamePartyCharacterIds and gameCharacterCards), so everything
// that counts it (fights, food, wages, the Game Master) needs no change; a companion in reserve is kept whole beside
// it, card and all, and swapping moves them across. No model call.

export const GAME_PARTY_SIZE_DEFAULT = 4;
export const GAME_PARTY_SIZE_MAX = 12;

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
}

/** Why a change to the roster was refused; the client says it in the player's language. */
export type GameRosterRefusal = "full" | "not-in-party" | "not-in-reserve" | "elsewhere" | "already-here";
export type GameRosterChange = { ok: true; roster: GameRoster } | { ok: false; why: GameRosterRefusal };

const text = (value: unknown): string => (typeof value === "string" ? value.trim() : "");
const isRecord = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === "object" && !Array.isArray(value);
const nameKey = (value: unknown): string => text(value).normalize("NFKC").toLowerCase();

/** How many people the active party holds, the player included: the game's own choice, else its ruleset's. */
export function gamePartySize(meta: Record<string, unknown> | null | undefined, rulesetSize?: number): number {
  const wanted = [meta?.gamePartySize, rulesetSize].find(
    (value): value is number => typeof value === "number" && Number.isFinite(value) && value >= 1,
  );
  return Math.min(GAME_PARTY_SIZE_MAX, Math.floor(wanted ?? GAME_PARTY_SIZE_DEFAULT));
}

/** Room left in the active party beside the player. A game begun before the limit may hold more than it: nobody is
 *  sent away for that, but nobody joins until there is room. */
export function gamePartyRoom(size: number, partyIds: readonly string[]): number {
  return Math.max(0, size - 1 - partyIds.length);
}

export function gameReservesFromMetadata(meta: Record<string, unknown> | null | undefined): GameReserve[] {
  if (!Array.isArray(meta?.gameReserves)) return [];
  const seen = new Set<string>();
  return meta.gameReserves.flatMap((raw): GameReserve[] => {
    if (!isRecord(raw)) return [];
    const id = text(raw.id);
    const name = text(raw.name);
    if (!id || !name || seen.has(id)) return [];
    seen.add(id);
    const placeId = isRecord(raw.post) && raw.post.kind === "place" ? text(raw.post.placeId) : "";
    return [
      {
        id,
        name,
        card: isRecord(raw.card) ? raw.card : null,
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
  const at = roster.cards.findIndex((card) => nameKey(card.name) === nameKey(member.name));
  return {
    ok: true,
    roster: {
      partyIds: roster.partyIds.filter((id) => id !== member.id),
      cards: roster.cards.filter((_, index) => index !== at),
      reserves: [
        ...roster.reserves.filter((each) => each.id !== member.id),
        { id: member.id, name: member.name, card: roster.cards[at] ?? null, post },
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
  const rested = gameRosterRest(roster, out, reserve.post);
  if (!rested.ok) return rested;
  // a party over the limit from before it existed may still swap one for one
  const size = Math.max(at.size, roster.partyIds.length + 1);
  return gameRosterCall(rested.roster, inId, { ...at, size });
}
