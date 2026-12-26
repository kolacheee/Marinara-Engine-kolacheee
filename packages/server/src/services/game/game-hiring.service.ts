// Hiring uses the existing roster merge and inventory transaction: the fee and recruit commit together.
import {
  GAME_COMPANY_MAX,
  companyRecruitFits,
  normalizeCharacterLookupName,
  activeGamePartyCards,
  activeGamePartyIds,
  gameCompanyRoom,
  gameReservesFromMetadata,
  payGameInventoryCoinsTogether,
  worldAgeSaid,
  worldCast,
  worldHomeSaid,
  type GameHiringOffer,
  type GameHiringBoard,
  type GameHiringReason,
  type GameSetupConfig,
} from "@marinara-engine/shared";
import type { DB } from "../../db/connection.js";
import type { WorldActsPending } from "@marinara-engine/shared";
import { createChatsStorage, withChatMetadataPatchQueue } from "../storage/chats.storage.js";
import { withCombatDirectorLock } from "./combat-director-queue.js";
import { gameFightOn, gameInDungeon, gameRosterPlace } from "./game-roster-place.js";
import { gameHomeMoney } from "./game-homes.service.js";
import { applyGameInventoryChangeHeld } from "./game-inventory.service.js";
import {
  buildFallbackTrackedGameNpc,
  buildPartyNpcId,
  GAME_NO_BED,
  mergeRecruitIntoGameMetadata,
} from "./game-party-roster.js";
import { GameRouteRefusal } from "./game-request-results.js";

export function hiringPeriod(meta: Record<string, unknown>) {
  const day = (meta.gameTime as { day?: unknown } | undefined)?.day;
  return Math.floor((Math.max(1, typeof day === "number" && Number.isFinite(day) ? day : 1) - 1) / 3);
}
const companyRoom = (meta: Record<string, unknown>) =>
  gameCompanyRoom({ partyIds: activeGamePartyIds(meta), reserves: gameReservesFromMetadata(meta) });
const boardsFrom = (meta: Record<string, unknown>) =>
  (meta.gameHiringBoards ?? {}) as Record<string, { period: number; offers: GameHiringOffer[] }>;
const refusalText: Record<GameHiringReason, string> = {
  place: "Hiring is available at settlements.",
  unavailable: "This place has no hiring board or currency yet.",
  combat: "Finish the fight before hiring.",
  dungeon: "Leave the dungeon before hiring.",
  full: `The company is full (${GAME_COMPANY_MAX} members including the player).`,
  bed: GAME_NO_BED,
  offer: "That hiring offer is no longer available.",
  money: "You cannot afford this recruit.",
};
const refused = (reason: GameHiringReason) => new GameRouteRefusal(409, { error: refusalText[reason], reason });

const sentence = (words: string): string => words.charAt(0).toUpperCase() + words.slice(1);

