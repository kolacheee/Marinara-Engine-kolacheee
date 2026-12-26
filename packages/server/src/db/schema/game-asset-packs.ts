// Game: asset packs (the owner, 2026-12-26)
//
// Custom models, pictures and sounds for the Overworld and the Pixelforge creator: one row per (namespaced pack
// id, VERSION), the file kept exactly as it was imported, as creature packs are. Nothing owns a row: removing a
// pack is a deliberate act.

import { fileTable, text, integer } from "../file-schema.js";

export const gameAssetPacks = fileTable("game_asset_packs", {
  /** `<namespaced pack id>@<version>`. */
  id: text("id").primaryKey(),
  /** Namespaced (`local/castle-props`). */
  packId: text("pack_id").notNull(),
  version: integer("version").notNull(),
  name: text("name").notNull(),
  /** How many pieces it gives, for the library's list. */
  pieces: integer("pieces").notNull(),
  sha256: text("sha256").notNull(),
  /** The pack's JSON text, verbatim. */
  definition: text("definition").notNull(),
  createdAt: text("created_at").notNull(),
});
