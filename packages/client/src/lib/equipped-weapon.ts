import {
  marinaraClass,
  marinaraItem,
  marinaraItemName,
  marinaraItemPlace,
  marinaraTierForLevel,
  marinaraWornEquipment,
  readMarinaraCardProgression,
  type GameInventoryStack,
} from "@marinara-engine/shared";
import type { EquippedWeapon } from "./figure-look";

/** What a party member fights with, for their 3D figure to hold: the weapon of their Classic gear, else the things they
 *  have equipped in a game whose rules keep them in the bag. `carried`: their own bag. */
export function equippedWeapon(
  stored: unknown,
  carried: readonly GameInventoryStack[],
  kit: string | null | undefined,
): EquippedWeapon | undefined {
  const progression = readMarinaraCardProgression(stored);
  if (progression) {
    const tier = marinaraTierForLevel(progression.level);
    const archetype = marinaraClass(progression.activeClass)?.archetype ?? progression.primary;
    const id = marinaraWornEquipment(archetype, tier, progression.equipment).weapon;
    return id ? { name: marinaraItemName(id, marinaraItemPlace(kit)), kind: marinaraItem(id)?.family } : undefined;
  }
  const worn = carried.filter((stack) => stack.equipped).map((stack) => stack.name);
  return worn.length ? { name: worn.join(", ") } : undefined;
}
