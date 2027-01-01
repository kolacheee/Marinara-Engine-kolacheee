// ──────────────────────────────────────────────
// Dungeon spawns for ruleset games (the owner, 2026-12-26: popular tabletop systems must run in the
// Overworld). The site itself is the one every game has (dungeon-spawns.ts): its areas, their roles, what the
// party cleared and when it fills again. Only who stands there differs: the ruleset's own creatures, chosen
// once for the site by its kind of place and its land's level, or, for a ruleset with no bestiary or no way to
// weigh one, the setting's creatures by name alone, for the Game Master to play with the ruleset's checks.
// ──────────────────────────────────────────────
import { escapeRegExp } from "../../utils/escape-regexp.js";
import type { RulesetDefinition } from "../../schemas/ruleset.schema.js";
import { marinaraRandom } from "../marinara-classes.js";
import { marinaraEnemyFamily, marinaraEnemyName } from "../marinara-bestiary.js";
import type { MarinaraBestiarySetting, MarinaraEncounterFoe } from "../marinara-bestiary.js";
import {
  DUNGEON_ORIGIN_HABITATS,
  type DungeonArea,
  type DungeonSite,
  type DungeonSiteOrigin,
  type GameDungeonSiteState,
} from "./dungeon-spawns.js";
import {
  worldRulesetFoesOf,
  worldRulesetPack,
  worldWildLevel,
  type WorldRulesetEncounter,
  type WorldWildCreature,
} from "./ruleset-spawns.js";
import { readToldFoeList, toldBeside, toldFoeCreature, toldFoeOne } from "./told-foes.js";

/** The kinds of creature (by the words rulesets file them under) a place is held by before any other. */
const ORIGIN_TYPES: Partial<Record<DungeonSiteOrigin, RegExp>> = {
  crypt: /undead|\bdead\b|spirit|ghost|vampire/iu,
  keep: /human|undead|giant/iu,
  manor: /human|undead|fey|vampire|mortal/iu,
  mine: /human|elemental|aberration|giant|monstros/iu,
  temple: /human|fiend|undead|celestial|spirit|demon/iu,
};

/** What a site's creatures are drawn from. */
export interface RulesetDungeonSource {
  definition: RulesetDefinition;
  /** Its bestiary, bosses too (`worldWildCreatures(entries, true)`). */
  creatures: readonly WorldWildCreature[];
  partySize: number;
  difficulty?: string | null;
}

/** Who holds a site and who squats in it. */
export interface RulesetDungeonCast {
  holder: WorldWildCreature;
  leader: WorldWildCreature;
  squatters: WorldWildCreature[];
}

/** What the story said of who is in a site before the party went in (kept on the site's state). */
export type RulesetSiteTold = Pick<GameDungeonSiteState, "holder" | "lord" | "called">;

