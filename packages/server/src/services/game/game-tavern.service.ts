// Dice and cards at the inn (shared tavern-games.ts): the stake is taken when the game is laid out, the server throws
// and draws, and what is won is paid when it is over. No Game Master turn is spent; the next one is told how it went.
import {
  gameBondBook,
  gameBondKey,
  normalizeGameInventoryStacks,
  playSixDice,
  playTwentyOne,
  startSixDice,
  startTwentyOne,
  TAVERN_MINUTES,
  TAVERN_PURSE,
  TAVERN_STAKES,
  tavernGameOver,
  tavernOpen,
  worldHomeSaid,
  applyGameInventoryOps,
  gameInventoryCoinWorth,
  type TavernGame,
  type TavernMove,
  type TavernView,
  type WorldActsPending,
  companyBusinessHere,
  companyFromMetadata,
  companyStash,
  companyThe,
} from "@marinara-engine/shared";
import type { DB } from "../../db/connection.js";
import { parseJsonRecord } from "../../utils/large-json.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { createGameStateStorage } from "../storage/game-state.storage.js";
import {
  gameHomeGatherCoins,
  gameHomeMoney,
  gameHomePay,
  gameHomePayers,
  gameHomePlayerName,
  type GameHomeMoney,
} from "./game-homes.service.js";
import { rollDieSecurely } from "./dice-rng.js";
import { updateLatestGameStateWithTrackerLocks } from "./game-chat-records.js";
import {
  commitGameInventoryChange,
  loadGameInventoryItemBook,
  passGameInventoryTime,
} from "./game-inventory.service.js";
import { gameCompanionNames } from "./game-loyalty.service.js";
import { GameRouteRefusal } from "./game-request-results.js";
import { gameRosterPlace } from "./game-roster-place.js";
import { addMinutes, createInitialTime, formatGameTime, type GameTime } from "./time.service.js";

/** What a friendly game does for two who play it, once a day. */
const FRIENDLY = 2;

interface KeptTavern {
  day: number;
  town: string;
  /** What the regulars have lost to the party today, in the smallest coin. */
  lost: number;
  friendly?: string[];
  game?: { stake: number; with?: string; state: TavernGame };
}

