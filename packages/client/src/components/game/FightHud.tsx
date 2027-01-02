import { inForm, withWeapon } from "../../lib/drawn-as";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { X, type LucideIcon } from "lucide-react";
import { artPortraitFor, type Combatant, type CreatureArtFor } from "@marinara-engine/shared";
import { useOverlayFocus } from "../../hooks/use-overlay-focus";
import { useBackDismiss } from "../../hooks/use-back-dismiss";
import { useSettingWords } from "../../hooks/use-setting-words";
import { defaultPartySpriteArt } from "../../lib/party-sprite-member";
import { takesLetterKeys } from "../../lib/keyboard-shortcuts";
import { isAnyLayerOpen } from "../../lib/layer-stack";
import { foeWords } from "../../lib/told-look";
import { cn } from "../../lib/utils";
import { useGameMenuStore } from "../../stores/game-menu.store";
import { ArtIcon } from "./ArtIcon";
import { CreatureArtPicture, foeFigure, useCreaturePacks } from "./CreatureArt";
import { avatarInitial } from "../../lib/avatar-initial";
import { Bar, Key } from "./menu/parts";
import "../../styles/game-fight.css";
import { FoeFigure, PartyFigure } from "./menu/PartyFigure";
import { useFoeTelling, usePartySpriteArt, usePartySpriteKit, useReserveSheet } from "./PartySpriteArt";
import { resolveSpriteKind } from "./sprite-kind";
import { TokenPicture } from "./TokenPicture";

// The windows of a fight (mockups "Classic", "Tactical", "Ruleset", approved 2026-12-23): who acts next, the commands,
// the party, and what a blow at somebody would do. The fight itself is drawn behind them.