/** The site's creatures, the same every time it is asked. Null when nothing of the bestiary can be weighed. */
export function rulesetDungeonCast(
  source: RulesetDungeonSource,
  site: DungeonSite,
  seed: string | number,
  /** Who the story says is there. */
  told: RulesetSiteTold = {},
): RulesetDungeonCast | null {
  const { definition } = source;
  const tiers = definition.combat?.threat?.tiers ?? [];
  // A ruleset that fights in Choose Your Action alone says how strong each is as a number (`worldCyaCreatures`).
  const byThreat = !tiers.length && !!definition.cya;
  const rung = (one: WorldWildCreature) =>
    byThreat ? Number(one.tier) || 0 : tiers.findIndex((tier) => tier.id === one.tier);
  const known = source.creatures.filter((one) => rung(one) >= 0);
  const lands = DUNGEON_ORIGIN_HABITATS[site.origin];
  const native = known.filter((one) => one.habitats?.some((habitat) => lands.includes(habitat)));
  const anywhere = known.filter((one) => !one.habitats);
  const living = native.length ? native : anywhere.length ? anywhere : known;
  const roaming = living.filter((one) => !one.boss);
  if (!roaming.length) return null;
  const random = marinaraRandom(`ruleset-site:${seed}:${site.origin}`);
  const draw = (from: readonly WorldWildCreature[], bandLevel: number) =>
    worldRulesetPack({
      definition,
      living: from,
      level: worldWildLevel(definition, bandLevel),
      difficulty: source.difficulty,
      partySize: source.partySize,
      random,
    })?.pick;
  const middle = Math.round((site.band.low + site.band.high) / 2);
  const fitting = ORIGIN_TYPES[site.origin];
  const kin = fitting ? roaming.filter((one) => fitting.test(one.type ?? (byThreat ? one.label : ""))) : [];
  const drawn = draw(kin.length ? kin : roaming, middle) ?? roaming[0]!;
  const named = (one: WorldWildCreature, called?: string) =>
    called && called.toLowerCase() !== one.label.toLowerCase() ? { ...one, called } : one;
  // Nobody the story set at the head of a place leads those ten times as strong: a grimlock had a battle priest under it
  // (Sonnet D&D playtest, 2027-01-01).
  const lord = known.find((one) => one.ref === told.lord);
  const under = (from: readonly WorldWildCreature[]) => from.filter((one) => rung(one) <= rung(lord!));
  const ofLord =
    !lord || rung(drawn) <= rung(lord) ? drawn : (draw(under(kin), middle) ?? draw(under(roaming), middle) ?? lord);
  const holder = named(known.find((one) => one.ref === told.holder) ?? ofLord, told.holder && told.called?.holder);
  // The one in the heart: the strongest of the holder's kind a party of the place's deepest level can meet.
  const like = living.filter((one) => rung(one) > rung(holder) && (!holder.type || one.type === holder.type));
  const chief =
    lord ??
    like
      .filter((one) => rulesetFits(source, one, worldWildLevel(definition, site.band.high)))
      .sort((a, b) => rung(b) - rung(a) || (a.ref < b.ref ? -1 : 1))[0] ??
    holder;
  const leader = named(chief, told.called?.lord);
  const others = roaming.filter((one) => one.ref !== holder.ref);
  const squatters: WorldWildCreature[] = [];
  for (let turn = 0; turn < 2; turn++) {
    const one = draw(
      others.filter((each) => !squatters.includes(each)),
      site.band.low,
    );
    if (one) squatters.push(one);
  }
  return { holder, leader, squatters: squatters.length ? squatters : [holder] };
}

/** Words of a place's name that many places share. */
const COMMON_PLACE_WORDS =
  /^(?:the|old|new|great|little|upper|lower|north|south|east|west|under|crypt|barrow|barrows|tomb|tombs|temple|shrine|keep|castle|tower|manor|house|hall|mine|mines|cave|caves|cavern|caverns|ruin|ruins|ruined|catacomb|catacombs|grave|graves|chapel|abbey|fort|hill|hills|well|road)$/iu;

