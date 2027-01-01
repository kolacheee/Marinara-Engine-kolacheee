/**
 * Dungeons in ruleset games (2026-12-26): the site is laid out as in any game, and the ruleset's own creatures
 * stand in it; a ruleset with no fights of its own meets the setting's creatures by name, played by the story.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import {
  dungeonAreaFoesNow,
  dungeonAreas,
  dungeonSiteAfterWin,
  dungeonSiteFor,
  dungeonSpawnPromptText,
  gameDungeonSiteMap,
  parseRulesetDefinition,
  readGameDungeonSiteTags,
  rulesetDungeonCast,
  rulesetDungeonFoes,
  rulesetSiteLord,
  rulesetToldFoes,
  worldRulesetFoeLines,
  worldRulesetToldLines,
  worldCyaCreatures,
  worldWildCreatures,
  type GameDungeonSiteState,
  type RulesetCatalogEntriesById,
} from "../../../packages/shared/src/index.js";

const parsed = parseRulesetDefinition(
  JSON.parse(
    readFileSync(
      fileURLToPath(new URL("../../../docs/development/ruleset-5e-2014.example.json", import.meta.url)),
      "utf8",
    ),
  ),
);
assert.ok(parsed.ok);
const definition = parsed.definition;
const entries: RulesetCatalogEntriesById = {};
for (const catalog of definition.catalogs ?? [])
  if (catalog.holds === "creatures") entries[catalog.id] = (catalog as any).entries;
const creatures = worldWildCreatures(entries, true);
assert.ok(creatures.length > worldWildCreatures(entries).length || creatures.length > 0);

// A ruleset that fights in Choose Your Action alone tells strength as a number, and its creatures hold places too.
{
  const foe = (id: string, threat: number, lives: string[]) => ({
    id,
    label: id,
    threat,
    lives,
    numbers: {},
    health: 2,
    moves: [],
  });
  const cya = {
    foes: {
      grades: [],
      creatures: [foe("Rooted dead", 0.7, ["ruins"]), foe("Wolf", 0.4, ["forest"]), foe("Knight", 1.5, ["ruins"])],
    },
  };
  const only = { ...definition, combat: undefined, cya } as any;
  const site = dungeonSiteFor({
    setId: "crypt",
    name: "Old Crypt",
    setting: "high_fantasy",
    band: { low: 6, high: 12 },
    seed: 3,
  })!;
  const cast = rulesetDungeonCast(
    { definition: only, creatures: worldCyaCreatures(cya as any, true), partySize: 2 },
    site,
    3,
  )!;
  assert.equal(cast.holder.label, "Rooted dead", "the dead hold a crypt");
  assert.equal(cast.leader.label, "Knight", "the strongest of the place is at its heart");
}
const known = new Set(creatures.map((one) => one.ref));

// The monster the story put in a place leads it (Sonnet Old-School playtest, 2026-12-26: a wight told, skeletons met).
{
  const band = { low: 6, high: 12 };
  const site = dungeonSiteFor({ setId: "crypt", name: "Thornley Barrow", setting: "high_fantasy", band, seed: 41 })!;
  const source = { definition, creatures, partySize: 3, difficulty: "normal" };
  const own = rulesetDungeonCast(source, site, 41)!;
  const other = creatures.find(
    (one) =>
      one.ref !== own.leader.ref &&
      one.ref !== own.holder.ref &&
      rulesetSiteLord(source, site, "Thornley Barrow", [`A ${one.label} walks in Thornley Barrow. The ${one.label}!`]),
  )!;
  assert.ok(other, "a creature named twice beside the place is the one there");
  const told = (text: string) => rulesetSiteLord(source, site, "Thornley Barrow", [text]);
  assert.equal(
    told(`A ${other.label} walks in Thornley Barrow, they say. That ${other.label} took two men.`),
    other.ref,
  );
  assert.equal(
    told(`A ${other.label} was seen at Thornley Barrow once.`),
    undefined,
    "a mention in passing is not enough",
  );
  assert.equal(
    told(`The inn is warm. The ${other.label} on its sign grins. The ${other.label} was painted by Ned.`),
    undefined,
    "nor is one told of somewhere else",
  );
  const cast = rulesetDungeonCast(source, site, 41, { lord: other.ref })!;
  assert.equal(cast.leader.ref, other.ref);
  assert.equal(cast.holder.ref, own.holder.ref, "the others there stay as they were");
}

for (const [setId, band] of [
  ["cave", { low: 1, high: 4 }],
  ["crypt", { low: 6, high: 12 }],
  ["ruin", { low: 14, high: 20 }],
] as const)
  for (const seed of [3, 41, 977]) {
    const map = gameDungeonSiteMap({ setId, name: "The Test Hold", siteSeed: seed, id: "m1" })!;
    assert.ok(map);
    const site = dungeonSiteFor({ setId, name: "The Test Hold", setting: "high_fantasy", band, seed })!;
    assert.ok(site);
    const areas = dungeonAreas(map, site, "high_fantasy");
    const source = { definition, creatures, partySize: 3, difficulty: "normal" };
    const cast = rulesetDungeonCast(source, site, seed)!;
    assert.ok(cast);
    assert.deepEqual(cast, rulesetDungeonCast(source, site, seed), "the same creatures every time");
    const state: GameDungeonSiteState = { band, cleared: {} };
    const foesOf = (area: (typeof areas)[number], now = state) =>
      rulesetDungeonFoes(source, cast, site, area, dungeonAreaFoesNow(area, site, "high_fantasy", now, 1), seed);
    let held = 0;
    for (const area of areas) {
      const engine = dungeonAreaFoesNow(area, site, "high_fantasy", state, 1);
      const foes = foesOf(area);
      assert.equal(foes.length > 0, engine.length > 0, "somebody stands exactly where the site has somebody");
      assert.ok(foes.length <= 6);
      for (const foe of foes) assert.ok(known.has(foe.ref), "each is of the ruleset's bestiary");
      if (foes.length) held++;
      if (area.role === "heart" && foes.length) {
        assert.equal(foes[0]!.ref, cast.leader.ref);
        const after = dungeonSiteAfterWin(state, site, area, 1);
        assert.equal(foesOf(area, after).length, 0, "won, the heart is empty");
      }
    }
    assert.ok(held > 0);
    const text = dungeonSpawnPromptText({
      map,
      site,
      areas,
      state,
      setting: "high_fantasy",
      today: 1,
      cast: {
        holder: cast.holder.label,
        told: false,
        words: (area, foes) =>
          worldRulesetFoeLines(rulesetDungeonFoes(source, cast, site, area, foes, seed)).join(", "),
      },
    });
    assert.ok(text.includes(cast.holder.label));
    assert.ok(!/family ids|levels? \d/u.test(text), "none of the Engine's own levels in a ruleset's words");
    const told = dungeonSpawnPromptText({
      map,
      site,
      areas,
      state,
      setting: "high_fantasy",
      today: 1,
      cast: {
        holder: "bandits",
        told: true,
        words: (_area, foes) => worldRulesetToldLines(rulesetToldFoes("high_fantasy", foes)).join(", "),
      },
    });
    assert.ok(told.includes("[site: cleared]") && !told.includes("[combat]"));
    assert.ok(!/level \d/u.test(told));
  }

assert.deepEqual(readGameDungeonSiteTags("Quiet now. [site: cleared]"), { displaced: false, cleared: true });
console.log("ruleset dungeon spawns: ok");

// Nobody the story put at the head of a place has somebody far stronger under them.
{
  const scale = definition.combat!.threat!.tiers.map((tier) => tier.id);
  const at = (one: { tier?: string }) => scale.indexOf(one.tier ?? "");
  const weakest = [...creatures].filter((one) => at(one) >= 0).sort((a, b) => at(a) - at(b))[0]!;
  for (let seed = 1; seed <= 8; seed++) {
    const site = dungeonSiteFor({
      setId: "crypt",
      name: "Old Crypt",
      setting: "high_fantasy",
      band: { low: 10, high: 20 },
      seed,
    })!;
    const cast = rulesetDungeonCast({ definition, creatures, partySize: 2 }, site, seed, { lord: weakest.ref })!;
    assert.ok(at(cast.holder) <= at(weakest), `${cast.holder.label} under ${weakest.label}`);
  }
}
