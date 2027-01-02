import {
  experienceSetupDefaultsSchema,
  storyAsPlayed,
  storyStartedAt,
  worldEditIssues,
  worldIsSite,
  type GameWorld,
  type StoryScript,
} from "@marinara-engine/shared";
import { z } from "zod";
import type { DB } from "../../db/connection.js";
import { createGenerationEventSink } from "../../routes/generate/sse.js";
import { parseJsonRecord } from "../../utils/large-json.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { gameHomePlayerName } from "./game-homes.service.js";
import { GameRouteRefusal } from "./game-request-results.js";
import type { createGameSetup } from "./game-setup.service.js";
import { madeDungeonMap } from "./made-dungeon.service.js";
import { loadRulesetRegistry } from "./ruleset-registry.service.js";

/** How a maker's test of a library world begins (Capability API 1.889): everything left out is as a new game has it. */
export const gameTestPlaySchema = z
  .object({
    /** Where the party is: a settlement, or a place in one. */
    place: z.string().min(1).max(16).optional(),
    day: z.number().int().min(1).max(3650).optional(),
    hour: z.number().int().min(0).max(23).optional(),
    /** How far the story is: its flags, as it is played (a quest's step, a choice taken, a check's result). */
    flags: z.record(z.string().max(80), z.union([z.boolean(), z.number().finite()])).optional(),
    personaId: z.string().min(1).max(200).optional(),
    connectionId: z.string().min(1).max(200).optional(),
    /** What the Experience it is for fills the Game Master's setup in with. */
    setup: experienceSetupDefaultsSchema.optional(),
  })
  .strict();
export type GameTestPlayInput = z.infer<typeof gameTestPlaySchema>;

/** Which library world a game is a test of, in its chat's metadata. */
const TEST_KEY = "gameTestOf";
const testName = (world: string) => `Test: ${world}`.slice(0, 200);

/** Starts a game of a library world with no setup questions and no setup written by the model: its story put where the
 *  maker wants it, and the Game Master's first message still to come. `earlier` are the tests of the same world made
 *  before and not renamed, for the caller to offer or clear away. */
