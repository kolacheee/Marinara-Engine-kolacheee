// The rulesets an Experience file brings (Capability API 1.890, `mapPack.rules`): installed as `local/<id>` when the file
// is imported, unless Agent imports are off or this version of the ruleset is here with other contents.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { makeTempStore } from "../fixtures/temp-store.js";

const store = makeTempStore("experience-own-rulesets");
process.env.LOG_LEVEL = "silent";

const { experienceFileParts, readExperienceFileManifest } =
  await import("../../../packages/shared/src/features/world/experience-file.js");
const { capabilityPackageManager } =
  await import("../../../packages/server/src/services/capability-packages/package-manager.service.js");
const { installExperienceRulesets } =
  await import("../../../packages/server/src/services/game/experience-rulesets.service.js");
const { createGameRulesetsStorage } =
  await import("../../../packages/server/src/services/storage/game-rulesets.storage.js");
const { setCustomAgentImportsEnabled } =
  await import("../../../packages/server/src/services/agents/custom-agent-import-policy.service.js");
const { getDB } = await import("../../../packages/server/src/db/connection.js");

const pinned = (path: string, data: Buffer) => ({
  path,
  sha256: createHash("sha256").update(data).digest("hex"),
  bytes: data.length,
});
const manifestOf = (id: string, minor: number, rest: Record<string, unknown>) => ({
  schemaVersion: 2,
  id,
  name: id,
  version: "1.0.0",
  description: "",
  capabilityApi: { major: 1, minor },
  builtAgainst: { engineVersion: "2.4.6", engineCommit: "0".repeat(40) },
  engine: { min: "2.3.0", maxExclusive: "4.0.0" },
  entrypoints: {},
  permissions: [],
  ...rest,
});

const example = JSON.parse(
  readFileSync(new URL("../../../docs/examples/rulesets/ember-roads.json", import.meta.url), "utf8"),
) as Record<string, unknown>;
/** The example ruleset as a package file. */
function rulesetFile(name: string) {
  const text = Buffer.from(JSON.stringify({ ...example, id: "own-roads", name }));
  const files = [pinned("ruleset.json", text)];
  return {
    format: "marinara-ruleset",
    version: 1,
    manifest: manifestOf("own-roads", 79, {
      kind: ["ruleset"],
      contributions: { assets: { paths: ["ruleset.json"] } },
      files,
      restartRequired: false,
    }),
    files: { "ruleset.json": text.toString("base64") },
  };
}
/** An Experience that brings it. */
function experience(name: string, minor = 890) {
  const files = [
    { path: "map/vale.worldkit.json", data: Buffer.from("{}") },
    { path: "rules/own-roads.ruleset.json", data: Buffer.from(JSON.stringify(rulesetFile(name))) },
  ];
  const manifest = manifestOf("own-rules-test", minor, {
    kind: ["experience"],
    contributions: {
      slots: ["game-surface"],
      gameSurface: {
        setup: { defaults: { ruleset: ["local/own-roads"] } },
        mapPack: { kit: files[0]!.path, rules: [files[1]!.path] },
      },
      assets: { paths: files.map((file) => file.path) },
    },
    files: files.map((file) => pinned(file.path, file.data)),
  });
  return { manifest, files };
}
const install = async (name: string) => {
  const { manifest, files } = experience(name);
  const bytes = new TextEncoder().encode(experienceFileParts(manifest, files).join(""));
  await capabilityPackageManager.installExperienceFile(
    (async function* () {
      yield bytes;
    })(),
  );
  return installExperienceRulesets(await getDB(), "own-rules-test");
};

try {
  const db = await getDB();
  const rulesets = createGameRulesetsStorage(db);
  const read = readExperienceFileManifest(experience("Own Roads").manifest);
  assert.ok(read.ok, JSON.stringify(read));
  assert.equal(read.summary.rulesets, 1);
  assert.equal(readExperienceFileManifest(experience("Own Roads", 889).manifest).ok, false, "an older API");

  await setCustomAgentImportsEnabled(db, false);
  assert.deepEqual(await install("Own Roads"), [{ name: "Own Roads", status: "disabled" }]);
  await setCustomAgentImportsEnabled(db, true);
  assert.deepEqual(await install("Own Roads"), [{ name: "Own Roads", status: "installed" }]);
  assert.ok(await rulesets.get("local/own-roads", Number(example.version)));
  // Again, as it is: nothing to say. Other contents under the same version are left alone.
  assert.deepEqual(await install("Own Roads"), [{ name: "Own Roads", status: "installed" }]);
  assert.deepEqual(await install("Other Roads"), [{ name: "Other Roads", status: "conflict" }]);
  console.log("Experience rulesets: installed with the Experience, never over another.");
} finally {
  await store.remove();
}
