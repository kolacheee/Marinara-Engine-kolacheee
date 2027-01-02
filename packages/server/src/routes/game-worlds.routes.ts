// Routes: the library of worlds
//
// Worlds made outside any game: from a kit and a seed, or a world file, edited by hand and given a
// story in a maker, then picked in a new game's setup (which takes a copy) and shipped in map packs.
// Each world has the same editor routes a game's world has (world/edit, world/edits, world/people,
// world/file, story), so a maker edits either the same way. Writing to the library is an
// administrative act behind `requirePrivilegedAccess`, as the tile-pack library's is.
import type { FastifyInstance } from "fastify";
import { z } from "zod";
import {
  marinaraBestiaryNames,
  marinaraMythNames,
  marinaraWorldBestiarySetting,
  WORLD_GENERATOR_VERSION,
  WORLD_SHARE_FILE_MAX_BYTES,
  checkStoryScript,
  checkWorldBrief,
  compileGameWorld,
  parseWorldKit,
  gameWorldFromSnapshot,
  worldCalendarStartDescribed,
  worldKitStarted,
  worldMadeByThisGenerator,
  worldSnapshot,
  rerollWorld,
  readWorldFile,
  worldEditIssues,
  worldTownEditIssues,
  worldEditsEmpty,
  worldEditsVersioned,
  worldEditsSchema,
  worldFile,
  worldKitArtFamily,
  WORLD_GROUNDINGS,
  WORLD_SCALES,
  worldSettingMoved,
  worldSettingOf,
  type GameWorld,
  type StoryScript,
  type WorldEdits,
  type WorldSetting,
  utf8ByteLength,
} from "@marinara-engine/shared";
import { logger } from "../lib/logger.js";
import { requirePrivilegedAccess } from "../middleware/privileged-gate.js";
import { GAME_WORLDS_RATE_LIMIT } from "../middleware/rate-limit.js";
import {
  editsStoryRefusal,
  storyNamesOf,
  worldSettingForEditor,
  worldSettingWritten,
  storyDraftBodySchema,
  worldForEditor,
  worldPeopleOf,
  worldTownForEditor,
  worldViewForEditor,
  worldInteriorForEditor,
} from "../services/game/world-editor.service.js";
import { placedFoesDanger } from "../services/game/dungeon-spawns.service.js";
import { GameRouteRefusal } from "../services/game/game-request-results.js";
import { createGameSetup } from "../services/game/game-setup.service.js";
import { createGameTestPlay, gameTestPlaySchema } from "../services/game/game-test-play.service.js";
import { worldPartDraft } from "../services/game/world-part-writer.js";
import { createResponseAbortSignal } from "./gallery.routes.js";
import { createWorldWriting, worldPartWriteSchema } from "../services/game/world-writing.service.js";
import { createGameWorldsStorage, type GameWorldRow } from "../services/storage/game-worlds.storage.js";
import { notFound } from "../utils/not-found.js";

const nameSchema = z.string().trim().min(1).max(120);

/** A library world as kept: its world (hand edits applied), story and name, read from its snapshot when
 *  another generator made it; null when its file no longer reads. */
function readRow(row: GameWorldRow): { game: GameWorld; story: StoryScript | null } | null {
  const read = readWorldFile(row.file);
  if (!read.ok) return null;
  if (read.snapshot) return { game: gameWorldFromSnapshot(read.snapshot), story: read.story ?? null };
  const inputs = {
    kit: read.kit,
    seed: read.world.seed,
    grounding: read.world.grounding,
    brief: read.world.brief,
    generatorVersion: read.world.generatorVersion,
    ...(read.world.edits ? { edits: read.world.edits } : {}),
  };
  return { game: { ...inputs, world: compileGameWorld(inputs) }, story: read.story ?? null };
}

/** A world as its share file's text, with its snapshot. */
function fileOf(name: string, game: GameWorld | Omit<GameWorld, "world">, story: StoryScript | null): string {
  const full: GameWorld = "world" in game ? game : { ...game, world: compileGameWorld(game) };
  return JSON.stringify(
    worldFile(
      name,
      full.kit,
      {
        seed: full.seed,
        generatorVersion: full.frozen?.generatorVersion ?? full.generatorVersion ?? WORLD_GENERATOR_VERSION,
        grounding: full.grounding,
        brief: full.brief,
        ...(full.edits && !worldEditsEmpty(full.edits) ? { edits: full.edits } : {}),
      },
      story,
      worldSnapshot(full),
    ),
  );
}

/** A library world's new file, or why it cannot be kept: one larger than a share file can be would no
 *  longer read, and the world would be lost. */
