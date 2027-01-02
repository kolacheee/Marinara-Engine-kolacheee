// The top deck of a company's ship (the owner 2027-01-02: "is there a viewer for above deck?"): the open weather deck
// of a sailing ship, with its masts, wheel, guns, capstan and the hatch down; a steamer's or a motor ship's deck with the
// wheelhouse and funnel; a starship's bridge. Laid out in the same shape as the deck below (interior.ts), so the client
// builds and walks it the same way. Each fitting a hand can work is a post (the watches use them). Pure: the same ship
// gives the same deck.
import type { WorldFurniture, WorldInterior } from "../world/interior.js";
import { shipBelongings, type ShipBelonging } from "./belongings.js";
import { shipHullClass, type GameShip } from "./ships.js";
import { shipUpgradeBonus } from "./upgrades.js";

/** What a hand does at a fitting: steers, works the sails, pulls an oar, keeps watch, serves the guns, works the
 *  anchor, minds the engine, watches the scopes, keeps the radio, or commands. */
export type ShipWorkPost =
  | "helm"
  | "sails"
  | "oars"
  | "lookout"
  | "guns"
  | "anchor"
  | "engine"
  | "sensors"
  | "comms"
  | "command"
  // below deck (interior.ts): the cook at the stove, the pumps, the carpenter's or engineer's bench, the sick bay, the
  // air plant
  | "cook"
  | "pumps"
  | "repair"
  | "medic"
  | "lifesupport";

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
  | "perch"
  // steering without a wheel: a longship's steering oar over the starboard quarter, a junk's or a dhow's tiller; a
  // longship's rowers each on their sea chest with an oar out through the strake
  | "steeringoar"
  | "tiller"
  | "oarbench"
  // below deck (interior.ts): the galley's stove, the bilge pump, the magazine's powder and shot, the carpenter's or
  // engineer's bench, a steamer's boiler and engine and coal bunker, a motor ship's engine and fuel, a starship's power
  // core and air plant, the surgeon's chest
  | "stove"
  | "pump"
  | "powder"
  | "shotrack"
  | "workbench"
  | "boiler"
  | "engine"
  | "coal"
  | "fueldrum"
  | "core"
  | "lifesupport"
  | "medchest"
  | "sickbed"
  // life aboard: the chart table, the heads' seats and the washstand
  | "charttable"
  | "privy"
  | "washstand"
  // what the crew lives with on deck: the compass by the wheel, the bell, the drinking cask, a bench, the hen coop, stern
  // lanterns, pin rails at the masts, lifebuoys and deck chairs on a steamer, a brazier and a tarp on a scrap craft, a
  // drinks station on a bridge
  | "binnacle"
  | "bell"
  | "scuttlebutt"
  | "bench"
  | "coop"
  | "lantern"
  | "pinrail"
  | "lifebuoy"
  | "deckchair"
  | "brazier"
  | "tarp"
  | "coffee";