export function createGameTestPlay(db: DB, game: ReturnType<typeof createGameSetup>) {
  const chats = createChatsStorage(db);

  return async (
    source: { id: string; name: string; game: GameWorld; story: StoryScript | null },
    input: GameTestPlayInput,
  ): Promise<{ chatId: string; earlier: string[] } | GameRouteRefusal> => {
    const refuse = (status: number, error: string) => new GameRouteRefusal(status, { error });
    const { world, frozen: _frozen, compiled: _compiled, ...inputs } = source.game;
    const setup = input.setup ?? {};

    let edits = inputs.edits;
    let inside: GameWorld["world"]["places"][number] | null = null;
    if (input.place) {
      const place = world.places.find((each) => each.id === input.place);
      if (!place) return refuse(400, "That place is not in this world.");
      const starts = (id: string) => ({ ...(edits ?? { editsVersion: 1 as const }), start: id });
      // A game starts at a settlement, so somewhere in one starts there and goes on in.
      let town: typeof place | undefined = place;
      while (town && worldEditIssues(inputs, starts(town.id)).length) {
        const above: string | null | undefined = town.parentId;
        town = above ? world.places.find((each) => each.id === above) : undefined;
      }
      if (!town) return refuse(400, `A game cannot start at ${place.name}. Pick a settlement or a place in one.`);
      if (town.id !== world.startId) edits = starts(town.id);
      if (town.id !== place.id) inside = place;
    }

    const told = source.story && input.flags ? storyStartedAt(storyAsPlayed(source.story), input.flags) : "";
    if (told === null || (!source.story && Object.keys(input.flags ?? {}).length))
      return refuse(400, "The story has changed since this test was set up. Check how far it should be and try again.");

    const installed = setup.ruleset?.length ? await loadRulesetRegistry(db) : null;
    const ruleset = setup.ruleset?.map((id) => installed!.get(id)).find((each) => each !== undefined);
    if (setup.ruleset?.length && !ruleset)
      return refuse(400, "None of the rules this Experience is written for is installed.");

    // Never the premise: the player reads this first, and the premise tells who did it. The Game Master has it with the world.
    const setting = setup.setting ?? source.name;
    let refused: GameRouteRefusal | null = null;
    const created = await game.executeCreateGame(
      {
        name: testName(source.name),
        preferences: setup.preferences ?? "",
        ...(input.connectionId ? { connectionId: input.connectionId } : {}),
        setupConfig: {
          genre: setup.genre?.join(", ") ?? inputs.kit.label,
          setting,
          tone: setup.tone?.join(", ") ?? (edits?.cozy ? "Whimsical" : "Serious"),
          difficulty: (setup.difficulty ?? "Normal").toLowerCase(),
          rating: setup.rating ?? "sfw",
          gameStyle: "overworld",
          gmMode: "standalone",
          // As the setup wizard makes every new game: its fights are the Engine's.
          combatDirector: true,
          playerGoals: setup.playerGoals ?? "",
          partyCharacterIds: [],
          ...(input.personaId ? { personaId: input.personaId } : {}),
          ...(setup.artStylePrompt ? { artStylePrompt: setup.artStylePrompt } : {}),
          ...(setup.language ? { language: setup.language } : {}),
          ...(setup.combatStyle ? { combatStyle: setup.combatStyle } : {}),
          ...(setup.intro ? { gameIntro: setup.intro } : {}),
          ...(setup.gameSpecialInstructions ? { gameSpecialInstructions: setup.gameSpecialInstructions } : {}),
          ...(ruleset
            ? { ruleset: { id: ruleset.definition.id, version: ruleset.definition.version, options: {} } }
            : {}),
          worldKit: inputs.kit,
          world: {
            seed: inputs.seed,
            grounding: inputs.grounding,
            brief: inputs.brief,
            generatorVersion: inputs.generatorVersion,
            ...(edits ? { edits } : {}),
          },
          ...(source.story ? { story: source.story } : {}),
        },
      } as unknown as Parameters<typeof game.executeCreateGame>[0],
      createGenerationEventSink({
        onEvent: () => undefined,
        onFinish: ({ statusCode, body }) => {
          refused = new GameRouteRefusal(statusCode, (body as Record<string, unknown> | undefined) ?? {});
        },
      }),
    );
    if (refused) return refused;
    const chatId = (created as { sessionChat?: { id?: string } } | undefined)?.sessionChat?.id;
    if (!chatId) return refuse(500, "The test game could not be made.");

    const player = await gameHomePlayerName(db, chatId);
    await game.applyWrittenSetup(chatId, {
      worldOverview: setting,
      // With no persona the game screen calls them "Player"; another name here would be a second person in the party.
      // (what their maker says of them is theirs in a fight too: somebody with powers was a swordsman without a word on
      // what they can do, Sonnet builder playtest, 2027-01-02)
      characterCards: [
        {
          name: player ?? "Player",
          ...(edits?.player?.role ? { shortDescription: edits.player.role } : {}),
        },
      ],
    });
    // A site the world keeps closed is opened too, or its map could not be entered from where the test begins.
    const within = inside as GameWorld["world"]["places"][number] | null;
    const insideName = within?.name.replace(/["[\]]/g, "");
    const tags = `${told}${insideName ? `[map: reveal name="${insideName}"][place: name="${insideName}" result="ok"]` : ""}`;
    await chats.patchMetadata(chatId, (fresh) => {
      // On the screen the party is where the Game Master is told it is: on the place's own map, at the place out in the
      // land, or in the streets of its town (two builder playtests, 2027-01-01: the map showed the country outside).
      const map = within && madeDungeonMap(source.game, fresh, within.id);
      return {
        [TEST_KEY]: source.id,
        ...(within && worldIsSite(source.game, within.id)
          ? { gameWorldAt: { ...within.at, near: within.id, place: within.name } }
          : within
            ? { gameWorldView: "town", gameBeginsInside: within.name }
            : {}),
        ...(map ? { gameDungeonMap: map, gameDungeonWalk: null, gameDungeonView: "map" } : {}),
        ...(input.day || input.hour !== undefined
          ? { gameTime: { day: input.day ?? 1, hour: input.hour ?? 8, minute: 0 } }
          : {}),
        // Told as an earlier session would have left it: no reply came before, so what happens at the start still does.
        ...(tags ? { gameLedgerCarry: { replies: 0, tags } } : {}),
      };
    });

    const earlier = (await chats.list()).filter(
      (chat) =>
        chat.id !== chatId &&
        chat.name === testName(source.name) &&
        parseJsonRecord(chat.metadata)[TEST_KEY] === source.id,
    );
    return { chatId, earlier: earlier.map((chat) => chat.id) };
  };
}
