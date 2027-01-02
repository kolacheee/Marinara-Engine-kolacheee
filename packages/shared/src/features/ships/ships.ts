// Ships the company owns (the owner 2027-01-01: ships are bought, sold, expanded, built inside, repaired, upgraded and
// fought with). A ship is a record beside the bag item it is named by: the item keeps travel working as before
// (overworld.ts worldTravelMeans reads the bags), the record keeps what only a ship has: its hull class, the hull it has
// left, its knocked-out systems, its upgrades and its name.
//
// Pure: everything here reads and writes plain records. The server keeps `gameShips` on the game's metadata in step
// with the bags (`shipsSynced`) after every change to them.

import { normalizeGameInventoryStacks } from "../../utils/game-inventory-stacks.js";
import { shipUpgradeBonus, shipUpgradeWords } from "./upgrades.js";

/** The families of ships a setting sails, each with four sizes of hull. */
export const SHIP_LINES = ["sail", "longship", "dhow", "eastern", "steam", "motor", "scrap", "space"] as const;
export type ShipLine = (typeof SHIP_LINES)[number];

/** A ship's systems: what a heavy hit can knock out until someone gets it working again. */
export const SHIP_SYSTEMS = ["drive", "weapons", "defence", "sensors", "life"] as const;
export type ShipSystem = (typeof SHIP_SYSTEMS)[number];

/** Where a crew member serves in a ship fight: one action a round each, taken with that person's own stats. */
export const SHIP_STATIONS = ["helm", "guns", "engineering", "command"] as const;
export type ShipStation = (typeof SHIP_STATIONS)[number];

export interface ShipHullClass {
  id: string;
  line: ShipLine;
  /** 1 smallest to 4 largest. */
  size: 1 | 2 | 3 | 4;
  label: string;
  /** Words an item's name holds that make it this class (whole words, any case). The label is always one. */
  words: readonly string[];
  /** Hull points: the ship's durability. Lost hull comes back only by repair. */
  hull: number;
  /** Taken off each hit's damage. */
  armour: number;
  /** How hard it is to hit, and who moves first. */
  speed: number;
  /** Weapon mounts: each is a gun station in a fight. */
  mounts: number;
  /** People it needs to sail well: fewer leave stations empty. */
  crew: number;
  /** Bunks, hammocks or berths it comes with. */
  beds: number;
  /** Rooms below (or behind) the deck it comes with. */
  rooms: number;
  /** Goods it carries, in bag pieces. */
  cargo: number;
  /** Upgrades it can take. */
  slots: number;
  /** Its price, in days of one member's food. */
  price: number;
}

interface LineInfo {
  /** The word the kits' ways need that this line's ships hold for travel ("ship", "boat", "starship"). */
  means: string;
  /** What its guns are called. */
  gun: string;
  /** What its defence system is called, by name for the player. */
  defence: string;
  /** What drives it. */
  drive: string;
  /** What its hull is mended with. */
  mends: string;
  classes: ReadonlyArray<Omit<ShipHullClass, "line" | "id" | "words"> & { words?: readonly string[] }>;
}

// Four sizes of hull per line. Hull, armour, speed and the rest grow with size the same way in every line, so a fight
// between a brig and a cutter of two settings reads alike; a line changes its words and a little of its balance.
const size = (n: 1 | 2 | 3 | 4) =>
  ({
    1: { hull: 40, armour: 1, speed: 6, mounts: 1, crew: 2, beds: 2, rooms: 2, cargo: 20, slots: 2 },
    2: { hull: 80, armour: 2, speed: 5, mounts: 2, crew: 5, beds: 6, rooms: 4, cargo: 60, slots: 3 },
    3: { hull: 140, armour: 3, speed: 4, mounts: 4, crew: 12, beds: 14, rooms: 6, cargo: 150, slots: 4 },
    4: { hull: 220, armour: 4, speed: 3, mounts: 6, crew: 24, beds: 28, rooms: 9, cargo: 400, slots: 5 },
  })[n];

