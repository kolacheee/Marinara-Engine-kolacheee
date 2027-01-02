// Game: how the companions get on, and the scene where they talk among themselves (shared game-bonds.ts, company-talk.ts).
import {
  activeGamePartyCards,
  worldPlaceByName,
  worldTravelDays,
  companyFromMetadata,
  companyTalk,
  companyTalkText,
  gameBondBook,
  gameBondPairs,
  gameBondsAfterReplies,
  gameBondsText,
  gameHurtsText,
  gameLoyaltyBand,
  gameLoyaltyBook,
  gameLoyaltyOf,
  gameReserveHere,
  gameReservesFromMetadata,
  gameStoryFromMetadata,
  marinaraRandom,
  normalizeGameInventoryStacks,
  readStoryLedger,
  readStoryPlot,
  storyObjectives,
  storyObjectivesAhead,
  storyPerson,
  storyPlotText,
  storyQuests,
  storyState,
  type CompanyTalk,
  type CompanyTalkPast,
  type GameCampaignPlan,
  type PartyArc,
  type StoryQuest,
  type StoryQuestEnded,
  type StoryThread,
} from "@marinara-engine/shared";
import type { DB } from "../../db/connection.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { friendsCarry, friendsForGm } from "./game-friends.service.js";
import { gameHomePlayerName } from "./game-homes.service.js";
import { gameCompanionNames } from "./game-loyalty.service.js";
import { gameRepliesBefore, type GameRepliesBefore } from "./game-market.service.js";
import { gameRosterPlace } from "./game-roster-place.js";
import { storyAhead, storyWaits } from "./story-ahead.service.js";
import { gameStorySpends, keepStorySpend } from "./story-item-uses.service.js";
import { loadGameWorld } from "./game-world.service.js";
import { storyTakenText } from "./story-shift.js";
import { gameLimitClock, type GameTime } from "./time.service.js";
import { GameRouteRefusal } from "./game-request-results.js";
import { parseJsonRecord } from "../../utils/large-json.js";

const TALKS_KEPT = 24;

interface KeptTalk extends CompanyTalk {
  /** What the player's turn says: the scene belongs to that turn alone, and to every retelling of it. */
  said: string;
  place: string;
  /** Replies before it, to know a fight since. */
  after: number;
}

const arcsOf = (meta: Record<string, unknown>) =>
  (Array.isArray(meta.gamePartyArcs) ? (meta.gamePartyArcs as PartyArc[]) : []).filter(
    (arc) => typeof arc?.name === "string" && !arc.completed,
  );
const clocksOf = (meta: Record<string, unknown>) => {
  const plan = (meta.gameBlueprint as { campaignPlan?: GameCampaignPlan } | null | undefined)?.campaignPlan;
  return (Array.isArray(plan?.pressureClocks) ? plan.pressureClocks : []).filter(
    (clock) => typeof clock?.name === "string",
  );
};
const captivesOf = (meta: Record<string, unknown>) => {
  const members = companyFromMetadata(meta).members;
  return gameReservesFromMetadata(meta)
    .filter((reserve) => members[reserve.id]?.captive)
    .map((reserve) => reserve.name);
};
const threadsOf = (meta: Record<string, unknown>) =>
  (Array.isArray(meta.gameStoryThreads) ? (meta.gameStoryThreads as StoryThread[]) : []).filter(
    (thread) => typeof thread?.name === "string",
  );

const endedOf = (meta: Record<string, unknown>) =>
  (Array.isArray(meta.gameQuestsEnded) ? (meta.gameQuestsEnded as StoryQuestEnded[]) : []).filter(
    (quest) => typeof quest?.name === "string",
  );

/** The story's threads as the replies so far left them. */
export const storyPlotOf = (meta: Record<string, unknown>, replies: readonly string[]) =>
  readStoryPlot(replies, threadsOf(meta), endedOf(meta));

/** How long the way is to the places the open threads lead to: a grain run "of a few days" went to a town 85 days off
 *  (war playtest, 2026-12-25). */
