/**
 * Asset packs (custom art for the Overworld):
 *
 *   - A pack is read strictly: a model is a whole .glb with nothing outside it and within its triangles, a
 *     picture a PNG, a piece's file the type its key takes; keys that name nothing the scenes draw are refused.
 *   - The server files packs under `local/`, serves the stacked ones first first, and forgets a removed one.
 *   - In a scene the first pack wins a key and a style wins over the name alone; a model with no scale is
 *     fitted inside what it replaces and keeps what the scene reads off it.
 *   - The names offered for replacing are the art that is there.
 */
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  ASSET_KEY_NAMES,
  assetPackIndex,
  assetPackLookup,
  parseAssetPack,
  type AssetPack,
} from "../../../packages/shared/src/index.js";

/** A .glb of one box-shaped spread of points: a triangle from corner to corner of `size`. */
function glb(size: [number, number, number], change: (gltf: Record<string, unknown>) => void = () => {}): string {
  const [x, y, z] = size;
  const points = Buffer.from(new Float32Array([0, 0, 0, x, y, 0, x, 0, z]).buffer);
  const gltf: Record<string, unknown> = {
    asset: { version: "2.0" },
    scene: 0,
    scenes: [{ nodes: [0] }],
    nodes: [{ mesh: 0 }],
    meshes: [{ primitives: [{ attributes: { POSITION: 0 } }] }],
    accessors: [{ bufferView: 0, componentType: 5126, count: 3, type: "VEC3", min: [0, 0, 0], max: [x, y, z] }],
    bufferViews: [{ buffer: 0, byteLength: 36 }],
    buffers: [{ byteLength: 36 }],
  };
  change(gltf);
  const text = JSON.stringify(gltf);
  const json = Buffer.from(text.padEnd(Math.ceil(text.length / 4) * 4, " "));
  const head = Buffer.alloc(20);
  head.write("glTF", 0);
  head.writeUInt32LE(2, 4);
  head.writeUInt32LE(28 + json.length + points.length, 8);
  head.writeUInt32LE(json.length, 12);
  head.write("JSON", 16);
  const bin = Buffer.alloc(8);
  bin.writeUInt32LE(points.length, 0);
  bin.write("BIN\0", 4);
  return `data:model/gltf-binary;base64,${Buffer.concat([head, json, bin, points]).toString("base64")}`;
}
const PNG =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";
const pack = (id: string, pieces: AssetPack["pieces"], files?: AssetPack["files"]): AssetPack => ({
  assetPackVersion: 1,
  id,
  name: id,
  version: 1,
  files: files ?? [
    { id: "model", type: "model", data: glb([4, 2, 1]) },
    { id: "picture", type: "image", data: PNG },
  ],
  pieces,
});
const well = { key: "prop:well", mode: "replace" as const, file: "model" };
const cobble = { key: "texture:cobble", mode: "replace" as const, file: "picture" };
const issue = (value: unknown) => {
  const read = parseAssetPack(value);
  assert.equal(read.ok, false);
  return read.ok ? "" : read.issues.join("\n");
};

// reading
{
  assert.equal(parseAssetPack(JSON.stringify(pack("a", [well, cobble]))).ok, true);
  const model = (data: string) => issue(pack("a", [well], [{ id: "model", type: "model", data }]));
  assert.match(
    model(glb([1, 1, 1], (gltf) => (gltf.buffers = [{ byteLength: 36, uri: "https://example.com/a.bin" }]))),
    /outside the file/u,
  );
  assert.match(
    model(glb([1, 1, 1], (gltf) => (gltf.images = [{ uri: "https://example.com/a.png" }]))),
    /outside the file/u,
  );
  assert.match(
    model(glb([1, 1, 1], (gltf) => (gltf.extensionsRequired = ["KHR_draco_mesh_compression"]))),
    /KHR_draco_mesh_compression/u,
  );
  // One mesh drawn many times counts each time.
  assert.match(
    model(glb([1, 1, 1], (gltf) => (gltf.nodes = Array.from({ length: 60_001 }, () => ({ mesh: 0 }))))),
    /60001 triangles/u,
  );
  assert.match(model(glb([1, 1, 1]).slice(0, -8)), /cut short/u);
  assert.match(model("data:text/html;base64,AAAA"), /\.glb data URL/u);
  assert.match(issue(pack("a", [{ ...well, file: "picture" }])), /takes a model/u);
  assert.match(issue(pack("a", [{ ...well, key: "spell:fire" }])), /A key is/u);
  assert.match(issue(pack("a", [{ ...well, mode: "new" }])), /needs a label/u);
}

