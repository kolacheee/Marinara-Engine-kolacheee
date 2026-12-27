// An attack rolled in the story (a Narrated fight, a shot from ambush) is a check named after the weapon. The sheet knows
// what the attacker adds to it, by the same reading a fight on numbers uses, so the story's rolls and a battle's agree.
import {
  createRulesetEncounter,
  type RulesetCombatAction,
  type RulesetDefinition,
  type RulesetLiveState,
  type RulesetSheetBuild,
  type RulesetSheetItem,
} from "@marinara-engine/shared";
import { logger } from "../../lib/logger.js";

export interface RulesetSheetAttack {
  label: string;
  toHit: number;
  ranged: boolean;
  /** "1d8+3 piercing". */
  damage: string;
}

function damageText(damage: RulesetCombatAction["damage"]): string {
  if (!damage) return "";
  const dice = damage.count > 0 && damage.sides > 0 ? `${damage.count}d${damage.sides}` : "";
  const flat = damage.flat ? `${damage.flat > 0 && dice ? "+" : ""}${damage.flat}` : dice ? "" : "0";
  return `${dice}${flat}${damage.type ? ` ${damage.type}` : ""}`;
}

/** How a ruleset's attack dice are read: "over" adds a bonus to reach the target's defense, "under" rolls the attacker's
 *  own number or less (GURPS). Null where an attack is neither. */
export function rulesetAttackDice(definition: RulesetDefinition): "over" | "under" | null {
  if (!definition.combat) return null;
  if (definition.resolution.kind === "dice-sum") return "over";
  const roll = definition.resolution.kind === "roll-against" ? definition.combat.attackRoll : undefined;
  return roll?.dice ? (roll.under ? "under" : "over") : null;
}

/** What somebody can attack with, off their sheet and what they hold, and their defense. Null for a ruleset whose attacks
 *  are no roll of dice added up. */
export function rulesetSheetAttacks(
  definition: RulesetDefinition,
  who: { name: string; build: RulesetSheetBuild; items?: readonly RulesetSheetItem[]; live?: RulesetLiveState },
): { defense: number; attacks: RulesetSheetAttack[] } | null {
  if (!rulesetAttackDice(definition)) return null;
  try {
    // A weapon in the pack is one drawn in the story: a shortbow not in hand was rolled without its bonus (Sonnet D&D
    // playtest, 2026-12-27).
    const items = who.items?.map((held) => (held.item.attack && !held.worn ? { ...held, worn: true } : held));
    const [fighter] = createRulesetEncounter({
      definition,
      seed: 1,
      // Nothing here is rolled for real: who goes first does not matter.
      roller: () => 1,
      combatants: [
        {
          id: "who",
          name: who.name,
          side: "party",
          build: who.build,
          ...(who.live ? { live: who.live } : {}),
          ...(items ? { items } : {}),
        },
      ],
    }).combatants;
    if (!fighter) return null;
    const attacks = fighter.actions.flatMap((action): RulesetSheetAttack[] =>
      action.kind === "attack" && action.toHit !== undefined && action.targets.side === "enemy"
        ? [
            {
              label: action.label,
              toHit: action.toHit,
              ranged: typeof action.range === "number" ? action.range > 0 : !!action.range,
              damage: damageText(action.damage),
            },
          ]
        : [],
    );
    return { defense: fighter.defense, attacks };
  } catch (error) {
    logger.warn(error, "[game/ruleset] The attacks of %s could not be read off the sheet", who.name);
    return null;
  }
}

const words = (text: string) =>
  text
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
/** Words around a weapon's name that say it is an attack and nothing more. */
const AROUND = new Set([
  "attack",
  "attacks",
  "roll",
  "to",
  "hit",
  "with",
  "the",
  "a",
  "an",
  "strike",
  "shot",
  "weapon",
  "melee",
  "ranged",
]);

/** The attack a check means: the weapon it names ("Longbow attack"), or the best of the kind where it names none
 *  ("ranged attack"). Undefined where the check is no attack. */
export function rulesetAttackNamed(
  asked: string,
  attacks: readonly RulesetSheetAttack[],
): RulesetSheetAttack | undefined {
  const said = words(asked);
  const name = said.filter((word) => !AROUND.has(word));
  const best = (of: readonly RulesetSheetAttack[]) => [...of].sort((a, b) => b.toHit - a.toHit)[0];
  if (name.length)
    return best(
      attacks.filter((one) => {
        const label = words(one.label);
        return name.every((word) => label.includes(word));
      }),
    );
  if (!said.some((word) => ["attack", "attacks", "strike", "shot", "hit"].includes(word))) return undefined;
  const ranged = said.includes("ranged") || said.includes("shot") ? true : said.includes("melee") ? false : undefined;
  return best(ranged === undefined ? attacks : attacks.filter((one) => one.ranged === ranged));
}
