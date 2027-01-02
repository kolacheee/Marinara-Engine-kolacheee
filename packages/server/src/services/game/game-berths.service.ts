// Who sleeps where (shared ships/berths.ts and ships/lodgings.ts): every place the company sleeps, its rooms and beds,
// each person's wishes and how they slept, and the player's bed assignment. No model call.
import {
  berthsFromMetadata,
  companyBerthsNow,
  companyLodgings,
  gameBondBook,
  lodgingAutoBerths,
  lodgingNight,
  sleepWishOf,
  type BerthBook,
} from "@marinara-engine/shared";
import { z } from "zod";
import type { DB } from "../../db/connection.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { parseMeta } from "./game-chat-records.js";
import { GameRouteRefusal } from "./game-request-results.js";
import { gameHomePlayerName } from "./game-homes.service.js";
import { loadGameWorld } from "./game-world.service.js";

export const berthActionSchema = z.discriminatedUnion("action", [
  // everybody in a lodging placed where it upsets the fewest
  z.object({ action: z.literal("auto"), lodging: z.string().min(1).max(200) }).strict(),
  // one person moved to a room
  z
    .object({
      action: z.literal("move"),
      lodging: z.string().min(1).max(200),
      name: z.string().min(1).max(200),
      space: z.string().min(1).max(200),
      room: z.string().min(1).max(80),
    })
    .strict(),
]);
export type BerthAction = z.infer<typeof berthActionSchema>;

export function createGameBerths(db: DB) {
  const chats = createChatsStorage(db);

  async function load(chatId: string) {
    const chat = await chats.getById(chatId);
    if (!chat || chat.mode !== "game") return null;
    const meta = parseMeta(chat.metadata);
    return { meta, player: await gameHomePlayerName(db, chatId) };
  }

  async function view(chatId: string) {
    const loaded = await load(chatId);
    if (!loaded) return new GameRouteRefusal(404, { error: "Game not found" });
    const { meta, player } = loaded;
    const world = await loadGameWorld(db, chatId, meta);
    const placeName = (id: string) => world?.world.places.find((place) => place.id === id)?.name ?? id;
    const bonds = gameBondBook(meta);
    return {
      lodgings: companyLodgings(meta, player).map((lodging) => {
        const berths = companyBerthsNow(meta, lodging);
        const night = lodgingNight(lodging, berths, bonds);
        return {
          id: lodging.id,
          kind: lodging.id.startsWith("ship:") ? ("ship" as const) : ("place" as const),
          label: lodging.id.startsWith("place:") ? placeName(lodging.id.slice(6)) : lodging.label,
          spaces: lodging.spaces.map((space) => ({
            ...space,
            rooms: space.rooms.map((room) => ({ ...room, sleepers: berths[space.id]?.[room.id] ?? [] })),
          })),
          people: lodging.people.map((name) => {
            const slept = night.find((one) => one.name === name);
            const isPlayer = name.toLowerCase() === player?.trim().toLowerCase();
            return {
              name,
              player: isPlayer,
              wish: sleepWishOf(name),
              bed: slept?.bed ?? "none",
              by: isPlayer ? 0 : (slept?.by ?? 0),
              why: isPlayer ? [] : (slept?.why ?? []),
            };
          }),
        };
      }),
    };
  }

  async function act(chatId: string, action: BerthAction) {
    const loaded = await load(chatId);
    if (!loaded) return new GameRouteRefusal(404, { error: "Game not found" });
    const lodging = companyLodgings(loaded.meta, loaded.player).find((each) => each.id === action.lodging);
    if (!lodging) return new GameRouteRefusal(404, { error: "The company doesn't sleep there." });
    let berths: Record<string, Record<string, string[]>>;
    if (action.action === "auto") berths = lodgingAutoBerths(lodging, gameBondBook(loaded.meta));
    else {
      const person = lodging.people.find((name) => name.toLowerCase() === action.name.toLowerCase());
      const room = lodging.spaces
        .find((space) => space.id === action.space)
        ?.rooms.find((each) => each.id === action.room);
      if (!person || !room) return new GameRouteRefusal(404, { error: "No such person or room here." });
      berths = companyBerthsNow(loaded.meta, lodging);
      for (const rooms of Object.values(berths))
        for (const id of Object.keys(rooms)) rooms[id] = rooms[id]!.filter((name) => name !== person);
      const into = (berths[action.space]![action.room] ??= []);
      if (into.length >= room.beds * 2)
        return new GameRouteRefusal(409, { error: `${room.label} is full, even with shared beds.` });
      into.push(person);
    }
    await chats.patchMetadata(chatId, (current) => {
      const book: BerthBook = berthsFromMetadata(current);
      for (const [space, rooms] of Object.entries(berths)) book[space] = rooms;
      return { gameBerths: book };
    });
    return view(chatId);
  }

  return { view, act };
}