export function createGameHiring(db: DB) {
  const chats = createChatsStorage(db);
  async function context(chatId: string, meta: Record<string, unknown>) {
    const place = await gameRosterPlace(db, chatId, meta);
    // Away from a settlement there is no board at all, in a fight too (Sonnet wasteland playtest, 2026-12-23).
    const reason: GameHiringReason | undefined = !place.settlement
      ? "place"
      : (await gameFightOn(db, chatId, meta))
        ? "combat"
        : gameInDungeon(meta)
          ? "dungeon"
          : undefined;
    return { place, reason };
  }
  async function board(chatId: string): Promise<GameHiringBoard | GameRouteRefusal> {
    const chat = await chats.getById(chatId);
    if (!chat || chat.mode !== "game") return new GameRouteRefusal(404, { error: "Game not found" });
    const money = await gameHomeMoney(db, chatId);
    let view!: GameHiringBoard;
    await chats.patchMetadata(
      chatId,
      async (current) => {
        const { place, reason } = await context(chatId, current);
        const period = hiringPeriod(current);
        view = {
          offers: [],
          placeName: place.name,
          placeNames: Object.fromEntries(place.world?.world.places.map((p) => [p.id, p.name]) ?? []),
          refreshDay: (period + 1) * 3 + 1,
          companyFull: !companyRoom(current),
          noBed: !companyRecruitFits(current, activeGamePartyIds(current), place.id),
          ...(reason ? { reason } : !place.world || !money ? { reason: "unavailable" as const } : {}),
        };
        if (view.reason || !place.world || !money || !place.worldPlaceId) return {};
        const boards = boardsFrom(current);
        const saved = boards[place.id];
        const names = new Set([
          ...(Array.isArray(current.gameCharacterCards) ? current.gameCharacterCards : []).map(
            (c: { name?: unknown }) => String(c.name).normalize("NFKC").toLowerCase(),
          ),
          ...gameReservesFromMetadata(current).map((r) => r.name.normalize("NFKC").toLowerCase()),
        ]);
        if (saved?.period === period) {
          // someone who joined since the board went up (by the story, for free) is no longer on it (Sonnet company
          // playtest, 2026-12-23: a member in reserve was offered for 2 gold just below)
          view.offers = saved.offers.filter(
            (offer) => offer.hired || !names.has(offer.name.normalize("NFKC").toLowerCase()),
          );
          return {};
        }
        const cast = worldCast(place.world, place.worldPlaceId).filter(
          (person) => !names.has(person.name.normalize("NFKC").toLowerCase()),
        );
        // Two people in the company called by the same first name are hard to tell apart in the story (Sonnet village
        // playtest, 2026-12-23): someone with another name is offered while the settlement has anyone.
        const calledBy = (name: string) => name.normalize("NFKC").toLowerCase().trim().split(/\s+/)[0]!;
        // nor two people of the same first name on the boards of two towns (Sonnet 1920s playtest, 2026-12-23)
        const elsewhere = Object.entries(boards).flatMap(([id, each]) =>
          id === place.id ? [] : each.offers.map((offer) => offer.name),
        );
        const called = new Set([...names, ...elsewhere].map(calledBy));
        const apart = cast.filter((person) => {
          const first = calledBy(person.name);
          return !called.has(first) && called.add(first);
        });
        const found = apart.length ? apart : cast;
        // nobody leaves small children behind while the town has others
        const free = found.filter((person) => !person.small && (person.years ?? 30) < 70);
        const people = free.length ? free : found;
        view.offers = Array.from({ length: Math.min(1 + (period % 3), people.length) }, (_, i) => {
          const person = people[(period * 3 + i) % people.length]!;
          const fee = Math.max(1, Math.round(money.everyday * (5 + i * 2)));
          return {
            id: `${place.id}:${period}:${person.id}`,
            name: person.name,
            look: sentence(
              [
                person.sex ? `A ${person.sex}` : "",
                worldAgeSaid(person.age),
                person.build,
                person.skin,
                person.hair,
                person.mark,
              ]
                .filter(Boolean)
                .join(", "),
            ),
            line: `${sentence(`${person.role}, ${person.temperament}`)}. Cares about ${person.value}.`,
            fee,
            feeSaid: worldHomeSaid(fee, money.family),
          };
        });
        // Keep only this place's current period; old offers never accumulate or become valid again.
        return { gameHiringBoards: { ...boards, [place.id]: { period, offers: view.offers } } };
      },
      { touchUpdatedAt: false },
    );
    return view;
  }
  async function hire(chatId: string, offerId: string) {
    const view = await board(chatId);
    if (view instanceof GameRouteRefusal) return view;
    if (view.reason) return refused(view.reason);
    const money = await gameHomeMoney(db, chatId);
    if (!money) return refused("unavailable");
    let refusal: GameRouteRefusal | undefined;
    const committed = await withChatMetadataPatchQueue(chatId, () =>
      db.transaction(() =>
        applyGameInventoryChangeHeld(db, chatId, async (stacks, current) => {
          const { place, reason } = await context(chatId, current);
          const boards = boardsFrom(current);
          const saved = boards[place.id];
          const offer =
            saved?.period === hiringPeriod(current)
              ? saved.offers.find((one) => one.id === offerId && !one.hired)
              : undefined;
          const recruitId = offer && buildPartyNpcId(offer.name);
          const unavailable =
            !offer ||
            activeGamePartyIds(current).includes(recruitId!) ||
            activeGamePartyCards(current).some(
              (card) =>
                typeof card.name === "string" &&
                normalizeCharacterLookupName(card.name) === normalizeCharacterLookupName(offer.name),
            ) ||
            gameReservesFromMetadata(current).some(
              (r) =>
                r.id === recruitId || normalizeCharacterLookupName(r.name) === normalizeCharacterLookupName(offer.name),
            );
          const why =
            reason ??
            (!companyRoom(current)
              ? "full"
              : !companyRecruitFits(current, activeGamePartyIds(current), place.id)
                ? "bed"
                : unavailable
                  ? "offer"
                  : undefined);
          if (why || !offer) {
            refusal = refused(why ?? "offer");
            return { stacks, journal: [], value: false };
          }
          // A reserve's purse is never spent remotely.
          const paid = payGameInventoryCoinsTogether(stacks, [undefined], money.family, offer.fee, money.usual);
          if (!paid.ok) {
            refusal = refused("money");
            return { stacks, journal: [], value: false };
          }
          const npc = {
            ...buildFallbackTrackedGameNpc(offer.name),
            description: `${offer.look}. ${offer.line}`,
            location: place.name,
          };
          const merged = mergeRecruitIntoGameMetadata({
            current,
            recruitId: recruitId!,
            recruitName: offer.name,
            nextCard: { name: offer.name, shortDescription: offer.line, extra: { appearance: offer.look } },
            existingCardIndex: -1,
            fallbackSetupConfig: (current.gameSetupConfig ?? {}) as GameSetupConfig,
            chatCharacterIds: [],
            npcToTrack: npc,
            reservePost: { kind: "place", placeId: place.id },
          });
          return {
            stacks: paid.stacks,
            journal: [
              ...paid.paid.map((p) => ({ item: p.name, action: "used" as const, quantity: p.count })),
              ...paid.change.map((p) => ({ item: p.name, action: "acquired" as const, quantity: p.count })),
            ],
            events: [{ title: "Companion hired", content: `${offer.name}: ${offer.feeSaid}.` }],
            metadata: {
              ...merged.patch,
              // The Game Master hears of the hire at the next turn, or it meets them as a stranger (Sonnet wuxia
              // playtest, 2026-12-23: Pan Peizhi, hired from the board, sat eating alone and was offered as someone to
              // go and talk to).
              gameActsPending: {
                lines: [
                  ...(((current.gameActsPending as WorldActsPending | undefined)?.lines ?? []) as string[]),
                  `hired ${offer.name} from the hiring board in ${place.name} for ${offer.feeSaid}; ${offer.name} is ${
                    (merged.patch.gameReserves ?? []).some((r) => r.id === recruitId)
                      ? "now one of the company, in reserve"
                      : "now travelling with the party"
                  }, not a stranger`,
                ].slice(-60),
                notable: true,
              },
              // a hire starts afresh, whatever an earlier time with the company left in the book (Sonnet company
              // playtest, 2026-12-23: Aldren, rehired for 8 silver, walked out at the first day's upkeep)
              gameLoyalty: Object.fromEntries(
                Object.entries((current.gameLoyalty ?? {}) as Record<string, unknown>).filter(
                  ([key]) => key.trim().toLowerCase() !== offer.name.trim().toLowerCase(),
                ),
              ),
              gameHiringBoards: {
                ...boards,
                [place.id]: {
                  ...saved!,
                  offers: saved!.offers.map((one) => (one.id === offerId ? { ...one, hired: true } : one)),
                },
              },
            },
            value: true,
          };
        }),
      ),
    );
    return refusal ?? { hired: committed?.value === true };
  }
  return {
    board,
    hire: (chatId: string, offerId: string) => withCombatDirectorLock(chatId, () => hire(chatId, offerId)),
  };
}
