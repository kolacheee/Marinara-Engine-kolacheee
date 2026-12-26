// Storage: asset packs (the owner, 2026-12-26)
//
// The write side of `game_asset_packs`, as creature packs': a version is never rewritten (the same bytes
// again are a no-op, different bytes under a stored version a conflict the maker resolves by raising the
// version), and the latest version of a pack is the one the Overworld draws with.
import { sha256Hex } from "../../utils/sha256.js";
import type { AssetPack } from "@marinara-engine/shared";
import { and, eq } from "../../db/file-query.js";
import type { DB } from "../../db/connection.js";
import { gameAssetPacks } from "../../db/schema/index.js";
import { now } from "../../utils/id-generator.js";

export interface GameAssetPackRow {
  id: string;
  packId: string;
  version: number;
  name: string;
  pieces: number;
  sha256: string;
  definition: string;
  createdAt: string;
}

export class AssetPackVersionConflictError extends Error {
  constructor(packId: string, version: number) {
    super(`Version ${version} of ${packId} is already stored with different contents. Save it as a new version.`);
  }
}

export function createGameAssetPacksStorage(db: DB) {
  const rowsOf = async (packId: string) =>
    (await db.select().from(gameAssetPacks).where(eq(gameAssetPacks.packId, packId))) as GameAssetPackRow[];
  return {
    /** The latest version of every pack. */
    async latest(): Promise<GameAssetPackRow[]> {
      const newest = new Map<string, GameAssetPackRow>();
      for (const row of (await db.select().from(gameAssetPacks)) as GameAssetPackRow[]) {
        const seen = newest.get(row.packId);
        if (!seen || row.version > seen.version) newest.set(row.packId, row);
      }
      return [...newest.values()].sort((a, b) => a.name.localeCompare(b.name) || a.packId.localeCompare(b.packId));
    },

    async latestOf(packId: string): Promise<GameAssetPackRow | null> {
      return (await rowsOf(packId)).reduce<GameAssetPackRow | null>(
        (best, row) => (!best || row.version > best.version ? row : best),
        null,
      );
    },

    /** Store one version of a checked pack, its text kept as given. */
    async put(pack: AssetPack, definition: string): Promise<{ status: "added" | "unchanged"; row: GameAssetPackRow }> {
      const sha256 = sha256Hex(definition);
      return db.transaction(async (tx) => {
        const rows = (await tx
          .select()
          .from(gameAssetPacks)
          .where(
            and(eq(gameAssetPacks.packId, pack.id), eq(gameAssetPacks.version, pack.version)),
          )) as GameAssetPackRow[];
        const existing = rows[0];
        if (existing) {
          if (existing.sha256 !== sha256) throw new AssetPackVersionConflictError(pack.id, pack.version);
          return { status: "unchanged" as const, row: existing };
        }
        const row: GameAssetPackRow = {
          id: `${pack.id}@${pack.version}`,
          packId: pack.id,
          version: pack.version,
          name: pack.name,
          pieces: pack.pieces.length,
          sha256,
          definition,
          createdAt: now(),
        };
        await tx.insert(gameAssetPacks).values(row);
        return { status: "added" as const, row };
      });
    },

    /** Forget every version of a pack, and say how many went. */
    async removeAll(packId: string): Promise<number> {
      return db.transaction(async (tx) => {
        const rows = (await tx
          .select()
          .from(gameAssetPacks)
          .where(eq(gameAssetPacks.packId, packId))) as GameAssetPackRow[];
        if (rows.length) await tx.delete(gameAssetPacks).where(eq(gameAssetPacks.packId, packId));
        return rows.length;
      });
    },
  };
}
