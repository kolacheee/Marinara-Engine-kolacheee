import { gameCompanyColors, gameMemberGear } from "@marinara-engine/shared";
import type { FigureLook } from "./figure-look";

/** Somebody of the company in its colors, and in those the player gave their own gear (shared game-gear-colors.ts). */
export function inCompanyGear(look: FigureLook, meta: Record<string, unknown>, name: string): FigureLook {
  const gear = gameMemberGear(meta, name);
  const company = gear?.plain ? undefined : gameCompanyColors(meta);
  return {
    ...look,
    ...(company
      ? { colours: { main: company.main, second: company.second, ...(company.sash ? { mark: true } : { full: true }) } }
      : {}),
    ...(gear && Object.keys(gear.colors).length ? { gear: gear.colors as Record<string, string> } : {}),
  };
}

/** The same for somebody whose figure is on their card, as a mark on their walk sheet (hd2d/folk3d/colours.js splitGear). */
export const withGear = (sheet: string, look: FigureLook | undefined): string =>
  look?.colours || look?.gear
    ? `${sheet}#gear=${encodeURIComponent(JSON.stringify({ colours: look.colours, gear: look.gear }))}`
    : sheet;
