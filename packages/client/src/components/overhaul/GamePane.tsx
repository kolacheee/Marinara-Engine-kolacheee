import { CompanionNotes } from "./CompanionNotes";
import { GameCompanyOverview } from "../game/GameCompanyOverview";
import { CombatPracticeLink } from "../game/CombatPracticeLink";
import { GameCompanyProperty } from "../game/GameCompanyProperty";
import { useGameHiring } from "../../hooks/use-game-hiring";
import { companyFromMetadata, gameCompanyName, gameReservesFromMetadata } from "@marinara-engine/shared";
import { useChat } from "../../hooks/use-chats";
import { GameHiringBoard } from "../game/GameHiringBoard";
// ──────────────────────────────────────────────
// UI overhaul: Game Mode right pane (mockup "Game B")
//
// One pane on the right of the game with tabs for Party, Inventory, Journal,
// Map and Sessions. It replaces the floating bubbles over the scene; the rare
// tools (volume, assets, game data, checkpoints, retries, ending the session)
// moved into Chat settings > Game.
// ──────────────────────────────────────────────
import { onRovingTabsKeyDown } from "../../hooks/roving-tabs";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { avatarInitial } from "../../lib/avatar-initial";
import { BookOpen, Backpack, History, Map as MapIcon, ScrollText, Users, X } from "lucide-react";
import { GAME_OPEN_LOGS_EVENT } from "../game/game-actions";
import type { AvatarCrop, GameInventoryStack } from "@marinara-engine/shared";
import { cn, getAvatarCropStyle } from "../../lib/utils";
import { useOverhaulStore, type OverhaulGamePaneTab } from "../../stores/overhaul.store";
import { useUIStore } from "../../stores/ui.store";
import { useTranslation as useUiTranslation } from "react-i18next";
import { useGameModeStore } from "../../stores/game-mode.store";
import { useLocalizedUiText } from "../../localization/use-localized-ui-text";

/** The narrowest the game scene (narration, composer) may get beside the game pane before the pane floats. */
const GAME_SCENE_MIN_WIDTH = 520;
/** The pane's width (23.5rem in overhaul.css), for measuring while it is folded away. */
const GAME_PANE_REM = 23.5;
/** About how wide the chat list is, to tell whether it fits back in. */
const CHAT_LIST_REM = 20;

export interface OvGamePaneMember {
  id: string;
  name: string;
  avatarUrl?: string | null;
  avatarCrop?: AvatarCrop | null;
}

/** A companion kept in reserve, and what may be done about them now. */
export interface OvGamePaneRoster {
  /** Active members and their most, the player included; the company the same way. */
  active: number;
  size: number;
  company: number;
  companyMax: number;
  /** `hurt` is the health they are short of. */
  reserves: Array<OvGamePaneMember & { level?: number; className?: string; hurt?: number }>;
  /** Members who may be sent to the reserve (not the player, nor another room player). */
  movable: ReadonlySet<string>;
  campFull: boolean;
  /** A fight is on, or a move is on its way. */
  locked: boolean;
  /** Why nobody may join or leave now, when it is more than a move on its way. */
  lockedWhy?: "fighting" | "dungeon";
  onMove: (move: { rest?: string; call?: string }) => void;
}

export interface OvGamePaneCard {
  title: string;
  subtitle?: string;
  mood?: string;
  status?: string;
  level?: number;
  stats?: Array<{ name: string; value: number; max?: number; color?: string }>;
  /** What the engine holds them in (starving), told in words beside their status. */
  conditions?: string[];
  inventory?: Array<{ name: string; quantity?: number; location?: string }>;
  customFields?: Record<string, string>;
}

const TABS: Array<{ id: OverhaulGamePaneTab; label: string; icon: typeof Users }> = [
  { id: "party", label: "Party", icon: Users },
  { id: "inventory", label: "Inventory", icon: Backpack },
  { id: "journal", label: "Journal", icon: BookOpen },
  { id: "map", label: "Map", icon: MapIcon },
  { id: "sessions", label: "Sessions", icon: History },
];

