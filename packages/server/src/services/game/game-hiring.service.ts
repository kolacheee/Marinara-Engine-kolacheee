// Hiring uses the existing roster merge and inventory transaction: the fee and recruit commit together.
import {
  GAME_COMPANY_MAX,
  companyRecruitFits,
  companyFromMetadata,
  WORLD_MUSTER_DAYS,
  WORLD_MUSTER_FIRST,
  worldServiceCommand,
  type WorldPerson,
  normalizeCharacterLookupName,
  activeGamePartyCards,
  activeGamePartyIds,
  gameCompanyRoom,
  gameReservesFromMetadata,
  payGameInventoryCoinsTogether,
  worldAgeSaid,
  worldFightTemperamentHinted,
  worldCast,
  worldNobodyLives,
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
import { companyNow, presentOf, settleGameCompany } from "./game-company.service.js";
import { gameHomeMoney } from "./game-homes.service.js";
import { applyGameInventoryChangeHeld } from "./game-inventory.service.js";
import {
  buildFallbackTrackedGameNpc,
  buildPartyNpcId,
  GAME_NO_BED,
  mergeRecruitIntoGameMetadata,
} from "./game-party-roster.js";
import { fillNewcomerSheet } from "./ruleset-newcomer.service.js";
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

const lookOf = (person: WorldPerson): string =>
  // (someone the setting describes looks as it says)
  person.look
    ? sentence(person.look)
    : sentence(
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
      );

export function createGameHiring(db: DB) {
  const chats = createChatsStorage(db);
  async function context(chatId: string, meta: Record<string, unknown>) {
    const place = await gameRosterPlace(db, chatId, meta);
    // Away from a settlement there is no board at all, in a fight too (Sonnet wasteland playtest, 2026-12-23).
    const reason: GameHiringReason | undefined =
      !place.settlement || (place.world && place.id && worldNobodyLives(place.world, place.id))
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
        // (the setting's own people are offered only when it says they look for work, a prisoner never)
        const cast = worldCast(place.world, place.worldPlaceId).filter(
          (person) =>
            !names.has(person.name.normalize("NFKC").toLowerCase()) && !person.held && (!person.told || person.hire),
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
            look: lookOf(person),
            // (someone the setting describes is as it says: their manner and what they want, never drawn ones)
            line: person.told
              ? `${sentence(`${person.role}, ${person.manner ?? person.temperament}`)}.${person.wants ? ` ${sentence(person.wants)}.` : ""}`
              : `${sentence(`${person.role}, ${person.temperament}`)}. Cares about ${person.value}.`,
            // (how they fight follows their personality, else their trade: it opens their second class tree)
            ...(worldFightTemperamentHinted(person) ? { temperament: worldFightTemperamentHinted(person) } : {}),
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
    let hiredName = "";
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
          hiredName = offer.name;
          const npc = {
            ...buildFallbackTrackedGameNpc(offer.name),
            description: `${offer.look}. ${offer.line}`,
            location: place.name,
          };
          const merged = mergeRecruitIntoGameMetadata({
            current,
            recruitId: recruitId!,
            recruitName: offer.name,
            // (a lore person fights as their trade says: the temperament opens their class tree)
            nextCard: {
              name: offer.name,
              shortDescription: offer.line,
              extra: { appearance: offer.look },
              ...(offer.temperament ? { temperament: offer.temperament, temperamentInitial: offer.temperament } : {}),
            },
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
    // Their sheet is filled in while the player reads on: the hire itself waits for nothing.
    if (!refusal && hiredName) void fillNewcomerSheet(db, chatId, hiredName);
    return refusal ?? { hired: committed?.value === true };
  }
  /** The group the player serves sends its unit one more of its people (the owner, 2026-12-26): nothing to pay, a while
   *  between one and the next, and never more than the rank may lead. */
  async function muster(chatId: string) {
    let refusal: GameRouteRefusal | undefined;
    let sent = "";
    const why = (reason: string) => new GameRouteRefusal(409, { error: `Nobody can be sent: ${reason}`, reason });
    await settleGameCompany(db, chatId);
    const patched = await chats.patchMetadata(chatId, async (current) => {
      const { place, reason } = await context(chatId, current);
      const company = companyFromMetadata(current);
      const there = place.world && (await presentOf(db, chatId, current, place.world));
      const service = there && there.present.service?.find((each) => each.unit);
      const { unit } = company;
      const day = Math.floor(companyNow(current) / 1440);
      const partyIds = activeGamePartyIds(current);
      const people = partyIds.length + gameReservesFromMetadata(current).length;
      // the barracks, the chapter house, the ship: whom the group sends sleeps in its own beds
      const quarters = company.buildings.some(
        (each) => each.placeId === place.id && each.how === "provided" && each.by === unit?.group && !each.lapsed,
      );
      const no =
        reason ??
        (!service || !unit
          ? "not-in-service"
          : unit.unfed
            ? "out-of-favor"
            : !companyRoom(current) || people >= worldServiceCommand(service)
              ? "unit-full"
              : unit.soldiers.length >= WORLD_MUSTER_FIRST && day - (unit.sentDay ?? -Infinity) < WORLD_MUSTER_DAYS
                ? "sent-lately"
                : !quarters && !companyRecruitFits(current, partyIds, place.id)
                  ? "no-bed"
                  : undefined);
      if (no || !service || !unit || !place.world || !place.worldPlaceId) {
        refusal = why(no ?? "unavailable");
        return {};
      }
      const known = [
        ...activeGamePartyCards(current).map((card) => String(card.name)),
        ...gameReservesFromMetadata(current).map((each) => each.name),
      ];
      const first = (name: string) => normalizeCharacterLookupName(name).split(/\s+/)[0]!;
      const taken = new Set(known.map(first));
      // From the other settlements, the nearest few in turn: this one keeps the people the player knows here.
      const home = place.world.world.places.find((each) => each.id === place.id);
      const far = (each: { at: { x: number; y: number } }) =>
        home ? Math.hypot(each.at.x - home.at.x, each.at.y - home.at.y) : 0;
      const towns = place.world.world.places
        .filter((each) => each.rank !== undefined && !each.hold && each.id !== place.id)
        .sort((a, b) => far(a) - far(b))
        .slice(0, 12);
      const turn = unit.soldiers.length % Math.max(1, towns.length);
      const from = [...towns.slice(turn), ...towns.slice(0, turn), ...(home ? [home] : [])];
      let person: WorldPerson | undefined;
      let origin = "";
      for (const town of from) {
        person = worldCast(place.world, town.id).find(
          (each) => !each.small && (each.years ?? 30) >= 18 && (each.years ?? 30) < 50 && !taken.has(first(each.name)),
        );
        origin = town.name;
        if (person) break;
      }
      if (!person) {
        refusal = why("nobody");
        return {};
      }
      const id = buildPartyNpcId(person.name);
      const look = lookOf(person);
      const line = `One of ${unit.group}, from ${origin}, sent to serve in ${unit.name}. ${sentence(person.temperament)}, cares about ${person.value}.`;
      const merged = mergeRecruitIntoGameMetadata({
        current,
        recruitId: id,
        recruitName: person.name,
        nextCard: { name: person.name, shortDescription: line, extra: { appearance: look } },
        existingCardIndex: -1,
        fallbackSetupConfig: (current.gameSetupConfig ?? {}) as GameSetupConfig,
        chatCharacterIds: [],
        npcToTrack: {
          ...buildFallbackTrackedGameNpc(person.name),
          description: `${look}. ${line}`,
          location: place.name,
        },
        reservePost: { kind: "place", placeId: place.id },
      });
      company.unit = { ...unit, soldiers: [...unit.soldiers, id], sentDay: day };
      sent = person.name;
      return {
        ...merged.patch,
        gameCompany: company,
        gameActsPending: {
          lines: [
            ...(((current.gameActsPending as WorldActsPending | undefined)?.lines ?? []) as string[]),
            `${unit.group} sent ${person.name} to serve in ${unit.name} under the player, in ${place.name}; not a stranger`,
          ].slice(-60),
          notable: true,
        },
      };
    });
    if (!patched) return new GameRouteRefusal(404, { error: "Game not found" });
    if (!refusal && sent) void fillNewcomerSheet(db, chatId, sent);
    return refusal ?? { sent };
  }
  return {
    board,
    muster: (chatId: string) => withCombatDirectorLock(chatId, () => muster(chatId)),
    hire: (chatId: string, offerId: string) => withCombatDirectorLock(chatId, () => hire(chatId, offerId)),
  };
}
