// The Game Mode menu: everything the right-hand pane, the floating buttons and their windows held, laid over the scene.
// Its first page shows the party; the other pages hold the bags, sheets, journal, map, company, camp, saves and
// settings. The scene keeps its full size behind it.
import { useRulesetMembers } from "../../../hooks/use-ruleset-members";
import { useCompanyBonds } from "../../../hooks/use-game-company";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import "../../../styles/game-menu.css";
import {
  Backpack,
  BookOpen,
  Clock,
  Coins,
  Flag,
  Flame,
  Map as MapIcon,
  MapPin,
  Save,
  Settings,
  Shield,
  Sparkles,
  User,
  X,
  type LucideIcon,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  companyFromMetadata,
  gameLoyaltyBand,
  gameLoyaltyBook,
  gameLoyaltyOf,
  readMarinaraCardProgression,
  type GameWorld,
} from "@marinara-engine/shared";
import { useBackDismiss } from "../../../hooks/use-back-dismiss";
import { useChat } from "../../../hooks/use-chats";
import { useOverworld } from "../../../hooks/use-game";
import { focusableIn, useOverlayFocus } from "../../../hooks/use-overlay-focus";
import { isAnyLayerOpen } from "../../../lib/layer-stack";
import { takesLetterKeys } from "../../../lib/keyboard-shortcuts";
import { cn } from "../../../lib/utils";
import { CHAT_SETTINGS_WINDOW_ID, useFloatingWindowStore } from "../../../stores/floating-window.store";
import { GAME_MENU_PAGES, useGameMenuStore, type GameMenuPage } from "../../../stores/game-menu.store";
import { useGameModeStore } from "../../../stores/game-mode.store";
import { CombatPracticeLink } from "../CombatPracticeLink";
import { usePartySpriteSheets } from "../PartySpriteArt";
import { CompanyPage } from "./CompanyPage";
import type { GameMenuCard, GameMenuMember, GameMenuRoster, StoredMenuCard } from "./game-menu-types";
import { GAME_MENU_KEYS } from "./game-menu-keys";
import { MapPage } from "./MapPage";
import { MemberPage } from "./MemberPage";
import { memberBars, memberClass } from "./member-bars";
import { Bar, Key } from "./parts";
import { PartyFigure, MemberPortrait } from "./PartyFigure";
import { ReserveList } from "./ReserveList";
import { SavesPage } from "./SavesPage";

const ICONS: Record<GameMenuPage, LucideIcon> = {
  items: Backpack,
  equipment: Shield,
  skills: Sparkles,
  status: User,
  journal: BookOpen,
  map: MapIcon,
  company: Flag,
  camp: Flame,
  saves: Save,
  settings: Settings,
};

export interface GameMenuProps {
  chatId: string;
  members: GameMenuMember[];
  cards: Record<string, GameMenuCard>;
  /** The company: party size, and who is in reserve. */
  roster?: GameMenuRoster;
  /** A member's saved card, in a game with Classic Marinara classes. */
  storedCard?: (memberId: string) => StoredMenuCard | undefined;
  /** A fight is on: the bars read off the fighters. */
  fighting: boolean;
  place?: string | null;
  time: string;
  /** The game's world, for the party's money and where it stands. */
  world: GameWorld | null;
  turnKey: string | null;
  quest?: { name: string; next?: string } | null;
  /** No quest is open, and the next one begins as the story goes on. */
  questWaits?: boolean;
  /** The card's own page in the library; nothing for members without one. */
  onEditSheet?: (memberId: string) => (() => void) | undefined;
  items: ReactNode;
  journal: ReactNode;
  /** The story's own map. */
  map: ReactNode;
  /** Left out where the region can't be looked at: down in a dungeon. */
  onShowRegion?: () => void;
  /** Null in a game with no world to camp in. */
  /** Sends a turn from a page; left out while the game does not wait on the player. */
  onSendTurn?: (text: string) => void;
  camp: ReactNode | null;
  sessions: ReactNode;
  settings: ReactNode;
}

export function GameMenu(props: GameMenuProps) {
  const page = useGameMenuStore((state) => state.page);
  return page ? <OpenMenu {...props} page={page} /> : null;
}

