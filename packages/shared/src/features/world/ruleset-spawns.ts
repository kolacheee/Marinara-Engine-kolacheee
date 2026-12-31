// ──────────────────────────────────────────────
// Wild encounters for ruleset games (the owner, 2026-12-16): a game on a ruleset meets the world map's
// land at random as a Classic game does (road walks and free roaming, spawns.ts), its foes drawn from the
// ruleset's own bestiary. The land's level band (the Engine's 1 to 30) is read on the ruleset's own level
// scale (`combat.threat.wildLevels`, Capability API 1.863, else its budget's levels, else 1 to 20); the
// meeting is built for a party of that level: under the ruleset's encounter budget when it has one,
// else on its threat tiers by where that level sits on the scale. A creature lives where its `habitats`
// say (1.863); one with none lives anywhere nothing that names the land does. Bosses (legendary
// resistance, lair or signature actions) and creatures marked `wild: false` are never met at random.
// ──────────────────────────────────────────────
import type { RulesetCya } from "../../schemas/ruleset-cya.schema.js";
import type { RulesetCatalogEntriesById, RulesetDefinition } from "../../schemas/ruleset.schema.js";
import { MARINARA_LEVEL_CAP } from "../marinara-classes.js";
import type { MarinaraHabitat } from "../marinara-bestiary.js";
import { rulesetEncounterBudget, rulesetFightWorth } from "../ruleset-combat/budget.js";
import type { GameDifficulty } from "../combat-conditions.js";
import {
  worldCellHabitats,
  worldCellLook,
  worldNearestSettlement,
  worldRegionBand,
  type WorldBandGame,
  type WorldCell,
  type WorldLevelBand,
} from "./spawns.js";
import { worldGroundCells, type WorldGroundLook } from "./overworld.js";
import type { RULESET_WILD_HABITATS } from "../../schemas/ruleset.schema.js";

// The ruleset's habitat names are the Engine's own, word for word.
type SameHabitats<A, B> = [A] extends [B] ? ([B] extends [A] ? true : never) : never;
const _habitatsMatch: SameHabitats<(typeof RULESET_WILD_HABITATS)[number], MarinaraHabitat> = true;
void _habitatsMatch;

/** A bestiary creature that may be met in the wild. */
export interface WorldWildCreature {
  /** `"<catalogId>/<entryId>"`, as a story fight names it. */
  ref: string;
  label: string;
  tier: string;
  /** Its own worth against the party's budget, where it is not its tier's. */
  worth?: number;
  habitats: readonly MarinaraHabitat[] | null;
  /** What the story calls it, where that is not its own name. */
  called?: string;
  /** The ruleset's word for what it is (undead, beast), when it has one. */
  type?: string;
  /** One of the ruleset's bosses: legendary resistance, a lair or signature actions. */
  boss?: true;
}

export interface WorldRulesetEncounter {
  at: WorldCell;
  look: WorldGroundLook;
  band: WorldLevelBand;
  /** The party level, on the ruleset's own scale, the meeting was built for. */
  level: number;
  foes: Array<{ ref: string; label: string; tier: string; called?: string }>;
}

/** Most of one kind met at once. */
const PACK_MAX = 6;

/** The party levels the land spans on the ruleset's own scale. */
export function worldWildLevels(definition: RulesetDefinition): [number, number] {
  const threat = definition.combat?.threat;
  if (threat?.wildLevels) return [Math.max(1, threat.wildLevels[0]), Math.max(1, threat.wildLevels[1])];
  const rows = threat?.budget?.byLevel.map((row) => row.level).filter((level) => level > 0) ?? [];
  if (rows.length) return [Math.min(...rows), Math.max(...rows)];
  return [1, 20];
}

/** A land level (the Engine's band scale) as a party level of the ruleset's. */
export function worldWildLevel(definition: RulesetDefinition, bandLevel: number): number {
  const [low, high] = worldWildLevels(definition);
  const share = (Math.max(1, Math.min(MARINARA_LEVEL_CAP, bandLevel)) - 1) / (MARINARA_LEVEL_CAP - 1);
  return Math.round(low + share * (high - low));
}

