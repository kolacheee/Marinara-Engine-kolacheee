import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import {
  SHIP_FURNITURE_FOR_SALE,
  shipFurnitureWhyNot,
  worldKitArtFamily,
  type ShipDeck,
  type ShipTopDeck,
} from "@marinara-engine/shared";
import { useChat } from "../../../hooks/use-chats";
import { useGameBerths } from "../../../hooks/use-game-berths";
import { useGameCompany } from "../../../hooks/use-game-company";
import { useGameShips, type GameShipView } from "../../../hooks/use-game-ships";
import { Hd2dRoomsPanel } from "../Hd2dRoomsPanel";
import { usePartyWalkers } from "../PartySpriteArt";

const ASSETS = "/hd2d/assets/";

/**
 * A deck walked like a building's rooms (shared ships/interior.ts shipDeck): WASD or a click to walk, and up the
 * ladder at the foot of the passage, the button, or Escape to leave. `note` says what is in the room the party stands
 * in; `onRoom` hears each room walked into. `dark` lights it by lamps only (a derelict).
 */
export function GameDeckWalk({
  chatId,
  deck,
  title,
  leave,
  dark = false,
  note,
  sleepers,
  tools,
  held,
  onCell,
  onRoom,
  onHatch,
  onClose,
}: {
  chatId: string;
  deck: ShipDeck | ShipTopDeck;
  title: string;
  leave: string;
  dark?: boolean;
  note?: (room: number) => ReactNode;
  /** Who sleeps in each room, by the deck's room order: their rooms are dressed to their taste (room-flair.js). */
  sleepers?: Array<Array<{ name: string; about?: string }>>;
  /** More buttons beside the way off (the Rooms list aboard a company ship). */
  tools?: ReactNode;
  /** Build mode aboard: the cell of the piece the player holds, marked on the floor. */
  held?: { x: number; y: number } | null;
  /** Build mode aboard: a click on a cell of the deck; true when it took the click. */
  onCell?: (x: number, y: number) => boolean;
  onRoom?: (room: number) => void;
  onHatch?: () => void;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const hostRef = useRef<HTMLDivElement>(null);
  const { data: chat } = useChat(chatId);
  const sheets = usePartyWalkers() ?? null;
  const [room, setRoom] = useState(-1);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  const roomRef = useRef(onRoom);
  roomRef.current = onRoom;
  const hatchRef = useRef(onHatch);
  hatchRef.current = onHatch;
  const cellRef = useRef(onCell);
  cellRef.current = onCell;
  const heldRef = useRef(held);
  heldRef.current = held;
  const sceneRef = useRef<{ mark(x?: number | null, y?: number | null): void } | null>(null);
  useEffect(() => sceneRef.current?.mark(held?.x, held?.y), [held?.x, held?.y]);
  const kit = (chat?.metadata as Record<string, unknown> | undefined)?.gameWorldKit as
    { id: string; family?: string } | undefined;
  const kitKey = kit ? `${kit.id}:${kit.family ?? ""}` : "";
  // the room names are read live, so renaming a room does not build the deck again
  const liveNames = useRef<string[]>([]);
  liveNames.current.splice(0, liveNames.current.length, ...deck.names);
  const deckKey = JSON.stringify({ ...deck, names: [] });

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let gone = false;
    let scene: { dispose(): void; mark(x?: number | null, y?: number | null): void } | null = null;
    setState("loading");
    void (async () => {
      try {
        (globalThis as { HD2D_ASSETS?: string }).HD2D_ASSETS = ASSETS;
        const [{ mountShipDeck }, { interiorKitFor }] = await Promise.all([
          import("../../../lib/hd2d/ship-deck.js"),
          import("../../../lib/hd2d/kits.js"),
        ]);
        if (gone) return;
        const made = await mountShipDeck(host, {
          deck: { ...deck, names: liveNames.current },
          kit: interiorKitFor(worldKitArtFamily(kit), kit?.id),
          sheets,
          dark,
          sleepers,
          onRoom: (index) => {
            setRoom(index);
            roomRef.current?.(index);
          },
          onExit: () => closeRef.current(),
          onHatch: () => hatchRef.current?.(),
          onCell: (x, y) => cellRef.current?.(x, y) ?? false,
        });
        if (gone) made.dispose();
        else {
          scene = made;
          sceneRef.current = made;
          made.mark(heldRef.current?.x, heldRef.current?.y);
          setState("ready");
        }
      } catch (error) {
        console.warn("ship deck", error);
        if (!gone) setState("failed");
      }
    })();
    return () => {
      gone = true;
      if (sceneRef.current === scene) sceneRef.current = null;
      scene?.dispose();
    };
    // the deck is built once for the ship and the setting; the party's sheets are read when it is built
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deckKey, JSON.stringify(sleepers ?? []), kitKey, dark]);

  // Escape leaves the deck, before the game menu hears it
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopImmediatePropagation();
      closeRef.current();
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, []);

  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={title} className="fixed inset-0 z-[80] bg-black">
      <div ref={hostRef} className="absolute inset-0" />
      <div className="gm-skin pointer-events-none absolute left-3 top-3 max-w-[min(32rem,90vw)] rounded border border-white/20 bg-black/70 px-3 py-2 text-white">
        <p className="font-semibold">{title}</p>
        {room >= 0 ? <p>{deck.names[room]}</p> : null}
        {room >= 0 && note ? note(room) : null}
        {state === "loading" ? <p role="status">{t("game.ships.deck.loading")}</p> : null}
        {state === "failed" ? <p role="alert">{t("game.ships.deck.failed")}</p> : null}
      </div>
      <div className="gm-skin absolute right-3 top-3 flex gap-2">
        {tools}
        <button type="button" className="gm-button" onClick={onClose}>
          {leave}
        </button>
      </div>
    </div>,
    document.body,
  );
}

