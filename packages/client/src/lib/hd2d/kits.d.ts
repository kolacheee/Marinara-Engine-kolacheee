// Types for the interior kits by setting (kits.js).
/** Which interior kit a world furnishes its houses with ("modern", "cyber", "space", "scrap", "eastern"), by its art
 *  family and its kit's id; null for the medieval interior. */
export function interiorKitFor(family: string | null | undefined, kitId: string | null | undefined): string | null;
