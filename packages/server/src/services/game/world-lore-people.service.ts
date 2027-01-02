// Game: the people a game's lorebooks tell, read again while the game is played (the Journal's World tab), so an
// edited entry reaches the world's people. Only people change: the world's places, groups, leaders and past stay.
import { isJsonRecord, worldBriefWithLorePeople, type GameSetupConfig } from "@marinara-engine/shared";
import type { DB } from "../../db/connection.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { parseMeta } from "./game-chat-records.js";
import type { ResponseAbortSignal } from "./game-generation-runtime.js";
import { GameRouteRefusal } from "./game-request-results.js";
import { loadGameWorld, saveGameWorldBrief } from "./game-world.service.js";
import { createWorldWriting } from "./world-writing.service.js";

export async function rereadWorldLorePeople(db: DB, chatId: string, abortSignal: ResponseAbortSignal) {
  const chats = createChatsStorage(db);
  const chat = await chats.getById(chatId);
  if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
  const meta = parseMeta(chat.metadata);
  const game = chat.mode === "game" ? await loadGameWorld(db, chat.id, meta) : null;
  if (!game || !isJsonRecord(meta.gameWorld)) return new GameRouteRefusal(404, { error: "This game has no world." });
  const setup = (meta.gameSetupConfig ?? {}) as GameSetupConfig;
  const ids = (value: unknown) =>
    Array.isArray(value) ? value.filter((id): id is string => typeof id === "string" && !!id) : [];
  const lorebookIds = [...new Set([...ids(setup.activeLorebookIds), ...ids(meta.activeLorebookIds)])].slice(0, 20);
  if (!lorebookIds.length)
    return new GameRouteRefusal(400, { error: "This game has no lorebooks. Add a lorebook to the chat first." });
  const connectionId = chat.connectionId;
  if (!connectionId)
    return new GameRouteRefusal(400, {
      error: "This game has no connection. Choose a connection for the chat first.",
    });
  const read = await createWorldWriting(db).readWorldCanon(
    {
      connectionId,
      kit: game.kit,
      lorebookIds,
      generationParameters: meta.chatParameters ?? setup.generationParameters,
      debugMode: meta.debugMode === true,
    },
    abortSignal,
    { entryIds: ids(setup.activeLorebookEntryIds), text: "" },
  );
  if (read instanceof GameRouteRefusal) return read;
  const { brief, changed } = worldBriefWithLorePeople(game.brief, read);
  if (changed.length) {
    await saveGameWorldBrief(db, chat.id, brief);
    await chats.patchMetadata(chat.id, (fresh) =>
      isJsonRecord(fresh.gameWorld) ? { gameWorld: { ...fresh.gameWorld, brief } } : {},
    );
  }
  return { changed, entriesRead: read.entriesRead, entriesLeft: read.entriesLeft };
}
