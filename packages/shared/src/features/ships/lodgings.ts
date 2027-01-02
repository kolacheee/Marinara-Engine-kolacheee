// Where the company sleeps (berths.ts), read from a game: the ship the company lives on, with the party and those in
// camp aboard, and the buildings at each place, with those posted there. The nights' loyalty is worked out here too,
// for the server's daily loyalty (game-loyalty.service.ts).
import { activeGamePartyCards, GAME_CAMP_RESERVES, gameReservesFromMetadata } from "../game-companion-roster.js";
import {
  companyAway,
  companyBuildingBeds,
  companyBuildingComfort,
  companyFromMetadata,
  companyLaidUp,
} from "../game-company.js";
import { gameShipFightFromMetadata } from "./fight.js";
import { buildingLayoutSleepRooms } from "../building-layout.js";
import { gameBondBook } from "../game-bonds.js";
import { gameLoyaltyMove, type GameLoyaltyBook } from "../game-loyalty.js";
import {
  berthsFromMetadata,
  buildingSleepSpace,
  lodgingAutoBerths,
  lodgingBerths,
  lodgingNight,
  shipLodgingRoom,
  shipSleepSpace,
  type Lodging,
  type NightSlept,
} from "./berths.js";
import { shipState, shipsFromMetadata, type GameShip } from "./ships.js";
import { shipDeck, shipRooms } from "./interior.js";

/** A ship's sleeping rooms called what the player named them in build mode. */
function shipNamedSleepSpace(ship: GameShip) {
  const space = shipSleepSpace(ship);
  if (!ship.layout) return space;
  const named = new Map(
    shipRooms(ship, shipDeck(ship))
      .filter((room) => room.named)
      .map((room) => [room.id, room.name]),
  );
  return { ...space, rooms: space.rooms.map((room) => ({ ...room, label: named.get(room.id) ?? room.label })) };
}

/** The ship the company lives on: its first that can sail, else its first. */
export function companyHomeShip(meta: Record<string, unknown>): GameShip | undefined {
  // a ship sailing for the company's trade (trade.ts) is not the party's to live on
  const ships = shipsFromMetadata(meta).filter((ship) => !ship.trader);
  return ships.find((ship) => shipState(ship) !== "crippled") ?? ships[0];
}

const partyNames = (meta: Record<string, unknown>) =>
  activeGamePartyCards(meta).flatMap((card) =>
    typeof card.name === "string" && card.name.trim() ? [card.name.trim()] : [],
  );

/** Who is aboard the company's ship: the player and the active party, and of the companions following the party in
 *  camp only as many as the ship sleeps (hotbeds and all). A ship that carries the company's trade needs beds only for
 *  those on board (the owner 2027-01-02): the rest keep camp as they would without a ship, and companions posted to
 *  a place live there. */
export function shipAboard(meta: Record<string, unknown>, player?: string | null): string[] {
  const ship = companyHomeShip(meta);
  if (!ship) return [];
  const members = companyFromMetadata(meta).members;
  const party = [...new Set([...(player?.trim() ? [player.trim()] : []), ...partyNames(meta)])];
  const room = Math.max(0, shipLodgingRoom(ship) - party.length);
  const camp = gameReservesFromMetadata(meta)
    .filter((r) => r.post.kind === "camp" && !members[r.id]?.captive && !party.includes(r.name))
    .map((r) => r.name)
    .slice(0, room);
  return [...party, ...camp];
}

