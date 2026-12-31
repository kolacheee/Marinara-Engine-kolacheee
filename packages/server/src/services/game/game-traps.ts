import {
  activeGamePartyCards,
  marinaraPartyFighter,
  readMarinaraCardProgression,
  rollDieSecurely,
} from "@marinara-engine/shared";
import { readMarinaraVitals, withMarinaraVitals } from "./marinara-fight-start.service.js";

/** What a trap's words say it deals: "1d6 bludgeoning damage", "2d4+1". */
const DICE = /\b(\d{1,2})d(\d{1,3})(?:\s*\+\s*(\d{1,3}))?\b/iu;
/** A trap whose words tell of a wound without dice. */
const WOUNDS =
  /\b(?:damage|harm|wounds?|hurts?|burns?|poison(?:ed|ous)?|spikes?|blades?|darts?|arrows?|needles?|scythes?|falling (?:rocks?|stones?|block)|acid|flames?|fire|explo\w+|shock|electric\w*|crush\w*|stab\w*|pit)\b/iu;

/**
 * A trap's harm in a game with Classic Marinara classes: the Engine rolls whoever walks ahead against its difficulty and
 * takes the harm off their HP, never the last of it. (Sonnet builder playtest, 2026-12-31: the Game Master was told to
 * resolve it, had no way to, and nobody lost any HP.) Null where the game has a ruleset, whose own rules resolve it, or
 * the trap does no harm by itself.
 */
export function trapHarm(
  meta: Record<string, unknown>,
  trap: { what?: string; dc: number },
  roll: (sides: number) => number = rollDieSecurely,
): { said: string; cards?: Record<string, unknown>[] } | null {
  const setup = meta.gameSetupConfig as { marinaraClasses?: unknown } | null | undefined;
  if (meta.gameRuleset || setup?.marinaraClasses !== true) return null;
  const dice = DICE.exec(trap.what ?? "");
  if (trap.what && !dice && !WOUNDS.test(trap.what)) return null;
  for (const card of activeGamePartyCards(meta) as Record<string, unknown>[]) {
    const progression = readMarinaraCardProgression(card.marinara);
    if (!progression || progression.fallen || typeof card.name !== "string") continue;
    const { maxHp } = marinaraPartyFighter(card.name, card.name, progression);
    const vitals = readMarinaraVitals(card) ?? { hpLost: 0, mpLost: 0 };
    const total = roll(20) + 2 + Math.floor(progression.level / 2);
    if (total >= trap.dc) return { said: `${card.name} got clear of it (${total} against ${trap.dc}).` };
    const dealt = dice
      ? Array.from({ length: Math.min(40, Number(dice[1])) }, () => roll(Math.max(1, Number(dice[2])))).reduce(
          (sum, one) => sum + one,
          Number(dice[3] ?? 0),
        )
      : Math.round(maxHp * 0.2);
    const lost = Math.min(Math.max(1, dealt), Math.max(0, maxHp - vitals.hpLost - 1));
    const said = `${card.name} did not get clear of it (${total} against ${trap.dc}) and lost ${lost} HP.`;
    if (!lost) return { said };
    const hurt = withMarinaraVitals(card, { ...vitals, hpLost: vitals.hpLost + lost });
    return {
      said,
      cards: (meta.gameCharacterCards as Record<string, unknown>[]).map((one) => (one === card ? hurt : one)),
    };
  }
  return null;
}