/** The bestiary's creatures that may be met at random; with `bosses`, the ones only a dungeon's heart holds too. */
export function worldWildCreatures(
  entries: RulesetCatalogEntriesById,
  bosses = false,
  /** Those never met by chance too: for a foe the story itself puts there. */
  kept = false,
): WorldWildCreature[] {
  const out: WorldWildCreature[] = [];
  for (const [catalogId, list] of Object.entries(entries))
    for (const entry of list) {
      const creature = entry.creature;
      if (!creature || (creature.wild === false && !kept)) continue;
      const boss = !!(
        creature.legendaryResistance ||
        creature.lairInitiative !== undefined ||
        creature.signaturePoints
      );
      if (boss && !bosses) continue;
      out.push({
        ref: `${catalogId}/${entry.id}`,
        label: entry.label,
        tier: creature.tier,
        ...(creature.worth !== undefined ? { worth: creature.worth } : {}),
        habitats: creature.habitats ?? null,
        ...(creature.type ? { type: creature.type } : {}),
        ...(boss ? { boss: true as const } : {}),
      });
    }
  return out;
}

/** The same of a ruleset that fights only in Choose Your Action (1.882): its own creatures, how strong each is told as
 *  its threat beside one member of the party. */
export function worldCyaCreatures(cya: RulesetCya, bosses = false): WorldWildCreature[] {
  return cya.foes.creatures
    .filter((one) => bosses || !one.rare)
    .map((one) => ({
      ref: `cya/${one.id}`,
      label: one.label,
      tier: String(one.threat),
      habitats: (one.lives as readonly MarinaraHabitat[] | undefined) ?? null,
      ...(one.rare ? { boss: true as const } : {}),
    }));
}

/** A meeting weighed by threat: about as much of it as there are members in the party, less where the land is tame and
 *  more where it is wild. */
function worldCyaPack(input: Parameters<typeof worldRulesetPack>[0]): ReturnType<typeof worldRulesetPack> {
  const { definition, random } = input;
  const members = Math.max(1, input.partySize);
  const [low, high] = worldWildLevels(definition);
  const share = high > low ? Math.max(0, Math.min(1, (input.level - low) / (high - low))) : 0;
  const hard = { casual: 0.6, normal: 0.85, hard: 1.1, brutal: 1.4 }[String(input.difficulty)] ?? 0.85;
  const budget = members * hard * (0.5 + share);
  const threat = (one: WorldWildCreature) => Number(one.tier) || 1;
  const living = input.living.filter((one) => one.ref.startsWith("cya/"));
  if (!living.length) return null;
  const fits = living.filter((one) => threat(one) <= budget);
  if (!fits.length) {
    const pick = [...living].sort((a, b) => threat(a) - threat(b))[0]!;
    return { pick, count: 1, ...(threat(pick) > budget * 1.5 ? { beyond: true as const } : {}) };
  }
  const real = fits.filter((one) => threat(one) * PACK_MAX >= budget / 3);
  const pool = real.length ? real : fits;
  const pick = pool[Math.floor(random() * pool.length)]!;
  const band = definition.cya?.foes.creatures.find((one) => `cya/${one.id}` === pick.ref)?.band;
  const most = Math.max(1, Math.min(band?.[1] ?? PACK_MAX, PACK_MAX, Math.floor(budget / threat(pick))));
  const least = Math.min(most, Math.max(band?.[0] ?? 1, Math.ceil(most / 2)));
  return { pick, count: least + Math.floor(random() * (most - least + 1)) };
}

/** The creatures that live at a cell: those whose habitats fit it, or, where none do, those that name no land. */
export function worldWildCreaturesAt(
  game: WorldBandGame,
  at: WorldCell,
  creatures: readonly WorldWildCreature[],
): WorldWildCreature[] {
  const here = new Set<string>(worldCellHabitats(game, at));
  const fitting = creatures.filter((creature) => creature.habitats?.some((habitat) => here.has(habitat)));
  return fitting.length ? fitting : creatures.filter((creature) => !creature.habitats);
}