// looking up
{
  const index = assetPackIndex([
    pack("first", [well]),
    pack("second", [
      { ...well, scale: 2 },
      { ...well, key: "prop:well@space" },
    ]),
  ]);
  assert.equal(assetPackLookup(index, "prop", "well")?.pack, "first");
  assert.equal(assetPackLookup(index, "prop", "well", "space")?.pack, "second");
  assert.equal(assetPackLookup(index, "prop", "well", "modern")?.pack, "first");
}

// the names offered
{
  const dir = (path: string) => fileURLToPath(new URL(`../../../packages/client/public/${path}/m`, import.meta.url));
  const pictures = [dir("hd2d/assets"), dir("overworld3d")]
    .flatMap((path) => readdirSync(path))
    .filter((file) => file.endsWith(".png"))
    .map((file) => file.slice(0, -4));
  assert.deepEqual([...ASSET_KEY_NAMES.texture].sort(), [...new Set(pictures)].sort());
  const models = await import("../../../packages/client/src/lib/hd2d/models.js");
  for (const name of models.GLB_NAMES) assert.ok(ASSET_KEY_NAMES.prop.includes(name), name);
  for (const name of ASSET_KEY_NAMES.prop) assert.ok(models.GLB_NAMES.includes(name) || models.HAS(name), name);
  const { PROP } = await import("../../../packages/client/src/lib/hd2d/interior.js");
  assert.deepEqual([...ASSET_KEY_NAMES.furniture].sort(), Object.keys(PROP).sort());
  const { knownBodies } = await import("../../../packages/client/src/lib/board3d/casting.js");
  assert.deepEqual([...ASSET_KEY_NAMES.creature].sort(), knownBodies().sort());
  const { LATIN } = await import("../../../packages/client/src/lib/hd2d/gen2/grammar-latin.js");
  const homes = ["house", "shop", "inn", "alehouse"];
  for (const name of ASSET_KEY_NAMES.building) assert.ok(homes.includes(name) || LATIN.spec(name).label, name);
}

// a piece made for somebody by name
{
  const { assetModel, assetNamed, builtIns, setAssetPacks } =
    await import("../../../packages/client/src/lib/asset-packs.js");
  const { rolesFor } = await import("../../../packages/client/src/lib/board3d/casting.js");
  const made = { mode: "new" as const, file: "model" };
  await setAssetPacks([
    pack("a", [
      { ...made, key: "creature:tar-crawler", label: "Tar Crawler" },
      { ...made, key: "creature:crawler", label: "Crawler" },
      { ...well, key: "creature:wolf" },
      { ...made, key: "building:gilded-goose", label: "The Gilded Goose" },
    ]),
  ]);
  const foe = (name: string, creature?: string) =>
    rolesFor({ id: "x", name, creature, kit: "high_fantasy", pictureless: true })?.model;
  assert.equal(foe("Old Tar Crawler 2"), "tar-crawler", "the longest name wins");
  assert.equal(foe("Tarry Crawlers"), undefined, "whole words only");
  assert.equal(foe("Greyback", "wolf"), "wolf", "in place of its bestiary creature");
  assert.equal(rolesFor({ png: "/party-sprites/high_fantasy/0.png", name: "Crawler" })?.model, undefined);
  assert.equal(assetNamed("building", "The Gilded Goose"), "gilded-goose");
  assert.equal(assetNamed("building", "The Goose"), null);
  assert.ok(assetModel("creature", "wolf")?.root);
  assert.equal(
    builtIns(() => assetModel("creature", "wolf")),
    null,
    "the Engine's own, when asked for",
  );
  await setAssetPacks([]);
}

