// The colours the player gives their company and each of its members (the owner, 2026-12-26: "let the player pick colors
// for their company. But the player should still be able to manually overwrite the colors of each company member's gear").
// The company's colours are on everybody in it; a colour picked for one member stays theirs whatever the company wears.

import { recordOrEmpty } from "../utils/json-record.js";

/** What of somebody's clothes and gear has a colour of its own: the slots of the 3D figures (client hd2d/folk3d). */
export const GAME_GEAR_PARTS = Object.freeze([
  "top",
  "trim",
  "bottom",
  "shoe",
  "accent",
  "linen",
  "sash",
  "leather",
  "metal",
] as const);
export type GameGearPart = (typeof GAME_GEAR_PARTS)[number];

export interface GameCompanyColors {
  main: string;
  second: string;
  /** Only as a sash over what everybody wears, not on the clothes themselves. */
  sash?: true;
}
export interface GameMemberGear {
  colors: Partial<Record<GameGearPart, string>>;
  /** They wear their own, not the company's colours. */
  plain?: true;
}

const HEX = /^#[0-9a-f]{6}$/;
const hex = (value: unknown): string | undefined => {
  const color = typeof value === "string" ? value.trim().toLowerCase() : "";
  return HEX.test(color) ? color : undefined;
};

/** The company's colours, or undefined while the player has picked none. */
export function gameCompanyColors(meta: Record<string, unknown> | null | undefined): GameCompanyColors | undefined {
  const kept = recordOrEmpty(meta?.gameCompanyColors);
  const [main, second] = [hex(kept.main), hex(kept.second)];
  return main && second ? { main, second, ...(kept.sash === true ? { sash: true } : {}) } : undefined;
}

export const gameGearKey = (name: string) => name.normalize("NFKC").trim().toLowerCase();

export function gameMemberGearClean(value: unknown): GameMemberGear | undefined {
  const kept = recordOrEmpty(value);
  const colors: GameMemberGear["colors"] = {};
  for (const part of GAME_GEAR_PARTS) {
    const color = hex(recordOrEmpty(kept.colors)[part]);
    if (color) colors[part] = color;
  }
  const plain = kept.plain === true;
  return plain || Object.keys(colors).length ? { colors, ...(plain ? { plain } : {}) } : undefined;
}
/** The colours the player gave one member's own gear. */
export const gameMemberGear = (
  meta: Record<string, unknown> | null | undefined,
  name: string,
): GameMemberGear | undefined => {
  const all = recordOrEmpty(meta?.gameMemberGear);
  const key = gameGearKey(name);
  return Object.hasOwn(all, key) ? gameMemberGearClean(all[key]) : undefined;
};

/** Everybody's gear with one member's changed, for the chat's metadata. */
export function gameMemberGearWith(
  meta: Record<string, unknown> | null | undefined,
  name: string,
  gear: unknown,
): Record<string, GameMemberGear> {
  const key = gameGearKey(name);
  const others = Object.entries(recordOrEmpty(meta?.gameMemberGear)).flatMap(([who, each]) => {
    const clean = who === key ? undefined : gameMemberGearClean(each);
    return clean ? [[who, clean] as const] : [];
  });
  const own = gameMemberGearClean(gear);
  return Object.fromEntries([...others, ...(own && key ? [[key, own] as const] : [])].slice(-100));
}