/** So many of one creature, as an encounter lists them. */
export const worldRulesetFoesOf = (pick: WorldWildCreature, count: number): WorldRulesetEncounter["foes"] =>
  Array.from({ length: count }, () => ({
    ref: pick.ref,
    label: pick.label,
    tier: pick.tier,
    ...(pick.called ? { called: pick.called } : {}),
  }));

/**
 * One kind of the creatures given and how many of it, a fight for a party of this level: under the ruleset's
 * budget when it has one, else on its threat tiers. Null when none of them is on the ruleset's scale.
 */
export function worldRulesetPack(input: {
  definition: RulesetDefinition;
  living: readonly WorldWildCreature[];
  level: number;
  difficulty?: string | null;
  partySize: number;
  random: () => number;
}): { pick: WorldWildCreature; count: number; beyond?: true } | null {
  const { definition, level, random } = input;
  if (definition.cya && !definition.combat?.threat) return worldCyaPack(input);
  const members = Math.max(1, input.partySize);
  const tiers = definition.combat?.threat?.tiers ?? [];
  const rung = (id: string) => tiers.findIndex((tier) => tier.id === id);
  const living = input.living.filter((one) => rung(one.tier) >= 0);
  if (!living.length) return null;
  const difficulty = (
    ["casual", "normal", "hard", "brutal"].includes(String(input.difficulty)) ? input.difficulty : "normal"
  ) as GameDifficulty;
  const budget = rulesetEncounterBudget(definition, Array(members).fill(level), difficulty);
  const worthOf = (one: WorldWildCreature, count: number) =>
    rulesetFightWorth(definition, Array(count).fill(one.worth ?? one.tier), members);
  let pick: WorldWildCreature | undefined;
  let count = 1;
  let beyond = false;
  if (budget && budget.worth > 0) {
    // Under the budget, and not so far under it that the party would not notice (a rat for heroes).
    const fits = living.filter((one) => {
      const worth = worthOf(one, 1);
      return worth > 0 && worth <= budget.worth;
    });
    const real = fits.filter((one) => worthOf(one, 1) * PACK_MAX >= budget.worth / 4);
    const pool = real.length ? real : fits;
    if (!pool.length) {
      // Everything living here is beyond the party: the weakest of it comes alone.
      pick = [...living].sort((a, b) => rung(a.tier) - rung(b.tier))[0];
      // Not even the hardest fight the ruleset asks of them.
      beyond = !!pick && worthOf(pick, 1) > budget.bossWorth;
    } else {
      pick = pool[Math.floor(random() * pool.length)]!;
      let most = 1;
      while (most < PACK_MAX && worthOf(pick, most + 1) <= budget.worth) most++;
      count = Math.max(1, Math.ceil(most / 2) + Math.floor(random() * (most - Math.ceil(most / 2) + 1)));
    }
  } else {
    // No budget: the tier whose place on the threat scale matches the level's place on the land's scale,
    // or the nearest below it that anything here has.
    const [low, high] = worldWildLevels(definition);
    const share = high > low ? (level - low) / (high - low) : 0;
    const target = Math.round(share * (tiers.length - 1));
    const below = living.filter((one) => rung(one.tier) <= target);
    const top = below.length ? Math.max(...below.map((one) => rung(one.tier))) : -1;
    const near = top >= 0 ? living.filter((one) => rung(one.tier) >= top - 1 && rung(one.tier) <= top) : [];
    const weakest = Math.min(...living.map((one) => rung(one.tier)));
    const pool = near.length ? near : living.filter((one) => rung(one.tier) === weakest);
    pick = pool[Math.floor(random() * pool.length)]!;
    beyond = rung(pick.tier) > target + 1;
    // Weaker than the land: a few of them; as strong: one or two.
    count = rung(pick.tier) < target ? 2 + Math.floor(random() * 3) : 1 + Math.floor(random() * 2);
  }
  return pick ? { pick, count, ...(beyond ? { beyond: true as const } : {}) } : null;
}

/**
 * The creatures met at a cell, built for a party of the land's level on the ruleset's scale, with the dice
 * of the walk or roam that met them. Null when nothing of the bestiary lives there or fits.
 */
