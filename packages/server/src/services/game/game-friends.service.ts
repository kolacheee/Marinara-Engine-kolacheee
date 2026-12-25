// Game: friendships with the people of the story and the player's romances (shared game-friends.ts).
import {
  companyFromMetadata,
  gameBondBook,
  gameBondKey,
  gameBondsAfterReplies,
  gameFriendBand,
  gameFriendBook,
  gameFriendsText,
  gameFriendsTold,
  GAME_GIFTS_A_WEEK,
  GAME_ROMANCE_STAGES,
  gameGiftKind,
  gameGiftMoves,
  gameGiftNote,
  gameGiftTaste,
  gameLoyaltyBook,
  gameLoyaltyMove,
  gameReservesFromMetadata,
  gameRomanceNext,
  gameRomanceNote,
  gameToldMinor,
  setGameInventoryStackQuantity,
  worldGatherYields,
  worldHasBirthday,
  worldSeasonCrops,
  type GameFriendBook,
  type GameFriendNow,
  type GameFriendRow,
  type GameNpc,
  type GameRomanceStage,
  type WorldGatherKind,
} from "@marinara-engine/shared";
import type { DB } from "../../db/connection.js";
import { parseJsonRecord } from "../../utils/large-json.js";
import { createCharactersStorage } from "../storage/characters.storage.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { gameHomePlayerName } from "./game-homes.service.js";
import { commitGameInventoryChange } from "./game-inventory.service.js";
import { gameCompanionNames } from "./game-loyalty.service.js";
import { gameRepliesBefore } from "./game-market.service.js";
import { GameRouteRefusal } from "./game-request-results.js";
import { loadGameWorld } from "./game-world.service.js";
import type { GameTime } from "./time.service.js";

const dayOf = (meta: Record<string, unknown>) => (meta.gameTime as GameTime | undefined)?.day ?? 1;
const key = (name: string) => name.trim().toLowerCase();
const npcsOf = (meta: Record<string, unknown>) =>
  (Array.isArray(meta.gameNpcs) ? (meta.gameNpcs as GameNpc[]) : []).filter(
    (npc) => typeof npc?.name === "string" && npc.name.trim() && !npc.unmet,
  );
/** Whether a reply speaks of somebody, by their name or first name. */
const spokenOf = (reply: string, name: string) => {
  const first = name.trim().split(/\s+/u)[0]!;
  const word = (first.length > 2 ? first : name).replace(/[.*+?^${}()|[\]\\]/gu, "\\$&");
  return new RegExp(`(?<![\\p{L}\\p{N}])${word}(?![\\p{L}\\p{N}])`, "iu").test(reply);
};

/** Everyone the player knows, and how they feel. */
function peopleOf(meta: Record<string, unknown>, replies: readonly string[], player: string | null) {
  const companions = gameCompanionNames(meta, player);
  const locals = npcsOf(meta).filter((npc) => !companions.some((name) => key(name) === key(npc.name)));
  const names = [...companions, ...locals.map((npc) => npc.name)];
  const me = player?.trim() || "the player";
  const bonds = gameBondsAfterReplies(gameBondBook(meta), replies, [...companions, me]);
  const book = gameFriendBook(meta);
  const told = gameFriendsTold(replies, names);
  const never = new Set(
    [...told.never, ...(Array.isArray(meta.gameRomanceNever) ? (meta.gameRomanceNever as string[]) : [])].map(key),
  );
  const last = (replies.at(-1) ?? "").replace(/\[[^\]]*\]/gu, " ");
  const company = companyFromMetadata(meta);
  const away = new Set(
    gameReservesFromMetadata(meta)
      .filter((reserve) => company.members[reserve.id]?.captive || reserve.post.kind !== "camp")
      .map((reserve) => key(reserve.name)),
  );
  const people = names.map((name): GameFriendNow => {
    const companion = companions.includes(name);
    const friend = book[key(name)];
    return {
      name,
      companion,
      value: companion
        ? (bonds[gameBondKey(me, name)]?.value ?? 0)
        : (locals.find((npc) => npc.name === name)?.reputation ?? 0),
      told: Math.max(friend?.told ?? 0, told.told[key(name)] ?? 0),
      ...(friend?.romance ? { romance: friend.romance.stage } : {}),
      ...(never.has(key(name)) ? { never: true } : {}),
      here: companion ? !away.has(key(name)) || spokenOf(last, name) : spokenOf(last, name),
    };
  });
  return { people, book, asked: new Set(told.asked.map(key)), me, never };
}

/** What a new session takes over from the replies it can no longer read. */
export function friendsCarry(
  meta: Record<string, unknown>,
  replies: readonly string[],
  player: string | null,
): Record<string, unknown> {
  const { people, book, never } = peopleOf(meta, replies, player);
  const next: GameFriendBook = { ...book };
  for (const { name, told } of people) if (told) next[key(name)] = { ...next[key(name)], told };
  return { gameFriends: next, gameRomanceNever: [...never], gameFriendTurn: null };
}

