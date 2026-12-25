import { z } from "zod";

/** The most dungeons the story puts on a game's maps. */
export const WORLD_STORY_DUNGEONS_MAX = 60;

/** A dungeon the story made up, on the map (story-dungeons.ts). */
export const worldStoryDungeonSchema = z
  .object({
    id: z.string().regex(/^d\d{1,4}$/),
    name: z.string().min(1).max(80),
    /** A settlement has a `size` of the kit's, and is a town of the world like any other. */
    kind: z.enum(["cave", "dungeon", "station", "settlement"]).optional(),
    size: z.string().max(80).optional(),
    set: z.string().max(80).optional(),
    /** One the world had hidden underground (holds.ts), found. */
    hold: z
      .object({ kind: z.string().max(20), style: z.string().max(40), sealed: z.literal(true).optional() })
      .strict()
      .optional(),
    at: z.object({ x: z.number().int().min(0).max(4096), y: z.number().int().min(0).max(4096) }).strict(),
    /** The world's other map it is on; the first when left out. */
    map: z.string().max(16).optional(),
    /** The reply that named it, and its chat. */
    message: z.string().max(80),
    chat: z.string().max(80),
  })
  .strict();
export type WorldStoryDungeon = z.infer<typeof worldStoryDungeonSchema>;