export function worldRollRulesetFoes(input: {
  game: WorldBandGame;
  at: WorldCell;
  definition: RulesetDefinition;
  creatures: readonly WorldWildCreature[];
  difficulty?: string | null;
  partySize: number;
  random: () => number;
}): WorldRulesetEncounter | null {
  const { definition, random } = input;
  const band = worldRegionBand(input.game, input.at, input.difficulty);
  const landLevel = band.low + Math.floor(random() * (band.high - band.low + 1));
  const level = worldWildLevel(definition, landLevel);
  const met = worldRulesetPack({
    definition,
    living: worldWildCreaturesAt(input.game, input.at, input.creatures),
    level,
    difficulty: input.difficulty,
    partySize: input.partySize,
    random,
  });
  if (!met) return null;
  return {
    at: input.at,
    look: worldCellLook(input.game, input.at),
    band,
    level,
    foes: worldRulesetFoesOf(met.pick, met.count),
  };
}

/** The foes, grouped, as the Game Master is told them. */
export function worldRulesetFoeLines(foes: WorldRulesetEncounter["foes"]): string[] {
  const groups = new Map<string, number>();
  for (const foe of foes) {
    const line = foe.called ? `${foe.called} (${foe.label})` : foe.label;
    groups.set(line, (groups.get(line) ?? 0) + 1);
  }
  return [...groups].map(([label, count]) => (count > 1 ? `${count} × ${label}` : label));
}

/** The same with how strong each is, for a ruleset whose fights the Game Master tells. */
export function worldRulesetToldLines(foes: WorldRulesetEncounter["foes"]): string[] {
  const groups = new Map<string, number>();
  for (const foe of foes) {
    const line = `${foe.label} (${foe.tier})`;
    groups.set(line, (groups.get(line) ?? 0) + 1);
  }
  return [...groups].map(([line, count]) => (count > 1 ? `${count} × ${line}` : line));
}

/** Names for the fight, one per foe: alike ones lettered (Wolf A, Wolf B). */
export function worldRulesetFoeNames(foes: WorldRulesetEncounter["foes"]): Array<{ name: string; creature: string }> {
  const counts = new Map<string, number>();
  const called = (foe: (typeof foes)[number]) => foe.called ?? foe.label;
  for (const foe of foes) counts.set(called(foe), (counts.get(called(foe)) ?? 0) + 1);
  const seen = new Map<string, number>();
  return foes.map((foe) => {
    const own = called(foe);
    const nth = (seen.get(own) ?? 0) + 1;
    seen.set(own, nth);
    return {
      name: (counts.get(own) ?? 1) > 1 ? `${own} ${String.fromCharCode(64 + nth)}` : own,
      creature: foe.label,
    };
  });
}

/** What the Game Master is told of the creatures the land brought: where, who, and that it may not change them. */
export function worldRulesetEncounterText(
  game: WorldBandGame,
  encounter: WorldRulesetEncounter,
  /** The ruleset has no fights the Engine runs: the Game Master plays the meeting with its checks. */
  told = false,
): string {
  const near = worldNearestSettlement(game, encounter.at);
  const { world } = game;
  const ground = worldGroundCells(world)[Math.round(encounter.at.y) * world.width + Math.round(encounter.at.x)];
  const label = game.kit.terrain?.find((entry) => entry.id === world.terrain[ground ?? -1])?.label ?? encounter.look;
  if (told)
    return [
      `On the way, in the ${label.toLowerCase()}${near ? ` near ${near.name}` : ""}, the party meets what lives there: ${worldRulesetToldLines(encounter.foes).join(", ")}.`,
      `Tell the meeting as part of the journey and let the party choose: talk, slip past, run or fight, with this game's own checks and consequences and in its tone. Use no [combat] tag. There are exactly ${encounter.foes.length} of them: do not add or swap them.`,
    ].join(" ");
  return [
    `On the way, in the ${label.toLowerCase()}${near ? ` near ${near.name}` : ""}, the party meets the land's own creatures: ${worldRulesetFoeLines(encounter.foes).join(", ")}.`,
    `They are what lives here: tell the meeting as part of the journey and start the fight with a [combat] tag naming them. There are exactly ${encounter.foes.length} of them: tell no more and no fewer. Do not add or swap them.`,
  ].join(" ");
}