async function threadsFar(db: DB, chatId: string, meta: Record<string, unknown>, where: string[]) {
  const world = where.length ? await loadGameWorld(db, chatId, meta) : null;
  if (!world) return "";
  const from = (await gameRosterPlace(db, chatId, meta)).id;
  const days = worldTravelDays(world, from);
  const far = [...new Set(where)].flatMap((name) => {
    const place = worldPlaceByName(world.world, name);
    const way = place && place.id !== from ? days.get(place.id) : undefined;
    return way === undefined ? [] : [`${place!.name}, about ${Math.max(1, Math.round(way))} days away`];
  });
  return far.length ? `How far they lead from here: ${far.join("; ")}. Never tell a shorter way.` : "";
}

/** The companions and the player's own character: what `[bond: ...]` may name. */
const withPlayer = (names: readonly string[], player: string | null) => [...names, player?.trim() || "the player"];

/** What a new session takes over from the replies it can no longer read. */
export function storyCarry(
  meta: Record<string, unknown>,
  replies: readonly string[],
  player: string | null,
): Record<string, unknown> {
  const plot = storyPlotOf(meta, replies);
  return {
    ...friendsCarry(meta, replies, player),
    gameBonds: gameBondsAfterReplies(gameBondBook(meta), replies, withPlayer(gameCompanionNames(meta, player), player)),
    gameStoryThreads: plot.threads,
    gameQuestsEnded: plot.ended,
    gameTalk: null,
  };
}

/** The Game Master's standing notes on the story's threads and the companions, and the talk this turn asked for. */
export async function storyNotesForGm(
  db: DB,
  chatId: string,
  meta: Record<string, unknown>,
  turn: { replies: readonly string[]; said: string },
): Promise<{
  storyThreads?: string;
  companionBonds?: string;
  companyTalk?: string;
  friends?: string;
  injuries?: string;
  takenGear?: string;
}> {
  const player = await gameHomePlayerName(db, chatId);
  const names = gameCompanionNames(meta, player);
  const twists = Array.isArray(meta.gamePlotTwists)
    ? meta.gamePlotTwists.filter((twist): twist is string => typeof twist === "string" && !!twist.trim())
    : [];
  const plot = readStoryPlot(turn.replies, threadsOf(meta), endedOf(meta));
  const far = await threadsFar(
    db,
    chatId,
    meta,
    plot.threads.flatMap((thread) => thread.where ?? []),
  );
  const threads = storyPlotText(
    plot,
    {
      twists,
      clocks: clocksOf(meta),
      companions: arcsOf(meta)
        .map((arc) => arc.name)
        .filter((name) => names.some((each) => each.toLowerCase() === name.trim().toLowerCase())),
    },
    (meta.gameTime as GameTime | undefined)?.day,
  );
  const bonds = gameBondsText(
    gameBondsAfterReplies(gameBondBook(meta), turn.replies, withPlayer(names, player)),
    names,
    captivesOf(meta),
  );
  const friends = friendsForGm(meta, turn, player);
  const talk = meta.gameTalk as KeptTalk | null | undefined;
  const injuries = gameHurtsText(activeGamePartyCards(meta), (meta.gameTime as GameTime | undefined)?.day ?? 1);
  const takenGear = storyTakenText(
    turn.replies.at(-1) ?? "",
    normalizeGameInventoryStacks(meta.gameInventory),
    withPlayer(names, player),
  );
  return {
    ...(threads ? { storyThreads: [threads, far].filter(Boolean).join("\n") } : {}),
    ...(bonds ? { companionBonds: bonds } : {}),
    ...(friends ? { friends } : {}),
    ...(injuries ? { injuries } : {}),
    ...(takenGear ? { takenGear } : {}),
    ...(talk?.said && turn.said.trim() === talk.said
      ? { companyTalk: companyTalkText(talk, talk.place, player || "the player's character") }
      : {}),
  };
}