function OpenMenu({ page, ...props }: GameMenuProps & { page: GameMenuPage | "main" }) {
  const { t } = useTranslation();
  const { chatId, members, camp } = props;
  const { open, back, close, setMember } = useGameMenuStore.getState();
  const memberId = useGameMenuStore((state) => state.memberId);
  const member = members.find((each) => each.id === memberId) ?? members[0];
  const { data: overworld } = useOverworld(chatId, props.turnKey, !!props.world);
  const purse = overworld?.supplyPurse?.said;
  // The place the screen behind shows; the story's last word on it may be old (Sonnet 1920s playtest, 2026-12-26).
  const spot = useGameMenuStore((state) => state.spot?.name);
  const place = spot || props.place || props.world?.world.places.find((each) => each.id === overworld?.here)?.name;
  const root = useRef<HTMLDivElement>(null);
  const [editing, setEditing] = useState(false);
  const pages = useMemo(() => GAME_MENU_PAGES.filter((each) => each !== "camp" || camp !== null), [camp]);
  useOverlayFocus(root, { initialFocus: "[data-gm-command][aria-current='page'], [data-gm-command]" });
  useBackDismiss(true, back);
  // Chat settings opened over the menu: its window would wait, empty, behind it, so the menu makes way.
  useEffect(
    () =>
      useFloatingWindowStore.subscribe((now, before) => {
        if (now.open[CHAT_SETTINGS_WINDOW_ID] && !before.open[CHAT_SETTINGS_WINDOW_ID]) close();
      }),
    [close],
  );
  // Another page: the keyboard stays on its command, so the arrows carry on from there.
  useEffect(() => {
    if (page !== "main") root.current?.querySelector<HTMLElement>(`[data-gm-command="${page}"]`)?.focus();
    root.current?.querySelector(".gm-page")?.scrollTo({ top: 0 });
  }, [page]);

  const onKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return;
      if (isAnyLayerOpen() || useGameModeStore.getState().characterSheetOpen) return;
      const box = root.current;
      if (!box) return;
      const typing = takesLetterKeys(event.target);
      const take = (run: () => void) => {
        event.preventDefault();
        event.stopPropagation();
        run();
      };
      if (event.key === "Escape") {
        // a box being typed in is left first
        if (typing) return take(() => (event.target as HTMLElement).blur());
        return take(() => (editing ? setEditing(false) : back()));
      }
      if (typing) return;
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      const target = GAME_MENU_KEYS[key];
      if (target && pages.includes(target)) return take(() => (target === page ? back() : open(target)));
      if (key === "q" || key === "e") {
        const at = page === "main" ? (key === "e" ? -1 : 0) : pages.indexOf(page);
        const next = pages[(at + (key === "e" ? 1 : -1) + pages.length) % pages.length]!;
        return take(() => open(next));
      }
      if (key === "r" && page === "main" && props.roster) return take(() => setEditing((on) => !on));
      if (key === "z" || key === "x") {
        const tabs = box.querySelector(".gm-page")?.querySelector("[data-gm-tabs], [role='tablist']");
        const list = tabs ? focusableOrTabs(tabs) : [];
        const at = list.findIndex(
          (tab) => tab.getAttribute("aria-selected") === "true" || tab.getAttribute("aria-pressed") === "true",
        );
        const next = list[(at + (key === "x" ? 1 : -1) + list.length) % list.length];
        if (next) take(() => next.click());
        return;
      }
      if (/^[1-4]$/.test(key) && (page === "equipment" || page === "skills" || page === "status")) {
        const next = members[Number(key) - 1];
        if (next) take(() => setMember(next.id));
        return;
      }
      if (key === "ArrowDown" || key === "ArrowUp" || key === "ArrowLeft" || key === "ArrowRight")
        moveFocus(box, key, take);
    },
    [back, editing, members, open, page, pages, props.roster, setMember],
  );
  useEffect(() => {
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onKeyDown]);

  const title = t(page === "main" ? "game.menu.title" : `game.menu.page.${page}`);
  return (
    <div className="gm-root">
      <div
        ref={root}
        className={cn("gm", page === "main" ? "is-main" : "is-page")}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        data-component="GameMenu"
        data-chat-floating-panel=""
      >
        <header className="gm-head">
          {page === "main" ? null : (
            <button type="button" className="gm-round gm-back" onClick={back} aria-label={t("game.menu.back")}>
              <span aria-hidden="true" className="gm-chevron" />
            </button>
          )}
          <h2>{title}</h2>
          <div className="gm-facts">
            {purse ? (
              <span>
                <Coins size={15} aria-hidden="true" />
                {purse}
              </span>
            ) : null}
            <span>
              <Clock size={15} aria-hidden="true" />
              {props.time}
            </span>
            {place ? (
              <span className="gm-facts__place">
                <MapPin size={15} aria-hidden="true" />
                {place}
              </span>
            ) : null}
          </div>
          <button type="button" className="gm-round gm-close" onClick={close} aria-label={t("game.menu.close")}>
            <X size={20} aria-hidden="true" />
          </button>
        </header>
        <nav className="gm-commands gm-window" aria-label={t("game.menu.title")} data-gm-list="">
          {pages.map((each) => {
            const Icon = ICONS[each];
            return (
              <button
                key={each}
                type="button"
                data-gm-command={each}
                aria-current={page === each ? "page" : undefined}
                onClick={() => open(each)}
              >
                <Icon size={18} aria-hidden="true" />
                <span>{t(`game.menu.page.${each}`)}</span>
                <Key name={menuKeyLabel(each)} />
              </button>
            );
          })}
        </nav>
        <div className={cn("gm-page", `is-${page}`)}>
          {page === "main" ? (
            <MainPage {...props} editing={editing} setEditing={setEditing} />
          ) : page === "equipment" || page === "skills" || page === "status" ? (
            member ? (
              <MemberPage
                key={member.id}
                chatId={chatId}
                page={page}
                member={member}
                members={members}
                card={props.cards[member.id]}
                stored={props.storedCard?.(member.id)}
                fighting={props.fighting}
                onSendTurn={props.onSendTurn}
                onEditSheet={props.onEditSheet?.(member.id)}
                world={camp !== null}
              />
            ) : null
          ) : page === "company" ? (
            <CompanyPage members={members} roster={props.roster} onSendTurn={props.onSendTurn} />
          ) : page === "saves" ? (
            <SavesPage chatId={chatId} sessions={props.sessions} />
          ) : page === "map" ? (
            <MapPage
              chatId={chatId}
              turnKey={props.turnKey}
              world={props.world}
              storyMap={props.map}
              onShowRegion={props.onShowRegion}
            />
          ) : page === "camp" ? (
            camp
          ) : (
            <div className={cn("gm-window gm-embed", `is-${page}`)}>{props[page]}</div>
          )}
        </div>
        <footer className="gm-keys" aria-hidden="true">
          {page === "main" ? (
            <>
              <span>
                <Key name="↑↓" /> {t("game.menu.keys.choose")}
              </span>
              <span>
                <Key name="Enter" /> {t("game.menu.keys.open")}
              </span>
              {props.roster ? (
                <span>
                  <Key name="R" /> {t("game.menu.editParty")}
                </span>
              ) : null}
              <span>
                <Key name="Esc" /> {t("game.menu.keys.toGame")}
              </span>
            </>
          ) : (
            <>
              <span>
                <Key name="Q" /> {t("game.menu.keys.previous")}
              </span>
              <span>
                <Key name="E" /> {t("game.menu.keys.next")}
              </span>
              {page === "journal" || page === "items" ? (
                <span>
                  <Key name="Z" /> <Key name="X" /> {t("game.menu.keys.tabs")}
                </span>
              ) : null}
              {page === "equipment" || page === "skills" || page === "status" ? (
                <span>
                  <Key name="1-4" /> {t("game.menu.keys.member")}
                </span>
              ) : null}
              <span>
                <Key name="Esc" /> {t("game.menu.back")}
              </span>
            </>
          )}
        </footer>
      </div>
    </div>
  );
}

