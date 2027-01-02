// Music the party makes (shared game-music.ts): performing for tips in a town, and tipping a band to play a request. No Game
// Master turn is spent; the next one is told how it went.
import {
  activeGamePartyCards,
  addGameMusicTags,
  applyGameInventoryOps,
  gameBondBook,
  gameBondsLived,
  gameInstrumentHeld,
  gameInventoryCoinWorth,
  gameLifeSkillBook,
  gameLifeSkillLevel,
  gameLifeSkillPractise,
  gameLifeSkillsOf,
  gameEveningLift,
  gameLoyaltyBook,
  gameLoyaltyMove,
  gameLoyaltyWorked,
  gameMusicFameBand,
  gameMusicKept,
  gamePerform,
  gamePerformCrowd,
  gamePerformDifficulty,
  gamePerformOpen,
  gameRequestTip,
  GAME_EVENING_MINUTES,
  GAME_MUSIC_FAME_MARKS,
  GAME_PERFORM_A_DAY,
  GAME_PERFORM_MINUTES,
  normalizeGameInventoryStacks,
  worldFestivalsOn,
  worldHasMagic,
  worldHomeSaid,
  worldInstrumentItem,
  worldPresent,
  type GameInventoryStack,
  type GameMusicMove,
  type GameMusicView,
  type GamePerformPlace,
  type WorldActsPending,
} from "@marinara-engine/shared";
import type { DB } from "../../db/connection.js";
import { parseJsonRecord } from "../../utils/large-json.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { createGameStateStorage } from "../storage/game-state.storage.js";
import { rollDieSecurely } from "./dice-rng.js";
import { updateLatestGameStateWithTrackerLocks } from "./game-chat-records.js";
import {
  gameHomeGatherCoins,
  gameHomeMoney,
  gameHomePay,
  gameHomePayers,
  gameHomePlayerName,
  type GameHomeMoney,
} from "./game-homes.service.js";
import {
  commitGameInventoryChange,
  loadGameInventoryItemBook,
  passGameInventoryTime,
} from "./game-inventory.service.js";
import { gameRepliesBefore } from "./game-market.service.js";
import { GameRouteRefusal } from "./game-request-results.js";
import { gameFightOn, gameInDungeon, gameRosterPlace } from "./game-roster-place.js";
import { addMinutes, createInitialTime, formatGameTime, type GameTime } from "./time.service.js";

/** What the screens call a player with no persona. */
export const GAME_PLAYER_UNNAMED = "Player";
/** Who walks with the party, the player first. */
export function gamePartyNames(meta: Record<string, unknown>, player: string | null | undefined): string[] {
  const own = player?.trim();
  const names = activeGamePartyCards(meta).flatMap((card) =>
    typeof card.name === "string" && card.name.trim() ? [card.name.trim()] : [],
  );
  return [...new Set([...(own ? [own] : []), ...names])];
}
/** The instrument one of them has. The player's own things name no holder. */
export const gamePartyInstrument = (
  stacks: readonly GameInventoryStack[],
  name: string,
  player: string | null | undefined,
) => gameInstrumentHeld(stacks, name.toLowerCase() === player?.trim().toLowerCase() ? undefined : name);

const listed = (names: readonly string[]) =>
  names.length < 2 ? (names[0] ?? "") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;

/** An evening of music at home or in camp, once a day: everybody in the party with an instrument plays, they learn a little,
 *  and every companion thinks better of the company. Null when it isn't evening or nobody has an instrument. */
