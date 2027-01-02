import {
  gameCompanyColors,
  gameMemberGear,
  worldInstrumentNamed,
  type GameInventoryStack,
} from "@marinara-engine/shared";
import type { FigureLook } from "./figure-look";

/** The instrument somebody carries: one they have equipped, else the last they got. */
const instrumentOf = (bag: readonly GameInventoryStack[]) => {
  const held = bag.flatMap((stack) => {
    const key = worldInstrumentNamed(stack.name);
    return key ? [{ key, equipped: stack.equipped }] : [];
  });
  return (held.find((each) => each.equipped) ?? held.at(-1))?.key;
};

/** Somebody of the company in its colors, and in those the player gave their own gear (shared game-gear-colors.ts), with
 *  the instrument in their own bag. */
export function inCompanyGear(
  look: FigureLook,
  meta: Record<string, unknown>,
  name: string,
  bag: readonly GameInventoryStack[] = [],
): FigureLook {
  const plays = instrumentOf(bag);
  const gear = gameMemberGear(meta, name);
  const company = gear?.plain ? undefined : gameCompanyColors(meta);
  return {
    ...look,
    ...(plays ? { plays } : {}),
    ...(company
      ? { colours: { main: company.main, second: company.second, ...(company.sash ? { mark: true } : { full: true }) } }
      : {}),
    ...(gear && Object.keys(gear.colors).length ? { gear: gear.colors as Record<string, string> } : {}),
  };
}

/** The same for somebody whose figure is on their card, as a mark on their walk sheet (hd2d/folk3d/colours.js splitGear). */
export const withGear = (sheet: string, look: FigureLook | undefined): string =>
  look?.colours || look?.gear || look?.plays
    ? `${sheet}#gear=${encodeURIComponent(JSON.stringify({ colours: look.colours, gear: look.gear, plays: look.plays }))}`
    : sheet;
