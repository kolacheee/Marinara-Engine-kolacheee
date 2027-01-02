// The top deck of a company's ship (the owner 2027-01-02: "is there a viewer for above deck?"): the open weather deck
// of a sailing ship, with its masts, wheel, guns, capstan and the hatch down; a steamer's or a motor ship's deck with the
// wheelhouse and funnel; a starship's bridge. Laid out in the same shape as the deck below (interior.ts), so the client
// builds and walks it the same way. Each fitting a hand can work is a post (the watches use them). Pure: the same ship
// gives the same deck.
import type { WorldFurniture, WorldInterior } from "../world/interior.js";
import { shipHullClass, type GameShip } from "./ships.js";

/** What a hand does at a fitting: steers, works the sails, keeps watch, serves the guns, works the anchor, minds the
 *  engine, watches the scopes, keeps the radio, or commands. */
export type ShipWorkPost =
  "helm" | "sails" | "lookout" | "guns" | "anchor" | "engine" | "sensors" | "comms" | "command";

export type ShipFittingKind =
  | "mast"
  | "wheel"
  | "cannon"
  | "capstan"
  | "hatch"
  | "boat"
  | "funnel"
  | "telegraph"
  | "deckgun"
  | "helm_console"
  | "station"
  | "captain_chair"
  | "perch";

export interface ShipFitting {
  x: number;
  y: number;
  kind: ShipFittingKind;
  /** The side a gun points out of, or a console faces: "n" the far side, "s" the near side, "e" the bow. */
  face?: "n" | "s" | "e";
  post?: ShipWorkPost;
}

export interface ShipTopDeck extends WorldInterior {
  names: string[];
  /** Whether each room is open to the sky (the weather deck) or roofed (a wheelhouse, a bridge). */
  open: boolean[];
  fittings: ShipFitting[];
  /** The way down below (the deck below's ladder comes up here). */
  hatch: { x: number; y: number };
  era: "sea" | "engine" | "space";
  /** What the ship is at its bow: the deck narrows to it, the bow at the east. */
  kind: "sail" | "steam" | "scrap" | "space";
}

const SAIL_LINES = new Set(["sail", "longship", "dhow", "eastern"]);