const hullsOf = (
  base: number,
  labels: readonly [string, string, string, string],
  words: ReadonlyArray<readonly string[]> = [[], [], [], []],
  tweak: Partial<Record<keyof ReturnType<typeof size>, number>> = {},
): LineInfo["classes"] =>
  labels.map((label, index) => {
    const n = (index + 1) as 1 | 2 | 3 | 4;
    const stats = size(n);
    for (const [key, by] of Object.entries(tweak)) {
      const k = key as keyof typeof stats;
      stats[k] = Math.max(0, Math.round(stats[k] * (by ?? 1)));
    }
    // in days of one member's food: ten times the line's base, so a brig costs about half a house and a galleon far more
    // than one (laptop playtest 2027-01-02: a brig sold for 4 gold)
    return {
      size: n,
      label,
      words: words[index] ?? [],
      ...stats,
      price: Math.round(base * 10 * [0.5, 1, 2.5, 6][index]!),
    };
  });

export const SHIP_LINE_INFO: Readonly<Record<ShipLine, LineInfo>> = Object.freeze({
  sail: {
    means: "ship",
    gun: "cannon",
    defence: "rigging",
    drive: "sails",
    mends: "Timber and pitch",
    classes: hullsOf(
      200,
      ["Sloop", "Brig", "Frigate", "Galleon"],
      [
        ["cutter", "schooner", "pinnace", "boat"],
        ["brigantine", "ship", "merchantman", "corsair"],
        ["warship", "privateer"],
        ["man-o'-war", "man of war", "ship of the line", "treasure fleet"],
      ],
    ),
  },
  longship: {
    means: "ship",
    gun: "archers",
    defence: "shield rail",
    drive: "oars and sail",
    mends: "Timber and pitch",
    classes: hullsOf(
      200,
      ["Karvi", "Snekkja", "Skeid", "Drakkar"],
      [["boat", "faering"], ["longship", "ship"], ["warship"], ["dragon ship", "dragonship"]],
      { speed: 1.1, mounts: 0.75 },
    ),
  },
  dhow: {
    means: "ship",
    gun: "archers",
    defence: "rigging",
    drive: "sails",
    mends: "Timber and pitch",
    classes: hullsOf(
      200,
      ["Jalibut", "Sambuk", "Baghlah", "Ghanjah"],
      [["boat", "dhow"], ["ship", "trader"], ["warship"], ["great dhow"]],
    ),
  },
  eastern: {
    means: "ship",
    gun: "fire lances",
    defence: "hide screens",
    drive: "sails",
    mends: "Timber and tung oil",
    classes: hullsOf(
      200,
      ["Sampan", "Junk", "War junk", "Treasure ship"],
      [
        ["boat", "skiff"],
        ["ship", "trader"],
        ["warship", "atakebune", "kobaya", "panokseon"],
        ["flagship", "turtle ship"],
      ],
    ),
  },
  steam: {
    means: "ship",
    gun: "deck guns",
    defence: "armour plate",
    drive: "engines",
    mends: "Steel plate and rivets",
    classes: hullsOf(
      300,
      ["Steam launch", "Steamer", "Gunboat", "Cruiser"],
      [
        ["launch", "boat", "tug", "tugboat"],
        ["steamship", "ship", "packet"],
        ["warship"],
        ["battleship", "dreadnought"],
      ],
      { speed: 1.1 },
    ),
  },
  motor: {
    means: "boat",
    gun: "mounted guns",
    defence: "hull armour",
    drive: "engines",
    mends: "Fibreglass and parts",
    classes: hullsOf(
      100,
      ["Motorboat", "Yacht", "Patrol boat", "Coaster"],
      [
        ["speedboat", "boat", "dinghy"],
        ["cruiser yacht", "cabin cruiser"],
        ["cutter", "gunboat", "tug", "tugboat"],
        ["freighter", "trawler", "ship"],
      ],
      { speed: 1.2 },
    ),
  },
  scrap: {
    means: "boat",
    gun: "scrap guns",
    defence: "scrap plating",
    drive: "outboard",
    mends: "Scrap metal and sealant",
    classes: hullsOf(
      60,
      ["Skiff", "Motorboat", "Barge", "Gunboat"],
      [["canoe", "boat", "raft"], ["speedboat"], ["houseboat", "ferry"], ["warship", "ship"]],
      { hull: 0.9 },
    ),
  },
  space: {
    means: "starship",
    gun: "turrets",
    defence: "shields",
    drive: "engines",
    mends: "Hull plating and spare parts",
    classes: hullsOf(
      500,
      ["Shuttle", "Cutter", "Freighter", "Frigate"],
      [
        ["runabout", "lander", "dropship", "skiff"],
        [
          "ship",
          "starship",
          "spaceship",
          "courier",
          "scout",
          "corvette",
          "gunship",
          "smuggler",
          "yacht",
          "tug",
          "tugboat",
          "salvager",
          "clipper",
          "salvage vessel",
          "space vessel",
        ],
        ["hauler", "transport", "trader", "merchant", "barge", "tanker", "starliner", "star liner"],
        ["cruiser", "warship", "destroyer", "battleship", "carrier", "capital ship"],
      ],
    ),
  },
});