export function gameEveningMusic(
  current: Record<string, unknown>,
  stacks: readonly GameInventoryStack[],
  player: string | null | undefined,
  time: GameTime,
): { line: string; lead: { name: string; instrument: string }; metadata: Record<string, unknown> } | null {
  if (time.hour < 16 && time.hour >= 2) return null;
  const kept = (current.gameMusic ?? {}) as { evening?: number };
  // (after midnight it is still the evening of the day before)
  const day = time.hour < 2 ? time.day - 1 : time.day;
  if (kept.evening === day) return null;
  const names = gamePartyNames(current, player);
  const players = names.flatMap((name) => {
    const held = gamePartyInstrument(stacks, name, player);
    return held ? [{ name, held }] : [];
  });
  if (!players.length) return null;
  let skills = gameLifeSkillBook(current);
  const level = Math.max(...players.map(({ name }) => gameLifeSkillLevel(gameLifeSkillsOf(skills, name).performing)));
  for (const { name } of players)
    skills = gameLifeSkillPractise(skills, name, {
      skill: "performing",
      minutes: GAME_EVENING_MINUTES,
      difficulty: 3,
      beside: names,
    }).book;
  let loyalty = gameLoyaltyBook(current);
  for (const name of names)
    if (name.toLowerCase() !== player?.trim().toLowerCase())
      loyalty = gameLoyaltyMove(loyalty, name, gameEveningLift(level)).book;
  return {
    lead: { name: players[0]!.name, instrument: players[0]!.held.key },
    line: `spent the evening with music: ${listed(players.map(({ name, held }) => `${name} played the ${worldInstrumentItem(held.key).toLowerCase()}`))}`,
    metadata: {
      gameMusic: { ...kept, evening: day },
      gameLifeSkills: skills,
      gameLoyalty: loyalty,
      gameBonds: gameBondsLived(gameBondBook(current), names, "together"),
    },
  };
}