/** The top deck of a company's ship. */
export function shipTopDeck(ship: GameShip): ShipTopDeck {
  const hull = shipHullClass(ship.hullClass)!;
  const kind: ShipTopDeck["kind"] = SAIL_LINES.has(hull.line)
    ? "sail"
    : hull.line === "space"
      ? "space"
      : hull.line === "scrap"
        ? "scrap"
        : "steam";
  const era = kind === "sail" ? "sea" : kind === "space" ? "space" : "engine";
  const size = hull.size;
  // the deck runs west (stern) to east (bow), the near side its front row; a back wall two rows deep as below
  const TOP = 2;
  const beam = size >= 3 ? 7 : 5;
  const length = (kind === "space" ? 9 : 11) + size * 3;
  const width = length + 2;
  const height = TOP + beam + 2;
  const ground = Array.from({ length: width * height }, () => "#");
  const at = (x: number, y: number) => y * width + x;
  const first = TOP;
  const last = TOP + beam - 1;
  const mid = TOP + Math.floor(beam / 2);
  // the bow narrows: a row off each side for each of the last columns, down to three rows across
  const taper = Math.floor(beam / 2) - 1;
  const rows = (x: number) => {
    const fromBow = width - 2 - x;
    const cut = Math.max(0, taper - fromBow);
    return [first + cut, last - cut] as const;
  };
  const deckCells: number[] = [];
  for (let x = 1; x <= length; x++) {
    const [y0, y1] = rows(x);
    for (let y = y0; y <= y1; y++) {
      ground[at(x, y)] = ".";
      deckCells.push(at(x, y));
    }
  }
  const fittings: ShipFitting[] = [];
  const furniture: WorldInterior["furniture"] = [];
  const fit = (x: number, y: number, what: ShipFittingKind, post?: ShipWorkPost, face?: ShipFitting["face"]) =>
    fittings.push({ x, y, kind: what, ...(post ? { post } : {}), ...(face ? { face } : {}) });
  const put = (x: number, y: number, what: WorldFurniture) => furniture.push({ x, y, kind: what });
  const taken = new Set<number>();
  const free = (x: number, y: number) => ground[at(x, y)] === "." && !taken.has(at(x, y));
  const take = (x: number, y: number) => taken.add(at(x, y));
  // the gangway: a gap in the near bulwark amidships (the way ashore, or the airlock)
  const doorX = Math.floor(length / 2) - 1;
  ground[at(doorX, height - 1)] = "D";
  for (let y = last + 1; y < height - 1; y++) ground[at(doorX, y)] = ".";
  for (let y = last + 1; y < height - 1; y++) deckCells.push(at(doorX, y));
  take(doorX, last);
  const hatch = { x: Math.floor(length / 2) + 1, y: mid + 1 };

  const rooms: ShipTopDeck["rooms"] = [];
  const names: string[] = [];
  const open: boolean[] = [];

  if (kind === "space") {
    // the bridge: the helm forward under the viewports, the captain's chair behind it, a station each side
    rooms.push({ x: 1, y: first, w: length, h: beam + (height - 1 - last - 1), use: "main", cells: deckCells });
    names.push("Bridge");
    open.push(false);
    const bow = length - taper - 1;
    fit(bow, mid, "helm_console", "helm", "e");
    fit(bow - 2, mid, "captain_chair", "command", "e");
    fit(bow - 2, first, "station", "sensors", "n");
    fit(bow - 4, first, "station", "comms", "n");
    fit(bow - 2, last, "station", "guns", "s");
    fit(bow - 4, last, "station", "engine", "s");
    fit(hatch.x, hatch.y, "hatch");
    put(1, first, "crate");
    put(2, first, "crate");
    put(1, last, "rack");
  } else {
    rooms.push({ x: 1, y: first, w: length, h: beam + (height - 1 - last - 1), use: "main", cells: deckCells });
    names.push("Top deck");
    open.push(true);
    fit(hatch.x, hatch.y, "hatch");
    take(hatch.x, hatch.y);
    if (kind === "sail") {
      // the wheel at the stern, the masts along the middle, the capstan before the mainmast, guns down both sides
      fit(2, mid, "wheel", "helm", "e");
      take(2, mid);
      const masts = size === 1 ? 1 : size <= 3 ? 2 : 3;
      const span = length - 6;
      for (let n = 0; n < masts; n++) {
        const x = 4 + Math.round(((n + 1) * span) / (masts + 1));
        fit(x, mid, "mast", n === masts - 1 ? "lookout" : "sails");
        take(x, mid);
      }
      const capX = [hatch.x + 2, hatch.x + 3, hatch.x - 2, hatch.x + 4].find((x) => free(x, mid) && x < length - taper);
      if (capX) {
        fit(capX, mid, "capstan", "anchor");
        take(capX, mid);
      }
      const guns = Math.min(length - 6, size * 2);
      for (let n = 0, x = 4; n < guns && x < length - taper - 1; x += 2) {
        for (const [y, face] of [
          [first, "n"],
          [last, "s"],
        ] as const)
          if (free(x, y)) {
            fit(x, y, "cannon", "guns", face);
            take(x, y);
          }
        n++;
      }
      if (size >= 2 && free(3, first + 1)) fit(3, first + 1, "boat");
    } else {
      // the wheelhouse aft (a roofed room with the wheel and the engine telegraph), the funnel before it on a
      // steamer, a gun at the bow; a scrap craft has a lookout's perch and drums of fuel instead of the wheelhouse
      if (kind === "steam") {
        const wh = { x: 2, y: first + 1, w: 3, h: beam - 2 };
        const cells: number[] = [];
        for (let y = wh.y; y < wh.y + wh.h; y++) for (let x = wh.x; x < wh.x + wh.w; x++) cells.push(at(x, y));
        // the wheelhouse's walls are the cells round it; its door faces the bow
        for (let y = wh.y - 1; y <= wh.y + wh.h; y++) for (let x = wh.x - 1; x <= wh.x + wh.w; x++) take(x, y);
        rooms.push({ x: wh.x, y: wh.y, w: wh.w, h: wh.h, use: "back", cells });
        names.push("Wheelhouse");
        open.push(false);
        fit(wh.x + 1, mid, "wheel", "helm", "e");
        fit(wh.x + 2, mid - 1, "telegraph", "engine", "e");
        if (size >= 2) {
          fit(wh.x + wh.w + 2, mid, "funnel");
          take(wh.x + wh.w + 2, mid);
        }
      } else {
        fit(2, mid, "wheel", "helm", "e");
        take(2, mid);
        fit(4, first, "perch", "lookout");
        take(4, first);
        put(5, first, "barrel");
        put(6, first, "barrel");
      }
      const gunX = length - taper - 2;
      fit(gunX, mid, "deckgun", "guns", "e");
      take(gunX, mid);
      if (size >= 3) {
        fit(Math.floor(length / 2) + 3, first, "deckgun", "guns", "n");
        take(Math.floor(length / 2) + 3, first);
      }
      if (size >= 2 && kind === "steam") fit(Math.floor(length / 2) - 2, first, "boat");
      fit(Math.floor(length / 2) + 4, mid, "perch", "lookout");
    }
    // stores lashed by the bow bulwark
    for (const x of [length - taper - 4, length - taper - 3])
      if (free(x, last)) put(x, last, x % 2 ? "barrel" : "crate");
  }

  // the wheelhouse is a room inside the deck: the deck's own cells are those no other room claims
  if (rooms.length > 1) {
    const claimed = new Set(rooms.slice(1).flatMap((room) => room.cells ?? []));
    rooms[0] = { ...rooms[0]!, cells: rooms[0]!.cells!.filter((cell) => !claimed.has(cell)) };
    // its walls stand on cells round it, and its door opens toward the bow
    const wh = rooms[1]!;
    for (let y = wh.y - 1; y <= wh.y + wh.h; y++)
      for (let x = wh.x - 1; x <= wh.x + wh.w; x++) {
        const inside = x >= wh.x && x < wh.x + wh.w && y >= wh.y && y < wh.y + wh.h;
        if (!inside && ground[at(x, y)] === "." && (x === wh.x - 1 ? false : true)) ground[at(x, y)] = "#";
      }
    ground[at(wh.x + wh.w, mid)] = "d";
    rooms[0] = { ...rooms[0]!, cells: rooms[0]!.cells!.filter((cell) => ground[cell] === ".") };
  }

  return {
    buildingId: `ship-top:${ship.id}`,
    use: "home",
    width,
    height,
    ground: ground.join(""),
    door: { x: doorX, y: height - 1 },
    rooms,
    furniture,
    decor: [],
    rugs: [],
    seats: {},
    names,
    open,
    fittings,
    hatch,
    era,
    kind,
  };
}