export interface ShipFitting {
  x: number;
  y: number;
  kind: ShipFittingKind;
  /** The side a gun points out of, or a console faces: "n" the far side, "s" the near side, "e" the bow. */
  face?: "n" | "s" | "e";
  post?: ShipWorkPost;
  /** Where the hand working the post stands: kept clear of everything else. */
  stand?: { x: number; y: number };
  /** How many cells along the deck it takes (a ship's boat, a bench): it lies east from x. */
  long?: number;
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
  belongings: ShipBelonging[];
  /** The ship's line (ships.ts), for the shape of its hull: a longship's tall stem and stern post, a junk's high stern. */
  line: string;
  /** Decks raised above the waist (the owner 2027-01-02: "add verticality to ships so they look like actual ships"): the
   *  quarterdeck at the stern and the forecastle at the bow, each over whole columns `x0`..`x1`, `rise` cells up (a
   *  storey is about 1.3), reached by the stairs: waist cells by its edge that climb toward it. */
  raised: Array<{ x0: number; x1: number; rise: number; stairs: Array<{ x: number; y: number }> }>;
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
  // the deck runs west (stern) to east (bow), the near side its front row; a back wall two rows deep as below. Wide
  // enough that the hands at the guns, the wheel and the masts have room to work, with a way along each side
  const TOP = 2;
  const beam = kind === "space" ? (size >= 3 ? 7 : 5) : size >= 3 ? 9 : 7;
  const length = (kind === "space" ? 9 : 13) + size * 3;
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
  const bowX = length - taper; // the first column the bow narrows in
  const fittings: ShipFitting[] = [];
  const furniture: WorldInterior["furniture"] = [];
  const put = (x: number, y: number, what: WorldFurniture) => furniture.push({ x, y, kind: what });
  const taken = new Set<number>();
  const free = (x: number, y: number) => x >= 1 && x <= length && ground[at(x, y)] === "." && !taken.has(at(x, y));
  const take = (x: number, y: number) => taken.add(at(x, y));
  /** A fitting, if its cells (and where its hand stands) are free; false if not. */
  const fit = (
    x: number,
    y: number,
    what: ShipFittingKind,
    more: { post?: ShipWorkPost; face?: ShipFitting["face"]; stand?: { x: number; y: number }; long?: number } = {},
  ) => {
    const cells = Array.from({ length: more.long ?? 1 }, (_, i) => [x + i, y] as const);
    if (!cells.every(([cx, cy]) => free(cx, cy)) || (more.stand && !free(more.stand.x, more.stand.y))) return false;
    for (const [cx, cy] of cells) take(cx, cy);
    if (more.stand) take(more.stand.x, more.stand.y);
    fittings.push({ x, y, kind: what, ...more });
    return true;
  };
  /** The first of `spots` a fitting goes in. */
  const fitFirst = (spots: Array<[number, number]>, what: ShipFittingKind, more: Parameters<typeof fit>[3] = {}) =>
    spots.some(([x, y]) => fit(x, y, what, typeof more === "function" ? more : more));
  // the gangway: a gap in the near bulwark amidships (the way ashore, or the airlock); the way in from it kept clear
  const doorX = Math.floor(length / 2) - 1;
  ground[at(doorX, height - 1)] = "D";
  for (let y = last + 1; y < height - 1; y++) {
    ground[at(doorX, y)] = ".";
    deckCells.push(at(doorX, y));
  }
  take(doorX, last);
  take(doorX, last - 1);
  const hatch = { x: Math.floor(length / 2) + 1, y: mid + 1 };
  fittings.push({ x: hatch.x, y: hatch.y, kind: "hatch" });
  take(hatch.x, hatch.y);
  take(hatch.x, hatch.y + 1);

  const rooms: ShipTopDeck["rooms"] = [];
  const names: string[] = [];
  const open: boolean[] = [];

  // a sailing ship stands up at both ends: the quarterdeck over the captain's cabin aft, where the wheel is, and the
  // forecastle forward, each up a broad stair from the waist (a longship is open from stem to stern; a junk's stern
  // stands highest, a dhow has its poop aft only)
  const raised: ShipTopDeck["raised"] = [];
  if (kind === "sail" && hull.line !== "longship") {
    const stairRows = [mid - 1, mid, mid + 1];
    const qd = { x0: 1, x1: 4, rise: hull.line === "eastern" ? 1 : 0.75, stairs: stairRows.map((y) => ({ x: 5, y })) };
    raised.push(qd);
    if (hull.line !== "dhow")
      raised.push({ x0: bowX - 1, x1: length, rise: 0.6, stairs: stairRows.map((y) => ({ x: bowX - 2, y })) });
  }
  // a steamer or a motor ship has a raised forecastle too (a well deck between it and the bridge); a scrap raft does not
  if (kind === "steam")
    raised.push({
      x0: bowX - 1,
      x1: length,
      rise: 0.6,
      stairs: [mid - 1, mid, mid + 1].map((y) => ({ x: bowX - 2, y })),
    });
  for (const r of raised) for (const st of r.stairs) take(st.x, st.y);