/** Every hull class of a line, smallest first. */
export function shipHullClasses(line: ShipLine): ShipHullClass[] {
  return SHIP_LINE_INFO[line].classes.map((each) => ({
    ...each,
    line,
    id: `${line}.${each.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    words: [each.label.toLowerCase(), ...(each.words ?? [])],
  }));
}

export function shipHullClass(id: string): ShipHullClass | undefined {
  const line = id.split(".")[0] as ShipLine;
  return SHIP_LINES.includes(line) ? shipHullClasses(line).find((each) => each.id === id) : undefined;
}

const KIT_LINES: Readonly<Record<string, ShipLine>> = Object.freeze({
  pirate_isles: "sail",
  high_fantasy: "sail",
  gothic_horror: "sail",
  norse_saga: "longship",
  arabian_nights: "dhow",
  feudal_japan: "eastern",
  wuxia_xianxia: "eastern",
  victorian: "steam",
  the_1920s: "steam",
  wild_west: "steam",
  modern_day: "motor",
  modern_supernatural: "motor",
  small_town_horror: "motor",
  cyberpunk: "motor",
  post_apocalyptic: "scrap",
  zombie_outbreak: "scrap",
  nuclear_winter: "scrap",
  drowned_world: "scrap",
  space_opera: "space",
  derelict_space: "space",
});
const FAMILY_LINES: Readonly<Record<string, ShipLine>> = Object.freeze({
  fantasy: "sail",
  wuxia: "eastern",
  jazz_age: "steam",
  modern: "motor",
  wasteland: "scrap",
  scifi: "space",
});

/** The ships a setting sails: by its kit (and the kit it is a variant of), else its art family, else sail. */
export function shipLineOf(kit: { id?: string; family?: string; variant?: string } | null | undefined): ShipLine {
  return (kit?.id ? KIT_LINES[kit.id] : undefined) ?? (kit?.family ? FAMILY_LINES[kit.family] : undefined) ?? "sail";
}

const wordsIn = (text: string) =>
  ` ${text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9']+/g, " ")
    .trim()} `;
const holds = (name: string, word: string) => wordsIn(name).includes(wordsIn(word));

/** Names that only speak of a ship (a deed, a berth, a ticket): not a ship the party owns. */
const NOT_A_SHIP =
  /\b(?:tug of war|pole|ticket|passage|berth|fare|pass|model|toy|bottle|figurine|painting|map|chart|plans?|blueprints?|deed to a|parts?|kit|fuel|oil|rations?|manifest|log|arrays?|drones?|tools?|modules?|launchers?|(?:plasma|laser|torch|wire|bolt|glass|rope|ice) cutters?)\b/iu;

/** The hull class an item's name is of, in a setting's line: the largest class a word of its name names (a "Pirate
 *  frigate" is a frigate), or undefined when the name is no ship of this line. A "Ship's deed" or "Courier ship" is a
 *  ship; a "Ship in a bottle" or a "Passage to Tortuga" is not. */
export function shipHullFromName(name: string, line: ShipLine): ShipHullClass | undefined {
  const plain = name.replace(/['’]s deed\b/iu, "").trim();
  if (NOT_A_SHIP.test(plain)) return undefined;
  const classes = shipHullClasses(line);
  // the class's own label first, then the smaller classes' words before the larger (a "patrol boat" is not a boat)
  const byLabel = [...classes].sort((a, b) => b.label.length - a.label.length).find((each) => holds(plain, each.label));
  if (byLabel) return byLabel;
  const words = classes
    .flatMap((each) => each.words.map((word) => ({ each, word })))
    .sort((a, b) => b.word.length - a.word.length);
  return words.find(({ word }) => holds(plain, word))?.each;
}

/** The bag item for the ship a game's hull meter belongs to ("Lark Hull"), called by its class where the story's own
 *  words name one ("the tug Lark" is a "Tug Lark"). A meter that names no ship ("Hull Integrity") says nothing. */
export function shipOfHullMeter(meta: Record<string, unknown>, line: ShipLine): string | null {
  const plan = meta.gameBlueprint as { hudWidgets?: unknown } | null | undefined;
  const widgets = [meta.gameWidgetState, plan?.hudWidgets].flatMap((list) => (Array.isArray(list) ? list : []));
  for (const widget of widgets as Array<{ label?: unknown } | null>) {
    const label = typeof widget?.label === "string" ? widget.label.trim() : "";
    const name = shipNameClean(/^(?:the\s+)?(.+?)(?:['’]s)?\s+hull(?:\s+integrity)?$/iu.exec(label)?.[1]);
    if (!name || /^(?:ship|vessel|outer|inner|enemy|station|our|your|total|current)$/iu.test(name)) continue;
    if (shipHullFromName(name, line)) return name;
    const story = JSON.stringify([
      meta.gameStartAsked,
      meta.gameWorldOverview,
      meta.gameStoryArc,
      meta.gameBlueprint,
      meta.gameNpcs,
      (meta.gameSetupConfig as { setting?: unknown } | undefined)?.setting,
    ]).replace(/\\?["“”‘’*]/gu, "");
    const said = name.replace(/["“”‘’*]/gu, "").replace(/[.+?^${}()|[\]\\]/g, "\\$&");
    const words = shipHullClasses(line)
      .flatMap((each) => each.words)
      .sort((a, b) => b.length - a.length);
    const find = (pattern: (each: string) => string) =>
      words.find(
        (each) =>
          !/^(?:star|space)?\s?(?:ship|vessel|boat)$/iu.test(each) && new RegExp(pattern(each), "iu").test(story),
      );
    const word =
      find(
        (each) =>
          `\\b${each},?\\s+(?:(?:called|named|the)\\s+)*${said}\\b|\\b${said},?\\s+(?:is\\s+)?an?\\s+(?:[\\w-]+,?\\s+){0,3}${each}\\b`,
      ) ??
      // ("The Lark is yours, a squat salvage tug")
      find((each) => `\\b${said}\\s+(?:is|was)\\b[^.!?]{0,40}?,\\s+an?\\s+(?:[\\w-]+,?\\s+){0,3}${each}\\b`);
    const kind = word ?? (line === "space" ? "courier ship" : "ship");
    const item = `${kind[0]!.toUpperCase()}${kind.slice(1)} ${name}`;
    if (shipHullFromName(item, line)) return item;
  }
  return null;
}

/** A ship the company owns. */
export interface GameShip {
  id: string;
  /** The bag item it stands for: the name it was bought, given or told by. */
  item: string;
  /** The name the player gave it, or "" for none (its item then names it). */
  name: string;
  hullClass: string;
  /** Hull points left. Nothing restores them but repair. */
  hull: number;
  /** Systems a hit knocked out, until someone gets them working again. */
  down?: ShipSystem[];
  /** Upgrades built into it, by id and how many times. */
  upgrades?: Record<string, number>;
  /** What it was bought for, in the smallest coin, or absent when it came by the story. */
  paid?: number;
  /** The game day it joined the company. */
  since?: number;
  /** What the player made of the ship (build mode, the owner 2027-01-02): the shared building layout record
   *  (building-layout.ts), its rooms keyed "f:room" with f 0 below deck and 1 the top deck. Read only through
   *  interior.ts shipRooms and shipLaidOut. */
  layout?: import("../building-layout.js").BuildingLayout;
  /** Its figurehead (or ship's AI) and animal, in the player's words (character.ts). */
  character?: import("./character.js").ShipCharacter;
  /** Handed to the company's trade (trade.ts): it sails for the trader in lieu of a cart, not with the party. */
  trader?: boolean;
  /** Hired sailors aboard and the day they leave (crew.ts). */
  hands?: import("./crew.js").ShipHands;
  /** Sails with the party as an escort and joins its ship fights (crew.ts). */
  escort?: boolean;
}

export const SHIP_NAME_MAX = 40;
export const shipNameClean = (name: unknown): string =>
  typeof name === "string"
    ? [...name.replace(/[[\]"<>{}\s]+/g, " ").trim()].slice(0, SHIP_NAME_MAX).join("").trim()
    : "";

/** What the player and the Game Master call it: its own name, else its item. */
export const shipCalled = (ship: Pick<GameShip, "name" | "item">): string => ship.name || ship.item;

/** The ships in a game's metadata, in step with its bags: a ship the story put there is a ship from that reply on, and
 *  not only once the Ships tab was opened (playtest N109, 2027-01-02: [vessels: ...] opened an ordinary fight, against
 *  a wasp for the "Red Wasp"). */
export function shipsFromMetadata(meta: Record<string, unknown> | null | undefined): GameShip[] {
  const saved = shipsSaved(meta);
  return meta?.gameWorldKit && Array.isArray(meta.gameInventory)
    ? shipsSynced(
        saved,
        normalizeGameInventoryStacks(meta.gameInventory),
        shipLineOf(meta.gameWorldKit as Parameters<typeof shipLineOf>[0]),
      )
    : saved;
}

/** The ships as the metadata has them (a copy). */
export function shipsSaved(meta: Record<string, unknown> | null | undefined): GameShip[] {
  const raw = meta?.gameShips;
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (each): each is GameShip =>
        !!each &&
        typeof each === "object" &&
        typeof (each as GameShip).id === "string" &&
        typeof (each as GameShip).item === "string" &&
        !!shipHullClass(String((each as GameShip).hullClass)),
    )
    .map((each) => structuredClone(each));
}

/** A ship's hull points when whole: its class's and what armour upgrades add. */
export function shipMaxHull(ship: Pick<GameShip, "hullClass" | "upgrades">): number {
  const hull = shipHullClass(ship.hullClass);
  return Math.round((hull?.hull ?? 40) * (1 + 0.15 * (ship.upgrades?.hull ?? 0)));
}

/** How whole it is, 0 to 1. */
export const shipCondition = (ship: GameShip): number =>
  Math.max(0, Math.min(1, ship.hull / Math.max(1, shipMaxHull(ship))));

export type ShipState = "sound" | "damaged" | "limping" | "crippled";
/** Below half its hull a ship is slower; below a quarter it only limps to port; at none it can't move at all. */
export function shipState(ship: GameShip): ShipState {
  const c = shipCondition(ship);
  return c <= 0 ? "crippled" : c < 0.25 ? "limping" : c < 0.5 ? "damaged" : "sound";
}

/** How its condition changes its pace on the map: a damaged ship goes at three quarters, a limping one at half. */
export const shipPace = (ship: GameShip): number =>
  ({ sound: 1, damaged: 0.75, limping: 0.5, crippled: 0 })[shipState(ship)] * (ship.down?.includes("drive") ? 0.5 : 1);

/** Whether it can make a long crossing (a jump, the open sea): not while it only limps, or with its drive out. */
export const shipCanCross = (ship: GameShip): boolean =>
  shipState(ship) === "sound" || shipState(ship) === "damaged" ? !ship.down?.includes("drive") : false;

/** What it is worth whole, in days of one member's food: its class's price and what its upgrades cost. */
export function shipWorthDays(ship: GameShip, upgradeDays: (id: string) => number = () => 0): number {
  const hull = shipHullClass(ship.hullClass);
  const built = Object.entries(ship.upgrades ?? {}).reduce((sum, [id, count]) => sum + upgradeDays(id) * count, 0);
  return (hull?.price ?? 0) + built;
}

/** What a dealer pays for it, in days of food: three fifths of its worth by its condition, salvage (a tenth) when it
 *  is crippled. */
export function shipSellDays(ship: GameShip, upgradeDays?: (id: string) => number): number {
  const worth = shipWorthDays(ship, upgradeDays);
  if (shipState(ship) === "crippled") return Math.max(1, Math.round(worth * 0.1));
  const down = (ship.down?.length ?? 0) * 0.05;
  return Math.max(1, Math.round(worth * 0.6 * Math.max(0.2, shipCondition(ship) - down)));
}

const idFor = (item: string, taken: ReadonlySet<string>) => {
  const base = `ship-${
    item
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "ship"
  }`;
  let id = base;
  for (let n = 2; taken.has(id); n++) id = `${base}-${n}`;
  return id;
};

/** The ships kept in step with the bags: one record for every ship item held (as many as the stack counts), new ones
 *  whole, and none for an item that has gone (sold, lost, given away). A record keeps its place by its item's name, so
 *  a renamed ship stays the same ship. `day` dates new records. */
export function shipsSynced(
  ships: readonly GameShip[],
  items: ReadonlyArray<{ name: string; count?: number; quantity?: number; nickname?: string }>,
  line: ShipLine,
  day?: number,
): GameShip[] {
  const out: GameShip[] = [];
  const left = [...ships];
  const taken = new Set<string>();
  for (const stack of items) {
    const hull = shipHullFromName(stack.name, line);
    if (!hull) continue;
    // bag stacks count with `quantity`: read only `count`, a second brig, bought or won, never became a ship (ship
    // playtest 2027-01-02)
    for (let n = 0; n < Math.max(1, Math.floor(stack.quantity ?? stack.count ?? 1)); n++) {
      const at = left.findIndex((each) => each.item.toLowerCase() === stack.name.toLowerCase());
      if (at >= 0) {
        const kept = left.splice(at, 1)[0]!;
        taken.add(kept.id);
        out.push(kept);
        continue;
      }
      const id = idFor(stack.name, new Set([...taken, ...ships.map((each) => each.id)]));
      taken.add(id);
      out.push({
        id,
        item: stack.name,
        name: shipNameClean(stack.nickname),
        hullClass: hull.id,
        hull: hull.hull,
        ...(day !== undefined ? { since: day } : {}),
      });
    }
  }
  return out;
}

/** Extra names for the travel means: a ship opens the ways its line's word does ("Brig" sails the sea lanes a "ship"
 *  opens), unless it can't cross, or it is not in a state to sail at all. */
export function shipMeansNames(ships: readonly GameShip[]): string[] {
  return ships
    .filter((ship) => shipState(ship) !== "crippled" && !ship.trader)
    .map((ship) => {
      const hull = shipHullClass(ship.hullClass)!;
      const means = SHIP_LINE_INFO[hull.line].means;
      // a shuttle keeps to the shuttle runs; a limping ship only limps to port, never jumps
      const word = hull.line === "space" && hull.size === 1 ? "shuttle" : means;
      return shipCanCross(ship) ? `${ship.item} ${word}` : `${ship.item} shuttle`;
    });
}

/** The hull classes a port of this rank sells: small ones from a village up, the middle from a town, the two largest
 *  only in the largest places (`top` is the largest rank). */
export function shipyardClasses(line: ShipLine, rank: number, top: number): ShipHullClass[] {
  return shipHullClasses(line).filter((hull) =>
    hull.size === 1 ? rank >= 1 : hull.size === 2 ? rank >= Math.min(2, top) : rank >= top,
  );
}

/** One line for the Game Master about each ship the company owns. */
export function shipsContext(ships: readonly GameShip[]): string[] {
  const lines = ships.map((ship) => {
    const hull = shipHullClass(ship.hullClass)!;
    const info = SHIP_LINE_INFO[hull.line];
    const called = ship.name ? `"${ship.name}", a ${hull.label.toLowerCase()}` : `the ${ship.item}`;
    const state = shipState(ship);
    // the hull always as the Engine keeps it, so the story never tells another number (playtest 2027-01-02)
    const hullNow = `hull ${ship.hull}/${shipMaxHull(ship)}`;
    const condition =
      state === "sound"
        ? `, sound (${hullNow})`
        : state === "damaged"
          ? `, damaged (${hullNow}), slower`
          : state === "limping"
            ? `, badly damaged (${hullNow}), can only limp to port`
            : `, crippled (${hullNow}): it cannot move until repaired`;
    const down = ship.down?.length
      ? `; out of action: ${ship.down.map((s) => shipSystemWords(s, hull.line)).join(", ")}`
      : "";
    const built = shipUpgradeWords(ship);
    const bonus = shipUpgradeBonus(ship);
    return `- The company owns ${called} (${hull.mounts + bonus.mounts} ${info.gun}, crew of ${hull.crew}, ${hull.beds + bonus.beds} berths${built ? `; upgrades: ${built}` : ""})${condition}${down}. It mends only by repair, never by rest.`;
  });
  if (lines.length)
    lines.push(
      "- The Engine keeps each ship's hull, guns and damage: tell them as written here, never other numbers, other guns or a hull table of your own. The Engine changes them in ship fights and repairs.",
      '- When the story harms the company\'s ship outside a fight between ships (a reef, a mine, a storm, sabotage), write [ship: hit=light|heavy|wrecked down="drive, weapons, defence, sensors or life" name="its name"] in that reply. Wrecked leaves it crippled until repaired. Don\'t write the tag for harm that only nearly happened.',
    );
  // Fights between ships (fight.ts): the Engine plays them, so the Game Master names the ships instead of boarders.
  // Only games with a ship that can fight are told, so no other game's prompt changes.
  if (ships.length)
    lines.push(
      "- When other ships attack the company's ship, or the company's ship attacks them, the fight is between ships: this comes before the rule that names only who boards. Write [vessels: ...] with each of the other ships, how many of each, its kind and who sails it (such as [vessels: pirate brig Black Gull; 2 navy cutters]) right before [state: combat], and no [foes: ...]. Never list the company's own ship there. The Engine plays the fight between the ships; when it comes to boarding, the Engine writes the turn that starts the fight on deck.",
    );
  return lines;
}

/** A system in its line's own words ("sails", "shields"). */
export function shipSystemWords(system: ShipSystem, line: ShipLine): string {
  const info = SHIP_LINE_INFO[line];
  return {
    drive: info.drive,
    weapons: info.gun,
    defence: info.defence,
    sensors: line === "space" ? "sensors" : "lookouts",
    life: line === "space" ? "life support" : "the pumps",
  }[system];
}

/** The widget updates that keep the story's own hull meter ("Lark Hull", "Ship Hull") at the Engine's hull: the
 *  Ships tab's number is the true one, and a meter the Game Master set up at the start would otherwise drift from it
 *  (ship playtest 2027-01-02: "Larkspur Hull" at 92 while the ship had 86 of 140). A meter is a ship's when its label
 *  is the ship's name, or a word of it, before "hull"; a bare "Hull" or "Ship hull" is the ship's when the company has
 *  only one. A stat block's "Hull" row follows the same way. */
export function shipHullWidgetUpdates(
  widgets: ReadonlyArray<import("../../types/game.js").HudWidget>,
  ships: readonly GameShip[],
): import("../../types/game.js").WidgetUpdate[] {
  const own = ships.filter((ship) => !ship.trader && shipHullClass(ship.hullClass));
  if (own.length === 0) return [];
  const plain = (text: string) =>
    text
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim();
  const shipOf = (label: string): GameShip | undefined => {
    const said = /^(?:the\s+)?(.*?)\s*(?:['’]s\s+)?hull(?:\s+integrity)?$/iu.exec(label.trim())?.[1];
    if (said === undefined) return undefined;
    const name = plain(said);
    if (!name || /^(?:ship|vessel|our|your|my|total|current)$/u.test(name))
      return own.length === 1 ? own[0] : undefined;
    const named = own.filter((ship) => {
      const words = new Set(
        [ship.name, ship.item].flatMap((each) => {
          const whole = plain(each ?? "");
          return whole ? [whole, ...whole.split(" ").filter((word) => word.length > 2)] : [];
        }),
      );
      return words.has(name);
    });
    return named.length === 1 ? named[0] : undefined;
  };
  const updates: import("../../types/game.js").WidgetUpdate[] = [];
  for (const widget of widgets) {
    if (widget.type === "progress_bar" || widget.type === "gauge") {
      const ship = shipOf(widget.label ?? "");
      if (!ship) continue;
      // A meter keeps its own scale: one out of 100 shows the hull as a share of the ship's full hull.
      const max = shipMaxHull(ship);
      const scale = typeof widget.config.max === "number" && widget.config.max > 0 ? widget.config.max : max;
      const value = Math.round((Math.max(0, Math.min(max, ship.hull)) / max) * scale);
      if (widget.config.value !== value) updates.push({ widgetId: widget.id, changes: { value } });
    } else if (widget.type === "stat_block" && Array.isArray(widget.config.stats)) {
      for (const stat of widget.config.stats) {
        const ship = shipOf(stat.name);
        if (!ship) continue;
        const max = shipMaxHull(ship);
        const text = `${Math.max(0, Math.min(max, Math.round(ship.hull)))}/${max}`;
        if (String(stat.value) !== text)
          updates.push({ widgetId: widget.id, changes: { statName: stat.name, value: text } });
      }
    }
  }
  return updates;
}
