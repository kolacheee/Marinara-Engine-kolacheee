// The inventory's "Starting gear": a ruleset's gear a character may take into their bag at the start
// (Capability API 1.78). Never given on its own: the player picks a gear, an option for each of its
// choices and an item from each list, and takes it. Gear the character's sheet fits is listed first;
// a strict builder step (1.109) keeps other gear for free edit.
//
// What the gear adds is worked out by the shared resolver the server also uses, so what is shown is
// what is added; the server checks it all again.
import { useMemo, useRef, useState } from "react";
import { useTranslation as useUiTranslation } from "react-i18next";
import {
  gameInventoryBagKey,
  gameInventoryBearerStatus,
  gameInventoryWeightText,
  resolveRulesetStartingGear,
  rulesetBuilderStartingGearOptions,
  rulesetStartingGearFits,
  rulesetStartingGearKind,
  rulesetStartingGearTakenBy,
  type GameInventoryStack,
  type RulesetBuilderStep,
  type RulesetDefinition,
  type RulesetItemBook,
  type RulesetItemBookSheets,
  type RulesetLayerOptions,
  type RulesetStartingGear,
  type RulesetStartingGearSelection,
} from "@marinara-engine/shared";
import { Modal } from "../ui/Modal";
import { StartingGearChoices } from "../rulesets/StartingGearChoices";
import { GAME_DIALOG_CLASS } from "../../lib/chat-widget-colors";
import type { InventoryBag } from "./GameInventory";
import { Checkbox } from "../ui/Checkbox";
import { Select } from "../ui/Select";

const inputClass =
  "w-full min-w-0 rounded-lg border border-[var(--border)] bg-[var(--input)] px-2 py-1 text-xs text-[var(--foreground)]";
const labelClass = "text-[0.6875rem] font-medium text-[var(--muted-foreground)]";
const chipClass =
  "rounded-full border border-[var(--border)] px-1.5 py-0.5 text-[0.625rem] text-[var(--muted-foreground)]";

/** The gear each bag has taken, by bag key ("" for the player's own). */
export type StartingGearTaken = Record<string, string[]>;

