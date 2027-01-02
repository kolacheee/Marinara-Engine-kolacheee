import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { worldKitArtFamily, type ShipDeck, type ShipTopDeck } from "@marinara-engine/shared";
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
    let scene: { dispose(): void } | null = null;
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
        });
        if (gone) made.dispose();
        else {
          scene = made;
          setState("ready");
        }
      } catch (error) {
        console.warn("ship deck", error);
        if (!gone) setState("failed");
      }
    })();
    return () => {
      gone = true;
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
export function GameShipDeck({ chatId, ship, onClose }: { chatId: string; ship: GameShipView; onClose: () => void }) {
  const { t } = useTranslation();
  const { data: beds } = useGameBerths(chatId);
  const [below, setBelow] = useState(false);
  const [roomsOpen, setRoomsOpen] = useState(false);
  const { change } = useGameShips(chatId);
  const { data: company } = useGameCompany(chatId);
  // build mode's Rooms list for the deck the party is on: each room's use and name (building-layout.ts), saved on the ship
  const floorHere = ship.roomsAboard?.find((floor) => floor.f === (below ? 0 : 1));
  const tools = (
    <button type="button" className="gm-button" aria-pressed={roomsOpen} onClick={() => setRoomsOpen((open) => !open)}>
      {t("game.town3d.rooms.title")}
    </button>
  );
  const roomsPanel = roomsOpen ? (
    <div className="fixed right-3 top-16 z-[81] max-h-[80vh] overflow-auto">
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
      deck={ship.deck}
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
    </>
  );
}
