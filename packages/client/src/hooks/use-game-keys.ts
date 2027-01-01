import { useEffect, useRef } from "react";
import {
  GAME_AUTO_PLAY_EVENT,
  GAME_NEXT_LINE_EVENT,
  GAME_OPEN_DICE_EVENT,
  GAME_OPEN_LOGS_EVENT,
  GAME_OPEN_PLACES_EVENT,
  GAME_TOGGLE_NARRATION_EVENT,
} from "../components/game/game-actions";
import { GAME_MENU_KEYS } from "../components/game/menu/game-menu-keys";
import { takesLetterKeys } from "../lib/keyboard-shortcuts";
import { isAnyLayerOpen } from "../lib/layer-stack";
import { useGameMenuStore } from "../stores/game-menu.store";
import { useGameModeStore } from "../stores/game-mode.store";

const EVENT_KEYS: Readonly<Record<string, string>> = {
  l: GAME_OPEN_LOGS_EVENT,
  p: GAME_OPEN_PLACES_EVENT,
  h: GAME_TOGGLE_NARRATION_EVENT,
};

/** Moves the focus one button up or down a list, round its ends; onto the first when it is elsewhere. */
export function stepFocus(list: NodeListOf<HTMLButtonElement>, key: string) {
  const buttons = [...list].filter((button) => !button.disabled);
  const at = buttons.indexOf(document.activeElement as HTMLButtonElement);
  buttons[at < 0 ? 0 : (at + (key === "ArrowUp" ? -1 : 1) + buttons.length) % buttons.length]?.focus();
}

/** Another window over the game has the keys, also while a pressed button of its own is off and the focus is nowhere. */
const windowHasKeys = (target: EventTarget | null) =>
  (target instanceof Element && !!target.closest("[role='dialog'], [data-chat-floating-panel]")) ||
  !!document.querySelector("[data-chat-floating-panel][aria-modal='true']");

/** A key the scene may take: nothing typed in, no menu, dialog or other window in front. */
export function gameKeysFree(event: KeyboardEvent) {
  if (event.defaultPrevented || event.isComposing || event.repeat) return false;
  if (event.ctrlKey || event.metaKey || event.altKey || takesLetterKeys(event.target)) return false;
  if (useGameMenuStore.getState().page || isAnyLayerOpen() || useGameModeStore.getState().characterSheetOpen)
    return false;
  return !windowHasKeys(event.target);
}

/** Enter pressed again this soon still turns the story's pages, so it never picks a choice that has just appeared. */
const PAGING_MS = 1200;
/** An A this soon after another walking key is a step to the left, not Auto. */
const WALKING_MS = 3000;

/** Asks the story's window whether it takes a key; true when it did. */
const offer = (event: string) => !window.dispatchEvent(new Event(event, { cancelable: true }));

/**
 * Game Mode's keys while the scene is in front: a letter for each menu page, Escape for the menu, and one each for the
 * log, the places, the dice, the picture, the message box and the choices. They sleep while something is typed in, a
 * dialog or the menu is open (the menu has its own), and in a fight, whose keys are the fight's.
 */
export function useGameKeys({
  enabled,
  hasCamp,
  onTogglePicture,
}: {
  enabled: boolean;
  hasCamp: boolean;
  /** Between the world and the scene's picture; nothing in a game with no world. */
  onTogglePicture?: () => void;
}) {
  const latest = useRef({ hasCamp, onTogglePicture });
  latest.current = { hasCamp, onTogglePicture };
  useEffect(() => {
    if (!enabled) return;
    let pagedAt = -Infinity;
    let walkedAt = -Infinity;
    const onKeyDown = (event: KeyboardEvent) => {
      // Counted also when the map has taken the key.
      if (/^[wsd]$/i.test(event.key) && !takesLetterKeys(event.target)) walkedAt = event.timeStamp;
      if (event.defaultPrevented || event.isComposing || event.repeat) return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const menu = useGameMenuStore.getState();
      if (menu.page || isAnyLayerOpen() || useGameModeStore.getState().characterSheetOpen) return;
      if (takesLetterKeys(event.target)) {
        // Escape in the message box goes back to the scene, so the letters work again. What was written is kept.
        const box = event.target as HTMLTextAreaElement;
        if (event.key === "Escape" && box.matches?.("[data-chat-composer]")) {
          event.preventDefault();
          box.blur();
          menu.setActing(false);
        }
        return;
      }
      if (windowHasKeys(event.target)) return;
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      const take = (run: () => void) => {
        event.preventDefault();
        run();
      };
      if (key === "Escape") return take(() => (menu.acting ? menu.setActing(false) : menu.open("main")));
      const page = GAME_MENU_KEYS[key];
      if (page) {
        if (page !== "camp" || latest.current.hasCamp) take(() => menu.open(page));
        return;
      }
      if (EVENT_KEYS[key]) return take(() => window.dispatchEvent(new Event(EVENT_KEYS[key]!)));
      if (key === "v" && latest.current.onTogglePicture) return take(latest.current.onTogglePicture);
      if (key === "t") {
        return take(() => {
          menu.setActing(true);
          document.querySelector<HTMLTextAreaElement>("[data-chat-mode='game'] [data-chat-composer]")?.focus();
        });
      }
      if (key === "r")
        return take(() => {
          menu.setActing(true);
          // once the message box, which holds the dice, is on screen
          window.setTimeout(() => window.dispatchEvent(new Event(GAME_OPEN_DICE_EVENT)), 60);
        });
      if (key === "a") {
        if (event.timeStamp - walkedAt > WALKING_MS && offer(GAME_AUTO_PLAY_EVENT)) event.preventDefault();
        return;
      }
      const choices = document.querySelectorAll<HTMLButtonElement>(
        "[data-chat-mode='game'] [data-component='GameChoiceCards.Options'] > button",
      );
      const onChoice = [...choices].includes(document.activeElement as HTMLButtonElement);
      if (choices.length && key === "Enter" && event.timeStamp - pagedAt < PAGING_MS)
        return take(() => (pagedAt = event.timeStamp));
      if (choices.length && (key === "ArrowDown" || key === "ArrowUp")) return take(() => stepFocus(choices, key));
      // Enter only picks the choice the player has moved to: it also turns the pages, and one press too many named the
      // wrong murderer and ended the game (Sonnet builder playtest, 2027-01-01).
      if (choices.length && key === "Enter" && !onChoice) return take(() => undefined);
      if (key === "Enter") {
        // a focused button keeps Enter for itself
        if (event.target instanceof Element && event.target.closest("button, a, summary, [role='button']")) return;
        if (offer(GAME_NEXT_LINE_EVENT)) {
          event.preventDefault();
          pagedAt = event.timeStamp;
        }
        return;
      }
      if (/^[1-9]$/.test(key)) {
        const choice = choices[Number(key) - 1];
        if (choice && !choice.disabled) take(() => choice.click());
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [enabled]);
}