const HP = /^(hp|health|hit points?|vitality)$/i;
const MP = /^(mp|mana|magic|energy|stamina|sp)$/i;

function findStat(card: OvGamePaneCard | undefined, pattern: RegExp) {
  return card?.stats?.find((stat) => pattern.test(stat.name.trim()));
}

function Meter({ stat }: { stat?: { value: number; max?: number; color?: string } }) {
  const { t: localizeUi } = useUiTranslation();
  if (!stat)
    return (
      <span className="ov-gpane__na" title={localizeUi("ui.overhaul.partytab.noStats")}>
        —
      </span>
    );
  const pct = stat.max ? Math.max(0, Math.min(100, (stat.value / stat.max) * 100)) : 100;
  return (
    <span className="ov-gpane__meter">
      <span>
        {stat.max
          ? localizeUi("ui.chat.roleplaysetupwizard.value1Value2", { value1: stat.value, value2: stat.max })
          : stat.value}
      </span>
      <i>
        <b style={{ width: `${pct}%`, background: stat.color || undefined }} />
      </i>
    </span>
  );
}

function Avatar({ member }: { member: OvGamePaneMember }) {
  return member.avatarUrl ? (
    <span className="ov-gpane__av">
      <img src={member.avatarUrl} alt="" style={getAvatarCropStyle(member.avatarCrop)} />
    </span>
  ) : (
    <span className="ov-gpane__av" data-mari-part="avatar-placeholder" data-role="assistant">
      {avatarInitial(member.name)}
    </span>
  );
}

/** Why the party can't change now: the pane's own word, else a fight or a dungeon the game's state shows. */
function rosterLockWhy(roster: OvGamePaneRoster, metadata: unknown): "fighting" | "dungeon" | undefined {
  if (roster.lockedWhy) return roster.lockedWhy;
  const meta = (typeof metadata === "string" ? safeJson(metadata) : metadata) as Record<string, unknown> | undefined;
  if (meta?.gameActiveState === "combat") return "fighting";
  if (meta?.gameDungeonMap) return "dungeon";
  return undefined;
}
function safeJson(raw: string): unknown {
  try {
    return JSON.parse(raw);
  } catch {
    return undefined;
  }
}