export function createGameTavern(db: DB) {
  const chats = createChatsStorage(db);

  async function read(chatId: string) {
    const chat = await chats.getById(chatId);
    if (!chat || chat.mode !== "game") return null;
    const meta = parseJsonRecord(chat.metadata) ?? {};
    const at = await gameRosterPlace(db, chatId, meta);
    const clock = (meta.gameTime as GameTime) ?? createInitialTime();
    const kept = meta.gameTavern as KeptTavern | undefined;
    const today: KeptTavern =
      kept && kept.day === clock.day && kept.town === at.id
        ? kept
        : // A game goes on past midnight; one left behind in another town is over.
          { day: clock.day, town: at.id, lost: 0, ...(kept?.game && kept.town === at.id ? { game: kept.game } : {}) };
    const player = await gameHomePlayerName(db, chatId);
    return {
      meta,
      at,
      clock,
      today,
      player: player?.trim() || "the player",
      companions: gameCompanionNames(meta, player),
      money: await gameHomeMoney(db, chatId),
    };
  }
  type Read = NonNullable<Awaited<ReturnType<typeof read>>>;

  const purse = (meta: Record<string, unknown>, money: GameHomeMoney) => {
    const stacks = normalizeGameInventoryStacks(meta.gameInventory);
    return gameHomePayers(stacks).reduce(
      (sum, holder) => sum + gameInventoryCoinWorth(stacks, holder, money.family),
      0,
    );
  };

  function view(game: Read): TavernView {
    const { money, today } = game;
    const has = money ? purse(game.meta, money) : 0;
    return {
      town: game.at.settlement ? game.at.name : null,
      open: tavernOpen(game.clock.hour),
      ...(money ? { purse: worldHomeSaid(has, money.family, true) } : {}),
      stakes: money
        ? TAVERN_STAKES.map((times) => {
            const stake = Math.max(1, Math.round(money.everyday * times));
            return { stake, said: worldHomeSaid(stake, money.family), can: has >= stake };
          })
        : [],
      dry: !!money && today.lost >= money.everyday * TAVERN_PURSE,
      companions: game.companions,
      game: today.game
        ? {
            ...today.game,
            ...(money && today.game.stake ? { said: worldHomeSaid(today.game.stake, money.family) } : {}),
          }
        : null,
    };
  }

  return {
    async state(chatId: string) {
      const game = await read(chatId);
      return game ? view(game) : new GameRouteRefusal(404, { error: "Game not found." });
    },
    async act(chatId: string, move: TavernMove) {
      const game = await read(chatId);
      if (!game) return new GameRouteRefusal(404, { error: "Game not found." });
      const { today, money } = game;
      const refuse = (error: string) => new GameRouteRefusal(409, { error });
      if (game.meta.gameActiveState === "combat") return refuse("You can't do this during a fight.");
      if (!game.at.settlement) return refuse("There is no inn here.");

      let next: KeptTavern;
      let pay = 0;
      if (move.kind === "start") {
        if (today.game && !tavernGameOver(today.game.state)) return refuse("Finish the game on the table first.");
        if (!tavernOpen(game.clock.hour)) return refuse("Games start at noon.");
        if (move.with && !game.companions.includes(move.with)) return refuse("That companion isn't here.");
        const seen = view(game);
        if (!move.with) {
          const stake = seen.stakes.find((each) => each.stake === move.stake);
          if (!stake) return refuse("Nobody here will play for that stake.");
          if (seen.dry) return refuse("Nobody here will play for money again today.");
          if (!stake.can) return refuse("The party can't afford that stake.");
          pay = -stake.stake;
        }
        const state = move.game === "dice" ? startSixDice(rollDieSecurely) : startTwentyOne(rollDieSecurely);
        next = {
          ...today,
          game: { stake: move.with ? 0 : move.stake, state, ...(move.with ? { with: move.with } : {}) },
        };
      } else {
        const on = today.game;
        if (!on) return refuse("There is no game on the table.");
        if (move.kind === "leave") {
          // Getting up from an unfinished game leaves the stake on the table.
          const { game: _left, ...rest } = today;
          await chats.patchMetadata(chatId, { gameTavern: rest });
          return view((await read(chatId))!);
        }
        const state =
          move.kind === "dice" && on.state.kind === "dice"
            ? playSixDice(on.state, move, rollDieSecurely)
            : move.kind === "cards" && on.state.kind === "cards"
              ? playTwentyOne(on.state, move.then, rollDieSecurely)
              : null;
        if (!state) return refuse("That move isn't allowed.");
        next = { ...today, game: { ...on, state } };
      }

      const on = next.game!;
      const over = tavernGameOver(on.state);
      const even = on.state.kind === "cards" && !!on.state.even;
      if (over && on.stake) {
        pay += even ? on.stake : on.state.won ? on.stake * 2 : 0;
        next.lost += even ? 0 : on.state.won ? on.stake : -on.stake;
        // Losing to them doesn't make the regulars richer than they came.
        next.lost = Math.max(0, next.lost);
      }
      const friendly = over && on.with && !next.friendly?.includes(on.with) ? on.with : undefined;
      if (friendly) next.friendly = [...(next.friendly ?? []), friendly];
      const minutes = TAVERN_MINUTES[on.state.kind];
      const how = even ? "drew" : on.state.won ? "won" : "lost";
      const said = money && on.stake ? worldHomeSaid(on.stake, money.family) : "";
      const what = on.state.kind === "dice" ? "Six Dice" : "Twenty-One";
      const ownHouse = companyBusinessHere(companyFromMetadata(game.meta), game.at.id);
      const table =
        ownHouse && (ownHouse.trade === "tavern" || ownHouse.trade === "gaming")
          ? `their own ${ownHouse.tradeName || companyThe(ownHouse.words)}`
          : "the inn";
      // who played, who won and whose coin it was: the story had Torvin lose what the player lost (playtest, 2026-12-25)
      const line = on.with
        ? `${game.player} and ${on.with} played a friendly game of ${what} at ${table} in ${game.at.name}, with no coin on it, and ${even ? "it was a draw" : `${on.state.won ? game.player : on.with} won`}`
        : `${game.player}, alone, played ${what} for coin against the regulars at ${table} in ${game.at.name}, and ${how === "drew" ? "drew" : `${how} ${said}`}`;
      const book = pay > 0 ? await loadGameInventoryItemBook(db, { chatId }, "game-master") : undefined;
      let time: GameTime | null = null;
      let short = false;
      let moved = false;
      const before = JSON.stringify(game.meta.gameTavern ?? null);
      const committed = await commitGameInventoryChange(db, chatId, (stacks, current) => {
        time = null;
        short = false;
        // Two presses at once: the second one finds another table and changes nothing.
        moved = JSON.stringify(current.gameTavern ?? null) !== before;
        if (moved) return { stacks, journal: [], value: null };
        let after = stacks;
        let journal: ReturnType<typeof applyGameInventoryOps>["journal"] = [];
        if (pay < 0 && money) {
          const paid = gameHomePay(stacks, money, -pay);
          if (!paid.ok) {
            short = true;
            return { stacks, journal: [], value: null };
          }
          after = paid.stacks;
        } else if (pay > 0 && money) {
          const ops: Array<Parameters<typeof applyGameInventoryOps>[1][number]> = [];
          let rest = pay;
          for (const coin of [...money.family].sort((a, b) => b.value - a.value)) {
            const count = Math.floor(rest / coin.value);
            if (count > 0) ops.push({ op: "add", name: coin.name, item: coin.item, count, log: true });
            rest -= count * coin.value;
          }
          const won = applyGameInventoryOps(stacks, ops, undefined, book ?? undefined, rollDieSecurely);
          after = gameHomeGatherCoins(won.stacks, money);
          journal = won.journal;
        }
        // a game for coin in a tavern or gaming house of the company's own: the house takes its tenth of the stake
        // (plan step 7, 2027-01-01)
        let houseMeta: Record<string, unknown> = {};
        if (over && on.stake && !on.with && game.at.settlement) {
          const company = companyFromMetadata(current);
          const house = companyBusinessHere(company, game.at.id);
          if (house && (house.trade === "tavern" || house.trade === "gaming")) {
            companyStash(company, game.at.id).money += Math.max(1, Math.round(on.stake * 0.1));
            houseMeta = { gameCompany: company };
          }
        }
        const pending = (current.gameActsPending as WorldActsPending | undefined) ?? { lines: [] };
        const bonds = gameBondBook(current);
        const pair = friendly ? gameBondKey(game.player, friendly) : "";
        if (over) time = addMinutes((current.gameTime as GameTime) ?? createInitialTime(), minutes);
        return {
          stacks: after,
          journal,
          value: null,
          metadata: {
            ...houseMeta,
            gameTavern: next,
            ...(over
              ? { gameTime: time, gameActsPending: { ...pending, lines: [...pending.lines, line].slice(-60) } }
              : {}),
            ...(friendly
              ? {
                  gameBonds: {
                    ...bonds,
                    [pair]: { ...bonds[pair], value: Math.min(100, (bonds[pair]?.value ?? 0) + FRIENDLY) },
                  },
                }
              : {}),
          },
        };
      });
      if (!committed) return new GameRouteRefusal(404, { error: "Game not found." });
      if (moved) return refuse("The game has changed since then. Try again.");
      if (short) return refuse("The party can't afford that stake.");
      if (time) {
        await updateLatestGameStateWithTrackerLocks(createGameStateStorage(db), chatId, { time: formatGameTime(time) });
        await passGameInventoryTime(db, chatId, minutes);
      }
      return view((await read(chatId))!);
    },
  };
}
