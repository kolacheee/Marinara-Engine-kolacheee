// The windows over the walking screen (mockups "Game Mode UI", approved 2026-12-23): where the party is, the quest, the
// party's bars, the keys, and the list of places. The story's own window is GameNarration's; it takes `StoryKey` from here.
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import type { StoryTimeLeft, WeatherType } from "@marinara-engine/shared";
import { CircleCheck, Eye, MapPin, Menu, MessageSquare, Play, ScrollText, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useBackDismiss } from "../../hooks/use-back-dismiss";
import { stepFocus } from "../../hooks/use-game-keys";
import { useOverlayFocus } from "../../hooks/use-overlay-focus";
import { shortcutGroupsFor, shortcutKeyLabel, shortcutKeysFor, takesLetterKeys } from "../../lib/keyboard-shortcuts";
import type { FigureLook } from "../../lib/figure-look";
import { personSheet } from "../../lib/person-sheet";
import { cn } from "../../lib/utils";
import { useGameMenuStore } from "../../stores/game-menu.store";
import { loadOverworldWeatherArt, overworldWeatherIcon, type OverworldWeatherArt } from "./overworld-weather";
import { GAME_OPEN_KEYS_EVENT, GAME_OPEN_PLACES_EVENT, GAME_TOGGLE_NARRATION_EVENT } from "./game-actions";
import { useReserveSheet, usePartySpriteArt, usePartySpriteKit, usePartySpriteSheets } from "./PartySpriteArt";
import type { GameMenuCard, GameMenuMember, StoredMenuCard } from "./menu/game-menu-types";
import { useRulesetMembers } from "../../hooks/use-ruleset-members";
import { memberBars, type MemberBar } from "./menu/member-bars";
import { Key } from "./menu/parts";
import { QuestTimeLeft } from "./QuestLog";
import { MemberPortrait, PartyFigure } from "./menu/PartyFigure";
import "../../styles/game-hud.css";

/** A key and what it does, as a button: the same for the mouse, and for a finger without the key. */
export function StoryKey({
  keyName,
  label,
  icon,
  primary,
  spare,
  pressed,
  onClick,
}: {
  keyName?: string;
  label: string;
  icon?: ReactNode;
  primary?: boolean;
  /** Left out on a phone, which has the same elsewhere. */
  spare?: boolean;
  pressed?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={cn("gm-hint", primary && "is-primary", spare && "is-spare")}
      aria-pressed={pressed}
      onClick={(event) => {
        // clicked, it doesn't keep the keyboard: Enter, once the menu it opened is closed, goes on with the story
        if (event.detail > 0) event.currentTarget.blur();
        onClick();
      }}
    >
      {keyName ? <Key name={keyName} /> : null}
      {icon ? <span className="gm-dot">{icon}</span> : null}
      <span>{label}</span>
    </button>
  );
}

/** Tells the styles where the place card ends, for the clocks and trackers under it. */
/** How far down the party's own panels (the ruleset's party sheet and clocks) reach, for the trackers and a told fight to
 *  stand below them. Nothing when they are empty. */
export function partyFloatBottom(float: HTMLDivElement | null) {
  const game = float?.closest<HTMLElement>('[data-chat-mode="game"]');
  const surface = float?.offsetParent;
  if (!float || !game || !surface) return;
  const watch = new ResizeObserver(() => {
    const shown = float.offsetHeight > 4 && getComputedStyle(float).display !== "none";
    if (shown)
      game.style.setProperty(
        "--gm-partyfloat-bottom",
        `${Math.round(float.getBoundingClientRect().bottom - surface.getBoundingClientRect().top)}px`,
      );
    else game.style.removeProperty("--gm-partyfloat-bottom");
  });
  watch.observe(float);
  return () => {
    watch.disconnect();
    game.style.removeProperty("--gm-partyfloat-bottom");
  };
}

function placeCardBottom(card: HTMLDivElement | null) {
  const game = card?.closest<HTMLElement>('[data-chat-mode="game"]');
  const surface = card?.closest<HTMLElement>(".gm-hud")?.offsetParent;
  if (!card || !game || !surface) return;
  const watch = new ResizeObserver(() => {
    const bottom = card.getBoundingClientRect().bottom - surface.getBoundingClientRect().top;
    game.style.setProperty("--gm-place-bottom", `${Math.round(bottom)}px`);
    game.style.setProperty("--gm-place-height", `${Math.round(card.offsetHeight)}px`);
  });
  watch.observe(card);
  return () => {
    watch.disconnect();
    game.style.removeProperty("--gm-place-bottom");
    game.style.removeProperty("--gm-place-height");
  };
}