/** A fight's keys sleep while something is typed in, or the menu or a window is over it. */
export function fightTakesKey(event: KeyboardEvent): boolean {
  if (event.defaultPrevented || event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return false;
  if (useGameMenuStore.getState().page || isAnyLayerOpen() || takesLetterKeys(event.target)) return false;
  if (document.querySelector(".gm-fightwindow")) return false; // also once the focus has left it
  return !(event.target instanceof Element && event.target.closest("[role='dialog'], [data-chat-floating-panel]"));
}

/** Somebody's picture: their own, else the figure they stand there as, else their first letter. `creature`: which
 *  creature of the ruleset's a foe is. */
export function FightPortrait({
  combatant,
  seat,
  creature,
}: {
  combatant: Combatant;
  seat?: number;
  creature?: Pick<CreatureArtFor, "creature" | "rulesetId">;
}) {
  const packs = useCreaturePacks();
  const art = usePartySpriteArt();
  const telling = useFoeTelling();
  const reserveSheet = useReserveSheet();
  const kit = usePartySpriteKit();
  const sprite = resolveSpriteKind(combatant.sprite);
  // Somebody of the story at the party's side has no card and no seat: they are drawn from what is told of them too.
  const foe =
    (combatant.side === "enemy" || (seat === undefined && !!foeWords(combatant.sprite))) && sprite.kind !== "url";
  const figure =
    foe &&
    foeFigure(
      packs,
      kit,
      { ...creature, name: combatant.name, emoji: combatant.sprite, kind: combatant.foeKind },
      "",
      combatant.id,
    );
  const letter = <span aria-hidden="true">{avatarInitial(combatant.name)}</span>;
  const plain =
    // A creature of the player's own pack may have no 3D body: its drawn image stands in.
    figure ? (
      <CreatureArtPicture pack={figure.pack} creature={figure.creature} />
    ) : sprite.kind === "emoji" ? (
      <span aria-hidden="true">{sprite.value}</span>
    ) : (
      <ArtIcon
        kind="portraits"
        ids={[artPortraitFor(combatant.name)]}
        label=""
        className="h-full w-full object-cover"
        fallback={letter}
      />
    );
  const sheet =
    seat === undefined || sprite.kind === "url" || kit === undefined
      ? null
      : (art(combatant.id, combatant.name, true)?.pack.sheets[0]?.png ??
        reserveSheet(combatant.name) ??
        defaultPartySpriteArt(kit, seat, import.meta.env.BASE_URL, combatant.name).pack.sheets[0]?.png);
  return (
    <span className={cn("gm-portrait", combatant.side === "enemy" ? "is-foe" : "is-ally")} title={combatant.name}>
      {sprite.kind === "url" ? (
        <TokenPicture src={sprite.value} alt="" className="h-full w-full object-cover" fallback={letter} />
      ) : sheet ? (
        <PartyFigure key={sheet} sheet={sheet} view="token" fallback={letter} />
      ) : foe ? (
        <FoeFigure
          key={`${combatant.name}|${combatant.drawnAs ?? ""}|${combatant.wields ?? ""}`}
          who={
            inForm(combatant, kit) ?? {
              id: combatant.id,
              name: combatant.name,
              kit,
              creature: (figure && figure.creature.id) || null,
              size: (figure && figure.creature.size) || null,
              pictureless: true,
              ...withWeapon(telling(combatant.name, foeWords(combatant.sprite)), combatant.wields),
            }
          }
          fallback={plain}
        />
      ) : (
        plain
      )}
    </span>
  );
}

/** Who acts next, first to last. */
export function FightOrder({
  order,
  party,
  label,
}: {
  order: Combatant[];
  party: readonly Combatant[];
  label?: string;
}) {
  const { t } = useTranslation();
  if (order.length < 2) return null;
  return (
    <div className="gm-order" data-game-section="combat-turn-order">
      <b>{t("game.fight.next")}</b>
      <ol aria-label={label}>
        {order.map((one, index) => {
          const seat = party.findIndex((member) => member.id === one.id);
          return (
            <li key={`${one.id}-${index}`} aria-label={one.name}>
              <FightPortrait combatant={one} seat={seat < 0 ? undefined : seat} />
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export interface FightCommand {
  id: string;
  label: string;
  /** Over the label on a phone, where the first window of a turn is a grid of buttons. */
  icon?: LucideIcon;
  /** Beside the label: how many are ready, what it costs. */
  note?: ReactNode;
  /** Under the label: what it does, or why it can't be used. */
  detail?: ReactNode;
  disabled?: boolean;
  /** The key shown, where it isn't the row's number. */
  cap?: string;
  /** The large button of the first window on a phone. */
  main?: boolean;
  /** Takes the whole row where the others stand side by side. */
  wide?: boolean;
  onPick: () => void;
}

/**
 * The command window. Arrows (or W and S, Q and E) move through it, a number picks a row at once, Enter picks the
 * marked one, Escape goes back. It keeps no focus of its own, so the keys work wherever the player last clicked.
 */
export function FightMenu({
  title,
  note,
  commands,
  empty,
  at,
  onAt,
  onBack,
  root,
  skip,
  children,
}: {
  title: string;
  note?: ReactNode;
  commands: FightCommand[];
  /** Said when there is nothing to pick. */
  empty?: string;
  /** Which row is marked, where whoever shows this marks it too (a target on the stage). */
  at?: string | null;
  onAt?: (id: string) => void;
  onBack?: () => void;
  /** The first window of a turn: on a phone its rows are large buttons. */
  root?: boolean;
  /** Keys that belong to what is behind the window (a board's arrows). */
  skip?: RegExp;
  children?: ReactNode;
}) {
  const { t } = useTranslation();
  const [own, setOwn] = useState<string | null>(null);
  const list = useRef<HTMLUListElement>(null);
  const ready = commands.filter((one) => !one.disabled);
  const marked = ready.find((one) => one.id === (at ?? own)) ?? ready[0];
  const mark = (id: string) => (onAt ? onAt(id) : setOwn(id));
  const now = useRef({ commands, ready, marked, mark, onBack, skip });
  now.current = { commands, ready, marked, mark, onBack, skip };
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!fightTakesKey(event)) return;
      const { commands, ready, marked, mark, onBack, skip } = now.current;
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      if (skip?.test(key)) return;
      const take = (run: () => void) => {
        event.preventDefault();
        run();
      };
      const step = /^(ArrowDown|ArrowRight|s|e)$/.test(key) ? 1 : /^(ArrowUp|ArrowLeft|w|q)$/.test(key) ? -1 : 0;
      if (step && ready.length) {
        const to = ready[(Math.max(0, ready.indexOf(marked!)) + step + ready.length) % ready.length]!;
        return take(() => {
          mark(to.id);
          // Focus that is on one of the buttons goes along, so Enter picks the marked one.
          if (list.current?.contains(document.activeElement))
            list.current.querySelectorAll("button")[commands.indexOf(to)]?.focus();
        });
      }
      if (/^[1-9]$/.test(key)) {
        const one = commands[Number(key) - 1];
        if (one && !one.disabled) take(one.onPick);
        return;
      }
      if (key === "Escape" || key === "Backspace")
        return take(() => (onBack ? onBack() : useGameMenuStore.getState().open("main")));
      if ((key === "Enter" || key === " ") && marked) {
        // a button reached with Tab keeps Enter for itself
        if (event.target instanceof Element && event.target.closest("button, a, summary, [role='button']")) return;
        take(marked.onPick);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
  useEffect(() => {
    list.current?.querySelector(".is-on")?.scrollIntoView({ block: "nearest" });
  }, [marked?.id]);
  return (
    <section
      tabIndex={-1}
      className={cn("gm-window gm-list gm-fightmenu", root && "is-root")}
      data-toast-bottom-obstacle
      data-game-section="combat-actions"
    >
      <header>
        <h3>{title}</h3>
        {note ? <small>{note}</small> : null}
        {onBack ? (
          <button type="button" className="gm-back" onClick={onBack}>
            {t("game.menu.back")}
            <Key name="Esc" />
          </button>
        ) : null}
      </header>
      {root ? null : children}
      {commands.length ? (
        <ul ref={list}>
          {commands.map((one, index) => (
            <li key={one.id} className={cn(one.main && "is-main", one.wide && "is-wide")}>
              <button
                type="button"
                disabled={one.disabled}
                className={cn(one === marked && "is-on")}
                // A window that opens under a resting mouse marks nothing: only a mouse that moves does.
                onPointerMove={(event) =>
                  event.pointerType === "mouse" &&
                  (event.movementX || event.movementY) &&
                  !one.disabled &&
                  one !== marked &&
                  mark(one.id)
                }
                onFocus={() => mark(one.id)}
                onClick={one.onPick}
              >
                {one.icon && root ? <one.icon size={20} aria-hidden="true" /> : null}
                <span>
                  {one.label}
                  {one.detail ? <small>{one.detail}</small> : null}
                </span>
                {one.note ? <em>{one.note}</em> : null}
                {one.cap || index < 9 ? <Key name={one.cap ?? index + 1} /> : null}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="gm-muted">{empty}</p>
      )}
      {root ? children : null}
    </section>
  );
}

/** What is on somebody: a short word each, with its turns. */
export function FightStatuses({ combatant }: { combatant: Combatant }) {
  const { t } = useTranslation();
  // What a foe was told to be, before the Engine has made a fighter of it, is no sheet yet.
  const m = combatant.marinara?.statuses ? combatant.marinara : undefined;
  const words = m
    ? [
        ...m.statuses.map((one) => ({
          text: `${t(`game.combat.marinara.status.${one.status}`)} ${one.turns}`,
          bad: true,
        })),
        ...m.mods.map((one) => ({
          text: `${t(`game.combat.marinara.stat.${one.stat}`, { defaultValue: one.stat })} ${one.pct > 0 ? "+" : ""}${Math.round(one.pct * 100)}%`,
          bad: one.pct < 0,
        })),
        ...(["defending", "charging", "covering", "hidden", "enraged", "yielded"] as const).flatMap((flag) =>
          m[flag] ? [{ text: t(`game.combat.marinara.${flag}`), bad: false }] : [],
        ),
      ]
    : (combatant.statusEffects ?? []).map((one) => ({ text: `${one.name} ${one.turnsLeft}`, bad: one.modifier <= 0 }));
  if (combatant.elementAura) words.push({ text: combatant.elementAura.element, bad: false });
  if (!words.length) return null;
  return (
    <span className="gm-statuses">
      {words.map((one, index) => (
        <span key={`${one.text}-${index}`} className={cn(one.bad && "is-bad")}>
          {one.text}
        </span>
      ))}
    </span>
  );
}

/** The party: everybody's HP, MP and stamina, whoever acts marked. */
export function FightParty({
  party,
  activeId,
  onPick,
}: {
  party: readonly Combatant[];
  activeId?: string | null;
  /** While somebody of the party is being picked. */
  onPick?: (id: string) => void;
}) {
  const { t } = useTranslation();
  return (
    <section
      className={cn("gm-window gm-fightparty", party.length > 4 && "is-many")}
      aria-label={t("ui.game.gamecombatui.party")}
    >
      <ul>
        {party.map((one, seat) => {
          const m = one.marinara;
          const inner = (
            <>
              <FightPortrait combatant={one} seat={seat} />
              <span className="gm-fightparty__name">
                <b>{one.name}</b>
                <FightStatuses combatant={one} />
              </span>
              <span className="gm-fightparty__bars">
                <Bar kind="hp" value={one.hp} max={one.maxHp} />
                {one.maxMp ? <Bar kind="mp" value={one.mp ?? 0} max={one.maxMp} /> : null}
                {m && m.maxStamina > 0 ? <Bar kind="st" short value={m.stamina} max={m.maxStamina} /> : null}
              </span>
            </>
          );
          return (
            <li key={one.id} className={cn(one.id === activeId && "is-active", one.hp <= 0 && "is-down")}>
              {onPick && one.hp > 0 ? (
                <button type="button" onClick={() => onPick(one.id)}>
                  {inner}
                </button>
              ) : (
                <div>{inner}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** What is known of whoever is aimed at, and what the blow would do to them. */
export function FightTarget({
  target,
  title,
  odds,
  counter,
  estimate,
  children,
}: {
  target: Combatant;
  title?: string;
  odds?: { damage: number; hitChance: number; critChance: number };
  /** What they strike back with; null when they can't. */
  counter?: { damage: number; hitChance: number } | null;
  /** A skill's own words for what it does. */
  estimate?: string | null;
  children?: ReactNode;
}) {
  const { t } = useTranslation();
  const m = target.marinara;
  const known = Object.entries(m?.affinities ?? {});
  return (
    <section className="gm-window gm-fighttarget" aria-live="polite">
      <h3>{title ?? target.name}</h3>
      <Bar kind="hp" value={target.hp} max={target.maxHp} />
      <ul className="gm-rows">
        {odds ? (
          <>
            <li>
              <span>{t("game.fight.hitChance")}</span>
              <b className={odds.hitChance >= 75 ? "is-good" : odds.hitChance < 45 ? "is-bad" : "is-low"}>
                {Math.round(odds.hitChance)}%
              </b>
            </li>
            <li>
              <span>{t("game.fight.damage")}</span>
              <b>{Math.round(odds.damage)}</b>
            </li>
            <li>
              <span>{t("game.fight.critical")}</span>
              <b>{Math.round(odds.critChance)}%</b>
            </li>
          </>
        ) : estimate ? (
          <li>
            <span>{t("game.fight.effect")}</span>
            <b>{estimate}</b>
          </li>
        ) : null}
        {counter !== undefined ? (
          <li className="is-counter">
            <span>{t("game.fight.counter")}</span>
            <b className={cn(counter && "is-low")}>
              {counter
                ? t("game.fight.counterOf", {
                    damage: Math.round(counter.damage),
                    chance: Math.round(counter.hitChance),
                  })
                : t("game.fight.noCounter")}
            </b>
          </li>
        ) : null}
        <li>
          <span>{t("game.fight.level")}</span>
          <b>{m?.level ?? target.level}</b>
        </li>
        {m && !title ? (
          <li>
            <span>{t("game.fight.row")}</span>
            <b>{t(`game.fight.rows.${m.row}`)}</b>
          </li>
        ) : null}
        {known.map(([type, affinity]) => (
          <li key={type}>
            <span>{t(`game.combat.marinara.damageType.${type}`, { defaultValue: type })}</span>
            <b>{t(`game.fight.affinity.${affinity}`)}</b>
          </li>
        ))}
      </ul>
      <FightStatuses combatant={target} />
      {children}
    </section>
  );
}

/** A window over the whole fight: the log, the orders. */
export function FightWindow({
  title,
  hotkey,
  onClose,
  children,
}: {
  title: string;
  /** The letter that opens this window, which closes it again. */
  hotkey?: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const { t } = useTranslation();
  const root = useRef<HTMLDivElement>(null);
  useOverlayFocus(root, { initialFocus: "[data-autofocus]" });
  useBackDismiss(true, onClose);
  const close = useRef(onClose);
  close.current = onClose;
  // On the whole window: the fight behind it may take the focus as its turns go on.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || useGameMenuStore.getState().page) return;
      const again =
        event.key.toLowerCase() === hotkey &&
        !(event.repeat || event.ctrlKey || event.metaKey || event.altKey || takesLetterKeys(event.target));
      if (event.key !== "Escape" && !again) return;
      event.preventDefault();
      close.current();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [hotkey]);
  // Enter goes on with the fight again (or leaves one that has ended), not back into the window just closed.
  useEffect(
    () => () => {
      window.setTimeout(() => {
        if (useGameMenuStore.getState().page || document.querySelector(".gm-fightwindow")) return;
        document.querySelector<HTMLElement>(".gm-fightend > .is-primary, .gm-fightmenu")?.focus();
      }, 0);
    },
    [],
  );
  return (
    <div className="gm-over" onClick={(event) => event.target === event.currentTarget && onClose()}>
      <div
        ref={root}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className="gm-window gm-list gm-fightwindow"
      >
        <header>
          <h3>{title}</h3>
          <button type="button" className="gm-round" onClick={onClose} aria-label={t("game.fight.close")}>
            <X size={20} aria-hidden="true" />
          </button>
        </header>
        <div className="gm-fightwindow__body">{children}</div>
      </div>
    </div>
  );
}

/** Something the fight says or waits for, with the way on. */
export function FightNotice({ text, alert, children }: { text: string; alert?: boolean; children?: ReactNode }) {
  return (
    <section className="gm-window gm-notice" role={alert ? "alert" : "status"}>
      {text ? <p>{text}</p> : null}
      {children}
    </section>
  );
}

/** The fight begins: a band across the stage that goes by itself and stops nothing under it. */
export function FightStart(now: {
  round: number;
  party: readonly Combatant[];
  enemies: readonly Combatant[];
  /** How many the story told of keep out of this fight (the server's encounter budget). */
  away?: number;
  /** Whether the foes' levels mean anything in this game's rules. */
  levels?: boolean;
}) {
  const { t } = useTranslation();
  // As it stood when the screen opened: a fight come back to in a later round has begun already, and who was caught
  // off guard is told only at the start.
  const [{ round, party, enemies, away }] = useState(now);
  // (the levels come with the built foes, a moment after the screen opens)
  const { levels } = now;
  if (round > 1 || !enemies.length) return null;
  const caught = enemies.some((one) => one.surprised) ? "enemies" : party.some((one) => one.surprised) ? "party" : null;
  const told = (now.round > 1 || !now.enemies.length ? enemies : now.enemies)
    .map((one) => one.level)
    .sort((a, b) => a - b);
  const [low = 1, high = 1] = [told[0], told.at(-1)];
  return (
    <div className="gm-skin gm-fightstart" role="status">
      <h2>{t(`game.fight.start.${caught ?? "title"}`)}</h2>
      <p>
        {[
          t("game.fight.start.count", { count: enemies.length }),
          levels && t(low === high ? "game.fight.levelOf" : "game.fight.start.levels", { level: low, low, high }),
        ]
          .filter(Boolean)
          .join(" · ")}
      </p>
      {away ? <p>{t("game.fight.start.away", { count: away })}</p> : null}
      {caught ? <p>{t(`game.fight.start.${caught}Note`)}</p> : null}
    </div>
  );
}

/** How the fight ended, over the stage: what it gave, and the way on. */
export function FightEnd({
  title,
  note,
  lost,
  onContinue,
  children,
}: {
  title: string;
  note?: string;
  /** The party was beaten: an earlier save is offered beside the way on. */
  lost?: boolean;
  onContinue: () => void;
  children?: ReactNode;
}) {
  const { t } = useTranslation();
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => button.current?.focus(), []);
  return (
    <section className="gm-fightend" aria-label={title}>
      <h2>{title}</h2>
      {note ? <p>{note}</p> : null}
      {children}
      <button ref={button} type="button" className="gm-button is-primary" onClick={onContinue}>
        {t("game.fight.continue")}
        <Key name="Enter" />
      </button>
      {lost ? (
        <button type="button" className="gm-button" onClick={() => useGameMenuStore.getState().open("saves")}>
          {t("game.fight.loadSave")}
        </button>
      ) : null}
    </section>
  );
}

/** Everybody in the fight: who they are, how they stand, and what is known of them. */
export function FightersList({ party, enemies }: { party: readonly Combatant[]; enemies: readonly Combatant[] }) {
  const { t } = useTranslation();
  return ([enemies, party] as const).map((side, index) => (
    <section key={index} className="gm-fighters">
      <h4>{t(index ? "ui.game.gamecombatui.party" : "game.fight.enemies")}</h4>
      <ul>
        {side.map((one) => {
          const m = one.marinara;
          return (
            <li key={one.id} className={cn(one.hp <= 0 && "is-down")}>
              <FightPortrait combatant={one} seat={index ? party.indexOf(one) : undefined} />
              <div>
                <b>{one.name}</b>
                <small>
                  {[
                    m?.classLabel ?? (m?.archetype ? t(`game.combat.marinara.archetype.${m.archetype}`) : null),
                    t("game.fight.levelOf", { level: m?.level ?? one.level }),
                    m?.tier && m.tier !== "standard" ? t(`game.combat.marinara.tier.${m.tier}`) : null,
                    m ? t(`game.fight.rows.${m.row}`) : null,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </small>
                <small>
                  {[
                    m && m.shield > 0
                      ? t("game.combat.marinara.hpShield", { hp: one.hp, max: one.maxHp, shield: m.shield })
                      : t("game.combat.marinara.hp", { hp: one.hp, max: one.maxHp }),
                    one.maxMp ? t("game.combat.marinara.mp", { amount: one.mp ?? 0, max: one.maxMp }) : null,
                    m ? t("game.combat.marinara.stamina", { amount: m.stamina, max: m.maxStamina }) : null,
                    ...Object.entries(m?.affinities ?? {}).map(([type, affinity]) =>
                      t(`game.combat.marinara.affinity.${affinity}`, {
                        type: t(`game.combat.marinara.damageType.${type}`, { defaultValue: type }),
                      }),
                    ),
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </small>
                <FightStatuses combatant={one} />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  ));
}

/** What a fighter has loaded (a Marksman's ammunition) or channels (a Channeler's element): one press changes it. */
export function FightLoads({
  actor,
  busy,
  onLoadAmmo,
  onChannel,
}: {
  actor: Combatant;
  busy: boolean;
  onLoadAmmo: (unitId: string, type: string) => void;
  onChannel: (unitId: string, element: string) => void;
}) {
  const { t } = useSettingWords();
  const { ammo, channel } = actor.marinara ?? {};
  const sets = [
    ammo && !ammo.auto
      ? {
          id: "ammo",
          label: t("game.fight.ammo"),
          choices: ammo.choices,
          now: ammo.loaded,
          ready: true,
          take: onLoadAmmo,
        }
      : null,
    channel && !channel.auto
      ? {
          id: "channel",
          label: t("game.fight.element"),
          choices: channel.choices,
          now: channel.element,
          ready: channel.ready,
          take: onChannel,
        }
      : null,
  ].filter((one) => one !== null);
  return sets.map((set) => (
    <div key={set.id} className="gm-loads" role="group" aria-label={set.label} data-testid={`marinara-${set.id}`}>
      <small>{set.label}</small>
      {set.choices.map((type) => (
        <button
          key={type}
          type="button"
          disabled={busy || !set.ready || type === set.now}
          aria-pressed={type === set.now}
          onClick={() => set.take(actor.id, type)}
        >
          {t(`game.combat.marinara.damageType.${type}`, { defaultValue: type })}
        </button>
      ))}
    </div>
  ));
}