export function StartingGearPicker({
  open,
  onClose,
  definition,
  layerOptions,
  book,
  bags,
  holder: initialHolder,
  stacks,
  sheets,
  taken,
  onTake,
}: {
  open: boolean;
  onClose: () => void;
  definition: RulesetDefinition;
  /** The game's layers, which may take items and coins out of the gear, as they do on the server. */
  layerOptions?: RulesetLayerOptions | null;
  book: RulesetItemBook;
  /** Whose bags gear may go into, the player's first: the party members with a card. */
  bags: readonly InventoryBag[];
  /** The bag the inventory has open: absent for the player's. */
  holder?: string;
  /** Every stack, for what each bag already weighs. */
  stacks: readonly GameInventoryStack[];
  /** Each character's sheet, for which gear their sheet fits. */
  sheets?: RulesetItemBookSheets;
  taken: StartingGearTaken;
  /** Resolves to whether the gear went into the bag. */
  onTake: (
    holder: string | undefined,
    selection: RulesetStartingGearSelection,
    again: boolean,
    pastLimit?: boolean,
  ) => Promise<boolean>;
}) {
  const { t } = useUiTranslation();
  const [freeEdit, setFreeEdit] = useState(false);
  const step = definition.sheet.builder?.steps.find(
    (each): each is Extract<RulesetBuilderStep, { kind: "startingGear" }> =>
      each.kind === "startingGear" && !!each.strict,
  );
  const [holder, setHolder] = useState<string | undefined>(initialHolder);
  const bagKey = gameInventoryBagKey(holder);
  const who = bags.find((bag) => gameInventoryBagKey(bag.holder) === bagKey)?.name ?? bags[0]?.name ?? "";
  const build =
    holder === undefined
      ? sheets?.player
      : sheets?.members?.find((member) => gameInventoryBagKey(member.name) === bagKey)?.build;
  const gear = useMemo(
    () =>
      step
        ? rulesetBuilderStartingGearOptions(definition, step, build, freeEdit)
        : (definition.items?.startingGear ?? []),
    [build, definition, freeEdit, step],
  );
  const fits = useMemo(
    () => new Set(gear.filter((each) => rulesetStartingGearFits(definition, each, build)).map((each) => each.id)),
    [build, definition, gear],
  );
  const takenHere = rulesetStartingGearTakenBy(taken, bagKey);

  const [gearId, setGearId] = useState<string | null>(null);
  const [choices, setChoices] = useState<number[]>([]);
  const [picks, setPicks] = useState<Record<string, string>>({});
  const [again, setAgain] = useState(false);
  const [pending, setPending] = useState(false);
  const [pickCleared, setPickCleared] = useState(false);
  const chosen = gear.find((each) => each.id === gearId);
  // A sheet changed behind the picker, or free edit ended: discard the whole stale selection before
  // it can be taken, so returning to that class never restores a pick the player was told was gone.
  if (step && !freeEdit && gearId !== null && !chosen) {
    setGearId(null);
    setChoices([]);
    setPicks({});
    setAgain(false);
    setPickCleared(true);
  }
  const chooseGear = (next: RulesetStartingGear) => {
    setPickCleared(false);
    setGearId(next.id);
    setChoices(next.choices.map(() => -1));
    setPicks({});
    setAgain(false);
  };
  // The gear this bag took of the chosen one's kind, which taking this as well needs the word for.
  const replaces = chosen
    ? takenHere.find((id) => rulesetStartingGearKind(definition, id) === rulesetStartingGearKind(definition, chosen.id))
    : undefined;
  const replacedLabel = replaces ? (gear.find((each) => each.id === replaces)?.label ?? replaces) : undefined;

  const selection: RulesetStartingGearSelection | null = chosen ? { gear: chosen.id, choices, picks } : null;
  const resolved = useMemo(
    () =>
      selection
        ? resolveRulesetStartingGear(
            definition,
            book,
            selection,
            layerOptions,
            step ? { step, build, freeEdit } : undefined,
            { build },
          )
        : null,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [book, definition, layerOptions, gearId, choices, picks, step, build, freeEdit],
  );
  // What the gear weighs against what this bag's bearer can still carry, where the ruleset says.
  const status = useMemo(() => gameInventoryBearerStatus(stacks, holder, book), [book, holder, stacks]);
  const weight =
    resolved?.ok === true
      ? resolved.adds.reduce(
          (total, add) => total + (add.item ? (book.itemOf(add.item)?.weight ?? 0) : 0) * add.count,
          0,
        )
      : 0;
  const room = status.limit !== undefined ? status.limit - status.load : undefined;
  // What they can add before the load slows them: the inventory counts against this number, not against the most they
  // can lift, and the two did not agree on screen (Sonnet D&D playtest, 2026-12-27).
  const ease = status.encumberedAbove !== undefined ? status.encumberedAbove - status.load : undefined;
  // In what the ruleset counts weights in (1.791).
  const weightText = (value: number) => gameInventoryWeightText(value, book.weightUnit);
  const tooHeavy = room !== undefined && weight > room + 1e-9;
  // With Free edit on, gear past what the bearer can carry still goes in, and they are over their limit.
  const canTake = resolved?.ok === true && (!tooHeavy || freeEdit) && (!replaces || again) && !pending;

  // Gear this sheet fits, gear for anyone (it names nobody), and gear for another kind of character.
  const fitting = gear.filter((each) => fits.has(each.id));
  const anyone = gear.filter((each) => !each.fits);
  const others = gear.filter((each) => each.fits && !fits.has(each.id));
  const renderGear = (each: RulesetStartingGear) => (
    <label
      key={each.id}
      className="flex items-start gap-2 rounded-lg border border-[var(--border)] bg-[var(--card)] p-2"
    >
      <input
        type="radio"
        name="starting-gear"
        checked={gearId === each.id}
        onChange={() => chooseGear(each)}
        className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--primary)]"
      />
      <span className="min-w-0 flex-1 space-y-1">
        <span className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-medium text-[var(--foreground)]">{each.label}</span>
          {takenHere.includes(each.id) && <span className={chipClass}>{t("game.ruleset.startingGear.takenChip")}</span>}
        </span>
        {each.summary && <span className="block text-[0.6875rem] text-[var(--muted-foreground)]">{each.summary}</span>}
      </span>
    </label>
  );

  // Gear for any character follows the gear this sheet fits; with none that fits, it follows the rest.
  const anyoneSection = anyone.length > 0 && (
    <fieldset className="space-y-1.5">
      <legend className={labelClass}>
        {fitting.length > 0 || others.length > 0
          ? t("game.ruleset.startingGear.anyone")
          : t("game.ruleset.startingGear.all")}
      </legend>
      {anyone.map(renderGear)}
    </fieldset>
  );

  // The bag picker takes the first focus when there is a choice of bag, as the native select did.
  const firstRef = useRef<HTMLButtonElement>(null);
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={t("game.ruleset.startingGear.title")}
      width="max-w-2xl"
      mobileFullscreen
      panelClassName={GAME_DIALOG_CLASS}
      contentClassName="flex flex-col"
      {...(bags.length > 1 ? { initialFocusRef: firstRef } : {})}
    >
      <div className="flex min-h-0 flex-1 flex-col gap-3">
        <p className="text-[0.6875rem] text-[var(--muted-foreground)]">{t("game.ruleset.startingGear.intro")}</p>
        {step && (
          <label className="flex items-center gap-2 text-xs text-[var(--foreground)]">
            <Checkbox checked={freeEdit} onChange={(event) => setFreeEdit(event.target.checked)} />
            {t("ui.rulesets.builder.freeEditGear")}
          </label>
        )}
        {pickCleared && (
          <p role="status" className="text-xs text-[var(--muted-foreground)]">
            {t("ui.rulesets.builder.pickCleared")}
          </p>
        )}
        {step && !freeEdit && gear.length === 0 && (
          <p className="text-xs text-[var(--muted-foreground)]">{t("ui.rulesets.builder.noOptions")}</p>
        )}
        {bags.length > 1 && (
          <div className="flex max-w-xs flex-col gap-1">
            <span className={labelClass}>{t("game.ruleset.startingGear.for")}</span>
            <Select
              label={t("game.ruleset.startingGear.for")}
              buttonRef={firstRef}
              value={bagKey}
              onChange={(value) => {
                const next = bags.find((bag) => gameInventoryBagKey(bag.holder) === value);
                setHolder(next?.holder);
                setAgain(false);
              }}
              className={inputClass}
              options={bags.map((bag) => ({ value: gameInventoryBagKey(bag.holder), label: bag.name }))}
            />
          </div>
        )}

        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto">
          {fitting.length > 0 && (
            <fieldset className="space-y-1.5">
              <legend className={labelClass}>{t("game.ruleset.startingGear.fits", { who })}</legend>
              {fitting.map(renderGear)}
            </fieldset>
          )}
          {fitting.length > 0 && anyoneSection}
          {others.length > 0 && (
            <fieldset className="space-y-1.5">
              <legend className={labelClass}>
                {fitting.length > 0 ? t("game.ruleset.startingGear.other") : t("game.ruleset.startingGear.all")}
              </legend>
              {fitting.length > 0 && (
                <p className="text-[0.6875rem] text-[var(--muted-foreground)]">
                  {t("game.ruleset.startingGear.otherHint")}
                </p>
              )}
              {others.map(renderGear)}
            </fieldset>
          )}
          {fitting.length === 0 && anyoneSection}

          {chosen && (
            <div className="space-y-3 rounded-lg border border-[var(--border)] p-2">
              <StartingGearChoices
                definition={definition}
                layerOptions={layerOptions}
                book={book}
                gear={chosen}
                build={build}
                choices={choices}
                picks={picks}
                onChange={(next) => {
                  setChoices(next.choices);
                  setPicks(next.picks);
                }}
              />
              {resolved?.ok === false && resolved.reason === "empty" && (
                <p className="text-[0.6875rem] text-[var(--destructive)]">{t("game.ruleset.startingGear.empty")}</p>
              )}
              {resolved?.ok === true && resolved.dropped.length > 0 && (
                <p className="text-[0.6875rem] text-[var(--muted-foreground)]">
                  {t("game.ruleset.startingGear.dropped", { items: resolved.dropped.join(", ") })}
                </p>
              )}
              {resolved?.ok === true && room === undefined && book.bearer && weight > 0 && (
                <p className="text-[0.6875rem] text-[var(--muted-foreground)]">
                  {t("game.ruleset.startingGear.weighs", { weight: weightText(weight) })}
                </p>
              )}
              {room !== undefined && resolved?.ok === true && (
                <p
                  className={`text-[0.6875rem] ${tooHeavy ? "text-[var(--destructive)]" : "text-[var(--muted-foreground)]"}`}
                >
                  {t(
                    tooHeavy
                      ? freeEdit
                        ? "game.ruleset.startingGear.tooHeavyFree"
                        : "game.ruleset.startingGear.tooHeavy"
                      : ease === undefined
                        ? "game.ruleset.startingGear.weight"
                        : weight > ease + 1e-9
                          ? "game.ruleset.startingGear.weightEncumbers"
                          : "game.ruleset.startingGear.weightBefore",
                    {
                      who,
                      weight: weightText(weight),
                      room: weightText(Math.max(0, tooHeavy || ease === undefined ? room : ease)),
                    },
                  )}
                </p>
              )}
              {replacedLabel && (
                <label className="flex items-start gap-2 text-[0.6875rem] text-[var(--foreground)]">
                  <Checkbox
                    checked={again}
                    onChange={(event) => setAgain(event.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--primary)]"
                  />
                  <span>{t("game.ruleset.startingGear.again", { who, gear: replacedLabel })}</span>
                </label>
              )}
            </div>
          )}
        </div>

        <div className="flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-[var(--border)] pt-2">
          <button type="button" onClick={onClose} className="mari-chrome-control mari-chrome-control--small text-xs">
            {t("game.ruleset.catalog.cancel")}
          </button>
          <button
            type="button"
            disabled={!canTake || !selection}
            onClick={async () => {
              if (!selection) return;
              setPending(true);
              try {
                if (await onTake(holder, selection, again, tooHeavy && freeEdit)) onClose();
              } finally {
                setPending(false);
              }
            }}
            className="mari-chrome-control mari-chrome-control--primary mari-chrome-control--small text-xs"
          >
            {t("game.ruleset.startingGear.take", { gear: chosen?.label ?? "" })}
          </button>
        </div>
      </div>
    </Modal>
  );
}
