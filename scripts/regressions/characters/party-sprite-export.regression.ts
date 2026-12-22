// Full production storage/export/import routes, in the regression runner's disposable DATA_DIR.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import Fastify from "../../../packages/server/node_modules/fastify/fastify.js";
import { characterDataSchema } from "../../../packages/shared/src/schemas/character.schema.js";
import { closeDB, getDB } from "../../../packages/server/src/db/connection.js";
import { charactersRoutes } from "../../../packages/server/src/routes/characters.routes.js";
import { importMarinara } from "../../../packages/server/src/services/import/marinara.importer.js";
import { importSTCharacter } from "../../../packages/server/src/services/import/st-character.importer.js";
import { createCharactersStorage } from "../../../packages/server/src/services/storage/characters.storage.js";
import { parsePngCharacterCard } from "../../../packages/client/src/lib/png-parser.js";

assert.ok(process.env.DATA_DIR, "run through scripts/run-regressions.mjs for disposable storage");
const db = await getDB();
const app = Fastify();
app.decorate("db", db);
await app.register(charactersRoutes, { prefix: "/api/characters" });
const storage = createCharactersStorage(db);
const png = `data:image/png;base64,${readFileSync(new URL("../../../packages/client/public/party-sprites/mage.png", import.meta.url)).toString("base64")}`;
const sprite = { version: 1, png };
try {
  const original = await storage.create(
    characterDataSchema.parse({ name: "Portable walker", extensions: { partySprite: sprite, foreign: "retained" } }),
  );
  assert.ok(original);
  for (const format of ["native", "compatible", "png"] as const) {
    const response = await app.inject({
      method: "GET",
      url:
        format === "png"
          ? `/api/characters/${original.id}/export-png`
          : `/api/characters/${original.id}/export?format=${format}`,
    });
    assert.equal(response.statusCode, 200, response.body.slice(0, 300));
    let envelope: Record<string, any>;
    if (format === "png") {
      envelope = (
        await parsePngCharacterCard(new File([new Uint8Array(response.rawPayload)], "card.png", { type: "image/png" }))
      ).json;
    } else envelope = response.json();
    const imported = format === "native" ? await importMarinara(envelope, db) : await importSTCharacter(envelope, db);
    assert.equal(imported.success, true, JSON.stringify(imported));
    const importedId = "characterId" in imported ? imported.characterId : "id" in imported ? imported.id : undefined;
    assert.equal(typeof importedId, "string");
    const restored = await storage.getById(importedId as string);
    assert.ok(restored);
    const card = JSON.parse(restored.data);
    assert.deepEqual(card.extensions.partySprite, sprite);
    assert.equal(card.extensions.foreign, "retained");
  }
  // Persona native and compatible envelopes must preserve the same field under personaStats.
  const created = await app.inject({
    method: "POST",
    url: "/api/characters/personas",
    payload: { name: "Persona walker", personaStats: { enabled: false, bars: [], partySprite: sprite } },
  });
  assert.equal(created.statusCode, 200, created.body);
  const personaId = created.json().id;
  for (const format of ["native", "compatible"]) {
    const exported = await app.inject({
      method: "GET",
      url: `/api/characters/personas/${personaId}/export?format=${format}`,
    });
    assert.equal(exported.statusCode, 200, exported.body.slice(0, 300));
    const envelope = exported.json();
    const data = format === "native" ? envelope.data : envelope;
    assert.deepEqual(
      typeof data.personaStats === "string" ? JSON.parse(data.personaStats).partySprite : data.personaStats.partySprite,
      sprite,
    );
    const imported = await importMarinara(
      format === "native" ? envelope : { type: "marinara_persona", version: 1, data },
      db,
    );
    assert.equal(imported.success, true, JSON.stringify(imported));
    assert.ok("id" in imported && typeof imported.id === "string");
    const restored = await app.inject({ method: "GET", url: `/api/characters/personas/${imported.id}` });
    assert.equal(restored.statusCode, 200, restored.body);
    assert.deepEqual(restored.json().personaStats.partySprite, sprite);
  }
} finally {
  await app.close();
  await closeDB();
}
