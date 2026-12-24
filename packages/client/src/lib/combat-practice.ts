import { create } from "zustand";
import type { DirectedCombatView } from "@marinara-engine/shared";

/** Whether the game on screen can hold a practice bout, whether one is open over it, and the round its fight is in. */
export const usePracticeStore = create<{ available: boolean; open: boolean; round: number }>(() => ({
  available: false,
  open: false,
  round: 1,
}));

/** A practice bout's coaching (fork): one card at a time, each gone once the player has done the thing. */
export type PracticeStep = "move" | "attack" | "skill" | "defend" | "companions" | "finish";

/** What a card is held against: the fight as it stood when the card came up. */
export interface PracticeMark {
  log: number;
  foeHp: number;
  places: string;
}

const foeHp = (view: DirectedCombatView) => view.enemies.reduce((sum, one) => sum + Math.max(0, one.hp), 0);
const places = (view: DirectedCombatView) =>
  (view.ruleset?.grid ? view.ruleset.combatants : (view.tactical?.units ?? []))
    .filter((one) => one.side === "party")
    .map((one) => `${one.id}:${one.x},${one.y}`)
    .join();

export const practiceMark = (view: DirectedCombatView): PracticeMark => ({
  log: view.log.at(-1)?.id ?? 0,
  foeHp: foeHp(view),
  places: places(view),
});

/** The cards this fight has a use for: nowhere to walk without a board, no skill card for a party without one, and a
 *  ruleset's own menu names its moves itself. */
export function practiceSteps(view: DirectedCombatView): PracticeStep[] {
  const board = view.style === "tactical" || !!view.ruleset?.grid;
  const own = view.style === "ruleset";
  return [
    ...(board ? (["move"] as const) : []),
    "attack",
    ...(!own && view.party.some((one) => one.skills?.length) ? (["skill"] as const) : []),
    ...(!own ? (["defend"] as const) : []),
    ...(view.party.length > 1 ? (["companions"] as const) : []),
    "finish",
  ];
}

/** Whether the player has done what the card asks since it came up. A companion's own move is not the player's. */
export function practiceStepDone(step: PracticeStep, view: DirectedCombatView, mark: PracticeMark): boolean {
  const mine = view.log.filter((line) => line.id > mark.log && line.source === "manual");
  switch (step) {
    case "move":
      return places(view) !== mark.places;
    case "attack":
      return view.style === "ruleset"
        ? foeHp(view) < mark.foeHp
        : mine.some((line) => !!line.blow || /attack|hit|miss|damage/.test(line.kind));
    case "skill":
      return mine.some((line) => !!line.blow?.skill || !!line.message?.params?.skill || /skill|spell/.test(line.kind));
    case "defend":
      return mine.some((line) => /defend/.test(line.kind));
    case "companions":
      return false;
    case "finish":
      return !!view.outcome;
  }
}

const SEEN = "marinara.combatPractice.seen";
export function practiceOffered(): boolean {
  try {
    return localStorage.getItem(SEEN) === "1";
  } catch {
    return true;
  }
}
export function rememberPracticeOffered(): void {
  try {
    localStorage.setItem(SEEN, "1");
  } catch {
    /* storage off: the offer comes again next time */
  }
}