function ReserveList({ roster, selected }: { roster: OvGamePaneRoster; selected?: OvGamePaneMember }) {
  const { t } = useUiTranslation();
  const localize = useLocalizedUiText();
  const chatId = useGameModeStore((state) => state.activeSessionChatId);
  const { data: chat } = useChat(chatId);
  const why = rosterLockWhy(roster, chat?.metadata);
  const { data: hiring } = useGameHiring(chatId);
  const company = companyFromMetadata((chat?.metadata ?? {}) as Record<string, unknown>);
  const members = company.members;
  // Someone sent with a cart is on its road, not waiting at the post they left (playtest 2026-12-22).
  const riding = (id: string) => (company.carts ?? []).find((cart) => cart.trip?.members.includes(id))?.trip;
  // Held captive, or on a cart's road: they can't be called into the party until back.
  const away = (id: string) => (members[id]?.captive ? "captive" : riding(id) ? "elsewhere" : undefined);
  const posts = new Map(
    gameReservesFromMetadata(chat?.metadata).map(({ id, post }) => [
      id,
      members[id]?.captive
        ? t("game.company.heldAt", { place: members[id].captive.name })
        : riding(id)
          ? t("game.roster.onRoad", { place: riding(id)!.toName, day: Math.floor(riding(id)!.arrive / 1440) })
          : post.kind === "camp"
            ? t("game.roster.atCamp")
            : t("game.roster.atPlace", { place: hiring?.placeNames[post.placeId] ?? post.placeId }),
    ]),
  );
  if (!roster.reserves.length) return null;
  const full = roster.active >= roster.size;
  const swapOut = full && selected && roster.movable.has(selected.id) ? selected : undefined;
  return (
    <section className="ov-gpane__reserve" aria-label={t("game.roster.reserve")}>
      <p className="ov-gpane__label">{t("game.roster.reserve")}</p>
      {why ? (
        <p className="ov-gpane__none" role="status">
          {t(`game.roster.why.${why}`)}
        </p>
      ) : full && !swapOut ? (
        <p className="ov-gpane__none">{t("game.roster.pickToSwap")}</p>
      ) : null}
      <ul className="ov-gpane__list">
        {roster.reserves.map((reserve) => (
          <li key={reserve.id}>
            <span className="ov-gpane__who">
              <Avatar member={reserve} />
              <span>
                {reserve.name}
                <small>
                  {[
                    reserve.level ? t("game.roster.level", { level: reserve.level }) : null,
                    reserve.className,
                    reserve.hurt ? t("game.roster.hurt", { count: reserve.hurt }) : null,
                    posts.get(reserve.id) ?? t("game.roster.atCamp"),
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </small>
                <CompanionNotes name={reserve.name} metadata={chat?.metadata} />
                <button
                  type="button"
                  className="ov-gpane__link self-start"
                  aria-label={t("game.roster.sheetNamed", { name: reserve.name })}
                  onClick={() => useGameModeStore.getState().openCharacterSheet(reserve.id)}
                >
                  {localize("Open sheet")} ›
                </button>
              </span>
            </span>
            {full && !swapOut ? null : (
              <button
                type="button"
                className="ov-gpane__link"
                disabled={roster.locked || !!why || !!away(reserve.id)}
                title={
                  why
                    ? t(`game.roster.why.${why}`)
                    : away(reserve.id)
                      ? t(`game.roster.why.${away(reserve.id)}`)
                      : undefined
                }
                aria-label={
                  swapOut
                    ? t("game.roster.swapNamed", { out: swapOut.name, in: reserve.name })
                    : t("game.roster.joinNamed", { name: reserve.name })
                }
                onClick={() => roster.onMove({ ...(swapOut ? { rest: swapOut.id } : {}), call: reserve.id })}
              >
                {swapOut ? t("game.roster.swap", { name: swapOut.name }) : t("game.roster.join")}
              </button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function PartyTab({
  members,
  cards,
  inventory,
  onEditSheet,
  roster,
}: {
  members: OvGamePaneMember[];
  cards: Record<string, OvGamePaneCard>;
  inventory: GameInventoryStack[];
  onEditSheet?: (memberId: string) => (() => void) | undefined;
  roster?: OvGamePaneRoster;
}) {
  const { t: localizeUi } = useUiTranslation();
  const localize = useLocalizedUiText();
  const [picked, setPicked] = useState<string | null>(null);
  const chatId = useGameModeStore((state) => state.activeSessionChatId);
  const { data: chat } = useChat(chatId);
  const selected = members.find((member) => member.id === picked) ?? members[0];
  const lockWhy = roster ? rosterLockWhy(roster, chat?.metadata) : undefined;
  const companyName = gameCompanyName(chat?.metadata);
  if (!members.length) return <p className="ov-gpane__empty">{localizeUi("ui.overhaul.partytab.noPartyMembersYet")}</p>;
  const card = selected ? cards[selected.id] : undefined;
  // The player's own things name no holder.
  const carried = selected
    ? inventory.filter((stack) =>
        stack.holder ? stack.holder.toLowerCase() === selected.name.toLowerCase() : selected.id.startsWith("persona:"),
      )
    : [];
  const otherStats = (card?.stats ?? []).filter((stat) => !HP.test(stat.name.trim()) && !MP.test(stat.name.trim()));
  const editSheet = selected ? onEditSheet?.(selected.id) : undefined;
  return (
    <>
      {roster ? (
        <p className="ov-gpane__none">
          {localizeUi(companyName ? "game.roster.countsNamed" : "game.roster.counts", {
            name: companyName,
            active: roster.active,
            size: roster.size,
            company: roster.company,
            companyMax: roster.companyMax,
          })}{" "}
          <CombatPracticeLink />
          {/* always, a lone member too: the Books (rent, tax, purse) matter while anything is rented or owned (Sonnet
              company playtest, 2026-12-23: two buildings rented and no way to open the Books) */}
          <>
            {" "}
            <GameCompanyOverview
              active={members.map((member) => ({
                id: member.id,
                name: member.name,
                movable: roster.movable.has(member.id),
              }))}
              locked={roster.locked || roster.campFull || !!lockWhy}
              onRest={(id) => roster.onMove({ rest: id })}
            />
          </>
        </p>
      ) : null}
      <table className="ov-gpane__table">
        <thead>
          <tr>
            <th>{localizeUi("ui.overhaul.partytab.member")}</th>
            <th>{localizeUi("ui.chat.targetselection.hp")}</th>
            <th>{localizeUi("ui.game.gamecombatui.mp")}</th>
          </tr>
        </thead>
        <tbody>
          {members.map((member) => {
            const memberCard = cards[member.id];
            return (
              <tr
                key={member.id}
                className={cn(member.id === selected?.id && "is-on")}
                onClick={() => setPicked(member.id)}
              >
                <td>
                  <span className="ov-gpane__who">
                    <Avatar member={member} />
                    <span>
                      {member.name}
                      {memberCard?.subtitle || memberCard?.level ? (
                        <small>
                          {[memberCard.subtitle, memberCard.level ? `Lv ${memberCard.level}` : null]
                            .filter(Boolean)
                            .join(" · ")}
                        </small>
                      ) : null}
                    </span>
                  </span>
                </td>
                <td>
                  <Meter stat={findStat(memberCard, HP)} />
                </td>
                <td>
                  <Meter stat={findStat(memberCard, MP)} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {selected ? (
        <div className="ov-gpane__detail">
          <div className="ov-gpane__detail-head">
            <p className="ov-gpane__label">{selected.name}</p>
            {/* The full character sheet (MRPG classes, skills and gear live there); the party bar that
                opened it is hidden in this layout. */}
            {card ? (
              <button
                type="button"
                className="ov-gpane__link"
                onClick={() => useGameModeStore.getState().openCharacterSheet(selected.id)}
              >
                {localize("Open sheet")} ›
              </button>
            ) : null}
            {roster?.movable.has(selected.id) ? (
              <button
                type="button"
                className="ov-gpane__link"
                disabled={roster.locked || roster.campFull || !!lockWhy}
                title={
                  lockWhy
                    ? localizeUi(`game.roster.why.${lockWhy}`)
                    : roster.campFull
                      ? localizeUi("game.roster.why.crowded")
                      : undefined
                }
                onClick={() => roster.onMove({ rest: selected.id })}
              >
                {localizeUi("game.roster.rest")}
              </button>
            ) : null}
            {editSheet ? (
              <button type="button" className="ov-gpane__link" onClick={editSheet}>
                {localizeUi("ui.overhaul.partytab.editSheet")} ›
              </button>
            ) : null}
          </div>
          {!card?.stats?.length ? <p className="ov-gpane__none">{localizeUi("ui.overhaul.partytab.noStats")}</p> : null}
          {otherStats.length ? (
            <div className="ov-gpane__stats">
              {otherStats.map((stat) => (
                <span key={stat.name}>
                  <small>{stat.name}</small>
                  <b>
                    {stat.max
                      ? localizeUi("ui.chat.roleplaysetupwizard.value1Value2", { value1: stat.value, value2: stat.max })
                      : stat.value}
                  </b>
                </span>
              ))}
            </div>
          ) : null}
          {card?.status || card?.mood || card?.conditions?.length ? (
            <>
              <p className="ov-gpane__label">{localizeUi("game.ruleset.sheet.conditions")}</p>
              <div className="ov-gpane__chips">
                {[...(card.conditions ?? []), card.status, card.mood].filter(Boolean).map((value) => (
                  <span key={value}>{value}</span>
                ))}
              </div>
            </>
          ) : null}
          {card?.customFields && Object.keys(card.customFields).length ? (
            <dl className="ov-gpane__fields">
              {Object.entries(card.customFields).map(([key, value]) => (
                <div key={key}>
                  <dt>{key}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          {carried.length || card?.inventory?.length ? (
            <>
              <p className="ov-gpane__label">{localizeUi("ui.overhaul.partytab.carrying")}</p>
              <ul className="ov-gpane__list">
                {(carried.length
                  ? carried.map((stack) => ({
                      key: stack.id,
                      name: stack.nickname || stack.name,
                      quantity: stack.quantity,
                      note: [
                        stack.quality ? localizeUi(`game.quality.${stack.quality}`) : "",
                        stack.equipped ? "Equipped" : "",
                      ]
                        .filter(Boolean)
                        .join(", "),
                    }))
                  : (card?.inventory ?? []).map((item, index) => ({
                      key: `${item.name}-${index}`,
                      name: item.name,
                      quantity: item.quantity ?? 1,
                      note: item.location ?? "",
                    }))
                ).map((item) => (
                  <li key={item.key}>
                    <span>{item.name}</span>
                    {item.quantity > 1 ? <small>×{item.quantity}</small> : null}
                    {item.note ? <em>{item.note}</em> : null}
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </div>
      ) : null}
      {roster ? <ReserveList roster={roster} selected={selected} /> : null}
    </>
  );
}

function InventoryTab({
  inventory,
  playerName,
  onOpenInventory,
}: {
  inventory: GameInventoryStack[];
  playerName: string;
  onOpenInventory?: () => void;
}) {
  const { t: localizeUi } = useUiTranslation();
  const groups = useMemo(() => {
    const byHolder = new Map<string, GameInventoryStack[]>();
    for (const stack of inventory) {
      const holder = stack.holder || playerName;
      byHolder.set(holder, [...(byHolder.get(holder) ?? []), stack]);
    }
    return [...byHolder.entries()];
  }, [inventory, playerName]);
  return (
    <>
      <div className="ov-gpane__bar">
        <span>
          {inventory.length}{" "}
          {inventory.length === 1
            ? localizeUi("ui.game.gameinventory.item")
            : localizeUi("ui.panels.importsettings.items")}
        </span>
        {onOpenInventory ? (
          <button type="button" className="ov-edbtn" onClick={onOpenInventory}>
            {localizeUi("ui.overhaul.inventorytab.openInventory")}
          </button>
        ) : null}
      </div>
      {groups.length ? (
        groups.map(([holder, stacks]) => (
          <div key={holder}>
            <p className="ov-gpane__label">{holder}</p>
            <ul className="ov-gpane__list">
              {stacks.map((stack) => (
                <li key={stack.id}>
                  <span>{stack.nickname || stack.name}</span>
                  {stack.quantity > 1 ? <small>×{stack.quantity}</small> : null}
                  {stack.equipped ? <em>{localizeUi("ui.game.gameinventory.equipped")}</em> : null}
                </li>
              ))}
            </ul>
          </div>
        ))
      ) : (
        <p className="ov-gpane__empty">{localizeUi("ui.overhaul.inventorytab.theInventoryIsEmpty")}</p>
      )}
    </>
  );
}

export function OvGamePane({
  members,
  cards,
  inventory,
  playerName,
  onOpenInventory,
  inventoryPanel,
  onEditSheet,
  roster,
  heading,
  journal,
  map,
  sessions,
}: {
  members: OvGamePaneMember[];
  cards: Record<string, OvGamePaneCard>;
  inventory: GameInventoryStack[];
  playerName: string;
  onOpenInventory?: () => void;
  /** The whole inventory (items, bags, the item editor), shown in the Inventory tab in place of its list. */
  inventoryPanel?: ReactNode;
  /** Opens a member's Game Mode sheet; returns nothing for members without one (NPCs). */
  onEditSheet?: (memberId: string) => (() => void) | undefined;
  /** The company: party size, and who is in reserve. */
  roster?: OvGamePaneRoster;
  /** Day, place and session, shown over the tabs. */
  heading: ReactNode;
  journal: ReactNode;
  map: ReactNode;
  sessions: ReactNode;
}) {
  const { t: localizeUi } = useUiTranslation();
  const localize = useLocalizedUiText();
  const open = useOverhaulStore((state) => state.gamePaneOpen);
  const tab = useOverhaulStore((state) => state.gamePaneTab);
  const setTab = useOverhaulStore((state) => state.setGamePaneTab);
  const setOpen = useOverhaulStore((state) => state.setGamePaneOpen);
  // When the Library or the chat list (or a narrow window) leaves the scene under GAME_SCENE_MIN_WIDTH beside
  // the pane, the pane folds away to its top-bar button and comes back by itself once there is room again
  // (user panel 3, PG1: floating over the scene, it cut the narration off mid-sentence). Opened again while
  // there is no room, it floats over the scene with a clear edge, the narration keeps to the uncovered part,
  // and a click in the scene folds it away again.
  const forced = useOverhaulStore((state) => state.gamePaneForced);
  const setForced = useOverhaulStore((state) => state.setGamePaneForced);
  const setMadeRoom = useOverhaulStore((state) => state.setGamePaneMadeRoom);
  const paneRef = useRef<HTMLElement | null>(null);
  const probeRef = useRef<HTMLSpanElement | null>(null);
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const host = (paneRef.current ?? probeRef.current)?.parentElement;
    if (!open || !host) return;
    if (getComputedStyle(host).position === "static") host.style.position = "relative";
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const measure = () => {
      const paneWidth = paneRef.current?.offsetWidth || GAME_PANE_REM * rem;
      const room = host.clientWidth - paneWidth;
      // A little slack before it comes back, so dragging the window edge doesn't flicker it.
      setNarrow((was) => (was ? room < GAME_SCENE_MIN_WIDTH + 32 : room < GAME_SCENE_MIN_WIDTH));
      // Opened with room to spare: the "float it" request from the top-bar button isn't needed, and
      // must not make it float later when the Library opens (it folds then, as before).
      if (room >= GAME_SCENE_MIN_WIDTH && useOverhaulStore.getState().gamePaneForced) setForced(false);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(host);
    return () => observer.disconnect();
  }, [open, forced, setForced]);
  useEffect(() => {
    if (!narrow) setForced(false);
  }, [narrow, setForced]);
  // Opened again while there is no room: fold the chat list away first, so the pane can sit beside the scene.
  // The chat list comes back by itself once there is room for all three again (the Library closed).
  const hidListRef = useRef(false);
  const listWidthRef = useRef(0);
  // The right sidebar (Chats / Library) too: on a tablet held sideways it left the scene a 330px column
  // beside the pane (phone panel p8-24). It comes back when the game pane is hidden again.
  const hidSidebarRef = useRef(false);
  useEffect(() => {
    if (!forced || !narrow) return;
    const ui = useUIStore.getState();
    if (ui.sidebarOpen) {
      // The chat list sits left of the game, so how far the game starts from the left is the list's width.
      listWidthRef.current = (paneRef.current ?? probeRef.current)?.parentElement?.getBoundingClientRect().left ?? 0;
      hidListRef.current = true;
      ui.setSidebarOpen(false);
    }
    if (ui.rightPanelOpen) {
      hidSidebarRef.current = true;
      ui.closeRightPanel();
    }
  }, [forced, narrow]);
  useEffect(() => {
    if (open) return;
    if (!hidSidebarRef.current) return;
    hidSidebarRef.current = false;
    const ui = useUIStore.getState();
    if (!ui.rightPanelOpen) ui.openRightPanel(ui.rightPanel);
  }, [open]);
  useEffect(
    () => () => {
      // Leaving the game: the sidebar the pane folded away comes back.
      if (!hidSidebarRef.current) return;
      const ui = useUIStore.getState();
      if (!ui.rightPanelOpen) ui.openRightPanel(ui.rightPanel);
    },
    [],
  );
  useEffect(() => {
    const host = (paneRef.current ?? probeRef.current)?.parentElement;
    if (!open || !host) return;
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const check = () => {
      if (!hidListRef.current) return;
      const ui = useUIStore.getState();
      if (ui.sidebarOpen) {
        hidListRef.current = false;
        return;
      }
      const paneWidth = paneRef.current?.offsetWidth || GAME_PANE_REM * rem;
      const listWidth = listWidthRef.current || CHAT_LIST_REM * rem;
      if (host.clientWidth - paneWidth - listWidth >= GAME_SCENE_MIN_WIDTH + 16) {
        hidListRef.current = false;
        ui.setSidebarOpen(true);
      }
    };
    const observer = new ResizeObserver(check);
    observer.observe(host);
    return () => observer.disconnect();
  }, [open]);
  const madeRoom = open && narrow && !forced;
  const overlay = open && narrow && forced;
  useEffect(() => {
    setMadeRoom(madeRoom);
  }, [madeRoom, setMadeRoom]);
  useEffect(() => () => setMadeRoom(false), [setMadeRoom]);
  // Floating: the narration keeps to the part of the scene the pane doesn't cover, and a click there folds it.
  useEffect(() => {
    const pane = paneRef.current;
    const host = pane?.parentElement;
    if (!overlay || !pane || !host) return;
    host.classList.add("is-pane-over");
    host.style.setProperty("--ov-gpane-cover", `${pane.offsetWidth}px`);
    const onPointerDown = (event: PointerEvent) => {
      if (pane.contains(event.target as Node)) return;
      if (!host.contains(event.target as Node)) return;
      // Typing your action, or any button in the scene (Next, Logs, Inventory, Combat), keeps the pane up:
      // only a tap on the scene itself folds it (keyboard QC round 2, TLR4).
      if (
        (event.target as Element).closest?.(
          "textarea, input, select, button, a, [role='button'], [data-chat-composer], [data-mari-part='composer']",
        )
      )
        return;
      setForced(false);
    };
    host.addEventListener("pointerdown", onPointerDown);
    return () => {
      host.classList.remove("is-pane-over");
      host.style.removeProperty("--ov-gpane-cover");
      host.removeEventListener("pointerdown", onPointerDown);
    };
  }, [overlay, setForced]);
  if (!open) return null;
  if (madeRoom) return <span ref={probeRef} className="ov-gpane-probe" hidden />;
  return (
    <aside
      ref={paneRef}
      className={cn("ov-gpane", overlay && "is-overlay")}
      data-chat-side-obstacle=""
      aria-label={localizeUi("ui.overhaul.ovgamepane.gamePane")}
    >
      <div className="ov-gpane__head">
        <div className="ov-gpane__where">{heading}</div>
        {/* The narration log, which the tools under the narration and the phone's Actions sheet open too, so it is
            reachable from here like Journal is from there (phone panel p8-08). */}
        <button
          type="button"
          className="ov-gpane__logs"
          onClick={() => window.dispatchEvent(new Event(GAME_OPEN_LOGS_EVENT))}
        >
          <ScrollText size={14} aria-hidden="true" />
          {localizeUi("ui.game.gamesurfacecomponent.logs")}
        </button>
        <button
          type="button"
          aria-label={localizeUi("ui.overhaul.ovgamepane.hideGamePane")}
          title={localizeUi("ui.overhaul.ovgamepane.hideGamePane")}
          onClick={() => setOpen(false)}
        >
          <X size={14} />
        </button>
      </div>
      <div className="ov-gpane__tabs" role="tablist" onKeyDown={(event) => onRovingTabsKeyDown(event)}>
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            tabIndex={tab === id ? 0 : -1}
            className={cn(tab === id && "is-on")}
            onClick={() => setTab(id)}
          >
            <Icon size={14} aria-hidden="true" />
            {localize(label)}
          </button>
        ))}
      </div>
      <div
        className={cn("ov-gpane__body", `is-${tab}`, tab === "inventory" && inventoryPanel && "is-panel")}
        role="tabpanel"
      >
        {tab === "party" ? (
          <>
            <PartyTab members={members} cards={cards} inventory={inventory} onEditSheet={onEditSheet} roster={roster} />
            <GameHiringBoard />
            <GameCompanyProperty />
          </>
        ) : null}
        {tab === "inventory"
          ? (inventoryPanel ?? (
              <InventoryTab inventory={inventory} playerName={playerName} onOpenInventory={onOpenInventory} />
            ))
          : null}
        {tab === "journal" ? journal : null}
        {tab === "map" ? map : null}
        {tab === "sessions" ? sessions : null}
      </div>
    </aside>
  );
}
