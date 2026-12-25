import {
  guessMarinaraArchetype,
  marinaraClass,
  marinaraItem,
  marinaraItemName,
  marinaraItemPlace,
  marinaraTierForLevel,
  marinaraWornEquipment,
  readMarinaraCardProgression,
  type GameInventoryStack,
  type MarinaraArchetype,
} from "@marinara-engine/shared";
import { isDrawnWeapon, type EquippedWeapon } from "./figure-look";

/** Settings where people fight with what they found: the weapon in the bag goes before the class's first one, which
 *  nobody picked (Sonnet post-apocalyptic playtest, 2026-12-24: a rebar blade in hand, only a pipe wrench owned). */
const FOUND_WEAPONS = new Set(["post_apocalyptic", "modern_day", "the_1920s"]);

/** What a party member fights with, for their 3D figure to hold: the weapon of their Classic gear, else the things they
 *  have equipped in a game whose rules keep them in the bag. `carried`: their own bag. `unfought`: their game card and
 *  the class picked on their own card, in a Classic game. They get their class in their first fight, and until the end
 *  of it the page doesn't have it: a swordswoman stood there with somebody else's bow (Sonnet playtest, 2026-12-25). */
export function equippedWeapon(
  stored: unknown,
  carried: readonly GameInventoryStack[],
  kit: string | null | undefined,
  unfought?: { card?: Parameters<typeof guessMarinaraArchetype>[0]; tree?: MarinaraArchetype },
): EquippedWeapon | undefined {
  const progression = readMarinaraCardProgression(stored);
  const found = FOUND_WEAPONS.has(kit ?? "") ? carried.find((stack) => isDrawnWeapon(stack.name)) : undefined;
  if (progression || unfought) {
    if (found && !progression?.equipment?.weapon) return { name: found.name };
    const tier = marinaraTierForLevel(progression?.level ?? 1);
    const archetype = progression
      ? (marinaraClass(progression.activeClass)?.archetype ?? progression.primary)
      : (unfought?.tree ?? guessMarinaraArchetype(unfought?.card ?? {}));
    const id = marinaraWornEquipment(archetype, tier, progression?.equipment).weapon;
    return id ? { name: marinaraItemName(id, marinaraItemPlace(kit)), kind: marinaraItem(id)?.family } : undefined;
  }
  const worn = carried.filter((stack) => stack.equipped).map((stack) => stack.name);
  return worn.length ? { name: worn.join(", ") } : found && { name: found.name };
}
