/** Who plays together in a setting, by where: every entry is a list of instruments. */
export const ACTS: Record<string, Record<"street" | "tavern" | "stage", string[][]>>;
export function soloFor(set: string | null | undefined, own?: string, name?: string): { style: string; k: string };