const menuKeyLabel = (page: GameMenuPage) => {
  const key = Object.keys(GAME_MENU_KEYS).find((each) => GAME_MENU_KEYS[each] === page) ?? "";
  return key.length === 1 ? key.toUpperCase() : key;
};

const focusableOrTabs = (row: Element) =>
  Array.from(row.querySelectorAll<HTMLElement>("[role='tab'], [aria-pressed]")).filter(
    (tab) => !tab.hasAttribute("disabled"),
  );

/** The arrows: up and down along the list the keyboard is in, right into the page, left back to the commands. */
function moveFocus(box: HTMLElement, key: string, take: (run: () => void) => void) {
  const at = document.activeElement as HTMLElement | null;
  if (at?.closest("[role='tablist'], [role='slider'], [role='listbox'], [role='radiogroup'], input")) return;
  const commands = box.querySelector<HTMLElement>(".gm-commands")!;
  const page = box.querySelector<HTMLElement>(".gm-page")!;
  const current = () => commands.querySelector<HTMLElement>("[aria-current='page']") ?? focusableIn(commands)[0];
  if (!at || !box.contains(at)) return take(() => current()?.focus());
  if (commands.contains(at)) {
    // one column on a computer, two on a phone
    const list = focusableIn(commands);
    const columns = getComputedStyle(commands).gridTemplateColumns.split(" ").length;
    const index = list.indexOf(at);
    if (key === "ArrowRight" && (columns === 1 || index % columns === columns - 1))
      return take(() => focusableIn(page)[0]?.focus());
    const step = key === "ArrowDown" ? columns : key === "ArrowUp" ? -columns : key === "ArrowRight" ? 1 : -1;
    if (columns === 1 && key === "ArrowLeft") return;
    return take(() => list[(index + step + list.length) % list.length]?.focus());
  }
  // inside a page the arrows go to the nearest control that way, as a gamepad's stick does
  const from = at.getBoundingClientRect();
  const best = focusableIn(page)
    .filter((each) => each !== at)
    .map((each) => {
      const to = each.getBoundingClientRect();
      const dx = to.left + to.width / 2 - (from.left + from.width / 2);
      const dy = to.top + to.height / 2 - (from.top + from.height / 2);
      const along = key === "ArrowDown" ? dy : key === "ArrowUp" ? -dy : key === "ArrowRight" ? dx : -dx;
      const across = Math.abs(key === "ArrowDown" || key === "ArrowUp" ? dx : dy);
      return { each, along, score: along + across * 2 };
    })
    .filter((one) => one.along > 6)
    .sort((a, b) => a.score - b.score)[0];
  if (best)
    return take(() => {
      best.each.focus();
      best.each.scrollIntoView({ block: "nearest" });
    });
  if (key === "ArrowLeft") take(() => current()?.focus());
}

