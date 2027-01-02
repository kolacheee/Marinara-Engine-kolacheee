/** The dungeon setting a kit's art family draws from (variant.js). */
export const FAMILY_SETTING: Record<string, string>;
export const SUB_KITS: Record<string, [string, string]>;
export function subSetting(setting: string | null | undefined, variant?: string | null): { setting: string | null | undefined; variant: string | null };