/** Top left: the place, and its quarter, weather and hour under it. */
/** The weather's small pixel icon from the overworld weather sheet (round 16), shown before the place window's line.
 * Space weather has no icon yet, so none is drawn for it. */
function WeatherIcon({ kind, time }: { kind: string; time: string }) {
  const [frames, setFrames] = useState<OverworldWeatherArt["frames"] | null>(null);
  useEffect(() => {
    let live = true;
    void loadOverworldWeatherArt().then((art) => live && setFrames(art?.frames ?? null));
    return () => {
      live = false;
    };
  }, []);
  const clock = time.match(/(\d{1,2}):\d{2}\s*(am|pm)?/i);
  const meridiem = clock?.[2]?.toLowerCase();
  const hour = !clock ? 12 : meridiem ? (Number(clock[1]) % 12) + (meridiem === "pm" ? 12 : 0) : Number(clock[1]);
  const frame = frames?.[overworldWeatherIcon(kind as WeatherType, hour)];
  if (!frame) return null;
  const [x, y, w, h] = frame;
  return (
    <i
      className="gm-weather-icon"
      aria-hidden
      style={{
        width: w,
        height: h,
        backgroundImage: "url(/images/overworld-weather/weather.png)",
        backgroundPosition: `-${x}px -${y}px`,
      }}
    />
  );
}

