// Library › Assets › All images (QC panel 7 p10-12, owner's call) lists every picture in one place: character and
// persona avatars, their galleries with the character sheet marked, sprites, chat pictures (the version on show) and
// the profile-wide gallery. Each row names its owner, is served by its existing route, and deletes through its
// existing route; items in Recently deleted are left out.
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dataDir = mkdtempSync(join(tmpdir(), "marinara-all-images-"));
process.env.DATA_DIR = dataDir;
process.env.FILE_STORAGE_DIR = join(dataDir, "storage");
process.env.NODE_ENV = "test";
process.env.MARINARA_LITE = "true";
process.env.LOG_LEVEL = "silent";

// A 1×1 PNG.
const PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=",
  "base64",
);

let app: { close(): Promise<void>; inject(options: Record<string, unknown>): Promise<any>; db: any } | null = null;
try {
  const { buildApp } = await import("../../../packages/server/src/app.js");
  const schema = await import("../../../packages/server/src/db/schema/index.js");
  app = (await buildApp()) as unknown as typeof app;
  await (app as unknown as { ready(): Promise<void> }).ready();
  const db = app!.db;
  const send = (method: string, url: string, payload?: unknown) =>
    app!.inject({ method, url, ...(payload === undefined ? {} : { payload }) });
  const ok = async (method: string, url: string, payload?: unknown) => {
    const response = await send(method, url, payload);
    assert.ok(response.statusCode < 300, `${method} ${url}: ${response.statusCode} ${response.body}`);
    return response.statusCode === 204 ? null : response.json();
  };
  type Row = {
    key: string;
    kind: string;
    ownerType: string | null;
    ownerId: string | null;
    ownerName: string;
    label: string;
    url: string;
    deleteUrl: string | null;
  };
  const all = async () => (await ok("GET", "/api/all-images")) as Row[];

  const wren = (await ok("POST", "/api/characters", { data: { name: "Wren" } })).id as string;
  const pia = (await ok("POST", "/api/characters/personas", { name: "Pia" })).id as string;
  const chat = await ok("POST", "/api/chats", { name: "Night shift", mode: "roleplay", characterIds: [wren] });

  const picture = async (dir: string, name: string) => {
    mkdirSync(join(dataDir, dir), { recursive: true });
    writeFileSync(join(dataDir, dir, name), PNG);
  };
  const galleryRow = async (id: string, owner: string, file: string) => {
    await picture(join("gallery", "characters", owner), file);
    await db.insert(schema.characterImages).values({
      id,
      characterId: owner,
      filePath: `characters/${owner}/${file}`,
      createdAt: "2026-01-02T00:00:00.000Z",
    });
  };
  await galleryRow("wren-lamp", wren, "lamp.png");
  await galleryRow("wren-sheet", wren, "sheet.png");
  await galleryRow("pia-shot", pia, "shot.png");
  await ok("PATCH", `/api/characters/${wren}`, { data: { extensions: { characterSheetImageId: "wren-sheet" } } });
  await picture(join("sprites", wren), "happy.png");
  await picture(join("gallery", chat.id), "scene.png");
  await db.insert(schema.chatImages).values({
    id: "night-scene",
    chatId: chat.id,
    filePath: `${chat.id}/scene.png`,
    createdAt: "2026-01-03T00:00:00.000Z",
  });
  await picture(join("gallery", "global"), "map.png");
  await db.insert(schema.globalImages).values({
    id: "the-map",
    filePath: "global/map.png",
    createdAt: "2026-01-04T00:00:00.000Z",
  });

  const rows = await all();
  const byKey = new Map(rows.map((row) => [row.key, row]));
  assert.equal(byKey.get("gallery:wren-lamp")?.kind, "gallery");
  assert.equal(byKey.get("gallery:wren-sheet")?.kind, "sheet", "the picture picked as the character sheet says so");
  assert.equal(byKey.get("gallery:pia-shot")?.ownerType, "persona");
  assert.equal(byKey.get("gallery:pia-shot")?.ownerName, "Pia");
  assert.equal(byKey.get(`sprite:${wren}:happy`)?.kind, "sprite");
  assert.equal(byKey.get("chat:night-scene")?.ownerName, "Night shift");
  assert.equal(byKey.get("global:the-map")?.ownerType, null);
  for (const row of rows) {
    const served = await send("GET", row.url);
    assert.equal(served.statusCode, 200, `${row.key} is served by ${row.url}`);
  }

  // Delete goes through each picture's existing route.
  for (const key of ["gallery:wren-lamp", `sprite:${wren}:happy`, "chat:night-scene", "global:the-map"]) {
    await ok("DELETE", byKey.get(key)!.deleteUrl!);
  }
  const left = new Set((await all()).map((row) => row.key));
  for (const key of ["gallery:wren-lamp", `sprite:${wren}:happy`, "chat:night-scene", "global:the-map"])
    assert.equal(left.has(key), false, `${key} is gone`);
  assert.ok(left.has("gallery:wren-sheet"));

  // A character in Recently deleted takes its pictures out of the list until it is restored.
  await ok("DELETE", `/api/characters/${wren}`);
  assert.equal(
    (await all()).some((row) => row.ownerId === wren),
    false,
  );
  await ok("POST", `/api/library-trash/character/${wren}/restore`);
  assert.ok((await all()).some((row) => row.key === "gallery:wren-sheet"));

  console.log("all images: ok");
} finally {
  await app?.close();
  rmSync(dataDir, { recursive: true, force: true });
}