function kept(name: string, game: GameWorld | Omit<GameWorld, "world">, story: StoryScript | null) {
  const file = fileOf(name, game, story);
  return utf8ByteLength(file) > WORLD_SHARE_FILE_MAX_BYTES
    ? { refused: "This world would be larger than a world file can be, so it was not saved." }
    : { name, file };
}

/** Why a library world from an earlier generator cannot be edited. */
const OLD_GENERATOR_REFUSAL =
  "This world was made by an earlier version of the world generator. You can still play it as it was made, but you can no longer edit it.";

/** A new world made cozy, and what its writer is told. */
const editsOf = ({ cozy, onlyMade }: { cozy?: boolean; onlyMade?: boolean }): { edits?: WorldEdits } =>
  cozy || onlyMade
    ? { edits: { editsVersion: 1, ...(cozy ? { cozy: true } : {}), ...(onlyMade ? { onlyMade: true } : {}) } }
    : {};
const COZY_ASK =
  "This is a cozy world. Leave out war, violence, killing, weapons and monsters. Give its places, groups and people everyday work, friendships, rivalries, traditions and small troubles.";
const ONLY_MADE_ASK =
  "Use only the settlements, places, groups and people this description speaks of. Do not invent others.";

export async function gameWorldsRoutes(app: FastifyInstance) {
  const store = createGameWorldsStorage(app.db);
  const { writeWorldKit, writeWorldBrief, writeWorldPart } = createWorldWriting(app.db);
  const summary = (row: GameWorldRow) => {
    const read = readRow(row);
    return {
      id: row.id,
      name: row.name,
      kit: read?.game.kit.label ?? null,
      family: read ? (worldKitArtFamily(read.game.kit) ?? null) : null,
      seed: read?.game.seed ?? null,
      edited: Boolean(read && !worldEditsEmpty(read.game.edits)),
      story: Boolean(read?.story),
      reads: Boolean(read),
      updatedAt: row.updatedAt,
    };
  };
  /** Adds what a world's description speaks of to a world just written, one part at a time: how many of each, or null
   *  for a part that could not be written. The world is kept already, so nothing that fails here can lose it. */
  const addDescribed = async (
    first: GameWorldRow,
    parts: ReadonlyArray<"places" | "people" | "quests">,
    asked: { setting: string; connectionId?: string },
    abort: (timeoutMs: number, label: string) => AbortSignal,
  ) => {
    let row = first;
    const made: Partial<Record<(typeof parts)[number], number | null>> = {};
    for (const part of parts) {
      made[part] = null;
      try {
        const read = readRow(row);
        if (!read) continue;
        const { game, story } = read;
        // A kit whose innermost places are the settlements has nothing smaller to put on the map.
        if (part === "places" && !game.kit.layers[game.kit.layers.findIndex((layer) => layer.settlements) + 1]) {
          made[part] = 0;
          continue;
        }
        const written = await writeWorldPart(
          {
            part,
            ask: asked.setting,
            described: true,
            game,
            story,
            ...(asked.connectionId ? { connectionId: asked.connectionId } : {}),
          },
          abort,
        );
        if (written instanceof GameRouteRefusal) continue;
        const { world: _world, frozen: _frozen, compiled: _compiled, ...inputs } = game;
        const edits = { ...game.edits, editsVersion: game.edits?.editsVersion ?? (1 as const) };
        let next = story;
        let count = 0;
        if ("places" in written) {
          count = written.places.length;
          edits.added = [...(edits.added ?? []), ...written.places];
        } else if ("people" in written) {
          count = written.people.length;
          if (count) edits.addedPeople = [...(edits.addedPeople ?? []), ...written.people];
          if (written.player) edits.player = written.player;
          // Whoever the description has travel with the player joins as the game starts.
          if (written.companions) {
            const grown = { ...inputs, edits };
            const checked = checkStoryScript(
              { ...grown, world: compileGameWorld(grown) },
              { storyVersion: 1, ...story, companions: written.companions.map((person) => ({ person })) },
            );
            if (checked.ok) next = checked.story;
          }
        } else if ("quests" in written) {
          count = written.quests.length;
          const checked = checkStoryScript(game, {
            storyVersion: 1,
            ...story,
            ...(written.endings ? { endings: written.endings } : {}),
            ...(written.choices ? { choices: written.choices } : {}),
            ...(written.twists ? { twists: written.twists } : {}),
            ...(written.intro ? { intro: written.intro } : {}),
            quests: written.quests,
          });
          if (!checked.ok) continue;
          next = checked.story;
        }
        const file =
          count || ("people" in written && written.player) ? kept(row.name, { ...inputs, edits }, next) : null;
        if (file) {
          const updated = "refused" in file ? null : await store.update(row.id, () => file);
          if (!updated || !("row" in updated)) continue;
          row = updated.row;
        }
        made[part] = count;
      } catch (error) {
        logger.warn(error, "[game/worlds] %s: the %s it describes could not be written", row.id, part);
      }
    }
    return { row, made };
  };
  /** The world by id, read; a 404 sent when there is none (or it no longer reads). */
  const worldOr404 = async (id: string, reply: { status: (code: number) => { send: (body: unknown) => unknown } }) => {
    const row = await store.get(id);
    const read = row ? readRow(row) : null;
    if (!row || !read) {
      reply.status(404).send({ error: row ? "This world can no longer be read." : "No such world." });
      return null;
    }
    return { row, ...read };
  };

  // GET /api/game-worlds — the library.
  app.get("/", { config: { rateLimit: GAME_WORLDS_RATE_LIMIT } }, async () => ({
    worlds: (await store.list()).map(summary),
  }));

  // POST /api/game-worlds {name, kit, seed?, grounding?} — a world of the kit alone, its summary as the
  // premise, as a new game makes one with no brief written.
  app.post("/", { config: { rateLimit: GAME_WORLDS_RATE_LIMIT } }, async (req, reply) => {
    if (!requirePrivilegedAccess(req, reply, { feature: "World library save" })) return;
    const body = z
      .object({
        name: nameSchema,
        kit: z.unknown().optional(),
        seed: z.number().int().min(0).max(0xffffffff).optional(),
        grounding: z.enum(WORLD_GROUNDINGS).optional(),
        cozy: z.boolean().optional(),
        /** Only the places and people the maker describes or makes (`edits.onlyMade`). */
        onlyMade: z.boolean().optional(),
      })
      .safeParse(req.body);
    if (!body.success) return reply.status(400).send({ error: "A world needs a name and a setting kit." });
    const kit = parseWorldKit(body.data.kit);
    if (!kit.ok) return reply.status(400).send({ error: `The kit is not valid: ${kit.issues[0]}`, issues: kit.issues });
    const brief = checkWorldBrief(kit.kit, {
      briefVersion: 1,
      premise: kit.kit.summary,
      places: [],
      placeNames: [],
      events: [],
    });
    if (!brief.ok) return reply.status(400).send({ error: `The world is not consistent: ${brief.issues[0]}` });
    const seed = body.data.seed ?? Math.floor(Math.random() * 0xffffffff);
    const row = await store.create(
      body.data.name,
      fileOf(
        body.data.name,
        {
          kit: kit.kit,
          seed,
          grounding: body.data.grounding ?? "expand",
          brief: brief.brief,
          ...editsOf(body.data),
        },
        null,
      ),
    );
    logger.info("[game/worlds] %s: made from the kit %s", row.id, kit.kit.id);
    return { world: summary(row) };
  });

  // POST /api/game-worlds/import {text} — a world file, read as a new game's setup reads one.
  // A share file's own cap, with room for the JSON escaping of its text, as the other imports allow.
  app.post(
    "/import",
    { bodyLimit: WORLD_SHARE_FILE_MAX_BYTES * 6 + 16_384, config: { rateLimit: GAME_WORLDS_RATE_LIMIT } },
    async (req, reply) => {
      if (!requirePrivilegedAccess(req, reply, { feature: "World library import" })) return;
      const text = z.object({ text: z.string() }).safeParse(req.body);
      if (!text.success) return reply.status(400).send({ error: "Send the world file's text." });
      const read = readWorldFile(text.data.text);
      if (!read.ok)
        return reply
          .status(400)
          .send({ error: `The world file could not be read: ${read.issues[0]}`, issues: read.issues });
      // Another generator's world is kept as its snapshot has it, never made again from the recipe.
      const game = read.snapshot ? gameWorldFromSnapshot(read.snapshot) : { kit: read.kit, ...read.world };
      const file = kept(read.name, game, read.story ?? null);
      if ("refused" in file) return reply.status(400).send({ error: file.refused });
      const row = await store.create(read.name, file.file);
      logger.info("[game/worlds] %s: imported", row.id);
      return { world: summary(row), notes: read.notes };
    },
  );

  // POST /api/game-worlds/write {name, setting, ...}: a world the model writes from a description, its setting kit
  // first (unless one is given) and then what exists in it, kept in the library.
  app.post("/write", { config: { rateLimit: GAME_WORLDS_RATE_LIMIT } }, async (req, reply) => {
    if (!requirePrivilegedAccess(req, reply, { feature: "World library save" })) return;
    const body = z
      .object({
        name: nameSchema,
        setting: z.string().trim().min(1).max(20_000),
        genre: z.string().trim().max(200).optional(),
        tone: z.string().trim().max(200).optional(),
        kit: z.unknown().optional(),
        seed: z.number().int().min(0).max(0xffffffff).optional(),
        /** How big the world is, whatever its kit says. */
        scale: z.enum(WORLD_SCALES).optional(),
        /** A cozy world (`edits.cozy`): it is written without fights, weapons or war too. */
        cozy: z.boolean().optional(),
        /** Only the places and people the maker describes or makes (`edits.onlyMade`). */
        onlyMade: z.boolean().optional(),
        grounding: z.enum(WORLD_GROUNDINGS).optional(),
        /** A main questline is written for it too. */
        quests: z.boolean().optional(),
        connectionId: z.string().min(1).optional(),
      })
      .safeParse(req.body);
    if (!body.success) return reply.status(400).send({ error: "A world needs a name and a description." });
    const { name, connectionId, cozy, onlyMade } = body.data;
    const asked = {
      setting: [body.data.setting, cozy && COZY_ASK, onlyMade && ONLY_MADE_ASK].filter(Boolean).join("\n\n"),
      genre: body.data.genre || "As the setting says",
      tone: body.data.tone || "As the setting says",
      ...(connectionId ? { connectionId } : {}),
    };
    const abort = (timeoutMs: number, label: string) => createResponseAbortSignal(reply, timeoutMs, label);
    let kit;
    if (body.data.kit) {
      const read = parseWorldKit(body.data.kit);
      if (!read.ok)
        return reply.status(400).send({ error: `The kit does not read: ${read.issues[0]}`, issues: read.issues });
      kit = read.kit;
    } else {
      const written = await writeWorldKit(asked, abort);
      if (written instanceof GameRouteRefusal) return reply.status(written.status).send(written.body);
      kit = written.kit;
    }
    if (body.data.scale) kit = { ...kit, scale: body.data.scale };
    // The year begins when the description says the story does (Sonnet builder playtest, 2027-01-01: October 1928 began on
    // March 1).
    kit = worldKitStarted(
      kit,
      "",
      undefined,
      kit.calendar.start ?? worldCalendarStartDescribed(kit, body.data.setting ?? ""),
    );
    const written = await writeWorldBrief(
      { ...asked, kit, grounding: body.data.grounding ?? (onlyMade ? "strict" : "expand") },
      abort,
    );
    if (written instanceof GameRouteRefusal) return reply.status(written.status).send(written.body);
    const seed = body.data.seed ?? Math.floor(Math.random() * 0xffffffff);
    const file = kept(
      name,
      {
        kit,
        seed,
        grounding: body.data.grounding ?? "expand",
        brief: written.brief,
        ...editsOf(body.data),
      },
      null,
    );
    if ("refused" in file) return reply.status(400).send({ error: file.refused });
    const row = await store.create(name, file.file);
    logger.info("[game/worlds] %s: written by the model", row.id);
    // Then the places and people the description speaks of, and the questline between them.
    const parts = ["places", "people", ...(body.data.quests ? (["quests"] as const) : [])] as const;
    const { row: filled, made } = await addDescribed(row, parts, asked, abort);
    // The places the brief itself put inside a settlement were described too.
    const whole = readRow(filled)?.game;
    const depth = whole?.kit.layers.findIndex((layer) => layer.settlements) ?? 0;
    const inside = whole?.world.places.filter((place) => place.named && place.depth > depth).length ?? 0;
    return {
      world: summary(filled),
      ...made,
      ...(made.places === null ? {} : { places: Math.max(made.places ?? 0, inside) }),
      notes: written.repairs,
    };
  });

  // PUT /api/game-worlds/:id {name}
  app.put<{ Params: { id: string } }>("/:id", { config: { rateLimit: GAME_WORLDS_RATE_LIMIT } }, async (req, reply) => {
    if (!requirePrivilegedAccess(req, reply, { feature: "World library rename" })) return;
    const name = nameSchema.safeParse((req.body as { name?: unknown } | undefined)?.name);
    if (!name.success) return reply.status(400).send({ error: "A world needs a name." });
    const updated = await store.update(req.params.id, (row) => {
      const read = readRow(row);
      if (!read) return { refused: "This world can no longer be read." };
      return kept(name.data, read.game, read.story);
    });
    if (!updated) return notFound(reply, "No such world.");
    if ("refused" in updated) return reply.status(409).send({ error: updated.refused });
    return { world: summary(updated.row) };
  });

  // DELETE /api/game-worlds/:id — games made from it keep their own copy.
  app.delete<{ Params: { id: string } }>(
    "/:id",
    { config: { rateLimit: GAME_WORLDS_RATE_LIMIT } },
    async (req, reply) => {
      if (!requirePrivilegedAccess(req, reply, { feature: "World library removal" })) return;
      if (!(await store.remove(req.params.id))) return notFound(reply, "No such world.");
      logger.info("[game/worlds] %s: removed", req.params.id);
      return { removed: true };
    },
  );

  // The editor's routes, as a game's world has them

  app.get<{ Params: { id: string } }>(
    "/:id/world/file",
    { config: { rateLimit: GAME_WORLDS_RATE_LIMIT } },
    async (req, reply) => {
      const world = await worldOr404(req.params.id, reply);
      // The world as this Engine reads it (what its editor shows), not merely the text kept.
      return world ? JSON.parse(fileOf(world.row.name, world.game, world.story)) : undefined;
    },
  );

  app.get<{ Params: { id: string } }>(
    "/:id/world/edit",
    { config: { rateLimit: GAME_WORLDS_RATE_LIMIT } },
    async (req, reply) => {
      const world = await worldOr404(req.params.id, reply);
      if (!world) return;
      if (!worldMadeByThisGenerator(world.game)) return reply.status(409).send({ error: OLD_GENERATOR_REFUSAL });
      return { world: worldForEditor(world.game), edits: world.game.edits ?? null, links: world.game.world.links };
    },
  );

  // POST /:id/world/view {edits?, town?, building?}: what the 3D map draws for the world with these edits, saved or
  // not, or the 3D town of the settlement `town`, or the rooms of its `building`.
  app.post<{ Params: { id: string } }>(
    "/:id/world/view",
    { config: { rateLimit: GAME_WORLDS_RATE_LIMIT } },
    async (req, reply) => {
      const world = await worldOr404(req.params.id, reply);
      if (!world) return;
      if (!worldMadeByThisGenerator(world.game)) return reply.status(409).send({ error: OLD_GENERATOR_REFUSAL });
      const { edits, town, building } = (req.body ?? {}) as { edits?: unknown; town?: unknown; building?: unknown };
      const view = worldViewForEditor(world.game, edits, town, world.story, building);
      return "refused" in view ? reply.status(400).send({ error: view.refused }) : view;
    },
  );

  // POST /:id/world/write {part, ask, place?, edits?, story?}: a part of the world the model writes from what the
  // maker asks, checked against the world with their changes. Nothing is kept.
  app.post<{ Params: { id: string } }>(
    "/:id/world/write",
    { config: { rateLimit: GAME_WORLDS_RATE_LIMIT } },
    async (req, reply) => {
      const body = worldPartWriteSchema.safeParse(req.body);
      if (!body.success) return reply.status(400).send({ error: "Say which part to write and what you want." });
      const world = await worldOr404(req.params.id, reply);
      if (!world) return;
      if (!worldMadeByThisGenerator(world.game)) return reply.status(409).send({ error: OLD_GENERATOR_REFUSAL });
      const { edits, story, ...asked } = body.data;
      const draft = worldPartDraft(world.game, edits, story === undefined ? world.story : story);
      if (!draft.ok) return reply.status(400).send({ error: draft.error });
      const written = await writeWorldPart({ ...asked, game: draft.game, story: draft.story }, (timeoutMs, label) =>
        createResponseAbortSignal(reply, timeoutMs, label),
      );
      return written instanceof GameRouteRefusal ? reply.status(written.status).send(written.body) : written;
    },
  );

  // POST /:id/world/reroll {seed?, keep}: the world grown again from another seed, the settlements in `keep` staying
  // as they are. {seed, edits} puts it back as it was: `before` in the answer is what to send.
  app.post<{ Params: { id: string } }>(
    "/:id/world/reroll",
    { config: { rateLimit: GAME_WORLDS_RATE_LIMIT } },
    async (req, reply) => {
      if (!requirePrivilegedAccess(req, reply, { feature: "World library edit" })) return;
      const body = z
        .object({
          seed: z.number().int().min(0).max(0xffffffff).optional(),
          keep: z.array(z.string().min(1).max(16)).max(500).default([]),
          edits: worldEditsSchema.nullable().optional(),
          setting: z.record(z.string(), z.unknown()).optional(),
        })
        .safeParse(req.body ?? {});
      if (!body.success) return reply.status(400).send({ error: "Send the seed and the settlements to keep." });
      const seed = body.data.seed ?? Math.floor(Math.random() * 0xffffffff);
      let before: { seed: number; edits: WorldEdits | null; setting?: WorldSetting } | undefined;
      const updated = await store.update(req.params.id, (row) => {
        const read = readRow(row);
        if (!read) return { refused: "Couldn't read this world's data. Reload the game and try again." };
        if (!worldMadeByThisGenerator(read.game)) return { refused: OLD_GENERATOR_REFUSAL };
        const next =
          body.data.edits === undefined
            ? rerollWorld(read.game, seed, body.data.keep)
            : { seed, edits: body.data.edits ?? ({ editsVersion: 1 } as WorldEdits) };
        if ("refused" in next) return next;
        const { edits: _old, world: _compiled, frozen: _frozen, compiled: _preEdit, ...inputs } = read.game;
        const edits = worldEditsEmpty(next.edits) ? undefined : next.edits;
        // A setting written by hand names places the new world may not have, or has under another id.
        const grown = { ...inputs, seed, ...(edits ? { edits } : {}) };
        const recipe = { ...inputs, seed };
        if (recipe.brief.hand) {
          const world = compileGameWorld(grown);
          const back = body.data.setting && worldSettingWritten({ ...grown, world }, body.data.setting);
          if (back && "refused" in back) return back;
          recipe.brief =
            back?.brief ?? worldSettingMoved(recipe.brief, read.game.world, world, "ids" in next ? next.ids : {});
        }
        const issues = edits ? worldEditIssues(recipe, edits) : [];
        if (issues.length) return { refused: issues.join(" "), issues };
        if (read.story) {
          const fits = checkStoryScript(
            { ...recipe, edits, world: compileGameWorld({ ...recipe, edits }) },
            read.story,
          );
          if (!fits.ok)
            return { refused: `Keep the places this world's story uses: ${fits.issues[0]}`, issues: fits.issues };
        }
        before = {
          seed: read.game.seed,
          edits: read.game.edits ?? null,
          ...(read.game.brief.hand ? { setting: worldSettingOf(read.game.brief) } : {}),
        };
        return kept(row.name, { ...recipe, ...(edits ? { edits } : {}) }, read.story);
      });
      if (!updated) return notFound(reply, "No such world.");
      if ("refused" in updated) return reply.status(400).send({ error: updated.refused, issues: updated.issues ?? [] });
      return { world: summary(updated.row), before };
    },
  );

  // POST /:id/test {place?, day?, hour?, flags?, personaId?, connectionId?, setup?}: a game of this world for its maker
  // to try, ready to start, with no setup to go through.
  const startTest = createGameTestPlay(
    app.db,
    createGameSetup(app.db, () => undefined),
  );
  app.post<{ Params: { id: string } }>(
    "/:id/test",
    { config: { rateLimit: GAME_WORLDS_RATE_LIMIT } },
    async (req, reply) => {
      if (!requirePrivilegedAccess(req, reply, { feature: "World library test" })) return;
      const body = gameTestPlaySchema.safeParse(req.body ?? {});
      if (!body.success)
        return reply.status(400).send({ error: `This test cannot start: ${body.error.issues[0]?.message ?? ""}` });
      const world = await worldOr404(req.params.id, reply);
      if (!world) return;
      if (!worldMadeByThisGenerator(world.game)) return reply.status(409).send({ error: OLD_GENERATOR_REFUSAL });
      const started = await startTest(
        { id: world.row.id, name: world.row.name, game: world.game, story: world.story },
        body.data,
      );
      return started instanceof GameRouteRefusal ? reply.status(started.status).send(started.body) : started;
    },
  );

  app.get<{ Params: { id: string } }>(
    "/:id/world/town",
    { config: { rateLimit: GAME_WORLDS_RATE_LIMIT } },
    async (req, reply) => {
      const { settlement } = z.object({ settlement: z.string().min(1).max(16) }).parse(req.query);
      const world = await worldOr404(req.params.id, reply);
      if (!world) return;
      if (!worldMadeByThisGenerator(world.game)) return reply.status(409).send({ error: OLD_GENERATOR_REFUSAL });
      const found = worldTownForEditor(world.game, settlement);
      return found ?? notFound(reply, "No such settlement in this world.");
    },
  );

  app.get<{ Params: { id: string } }>(
    "/:id/world/interior",
    { config: { rateLimit: GAME_WORLDS_RATE_LIMIT } },
    async (req, reply) => {
      const { settlement, building } = z
        .object({ settlement: z.string().min(1).max(16), building: z.string().min(1).max(16) })
        .parse(req.query);
      const world = await worldOr404(req.params.id, reply);
      if (!world) return;
      if (!worldMadeByThisGenerator(world.game)) return reply.status(409).send({ error: OLD_GENERATOR_REFUSAL });
      const found = worldInteriorForEditor(world.game, settlement, building);
      return found ?? notFound(reply, "There is no building with rooms there.");
    },
  );

  app.get<{ Params: { id: string } }>(
    "/:id/world/people",
    { config: { rateLimit: GAME_WORLDS_RATE_LIMIT } },
    async (req, reply) => {
      const { place } = z.object({ place: z.string().min(1).max(16) }).parse(req.query);
      const world = await worldOr404(req.params.id, reply);
      return world ? { people: worldPeopleOf(world.game, place) } : undefined;
    },
  );

  // PUT /:id/world/edits: the whole edit layer, checked against the world (and its story) as it is when
  // written; an empty one clears it.
  app.put<{ Params: { id: string } }>(
    "/:id/world/edits",
    { config: { rateLimit: GAME_WORLDS_RATE_LIMIT } },
    async (req, reply) => {
      if (!requirePrivilegedAccess(req, reply, { feature: "World library edit" })) return;
      const parsed = worldEditsSchema.safeParse((req.body as { edits?: unknown } | undefined)?.edits);
      if (!parsed.success) {
        const issue = parsed.error.issues[0];
        return reply
          .status(400)
          .send({ error: `The edits are not valid: ${issue?.path.join(".")}: ${issue?.message}` });
      }
      const edits = worldEditsEmpty(parsed.data) ? undefined : worldEditsVersioned(parsed.data);
      const updated = await store.update(req.params.id, (row) => {
        const read = readRow(row);
        if (!read) return { refused: "This world can no longer be read." };
        if (!worldMadeByThisGenerator(read.game)) return { refused: OLD_GENERATOR_REFUSAL };
        const worldIssues = edits ? worldEditIssues(read.game, edits) : [];
        const issues = worldIssues.length || !edits ? worldIssues : worldTownEditIssues(read.game, edits);
        if (issues.length) return { refused: issues.join(" "), issues };
        const storyRefusal = editsStoryRefusal(read.game, edits, read.story);
        if (storyRefusal) return { refused: storyRefusal.error, issues: storyRefusal.issues };
        const { edits: _old, world: _compiled, frozen: _frozen, compiled: _preEdit, ...inputs } = read.game;
        const next = { ...inputs, ...(edits ? { edits } : {}) };
        const brief = worldSettingMoved(next.brief, read.game.world, compileGameWorld(next));
        return kept(row.name, { ...next, brief }, read.story);
      });
      if (!updated) return notFound(reply, "No such world.");
      if ("refused" in updated) return reply.status(400).send({ error: updated.refused, issues: updated.issues ?? [] });
      const game = readRow(updated.row)?.game;
      if (!game) return reply.status(409).send({ error: "This world can no longer be read." });
      return { edits: game.edits ?? null, links: game.world.links };
    },
  );

  // The world's own setting: its groups, past, peoples, cultures, faiths, places held outside nature, war and
  // feasts. Only a library world's: a game under way keeps those it began with, and its story changes them.

  // GET /creatures?kit=&family=: the Engine's own creatures of a setting, for the enemies a maker puts on a map.
  app.get("/creatures", { config: { rateLimit: GAME_WORLDS_RATE_LIMIT } }, async (req) => {
    const { kit, family } = z
      .object({ kit: z.string().max(80).default(""), family: z.string().max(40).default("") })
      .parse(req.query);
    const setting = marinaraWorldBestiarySetting(kit, family);
    return {
      creatures: setting ? marinaraBestiaryNames(setting) : [],
      // Creatures of myth the setting has no name of its own for, such as a Cyclops.
      myth: setting ? marinaraMythNames(setting) : [],
    };
  });

  // POST /danger {kit, family, foes}: how hard a group of enemies is for parties of one to six, by the Engine's own rules.
  app.post("/danger", { config: { rateLimit: GAME_WORLDS_RATE_LIMIT } }, async (req, reply) => {
    const asked = z
      .object({
        kit: z.string().max(80).default(""),
        family: z.string().max(40).default(""),
        foes: z
          .array(
            z.object({
              creature: z.string().min(1).max(200),
              name: z.string().max(200).optional(),
              count: z.number().int().min(1).max(99).optional(),
              level: z.number().int().min(1).max(40).optional(),
              tier: z.enum(["minion", "standard", "elite", "boss"]).optional(),
            }),
          )
          .min(1)
          .max(20),
      })
      .safeParse(req.body);
    if (!asked.success)
      return reply.status(400).send({ error: "Couldn't read the enemy list. Check the enemies and try again." });
    const setting = marinaraWorldBestiarySetting(asked.data.kit, asked.data.family);
    return { danger: setting ? placedFoesDanger(setting, asked.data.foes) : null };
  });

  app.get<{ Params: { id: string } }>(
    "/:id/world/setting",
    { config: { rateLimit: GAME_WORLDS_RATE_LIMIT } },
    async (req, reply) => {
      const world = await worldOr404(req.params.id, reply);
      if (!world) return;
      if (!worldMadeByThisGenerator(world.game)) return reply.status(409).send({ error: OLD_GENERATOR_REFUSAL });
      return worldSettingForEditor(world.game);
    },
  );

  // PUT /:id/world/setting {setting}: checked against the world, and its story against it.
  app.put<{ Params: { id: string } }>(
    "/:id/world/setting",
    { config: { rateLimit: GAME_WORLDS_RATE_LIMIT } },
    async (req, reply) => {
      if (!requirePrivilegedAccess(req, reply, { feature: "World library edit" })) return;
      const input = (req.body as { setting?: unknown } | undefined)?.setting;
      const updated = await store.update(req.params.id, (row) => {
        const read = readRow(row);
        if (!read) return { refused: "Couldn't read this world's data. Reload the game and try again." };
        if (!worldMadeByThisGenerator(read.game)) return { refused: OLD_GENERATOR_REFUSAL };
        const written = worldSettingWritten(read.game, input);
        if ("refused" in written) return written;
        const { world: _compiled, frozen: _frozen, compiled: _preEdit, ...inputs } = read.game;
        const next = { ...inputs, brief: written.brief };
        const issues = next.edits ? worldEditIssues(next, next.edits) : [];
        if (issues.length) return { refused: issues.join(" "), issues };
        if (read.story) {
          const fits = checkStoryScript({ ...next, world: compileGameWorld(next) }, read.story);
          if (!fits.ok) return { refused: `This world's story needs this: ${fits.issues[0]}`, issues: fits.issues };
        }
        return kept(row.name, next, read.story);
      });
      if (!updated) return notFound(reply, "No such world.");
      if ("refused" in updated) return reply.status(400).send({ error: updated.refused, issues: updated.issues ?? [] });
      const game = readRow(updated.row)?.game;
      return game
        ? worldSettingForEditor(game)
        : reply.status(409).send({ error: "Couldn't read this world's data. Reload the game and try again." });
    },
  );

  // Its story: read, saved (checked against the world as it is when written), taken
  // away. A library world is not played, so it has no state yet.

  app.get<{ Params: { id: string } }>(
    "/:id/story",
    { config: { rateLimit: GAME_WORLDS_RATE_LIMIT } },
    async (req, reply) => {
      const world = await worldOr404(req.params.id, reply);
      if (!world) return;
      const draft = (await store.get(req.params.id))?.storyDraft;
      return {
        story: world.story,
        draft: draft ? (JSON.parse(draft) as unknown) : null,
        state: null,
        names: storyNamesOf(world.game),
      };
    },
  );

  app.put<{ Params: { id: string } }>(
    "/:id/story",
    { config: { rateLimit: GAME_WORLDS_RATE_LIMIT } },
    async (req, reply) => {
      if (!requirePrivilegedAccess(req, reply, { feature: "World library story" })) return;
      const input = (req.body as { story?: unknown } | undefined)?.story;
      const updated = await store.update(req.params.id, (row) => {
        const read = readRow(row);
        if (!read) return { refused: "This world can no longer be read." };
        const checked = checkStoryScript(read.game, input);
        if (!checked.ok)
          return { refused: `The story does not match this world: ${checked.issues[0]}`, issues: checked.issues };
        const next = kept(row.name, read.game, checked.story);
        return "refused" in next ? next : { ...next, storyDraft: null };
      });
      if (!updated) return notFound(reply, "No such world.");
      if ("refused" in updated) return reply.status(400).send({ error: updated.refused, issues: updated.issues ?? [] });
      return { story: readRow(updated.row)?.story ?? null };
    },
  );

  app.delete<{ Params: { id: string } }>(
    "/:id/story",
    { config: { rateLimit: GAME_WORLDS_RATE_LIMIT } },
    async (req, reply) => {
      if (!requirePrivilegedAccess(req, reply, { feature: "World library story" })) return;
      const updated = await store.update(req.params.id, (row) => {
        const read = readRow(row);
        if (!read) return { refused: "This world can no longer be read." };
        const next = kept(row.name, read.game, null);
        return "refused" in next ? next : { ...next, storyDraft: null };
      });
      if (!updated) return notFound(reply, "No such world.");
      if ("refused" in updated) return reply.status(409).send({ error: updated.refused });
      return { story: null };
    },
  );

  // PUT /:id/story/draft {draft}: a story that is not finished, kept as it is beside the finished one (which new games
  // still start with). `draft: null` takes it away; so does saving or deleting the story.
  app.put<{ Params: { id: string } }>(
    "/:id/story/draft",
    { config: { rateLimit: GAME_WORLDS_RATE_LIMIT } },
    async (req, reply) => {
      if (!requirePrivilegedAccess(req, reply, { feature: "World library story" })) return;
      const body = storyDraftBodySchema.safeParse(req.body);
      if (!body.success) return reply.status(400).send({ error: "The draft must be a story of at most 2 MB." });
      const { draft } = body.data;
      const updated = await store.update(req.params.id, (row) => ({
        name: row.name,
        file: row.file,
        storyDraft: draft && JSON.stringify(draft),
      }));
      return updated ? { draft } : notFound(reply, "No such world.");
    },
  );
}
