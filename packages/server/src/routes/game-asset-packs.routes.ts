// Routes: asset packs (the owner, 2026-12-26)
//
// Custom models, pictures and sounds for the Overworld and the Pixelforge creator, imported from a file and
// filed under `local/<id>` as tile and creature packs are. The player stacks the packs in use in an order (the
// first pack wins a key); the Overworld reads the stack from `GET /api/game-asset-packs/active` and draws a
// built-in wherever no pack in it answers a key. Importing and removing are administrative acts behind
// `requirePrivilegedAccess`; the stack is a preference.
// ──────────────────────────────────────────────
import type { FastifyInstance, FastifyReply } from "fastify";
import { z } from "zod";
import { ASSET_PACK_MAX_BYTES, assetPackSchema, parseAssetPack, type AssetPack } from "@marinara-engine/shared";
import { logger } from "../lib/logger.js";
import { requirePrivilegedAccess } from "../middleware/privileged-gate.js";
import { GAME_RULESETS_RATE_LIMIT } from "../middleware/rate-limit.js";
import { createAppSettingsStorage } from "../services/storage/app-settings.storage.js";
import {
  AssetPackVersionConflictError,
  createGameAssetPacksStorage,
  type GameAssetPackRow,
} from "../services/storage/game-asset-packs.storage.js";
import { capabilityPackageManager } from "../services/capability-packages/package-manager.service.js";
import { notFound } from "../utils/not-found.js";
import { localId, removalId } from "./game-tile-packs.routes.js";

/** The packs in use, first first, in app settings (a JSON list of pack ids). */
const STACK_KEY = "gameAssetPackStack";
/** The most packs stacked at once. */
const STACK_MAX = 32;
/** A share file sent as text (base64 never needs escaping; the rest is small). */
const IMPORT_BODY_LIMIT = ASSET_PACK_MAX_BYTES + 16_384;

const packIdSchema = z.string().min(1).max(80);

/** A stored row read back as a pack, under the id it is filed by. Its files were decoded and checked when it was
 *  imported, so only its shape is read again. */
function packOf(row: GameAssetPackRow): AssetPack | null {
  try {
    const read = assetPackSchema.safeParse(JSON.parse(row.definition));
    return read.success ? { ...read.data, id: row.packId } : null;
  } catch {
    return null;
  }
}

/** An Experience's own art, under ids no stored pack has; a file that does not read is left out with a line saying why. */
async function experienceArt(packageId: string): Promise<AssetPack[]> {
  try {
    return (await capabilityPackageManager.mapPackArt(packageId)).flatMap(({ path, data }, index) => {
      const read = parseAssetPack(data.toString("utf8"));
      if (read.ok) return [{ ...read.pack, id: `experience/${index}` }];
      logger.warn("[game/asset-packs] %s's %s does not read: %s", packageId, path, read.issues[0]);
      return [];
    });
  } catch (error) {
    logger.warn(error, "[game/asset-packs] The art of Experience %s could not be read", packageId);
    return [];
  }
}