/** The quests the game's own story script has open for the party, and those it is done with. */
async function scriptQuests(db: DB, chatId: string, meta: Record<string, unknown>, replies: GameRepliesBefore) {
  const open: StoryQuest[] = [];
  const ended: StoryQuestEnded[] = [];
  const world = meta.gameStory ? await loadGameWorld(db, chatId, meta) : null;
  const story = gameStoryFromMetadata(meta, world);
  if (!world || !story) return { open, ended, waiting: false };
  // Given up since the story's last turn: every spend it has recorded is in the replies.
  const recorded = new Set(readStoryLedger(replies.all).map((entry) => entry.spend));
  const spends = gameStorySpends(meta).filter((spend) => !recorded.has(spend.id));
  const state = storyState(story, readStoryLedger(replies.all));
  const ahead = await storyAhead(db, chatId, meta, world, story, replies);
  for (const quest of storyObjectivesAhead(story, state, ahead?.state ?? state, {
    turn: replies.all.length - (replies.carried?.tags ? 1 : 0) + (replies.carried?.replies ?? 0) + 1,
    clock: gameLimitClock(meta.gameTime, meta.gameWorld),
  })) {
    if (!quest.summary) continue;
    if (quest.done || quest.failed) {
      ended.push({
        name: quest.title,
        outcome: quest.failed ? "failed" : "done",
        ...(quest.late ? { late: true } : {}),
        note: quest.outcome ? `${quest.outcome}. ${quest.summary}` : quest.summary,
      });
      continue;
    }
    const from = quest.from ?? quest.companion;
    const asker = from ? storyPerson(world, from) : undefined;
    const where = world.world.places.find((place) => place.id === quest.place)?.name;
    open.push({
      name: quest.title,
      goal: quest.text,
      note: quest.summary,
      ...(asker?.named ? { from: asker.name } : {}),
      ...(where ? { where } : {}),
      ...(quest.main ? { main: true } : {}),
      ...(quest.left ? { left: quest.left } : {}),
      ...(quest.goals ? { goals: quest.goals } : {}),
      ...(quest.past ? { past: quest.past } : {}),
      ...(quest.reached ? { reached: true } : {}),
      ...(quest.drop
        ? { drop: true, ...(spends.some((spend) => spend.flag === quest.drop) ? { dropping: true } : {}) }
        : {}),
    });
  }
  // The last quest is over and the next one begins with the next reply: the log stood empty, as if the story were too
  // (Sonnet builder playtest, 2027-01-01).
  const next =
    !open.length && !!ahead && storyObjectives(story, ahead.state).some((quest) => !quest.done && !quest.failed);
  return {
    open,
    ended,
    waiting: next || open.some((quest) => quest.reached) || (!!ahead && storyWaits(story, ahead)),
  };
}