function MainPage({
  chatId,
  members,
  cards,
  storedCard,
  fighting,
  roster,
  quest,
  questWaits,
  turnKey,
  editing,
  setEditing,
}: GameMenuProps & { editing: boolean; setEditing: (on: boolean) => void }) {
  const { t } = useTranslation();
  const sheets = usePartySpriteSheets();
  const { data: chat } = useChat(chatId);
  const { data: bonds } = useCompanyBonds(chatId, turnKey);
  const [picked, setPicked] = useState<string | null>(null);
  const ofRuleset = useRulesetMembers();
  const metadata = (chat?.metadata ?? {}) as Record<string, unknown>;
  const news = companyFromMetadata(metadata).news ?? [];
  // whoever has said they will go stands first, as long as they still think of it
  const loyalty = gameLoyaltyBook(metadata);
  const leaving = [...members, ...(roster?.reserves ?? [])].filter(({ name }) => {
    const held = gameLoyaltyOf(loyalty, name);
    return held.warned !== undefined && gameLoyaltyBand(held.value) === "leaving";
  });
  const swapOut = editing ? members.find((member) => member.id === picked) : undefined;
  return (
    <>
      <div className="gm-party">
        {members.map((member, index) => {
          const card = cards[member.id];
          const stored = storedCard?.(member.id);
          const facts = ofRuleset?.(stored);
          const told = memberClass(card, stored ? readMarinaraCardProgression(stored.marinara) : null, stored);
          const role = facts ? { name: told.name, level: facts.level } : told;
          const sheet = sheets?.[index];
          const movable = !!roster?.movable.has(member.id);
          return (
            <button
              key={member.id}
              type="button"
              className={cn("gm-window gm-member", editing && member.id === picked && "is-picked")}
              disabled={editing && !movable}
              aria-pressed={editing ? member.id === picked : undefined}
              onClick={() =>
                editing
                  ? setPicked(member.id === picked ? null : member.id)
                  : useGameMenuStore.getState().open("status", member.id)
              }
            >
              <MemberPortrait member={member} sheet={sheet} />
              <span className="gm-member__name">
                <b>{member.shownAs ?? member.name}</b>
                <small>
                  {role.name && role.level
                    ? t("game.menu.classLevel", { name: role.name, level: role.level })
                    : (role.name ??
                      (role.level
                        ? t("game.menu.level", { level: role.level })
                        : storedCard && !facts
                          ? t("game.menu.noClass")
                          : ""))}
                </small>
              </span>
              <span className="gm-member__bars">
                {(facts?.bars.slice(0, 3) ?? memberBars(card, stored, fighting)).map((bar) => (
                  <Bar key={bar.label ?? bar.kind} {...bar} />
                ))}
              </span>
              {sheet ? <PartyFigure key={sheet} sheet={sheet} view="card" /> : null}
            </button>
          );
        })}
      </div>
      <div className="gm-pair">
        {roster ? (
          <section className="gm-window gm-reserve" aria-label={t("game.roster.reserve")}>
            <h3>
              {t("game.roster.reserve")}
              <small>
                {t("game.menu.reserveCount", {
                  count: roster.reserves.length,
                  max: roster.companyMax - roster.size,
                })}
              </small>
            </h3>
            <ReserveList roster={roster} editing={editing} swapOut={swapOut} />
            <button
              type="button"
              className={cn("gm-button", editing && "is-primary")}
              onClick={() => {
                setPicked(null);
                setEditing(!editing);
              }}
            >
              {t(editing ? "game.menu.editDone" : "game.menu.editParty")}
              <Key name="R" />
            </button>
          </section>
        ) : null}
        {(bonds?.companions ?? 0) > 1 ? (
          <section className="gm-window gm-bonds">
            <h3>{t("game.bonds.title")}</h3>
            {bonds!.pairs.length ? (
              <ul>
                {bonds!.pairs.slice(0, 8).map((pair) => (
                  <li key={`${pair.a}|${pair.b}`} className={cn(pair.value <= -5 && "is-sour")}>
                    <b>{t("game.bonds.pair", { a: pair.a, b: pair.b })}</b>
                    <span>{pair.word || t(`game.bonds.${pair.band}`)}</span>
                    {pair.why ? <small>{pair.why}</small> : null}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="gm-muted">{t("game.bonds.none")}</p>
            )}
          </section>
        ) : null}
        <section className="gm-window">
          <h3>{t("game.menu.quest")}</h3>
          {quest ? (
            <button type="button" className="gm-plain" onClick={() => useGameMenuStore.getState().open("journal")}>
              <b>{quest.name}</b>
              {quest.next ? <span>{quest.next}</span> : null}
            </button>
          ) : (
            <p className="gm-muted">{t(questWaits ? "game.quests.next" : "game.menu.questNone")}</p>
          )}
          <h3>{t("game.menu.news")}</h3>
          {leaving.map((one) => (
            <p key={one.id} className="gm-warn">
              {t("game.menu.newsLeaving", { name: one.name })}
            </p>
          ))}
          {news.length ? (
            news
              .slice(-3)
              .reverse()
              .map((one) => (
                <p key={`${one.day}:${one.text}`} className="gm-muted">
                  {one.text}
                </p>
              ))
          ) : leaving.length ? null : (
            <p className="gm-muted">{t("game.menu.newsNone")}</p>
          )}
          <CombatPracticeLink />
        </section>
      </div>
    </>
  );
}