  if (kind === "space") {
    // the bridge: the helm forward under the viewports, the captain's chair behind it, a station each side; a drinks
    // station and a bench aft, where the watch off duty sits
    rooms.push({ x: 1, y: first, w: length, h: beam + (height - 1 - last - 1), use: "main", cells: deckCells });
    names.push("Bridge");
    open.push(false);
    const bow = bowX - 1;
    fit(bow, mid, "helm_console", { post: "helm", face: "e", stand: { x: bow - 1, y: mid } });
    fit(bow - 3, mid, "captain_chair", { post: "command", face: "e" });
    fit(bow - 2, first, "station", { post: "sensors", face: "n", stand: { x: bow - 2, y: first + 1 } });
    fit(bow - 4, first, "station", { post: "comms", face: "n", stand: { x: bow - 4, y: first + 1 } });
    fit(bow - 2, last, "station", { post: "guns", face: "s", stand: { x: bow - 2, y: last - 1 } });
    fit(bow - 4, last, "station", { post: "engine", face: "s", stand: { x: bow - 4, y: last - 1 } });
    fit(1, first, "coffee", { face: "n" });
    fit(2, first, "bench", { face: "n", long: 2 });
    put(1, last, "crate");
  } else {
    rooms.push({ x: 1, y: first, w: length, h: beam + (height - 1 - last - 1), use: "main", cells: deckCells });
    names.push("Top deck");
    open.push(true);
    // guns down both sides (a gunner's room inboard of each), in every other column between the stern and the bow
    const gunColumns: number[] = [];
    // a longship is rowed and carries no guns: its rowers sit on their sea chests down both sides, an oar each
    const rowed = hull.line === "longship";
    if (kind === "sail" && rowed) {
      for (let x = 3; x <= bowX - 1; x += 2) {
        fit(x, first, "oarbench", { post: "oars", face: "n" });
        fit(x, last, "oarbench", { post: "oars", face: "s" });
      }
      // the steering oar over the starboard quarter (the near side, facing the bow), the steersman inboard of it
      fit(2, last, "steeringoar", { post: "helm", face: "s", stand: { x: 2, y: last - 1 } });
      const mx = Math.floor(length / 2) - 2;
      fit(mx, mid, "mast", { post: "sails", stand: { x: mx, y: mid - 1 } });
      take(mx, mid + 1);
      put(bowX - 2, mid, "barrel");
      take(bowX - 2, mid);
      fitFirst(
        [
          [doorX + 1, mid + 2],
          [doorX - 1, mid + 2],
        ],
        "scuttlebutt",
      );
    } else if (kind === "sail") {
      const guns = size * 2;
      for (let x = 5, n = 0; x < bowX - 1 && n < guns; x += 2, n++) gunColumns.push(x);
      // as many cannon as the Engine gives the ship (its mounts and any more built in), spread down both sides, the
      // far side first (playtest 2027-01-02: a brig with 2 guns drew 4)
      const mounts = Math.max(0, hull.mounts + (shipUpgradeBonus(ship).mounts ?? 0));
      const spread = (n: number) =>
        n <= 0 ? [] : Array.from({ length: n }, (_, i) => gunColumns[Math.floor(((i + 0.5) * gunColumns.length) / n)]!);
      for (const x of spread(Math.min(gunColumns.length, Math.ceil(mounts / 2))))
        fit(x, first, "cannon", { post: "guns", face: "n", stand: { x, y: first + 1 } });
      for (const x of spread(Math.min(gunColumns.length, Math.floor(mounts / 2))))
        fit(x, last, "cannon", { post: "guns", face: "s", stand: { x, y: last - 1 } });
      // the wheel at the stern (a junk and a dhow steer by a tiller), its helmsman behind it, the compass before it;
      // stern lanterns at the rail
      if (hull.line === "eastern" || hull.line === "dhow")
        fit(1, mid, "tiller", { post: "helm", face: "e", stand: { x: 2, y: mid } });
      else fit(2, mid, "wheel", { post: "helm", face: "e", stand: { x: 1, y: mid } });
      fit(3, mid, "binnacle");
      fit(1, first, "lantern");
      fit(1, last, "lantern");
      // the masts down the middle, each with room round its foot for the hands on the lines and a pin rail by it
      const masts = size === 1 ? 1 : size <= 3 ? 2 : 3;
      const span = bowX - 7;
      for (let n = 0; n < masts; n++) {
        const x = 5 + Math.round(((n + 1) * span) / (masts + 1));
        const sx = [x, x + 1, x - 1].find((cx) => free(cx, mid) && free(cx, mid - 1)) ?? x;
        fit(sx, mid, "mast", { post: n === masts - 1 ? "lookout" : "sails", stand: { x: sx, y: mid - 1 } });
        take(sx, mid + 1);
        fitFirst(
          [
            [sx, mid - 2],
            [sx + 1, mid - 2],
            [sx - 1, mid - 2],
          ],
          "pinrail",
          { face: "n" },
        );
      }
      // the capstan before the hatch, the ring round it clear for the hands at its bars
      const capX = [hatch.x + 3, hatch.x + 4, hatch.x - 3].find(
        (x) => x < bowX - 1 && free(x, mid) && free(x - 1, mid) && free(x + 1, mid),
      );
      if (capX && fit(capX, mid, "capstan", { post: "anchor", stand: { x: capX - 1, y: mid } })) take(capX + 1, mid);
      // the ship's boat aft on its chocks, the bell at the bow, the drinking cask and a bench where the watch below sits,
      // the hen coop by the stern
      fitFirst(
        [
          [3, mid - 2],
          [3, mid + 2],
        ],
        "boat",
        { long: 2 },
      );
      fitFirst(
        [
          [bowX - 1, mid],
          [bowX - 2, mid],
        ],
        "bell",
      );
      fitFirst(
        [
          [doorX + 1, mid + 2],
          [doorX - 1, mid + 2],
          [doorX + 2, mid + 2],
        ],
        "scuttlebutt",
      );
      fitFirst(
        [
          [doorX - 3, mid + 2],
          [doorX - 4, mid + 2],
          [doorX + 3, mid + 2],
        ],
        "bench",
        { long: 2, face: "s" },
      );
      fitFirst(
        [
          [3, mid + 2],
          [4, mid + 2],
        ],
        "coop",
      );
    } else {
      // the wheelhouse aft, in from both rails so the way along each side stays open: the wheel and the engine
      // telegraph inside, windows all round, its door to the bow
      if (kind === "steam") {
        const wh = { x: 2, y: first + 2, w: 3, h: beam - 4 };
        const cells: number[] = [];
        for (let y = wh.y; y < wh.y + wh.h; y++) for (let x = wh.x; x < wh.x + wh.w; x++) cells.push(at(x, y));
        rooms.push({ x: wh.x, y: wh.y, w: wh.w, h: wh.h, use: "back", cells });
        names.push("Wheelhouse");
        open.push(false);
        for (let y = wh.y - 1; y <= wh.y + wh.h; y++)
          for (let x = wh.x - 1; x <= wh.x + wh.w; x++) {
            take(x, y);
            const inside = x >= wh.x && x < wh.x + wh.w && y >= wh.y && y < wh.y + wh.h;
            if (!inside && x > 1) ground[at(x, y)] = "#";
          }
        // the walls stand in from the rails: the rows between stay deck
        for (let x = 1; x <= wh.x + wh.w; x++)
          for (const y of [first, last]) {
            ground[at(x, y)] = ".";
            taken.delete(at(x, y));
          }
        ground[at(wh.x + wh.w, mid)] = "d";
        taken.delete(at(wh.x + wh.w + 1, mid));
        fittings.push({ x: wh.x + 1, y: mid, kind: "wheel", post: "helm", face: "e", stand: { x: wh.x, y: mid } });
        fittings.push({ x: wh.x + 2, y: mid - 1, kind: "telegraph", post: "engine", face: "e" });
        if (size >= 2) {
          const fx = wh.x + wh.w + 3;
          fit(fx, mid, "funnel");
          take(fx, mid - 1);
          take(fx, mid + 1);
        }
        // lifebuoys on the rails, deck chairs and a bench for passengers and the watch below, the bell by the wheelhouse
        for (const x of [wh.x + wh.w + 2, Math.floor(length / 2) + 3, bowX - 3]) {
          fit(x, first, "lifebuoy", { face: "n" });
          fit(x + 1, last, "lifebuoy", { face: "s" });
        }
        fitFirst(
          [
            [wh.x + wh.w + 1, mid - 2],
            [wh.x + wh.w + 2, mid - 2],
          ],
          "bell",
        );
        for (const x of [doorX + 2, doorX + 3]) fit(x, first + 1, "deckchair", { face: "s" });
        fitFirst(
          [
            [doorX - 2, last - 1],
            [doorX + 2, last - 1],
          ],
          "bench",
          { long: 2, face: "n" },
        );
        if (size >= 2)
          fitFirst(
            [
              [Math.floor(length / 2) - 1, first + 1],
              [Math.floor(length / 2) - 2, first + 1],
            ],
            "boat",
            { long: 2 },
          );
      } else {
        // a scrap craft: a wheel in the open, a lookout's perch, a brazier and a tarp rigged over a bench
        fit(2, mid, "wheel", { post: "helm", face: "e", stand: { x: 1, y: mid } });
        fit(5, first + 1, "perch", { post: "lookout", stand: { x: 5, y: first + 2 } });
        fitFirst(
          [
            [doorX - 2, mid],
            [doorX - 3, mid],
          ],
          "brazier",
        );
        fitFirst(
          [
            [doorX - 3, last - 1],
            [doorX - 4, last - 1],
          ],
          "bench",
          { long: 2, face: "n" },
        );
        fitFirst(
          [
            [doorX - 3, last - 2],
            [doorX - 4, last - 2],
          ],
          "tarp",
        );
        put(6, first, "barrel");
        put(7, first, "barrel");
      }
      const gunX = kind === "steam" ? bowX : bowX - 2; // on the forecastle where there is one
      fit(gunX, mid, "deckgun", { post: "guns", face: "e", stand: { x: gunX - 1, y: mid } });
      if (size >= 3)
        fit(Math.floor(length / 2) + 4, first, "deckgun", {
          post: "guns",
          face: "n",
          stand: { x: Math.floor(length / 2) + 4, y: first + 1 },
        });
      if (kind === "steam")
        fitFirst(
          [
            [Math.floor(length / 2) + 5, mid - 1],
            [Math.floor(length / 2) + 6, mid - 1],
          ],
          "perch",
          { post: "lookout" },
        );
    }
    // stores lashed by the bow bulwark, clear of the guns
    for (const x of [bowX - 3, bowX - 2])
      if (free(x, last - 1) && !gunColumns.includes(x)) {
        put(x, last - 1, x % 2 ? "barrel" : "crate");
        take(x, last - 1);
      }
  }

  // the wheelhouse is a room inside the deck: the deck's own cells are those no other room claims
  if (rooms.length > 1) {
    const claimed = new Set(rooms.slice(1).flatMap((room) => room.cells ?? []));
    rooms[0] = { ...rooms[0]!, cells: rooms[0]!.cells!.filter((cell) => !claimed.has(cell) && ground[cell] === ".") };
  }
  // the hands' stands go on the fittings' list only where they are deck
  for (const f of fittings) if (f.stand && ground[at(f.stand.x, f.stand.y)] === "#") delete f.stand;

  const laid: Omit<ShipTopDeck, "belongings"> = {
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
    line: hull.line,
    raised,
  };
  return { ...laid, belongings: shipBelongings(laid, era) };
}