/** The Game Master's notes on who feels how, and on the gift or the step this turn takes. */
export function friendsForGm(
  meta: Record<string, unknown>,
  turn: { replies: readonly string[]; said: string },
  player: string | null,
): string | undefined {
  const { people, me } = peopleOf(meta, turn.replies, player);
  if (!people.length) return undefined;
  const kept = meta.gameFriendTurn as { said?: string; note?: string } | null | undefined;
  return [
    gameFriendsText(people, me, meta.gameCompanionsPair === true),
    ...(kept?.said && kept.note && kept.said === turn.said.trim() ? [`This turn: ${kept.note}`] : []),
  ].join("\n");
}

export function createGameFriends(db: DB) {
  const chats = createChatsStorage(db);
  const read = async (chatId: string) => {
    const chat = await chats.getById(chatId);
    if (!chat || chat.mode !== "game") return null;
    const meta = parseJsonRecord(chat.metadata) ?? {};
    const player = await gameHomePlayerName(db, chatId);
    const replies = (await gameRepliesBefore(db, chatId)).all;
    const world = await loadGameWorld(db, chatId, meta);
    return { meta, world, day: dayOf(meta), ...peopleOf(meta, replies, player) };
  };
  type Game = NonNullable<Awaited<ReturnType<typeof read>>>;
  /** Whether anything written of somebody says they are no adult. */
  const minors = async ({ meta, people }: Game) => {
    const cards = (Array.isArray(meta.gameCharacterCards) ? meta.gameCharacterCards : []) as Array<{ name?: unknown }>;
    const texts = new Map<string, string[]>();
    const add = (name: unknown, values: unknown[]) => {
      if (typeof name !== "string") return;
      const said = values.flatMap((value) =>
        typeof value === "string" ? [value] : value && typeof value === "object" ? [JSON.stringify(value)] : [],
      );
      texts.set(key(name), [...(texts.get(key(name)) ?? []), ...said]);
    };
    for (const npc of npcsOf(meta)) add(npc.name, [npc.description, ...(npc.notes ?? [])]);
    for (const card of cards) add(card?.name, Object.values(card ?? {}));
    const characters = createCharactersStorage(db);
    const ids = [
      ...(Array.isArray(meta.gamePartyCharacterIds) ? (meta.gamePartyCharacterIds as string[]) : []),
      ...gameReservesFromMetadata(meta).map((reserve) => reserve.id),
    ];
    for (const id of ids) {
      if (typeof id !== "string" || id.includes(":")) continue;
      const found = await characters.getById(id).catch(() => null);
      const data = found ? parseJsonRecord(found.data) : null;
      if (data) add(data.name, [data.description, data.personality, data.scenario, data.extensions]);
    }
    return new Set(
      people.filter((each) => gameToldMinor(texts.get(key(each.name)) ?? [])).map((each) => key(each.name)),
    );
  };
  const giftRefused = (game: Game, name: string): GameFriendRow["noGift"] => {
    const person = game.people.find((each) => each.name === name);
    const days = game.book[key(name)]?.gifts ?? [];
    return !person?.here
      ? "away"
      : days.includes(game.day)
        ? "today"
        : days.filter((day) => day > game.day - 7).length >= GAME_GIFTS_A_WEEK
          ? "enough"
          : undefined;
  };
  const NO_GAME = new GameRouteRefusal(404, { error: "Game not found." });
  return {
    async list(chatId: string): Promise<{ people: GameFriendRow[]; pairing: boolean } | GameRouteRefusal> {
      const game = await read(chatId);
      if (!game) return NO_GAME;
      const young = await minors(game);
      const people = game.people
        .filter((each) => each.companion || each.here || gameFriendBand(each.value) !== "stranger" || each.romance)
        .map((each): GameFriendRow => {
          const friend = game.book[key(each.name)];
          const closed = each.never || young.has(key(each.name));
          const next = closed ? null : gameRomanceNext(friend, each.value, game.day);
          const noGift = giftRefused(game, each.name);
          return {
            name: each.name,
            companion: each.companion,
            band: gameFriendBand(each.value),
            tastes: (friend?.tried ?? []).map((kind) => ({ kind, taste: gameGiftTaste(each.name, kind) })),
            ...(game.world && worldHasBirthday(game.world, each.name, game.day) ? { birthday: true as const } : {}),
            here: each.here,
            ...(noGift ? { noGift } : {}),
            ...(each.romance && !closed ? { romance: each.romance } : {}),
            ...(next ? { next } : {}),
            ...(game.asked.has(key(each.name)) && !each.romance && !closed ? { asked: true as const } : {}),
          };
        });
      return { people, pairing: game.meta.gameCompanionsPair === true };
    },
    /** Hands something over, for the turn that says `said`. */
    async gift(chatId: string, body: { to: string; stackId: string; said: string }) {
      const game = await read(chatId);
      if (!game) return NO_GAME;
      const person = game.people.find((each) => each.name === body.to);
      if (!person) return new GameRouteRefusal(404, { error: "Nobody of that name is known." });
      if (game.meta.gameActiveState === "combat")
        return new GameRouteRefusal(409, { error: "Not in the middle of a fight." });
      const why = giftRefused(game, person.name);
      if (why) return new GameRouteRefusal(409, { error: "They can't be given anything now.", code: why });
      const gathered = new Map<string, { kind: WorldGatherKind; rare: boolean }>(
        game.world
          ? [...worldGatherYields(game.world), ...worldSeasonCrops(game.world)].flatMap(({ kind, item, rare }) => [
              [item, { kind, rare: false }] as const,
              [rare, { kind, rare: true }] as const,
            ])
          : [],
      );
      const birthday = !!game.world && worldHasBirthday(game.world, person.name, game.day);
      const committed = await commitGameInventoryChange(db, chatId, (stacks, current) => {
        const stack = stacks.find((each) => each.id === body.stackId && each.quantity > 0);
        if (!stack) return { stacks, journal: [], value: null };
        const from = gathered.get(stack.name);
        const kind = gameGiftKind(stack.name, "", from?.kind);
        const taste = gameGiftTaste(person.name, kind);
        const by = gameGiftMoves(
          taste,
          birthday,
          !!from?.rare || stack.quality === "fine" || stack.quality === "masterwork",
        );
        const book = gameFriendBook(current);
        const was = book[key(person.name)] ?? {};
        const bonds = gameBondBook(current);
        const pair = gameBondKey(game.me, person.name);
        return {
          stacks: setGameInventoryStackQuantity(stacks, stack.id, stack.quantity - 1),
          journal: [{ item: stack.name, action: "used" as const, quantity: 1 }],
          metadata: {
            gameFriends: {
              ...book,
              [key(person.name)]: {
                ...was,
                gifts: [...(was.gifts ?? []), game.day].filter((day) => day > game.day - 7),
                tried: [...new Set([...(was.tried ?? []), kind])],
              },
            },
            gameFriendTurn: {
              said: body.said.trim(),
              note: gameGiftNote({ player: game.me, to: person.name, item: stack.name, taste, kind, birthday }),
            },
            ...(person.companion
              ? {
                  gameBonds: {
                    ...bonds,
                    [pair]: {
                      ...bonds[pair],
                      value: Math.max(-100, Math.min(100, (bonds[pair]?.value ?? 0) + by)),
                    },
                  },
                  gameLoyalty: gameLoyaltyMove(gameLoyaltyBook(current), person.name, Math.round(by / 4)).book,
                }
              : {
                  gameNpcs: ((current.gameNpcs as GameNpc[]) ?? []).map((npc) =>
                    npc.name === person.name
                      ? { ...npc, reputation: Math.max(-100, Math.min(100, (npc.reputation ?? 0) + by)) }
                      : npc,
                  ),
                }),
          },
          value: { taste, kind, birthday },
        };
      });
      return committed?.value ?? new GameRouteRefusal(409, { error: "That is no longer in the bags." });
    },
    /** A step of a romance the player confirmed, or its end; and whether companions may pair off. */
    async romance(
      chatId: string,
      body: { with: string; step: GameRomanceStage | "end" | "only"; said: string } | { pairing: boolean },
    ) {
      const game = await read(chatId);
      if (!game) return NO_GAME;
      if ("pairing" in body) {
        await chats.patchMetadata(chatId, () => ({ gameCompanionsPair: body.pairing }));
        return { ok: true };
      }
      const person = game.people.find((each) => each.name === body.with);
      if (!person) return new GameRouteRefusal(404, { error: "Nobody of that name is known." });
      const now = game.book[key(person.name)]?.romance;
      if (body.step !== "end") {
        if (person.never || (await minors(game)).has(key(person.name)))
          return new GameRouteRefusal(409, { error: "That can't be." });
        if (body.step === "only" ? !now : false)
          return new GameRouteRefusal(409, { error: "Nothing is between you yet." });
        const next = gameRomanceNext(game.book[key(person.name)], person.value, game.day);
        if (GAME_ROMANCE_STAGES.some((stage) => stage === body.step) && (next?.stage !== body.step || !next.ready))
          return new GameRouteRefusal(409, { error: "It is too soon for that." });
      } else if (!now) return new GameRouteRefusal(409, { error: "Nothing is between you." });
      const others = game.people.filter((each) => each.romance && each.name !== person.name).map((each) => each.name);
      await chats.patchMetadata(chatId, (current) => {
        const book = gameFriendBook(current);
        const own = { ...book[key(person.name)] };
        if (body.step === "end") delete own.romance;
        else if (body.step !== "only") own.romance = { stage: body.step, since: game.day };
        const next = { ...book, [key(person.name)]: own };
        if (body.step === "only")
          for (const other of others) {
            const { romance: _over, ...rest } = next[key(other)] ?? {};
            next[key(other)] = rest;
          }
        return {
          gameFriends: next,
          gameFriendTurn: { said: body.said.trim(), note: gameRomanceNote(body.step, game.me, person.name, others) },
        };
      });
      return { ok: true };
    },
  };
}