export function GameHudPlace({
  place,
  weather,
  time,
  foes = [],
  fightAt,
  weatherLeft,
}: {
  place?: string;
  /** How long a told storm has left, as the line shows it ("5 hours left"), when the weather has an end. */
  weatherLeft?: string;
  /** Where a fight told in the story is, which may be out of the town the party's walk stopped in. */
  fightAt?: string;
  weather?: string | null;
  time: string;
  /** The enemies of a fight told in the story, and how much is left of each (0 to 1). */
  foes?: ReadonlyArray<{ name: string; count?: number; left: number }>;
}) {
  const { t } = useTranslation();
  const walked = useGameMenuStore((state) => state.spot);
  const spot = fightAt ? null : walked;
  const name = fightAt ?? spot?.name ?? place;
  if (!name) return null;
  // the 3D view tells the weather where the party stands
  const kind = weather?.trim().toLowerCase().replace(/\s+/g, "_");
  const told = weather && t(`game.combat.weather.type.${kind}`, { defaultValue: weather.replaceAll("_", " ") });
  const line = [spot ? spot.detail : told, weatherLeft, time].filter(Boolean).join(" · ");
  const iconKind = spot ? spot.weather : kind;
  return (
    <div ref={placeCardBottom} className="gm-window gm-place" data-component="GameHud.Place">
      <b>{name}</b>
      {line ? (
        <span className="gm-place-line">
          {iconKind ? <WeatherIcon kind={iconKind} time={time} /> : null}
          <span>{line}</span>
        </span>
      ) : null}
      {foes.length ? (
        <ul className="gm-told-foes" aria-label={t("game.hud.enemies")}>
          {foes.map((foe, at) => {
            const state = foe.left >= 1 ? "unhurt" : foe.left > 0.5 ? "hurt" : "badlyHurt";
            return (
              <li key={`${foe.name}-${at}`} className={`is-${state}`}>
                <b>{(foe.count ?? 1) > 1 ? t("game.hud.enemyCount", foe) : foe.name}</b>
                <span>{t(`game.hud.enemy.${state}`)}</span>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}

/** Top right: the quest the party follows and what to do next. Opens the journal. */
export function GameHudQuest({
  quest,
}: {
  quest?: { name: string; next?: string; left?: StoryTimeLeft; reached?: boolean };
}) {
  const { t } = useTranslation();
  const box = useRef<HTMLButtonElement>(null);
  const shown = !!quest;
  // the view's own buttons stand below it, however many lines it takes (--gm-quest-foot in game-hud.css)
  useLayoutEffect(() => {
    const button = box.current;
    const wrap = button?.closest<HTMLElement>(".ov-gwrap");
    if (!button || !wrap) return;
    const measure = () => {
      const foot = button.getBoundingClientRect().bottom - wrap.getBoundingClientRect().top;
      wrap.style.setProperty("--gm-quest-foot", `${Math.ceil(foot)}px`);
    };
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(button);
    watch.observe(wrap);
    return () => {
      watch.disconnect();
      wrap.style.removeProperty("--gm-quest-foot");
    };
  }, [shown]);
  if (!quest) return null;
  return (
    <button
      ref={box}
      type="button"
      className="gm-quest"
      data-component="GameHud.Quest"
      data-chat-window-top-obstacle
      onClick={() => useGameMenuStore.getState().open("journal")}
    >
      <b>{quest.name}</b>
      {quest.next ? (
        <span>
          {quest.reached ? <CircleCheck size={12} aria-label={t("game.quests.done")} className="mr-1 inline" /> : null}
          {quest.next}
        </span>
      ) : null}
      {quest.left ? <QuestTimeLeft left={quest.left} /> : null}
    </button>
  );
}

/** Bottom: the party's bars and the keys, while no story is on the screen. */
export function GameHudBar({
  members,
  cards,
  storedCard,
  hasPlaces,
  onPicture,
  pictureLabel,
  onGoOn,
  story,
}: {
  members: GameMenuMember[];
  cards: Record<string, GameMenuCard>;
  storedCard?: (memberId: string) => StoredMenuCard | undefined;
  hasPlaces: boolean;
  onPicture?: () => void;
  pictureLabel: string;
  /** Lets the story go on, when something of it is set off and waits for the next reply. */
  onGoOn?: () => void;
  /** What the folded story window holds. */
  story: { choices: boolean; more: boolean; failed: boolean };
}) {
  const { t } = useTranslation();
  const sheets = usePartySpriteSheets();
  const ofRuleset = useRulesetMembers();
  const menu = useGameMenuStore.getState();
  return (
    <div className="gm-hudbar" data-component="GameHud.Bar" data-game-skip-bg-nav="true">
      <ul className="gm-hudparty" aria-label={t("game.menu.title")}>
        {members.map((member, index) => {
          const stored = storedCard?.(member.id);
          const bars: MemberBar[] = ofRuleset?.(stored).bars ?? memberBars(cards[member.id], stored);
          return (
            <li key={member.id}>
              <button
                type="button"
                onClick={() => menu.open("status", member.id)}
                aria-label={[
                  member.shownAs ?? member.name,
                  ...bars.map(
                    (bar) =>
                      `${bar.label ?? t(`game.menu.bar.${bar.kind}`)} ${bar.open ? bar.value : `${bar.value}/${bar.max}`}`,
                  ),
                ].join(", ")}
              >
                <MemberPortrait member={member} sheet={sheets?.[index]} />
                <span aria-hidden="true">
                  <b>{member.shownAs ?? member.name}</b>
                  {bars
                    .filter((bar) => !bar.open)
                    .slice(0, 2)
                    .map((bar) => (
                      <i key={bar.label ?? bar.kind} title={bar.label} className={`is-${bar.kind}`}>
                        <i style={{ width: `${bar.max > 0 ? Math.min(100, (bar.value / bar.max) * 100) : 0}%` }} />
                      </i>
                    ))}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="gm-hints">
        {onGoOn && !story.more && !story.failed ? (
          <StoryKey icon={<Play size={22} aria-hidden="true" />} primary label={t("game.hud.goOn")} onClick={onGoOn} />
        ) : null}
        <StoryKey
          keyName="H"
          icon={<ScrollText size={22} aria-hidden="true" />}
          primary={story.choices || story.more || story.failed}
          label={t(
            story.failed
              ? "game.hud.problem"
              : story.choices
                ? "game.hud.choices"
                : story.more
                  ? "game.hud.continue"
                  : "game.hud.story",
          )}
          onClick={() => window.dispatchEvent(new Event(GAME_TOGGLE_NARRATION_EVENT))}
        />
        {hasPlaces ? (
          <StoryKey
            keyName="P"
            icon={<MapPin size={22} aria-hidden="true" />}
            label={t("game.overworld.places")}
            onClick={() => window.dispatchEvent(new Event(GAME_OPEN_PLACES_EVENT))}
          />
        ) : null}
        {onPicture ? (
          <StoryKey keyName="V" icon={<Eye size={22} aria-hidden="true" />} label={pictureLabel} onClick={onPicture} />
        ) : null}
        <StoryKey
          keyName="T"
          icon={<MessageSquare size={22} aria-hidden="true" />}
          label={t("game.hud.act")}
          onClick={() => menu.setActing(true)}
        />
        <StoryKey
          keyName="Esc"
          icon={<Menu size={22} aria-hidden="true" />}
          label={t("game.hud.menu")}
          onClick={() => menu.open("main")}
        />
        <span className="gm-hint-keys">
          <StoryKey
            keyName="?"
            label={t("game.hud.keys")}
            onClick={() => window.dispatchEvent(new Event(GAME_OPEN_KEYS_EVENT, { cancelable: true }))}
          />
        </span>
      </div>
    </div>
  );
}

/** The walk sheet of anybody by name: a member's own, anyone else's as the town draws them. Undefined outside a game. */
export function usePersonSheets(): (name: string, about?: FigureLook) => string | undefined {
  const kit = usePartySpriteKit();
  const art = usePartySpriteArt();
  const reserves = useReserveSheet();
  return (name, about) => {
    if (about?.none) return undefined;
    const own = art(name, name, true);
    const reserve = reserves(name);
    if (reserve && !own) return reserve;
    if (!own && kit === undefined) return undefined;
    return own ? own.pack.sheets[0]?.png : personSheet(kit, name, about);
  };
}
const usePersonSheet = (name: string, about?: FigureLook) => usePersonSheets()(name, about);

/** Somebody's figure in a small round or square of their own; `fallback` while it is drawn and where it can't be. */
export function PersonFigure({ name, about, fallback }: { name: string; about?: FigureLook; fallback: ReactNode }) {
  const sheet = usePersonSheet(name, about);
  return sheet ? (
    <PartyFigure key={sheet} sheet={sheet} view="badge" className="h-full w-full" fallback={fallback} />
  ) : (
    <>{fallback}</>
  );
}

/** Whoever speaks, large above the story's window. */
export function SpeakerFigure({ name, about, pictured }: { name: string; about?: FigureLook; pictured?: boolean }) {
  const own = usePartySpriteArt()(name, name, true);
  const sheet = usePersonSheet(name, about);
  // somebody with a portrait of their own is shown as in that picture, beside their words
  return sheet && (own || !pictured) ? (
    <PartyFigure key={sheet} sheet={sheet} view="bust" className="gm-speaker" />
  ) : null;
}

/** The game's keys (?), over the game: the app's own list of shortcuts is a Settings page, away from it. */
export function GameKeys() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const show = (event: Event) => {
      event.preventDefault();
      useGameMenuStore.getState().close();
      setOpen(true);
    };
    window.addEventListener(GAME_OPEN_KEYS_EVENT, show);
    return () => window.removeEventListener(GAME_OPEN_KEYS_EVENT, show);
  }, []);
  const close = () => setOpen(false);
  const game = open ? shortcutGroupsFor(true).find((group) => group.id === "game") : undefined;
  return game ? (
    <GameWindow title={t("game.hud.keys")} onClose={close} className="gm-keylist" component="GameKeys">
      <dl>
        {game.shortcuts.map((shortcut) => (
          <div key={shortcut.labelKey}>
            <dt>
              {shortcutKeysFor(shortcut).map((combination) => (
                <Key
                  key={combination.join("+")}
                  name={combination.map((key) => shortcutKeyLabel(key, t)).join(" + ")}
                />
              ))}
            </dt>
            <dd>{t(shortcut.labelKey)}</dd>
          </div>
        ))}
      </dl>
    </GameWindow>
  ) : null;
}

/** A small window over the game with nothing to pick: Escape, its × and a press beside it close it. */
function GameWindow({
  title,
  className,
  component,
  onClose,
  children,
}: {
  title: string;
  className?: string;
  component: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const { t } = useTranslation();
  const root = useRef<HTMLDivElement>(null);
  useOverlayFocus(root, {});
  useBackDismiss(true, onClose);
  return (
    <div className="gm-over" onClick={(event) => event.target === event.currentTarget && onClose()}>
      <div
        ref={root}
        className={cn("gm-window gm-list", className)}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        data-chat-floating-panel=""
        data-component={component}
        onKeyDown={(event) => {
          if (event.key !== "Escape" || event.defaultPrevented) return;
          event.preventDefault();
          event.stopPropagation();
          onClose();
        }}
      >
        <header>
          <h3>{title}</h3>
          <button type="button" className="gm-round" onClick={onClose} aria-label={t("game.menu.close")}>
            <X size={20} aria-hidden="true" />
          </button>
        </header>
        {children}
      </div>
    </div>
  );
}

export interface GamePlaceRow {
  id: string;
  name: string;
  note?: string;
  disabled?: boolean;
  onPick: () => void;
}

/** The Places window (P): everywhere the party can go from here. Opens and closes on its own event. */
export function GamePlaces({
  title,
  rows,
  more,
}: {
  title: string;
  rows: GamePlaceRow[];
  /** Further down; a function when they depend on where the party is as the window opens. */
  more?: GamePlaceRow[] | (() => GamePlaceRow[]);
}) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const toggle = () => setOpen((on) => !on);
    window.addEventListener(GAME_OPEN_PLACES_EVENT, toggle);
    return () => window.removeEventListener(GAME_OPEN_PLACES_EVENT, toggle);
  }, []);
  const layer = open ? document.querySelector("[data-gm-layer]") : null;
  return layer
    ? createPortal(
        <OpenPlaces
          title={title}
          rows={rows}
          more={(typeof more === "function" ? more() : more) ?? []}
          onClose={() => setOpen(false)}
        />,
        layer,
      )
    : null;
}

/** The same window for another list of places (a waystone's), open while it is shown. */
export function GamePicks(props: Omit<Parameters<typeof OpenPlaces>[0], "more">) {
  const layer = document.querySelector("[data-gm-layer]");
  return layer ? createPortal(<OpenPlaces {...props} more={[]} />, layer) : null;
}

function OpenPlaces({
  title,
  rows,
  more,
  note,
  component = "GamePlaces",
  onClose,
}: {
  title: string;
  rows: GamePlaceRow[];
  more: GamePlaceRow[];
  /** Said over the list, or in its place. */
  note?: string;
  component?: string;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const root = useRef<HTMLDivElement>(null);
  useOverlayFocus(root, { initialFocus: "li button" });
  useBackDismiss(true, onClose);
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || takesLetterKeys(event.target))
        return;
      const take = (run: () => void) => {
        event.preventDefault();
        event.stopPropagation();
        run();
      };
      if (event.key === "Escape" || event.key.toLowerCase() === "p") return take(onClose);
      const picks = root.current?.querySelectorAll<HTMLButtonElement>("li button");
      if (/^[1-9]$/.test(event.key)) {
        const pick = picks?.[Number(event.key) - 1];
        if (pick) take(() => pick.click());
      } else if ((event.key === "ArrowDown" || event.key === "ArrowUp") && picks)
        take(() => stepFocus(picks, event.key));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);
  const row = (each: GamePlaceRow, index: number) => (
    <li key={each.id}>
      <button
        type="button"
        disabled={each.disabled}
        onClick={() => {
          onClose();
          each.onPick();
        }}
      >
        <span>
          {each.name}
          {each.note ? <small>{each.note}</small> : null}
        </span>
        {index < 9 ? <Key name={index + 1} /> : null}
      </button>
    </li>
  );
  return (
    <div className="gm-over" onClick={(event) => event.target === event.currentTarget && onClose()}>
      <div
        ref={root}
        className="gm-window gm-list"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        data-chat-floating-panel=""
        data-component={component}
      >
        <header>
          <h3>{title}</h3>
          <button type="button" className="gm-round" onClick={onClose} aria-label={t("game.menu.close")}>
            <X size={20} aria-hidden="true" />
          </button>
        </header>
        {note ? <p className="gm-muted">{note}</p> : null}
        <ul data-gm-list="">
          {rows.map(row)}
          {rows.length && more.length ? <li role="separator" /> : null}
          {more.map((each, index) => row(each, rows.length + index))}
        </ul>
      </div>
    </div>
  );
}