export function createGameMusic(db: DB) {
  const chats = createChatsStorage(db);

  async function read(chatId: string) {
    const chat = await chats.getById(chatId);
    if (!chat || chat.mode !== "game") return null;
    const meta = parseJsonRecord(chat.metadata) ?? {};
    const at = await gameRosterPlace(db, chatId, meta);
    const clock = (meta.gameTime as GameTime) ?? createInitialTime();
    const player = (await gameHomePlayerName(db, chatId))?.trim() || GAME_PLAYER_UNNAMED;
    const place = at.world?.world.places.find((each) => each.id === at.worldPlaceId);
    return {
      meta,
      at,
      clock,
      player,
      names: gamePartyNames(meta, player),
      kept: gameMusicKept(meta, { day: clock.day, town: at.id }),
      rank: place?.rank ?? 1,
      festival: !!at.world && worldFestivalsOn(at.world, clock.day, at.worldPlaceId).some((feast) => !feast.away),
      money: await gameHomeMoney(db, chatId),
    };
  }
  type Read = NonNullable<Awaited<ReturnType<typeof read>>>;

  const purse = (stacks: readonly GameInventoryStack[], money: GameHomeMoney) =>
    gameHomePayers(stacks).reduce((sum, holder) => sum + gameInventoryCoinWorth(stacks, holder, money.family), 0);

  const crowdAt = (game: Read, place: GamePerformPlace) =>
    gamePerformCrowd({
      place,
      rank: game.rank,
      hour: game.clock.hour,
      fame: game.kept.fame[game.at.id] ?? 0,
      sets: game.kept.sets,
      festival: game.festival,
    });

  function view(game: Read): GameMusicView {
    const stacks = normalizeGameInventoryStacks(game.meta.gameInventory);
    const skills = gameLifeSkillBook(game.meta);
    const { money } = game;
    const has = money ? purse(stacks, money) : 0;
    const tip = money ? gameRequestTip(money.everyday) : 0;
    return {
      town: game.at.settlement ? game.at.name : null,
      members: game.names.map((name) => ({
        name,
        level: gameLifeSkillLevel(gameLifeSkillsOf(skills, name).performing),
        instrument: gamePartyInstrument(stacks, name, game.player) ?? null,
      })),
      fame: game.kept.fame[game.at.id] ?? 0,
      left: Math.max(0, GAME_PERFORM_A_DAY - game.kept.sets),
      open: {
        street: gamePerformOpen("street", game.clock.hour),
        inn: gamePerformOpen("inn", game.clock.hour),
      },
      crowd: { street: crowdAt(game, "street"), inn: crowdAt(game, "inn") },
      tip: money ? { said: worldHomeSaid(tip, money.family), can: has >= tip } : null,
      ...(money ? { purse: worldHomeSaid(has, money.family, true) } : {}),
    };
  }

  /** Who holds the town, for its rulers to hear how well the party is liked. */
  async function keeperOf(chatId: string, game: Read): Promise<string | undefined> {
    if (!game.at.world || !game.at.worldPlaceId) return undefined;
    const { ledger } = await gameRepliesBefore(db, chatId);
    return worldPresent(game.at.world, ledger).keepers[game.at.worldPlaceId];
  }

  return {
    async state(chatId: string) {
      const game = await read(chatId);
      return game ? view(game) : new GameRouteRefusal(404, { error: "Game not found." });
    },

    async act(chatId: string, move: GameMusicMove) {
      const game = await read(chatId);
      if (!game) return new GameRouteRefusal(404, { error: "Game not found." });
      const { money, clock, at } = game;
      const refuse = (error: string) => new GameRouteRefusal(409, { error });
      if (await gameFightOn(db, chatId, game.meta)) return refuse("You can't do this during a fight.");
      if (!at.settlement || gameInDungeon(game.meta)) return refuse("Go to a town first.");

      if (move.kind === "request") {
        const tip = money ? gameRequestTip(money.everyday) : 0;
        let short = false;
        const committed = await commitGameInventoryChange(db, chatId, (stacks, current) => {
          const paid = money ? gameHomePay(stacks, money, tip) : null;
          short = !!paid && !paid.ok;
          if (paid && !paid.ok) return { stacks, journal: [], value: null };
          const pending = (current.gameActsPending as WorldActsPending | undefined) ?? { lines: [] };
          const line = `tipped the musicians in ${at.name}${money ? ` ${worldHomeSaid(tip, money.family)}` : ""} to play "${move.song}"`;
          return {
            stacks: paid?.ok ? paid.stacks : stacks,
            journal: paid?.ok
              ? paid.paid.map((each) => ({ item: each.name, action: "used" as const, quantity: each.count }))
              : [],
            value: null,
            metadata: { gameActsPending: { ...pending, lines: [...pending.lines, line].slice(-60) } },
          };
        });
        if (!committed) return new GameRouteRefusal(404, { error: "Game not found." });
        if (short) return refuse("The party can't afford the tip.");
        return view((await read(chatId))!);
      }

      if (!gamePerformOpen(move.place, clock.hour))
        return refuse(
          move.place === "street"
            ? "Nobody is out to listen at this hour. Try again after 7:00."
            : "The inn has no guests at this hour. Try again after 12:00.",
        );
      if (game.kept.sets >= GAME_PERFORM_A_DAY)
        return refuse("This town has heard enough music from the party today. Try again tomorrow.");
      const names = game.names.filter((name) => move.names.includes(name));
      if (!names.length) return refuse("Choose at least one party member to play.");
      const keeper = await keeperOf(chatId, game);
      const book = await loadGameInventoryItemBook(db, { chatId }, "game-master");
      const roll = (rollDieSecurely(1000) - 1) / 1000;
      const before = JSON.stringify(game.meta.gameMusic ?? null);
      const crowd = crowdAt(game, move.place);
      let refused: string | null = null;
      let time: GameTime | null = null;
      let last: GameMusicView["last"];
      const committed = await commitGameInventoryChange(db, chatId, (stacks, current) => {
        refused = null;
        const still = { stacks, journal: [], value: null };
        // Two presses at once: the second one changes nothing.
        if (JSON.stringify(current.gameMusic ?? null) !== before) {
          refused = "The party has already performed. Try again.";
          return still;
        }
        let skills = gameLifeSkillBook(current);
        const players = names.flatMap((name) => {
          const held = gamePartyInstrument(stacks, name, game.player);
          return held
            ? [
                {
                  name,
                  held,
                  level: gameLifeSkillLevel(gameLifeSkillsOf(skills, name).performing),
                  quality: held.quality,
                },
              ]
            : [];
        });
        if (players.length < names.length) {
          refused = `${listed(names.filter((name) => !players.some((each) => each.name === name)))} ${names.length - players.length > 1 ? "have" : "has"} no instrument. Buy one from a music shop or make one.`;
          return still;
        }
        const done = gamePerform({ players, crowd, everyday: money?.everyday ?? 0, roll });
        const tips = money ? done.tips : 0;
        const ops: Array<Parameters<typeof applyGameInventoryOps>[1][number]> = [];
        let rest = tips;
        for (const coin of [...(money?.family ?? [])].sort((a, b) => b.value - a.value)) {
          const count = Math.floor(rest / coin.value);
          if (count > 0) ops.push({ op: "add", name: coin.name, item: coin.item, count, log: true });
          rest -= count * coin.value;
        }
        const paid = applyGameInventoryOps(stacks, ops, undefined, book ?? undefined, rollDieSecurely);
        // what everybody learned, and how the work sat with the companions
        const learned: Array<{ name: string; level: number }> = [];
        let loyalty = gameLoyaltyBook(current);
        const magic = at.world ? worldHasMagic(at.world.kit) : true;
        for (const { name } of players) {
          const learnt = gameLifeSkillPractise(skills, name, {
            skill: "performing",
            minutes: GAME_PERFORM_MINUTES,
            difficulty: gamePerformDifficulty(crowd),
            beside: names,
          });
          skills = learnt.book;
          if (learnt.level > learnt.before) learned.push({ name, level: learnt.level });
          if (name.toLowerCase() !== game.player?.toLowerCase())
            loyalty = gameLoyaltyWorked(loyalty, name, { task: "performing", day: clock.day, magic });
        }
        const was = game.kept.fame[at.id] ?? 0;
        const fame = Math.max(0, Math.min(100, was + done.fame));
        const rose = GAME_MUSIC_FAME_MARKS.find((mark) => was < mark && fame >= mark);
        // Each mark counts once in a town, however often its fame falls back and rises again.
        const marks = ((current.gameMusic as { marks?: Record<string, number> } | undefined)?.marks ?? {}) as Record<
          string,
          number
        >;
        const first = rose !== undefined && rose > (marks[at.id] ?? 0);
        time = addMinutes((current.gameTime as GameTime) ?? createInitialTime(), GAME_PERFORM_MINUTES);
        const said = money ? worldHomeSaid(tips, money.family) : "";
        const how = { poor: "poorly", fair: "fairly well", good: "well", superb: "superbly" }[done.result];
        const line = `${listed(players.map((each) => `${each.name} (${worldInstrumentItem(each.held.key).toLowerCase()})`))} performed ${move.song ? `"${move.song}" ` : ""}for about ${crowd} people ${move.place === "inn" ? "at the inn" : "in the street"} in ${at.name}${game.festival ? " during the festival" : ""}, played ${how}${said ? ` and earned ${said} in tips` : ""}`;
        const lines = [
          line,
          ...learned.map((each) => `${each.name} got better at performing (level ${each.level})`),
          ...(first ? [`the party's music is now ${gameMusicFameBand(fame)} in ${at.name}`] : []),
        ];
        const pending = (current.gameActsPending as WorldActsPending | undefined) ?? { lines: [] };
        last = {
          result: done.result,
          crowd,
          said,
          fame: gameMusicFameBand(fame),
          ...(first ? { rose: true } : {}),
          ...(learned.length ? { learned } : {}),
        };
        return {
          stacks: money ? gameHomeGatherCoins(paid.stacks, money) : paid.stacks,
          journal: paid.journal,
          value: null,
          metadata: {
            gameMusic: {
              ...game.kept,
              sets: game.kept.sets + 1,
              fame: { ...game.kept.fame, [at.id]: fame },
              marks: first ? { ...marks, [at.id]: rose } : marks,
            },
            gameTime: time,
            gameLifeSkills: skills,
            gameLoyalty: loyalty,
            ...(players.length > 1
              ? {
                  gameBonds: gameBondsLived(
                    gameBondBook(current),
                    players.map((each) => each.name),
                    "together",
                  ),
                }
              : {}),
            gameActsPending: {
              ...pending,
              lines: [...pending.lines, ...lines].slice(-60),
              ...(first ? { notable: true } : {}),
            },
            ...(first && keeper
              ? addGameMusicTags(current, keeper, `the party's music is ${gameMusicFameBand(fame)} in ${at.name}`)
              : {}),
          },
        };
      });
      if (!committed) return new GameRouteRefusal(404, { error: "Game not found." });
      if (refused) return refuse(refused);
      if (time) {
        await updateLatestGameStateWithTrackerLocks(createGameStateStorage(db), chatId, { time: formatGameTime(time) });
        await passGameInventoryTime(db, chatId, GAME_PERFORM_MINUTES);
      }
      return { ...view((await read(chatId))!), last, ...(time ? { time: formatGameTime(time) } : {}) };
    },
  };
}