/** A place's name as a story says it: whole, or by a word of its own. */
export function dungeonPlaceSaid(name: string): RegExp | null {
  const own = name.split(/[^\p{L}'’]+/u).filter((word) => word.length > 3 && !COMMON_PLACE_WORDS.test(word));
  const whole = name.trim().replace(/^the\s+/iu, "");
  return whole ? new RegExp(`(?<!\\p{L})(?:${[whole, ...own].map(escapeRegExp).join("|")})(?!\\p{L})`, "iu") : null;
}

/** How often the story must have named a creature beside the place for it to be the one there. */
const LORD_TOLD = 2;

/**
 * The creature the story has put in a place before the party went in: the one its telling names most beside the
 * place (a village paid to have a wight laid to rest and found nothing in the barrow but skeletons: Sonnet
 * Old-School playtest, 2026-12-26). Undefined when it named none, or one no such party could be asked to meet.
 */
export function rulesetSiteLord(
  source: RulesetDungeonSource,
  site: DungeonSite,
  name: string,
  told: readonly string[],
): string | undefined {
  const place = dungeonPlaceSaid(name);
  if (!place) return undefined;
  const counts = new Map<WorldWildCreature, number>();
  const named = source.creatures
    .filter((one) => one.label.length > 2)
    .map((one) => ({ one, says: new RegExp(`(?<!\\p{L})${escapeRegExp(one.label)}(?:e?s)?(?!\\p{L})`, "giu") }));
  for (const reply of told) {
    const text = toldBeside(reply, place);
    if (!text) continue;
    for (const { one, says } of named) {
      const times = [...text.matchAll(says)].length;
      if (times) counts.set(one, (counts.get(one) ?? 0) + times);
    }
  }
  return [...counts]
    .filter(
      ([one, times]) =>
        times >= LORD_TOLD && rulesetFits(source, one, worldWildLevel(source.definition, site.band.high + 3)),
    )
    .sort(([a, x], [b, y]) => y - x || b.label.length - a.label.length || (a.ref < b.ref ? -1 : 1))[0]?.[0].ref;
}

/**
 * Who a `[map: ...]` tag said is in the place it opens (`foes="raiders, salted dead" boss="Vance the Red"`), as creatures
 * of the bestiary: the first it names holds it, the boss leads it. Only what a party of the place's level can meet.
 */
export function rulesetSiteTold(
  source: RulesetDungeonSource,
  site: DungeonSite,
  tag: { foes?: string; boss?: string },
): RulesetSiteTold {
  const within = (over: number) =>
    source.creatures.filter((one) =>
      rulesetFits(source, one, worldWildLevel(source.definition, site.band.high + over)),
    );
  const common = tag.foes ? within(0).filter((one) => !one.boss) : [];
  const [held] = readToldFoeList(tag.foes ?? "").flatMap(({ name }) => {
    const one = toldFoeCreature(name, common);
    return one ? [{ one, name: toldFoeOne(name) }] : [];
  });
  const boss = tag.boss?.replace(/^the\s+/iu, "").trim();
  const lord = boss ? toldFoeCreature(boss, within(3)) : undefined;
  const called = { ...(held ? { holder: held.name } : {}), ...(boss ? { lord: boss } : {}) };
  return {
    ...(held ? { holder: held.one.ref } : {}),
    ...(lord ? { lord: lord.ref } : {}),
    ...(held || boss ? { called } : {}),
  };
}

/** Whether a creature alone is a fight a party of this level can be asked to have. */
function rulesetFits(source: RulesetDungeonSource, one: WorldWildCreature, level: number): boolean {
  const pack = worldRulesetPack({
    definition: source.definition,
    living: [one],
    level,
    difficulty: source.difficulty,
    partySize: source.partySize,
    random: () => 0,
  });
  return !!pack && !pack.beyond;
}

/**
 * The creatures in an area, where the site says somebody is (`foes`, what the site's own rules have there now):
 * the holders at their posts, the leader and a few of them in the heart, squatters elsewhere.
 */
export function rulesetDungeonFoes(
  source: RulesetDungeonSource,
  cast: RulesetDungeonCast,
  site: DungeonSite,
  area: Pick<DungeonArea, "key" | "level" | "role">,
  foes: readonly MarinaraEncounterFoe[],
  seed: string | number,
): WorldRulesetEncounter["foes"] {
  if (!foes.length) return [];
  const held = foes.some((foe) => foe.familyId === site.holder || foe.familyId === site.leader);
  const random = marinaraRandom(`ruleset-area:${seed}:${area.key}:${held ? "held" : "squat"}`);
  const pack = (one: WorldWildCreature) =>
    worldRulesetPack({
      definition: source.definition,
      living: [one],
      level: worldWildLevel(source.definition, area.level),
      difficulty: source.difficulty,
      partySize: source.partySize,
      random,
    });
  if (area.role === "heart") {
    const guards = cast.leader.ref === cast.holder.ref ? (pack(cast.holder)?.count ?? 1) : 1;
    return [...worldRulesetFoesOf(cast.leader, 1), ...worldRulesetFoesOf(cast.holder, Math.min(3, guards))];
  }
  const one = held ? cast.holder : cast.squatters[Math.floor(random() * cast.squatters.length)]!;
  return worldRulesetFoesOf(one, pack(one)?.count ?? 1);
}

/** How strong a creature is, in words any ruleset can use. */
const TOLD_TIERS: Record<string, string> = {
  minion: "weak",
  standard: "a fair match for one person",
  elite: "stronger than most",
  boss: "the strongest here",
};

/** The setting's own foes by name and strength alone, for a ruleset the Engine fights nothing for. */
export function rulesetToldFoes(
  setting: MarinaraBestiarySetting,
  foes: readonly MarinaraEncounterFoe[],
): WorldRulesetEncounter["foes"] {
  return foes.map((foe) => {
    const family = marinaraEnemyFamily(foe.familyId);
    return {
      ref: "",
      label: (family && marinaraEnemyName(family, setting, foe.level)) ?? foe.familyId,
      tier: TOLD_TIERS[foe.tier] ?? foe.tier,
    };
  });
}