export function createCompanyTalk(db: DB) {
  const chats = createChatsStorage(db);
  const read = async (chatId: string) => {
    const chat = await chats.getById(chatId);
    if (!chat || chat.mode !== "game") return null;
    const meta = parseJsonRecord(chat.metadata) ?? {};
    const player = await gameHomePlayerName(db, chatId);
    const before = await gameRepliesBefore(db, chatId);
    const replies = before.all;
    const names = gameCompanionNames(meta, player);
    return {
      meta,
      player,
      replies,
      before,
      names,
      bonds: gameBondsAfterReplies(gameBondBook(meta), replies, withPlayer(names, player)),
    };
  };
  return {
    /** The player's quest log, as the story's threads leave it. */
    async quests(chatId: string) {
      const game = await read(chatId);
      if (!game) return new GameRouteRefusal(404, { error: "Game not found." });
      const { meta, replies } = game;
      const plot = storyPlotOf(meta, replies);
      const followed = typeof meta.gameQuestFollowed === "string" ? meta.gameQuestFollowed : null;
      const script = await scriptQuests(db, chatId, meta, game.before);
      // A thread the Game Master opened for one of the story's own quests is that quest.
      const own = new Set([...script.open, ...script.ended].map((quest) => quest.name.trim().toLowerCase()));
      const isOther = (quest: { name: string }) => !own.has(quest.name.trim().toLowerCase());
      const open = [
        ...script.open,
        ...storyQuests(plot, (meta.gameTime as GameTime | undefined)?.day).filter(isOther),
      ].sort((a, b) => +!!b.main - +!!a.main);
      return {
        open,
        ended: [...[...plot.ended].reverse().filter(isOther), ...script.ended],
        followed: open.find((quest) => quest.name === followed)?.name ?? open[0]?.name ?? null,
        // Something of the story is set off and comes with the next reply.
        ...(script.waiting ? { waiting: true } : {}),
      };
    },
    /** The player gives up a quest that lets them: the story's next turn has it fail. */
    async dropQuest(chatId: string, name: string) {
      const game = await read(chatId);
      if (!game) return new GameRouteRefusal(404, { error: "Game not found." });
      const story = gameStoryFromMetadata(game.meta, await loadGameWorld(db, chatId, game.meta));
      const quest =
        story &&
        storyObjectives(story, storyState(story, readStoryLedger(game.replies))).find(
          (each) => each.title === name && each.drop,
        );
      if (!quest) return new GameRouteRefusal(409, { error: "This quest can't be given up now." });
      await keepStorySpend(db, chatId, { id: crypto.randomUUID(), flag: quest.drop!, add: 1, quiet: true });
      return { ok: true };
    },
    /** Every pair of the company with something between them. */
    async bonds(chatId: string) {
      const game = await read(chatId);
      if (!game) return new GameRouteRefusal(404, { error: "Game not found." });
      return { pairs: gameBondPairs(game.bonds, game.names), companions: game.names.length };
    },
    /** Picks tonight's talk and keeps it for the turn that says `said`. */
    async talk(chatId: string, body: { said: string; placeId?: string | null; where: "camp" | "inn" | "home" }) {
      const game = await read(chatId);
      if (!game) return new GameRouteRefusal(404, { error: "Game not found." });
      const { meta, replies } = game;
      if (meta.gameActiveState === "combat")
        return new GameRouteRefusal(409, { error: "You can't do this during a fight." });
      const captives = captivesOf(meta);
      const away = new Set(
        gameReservesFromMetadata(meta)
          .filter((reserve) => captives.includes(reserve.name) || !gameReserveHere(reserve, body.placeId))
          .map((reserve) => reserve.name),
      );
      const names = game.names.filter((name) => !away.has(name));
      const past = (Array.isArray(meta.gameTalks) ? meta.gameTalks : []) as Array<CompanyTalkPast & { after?: number }>;
      const loyalty = gameLoyaltyBook(meta);
      const since = past.at(-1)?.after ?? 0;
      const picked = companyTalk(
        {
          names,
          bonds: game.bonds,
          stories: arcsOf(meta).flatMap((arc) => {
            const name = names.find((each) => each.toLowerCase() === arc.name.trim().toLowerCase());
            return name ? [{ name, arc: arc.arc }] : [];
          }),
          captives,
          unhappy: names.filter((name) =>
            ["unhappy", "leaving"].includes(gameLoyaltyBand(gameLoyaltyOf(loyalty, name).value)),
          ),
          fought: replies.slice(since).some((reply) => /\[state:\s*combat|\[combat:/iu.test(reply)),
          player: game.player || "the player's character",
          past,
        },
        marinaraRandom(`company-talk:${chatId}:${replies.length}:${past.length}`),
      );
      if (!picked) return new GameRouteRefusal(409, { error: "There is nobody here to talk with." });
      const place =
        body.where === "home"
          ? "at home"
          : body.where === "inn"
            ? "at the inn, over a table"
            : "around the camp's fire or lamp";
      const day = (meta.gameTime as GameTime | undefined)?.day ?? 1;
      const kept: KeptTalk = { ...picked, said: body.said.trim(), place, after: replies.length };
      await chats.patchMetadata(chatId, () => ({
        gameTalk: kept,
        gameTalks: [
          ...past,
          { day, kind: picked.kind, who: picked.who, about: picked.about, after: replies.length },
        ].slice(-TALKS_KEPT),
      }));
      return { who: picked.who };
    },
  };
}
