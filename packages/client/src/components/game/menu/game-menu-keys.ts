import type { GameMenuPage } from "../../../stores/game-menu.store";

/** The key that opens each page, from the game and from inside the menu. */
export const GAME_MENU_KEYS: Readonly<Record<string, GameMenuPage>> = {
  i: "items",
  u: "equipment",
  k: "skills",
  c: "status",
  j: "journal",
  m: "map",
  g: "company",
  b: "camp",
  F9: "saves",
  o: "settings",
};
