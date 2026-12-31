// The menu of a fight the ruleset resolves: what the actor on turn may do, who they may do it to,
// and which pool pays for it.
//
// Every option comes off the server's own legal menu, with its label, its costs, its forecast and
// the ids it may be pointed at. An option the rules do not allow is not sent, so nothing is greyed
// out here.
//
// On a board, a step that picks a cell (walking, or aiming a shape) is drawn by the board rather
// than listed here, so the half-made choice is HELD by the board and handed back down: one step,
// two ways of finishing it, and the same pure rules behind both.
import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import {
  Dices,
  FlaskConical,
  Footprints,
  Grab,
  Hand,
  Hourglass,
  Lightbulb,
  MessageCircleQuestion,
  PawPrint,
  RotateCw,
  Shield,
  Sparkles,
  Swords,
  Timer,
  type LucideIcon,
} from "lucide-react";
import {
  RULESET_CHARGE_STEP_PREFIX,
  RULESET_IDEA_ID,
  RULESET_PASS_OPTION,
  rulesetItemSlotPayment,
} from "@marinara-engine/shared";
import {
  RULESET_ABORT_OPTION,
  RULESET_SLOT_OPTION_PREFIX,
  RULESET_SUMMON_MOVE_OPTION_PREFIX,
} from "@marinara-engine/shared";
import type { Combatant, DirectedRulesetOption, DirectedRulesetView } from "@marinara-engine/shared";
import { useGameMenuStore } from "../../stores/game-menu.store";
import { ArtIcon } from "./ArtIcon";
import { fightTakesKey } from "./FightHud";
import { Key } from "./menu/parts";
import { RulesetIdea } from "./RulesetIdea";
import { RulesetInHand, rulesetInHandFighter } from "./RulesetInHand";
import { RulesetQuestion, RulesetWho } from "./RulesetTurnBar";
import { RulesetActionButton } from "./RulesetActionButton";
import { SearchInput } from "../ui/SearchInput";
import { useRulesetKinds } from "./RulesetKindsContext";
import { useTranslation } from "react-i18next";
import type { TFunction } from "i18next";
import { rulesetAimSoFar, rulesetAimTurning, type RulesetCellChoice } from "../../lib/ruleset-aim";
import {
  rulesetDistanceText,
  rulesetRangeText,
  rulesetBeyondText,
  rulesetOptionHasAim,
  rulesetOptionNeedsAim,
  rulesetSelfAim,
  rulesetUsefulAlters,
  rulesetOptionNeedsCell,
} from "../../lib/ruleset-combat-board";
import {
  RULESET_MENU_KINDS,
  rulesetDefaultTargets,
  rulesetPicksStep,
  rulesetPayGainText,
  rulesetMenuGroups,
  rulesetMenuReadyName,
  rulesetMenuVariantName,
  rulesetMenuVariants,
  rulesetOptionCostText,
  rulesetOptionPipProps,
  rulesetModeText,
  rulesetForecastAgainst,
  rulesetOptionForecastText,
  rulesetTriesText,
  rulesetOptionUnaimable,
  rulesetUnaimableKey,
  rulesetOptionLabel,
  rulesetOptionOutOfReach,
  rulesetOptionNeedsTargets,
  rulesetPickTarget,
  rulesetSendsOnPick,
  rulesetStyleForecastText,
  rulesetUpcastOwnText,
  rulesetUpcastPoolText,
  type RulesetMenuStep,
} from "../../lib/ruleset-combat-menu";
import { cn } from "../../lib/utils";
import { RulesetBudgetPip, type RulesetBudgetMark } from "./RulesetBudgetPip";
import { COARSE_POINTER_QUERY, useMatchMedia } from "../../hooks/use-match-media";

/** How many ways to use one option it takes before the list can be searched. */
const RULESET_MODE_SEARCH_FROM = 12;

export interface RulesetCombatMenuProps {
  view: DirectedRulesetView;
  /** The Engine's own combatants, for the picture of whoever's turn it is. */
  units: readonly Combatant[];
  /** The ruleset's own name for a budget id, so the menu says "Bonus action" or "Action" as the
   *  file does, never a word this Engine picked. */
  budgetLabel: (id: string) => string;
  /** What the ruleset calls the number an attack is rolled against ("Armor Class", "Guard"), so a
   *  held hit reads as the log does. Empty when the ruleset names none. */
  defenseLabel?: string;
  busy: boolean;
  onChoose: (
    optionId: string,
    targetIds: string[],
    payWith?: string,
    /** Where a walk goes, and where a shape is aimed. Only a positioned fight ever sends one. */
    cell?: RulesetCellChoice,
    /** The initiative style an attack is made in, where initiative is a number attacks move. */
    style?: string,
    /** The weapon's mode an attack is made in. */
    mode?: string,
    /** How many uses it spends, where the option lets its user choose (1.251). */
    amount?: number,
    /** The alterations it is used with (1.253): Metamagic. */
    alters?: string[],
    /** Who of its user's side they spare (1.254): Careful Spell. */
    spares?: string[],
    /** Who they give disadvantage on their first save (1.255): Heightened Spell. */
    heightens?: string,
  ) => void;
  /** The half-made choice, when a board is holding it. Without both of these the menu keeps its
   *  own, which is what the fight with no board does. */
  step?: RulesetMenuStep | null;
  onStepChange?: (step: RulesetMenuStep | null) => void;
  /** The board's handle on this menu, so Escape from a cell can put the keyboard back here. */
  menuRef?: RefObject<HTMLDivElement | null>;
  /** The ruleset's budgets as pips. */
  marks: RulesetBudgetMark[];
  /** A carried item taken in hand, and the stack a weapon shoots first. */
  onDraw?: (unitId: string, item: number) => void;
  onAmmo?: (unitId: string, weapon: number, stack: number) => void;
  /** Something the acting fighter tries in the player's own words, to be made into a choice. */
  onIdea?: (unitId: string, words: string) => void;
}

/** A row of the option window: a number key picks it (the numbers are set on the page, see `numbered`). */
const PICK = "gm-pick";
/** How long a question that just appeared takes no keys. */
const KEYS_WAIT_MS = 700;
const MAIN = "gm-pick is-main";
const HANDS = "hands";
const IDEA = "idea";

const TILE_ICONS: Record<string, LucideIcon> = {
  spend: Dices,
  move: Footprints,
  attack: Swords,
  reload: RotateCw,
  ability: Sparkles,
  item: FlaskConical,
  switch: Lightbulb,
  block: PawPrint,
  contest: Grab,
  standard: Shield,
  ready: Timer,
  hands: Hand,
  idea: MessageCircleQuestion,
};

/** One button of the turn's bar: an option by itself, or a window of them. */
interface RulesetTab {
  id: string;
  kind: string;
  label: string;
  /** Taken at once, where there is nothing else behind the button. */
  only?: DirectedRulesetOption;
  groups: {
    key: string;
    label: string;
    options: DirectedRulesetOption[];
    rowLabel?: (option: DirectedRulesetOption) => string;
  }[];
  has: (option: DirectedRulesetOption) => boolean;
}

/** Which question the window is asking, by what opened it. A moment a reaction waits for names
 *  itself; the other two are the kind of window they are. */
const WINDOW_PROMPTS = {
  aimed: "Aimed",
  hit: "Hit",
  harmed: "Harmed",
  falls: "Falls",
  "turn-start": "TurnStart",
  used: "Used",
  caught: "Caught",
  attacked: "Attacked",
  signature: "Between",
  reaction: "Leaving",
  spend: "Spend",
} as const;

/** What the window holding the fight open is asking, in one sentence: "Mage uses Cone of Cold on
 *  Elara and Brom. Elara may answer." */
const TOUCH_PROMPTS = new Set([
  "game.combat.ruleset.board.aimPrompt",
  "game.combat.ruleset.board.movePrompt",
  "game.combat.ruleset.board.summonMovePrompt",
  "game.combat.ruleset.board.teleportLeavePrompt",
  "game.combat.ruleset.board.teleportPrompt",
]);

export function rulesetWindowPrompt(view: DirectedRulesetView, defenseLabel: string | undefined, t: TFunction): string {
  const window = view.window;
  if (!window) return "";
  const nameOf = (id: string | undefined) => view.combatants.find((combatant) => combatant.id === id)?.name ?? "";
  const asked = nameOf(window.actorId);
  // What rides on a held hit, so an answer that stops it is weighed against what it saves.
  const stakes =
    window.stakes !== undefined ? ` ${t("game.combat.ruleset.menu.windowStakes", { amount: window.stakes })}` : "";
  // What is held, for an answer that stops it only up to its own level (Counterspell), and whom it
  // would catch: an area's whole catch, not the square it was aimed at.
  const held = window.held;
  const caught = window.targetIds ?? [];
  const heldLine = held
    ? [
        held.level > 0 ? t("game.combat.ruleset.menu.heldLevel", { label: window.label ?? "", level: held.level }) : "",
        caught.length
          ? t(held.at ? "game.combat.ruleset.menu.heldCatches" : "game.combat.ruleset.menu.heldAt", {
              names: caught.map(nameOf).join(", "),
            })
          : held.at
            ? t("game.combat.ruleset.menu.heldArea", { x: held.at.x, y: held.at.y })
            : "",
      ]
        .filter(Boolean)
        .join(" ")
    : "";
  return `${t(
    // What somebody readied, set off (1.288), says what set it off rather than a walk away.
    window.delaying
      ? "game.combat.ruleset.menu.windowDelayed"
      : window.readied
        ? `game.combat.ruleset.menu.windowReadied${window.readied === "comes" ? "Comes" : "Acts"}`
        : window.moverId && window.label
          ? "game.combat.ruleset.menu.windowProvoked"
          : `game.combat.ruleset.menu.window${window.targetIds?.some((id) => id !== window.actorId) && (window.moment === "aimed" || window.moment === "hit") ? "Bystander" : WINDOW_PROMPTS[window.moment ?? window.kind]}`,
    {
      name: asked,
      target: window.targetIds?.map(nameOf).join(", ") ?? asked,
      mover: nameOf(window.sourceId ?? window.moverId),
      label: window.label ?? "",
      total: window.total ?? "",
      defense:
        window.defense === undefined ? "" : defenseLabel ? `${defenseLabel} ${window.defense}` : String(window.defense),
    },
  )}${stakes}${heldLine ? ` ${heldLine}` : ""}`;
}

