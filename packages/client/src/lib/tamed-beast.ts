import { marinaraActiveCompanion, readMarinaraCardProgression } from "@marinara-engine/shared";

/** The beast at a party member's side, for the 3D figures (board3d/casting.js petRole): its name, then its family after
 *  a "~". Undefined for whoever has none. */
export function tamedBeast(stored: unknown): string | undefined {
  const progression = readMarinaraCardProgression(stored);
  const beast = progression && marinaraActiveCompanion(progression);
  return beast ? `${beast.name.replaceAll("~", " ")}~${beast.familyId ?? ""}` : undefined;
}

/** A walk sheet that brings its wearer's beast along (hd2d/folk3d/pet.js splitPet). */
export const withBeast = (sheet: string | null, beast?: string) =>
  sheet && beast ? `${sheet}#pet=${encodeURIComponent(beast)}` : sheet;

/** A walk sheet whose wearer goes about in another shape: the creature of that name, in the person's own place. */
export const inShape = (sheet: string | null, creature: string) => withBeast(sheet, `=${creature}`);