export async function gameAssetPacksRoutes(app: FastifyInstance) {
  const store = createGameAssetPacksStorage(app.db);
  const settings = createAppSettingsStorage(app.db);
  const readStack = async (): Promise<string[]> => {
    try {
      const value = JSON.parse((await settings.get(STACK_KEY)) || "[]");
      return Array.isArray(value) ? value.filter((id): id is string => typeof id === "string") : [];
    } catch {
      return [];
    }
  };
  const writeStack = (ids: string[]) => settings.set(STACK_KEY, JSON.stringify(ids));

  const save = async (reply: FastifyReply, pack: AssetPack, notes: string[]) => {
    const id = localId(pack.id);
    if (!id) return reply.status(400).send({ error: "The asset pack's id is too long." });
    const filed = { ...pack, id };
    try {
      const { status, row } = await store.put(filed, JSON.stringify(filed));
      logger.info("[game/asset-packs] %s version %d: %s", row.packId, row.version, status);
      return { status, pack: { id: row.packId, version: row.version, name: row.name, pieces: row.pieces }, notes };
    } catch (error) {
      if (error instanceof AssetPackVersionConflictError) {
        return reply.status(409).send({ error: error.message, code: "asset_pack_version_conflict" });
      }
      throw error;
    }
  };

  // ── GET /api/game-asset-packs/active?experience= ── the packs of the Experience the open game is of, then the stacked
  // ones, first first; a pack that no longer reads is left out.
  // ponytail: sends every stacked pack whole. Past a few large packs, serve files one at a time and send pieces only.
  app.get("/active", { config: { rateLimit: GAME_RULESETS_RATE_LIMIT } }, async (req) => {
    const { experience } = z.object({ experience: z.string().min(1).max(120).optional() }).parse(req.query);
    const packs: AssetPack[] = experience ? await experienceArt(experience) : [];
    for (const id of await readStack()) {
      const row = await store.latestOf(id);
      const pack = row ? packOf(row) : null;
      if (pack) packs.push(pack);
    }
    return { packs };
  });

  // ── GET /api/game-asset-packs/library ── the stored packs and the stack.
  app.get("/library", { config: { rateLimit: GAME_RULESETS_RATE_LIMIT } }, async () => ({
    packs: (await store.latest()).map((row) => ({
      id: row.packId,
      name: row.name,
      version: row.version,
      pieces: row.pieces,
    })),
    stack: await readStack(),
  }));

  // ── GET /api/game-asset-packs/pack?id= ── a stored pack's latest version.
  app.get("/pack", { config: { rateLimit: GAME_RULESETS_RATE_LIMIT } }, async (req, reply) => {
    const { id } = z.object({ id: packIdSchema }).parse(req.query);
    const row = await store.latestOf(id);
    const pack = row ? packOf(row) : null;
    if (!pack) return notFound(reply, "No such asset pack.");
    return { pack };
  });

  // ── POST /api/game-asset-packs/import ── a share file (a whole pack, or a pack of one piece).
  app.post(
    "/import",
    { bodyLimit: IMPORT_BODY_LIMIT, config: { rateLimit: GAME_RULESETS_RATE_LIMIT } },
    async (req, reply) => {
      if (!requirePrivilegedAccess(req, reply, { feature: "Asset pack import" })) return;
      const read = parseAssetPack(z.object({ definition: z.string().min(1) }).parse(req.body).definition);
      if (!read.ok)
        return reply.status(400).send({ error: `The asset pack is not usable: ${read.issues.slice(0, 5).join("; ")}` });
      return save(reply, read.pack, read.notes);
    },
  );

  // ── DELETE /api/game-asset-packs?id= ── every version, and its place in the stack.
  app.delete("/", { config: { rateLimit: GAME_RULESETS_RATE_LIMIT } }, async (req, reply) => {
    if (!requirePrivilegedAccess(req, reply, { feature: "Asset pack removal" })) return;
    const { id } = z.object({ id: packIdSchema }).parse(req.query);
    const filed = removalId(id);
    const removed = await store.removeAll(filed);
    if (!removed) return notFound(reply, "No such asset pack.");
    const stack = await readStack();
    if (stack.includes(filed)) await writeStack(stack.filter((entry) => entry !== filed));
    return { removed };
  });

  // ── PUT /api/game-asset-packs/stack ── the packs in use, first first; none for the built-ins alone.
  app.put("/stack", { config: { rateLimit: GAME_RULESETS_RATE_LIMIT } }, async (req, reply) => {
    const { packIds } = z.object({ packIds: z.array(packIdSchema).max(STACK_MAX) }).parse(req.body);
    const ids = [...new Set(packIds)];
    for (const id of ids) if (!(await store.latestOf(id))) return notFound(reply, `No asset pack "${id}".`);
    await writeStack(ids);
    return { stack: ids };
  });
}