/** Aboard one of the company's ships: the top deck first (its fittings, the hatch down), then below deck by the hatch,
 *  where the room the party stands in is named with who sleeps there (the Beds tab's assignment). The ladder below
 *  comes back up; the gangway off the top deck, the button or Escape leaves the ship. */
export function GameShipDeck({
  chatId,
  ship,
  inPort = false,
  onClose,
}: {
  chatId: string;
  ship: GameShipView;
  /** Furniture is bought only in a port. */
  inPort?: boolean;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const { data: beds } = useGameBerths(chatId);
  const [below, setBelow] = useState(false);
  const [roomsOpen, setRoomsOpen] = useState(false);
  const { change } = useGameShips(chatId);
  const { data: company } = useGameCompany(chatId);
  // build mode's Rooms list for the deck the party is on: each room's use and name (building-layout.ts), saved on the ship
  const floorHere = ship.roomsAboard?.find((floor) => floor.f === (below ? 0 : 1));
  // build mode aboard, part two: the furniture below deck moved, taken out or bought, saved in one go
  const [arrange, setArrange] = useState<{
    furniture: ShipDeck["furniture"];
    bought: string[];
    picked: number | null;
    why: string | null;
  } | null>(null);
  const [buying, setBuying] = useState<string>(SHIP_FURNITURE_FOR_SALE[0]);
  const onCell = (x: number, y: number) => {
    if (!arrange) return false;
    const at = arrange.furniture.findIndex((piece) => piece.x === x && piece.y === y);
    if (at >= 0) {
      setArrange({ ...arrange, picked: at === arrange.picked ? null : at, why: null });
      return true;
    }
    if (arrange.picked === null) return true;
    const moved = arrange.furniture.map((piece, n) => (n === arrange.picked ? { ...piece, x, y } : piece));
    const why = shipFurnitureWhyNot(ship.deck, moved);
    setArrange(why ? { ...arrange, why } : { ...arrange, furniture: moved, picked: null, why: null });
    return true;
  };
  const arranged = arrange ? { ...ship.deck, furniture: arrange.furniture } : ship.deck;
  const picked = arrange?.picked != null ? arrange.furniture[arrange.picked] : null;
  const tools = (
    <>
      {below && !arrange ? (
        <button
          type="button"
          className="gm-button"
          onClick={() => setArrange({ furniture: [...ship.deck.furniture], bought: [], picked: null, why: null })}
        >
          {t("game.ships.arrange.start")}
        </button>
      ) : null}
      <button
        type="button"
        className="gm-button"
        aria-pressed={roomsOpen}
        onClick={() => setRoomsOpen((open) => !open)}
      >
        {t("game.town3d.rooms.title")}
      </button>
    </>
  );
  const arrangePanel = arrange ? (
    <div className="gm-skin gm-window gm-card fixed bottom-3 left-3 z-[81] flex max-w-[min(34rem,94vw)] flex-col gap-2 p-3 text-white">
      <p className="font-semibold">{t("game.ships.arrange.title")}</p>
      <p>
        {picked
          ? t("game.ships.arrange.picked", { kind: picked.kind.replace(/_/g, " ") })
          : t("game.ships.arrange.hint")}
      </p>
      {!inPort ? <p className="gm-muted">{t("game.ships.arrange.buyInPort")}</p> : null}
      {arrange.why ? <p role="alert">{t("game.ships.arrange.cant", { why: arrange.why })}</p> : null}
      {change.error ? <p role="alert">{change.error.message}</p> : null}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          className="gm-button is-small"
          disabled={!picked}
          onClick={() =>
            setArrange({
              ...arrange,
              furniture: arrange.furniture.filter((_, n) => n !== arrange.picked),
              picked: null,
            })
          }
        >
          {t("game.ships.arrange.remove")}
        </button>
        <select
          value={buying}
          onChange={(event) => setBuying(event.target.value)}
          aria-label={t("game.ships.arrange.buyWhat")}
        >
          {SHIP_FURNITURE_FOR_SALE.map((kind) => (
            <option key={kind} value={kind}>
              {kind.replace(/_/g, " ")}
            </option>
          ))}
        </select>
        <button
          type="button"
          className="gm-button is-small"
          disabled={!inPort}
          title={inPort ? undefined : t("game.ships.arrange.buyInPort")}
          onClick={() => {
            // a bought piece goes on the first free floor cell; the player moves it from there
            for (let y = 0; y < ship.deck.height; y++)
              for (let x = 0; x < ship.deck.width; x++) {
                const furniture = [
                  ...arrange.furniture,
                  { x, y, kind: buying as ShipDeck["furniture"][number]["kind"] },
                ];
                if (shipFurnitureWhyNot(ship.deck, furniture)) continue;
                setArrange({
                  ...arrange,
                  furniture,
                  bought: [...arrange.bought, buying],
                  picked: furniture.length - 1,
                  why: null,
                });
                return;
              }
            setArrange({ ...arrange, why: t("game.ships.arrange.noRoom") });
          }}
        >
          {t("game.ships.arrange.buy")}
        </button>
      </div>
      {(() => {
        // bought pieces that still stand aboard: one bought and then removed again is not paid for
        const had = new Map<string, number>();
        for (const piece of ship.deck.furniture) had.set(piece.kind, (had.get(piece.kind) ?? 0) + 1);
        for (const piece of arrange.furniture) had.set(piece.kind, (had.get(piece.kind) ?? 0) - 1);
        return [...had.values()].some((n) => n < 0) ? (
          <p className="gm-muted">{t("game.ships.arrange.paidAtSave")}</p>
        ) : null;
      })()}
      <div className="flex gap-2">
        <button
          type="button"
          className="gm-button is-small"
          disabled={change.isPending}
          onClick={() =>
            change.mutate(
              { action: "furnish", shipId: ship.id, furniture: arrange.furniture, bought: arrange.bought },
              { onSuccess: () => setArrange(null) },
            )
          }
        >
          {t("game.ships.arrange.save")}
        </button>
        <button type="button" className="gm-button is-small" onClick={() => setArrange(null)}>
          {t("game.ships.arrange.cancel")}
        </button>
      </div>
    </div>
  ) : null;
  const roomsPanel = roomsOpen ? (
    // a screen-sized layer: the panel places itself in it as it does in a town (playtest 2027-01-02: it opened off screen)
    <div className="pointer-events-none fixed inset-0 z-[81]">
      <Hd2dRoomsPanel
        rooms={() => (floorHere ? { key: ship.id, floors: [floorHere] } : null)}
        buildingId={ship.id}
        layoutKey={JSON.stringify(floorHere ?? null)}
        busy={change.isPending}
        send={(action) =>
          change.mutate({ action: "room", shipId: ship.id, room: action.room, use: action.use, name: action.name })
        }
        onClose={() => setRoomsOpen(false)}
      />
    </div>
  ) : null;
  const namesIn = (room: number) => {
    const berth = ship.deck.berths[room];
    if (!berth) return [];
    return (
      beds?.lodgings
        .find((lodging) => lodging.id === `ship:${ship.id}`)
        ?.spaces.flatMap((space) => space.rooms)
        .find((each) => each.id === berth)?.sleepers ?? []
    );
  };
  // a sleeper's card text, for the taste their things are picked by
  const aboutOf = (name: string) => {
    const card = company?.reserves.find((each) => each.name === name)?.card;
    return card
      ? Object.values(card)
          .filter((value): value is string => typeof value === "string")
          .join(" ")
          .slice(0, 2000)
      : "";
  };
  const sleepers = ship.deck.berths.map((_, room) => namesIn(room).map((name) => ({ name, about: aboutOf(name) })));
  const sleepersIn = (room: number) => {
    if (!ship.deck.berths[room]) return null;
    const sleepers = namesIn(room);
    return (
      <p className="text-sm opacity-80">
        {sleepers.length ? t("game.ships.deck.sleepers", { names: sleepers.join(", ") }) : t("game.ships.deck.empty")}
      </p>
    );
  };
  const walk = below ? (
    <GameDeckWalk
      key="below"
      chatId={chatId}
      deck={arranged}
      onCell={onCell}
      held={picked}
      title={t("game.ships.deck.title", { ship: ship.called })}
      leave={t("game.ships.deck.up")}
      note={sleepersIn}
      sleepers={sleepers}
      tools={tools}
      onClose={() => setBelow(false)}
    />
  ) : (
    <GameDeckWalk
      key="top"
      chatId={chatId}
      deck={ship.top}
      title={t("game.ships.deck.topTitle", { ship: ship.called })}
      leave={t("game.ships.deck.ashore")}
      onHatch={() => setBelow(true)}
      tools={tools}
      onClose={onClose}
    />
  );
  return (
    <>
      {walk}
      {roomsPanel ? createPortal(roomsPanel, document.body) : null}
      {below && arrangePanel ? createPortal(arrangePanel, document.body) : null}
    </>
  );
}