export function RulesetCombatMenu({
  view,
  units,
  budgetLabel,
  defenseLabel,
  busy,
  onChoose: chooseNow,
  step: heldStep,
  onStepChange,
  menuRef,
  marks,
  onDraw,
  onAmmo,
  onIdea,
}: RulesetCombatMenuProps) {
  const { t } = useTranslation();
  // A pointer that cannot hover is a finger: no keyboard hints for it.
  const touch = useMatchMedia(COARSE_POINTER_QUERY);
  // Which button of the bar has its window open.
  const [tab, setTab] = useState<string | null>(null);
  const onChoose: RulesetCombatMenuProps["onChoose"] = (...choice) => {
    setTab(null);
    chooseNow(...choice);
  };
  const [ownStep, setOwnStep] = useState<RulesetMenuStep | null>(null);
  // The number typed into the amount step (1.251), kept as text so a cleared box is not a zero.
  const [amountText, setAmountText] = useState("");
  // The alterations ticked in the alter step (1.253).
  const [altersPicked, setAltersPicked] = useState<string[]>([]);
  // Who of its user's side is ticked to be spared in the spare step (1.254).
  const [sparesPicked, setSparesPicked] = useState<string[]>([]);
  // The kinds ticked in the kinds step (1.753), handed up as it goes on.
  const [kindsPicked, setKindsPicked] = useState<string[]>([]);
  // What a long list of ways to use it is narrowed to, typed (Conjure Animals
  // offered 291 beasts in a row).
  const [modeQuery, setModeQuery] = useState("");
  const nameKinds = useRulesetKinds();
  // A spell held together that a new one would end: asked about before it is let go.
  const [dropping, setDropping] = useState<DirectedRulesetOption | null>(null);
  // Held by the owner only when it passes BOTH halves (`step` may be null, never left out): with one
  // of them missing the menu keeps its own, or a pick would be handed up and never come back down.
  const held = onStepChange !== undefined && heldStep !== undefined;
  const step = held ? heldStep : ownStep;
  // Opened here or on the board, the spare step starts with as many ticked as it spares, in order.
  const spareOpen = step?.stage === "spare" ? step.spare : undefined;
  useEffect(() => {
    if (spareOpen) setSparesPicked(spareOpen.ids.slice(0, spareOpen.most));
  }, [spareOpen]);
  // Stable whatever the owner passes, so the turn reset below runs when the turn moves and never
  // because a parent handed down a fresh function.
  const stepChange = useRef(held ? onStepChange : undefined);
  stepChange.current = held ? onStepChange : undefined;
  const setStep = useCallback((next: RulesetMenuStep | null) => {
    if (stepChange.current) stepChange.current(next);
    else setOwnStep(next);
  }, []);
  /** When the question on screen (a reaction, a signature move) appeared. */
  const asked = useRef(-Infinity);
  const askedId = view.window && view.options ? view.window.id : null;
  useEffect(() => {
    if (askedId) asked.current = performance.now();
  }, [askedId]);
  const first = useRef<HTMLButtonElement>(null);
  const ownRoot = useRef<HTMLDivElement>(null);
  const root = menuRef ?? ownRoot;
  // What the keys do now; filled in below, once it is known what is on screen.
  const keys = useRef<{
    back?: () => void;
    pass?: () => void;
    endTurn: () => void;
    tabs: RulesetTab[];
    openTab: (one: RulesetTab) => void;
  }>(null);
  // The rows a number picks, numbered as they stand on the page: a window's rows come from many places. A row that can't
  // be used now still counts, so the others keep their numbers all turn (Sonnet D&D playtest, 2026-12-27).
  useEffect(() => {
    let count = 0;
    for (const button of root.current?.querySelectorAll<HTMLElement>(`.${PICK}`) ?? []) {
      count += 1;
      if (!button.matches(":disabled") && count <= 9) button.dataset.key = String(count);
      else delete button.dataset.key;
    }
  });
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const now = keys.current;
      if (!now || !fightTakesKey(event)) return;
      // A key meant for the menu before it doesn't answer a question that has only just appeared.
      if (performance.now() - asked.current < KEYS_WAIT_MS && /^([1-9]|Enter|Escape| )$/.test(event.key)) {
        event.preventDefault();
        return;
      }
      const run = (action: () => void) => {
        event.preventDefault();
        action();
      };
      const rows = [...(root.current?.querySelectorAll<HTMLElement>(`.${PICK}:not(:disabled)`) ?? [])];
      if (/^[1-9]$/.test(event.key)) {
        const at = Number(event.key) - 1;
        const tab = now.tabs[at];
        if (root.current)
          run(() => root.current?.querySelector<HTMLElement>(`.${PICK}[data-key="${event.key}"]`)?.click());
        else if (tab) run(() => now.openTab(tab));
        return;
      }
      const target = event.target instanceof Element ? event.target : null;
      const step = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
      if (step && rows.length && (target === document.body || root.current?.contains(target))) {
        const at = rows.indexOf(document.activeElement as HTMLElement);
        return run(() => rows[at < 0 ? 0 : (at + step + rows.length) % rows.length]!.focus());
      }
      if (event.key === "Escape") return run(now.back ?? now.pass ?? (() => useGameMenuStore.getState().open("main")));
      // A button reached with Tab keeps Space for itself.
      if (event.key === " " && !root.current && !target?.closest("button, a, summary")) run(now.endTurn);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [root]);
  // A window that opens takes the keyboard to its first row. A question put to the player takes it to the window alone:
  // Space, pressed to read on, had paid for the first answer (V20 playtest N44, 2026-12-31: a point of Willpower).
  const windowId = view.window && view.options ? view.window.id : tab;
  useEffect(() => {
    if (!windowId) return;
    if (view.window) root.current?.focus();
    else root.current?.querySelector<HTMLElement>(`.${PICK}:not(:disabled)`)?.focus();
  }, [windowId, root]);
  const distance = view.grid?.distance ?? view.ranges?.distance;
  const nameOf = (id: string | undefined) => view.combatants.find((combatant) => combatant.id === id)?.name ?? "";
  const actorName = nameOf(view.actorId);
  const lost = view.combatants.find((one) => one.id === view.actorId)?.outOfControl;
  // A pool by its own name where the fight sent it (the party's pools), else by its id.
  const poolOf = (id: string) =>
    view.combatants
      .find((combatant) => combatant.id === (view.window?.actorId ?? view.actorId))
      ?.pools?.find((pool) => pool.id === id);
  const poolLabel = (id: string) => poolOf(id)?.label ?? id;
  // A fresh menu is a fresh choice: the turn moved on, so a half-finished pick from the last one
  // must never be sent against it.
  // A menu that mounts while its owner holds a step (a phone moving the step to the bar under the
  // board) keeps it: only a turn that moves on clears it.
  const turnKey = `${view.actorId ?? ""}|${view.round}|${view.window?.id ?? ""}`;
  const lastTurn = useRef(turnKey);
  useEffect(() => {
    if (held && lastTurn.current === turnKey) return;
    lastTurn.current = turnKey;
    setStep(null);
    setTab(null);
    setDropping(null);
  }, [turnKey, held, setStep]);
  // Focus follows a NEW stage or a new option, never every pick: choosing the second of three
  // targets replaces `step`, and pulling focus back to the first button each time would take the
  // keyboard away from somebody working down the list.
  const stepStage = step?.stage;
  const stepOption = step?.option.id;
  // Set by the player's own way out of a step (Back, or a choice that was sent), never by the turn
  // moving on underneath an open step.
  const playerClosedStep = useRef(false);
  const closeStep = () => {
    // Only when there IS a step to leave: a choice sent straight off the menu closes nothing, and a
    // flag left standing would be spent on the next turn reset instead.
    playerClosedStep.current = step !== null;
    setStep(null);
    setDropping(null);
  };
  useEffect(() => {
    // A step the BOARD draws has its keyboard on the board, so the menu must not take it back the
    // moment the stage opens.
    if (
      stepStage === "variant" ||
      stepStage === "style" ||
      stepStage === "mode" ||
      stepStage === "alter" ||
      stepStage === "kinds" ||
      stepStage === "spare" ||
      stepStage === "heighten" ||
      stepStage === "pay" ||
      stepStage === "amount" ||
      stepStage === "target"
    ) {
      first.current?.focus();
    }
    // Going BACK unmounts the step, and the browser would drop focus on the body, leaving a keyboard
    // player to Tab down from the top of the page. The menu takes it instead, and only then: a
    // menu that appears, or is reset because the turn moved on, must not steal focus from wherever
    // the player is.
    else if (!stepStage && playerClosedStep.current) root.current?.focus();
    playerClosedStep.current = false;
  }, [stepStage, stepOption, root]);

  const send = (
    option: DirectedRulesetOption,
    targets: string[],
    payWith?: string,
    style?: string,
    mode?: string,
    // A step that went through the amount carries it; one sent straight off the menu passes its own.
    amount: number | undefined = step?.amount,
    alters: string[] | undefined = step?.alters,
  ) => {
    if (picksFirst({ stage: "target", option, targets, payWith, style, mode, amount, alters })) return;
    closeStep();
    onChoose(option.id, targets, payWith, undefined, style, mode, amount, alters);
  };
  /** Who it spares and who it heightens are picked before it is sent, where there is a pick to make
   *  (1.254, 1.255). True when that step was opened. */
  const picksFirst = (held: RulesetMenuStep): boolean => {
    const next = rulesetPicksStep(view, held, held.targets, held.cell);
    if (!next) return false;
    setStep(next);
    return true;
  };
  /** Sent with what was picked for it. */
  const sendPicked = (held: RulesetMenuStep, heightens?: string) => {
    closeStep();
    onChoose(
      held.option.id,
      held.targets,
      held.payWith,
      held.cell,
      held.style,
      held.mode,
      held.amount,
      held.alters,
      held.spared,
      heightens,
    );
  };
  /** A shape centred on its user is sent where it stands, with no square to place it on: what it
   *  spares and heightens are still picked first. True when it was sent or that step opened. */
  const sendSelfAimed = (
    option: DirectedRulesetOption,
    how: { payWith?: string; style?: string; mode?: string; amount?: number; alters?: string[] },
  ): boolean => {
    if (!view.grid || !rulesetOptionNeedsAim(option)) return false;
    const at = rulesetSelfAim(view, option);
    if (!at) return false;
    const held: RulesetMenuStep = { stage: "aim", option, targets: [], ...how, cell: { at } };
    if (picksFirst(held)) return true;
    closeStep();
    onChoose(option.id, [], how.payWith, { at }, how.style, how.mode, how.amount, how.alters);
    return true;
  };
  /** Which picking step this option opens, or null for one that is simply sent. On a board, a walk
   *  and a shape are picked on the board; everything else is the list below. */
  const stageFor = (option: DirectedRulesetOption): RulesetMenuStep["stage"] | null => {
    if (view.grid && rulesetOptionNeedsCell(option)) return "move";
    if (view.grid && rulesetOptionNeedsAim(option)) return "aim";
    return rulesetOptionNeedsTargets(option) ? "target" : null;
  };
  /** A readied action with only one foe it could ever be held for, aimed at one, is held for that
   *  one: there is nobody else to choose. Asked the same whether its budget or a pool pays. */
  const heldForOnlyFoe = (option: DirectedRulesetOption, stage: RulesetMenuStep["stage"] | null) =>
    stage === "target" && !!option.ready && option.targetIds.length === 1 && option.targets.count <= 1;
  /** The step after the style and the mode are chosen: what pays for it, where it goes, or who it is
   *  aimed at, as many as the mode aims at. */
  const afterMode = (
    option: DirectedRulesetOption,
    style?: string,
    mode?: string,
    amount?: number | null,
    /** null once the alter step was passed with none ticked (1.253). */
    alters?: string[] | null,
  ) => {
    const how = {
      ...(style ? { style } : {}),
      ...(mode ? { mode } : {}),
      ...(typeof amount === "number" ? { amount } : {}),
      ...(alters?.length ? { alters } : {}),
    };
    // What it may be used with comes first (1.253): Metamagic, which may give it another target. One
    // that only spares its user's side (Sculpt Spells, Careful Spell) is not offered for a shape no
    // aim of which catches anybody of that side.
    const offered = rulesetUsefulAlters(view, option);
    if (offered.length !== (option.alters?.length ?? 0)) {
      option = { ...option, alters: offered.length ? offered : undefined };
    }
    if (option.alters?.length && alters === undefined) {
      setAltersPicked(option.alterNeeded ? [option.alterNeeded] : []);
      setStep({ stage: "alter", option, ...how, targets: [] });
      return;
    }
    const chosen = mode ? option.modes?.find((entry) => entry.id === mode) : undefined;
    const moded = chosen ? { ...option, targets: { ...option.targets, count: chosen.targets } } : option;
    const twins = (alters ?? []).filter((id) => option.alters?.find((offer) => offer.id === id)?.twins).length;
    const aimed = twins ? { ...moded, targets: { ...moded.targets, count: moded.targets.count + twins } } : moded;
    // How much of it to spend comes first where its user chooses (1.251); null is "just enough",
    // which the rules work out from the target.
    if (aimed.amount && amount === undefined) {
      setAmountText(String(aimed.amount.max));
      // The option as it came, so going on from here aims it once, not twice.
      setStep({ stage: "amount", option, ...how, targets: [] });
      return;
    }
    if (aimed.payWith && aimed.payWith.length > 0) {
      setStep({ stage: "pay", option: aimed, ...how, targets: [] });
      return;
    }
    if (sendSelfAimed(aimed, how)) return;
    const stage = stageFor(aimed);
    if (heldForOnlyFoe(aimed, stage)) {
      send(aimed, aimed.targetIds, undefined, style, mode, how.amount, how.alters);
      return;
    }
    if (stage) {
      setStep({
        stage,
        option: aimed,
        ...how,
        targets: view.window?.moment === "falls" ? aimed.targetIds.slice(0, aimed.targets.count) : [],
      });
      return;
    }
    send(aimed, rulesetDefaultTargets(aimed), undefined, style, mode, how.amount, how.alters);
  };
  /** The step after the style is chosen: the weapon's mode, where it has any. */
  const afterStyle = (option: DirectedRulesetOption, style?: string) => {
    if (option.modes && option.modes.length > 0) {
      setModeQuery("");
      setStep({ stage: "mode", option, ...(style ? { style } : {}), targets: [] });
      return;
    }
    afterMode(option, style);
  };
  /** Stored instead of done (1.524), paid with `payWith`. */
  const store = (option: DirectedRulesetOption, place: { holderId: string; item?: number }, payWith?: string) => {
    closeStep();
    onChoose(option.id, [], payWith, { storesIn: place });
  };
  const take = (option: DirectedRulesetOption, cast = false, named = false, letGo = false) => {
    // Starting another held spell ends the one held now: said first, never found out afterwards.
    const holding = view.combatants.find((one) => one.id === (view.window?.actorId ?? view.actorId))?.concentrating;
    if (!letGo && option.concentration && holding) {
      setDropping(option);
      return;
    }
    setDropping(null);
    // Whether to store it instead comes first (1.524): a Ring of Spell Storing.
    if (!cast && option.storesIn?.length) {
      setStep({ stage: "store", option, targets: [] });
      return;
    }
    // Then the kinds its zone strikes (1.753): Forbiddance's.
    if (!named && option.kindsOf?.length && nameKinds) {
      setKindsPicked([]);
      setStep({ stage: "kinds", option, targets: [] });
      return;
    }
    // Where attacks move initiative, how the attack is made comes first: it decides what it does.
    if (option.styles && option.styles.length > 0) {
      setStep({ stage: "style", option, targets: [] });
      return;
    }
    afterStyle(option);
  };
  const paid = (payWith?: string) => {
    if (!step) return;
    if (step.storesIn) {
      store(step.option, step.storesIn, payWith);
      return;
    }
    // A pool that lets it take more targets aims at as many as it lets it (1.171).
    const count = payWith ? step.option.targetsWith?.[payWith] : undefined;
    const option = count !== undefined ? { ...step.option, targets: { ...step.option.targets, count } } : step.option;
    if (
      sendSelfAimed(option, {
        ...(payWith ? { payWith } : {}),
        ...(step.style ? { style: step.style } : {}),
        ...(step.mode ? { mode: step.mode } : {}),
        ...(step.amount !== undefined ? { amount: step.amount } : {}),
        ...(step.alters ? { alters: step.alters } : {}),
      })
    )
      return;
    const stage = stageFor(option);
    if (!stage) {
      send(option, rulesetDefaultTargets(option), payWith, step.style, step.mode);
      return;
    }
    if (heldForOnlyFoe(option, stage)) {
      send(option, option.targetIds, payWith, step.style, step.mode);
      return;
    }
    setStep({
      ...step,
      option,
      stage,
      ...(payWith ? { payWith } : {}),
      targets: view.window?.moment === "falls" ? option.targetIds.slice(0, option.targets.count) : [],
    });
  };
  const pick = (id: string) => {
    if (!step) return;
    const targets = rulesetPickTarget(step.option, step.targets, id);
    if (rulesetSendsOnPick(step.option) && targets.length === 1) {
      send(step.option, targets, step.payWith, step.style, step.mode);
      return;
    }
    setStep({ ...step, targets });
  };

  // Every step but the menu itself, drawn where the layout puts it: in place of the menu on the
  // stage's band, under the option's own row on the pane.
  const stepPanel = (() => {
    // Letting go of a held spell for a new one
    if (dropping) {
      const holding = view.combatants.find((one) => one.id === (view.window?.actorId ?? view.actorId))?.concentrating;
      return (
        <div className="gm-step">
          <p>
            {t("game.combat.ruleset.menu.dropConcentration", {
              label: rulesetOptionLabel(dropping, t),
              holding: holding ?? "",
            })}
          </p>
          <div className="gm-picks">
            <button
              ref={first}
              type="button"
              disabled={busy}
              onClick={() => take(dropping, false, false, true)}
              className={MAIN}
            >
              {t("game.combat.ruleset.menu.dropConcentrationYes", { label: rulesetOptionLabel(dropping, t) })}
            </button>
          </div>
        </div>
      );
    }

    // Casting it now, or storing it (1.524)
    if (step?.stage === "store") {
      const option = step.option;
      return (
        <div className="gm-step">
          <p id="ruleset-store-prompt">
            {t("game.combat.ruleset.store.prompt", { label: rulesetOptionLabel(option, t) })}
          </p>
          <div className="gm-picks" role="group" aria-labelledby="ruleset-store-prompt">
            <button ref={first} type="button" disabled={busy} onClick={() => take(option, true)} className={PICK}>
              {t("game.combat.ruleset.store.now")}
            </button>
            {(option.storesIn ?? []).map((place) => {
              const at = { holderId: place.holderId, ...(place.item !== undefined ? { item: place.item } : {}) };
              return (
                <button
                  key={`${place.holderId}:${place.item ?? "self"}`}
                  type="button"
                  disabled={busy}
                  onClick={() =>
                    option.payWith?.length
                      ? setStep({ stage: "pay", option, targets: [], storesIn: at })
                      : store(option, at)
                  }
                  className={PICK}
                >
                  {t("game.combat.ruleset.store.into", { count: place.room, place: place.label, room: place.room })}
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    // Which of a spell's variants (1.769): Magic Circle against fiends, or against undead
    if (step?.stage === "variant") {
      const ways = rulesetMenuVariants(view.options, step.option);
      // What each one spends, where any costs more than one (1.856): the row before said only its spell's.
      const priced = ways.some((way) => (way.price ?? 1) > 1);
      return (
        <div className="gm-step">
          <p id="ruleset-variant-prompt">
            {t("game.combat.ruleset.variant.prompt", {
              label: rulesetMenuVariantName(view.options, step.option, t) ?? rulesetOptionLabel(step.option, t),
            })}
          </p>
          <div className="gm-picks" role="group" aria-labelledby="ruleset-variant-prompt">
            {ways.map((way, index) => {
              const unaimable = rulesetOptionUnaimable(way);
              return (
                <RulesetActionButton
                  option={way}
                  budgetLabel={budgetLabel}
                  distance={distance}
                  ref={index === 0 ? first : undefined}
                  key={way.id}
                  type="button"
                  disabled={busy || unaimable}
                  title={unaimable ? t(rulesetUnaimableKey(way)) : undefined}
                  onClick={() => {
                    // Its own steps (a target, a slot) follow on from here, or it is sent as it is.
                    setStep(null);
                    take(way);
                  }}
                  className={PICK}
                >
                  {rulesetOptionLabel(way, t)}
                  {priced && <small>{rulesetOptionCostText(way, budgetLabel, t, distance)}</small>}
                </RulesetActionButton>
              );
            })}
          </div>
        </div>
      );
    }

    // The kinds its zone strikes (1.753)
    if (step?.stage === "kinds" && step.option.kindsOf?.length) {
      const option = step.option;
      // Exactly one where it wards off one thing (1.758): Wish's.
      const toggle = (id: string) =>
        setKindsPicked(
          kindsPicked.includes(id)
            ? kindsPicked.filter((one) => one !== id)
            : option.kindsOne
              ? [id]
              : [...kindsPicked, id],
        );
      return (
        <div className="gm-step">
          <p id="ruleset-kinds-prompt">
            {t(option.kindsOne ? "game.combat.ruleset.kinds.ward_prompt" : "game.combat.ruleset.kinds.prompt", {
              label: rulesetOptionLabel(option, t),
            })}
          </p>
          <div className="gm-picks" role="group" aria-labelledby="ruleset-kinds-prompt">
            {option.kindsOf!.map((kind, index) => {
              const picked = kindsPicked.includes(kind.id);
              return (
                <button
                  ref={index === 0 ? first : undefined}
                  key={kind.id}
                  type="button"
                  disabled={busy}
                  aria-pressed={picked}
                  onClick={() => toggle(kind.id)}
                  className={PICK}
                >
                  {kind.label}
                </button>
              );
            })}
          </div>
          <div className="gm-picks">
            <button
              type="button"
              disabled={busy || kindsPicked.length === 0}
              onClick={() => {
                nameKinds?.(option.id, kindsPicked);
                take(option, true, true);
              }}
              className={PICK}
            >
              {option.kindsOne
                ? t("game.combat.ruleset.kinds.ward_use")
                : t("game.combat.ruleset.kinds.use", { count: kindsPicked.length })}
            </button>
          </div>
        </div>
      );
    }

    // Making an attack in one of the ruleset's initiative styles
    const styles = step?.stage === "style" ? (step.option.styles ?? []) : [];
    if (step && styles.length > 0) {
      const option = step.option;
      return (
        <div className="gm-step">
          <p id="ruleset-style-prompt">
            {t("game.combat.ruleset.style.prompt", { label: rulesetOptionLabel(option, t) })}
          </p>
          <div className="gm-picks" role="group" aria-labelledby="ruleset-style-prompt">
            {styles.map((style, index) => {
              const forecast = rulesetStyleForecastText(style, t);
              return (
                <button
                  ref={index === 0 ? first : undefined}
                  key={style.id}
                  type="button"
                  disabled={busy}
                  onClick={() => afterStyle(option, style.id)}
                  className={PICK}
                >
                  <span>{style.label}</span>
                  {forecast && <small>{forecast}</small>}
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    // Using a weapon in one of its modes
    const modes = step?.stage === "mode" ? (step.option.modes ?? []) : [];
    if (step && modes.length > 0) {
      const option = step.option;
      const plain = rulesetOptionForecastText(option, t);
      // One that puts on one of several (1.448) has no "as it is": one of them is picked (Bestow Curse). Nor has
      // one whose damage type is named as it is used (1.753): Spirit Guardians is radiant or necrotic, never "Normal".
      const pickOnly = modes.every((mode) => mode.appliesPick !== undefined || mode.id.startsWith("damage-"));
      // A long list is searched, and the ones that hit hardest come first.
      const searchable = modes.length > RULESET_MODE_SEARCH_FROM;
      const query = modeQuery.trim().toLowerCase();
      const shown = (searchable && query ? modes.filter((mode) => mode.label.toLowerCase().includes(query)) : modes)
        .map((mode, index) => ({ mode, index }))
        .sort(
          (a, b) =>
            (b.mode.forecast?.averageDamage ?? 0) * (b.mode.forecast?.hitChance ?? 1) -
              (a.mode.forecast?.averageDamage ?? 0) * (a.mode.forecast?.hitChance ?? 1) || a.index - b.index,
        )
        .map(({ mode }) => mode);
      return (
        <div className="gm-step">
          <p id="ruleset-mode-prompt">
            {t("game.combat.ruleset.mode.prompt", { label: rulesetOptionLabel(option, t) })}
          </p>
          {searchable && (
            <SearchInput
              size="compact"
              value={modeQuery}
              onChange={setModeQuery}
              placeholder={t("game.combat.ruleset.mode.search")}
              label={t("game.combat.ruleset.mode.search")}
              resultCount={query ? shown.length : undefined}
            />
          )}
          <div
            className={cn("flex flex-wrap gap-2", searchable && "max-h-64 overflow-y-auto")}
            role="group"
            aria-labelledby="ruleset-mode-prompt"
          >
            {!pickOnly && (
              <button
                ref={first}
                type="button"
                disabled={busy}
                onClick={() => afterMode(option, step.style)}
                className={PICK}
              >
                <span>{t("game.combat.ruleset.mode.plain")}</span>
                {plain && <small>{plain}</small>}
              </button>
            )}
            {shown.map((mode, place) => {
              const forecast = rulesetModeText(option, mode, t);
              return (
                <button
                  key={mode.id}
                  ref={pickOnly && place === 0 ? first : undefined}
                  type="button"
                  disabled={busy}
                  onClick={() => afterMode(option, step.style, mode.id)}
                  className={PICK}
                >
                  <span>{mode.label}</span>
                  {forecast && <small>{forecast}</small>}
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    // Choosing what to use it with (1.253)
    if (step?.stage === "alter" && step.option.alters?.length) {
      const option = step.option;
      const offers = option.alters!;
      // Where nothing joins another, only one can be used at a time, so choosing it is the choice.
      const single = !option.alterNeeded && !offers.some((offer) => offer.joins);
      const toggle = (id: string) => {
        if (id === option.alterNeeded) return;
        if (single) {
          afterMode(option, step.style, step.mode, undefined, [id]);
          return;
        }
        const offer = offers.find((one) => one.id === id);
        if (altersPicked.includes(id)) {
          setAltersPicked(altersPicked.filter((one) => one !== id));
          return;
        }
        // Only one that does not join another (Empowered joins one).
        const kept = offer?.joins
          ? altersPicked
          : altersPicked.filter((one) => offers.find((entry) => entry.id === one)?.joins || one === option.alterNeeded);
        setAltersPicked(
          offer?.joins || !kept.some((one) => !offers.find((entry) => entry.id === one)?.joins) ? [...kept, id] : kept,
        );
      };
      return (
        <div className="gm-step">
          <p id="ruleset-alter-prompt">
            {t("game.combat.ruleset.alter.prompt", { label: rulesetOptionLabel(option, t) })}
          </p>
          <div className="gm-picks" role="group" aria-labelledby="ruleset-alter-prompt">
            {offers.map((offer, index) => {
              const picked = altersPicked.includes(offer.id);
              return (
                <button
                  ref={index === 0 ? first : undefined}
                  key={offer.id}
                  type="button"
                  disabled={busy || offer.id === option.alterNeeded}
                  aria-pressed={single ? undefined : picked}
                  onClick={() => toggle(offer.id)}
                  className={PICK}
                >
                  <span>{offer.label}</span>
                  {(offer.cost > 0 || offer.perLevel) && (
                    <small>
                      {t(offer.perLevel ? "game.combat.ruleset.alter.costPerLevel" : "game.combat.ruleset.alter.cost", {
                        count: offer.cost,
                      })}
                    </small>
                  )}
                  {/* How many of its user's side it spares (Sculpt Spells, Careful Spell). */}
                  {(offer.spares ?? 0) > 0 && (
                    <small>
                      {t(
                        offer.sparesByLevel
                          ? "game.combat.ruleset.alter.sparesByLevel"
                          : "game.combat.ruleset.alter.spares",
                        { count: offer.spares },
                      )}
                    </small>
                  )}
                </button>
              );
            })}
          </div>
          <div className="gm-picks">
            <button
              type="button"
              disabled={busy}
              onClick={() =>
                afterMode(option, step.style, step.mode, undefined, altersPicked.length ? altersPicked : null)
              }
              className={PICK}
            >
              {altersPicked.length && !single
                ? t("game.combat.ruleset.alter.use", { count: altersPicked.length })
                : t("game.combat.ruleset.alter.none")}
            </button>
          </div>
        </div>
      );
    }

    // Who of its user's side it spares (1.254): Careful Spell
    if (step?.stage === "spare" && step.spare) {
      const { ids, most } = step.spare;
      const toggle = (id: string) =>
        setSparesPicked(
          sparesPicked.includes(id)
            ? sparesPicked.filter((one) => one !== id)
            : sparesPicked.length < most
              ? [...sparesPicked, id]
              : sparesPicked,
        );
      return (
        <div className="gm-step">
          <p id="ruleset-spare-prompt">
            {t("game.combat.ruleset.spare.prompt", { label: rulesetOptionLabel(step.option, t), count: most })}
          </p>
          <div className="gm-picks" role="group" aria-labelledby="ruleset-spare-prompt">
            {ids.map((id, index) => {
              const picked = sparesPicked.includes(id);
              const combatant = view.combatants.find((one) => one.id === id);
              return (
                <button
                  ref={index === 0 ? first : undefined}
                  key={id}
                  type="button"
                  disabled={busy || (!picked && sparesPicked.length >= most)}
                  aria-pressed={picked}
                  onClick={() => toggle(id)}
                  className={PICK}
                >
                  <span>{combatant?.name ?? id}</span>
                </button>
              );
            })}
          </div>
          <div className="gm-picks">
            <button
              type="button"
              disabled={busy}
              onClick={() => {
                const picked = { ...step, spared: sparesPicked };
                if (!picksFirst(picked)) sendPicked(picked);
              }}
              className={MAIN}
            >
              {sparesPicked.length
                ? t("game.combat.ruleset.spare.confirm", { count: sparesPicked.length })
                : t("game.combat.ruleset.spare.none")}
            </button>
          </div>
        </div>
      );
    }

    // Who it gives disadvantage on their first save (1.255): Heightened Spell
    if (step?.stage === "heighten" && step.heighten) {
      return (
        <div className="gm-step">
          <p id="ruleset-heighten-prompt">
            {t("game.combat.ruleset.heighten.prompt", { label: rulesetOptionLabel(step.option, t) })}
          </p>
          <div className="gm-picks" role="group" aria-labelledby="ruleset-heighten-prompt">
            {step.heighten.ids.map((id, index) => {
              const combatant = view.combatants.find((one) => one.id === id);
              return (
                <button
                  ref={index === 0 ? first : undefined}
                  key={id}
                  type="button"
                  disabled={busy}
                  onClick={() => sendPicked(step, id)}
                  className={PICK}
                >
                  <span>{combatant?.name ?? id}</span>
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    // Choosing how much of it to spend (1.251)
    if (step?.stage === "amount" && step.option.amount) {
      const option = step.option;
      const max = option.amount!.max;
      const typed = Number(amountText);
      const valid = Number.isInteger(typed) && typed >= 1 && typed <= max;
      const chooseAmount = (amount: number | null) => {
        afterMode(option, step.style, step.mode, amount, step.alters ?? null);
      };
      return (
        <div className="gm-step">
          <label htmlFor="ruleset-amount-input">
            {t("game.combat.ruleset.amount.prompt", { label: rulesetOptionLabel(option, t), max })}
          </label>
          <div className="gm-picks">
            <input
              id="ruleset-amount-input"
              type="number"
              inputMode="numeric"
              min={1}
              max={max}
              step={1}
              value={amountText}
              disabled={busy}
              onChange={(event) => setAmountText(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && valid) chooseAmount(typed);
              }}
              className="gm-field w-20 tabular-nums"
            />
            <button
              ref={first}
              type="button"
              disabled={busy || !valid}
              onClick={() => chooseAmount(typed)}
              className={PICK}
            >
              {t("game.combat.ruleset.amount.spend", { count: valid ? typed : 0 })}
            </button>
            <button type="button" disabled={busy} onClick={() => chooseAmount(null)} className={PICK}>
              {t("game.combat.ruleset.amount.fill")}
            </button>
          </div>
        </div>
      );
    }

    // Paying for it out of another pool of the family
    const pools = step?.stage === "pay" ? (step.option.payWith ?? []) : [];
    if (step && pools.length > 0) {
      const option = step.option;
      return (
        <div className="gm-step">
          <p>{t("game.combat.ruleset.upcast.prompt", { label: rulesetOptionLabel(option, t) })}</p>
          <div className="gm-picks">
            {/* Its own pool is empty, so only a higher one pays for it now (1.171). */}
            {!option.upcastOnly && (
              <button ref={first} type="button" disabled={busy} onClick={() => paid(undefined)} className={PICK}>
                {rulesetUpcastOwnText(option, budgetLabel, t, distance)}
              </button>
            )}
            {pools.map((pool, index) => (
              <button
                key={pool}
                ref={option.upcastOnly && index === 0 ? first : undefined}
                type="button"
                disabled={busy}
                onClick={() => paid(pool)}
                className={PICK}
              >
                {/* More of the item's own charges (1.269). */}
                {pool.startsWith(RULESET_CHARGE_STEP_PREFIX)
                  ? t("game.combat.ruleset.upcast.charges", {
                      count: Number(pool.slice(RULESET_CHARGE_STEP_PREFIX.length)),
                    })
                  : rulesetItemSlotPayment(pool)
                    ? // Out of a worn item's charges, a charge a level (1.572).
                      t("game.combat.ruleset.upcast.itemSlot", {
                        pool:
                          option.payLabels?.[rulesetItemSlotPayment(pool)!.pool] ??
                          poolLabel(rulesetItemSlotPayment(pool)!.pool),
                      })
                    : rulesetUpcastPoolText(
                        option,
                        pool,
                        poolOf(pool)?.unit ?? poolOf(pool)?.label ?? option.payLabels?.[pool] ?? pool,
                        !!poolOf(pool)?.unit,
                        t,
                      )}
                {/* What the higher payment gets: Fireball's +1d6, Hold Person's other target. */}
                {rulesetPayGainText(option, pool, t, distance, step.alters) && (
                  <small>{rulesetPayGainText(option, pool, t, distance, step.alters)}</small>
                )}
              </button>
            ))}
          </div>
        </div>
      );
    }

    // Picking it on the board
    // The cells are the board's to draw and the board's to finish; this is the prompt and the way
    // out, in the place the option was chosen from, so a player who changed their mind is not
    // hunting for it on the grid.
    if (step?.stage === "move" || step?.stage === "aim") {
      const option = step.option;
      const lay = step.lay;
      const area = step.stage === "aim" ? option.area : undefined;
      const wall = area?.shape === "wall";
      const copies = area?.copies ?? 1;
      const placed = lay?.at ? 1 + (lay.also?.length ?? 0) : 0;
      const turning = step.stage === "aim" && rulesetAimTurning(option, lay);
      const sendLaid = () => {
        const laid = rulesetAimSoFar(lay);
        if (!laid) return;
        if (picksFirst({ ...step, targets: [], cell: laid })) return;
        closeStep();
        // Whom a layered wall spares (1.492), ticked below.
        const designates = option.designates && step.targets.length ? { designates: step.targets } : {};
        onChoose(
          option.id,
          [],
          step.payWith,
          { ...laid, ...designates },
          step.style,
          step.mode,
          step.amount,
          step.alters,
        );
      };
      // Who may go along on a teleport (1.276), or whom a layered wall spares (1.492), ticked here
      // while the board takes the cell.
      const carries = step.stage === "aim" ? (option.teleport?.carries ?? option.designates) : undefined;
      const prompt =
        step.stage === "move"
          ? option.id.startsWith(RULESET_SUMMON_MOVE_OPTION_PREFIX)
            ? "game.combat.ruleset.board.summonMovePrompt"
            : "game.combat.ruleset.board.movePrompt"
          : option.teleport
            ? option.teleport.cells.length === 0
              ? "game.combat.ruleset.board.teleportLeavePrompt"
              : "game.combat.ruleset.board.teleportPrompt"
            : turning
              ? "game.combat.ruleset.board.aimTurnPrompt"
              : wall && !lay?.ring
                ? "game.combat.ruleset.board.aimWallPrompt"
                : copies > 1
                  ? "game.combat.ruleset.board.aimCopiesPrompt"
                  : rulesetOptionHasAim(option)
                    ? "game.combat.ruleset.board.aimPrompt"
                    : "game.combat.ruleset.board.aimNobody";
      // On a touch screen there is no Enter or Escape to name: the same ask, worded for a tap.
      const touchWords =
        touch && step.stage === "move" && step.to
          ? "game.combat.ruleset.board.movePromptConfirm"
          : touch && TOUCH_PROMPTS.has(prompt)
            ? `${prompt}Touch`
            : prompt;
      return (
        <div className="gm-step">
          <p>{t(touchWords, { label: rulesetOptionLabel(option, t), name: actorName, count: copies, placed })}</p>
          {/* What the shape asks of whoever it catches, and what it does to them, while it is aimed. */}
          {area && option.saveAgainst && <p>{rulesetOptionForecastText(option, t)}</p>}
          {/* How a wall is laid (1.177) and how many copies are down (1.178): the board takes the cells. */}
          {carries && (
            <div className="gm-picks">
              {carries.ids.map((id) => {
                const along = step.targets.includes(id);
                const full = !along && step.targets.length >= carries.count;
                return (
                  <button
                    key={id}
                    type="button"
                    disabled={busy || full}
                    aria-pressed={along}
                    onClick={() =>
                      setStep({
                        ...step,
                        targets: along ? step.targets.filter((one) => one !== id) : [...step.targets, id],
                      })
                    }
                    className={PICK}
                  >
                    {t(
                      option.teleport
                        ? "game.combat.ruleset.board.teleportCarry"
                        : "game.combat.ruleset.board.designate",
                      { name: view.combatants.find((one) => one.id === id)?.name ?? id },
                    )}
                  </button>
                );
              })}
            </div>
          )}
          {/* Out of the fight altogether (1.279), with whoever is ticked to go along. */}
          {option.teleport?.leaves && step.stage === "aim" && (
            <div className="gm-picks">
              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  const along = step.targets;
                  closeStep();
                  onChoose(
                    option.id,
                    [],
                    step.payWith,
                    along.length ? { carries: along } : undefined,
                    step.style,
                    step.mode,
                    step.amount,
                    step.alters,
                  );
                }}
                className={PICK}
              >
                {t("game.combat.ruleset.board.teleportLeave")}
              </button>
            </div>
          )}
          {(wall || copies > 1) && (
            <div className="gm-picks">
              {wall && area?.ring !== undefined && !turning && (
                <button
                  type="button"
                  disabled={busy}
                  aria-pressed={!!lay?.ring}
                  onClick={() => setStep({ ...step, lay: { ...lay, ring: !lay?.ring } })}
                  className={PICK}
                >
                  {t("game.combat.ruleset.board.aimRing")}
                </button>
              )}
              {wall && area?.sided && (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => setStep({ ...step, lay: { ...lay, side: lay?.side === "near" ? "far" : "near" } })}
                  className={PICK}
                >
                  {t(
                    lay?.side === "near"
                      ? "game.combat.ruleset.board.aimSideNear"
                      : "game.combat.ruleset.board.aimSideFar",
                  )}
                </button>
              )}
              {turning && (
                <button type="button" disabled={busy} onClick={sendLaid} className={PICK}>
                  {t("game.combat.ruleset.board.aimAcross")}
                </button>
              )}
              {copies > 1 && placed > 0 && (
                <button type="button" disabled={busy} onClick={sendLaid} className={PICK}>
                  {t("game.combat.ruleset.board.aimCastNow", { count: placed })}
                </button>
              )}
            </div>
          )}
        </div>
      );
    }

    // Where its target is moved to (1.565): the board takes the cell, lifted as picked here
    if (step?.stage === "carry") {
      const option = step.option;
      const levels = option.movesTarget?.levels ?? 0;
      const rises = step.rises ?? 0;
      const name = view.combatants.find((one) => one.id === step.targets[0])?.name ?? "";
      return (
        <div className="gm-step">
          <p>{t("game.combat.ruleset.board.carryPrompt", { label: rulesetOptionLabel(option, t), name })}</p>
          {levels > 0 && (
            <div className="gm-picks" role="group" aria-label={t("game.combat.ruleset.board.carryLift")}>
              {Array.from({ length: levels + 1 }, (_, up) => (
                <button
                  key={up}
                  type="button"
                  disabled={busy}
                  aria-pressed={rises === up}
                  onClick={() => setStep({ ...step, rises: up })}
                  className={PICK}
                >
                  {t("game.combat.ruleset.board.carryLevels", { count: up })}
                </button>
              ))}
            </div>
          )}
          <div className="gm-picks">
            <button
              type="button"
              disabled={busy}
              onClick={() => {
                closeStep();
                onChoose(
                  option.id,
                  step.targets,
                  step.payWith,
                  undefined,
                  step.style,
                  step.mode,
                  step.amount,
                  step.alters,
                );
              }}
              className={PICK}
            >
              {t("game.combat.ruleset.board.carryStay", { name })}
            </button>
          </div>
        </div>
      );
    }

    // Pointing it at somebody
    if (step?.stage === "target" && rulesetOptionNeedsTargets(step.option)) {
      const option = step.option;
      const many = option.targets.count > 1;
      const targets = view.combatants.filter((combatant) => option.targetIds.includes(combatant.id));
      // The walls' sections it may strike instead (1.200), each by the first of its cells offered.
      const offered = new Set((option.walls ?? []).map((cell) => `${cell.x},${cell.y}`));
      const sections = (view.zones ?? []).flatMap((zone) =>
        (zone.sections ?? []).flatMap((section) => {
          const cell = section.cells.find((one) => offered.has(`${one.x},${one.y}`));
          return cell ? [{ wall: zone.label, health: section.health, max: section.max, cell }] : [];
        }),
      );
      return (
        <div className="gm-step">
          <p id="ruleset-target-prompt">
            {many
              ? t(
                  option.targets.repeat
                    ? "game.combat.ruleset.target.promptRepeat"
                    : "game.combat.ruleset.target.promptMany",
                  {
                    label: rulesetOptionLabel(option, t),
                    count: option.targets.count,
                  },
                )
              : t("game.combat.ruleset.target.prompt", { label: rulesetOptionLabel(option, t) })}
          </p>
          {/* Whom it cannot be pointed at now, and why: too far, no line, out of sight. */}
          {(option.beyond?.length ?? 0) > 0 && (
            <ul className="gm-muted">
              {option.beyond!.map((one) => (
                <li key={one.id}>
                  {rulesetBeyondText(
                    one,
                    view.combatants.find((combatant) => combatant.id === one.id)?.name ?? one.id,
                    distance,
                    t,
                  )}
                </li>
              ))}
            </ul>
          )}
          <div className="gm-picks" role="group" aria-labelledby="ruleset-target-prompt">
            {targets.map((combatant, index) => {
              const picked = step.targets.includes(combatant.id);
              const forecast = rulesetForecastAgainst(option, combatant.id, step.mode);
              // Picked more than once (1.305): eldritch blast's beams at one target.
              const times = step.targets.filter((id) => id === combatant.id).length;
              return (
                <button
                  ref={index === 0 ? first : undefined}
                  key={combatant.id}
                  type="button"
                  disabled={busy}
                  aria-pressed={many ? picked : undefined}
                  onClick={() => pick(combatant.id)}
                  className={PICK}
                >
                  <span>{combatant.name}</span>
                  <small>
                    {t("game.combat.ruleset.status.health", {
                      value: combatant.health.value,
                      max: combatant.health.max,
                    })}
                    {/* Its odds where the forecast below does not give them, and the chance it fails the save. */}
                    {!forecast &&
                      option.hitChances?.[combatant.id] !== undefined &&
                      ` · ${t("game.combat.ruleset.option.forecastHit", {
                        percent: Math.round(option.hitChances[combatant.id]! * 100),
                      })}`}
                    {option.saveChances?.[combatant.id] !== undefined &&
                      ` · ${t("game.combat.ruleset.option.forecastFailSave", {
                        percent: Math.round(option.saveChances[combatant.id]! * 100),
                      })}`}
                    {/* How far, on a board. */}
                    {option.distances?.[combatant.id] !== undefined &&
                      ` · ${t("game.combat.ruleset.target.distance", {
                        distance: rulesetRangeText(Math.round(option.distances[combatant.id]! * 10) / 10, distance, t),
                      })}`}
                  </small>
                  {/* Its odds against this one, as the server worked them out, so targets compare. */}
                  {forecast && <small>{rulesetOptionForecastText({ ...option, forecast }, t)}</small>}
                  {times > 1 && <small>{t("game.combat.ruleset.target.times", { count: times })}</small>}
                </button>
              );
            })}
            {/* What to end on a target, picked (1.427): Cleansing Touch's one spell. */}
            {!many &&
              targets.flatMap((combatant) =>
                (option.endsChoices?.[combatant.id] ?? []).map((choice) => (
                  <button
                    key={`${combatant.id}:${choice.condition}`}
                    type="button"
                    disabled={busy}
                    onClick={() => {
                      closeStep();
                      onChoose(
                        option.id,
                        [combatant.id],
                        step.payWith,
                        { ends: [choice.condition] },
                        step.style,
                        step.mode,
                        step.amount,
                        step.alters,
                      );
                    }}
                    className={PICK}
                  >
                    <span>
                      {t("game.combat.ruleset.target.endsChosen", { target: combatant.name, spell: choice.label })}
                    </span>
                  </button>
                )),
              )}
            {/* A lasting area to end instead (1.427): Dispel Magic on a wall. */}
            {(option.dispels ?? []).map((zone, index) => (
              <button
                ref={index === 0 && targets.length === 0 ? first : undefined}
                key={`${zone.casterId}:${zone.actionId}`}
                type="button"
                disabled={busy}
                onClick={() => {
                  closeStep();
                  onChoose(
                    option.id,
                    [],
                    step.payWith,
                    { dispel: { casterId: zone.casterId, actionId: zone.actionId } },
                    step.style,
                    step.mode,
                    step.amount,
                    step.alters,
                  );
                }}
                className={PICK}
              >
                <span>{t("game.combat.ruleset.target.dispel", { zone: zone.label })}</span>
              </button>
            ))}
            {/* A condition to cut away instead (1.531): a net. */}
            {(option.cuts ?? []).map((cut) => (
              <button
                key={`${cut.holderId}:${cut.condition}`}
                type="button"
                disabled={busy}
                onClick={() => {
                  closeStep();
                  onChoose(
                    option.id,
                    [],
                    step.payWith,
                    { cut: { holderId: cut.holderId, condition: cut.condition } },
                    step.style,
                    step.mode,
                    step.amount,
                    step.alters,
                  );
                }}
                className={PICK}
              >
                <span>
                  {t("game.combat.ruleset.target.cut", {
                    condition: cut.label,
                    target: view.combatants.find((one) => one.id === cut.holderId)?.name ?? cut.holderId,
                    left: cut.left,
                  })}
                </span>
              </button>
            ))}
            {sections.map((section, index) => (
              <button
                ref={index === 0 && targets.length === 0 ? first : undefined}
                key={`${section.cell.x},${section.cell.y}`}
                type="button"
                disabled={busy}
                onClick={() => {
                  closeStep();
                  onChoose(
                    option.id,
                    [],
                    step.payWith,
                    { wall: { x: section.cell.x, y: section.cell.y } },
                    step.style,
                    step.mode,
                    step.amount,
                    step.alters,
                  );
                }}
                className={PICK}
              >
                <span>{t("game.combat.ruleset.target.wall", { wall: section.wall })}</span>
                <small>{t("game.combat.ruleset.status.health", { value: section.health, max: section.max })}</small>
              </button>
            ))}
          </div>
          <div className="gm-picks">
            {many && (
              <button
                type="button"
                disabled={busy || step.targets.length === 0}
                onClick={() => send(option, step.targets, step.payWith, step.style, step.mode)}
                className={MAIN}
              >
                {t("game.combat.ruleset.target.useOn", { count: step.targets.length })}
              </button>
            )}
          </div>
        </div>
      );
    }

    return null;
  })();
  /** Picked from the bar or a window: a spell's ways first (1.769), else the option itself. */
  const open = (option: DirectedRulesetOption) =>
    rulesetMenuVariants(view.options, option).length > 1
      ? setStep({ stage: "variant", option, targets: [] })
      : take(option);

  // The bar: a button for each kind of thing the turn may do, a ruleset's own lists under their own names, and every
  // readied option together, so a caster's list is said once. A kind of one option is that option.
  const tabs: RulesetTab[] = [];
  const addTab = (id: string, kind: string, label: string, group?: RulesetTab["groups"][number]) => {
    const there = tabs.find((one) => one.id === id);
    if (there) {
      if (group) there.groups.push(group);
      return;
    }
    const tab: RulesetTab = {
      id,
      kind,
      label,
      groups: group ? [group] : [],
      has: (option) =>
        tab.groups.some((one) =>
          one.options.some((each) => rulesetMenuVariants(view.options, each).some((way) => way.id === option.id)),
        ),
    };
    tabs.push(tab);
  };
  const readied = new Map<string, DirectedRulesetOption[]>();
  let ending: DirectedRulesetOption | undefined;
  for (const group of view.window ? [] : rulesetMenuGroups(view.options)) {
    if (group.kind === "end-turn") {
      ending = group.options[0];
      continue;
    }
    for (const option of group.options)
      if (option.ready) readied.set(option.ready.optionId, [...(readied.get(option.ready.optionId) ?? []), option]);
    const now = group.options.filter((option) => !option.ready && !option.id.startsWith(RULESET_IDEA_ID));
    if (now.length === 0) continue;
    const own = group.labelValues?.tab;
    addTab(own ? `${group.kind}:${own}` : group.kind, group.kind, own ?? t(group.labelKey), {
      key: group.key,
      label: group.labelValues?.sub ?? t(group.labelKey, group.labelValues),
      // What has nobody to be pointed at comes last.
      options: [
        ...now.filter((option) => !rulesetOptionOutOfReach(option)),
        ...now.filter((option) => rulesetOptionOutOfReach(option)),
      ],
    });
  }
  for (const [id, moments] of readied)
    addTab("ready", "ready", t("game.combat.ruleset.screen.readyFold"), {
      key: `ready:${id}`,
      label: rulesetMenuReadyName(moments[0]!.ready!.label, id, t),
      options: moments,
      rowLabel: (option) =>
        t(
          option.ready!.on === "comes"
            ? "game.combat.ruleset.screen.readyWhenComes"
            : "game.combat.ruleset.screen.readyWhenActs",
        ),
    });
  // The Items button is always on the bar, grayed out while nothing carried can be used, so a player
  // knows where items are without carrying one first.
  if (!view.window && ending && !tabs.some((one) => one.kind === "item")) {
    const after = (kind: string) => RULESET_MENU_KINDS.indexOf(kind as never) > RULESET_MENU_KINDS.indexOf("item");
    const at = tabs.findIndex((one) => after(one.kind));
    addTab("item", "item", t("game.combat.ruleset.group.item"));
    if (at >= 0) tabs.splice(at, 0, tabs.pop()!);
  }
  const fighter = !view.window && onDraw && onAmmo ? rulesetInHandFighter(view) : undefined;
  if (fighter?.hands && (fighter.hands.carried.length > 0 || fighter.hands.ammo.some((one) => one.stacks.length > 1)))
    addTab(HANDS, HANDS, t("game.combat.ruleset.inHand.title"));
  // Somebody held helpless can only end the turn, and tries nothing else either.
  const able = (view.options ?? []).some((one) => one.kind !== "end-turn");
  const thinker = !view.window && ending && onIdea && able ? view.actorId : undefined;
  if (thinker) {
    // One already tried has no use left: it is no choice any more.
    const ideas = (view.options ?? []).filter(
      (one) => one.id.startsWith(RULESET_IDEA_ID) && !one.ready && one.left !== 0,
    );
    addTab(IDEA, IDEA, t("game.combat.ruleset.idea.tab"));
    if (ideas.length) tabs.at(-1)!.groups.push({ key: IDEA, label: t("game.combat.ruleset.idea.tab"), options: ideas });
  }
  for (const one of tabs) {
    const options = one.groups.flatMap((group) => group.options);
    if (options.length !== 1 || one.id === "ready" || one.id === IDEA) continue;
    one.only = options[0]!;
    one.label = rulesetMenuVariantName(view.options, one.only, t) ?? rulesetOptionLabel(one.only, t);
  }
  const openTab = (one: RulesetTab) => {
    if (!one.only && one.groups.length === 0 && one.id !== HANDS && one.id !== IDEA) return;
    closeStep();
    if (one.only && !rulesetMenuVariants(view.options, one.only).every((way) => rulesetOptionUnaimable(way))) {
      setTab(null);
      open(one.only);
    } else setTab(tab === one.id ? null : one.id);
  };
  const endTurn = () => {
    if (!ending || busy) return;
    closeStep();
    onChoose(ending.id, []);
  };

  const row = (option: DirectedRulesetOption, label?: string) => {
    const mark = option.budget && option.price !== 0 ? marks.find((one) => one.id === option.budget) : undefined;
    // What it spends besides its budget, which the pip already says.
    const cost = rulesetOptionCostText({ ...option, budget: undefined }, budgetLabel, t, distance);
    // An answer to a held hit says what it does to the defense the hit is checked against.
    const forecast = option.raisesDefense
      ? t(
          option.raisesDefense.misses
            ? "game.combat.ruleset.screen.defenseRaisedMiss"
            : "game.combat.ruleset.screen.defenseRaised",
          { defense: defenseLabel ?? "", from: view.window?.defense ?? "", to: option.raisesDefense.to },
        ).trim()
      : option.halvesTo !== undefined
        ? t("game.combat.ruleset.screen.harmHalved", { amount: option.halvesTo })
        : rulesetOptionForecastText(option, t);
    const reach = option.area
      ? t("game.combat.ruleset.screen.area", {
          size: rulesetDistanceText(option.area.size, distance, t),
          shape: t(`game.combat.ruleset.screen.shape.${option.area.shape}`, { defaultValue: option.area.shape }),
        })
      : option.range && option.range.normal > 0
        ? option.range.long
          ? `${rulesetRangeText(option.range.normal, distance, t)} / ${rulesetRangeText(option.range.long, distance, t)}`
          : rulesetRangeText(option.range.normal, distance, t)
        : "";
    const unaimable = rulesetMenuVariants(view.options, option).every((way) => rulesetOptionUnaimable(way));
    // Its nearest one it cannot reach, and why ("Nobody in reach" at 61 ft with a range of 60 said nothing of either).
    const nearest = [...(option.beyond ?? [])].sort((a, b) => (a.cells ?? Infinity) - (b.cells ?? Infinity))[0];
    const facts = [cost, reach, forecast].filter(Boolean).join(" · ");
    return (
      <li key={option.id}>
        <RulesetActionButton
          option={option}
          budgetLabel={budgetLabel}
          distance={distance}
          variants={rulesetMenuVariantName(view.options, option, t)}
          type="button"
          disabled={busy || unaimable}
          onClick={() => open(option)}
          className={PICK}
        >
          <ArtIcon ids={option.icons ?? []} className="h-5 w-5" />
          <span>
            {label ?? rulesetMenuVariantName(view.options, option, t) ?? rulesetOptionLabel(option, t)}
            {facts && <small>{facts}</small>}
            {option.id === RULESET_ABORT_OPTION && <small>{t("game.combat.ruleset.menu.abortHelp")}</small>}
            {option.cancelSave && (
              <small>
                {t("game.combat.ruleset.menu.cancelSave", { save: option.cancelSave.label, dc: option.cancelSave.dc })}
              </small>
            )}
            {unaimable && (
              <small>
                {nearest ? rulesetBeyondText(nearest, nameOf(nearest.id), distance, t) : t(rulesetUnaimableKey(option))}
              </small>
            )}
            {/* Whether it stops what is held (1.116): outright, on a check, or not at all. */}
            {option.counter && (
              <small
                className={option.counter.sure ? "is-good" : option.counter.dc !== undefined ? "is-low" : "is-bad"}
              >
                {option.counter.sure
                  ? t("game.combat.ruleset.menu.counterSure")
                  : option.counter.dc !== undefined
                    ? t("game.combat.ruleset.menu.counterCheck", {
                        modifier:
                          (option.counter.modifier ?? 0) >= 0
                            ? `+${option.counter.modifier ?? 0}`
                            : String(option.counter.modifier),
                        dc: option.counter.dc,
                      })
                    : t("game.combat.ruleset.menu.counterNever")}
              </small>
            )}
            {/* Breaks a command at a cost (1.644): a Geas. */}
            {option.defies && (
              <small className="is-bad">
                {t(option.defies.cells ? "game.combat.ruleset.menu.defiesCells" : "game.combat.ruleset.menu.defies")}
              </small>
            )}
          </span>
          {mark && <RulesetBudgetPip mark={mark} {...rulesetOptionPipProps(option, budgetLabel, t)} />}
        </RulesetActionButton>
      </li>
    );
  };

  const question = view.window && view.options ? view.window : undefined;
  const answers = question ? view.options!.filter((option) => option.kind !== "end-turn") : [];
  const shown = question || step || dropping ? undefined : tabs.find((one) => one.id === tab);
  const list = question ? (
    <>
      {answers.length > 0 && (
        <ul aria-label={t("game.combat.ruleset.screen.answers")}>{answers.map((one) => row(one))}</ul>
      )}
      <button type="button" disabled={busy} onClick={() => onChoose(RULESET_PASS_OPTION, [])} className="gm-button">
        {/* Letting a spend window go by keeps what was chosen and buys nothing more (1.382). */}
        {t(question.kind === "spend" ? "game.combat.ruleset.menu.spendDone" : "game.combat.ruleset.screen.letItGo")}
        <Key name="Esc" />
      </button>
    </>
  ) : shown?.id === HANDS ? (
    <RulesetInHand view={view} busy={busy} onDraw={onDraw!} onAmmo={onAmmo!} />
  ) : shown?.id === IDEA ? (
    <>
      <ul>{shown.groups.flatMap((group) => group.options).map((option) => row(option))}</ul>
      {shown.groups
        .flatMap((group) => group.options)
        .map(
          (option) =>
            option.tries && (
              <p key={option.id} className="gm-idea-does">
                {rulesetTriesText(option.tries, t)}
              </p>
            ),
        )}
      <RulesetIdea
        key={thinker}
        name={nameOf(thinker!)}
        busy={busy}
        has={shown.groups.length > 0}
        onIdea={(words) => onIdea!(thinker!, words)}
      />
    </>
  ) : (
    <>
      {shown?.groups.map((group) => (
        <section key={group.key} aria-label={group.label}>
          {shown.groups.length > 1 && <h4>{group.label}</h4>}
          <ul>{group.options.map((option) => row(option, group.rowLabel?.(option)))}</ul>
        </section>
      ))}
      {shown?.kind === "ability" && !!view.spentOut?.length && (
        <p className="gm-idea-does gm-muted" data-spent-out>
          {t("game.combat.ruleset.menu.spentOut", { names: view.spentOut.join(", ") })}
        </p>
      )}
    </>
  );
  const stepped = step?.option ?? dropping;
  // Nothing to press while a square is picked: the window is one line, out of the way of the board.
  const laying = step?.stage === "aim" ? step.option : undefined;
  const onlyBoard =
    step?.stage === "move" ||
    (!!laying &&
      !(laying.teleport?.carries ?? laying.designates) &&
      !laying.teleport?.leaves &&
      laying.area?.shape !== "wall" &&
      (laying.area?.copies ?? 1) <= 1);
  const back = stepped ? closeStep : shown ? () => setTab(null) : undefined;
  keys.current = {
    back,
    pass: question && !busy ? () => onChoose(RULESET_PASS_OPTION, []) : undefined,
    endTurn,
    tabs,
    openTab,
  };
  return (
    <>
      {(question || stepped || shown) && (
        <section
          className={cn("gm-window gm-list gm-fightmenu gm-rulewin", onlyBoard && "is-strip")}
          data-game-section={question ? "ruleset-reaction" : "ruleset-options"}
          data-toast-bottom-obstacle
          aria-label={
            question ? t("game.combat.ruleset.screen.mayAnswer", { name: nameOf(question.actorId) }) : undefined
          }
          aria-live={question ? "polite" : undefined}
        >
          <header>
            <h3>
              {stepped
                ? (rulesetMenuVariantName(view.options, stepped, t) ?? rulesetOptionLabel(stepped, t))
                : question
                  ? t("game.combat.ruleset.screen.mayAnswer", { name: nameOf(question.actorId) })
                  : shown?.label}
            </h3>
            {back && (
              <button type="button" className="gm-back" onClick={back}>
                {t("game.combat.ruleset.target.back")}
                <Key name="Esc" />
              </button>
            )}
          </header>
          {question && !stepped && (
            <RulesetQuestion view={view} marks={marks} prompt={rulesetWindowPrompt(view, defenseLabel, t)} />
          )}
          <div ref={root} tabIndex={-1} className="gm-rulewin__body">
            {stepPanel ?? list}
          </div>
        </section>
      )}
      <section className="gm-window gm-rulebar" data-game-section="ruleset-pane" data-toast-bottom-obstacle>
        <RulesetWho view={view} units={units} marks={marks} />
        {/* The party's place in the order is anybody's of them who has not acted (1.897). */}
        {!!view.slots?.length && view.options && !question && (
          <div className="gm-actions gm-ruleslots" role="group" aria-label={t("game.combat.ruleset.slot.title")}>
            {view.slots.map((id) => (
              <button
                key={id}
                type="button"
                className="gm-button"
                disabled={busy}
                onClick={() => {
                  closeStep();
                  onChoose(`${RULESET_SLOT_OPTION_PREFIX}${id}`, []);
                }}
              >
                <span>{t("game.combat.ruleset.slot.give", { name: nameOf(id) })}</span>
              </button>
            ))}
          </div>
        )}
        {view.options && !question ? (
          <ul className="gm-tiles" data-many={tabs.length > 5 || undefined}>
            {tabs.map((one, index) => {
              const only = one.only;
              const mark = only?.budget ? marks.find((each) => each.id === only.budget) : undefined;
              // How many are left to use, shoot or load: the rest is said when it is pointed at.
              const left = only
                ? rulesetOptionCostText(
                    { ...only, budget: undefined, cost: undefined, signature: undefined },
                    budgetLabel,
                    t,
                    distance,
                  )
                : "";
              const Icon = TILE_ICONS[one.kind] ?? Sparkles;
              // A tab with nothing behind it (Items with nothing usable) stays on the bar, grayed out.
              const empty = !only && one.groups.length === 0 && one.id !== HANDS && one.id !== IDEA;
              const props = {
                type: "button" as const,
                disabled: busy || empty,
                ...(empty ? { title: t("game.combat.ruleset.menu.noItems") } : {}),
                className: cn((shown?.id === one.id || (stepped && one.has(stepped))) && "is-on"),
                onClick: () => openTab(one),
              };
              const face = (
                <>
                  <Icon size={22} aria-hidden="true" />
                  <span>{one.label}</span>
                  {left && <small>{left}</small>}
                  {index < 9 && <Key name={index + 1} />}
                  {mark && <RulesetBudgetPip mark={mark} size="sm" {...rulesetOptionPipProps(only!, budgetLabel, t)} />}
                </>
              );
              return (
                <li key={one.id}>
                  {only ? (
                    <RulesetActionButton
                      tile
                      option={only}
                      budgetLabel={budgetLabel}
                      distance={distance}
                      variants={rulesetMenuVariantName(view.options, only, t)}
                      {...props}
                    >
                      {face}
                    </RulesetActionButton>
                  ) : (
                    <button aria-expanded={shown?.id === one.id} {...props}>
                      {face}
                    </button>
                  )}
                </li>
              );
            })}
            {ending && (
              <li className="is-end">
                <button type="button" disabled={busy} onClick={endTurn}>
                  <Hourglass size={22} aria-hidden="true" />
                  <span>
                    {t(
                      view.declaring ? "game.combat.ruleset.menu.finishDeclaring" : "game.combat.ruleset.menu.endTurn",
                    )}
                  </span>
                  <Key name="Space" />
                </button>
              </li>
            )}
          </ul>
        ) : (
          <p role="status" className="gm-muted">
            {actorName
              ? lost
                ? t("game.combat.ruleset.screen.outOfControl", { name: actorName, condition: lost })
                : t("game.combat.ruleset.screen.takingTurn", { name: actorName })
              : t("game.combat.ruleset.menu.waitingAnybody")}
          </p>
        )}
      </section>
    </>
  );
}
