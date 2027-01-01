// Whoever joins a running ruleset game with an empty sheet gets one by the game's own rules, no stronger than the party.
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  defaultRulesetSheetBuild,
  parseRulesetDefinition,
  readRulesetSheetDraft,
  rulesetSheetBuildIsBlank,
  rulesetSheetDraftPrompt,
} from "../../../packages/shared/src/index.js";

const dir = mkdtempSync(join(tmpdir(), "ruleset-newcomer-"));
process.env.DATA_DIR = dir;
process.env.FILE_STORAGE_DIR = join(dir, "files");
process.env.MARINARA_ENV_FILE = join(dir, ".env");
process.env.MARINARA_LITE = "true";
const source = readFileSync(new URL("../../../docs/development/ruleset-5e-2014.example.json", import.meta.url), "utf8");
const parsed = parseRulesetDefinition(JSON.parse(source));
assert.ok(parsed.ok);
const { definition } = parsed;
const feats = (definition.catalogs?.find((catalog) => catalog.id === "feats") as any).entries;
const feat = feats.find((entry: any) => entry.rows?.length);

const hero = defaultRulesetSheetBuild(definition);
const [first, second] = definition.sheet.abilities;
hero.abilities[first!.id] = 15;
hero.abilities[second!.id] = 14;
hero.fields.level = 3;
const tiers = definition.resolution.proficiencyTiers;
hero.skills = Object.fromEntries(definition.sheet.skills.slice(0, 3).map((skill) => [skill.id, tiers[1]!.id]));

const answer = {
  abilities: Object.fromEntries(definition.sheet.abilities.map((ability) => [ability.id, 99])),
  skills: Object.fromEntries(definition.sheet.skills.map((skill) => [skill.id, tiers.at(-1)!.id])),
  fields: { level: 20, class: "Ranger", nonsense: "x" },
  picks: [feat?.label ?? "", "No such thing"],
  lists: { features: [{ name: "Tracker" }, { name: "tracker" }, {}], nowhere: [{ name: "x" }] },
};
const made = readRulesetSheetDraft(definition, answer, { measure: hero, entries: { feats } })!;
const sum = (scores: Record<string, number>) => Object.values(scores).reduce((all, one) => all + one, 0);
assert.ok(sum(made.abilities) <= sum(hero.abilities), "no stronger than the measure");
assert.equal(Object.keys(made.skills).length, 3, "as many skills as the measure has");
assert.ok(Object.values(made.skills).every((tier) => tier === tiers[1]!.id));
assert.equal(made.fields.level, 3);
assert.equal(made.fields.class, "Ranger");
assert.equal(made.fields.nonsense, undefined);
assert.equal(made.lists.features?.filter((row) => /tracker/iu.test(String(row.name))).length, 1);
assert.equal(made.lists.nowhere, undefined);
for (const row of feat?.rows ?? []) assert.ok(made.lists[row.list]?.length, "a picked entry writes its rows");
// A row written by hand under an entry's own name is that entry, with the mark its uses are priced by.
{
  const row = feat!.rows!.find((one) => definition.sheet.lists.some((list) => list.id === one.list))!;
  const first = definition.sheet.lists
    .find((list) => list.id === row.list)!
    .columns.find((column) => column.type === "text")!;
  const byHand = readRulesetSheetDraft(
    definition,
    { ...answer, picks: [], lists: { [row.list]: [{ [first.id]: row.values[first.id] }] } },
    { measure: hero, entries: { feats } },
  )!;
  assert.equal(byHand.lists[row.list]![0]!._catalog, `feats/${feat!.id}`);
}
assert.equal(readRulesetSheetDraft(definition, { abilities: "strong" }), null);
assert.equal(readRulesetSheetDraft(definition, null), null);
const prompt = rulesetSheetDraftPrompt(definition, {
  name: "Ada",
  who: "A ranger.",
  measure: { name: "Hero", build: hero },
  entries: { feats },
});
assert.match(prompt, /as strong as Hero/u);
assert.ok(prompt.includes(feats[0].label));

const { default: Fastify } = await import("../../../packages/server/node_modules/fastify/fastify.js");
const { getDB, closeDB } = await import("../../../packages/server/src/db/connection.js");
const { createChatsStorage } = await import("../../../packages/server/src/services/storage/chats.storage.js");
const { gameRulesetsRoutes } = await import("../../../packages/server/src/routes/game-rulesets.routes.js");
const { fillNewcomerSheet } = await import("../../../packages/server/src/services/game/ruleset-newcomer.service.js");
const db = await getDB();
const app = Fastify();
app.decorate("db", db);
await app.register(gameRulesetsRoutes, { prefix: "/api/game-rulesets" });
try {
  const imported = await app.inject({
    method: "POST",
    url: "/api/game-rulesets/import",
    payload: { definition: source },
  });
  assert.equal(imported.statusCode, 200, imported.body);
  const chats = createChatsStorage(db);
  const chat = await chats.create({ name: "Newcomer", mode: "game", characterIds: [] });
  await chats.patchMetadata(chat.id, {
    gameRuleset: { id: imported.json().rulesetId, version: definition.version, packageId: null, options: {} },
    gameCharacterCards: [{ name: "Hero", rulesetSheet: { v: definition.sheet.version, build: hero } }, { name: "Ada" }],
  });
  let asked = 0;
  const ask = async () => {
    asked++;
    return { ok: true as const, answer };
  };
  const sheetOf = async (name: string) =>
    (JSON.parse((await chats.getById(chat.id))!.metadata) as any).gameCharacterCards.find(
      (card: any) => card.name === name,
    ).rulesetSheet?.build;
  assert.equal(await fillNewcomerSheet(db, chat.id, "ada", { ask }), true);
  assert.equal((await sheetOf("Ada")).fields.class, "Ranger");
  assert.ok(!rulesetSheetBuildIsBlank(definition, await sheetOf("Ada")));
  assert.equal(await fillNewcomerSheet(db, chat.id, "Ada", { ask }), false, "a filled sheet is left alone");
  assert.equal(await fillNewcomerSheet(db, chat.id, "Nobody", { ask }), false);
  assert.equal(asked, 1);
} finally {
  await app.close();
  await closeDB();
  rmSync(dir, { recursive: true, force: true });
}
