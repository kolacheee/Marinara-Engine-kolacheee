// Game: everything written of the people a party knows, by name: what the game notes of its townsfolk, the companions'
// game cards and their character cards. Read for facts a card may state (an age, a birthday).
import { gameReservesFromMetadata, type GameNpc } from "@marinara-engine/shared";
import type { DB } from "../../db/connection.js";
import { parseJsonRecord } from "../../utils/large-json.js";
import { createCharactersStorage } from "../storage/characters.storage.js";

/** The texts of each person, under their name in lower case. */
export async function gamePeopleWritten(db: DB, meta: Record<string, unknown>): Promise<Map<string, string[]>> {
  const texts = new Map<string, string[]>();
  const add = (name: unknown, values: unknown[]) => {
    if (typeof name !== "string") return;
    const key = name.trim().toLowerCase();
    const said = values.flatMap((value) =>
      typeof value === "string" ? [value] : value && typeof value === "object" ? [JSON.stringify(value)] : [],
    );
    texts.set(key, [...(texts.get(key) ?? []), ...said]);
  };
  for (const npc of Array.isArray(meta.gameNpcs) ? (meta.gameNpcs as GameNpc[]) : [])
    add(npc?.name, [npc?.description, ...(npc?.notes ?? [])]);
  for (const card of Array.isArray(meta.gameCharacterCards) ? (meta.gameCharacterCards as object[]) : [])
    add((card as { name?: unknown } | null)?.name, Object.values(card ?? {}));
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
  return texts;
}
