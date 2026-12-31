// Game: the story as the next turn will find it, read after the party walks, opens something or fights, so the quest log
// follows at once. Nothing is written: the turn itself (generation/run-generation.ts) still trips the events.
import {
  gameDungeonWalkFromMetadata,
  readToldLedger,
  storyFightBroken,
  storyFightOutcome,
  storyTurn,
  worldHomesPendingFromMetadata,
  worldPresent,
  worldTown,
  worldTownVisitFromMetadata,
  worldTownVisitTags,
  worldWalkFromMetadata,
  worldWalkTags,
  type GameWorld,
  type StoryScript,
  type StoryState,
} from "@marinara-engine/shared";
import type { DB } from "../../db/connection.js";
import { logger } from "../../lib/logger.js";
import { gameDungeonFightOver } from "./dungeon-spawns.service.js";
import { gameNoncombatants, gamePartySize, storyPartyNames, storyWorldFacts } from "./experience-companions.service.js";
import type { GameRepliesBefore } from "./game-market.service.js";
import { gameTellsFights } from "./ruleset-registry.service.js";
import { gameStorySpends } from "./story-item-uses.service.js";
import { gameClockMinutes } from "./time.service.js";

/** The story's state once what the party did since the last reply counts, or null when it did nothing or the story could
 *  not be read ahead. Skill checks and saves wait for the turn, which rolls them. */
export async function storyAhead(
  db: DB,
  chatId: string,
  meta: Record<string, unknown>,
  game: GameWorld,
  story: StoryScript,
  replies: GameRepliesBefore,
): Promise<StoryState | null> {
  try {
    const walk = worldWalkFromMetadata(meta);
    const visit = worldTownVisitFromMetadata(meta);
    const dungeonWalk = gameDungeonWalkFromMetadata(meta);
    const homes = worldHomesPendingFromMetadata(meta);
    if (!walk && !visit && !dungeonWalk && !homes.length && !replies.player) return null;
    const town = visit ? worldTown(game, visit.settlementId, worldPresent(game, replies.ledger)) : null;
    const walkTags = walk ? worldWalkTags(game, walk) : "";
    const visitTags = visit && town ? worldTownVisitTags(town, visit) : "";
    const told = readToldLedger(
      (walk && visit && visit.settlementId !== walk.to ? visitTags + walkTags : walkTags + visitTags) + homes.join(""),
    );
    const present = worldPresent(game, [...replies.ledger, ...told]);
    const own = replies.all.slice(replies.carried?.tags ? 1 : 0);
    const place = dungeonWalk?.place;
    return storyTurn(story, {
      game,
      replies: replies.all,
      repliesBefore: (replies.carried?.replies ?? 0) + own.length,
      latest: own.filter((reply) => reply.trim()).at(-1) ?? replies.carried?.last ?? null,
      told,
      added: present.places,
      day: present.day,
      fight: storyFightOutcome(replies.player),
      foe: gameDungeonFightOver(meta),
      narratedFights: await gameTellsFights(meta),
      broke: storyFightBroken(replies.player),
      party: storyPartyNames(meta),
      partySize: gamePartySize(meta, await gameNoncombatants(db, chatId, meta)),
      facts: storyWorldFacts(meta, present),
      spends: gameStorySpends(meta),
      clock: gameClockMinutes(meta.gameTime),
      player: replies.player,
      opened: place ? (dungeonWalk.opened ?? []).map((thing) => ({ place, thing })) : [],
      steps: [
        ...(visit?.steps ?? []).map((step) => ({ place: visit!.settlementId, ...step })),
        ...(place ? (dungeonWalk.steps ?? []).map((step) => ({ place, ...step })) : []),
      ],
    }).state;
  } catch (error) {
    logger.warn(error, "[game/story] Chat %s's quests could not be read ahead of the next turn", chatId);
    return null;
  }
}
