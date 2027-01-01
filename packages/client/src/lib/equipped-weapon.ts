import {
  guessMarinaraArchetype,
  marinaraClass,
  marinaraItem,
  marinaraItemIdByName,
  marinaraItemName,
  marinaraItemPlace,
  marinaraTierForLevel,
  marinaraWornEquipment,
  readMarinaraCardProgression,
  type GameInventoryStack,
  type MarinaraArchetype,
} from "@marinara-engine/shared";
import { isDrawnWeapon, type EquippedWeapon } from "./figure-look";

/** Settings where nobody walks about armed: the first weapon of a class, which they never picked, is seen in fights only
 *  (Sonnet modern and 1920s playtests, 2026-12-25: a detective with a sword on their back and nothing equipped). */
const PEACEFUL = new Set(["modern_day", "the_1920s"]);

/** What a party member fights with, for their 3D figure to hold: the weapon of their Classic gear or what they have
 *  equipped in their bag; else a weapon lying in the bag, else the first of their class, which both give way to the one
 *  their card tells of (`spare`). `carried`: their own bag. `fighting`: a fight is on. `unfought`: their game card and
 *  the class picked on their own card, in a Classic game. They get their class in their first fight, and until the end
 *  of it the page doesn't have it: a swordswoman stood there with somebody else's bow (Sonnet playtest, 2026-12-25). */
export function equippedWeapon(
  stored: unknown,
  carried: readonly GameInventoryStack[],
  kit: string | null | undefined,
  unfought?: { card?: Parameters<typeof guessMarinaraArchetype>[0]; tree?: MarinaraArchetype },
  fighting = false,
): EquippedWeapon | undefined {
  const progression = readMarinaraCardProgression(stored);
  const worn = carried.filter((stack) => stack.equipped).map((stack) => stack.name);
  const found = carried.find((stack) => isDrawnWeapon(stack.name));
  if (progression || unfought) {
    const chosen = !!progression?.equipment?.weapon;
    const inHand = chosen ? undefined : worn.find(isDrawnWeapon);
    if (inHand) return { name: inHand };
    // A piece of the shops whose own name says nothing of its kind ("Bog-iron Pike (Fine)").
    const piece = chosen
      ? undefined
      : worn
          .map((name) => marinaraItemIdByName(name, marinaraItemPlace(kit)))
          .find((id) => id && marinaraItem(id)?.kind === "weapon");
    if (piece) return { name: marinaraItemName(piece, marinaraItemPlace(kit)), kind: marinaraItem(piece)?.family };
    // (a looted spear that nobody has equipped is not in their hand: their class's own weapon is)
    const looted = !!progression && !!found && !!marinaraItemIdByName(found.name, marinaraItemPlace(kit));
    if (!chosen && found && !looted) return { name: found.name, spare: true };
    if (!chosen && !fighting && PEACEFUL.has(kit ?? "")) return undefined;
    const tier = marinaraTierForLevel(progression?.level ?? 1);
    const archetype = progression
      ? (marinaraClass(progression.activeClass)?.archetype ?? progression.primary)
      : (unfought?.tree ?? guessMarinaraArchetype(unfought?.card ?? {}));
    const id = marinaraWornEquipment(archetype, tier, progression?.equipment).weapon;
    return id
      ? {
          name: marinaraItemName(id, marinaraItemPlace(kit)),
          kind: marinaraItem(id)?.family,
          ...(chosen ? {} : { spare: true }),
        }
      : undefined;
  }
  return worn.length ? { name: worn.join(", ") } : found && { name: found.name, spare: true };
}
