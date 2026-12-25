// Game: the world's calendar as a game reads it (shared world/calendar.ts): the Game Master's note on the date, and a
// month of it for the player's journal.
import {
  worldCalendarDays,
  worldCalendarLines,
  worldDate,
  worldWeekday,
  worldMonthSpan,
  type GameNpc,
  type GameWorldCalendarMonth,
} from "@marinara-engine/shared";
import type { DB } from "../../db/connection.js";
import { parseJsonRecord } from "../../utils/large-json.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { gameHomePlayerName } from "./game-homes.service.js";
import { gameCompanionNames } from "./game-loyalty.service.js";
import { gameRepliesBefore } from "./game-market.service.js";
import { GameRouteRefusal } from "./game-request-results.js";
import { gamePeopleWritten } from "./game-people-written.service.js";
import { loadGameWorld } from "./game-world.service.js";
import { gamePartyPlace } from "./made-battlefield.service.js";
import { createInitialTime, type GameTime } from "./time.service.js";

/** The world, its day, and whose birthdays the party would know: its companions and the people it has met. */
async function calendarOf(db: DB, chatId: string, meta: Record<string, unknown>) {
  const world = await loadGameWorld(db, chatId, meta);
  if (!world) return null;
  const met = (Array.isArray(meta.gameNpcs) ? (meta.gameNpcs as GameNpc[]) : [])
    .filter((npc) => typeof npc?.name === "string" && !npc.unmet)
    .map((npc) => npc.name.trim());
  const names = new Map(
    [...gameCompanionNames(meta, await gameHomePlayerName(db, chatId)), ...met].map((name) => [
      name.toLowerCase(),
      name,
    ]),
  );
  // The fair is the settlement's, wherever in it the party stands.
  const places = new Map(world.world.places.map((place) => [place.id, place]));
  let place = places.get((await gamePartyPlace(world, chatId, meta, await gameRepliesBefore(db, chatId))) ?? "");
  while (place && place.rank === undefined) place = place.parentId ? places.get(place.parentId) : undefined;
  const placeId = place?.id ?? null;
  return {
    world,
    day: ((meta.gameTime as GameTime | undefined) ?? createInitialTime()).day,
    who: { names: [...names.values()], placeId, written: await gamePeopleWritten(db, meta) },
  };
}

export async function gameCalendarNotes(
  db: DB,
  chatId: string,
  meta: Record<string, unknown>,
): Promise<string | undefined> {
  const calendar = await calendarOf(db, chatId, meta);
  return calendar ? worldCalendarLines(calendar.world, calendar.day, calendar.who) : undefined;
}

/** The month `ahead` of the one it is in the game. */
export async function gameCalendarMonth(
  db: DB,
  chatId: string,
  ahead: number,
): Promise<GameWorldCalendarMonth | GameRouteRefusal> {
  const chat = await createChatsStorage(db).getById(chatId);
  if (!chat || chat.mode !== "game") return new GameRouteRefusal(404, { error: "Game not found." });
  const calendar = await calendarOf(db, chatId, parseJsonRecord(chat.metadata) ?? {});
  if (!calendar) return new GameRouteRefusal(404, { error: "This game has no world." });
  const { world, day, who } = calendar;
  let span = worldMonthSpan(world.kit, day);
  for (let n = Math.abs(ahead); n > 0; n--) span = worldMonthSpan(world.kit, ahead > 0 ? span.to + 1 : span.from - 1);
  return {
    ...worldDate(world.kit, span.from),
    weekday: worldWeekday(world.kit, span.from),
    ...span,
    today: day,
    days: worldCalendarDays(world, span, who),
  };
}
