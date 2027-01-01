// Types for the interior kits by setting (kits.js).
/** Which period the modern kit is furnished in: the 1920s for "twenties", today otherwise. */
export function setKitPeriod(setting: string | null | undefined): void;
/** Which interior kit a world furnishes its houses with ("modern", "cyber", "space", "scrap", "eastern"), by its art
 *  family and its kit's id; null for the medieval interior. */
export function interiorKitFor(family: string | null | undefined, kitId: string | null | undefined): string | null;
export function townKitFor(family: string | null | undefined, kitId: string | null | undefined, variant?: string | null): string | null;
