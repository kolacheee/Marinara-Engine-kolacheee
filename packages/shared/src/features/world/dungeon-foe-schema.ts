// The shapes of the foes a maker or the Game Master puts in a dungeon (Capability API 1.890). What they do is in
// dungeon-foes.ts; this file imports nothing of the maps, whose own schema holds them.
import { z } from "zod";
import { promptSafeText } from "../../schemas/prompt-safe-text.js";

export const WORLD_MAP_FOES_MAX = 24;
export const WORLD_MAP_FOE_COUNT_MAX = 12;
export const WORLD_MAP_FOE_PATH_MAX = 24;
export const WORLD_MAP_FOE_SIGHT_MAX = 15;
/** How many cells a foe sees when its maker leaves it unsaid. */
export const WORLD_MAP_FOE_SIGHT = 6;
export const WORLD_MAP_FOE_TIERS = Object.freeze(["minion", "standard", "elite", "boss"] as const);

const words = (max: number) =>
  promptSafeText(max).refine((value) => !/["[\]]/u.test(value), "Text cannot contain double quotes or square brackets");
const foe = (max: number) => {
  const cell = z.number().int().min(0).max(max);
  return z
    .object({
      id: z.string().regex(/^f\d{1,2}$/u, "A foe's id is f and a number"),
      x: cell,
      y: cell,
      /** What it is: a creature of the game's own bestiary, by name or id. */
      creature: words(80),
      /** What it is called here, when not by its kind: "Captain Vane". */
      name: words(60).optional(),
      count: z.number().int().min(1).max(WORLD_MAP_FOE_COUNT_MAX).optional(),
      /** Its level; the land's own when unsaid. */
      level: z.number().int().min(1).max(40).optional(),
      tier: z.enum(WORLD_MAP_FOE_TIERS).optional(),
      /** The cells it walks to in turn, and back to where it stands; none stands still. */
      path: z
        .array(z.object({ x: cell, y: cell }).strict())
        .max(WORLD_MAP_FOE_PATH_MAX)
        .optional(),
      /** How many cells away it sees the party and comes after it; 0 waits to be walked into. */
      sight: z.number().int().min(0).max(WORLD_MAP_FOE_SIGHT_MAX).optional(),
    })
    .strict();
};

/** On a world's map, and on the map or in the books a game keeps. */
export const worldMapFoesSchema = z.array(foe(255)).max(WORLD_MAP_FOES_MAX);
export const gameDungeonFoesSchema = z.array(foe(63)).max(WORLD_MAP_FOES_MAX);
export type GameDungeonFoe = z.infer<typeof gameDungeonFoesSchema>[number];