// standing in
{
  const THREE = await import("../../../packages/client/node_modules/three/build/three.module.js");
  const { setAssetPacks, standIn } = await import("../../../packages/client/src/lib/asset-packs.js");
  const builtIn = () => {
    const group = new THREE.Group();
    group.add(new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2)));
    group.userData = { fp: { w: 2, d: 2 }, lights: [{ x: 0, y: 1, z: 0, s: 1 }], w: 1, d: 1 };
    return group;
  };
  const size = (object: InstanceType<typeof THREE.Group>) =>
    new THREE.Box3().setFromObject(object).getSize(new THREE.Vector3()).toArray();
  await setAssetPacks([pack("a", [well, { ...well, key: "prop:cart", scale: 3 }])]);
  const original = builtIn();
  const custom = standIn("prop", "well", null, original);
  assert.notEqual(custom, original);
  assert.deepEqual(size(custom), [2, 1, 0.5], "fitted inside the built-in, its shape kept");
  assert.equal(new THREE.Box3().setFromObject(custom).min.y, 0, "standing on the floor");
  assert.deepEqual(custom.userData.fp, { w: 2, d: 2 });
  assert.equal(custom.userData.lights.length, 1);
  assert.equal(standIn("prop", "well", null, custom), custom, "never fitted twice");
  custom.scale.setScalar(0.5);
  assert.deepEqual(size(custom), [1, 0.5, 0.25], "a scene may still size it");
  assert.deepEqual(size(standIn("prop", "cart", null, builtIn())), [12, 6, 3], "a scale of its own is kept");
  const other = builtIn();
  assert.equal(standIn("prop", "barrel", null, other), other);
  await setAssetPacks([]);
  assert.equal(standIn("prop", "well", null, other), other);
}

// the server
const dataDir = mkdtempSync(join(tmpdir(), "marinara-asset-packs-"));
process.env.DATA_DIR = dataDir;
process.env.FILE_STORAGE_DIR = join(dataDir, "storage");
process.env.LOG_LEVEL = "silent";
const { default: Fastify } = await import("../../../packages/server/node_modules/fastify/fastify.js");
const { getDB, closeDB } = await import("../../../packages/server/src/db/connection.js");
const { gameAssetPacksRoutes } = await import("../../../packages/server/src/routes/game-asset-packs.routes.js");
const app = Fastify();
try {
  app.decorate("db", await getDB());
  await app.register(gameAssetPacksRoutes, { prefix: "/packs" });
  const send = async (method: "GET" | "POST" | "PUT" | "DELETE", url: string, payload?: object) => {
    const reply = await app.inject({ method, url: `/packs${url}`, ...(payload ? { payload } : {}) });
    return { status: reply.statusCode, body: reply.json() };
  };
  const importPack = (value: AssetPack) => send("POST", "/import", { definition: JSON.stringify(value) });
  assert.equal((await importPack(pack("a", [well]))).body.pack.id, "local/a");
  assert.equal((await importPack(pack("a", [well]))).body.status, "unchanged");
  assert.equal((await importPack(pack("a", [cobble]))).status, 409);
  assert.equal((await importPack(pack("b", [cobble]))).status, 200);
  assert.equal((await importPack(pack("c", [{ ...well, file: "none" }]))).status, 400);
  assert.deepEqual((await send("GET", "/active")).body, { packs: [] });
  assert.equal((await send("PUT", "/stack", { packIds: ["local/none"] })).status, 404);
  await send("PUT", "/stack", { packIds: ["local/b", "local/a"] });
  const active = async () => (await send("GET", "/active")).body.packs.map((entry: AssetPack) => entry.id);
  assert.deepEqual(await active(), ["local/b", "local/a"]);
  await send("DELETE", "?id=local%2Fb");
  assert.deepEqual(await active(), ["local/a"]);
  assert.deepEqual((await send("GET", "/library")).body.stack, ["local/a"]);
} finally {
  await app.close();
  await closeDB();
  if (existsSync(dataDir)) rmSync(dataDir, { recursive: true, force: true });
}
console.log("Asset pack regressions passed.");