/** Every place the company sleeps, with who sleeps there. `player` joins the party aboard the ship. */
export function companyLodgings(meta: Record<string, unknown>, player?: string | null): Lodging[] {
  const out: Lodging[] = [];
  const reserves = gameReservesFromMetadata(meta);
  const members = companyFromMetadata(meta).members;
  const free = reserves.filter((r) => !members[r.id]?.captive);
  const ship = companyHomeShip(meta);
  if (ship)
    out.push({
      id: `ship:${ship.id}`,
      label: ship.name || ship.item,
      spaces: [shipNamedSleepSpace(ship)],
      people: shipAboard(meta, player),
    });
  const company = companyFromMetadata(meta);
  const places = new Map<string, Lodging>();
  company.buildings.forEach((b) => {
    const beds = companyBuildingBeds(b);
    if (b.lapsed || b.seized || !beds) return;
    const lodging = places.get(b.placeId) ?? {
      id: `place:${b.placeId}`,
      label: b.placeId,
      spaces: [],
      people: free.filter((r) => r.post.kind === "place" && r.post.placeId === b.placeId).map((r) => r.name),
    };
    lodging.spaces.push(
      buildingSleepSpace({
        id: `${b.placeId}:${b.words
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .slice(0, 40)}`,
        label: b.tradeName || b.words,
        beds,
        comfort: companyBuildingComfort(b),
        rooms: buildingLayoutSleepRooms(b.layout),
      }),
    );
    places.set(b.placeId, lodging);
  });
  return [...out, ...places.values()];
}

/** Where everybody sleeps now: as the player put them, and the rest placed where it upsets the fewest. */
export function companyBerthsNow(meta: Record<string, unknown>, lodging: Lodging) {
  const kept = lodgingBerths(lodging, berthsFromMetadata(meta));
  const placed = new Set(
    Object.values(kept)
      .flatMap((rooms) => Object.values(rooms))
      .flat()
      .map((name) => name.toLowerCase()),
  );
  const left = lodging.people.filter((name) => !placed.has(name.toLowerCase()));
  if (!left.length) return kept;
  // the unplaced go where the automatic placing would put them, around those already placed
  const auto = lodgingAutoBerths(lodging, gameBondBook(meta));
  for (const [space, rooms] of Object.entries(auto))
    for (const [room, names] of Object.entries(rooms))
      for (const name of names)
        if (left.some((one) => one.toLowerCase() === name.toLowerCase())) {
          const into = (kept[space]![room] ??= []);
          const beds =
            lodging.spaces.find((each) => each.id === space)?.rooms.find((each) => each.id === room)?.beds ?? 0;
          if (into.length < beds * 2) into.push(name);
        }
  return kept;
}

/** The camp's room for reserves: four, or with a ship as many as its beds take, hotbeds and all, less the party. */
export function gameCampSize(meta: Record<string, unknown>): number {
  const ship = companyHomeShip(meta);
  if (!ship) return GAME_CAMP_RESERVES;
  return Math.max(GAME_CAMP_RESERVES, shipLodgingRoom(ship) - partyNames(meta).length - 1);
}

/** The nights since the last look, for loyalty: each companion's nights move it by how they slept, at most a week of
 *  them at once. The player (`player`) has no loyalty. */
export function lodgingsNights(
  meta: Record<string, unknown>,
  book: GameLoyaltyBook,
  nights: number,
  player?: string | null,
): { book: GameLoyaltyBook; slept: NightSlept[] } {
  const bonds = gameBondBook(meta);
  const slept: NightSlept[] = [];
  let next = book;
  const times = Math.max(0, Math.min(7, nights));
  for (const lodging of companyLodgings(meta, player)) {
    const night = lodgingNight(lodging, companyBerthsNow(meta, lodging), bonds);
    slept.push(...night);
    for (const one of night) {
      if (!one.by || !times || one.name.toLowerCase() === player?.trim().toLowerCase()) continue;
      next = gameLoyaltyMove(next, one.name, one.by * times).book;
    }
  }
  return { book: next, slept };
}

/** The company's people living aboard its ship (those in camp, when it has one) who fight on deck when it is boarded:
 *  only while `lastReply`, the story's last reply, is the turn the Engine wrote to start that deck fight. */
export function shipCrewAboard(meta: Record<string, unknown>, lastReply: string | undefined) {
  const held = gameShipFightFromMetadata(meta);
  if (!held?.deckTurn || !lastReply || held.deckTurn.trim() !== lastReply.trim() || !companyHomeShip(meta)) return [];
  const company = companyFromMetadata(meta);
  const aboard = new Set(shipAboard(meta));
  return gameReservesFromMetadata(meta).filter(
    (r) =>
      !!r.card &&
      aboard.has(r.name) &&
      r.post.kind === "camp" &&
      !company.members[r.id]?.captive &&
      !companyLaidUp(r) &&
      !companyAway(company, r.id),
  );
}
