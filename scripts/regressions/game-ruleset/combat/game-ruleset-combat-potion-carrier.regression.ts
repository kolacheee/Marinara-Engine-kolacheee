/**
 * A fighter with a healing potion is no healer: behind a wall from the party it walks around it and fights.
 *
 * An Engine-run veteran stood still for five rounds of a playtest (2026-12-28). Its potion made it one who heals,
 * and each single blow of its Multiattack counted as too feeble to walk up for. Closing one's own wounds is no
 * healing either: a ghoul who could mend himself with blood never left his place (2026-12-29).
 */
import assert from "node:assert/strict";

import { defaultRulesetSheetBuild, rulesetCombatant } from "../../../../packages/shared/src/index.js";
import { fiveEText, parsed } from "../../fixtures/ruleset-harness.js";
import { makeTempStore } from "../../fixtures/temp-store.js";

const store = makeTempStore("potion-carrier");
const { createCombatDirector } =
  await import("../../../../packages/server/src/services/game/combat-director.service.js");
const { commandRulesetCombatDirector, createRulesetFight, rulesetDirectorStage, syncRulesetCombatants } =
  await import("../../../../packages/server/src/services/game/ruleset-combat-director.service.js");

const walksUp = (own: boolean) => {
  const doc = JSON.parse(fiveEText) as Record<string, any>;
  const creatures = doc.catalogs.find((one: { holds?: string }) => one.holds === "creatures");
  const veteran = structuredClone(creatures.entries.find((one: { id: string }) => one.id === "thorn-lurker"));
  veteran.id = "veteran";
  veteran.label = "Veteran";
  veteran.creature.speed = 30;
  veteran.creature.actions = [
    { id: "multi", name: "Multiattack", budget: "action", sequence: [{ action: "longsword", times: 2 }] },
    {
      id: "longsword",
      name: "Longsword",
      budget: "action",
      toHit: 5,
      damage: { dice: "1d8", flat: 3, type: "slashing" },
      reach: 5,
    },
  ];
  creatures.entries.push(veteran);
  const definition = parsed(doc);
  const names = ["Ada", "Bo"];
  const build = defaultRulesetSheetBuild(definition);
  build.fields = { ...build.fields, hp_max: 60, ac: 18, speed: 0 };
  const built = createRulesetFight({
    definition,
    seed: 3,
    positioned: true,
    party: names.map((name) => ({ id: name.toLowerCase(), name })),
    enemies: [{ id: "veteran", name: "Veteran", creature: `${creatures.id}/veteran` }],
    cards: names.map((name) => ({ name, rulesetSheet: { v: 1, build } })),
    playerName: null,
    live: {},
    items: () => [],
    partyCatalogs: {},
    bestiary: { [creatures.id]: definition.catalogs!.find((one) => one.id === creatures.id)!.entries },
  } as never);
  assert.ok(built.ok, built.ok ? "" : (built as { error: string }).error);
  const { fight } = built as Extract<typeof built, { ok: true }>;
  // The keep gate it was played on, without its trees and rubble.
  const rows = [
    ".......####...",
    "......#####...",
    ".......####...",
    ".........#....",
    ".........#.#..",
    ".........#.#..",
    "..#........#..",
    "..####....#...",
    "....#.....#...",
    "..........#...",
  ];
  fight.encounter.board!.grid = {
    width: 14,
    height: 10,
    tiles: rows.map((row) => [...row].map((cell) => (cell === "#" ? "wall" : "plains"))),
  } as never;
  const at = (id: string, x: number, y: number) => Object.assign(rulesetCombatant(fight.encounter, id)!, { x, y });
  at("ada", 0, 4);
  at("bo", 1, 5);
  const potion = {
    ...structuredClone(rulesetCombatant(fight.encounter, "veteran")!.actions.find((one) => one.id === "longsword")!),
    id: "potion",
    label: "Potion of healing",
    toHit: undefined,
    damage: undefined,
    heal: { count: 2, sides: 4, flat: 2 },
    ...(own
      ? { targets: { side: "self", count: 0 } }
      : { targets: { side: "ally", count: 1 }, itemUse: { item: 0, consumes: true } }),
  };
  at("veteran", 13, 9).actions.push(potion as never);
  const unit = (id: string, name: string, side: "player" | "enemy") => ({
    id,
    name,
    side,
    hp: 60,
    maxHp: 60,
    attack: 8,
    defense: 6,
    speed: 6,
    level: 5,
    skills: [],
  });
  const state = createCombatDirector({
    id: "fight",
    anchor: "anchor",
    style: "ruleset",
    party: names.map((name) => unit(name.toLowerCase(), name, "player")),
    enemies: [unit("veteran", "Veteran", "enemy")],
    gm: false,
    difficulty: "normal",
    seed: 3,
  } as never);
  state.rulesetFight = fight;
  syncRulesetCombatants(definition, state);
  state.stage = rulesetDirectorStage(state);
  for (const name of names)
    commandRulesetCombatDirector(definition, state, { type: "control", unitId: name.toLowerCase(), controller: "ai" });
  for (let turn = 0; turn < 12 && !state.outcome && state.rulesetFight!.encounter.round < 4; turn++)
    assert.ok(commandRulesetCombatDirector(definition, state, { type: "continue" }).ok);
  const moves = state.rulesetFight!.events.filter(({ event }) => "actorId" in event && event.actorId === "veteran");
  assert.ok(
    moves.some(({ event }) => event.type === "move"),
    "it walks around the wall",
  );
  assert.ok(
    !moves.some(({ event }) => event.type === "reasoning" && event.reasons.some((one) => one.why === "nothingWorth")),
    "no turn is spent on nothing",
  );
};

try {
  walksUp(false);
  walksUp(true);
} finally {
  store.cleanup?.();
}
