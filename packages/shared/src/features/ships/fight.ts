// Ship fights: ships against ships, fought by the crew at stations (the owner 2027-01-01: ship combat is an expansion
// of every combat mode, not a mode of its own, and ordinary fights stay in the same game). This is the engine every
// mode shares: a round is worked out here without a model call. A mode decides who sits at which station, shows the
// round its own way, and when a ship is boarded starts its ordinary fight on deck with the boarders as foes.
//
// Pure and seeded: the same state and orders give the same round.

import {
  SHIP_SYSTEMS,
  shipSystemWords,
  shipHullClass,
  shipHullClasses,
  shipHullFromName,
  shipMaxHull,
  type GameShip,
  type ShipHullClass,
  type ShipLine,
  type ShipStation,
  type ShipSystem,
} from "./ships.js";
import { shipUpgradeBonus } from "./upgrades.js";

/** How far apart two ships are. Guns hit better closer; only ships side by side can board. */
export const SHIP_RANGES = ["long", "medium", "close", "boarding"] as const;
export type ShipRange = (typeof SHIP_RANGES)[number];

export type ShipSide = "party" | "foe";

export interface ShipFighter {
  id: string;
  side: ShipSide;
  name: string;
  hullClass: string;
  hull: number;
  max: number;
  down: ShipSystem[];
  /** People aboard who can fight a boarding. */
  crew: number;
  /** For a foe: its distance from the party's ship. The party's own ship keeps "long". */
  range: ShipRange;
  /** Who they are (pirates, navy, smugglers): the words the story and the boarders take. */
  role?: string;
  /** What built upgrades add to its class (upgrades.ts). */
  bonus?: { armour: number; mounts: number; speed: number; aim: number };
  /** Out of the fight: it struck its colours (or was disabled), fled, or got away. */
  out?: "struck" | "fled" | "crippled";
  /** A second ship of the company sailing with the party (crew.ts): its hired sailors fire at the party's target and
   *  fix its damage; nobody of the party takes its stations. */
  escort?: boolean;
  /** The skill of a station nobody of the party takes: its hands serve it (crew.ts). -2 when left out. */
  unmanned?: number;
}

/** One person at a station, with the bonus their stats give there (0 untrained to about 10). */
export interface ShipPost {
  station: ShipStation;
  name: string;
  skill: number;
}

export type ShipHelmOrder = "close" | "open" | "hold" | "flee";
export type ShipAim = "hull" | ShipSystem;
export type ShipEngineOrder = "fix" | "boost" | "brace";
export type ShipCommandOrder = "rally" | "board" | "demand" | "yield" | "none";

/** What one side's ship does this round. Missing parts are the sensible default. */
export interface ShipOrders {
  /** The foe ship the helm and guns go for. */
  target?: string;
  helm?: ShipHelmOrder;
  aim?: ShipAim;
  engineering?: ShipEngineOrder;
  /** The system engineering works on, when more than one is down. */
  fix?: ShipSystem;
  command?: ShipCommandOrder;
}

export type ShipFightEvent =
  | { kind: "move"; ship: string; from: ShipRange; to: ShipRange }
  | { kind: "shot"; ship: string; at: string; hit: boolean; damage: number; aim: ShipAim; knocked?: ShipSystem }
  | { kind: "fixed"; ship: string; system: ShipSystem }
  | { kind: "fix-failed"; ship: string; system: ShipSystem }
  | { kind: "struck"; ship: string }
  | { kind: "crippled"; ship: string }
  | { kind: "fled"; ship: string }
  | { kind: "refused"; ship: string }
  | { kind: "boarding"; ship: string; by: ShipSide; boarders: number };

export type ShipFightOutcome =
  /** Every foe ship struck, was disabled or fled, and at least one is left to take. */
  | { kind: "won"; prizes: string[] }
  /** The party's ship got away. */
  | { kind: "escaped" }
  /** The foes got away. */
  | { kind: "foes-fled" }
  /** Ships side by side: the fight moves onto a deck. `by` is the side that boards. */
  | { kind: "boarding"; ship: string; by: ShipSide; boarders: number; role?: string }
  /** The party struck its own colours: the foe takes what its kind takes (shipLossTerms). */
  | { kind: "yielded"; ship: string; role?: string }
  /** The party's ship lies dead in the water: the foe boards it. */
  | { kind: "crippled"; ship: string; boarders: number; role?: string };

export interface ShipFight {
  round: number;
  seed: number;
  line: ShipLine;
  ships: ShipFighter[];
  /** The last round's events; a mode turns them into combat log lines. */
  events: ShipFightEvent[];
  outcome?: ShipFightOutcome;
}

// ── numbers (mine, not the owner's) ───────────────────────────────────────────────────────────────────────────────

/** Chance a shot hits at each range, before skill and speed. */
const HIT_AT: Record<ShipRange, number> = { long: 0.4, medium: 0.6, close: 0.8, boarding: 0.9 };
/** Damage of one gun's shot before armour, by the firing ship's size. */
const SHOT_BY_SIZE = [0, 7, 8, 9, 10] as const;
/** A shot aimed at a system hits less often and does less to the hull, but knocks the system out when it lands. */
const AIM_SYSTEM_PENALTY = 0.2;
/** An aimed shot that lands knocks its system out only this often: every hit did, and three sloops aiming at a
 *  frigate's guns kept them silent for a whole fight (ship screenshots 2027-01-02). */
const AIMED_KNOCK_CHANCE = 0.5;
/** A hit on the hull that rolls under this also knocks a random system out. */
const HULL_SYSTEM_CHANCE = 0.08;
/** Below this share of hull a foe may strike when the party demands it, and gives up more easily. */
const STRIKE_AT = 0.3;
/** The share of a ship's crew that goes across in a boarding. */
const BOARDING_SHARE = 0.6;
/** The share of a ship's crew that boards. */
export const SHIP_BOARDING_SHARE = BOARDING_SHARE;

// ── rng ───────────────────────────────────────────────────────────────────────────────────────────────────────────

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));
const rangeStep = (range: ShipRange, by: -1 | 1): ShipRange =>
  SHIP_RANGES[clamp(SHIP_RANGES.indexOf(range) + by, 0, SHIP_RANGES.length - 2)]!;

// ── making a fight ────────────────────────────────────────────────────────────────────────────────────────────────

export function shipFighterOf(ship: GameShip, side: ShipSide, extra: Partial<ShipFighter> = {}): ShipFighter {
  const hull = shipHullClass(ship.hullClass)!;
  return {
    id: ship.id,
    side,
    name: ship.name || ship.item,
    hullClass: ship.hullClass,
    hull: clamp(ship.hull, 0, shipMaxHull(ship)),
    max: shipMaxHull(ship),
    down: [...(ship.down ?? [])],
    crew: hull.crew,
    range: "long",
    ...(ship.upgrades ? { bonus: shipUpgradeBonus(ship) } : {}),
    ...extra,
  };
}

/** A foe ship of a hull class, whole and fully crewed. */
export function shipFoeFighter(hull: ShipHullClass, id: string, name: string, role?: string): ShipFighter {
  return {
    id,
    side: "foe",
    name,
    hullClass: hull.id,
    hull: hull.hull,
    max: hull.hull,
    down: [],
    crew: hull.crew,
    range: "long",
    ...(role ? { role } : {}),
  };
}

export function shipFightStart(
  line: ShipLine,
  party: ShipFighter,
  foes: ShipFighter[],
  seed: number,
  escorts: ShipFighter[] = [],
): ShipFight {
  return {
    round: 0,
    seed: seed >>> 0,
    line,
    ships: [
      { ...party, side: "party" },
      ...escorts.map((escort) => ({ ...escort, side: "party" as const, escort: true, range: "long" as const })),
      ...foes.map((foe) => ({ ...foe, side: "foe" as const, range: foe.range ?? "long" })),
    ],
    events: [],
  };
}

const hullOf = (ship: ShipFighter) => shipHullClass(ship.hullClass)!;
const live = (ship: ShipFighter) => !ship.out;
const partyShip = (fight: ShipFight) => fight.ships.find((ship) => ship.side === "party" && !ship.escort)!;
const escortsOf = (fight: ShipFight) =>
  fight.ships.filter((ship) => ship.side === "party" && ship.escort && live(ship));
const foesOf = (fight: ShipFight) => fight.ships.filter((ship) => ship.side === "foe" && live(ship));

/** The ship's speed this round: a drive knocked out leaves it drifting. */
function speedOf(ship: ShipFighter, boost: boolean): number {
  if (ship.down.includes("drive")) return 0;
  return hullOf(ship).speed + (ship.bonus?.speed ?? 0) + (boost ? 2 : 0);
}

function armourOf(ship: ShipFighter, brace: boolean): number {
  const base = hullOf(ship).armour + (ship.bonus?.armour ?? 0);
  return (ship.down.includes("defence") ? Math.floor(base / 2) : base) + (brace ? 2 : 0);
}

const skillAt = (posts: readonly ShipPost[] | undefined, station: ShipStation): number =>
  Math.max(0, ...(posts ?? []).filter((post) => post.station === station).map((post) => post.skill));
const manned = (posts: readonly ShipPost[] | undefined, station: ShipStation): boolean =>
  (posts ?? []).some((post) => post.station === station);

/** What a foe ship does: close to its favourite range, board when it has the numbers, run when it is beaten. */
export function shipFoeOrders(fight: ShipFight, foe: ShipFighter): ShipOrders {
  const party = partyShip(fight);
  const hurt = foe.hull / foe.max;
  const outnumbers = foe.crew >= Math.ceil(party.crew * 1.2);
  if (hurt < STRIKE_AT && (party.hull / party.max > 0.5 || !outnumbers)) return { helm: "flee", engineering: "boost" };
  const fix = foe.down[0];
  const engineering: ShipEngineOrder = fix ? "fix" : hurt < 0.6 ? "brace" : "boost";
  if (outnumbers && foe.range === "close")
    return { helm: "close", command: "board", engineering, ...(fix ? { fix } : {}) };
  const guns = hullOf(foe).mounts;
  const partyGuns = hullOf(party).mounts;
  // A ship that out-guns the party keeps to medium range; one that out-mans it closes.
  const want: ShipRange = outnumbers ? "close" : guns >= partyGuns ? "medium" : "close";
  const at = SHIP_RANGES.indexOf(foe.range);
  const helm: ShipHelmOrder =
    at < SHIP_RANGES.indexOf(want) ? "close" : at > SHIP_RANGES.indexOf(want) ? "open" : "hold";
  // Knock the party's guns out first when they hurt more, else the hull.
  const aim: ShipAim = partyGuns > guns && !party.down.includes("weapons") ? "weapons" : "hull";
  return { helm, aim, engineering, ...(fix ? { fix } : {}) };
}

/** The crew the foe ship has at each station: a foe's skill grows with the party's level. */
export function shipFoePosts(level: number): ShipPost[] {
  const skill = clamp(Math.round(level / 2), 1, 10);
  return (["helm", "guns", "engineering", "command"] as const).map((station) => ({ station, name: station, skill }));
}

/**
 * One round. The party's ship acts on `orders` with the people at `posts`; every foe ship acts on its own orders
 * (`foeOrders`, else shipFoeOrders) with `foePosts`. Helm first, then guns, then engineering and command.
 */
export function shipFightRound(
  fight: ShipFight,
  orders: ShipOrders,
  posts: readonly ShipPost[],
  foe: { posts?: readonly ShipPost[]; orders?: Record<string, ShipOrders> } = {},
): ShipFight {
  if (fight.outcome) return fight;
  const roll = rng(fight.seed + fight.round * 7919);
  const next: ShipFight = {
    ...fight,
    round: fight.round + 1,
    ships: fight.ships.map((ship) => ({ ...ship, down: [...ship.down] })),
    events: [],
  };
  const events = next.events;
  const party = partyShip(next);
  const foePosts = foe.posts ?? shipFoePosts(4);
  const foes = foesOf(next);
  if (!foes.length) return settle(next);
  const target = foes.find((ship) => ship.id === orders.target) ?? foes[0]!;
  const foeOrders = new Map(foes.map((ship) => [ship.id, foe.orders?.[ship.id] ?? shipFoeOrders(next, ship)]));
  // a rally lifts every station this round
  const rally =
    orders.command === "rally" && manned(posts, "command") ? 1 + Math.floor(skillAt(posts, "command") / 4) : 0;
  const partySkill = (station: ShipStation) =>
    manned(posts, station) ? skillAt(posts, station) + rally : (party.unmanned ?? -2);
  const lifeLoss = (ship: ShipFighter) => (ship.down.includes("life") ? 2 : 0);

  // Helm: each foe ship's distance moves by a contest of speed and helm skill.
  const partyBoost = orders.engineering === "boost" && manned(posts, "engineering");
  const partySpeed = speedOf(party, partyBoost) + partySkill("helm") / 2 - lifeLoss(party);
  let escaped = false;
  for (const ship of foes) {
    const theirs = foeOrders.get(ship.id)!;
    const ours: ShipHelmOrder =
      ship.id === target.id ? (orders.helm ?? "hold") : orders.helm === "flee" ? "flee" : "hold";
    const theirSpeed = speedOf(ship, theirs.engineering === "boost") + skillAt(foePosts, "helm") / 2 - lifeLoss(ship);
    const we = partySpeed + roll() * 6;
    const they = theirSpeed + roll() * 6;
    const wantUs = ours === "close" ? 1 : ours === "open" || ours === "flee" ? -1 : 0;
    const wantThem = theirs.helm === "close" ? 1 : theirs.helm === "open" || theirs.helm === "flee" ? -1 : 0;
    const from = ship.range;
    let by = 0;
    if (wantUs === wantThem) by = wantUs;
    else if (wantUs === 0) by = wantThem;
    else if (wantThem === 0) by = wantUs;
    else by = we >= they ? wantUs : wantThem;
    // boarding range is reached only by a boarding order, below
    if (by !== 0) ship.range = rangeStep(ship.range, by as -1 | 1);
    if (ship.range !== from) events.push({ kind: "move", ship: ship.id, from, to: ship.range });
    if (theirs.helm === "flee" && from === "long" && by < 0 && they > we) {
      ship.out = "fled";
      events.push({ kind: "fled", ship: ship.id });
    }
    if (ours === "flee" && from === "long" && by < 0 && we > they) escaped = true;
  }
  if (escaped && foesOf(next).every((ship) => ship.range === "long")) {
    events.push({ kind: "fled", ship: party.id });
    next.outcome = { kind: "escaped" };
    return next;
  }

  // Engineering: get a system working again, before the guns fire, so a mended gun fires this round (a gun fixed
  // after the volley was knocked out again before it could fire, ship screenshots 2027-01-02).
  const fixOne = (ship: ShipFighter, ordersOf: ShipOrders, skill: number, posted: boolean) => {
    if (ordersOf.engineering !== "fix" || !posted || !ship.down.length || ship.out) return;
    // with no system named, the guns come first: a ship that can't fire can't end the fight
    const system =
      ordersOf.fix && ship.down.includes(ordersOf.fix)
        ? ordersOf.fix
        : ship.down.includes("weapons")
          ? "weapons"
          : ship.down[0]!;
    if (roll() < clamp(0.4 + skill * 0.06, 0.1, 0.95)) {
      ship.down = ship.down.filter((one) => one !== system);
      events.push({ kind: "fixed", ship: ship.id, system });
    } else events.push({ kind: "fix-failed", ship: ship.id, system });
  };
  fixOne(party, orders, partySkill("engineering"), manned(posts, "engineering"));
  for (const escort of escortsOf(next)) fixOne(escort, { engineering: "fix" }, escort.unmanned ?? 1, true);
  for (const ship of foes) fixOne(ship, foeOrders.get(ship.id)!, skillAt(foePosts, "engineering"), true);

  // Guns: every mount fires at its ship's target.
  const fire = (from: ShipFighter, at: ShipFighter, aim: ShipAim, skill: number, brace: boolean) => {
    if (from.down.includes("weapons") || at.out) return;
    const hull = hullOf(from);
    const aimed = aim !== "hull";
    for (let gun = 0; gun < hull.mounts + (from.bonus?.mounts ?? 0); gun += 1) {
      const chance = clamp(
        HIT_AT[from.side === "foe" ? from.range : at.range] +
          skill * 0.04 -
          (speedOf(at, false) - 3) * 0.03 -
          (from.down.includes("sensors") ? 0.2 : -(from.bonus?.aim ?? 0)) -
          (aimed ? AIM_SYSTEM_PENALTY : 0),
        0.05,
        0.95,
      );
      const r = roll();
      const hit = r < chance;
      let damage = 0;
      let knocked: ShipSystem | undefined;
      if (hit) {
        const shot = SHOT_BY_SIZE[hull.size] + Math.floor(roll() * 4);
        damage = Math.max(1, (aimed ? Math.ceil(shot / 2) : shot) - armourOf(at, brace));
        at.hull = Math.max(0, at.hull - damage);
        const system = aimed
          ? roll() < AIMED_KNOCK_CHANCE
            ? (aim as ShipSystem)
            : undefined
          : roll() < HULL_SYSTEM_CHANCE
            ? SHIP_SYSTEMS[Math.floor(roll() * SHIP_SYSTEMS.length)]
            : undefined;
        if (system && !at.down.includes(system)) {
          at.down.push(system);
          knocked = system;
        }
      }
      events.push({ kind: "shot", ship: from.id, at: at.id, hit, damage, aim, ...(knocked ? { knocked } : {}) });
    }
  };
  // the party fires first on a faster helm, the foes first otherwise; both fire every round
  const partyFirst = partySpeed >= Math.max(...foes.map((ship) => speedOf(ship, false)));
  const partyBrace = orders.engineering === "brace" && manned(posts, "engineering");
  // the ship's own hands serve the guns when nobody of the party is posted there, only worse (playtest 2027-01-02: a
  // crew with nobody posted never fired a shot)
  // escorts fire at the party's target, or the nearest foe still fighting once it is out
  const escorts = escortsOf(next);
  const volley = () => {
    fire(party, target, orders.aim ?? "hull", partySkill("guns"), false);
    for (const escort of escorts) {
      const at = target.out ? foesOf(next)[0] : target;
      if (at) fire(escort, at, "hull", (escort.unmanned ?? 1) - lifeLoss(escort), false);
    }
  };
  // the foes share their fire between the party's ships, one ship each in turn
  const fleet = [party, ...escorts];
  const theirVolleys = () => {
    foes.forEach((ship, n) => {
      if (ship.out) return;
      const theirs = foeOrders.get(ship.id)!;
      const standing = fleet.filter((one) => !one.out);
      // the turn moves on each round, so a lone foe fires at the escort too (playtest 2027-01-02)
      const at = standing[(n + next.round) % Math.max(1, standing.length)] ?? party;
      fire(ship, at, theirs.aim ?? "hull", skillAt(foePosts, "guns") - lifeLoss(ship), at === party && partyBrace);
    });
  };
  if (partyFirst) {
    volley();
    theirVolleys();
  } else {
    theirVolleys();
    volley();
  }
  for (const ship of next.ships) {
    if (ship.hull > 0 || ship.out) continue;
    ship.out = ship.side === "party" ? "crippled" : "struck";
    events.push({ kind: ship.side === "party" ? "crippled" : "struck", ship: ship.id });
  }
  if (party.out === "crippled") {
    const boarder = foesOf(next)[0];
    next.outcome = {
      kind: "crippled",
      ship: boarder?.id ?? party.id,
      boarders: boarder ? Math.ceil(boarder.crew * BOARDING_SHARE) : 0,
      ...(boarder?.role ? { role: boarder.role } : {}),
    };
    return next;
  }

  // Command: strike the party's own colours, board a ship alongside, or demand a beaten one strikes.
  if (orders.command === "yield") {
    events.push({ kind: "struck", ship: party.id });
    next.outcome = { kind: "yielded", ship: target.id, ...(target.role ? { role: target.role } : {}) };
    return next;
  }
  if (orders.command === "board" && !target.out && target.range === "close" && manned(posts, "command")) {
    target.range = "boarding";
    events.push({ kind: "move", ship: target.id, from: "close", to: "boarding" });
    const boarders = Math.max(1, Math.ceil(party.crew * BOARDING_SHARE));
    events.push({ kind: "boarding", ship: target.id, by: "party", boarders });
    next.outcome = {
      kind: "boarding",
      ship: target.id,
      by: "party",
      boarders: Math.ceil(target.crew * BOARDING_SHARE),
      ...(target.role ? { role: target.role } : {}),
    };
    return next;
  }
  if (orders.command === "demand" && !target.out) {
    const beaten = target.hull / target.max;
    const chance = beaten < STRIKE_AT ? 0.35 + partySkill("command") * 0.05 + (target.down.length ? 0.15 : 0) : 0;
    if (roll() < chance) {
      target.out = "struck";
      events.push({ kind: "struck", ship: target.id });
    } else events.push({ kind: "refused", ship: target.id });
  }
  for (const ship of foes) {
    if (ship.out || ship.range !== "close") continue;
    if (foeOrders.get(ship.id)!.command !== "board") continue;
    ship.range = "boarding";
    events.push({ kind: "move", ship: ship.id, from: "close", to: "boarding" });
    const boarders = Math.max(1, Math.ceil(ship.crew * BOARDING_SHARE));
    events.push({ kind: "boarding", ship: ship.id, by: "foe", boarders });
    next.outcome = { kind: "boarding", ship: ship.id, by: "foe", boarders, ...(ship.role ? { role: ship.role } : {}) };
    return next;
  }
  return settle(next);
}

function settle(fight: ShipFight): ShipFight {
  if (fight.outcome) return fight;
  const foes = fight.ships.filter((ship) => ship.side === "foe");
  if (foes.some(live)) return fight;
  const prizes = foes.filter((ship) => ship.out === "struck").map((ship) => ship.id);
  fight.outcome = prizes.length ? { kind: "won", prizes } : { kind: "foes-fled" };
  return fight;
}

/** The party's ship record after the fight: hull lost and systems down stay until repaired (no regen). */
export function shipAfterFight(ship: GameShip, fight: ShipFight): GameShip {
  const fought = fight.ships.find((one) => one.side === "party" && one.id === ship.id);
  if (!fought) return ship;
  const { down: _down, ...rest } = ship;
  return { ...rest, hull: fought.hull, ...(fought.down.length ? { down: [...fought.down] } : {}) };
}

/**
 * What a foe does with the party's ship when the party loses (struck, or beaten on its own deck): never death.
 * Pirates and raiders take cargo and leave the ship adrift; a navy or patrol tows it to port and fines the company;
 * smugglers take cargo and go.
 */
export type ShipLossTerms = { cargo: number; towed: boolean; adrift: boolean; fineDays: number };
export function shipLossTerms(role: string | undefined, line: ShipLine): ShipLossTerms {
  const roles = SHIP_ROLES[line];
  if (role && role === roles.navy) return { cargo: 0, towed: true, adrift: false, fineDays: 10 };
  if (role && role === roles.smuggler) return { cargo: 0.5, towed: false, adrift: false, fineDays: 0 };
  return { cargo: 0.75, towed: false, adrift: true, fineDays: 0 };
}

// ── who the party meets at sea ────────────────────────────────────────────────────────────────────────────────────

/** Who sails a foe ship, by line: the first is the usual enemy, the navy the one that hunts pirates. */
const SHIP_ROLES: Record<ShipLine, { pirate: string; navy: string; smuggler: string; raider: string }> = {
  sail: { pirate: "pirate", navy: "navy", smuggler: "smuggler", raider: "privateer" },
  longship: { pirate: "raider", navy: "jarl's", smuggler: "trader", raider: "sea-king's" },
  dhow: { pirate: "corsair", navy: "sultan's", smuggler: "smuggler", raider: "raider" },
  eastern: { pirate: "wokou", navy: "imperial", smuggler: "smuggler", raider: "rebel" },
  steam: { pirate: "pirate", navy: "navy", smuggler: "smuggler", raider: "commerce raider" },
  motor: { pirate: "pirate", navy: "coast guard", smuggler: "smuggler", raider: "cartel" },
  scrap: { pirate: "raider", navy: "warlord's", smuggler: "scavenger", raider: "reaver" },
  space: { pirate: "corsair", navy: "patrol", smuggler: "smuggler", raider: "raider" },
};
export type ShipFoeRole = keyof (typeof SHIP_ROLES)["sail"];

export const shipRoleWords = (line: ShipLine, role: ShipFoeRole): string => SHIP_ROLES[line][role];

/**
 * The foe ships for a fight at sea, by the party's level: one small ship early, bigger or more ships later. Story
 * fights name their own ships through [vessels: ...]; this is for fights the Engine starts (region spawns, voyage events).
 */
export function shipFoesFor(line: ShipLine, level: number, seed: number, role: ShipFoeRole = "pirate"): ShipFighter[] {
  const roll = rng(seed);
  const classes = shipHullClasses(line);
  const pick = (size: number) => classes.find((one) => one.size === size)!;
  const sizes: number[] =
    level <= 3
      ? [roll() < 0.6 ? 1 : 2]
      : level <= 7
        ? roll() < 0.5
          ? [2]
          : [1, 1]
        : level <= 12
          ? roll() < 0.5
            ? [3]
            : [2, 2]
          : roll() < 0.5
            ? [4]
            : [3, 2];
  const who = SHIP_ROLES[line][role];
  return sizes.map((size, n) => {
    const hull = pick(size);
    const name = `${who[0]!.toUpperCase()}${who.slice(1)} ${hull.label.toLowerCase()}`;
    return shipFoeFighter(hull, `foe-ship-${n + 1}`, sizes.length > 1 ? `${name} ${n + 1}` : name, who);
  });
}

// ── the Game Master's [vessels: ...] tag ──────────────────────────────────────────────────────────────────────────

export interface ShipTagEntry {
  /** As the Game Master wrote it, less the count. */
  label: string;
  count: number;
  hull: ShipHullClass;
}

const NUMBER_WORDS: Record<string, number> = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6 };

/**
 * The ships in a [vessels: ...] tag, such as "pirate brig Black Gull; 2 cutters". An entry whose words name no hull
 * of the line is a middling ship of it, so a fight is never lost to a word the list doesn't know.
 */
export function shipsFromVesselsTag(body: string, line: ShipLine, own: readonly string[] = []): ShipTagEntry[] {
  // the Game Master often lists the company's own ship first ("player-owned brig Heron's Wake"): it is never a foe
  // the whole name, not part of a longer one ("Gull" is not the pirates' "Black Gull")
  const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const owned = own
    .map((name) => name.trim())
    .filter((name) => name.length >= 3)
    .map((name) => new RegExp(`(^|[^\\p{L}'’-])(?<!\\p{Lu}\\p{L}*\\s)${escape(name)}(?!\\s\\p{Lu})($|[^\\p{L}])`, "u"));
  const ours = (part: string) =>
    /\b(player[- ]owned|player's|party's|company's|our|your)\b/i.test(part) || owned.some((name) => name.test(part));
  return body
    .split(/[;\n]/)
    .map((part) => part.trim())
    .filter((part) => part && !ours(part))
    .slice(0, 6)
    .map((part) => {
      const counted = /^(\d+|a|an|one|two|three|four|five|six)\s+(.+)$/i.exec(part);
      const count = counted ? clamp(Number(counted[1]) || NUMBER_WORDS[counted[1]!.toLowerCase()] || 1, 1, 6) : 1;
      const label = (counted ? counted[2]! : part).trim();
      const singular = label.replace(/\b(\w+?)s\b/g, (_, word: string) => word);
      const hull =
        shipHullFromName(label, line) ??
        shipHullFromName(singular, line) ??
        shipHullClasses(line).find((one) => one.size === 2)!;
      return { label, count, hull };
    });
}

/** A tag entry's ship as the fight names it: capitalised, one of several numbered in the singular ("Pirate sloop 2"). */
function shipTagName(entry: ShipTagEntry, n: number): string {
  const one =
    entry.count > 1
      ? `${entry.label.replace(/\b(\w+?)s\b(?!.*\b\w+s\b)/, (_, word: string) => word)} ${n + 1}`
      : entry.label;
  return one.charAt(0).toUpperCase() + one.slice(1);
}

/** Foe ships for a [vessels: ...] tag's entries, numbered where there are several of one. */
export function shipFoesFromTag(entries: readonly ShipTagEntry[]): ShipFighter[] {
  const out: ShipFighter[] = [];
  for (const entry of entries) {
    // who sails it, when its words say (a "navy frigate" tows, a "pirate sloop" takes cargo)
    const roles = SHIP_ROLES[entry.hull.line];
    const role = Object.values(roles).find((one) => new RegExp(`\\b${one}`, "i").test(entry.label));
    for (let n = 0; n < entry.count; n += 1)
      out.push(shipFoeFighter(entry.hull, `foe-ship-${out.length + 1}`, shipTagName(entry, n), role));
  }
  return out.slice(0, 6);
}

/** A round's events as plain combat log lines, for every mode's log. */
export function shipFightLogLines(fight: ShipFight): string[] {
  const name = (id: string) => fight.ships.find((ship) => ship.id === id)?.name ?? id;
  // a brig's log says "lookouts", as its card does, never "sensors" (ship screenshots 2027-01-02)
  const system = (one: ShipSystem) => shipSystemWords(one, fight.line).replace(/^the /, "");
  const lines: string[] = [];
  for (const event of fight.events) {
    if (event.kind === "move") lines.push(`${name(event.ship)}: ${event.from} range to ${event.to}.`);
    else if (event.kind === "shot")
      lines.push(
        event.hit
          ? `${name(event.ship)} hits ${name(event.at)} for ${event.damage}${event.knocked ? `, ${system(event.knocked)} out of action` : ""}.`
          : `${name(event.ship)} misses ${name(event.at)}.`,
      );
    else if (event.kind === "fixed") lines.push(`${name(event.ship)} gets its ${system(event.system)} working again.`);
    else if (event.kind === "fix-failed")
      lines.push(`${name(event.ship)} can't get its ${system(event.system)} working yet.`);
    else if (event.kind === "struck") lines.push(`${name(event.ship)} strikes its colours.`);
    else if (event.kind === "crippled")
      lines.push(`${name(event.ship)} ${fight.line === "space" ? "drifts dead in space" : "lies dead in the water"}.`);
    else if (event.kind === "fled") lines.push(`${name(event.ship)} gets away.`);
    else if (event.kind === "refused") lines.push(`${name(event.ship)} refuses to strike.`);
    else if (event.kind === "boarding")
      lines.push(
        `${event.by === "party" ? "The party boards" : `${name(event.ship)} boards the party's ship:`} ${name(event.ship)}, ${event.boarders} ${event.by === "party" ? "going across" : "coming across"}.`,
      );
  }
  return lines;
}

// ── kept on the game ──────────────────────────────────────────────────────────────────────────────────────────

/** A ship fight as the game keeps it, on `gameShipFight`. */
export interface GameShipFight {
  /** The story message that started it. */
  anchor: string;
  shipId: string;
  level: number;
  fight: ShipFight;
  /** The log of every round so far. */
  log: string[];
  /** Set when its end has been settled (ship record, prizes, terms, the line to the Game Master). */
  settled?: boolean;
  /** Set when the player closed its screen: the same turn never starts it again. */
  closed?: boolean;
  /** The turn the Engine wrote to start the fight on deck after a boarding: while it is the story's last reply, the
   *  crew living aboard fight beside the party (lodgings.ts shipCrewAboard). */
  deckTurn?: string;
  /** Set once the chase before the first round is settled (chase.ts). */
  chased?: boolean;
  /** Set once the ship the party boarded and won on deck has joined the company as a prize (told.ts). */
  prized?: boolean;
}

export function gameShipFightFromMetadata(meta: Record<string, unknown>): GameShipFight | null {
  const raw = meta.gameShipFight as GameShipFight | undefined;
  return raw && typeof raw === "object" && raw.fight && Array.isArray(raw.fight.ships) ? raw : null;
}

/** Whether a ship fight is still being fought: rests, trade and travel wait for it (game-roster-place gameFightOn). */
export const gameShipFightOn = (meta: Record<string, unknown>): boolean => {
  const held = gameShipFightFromMetadata(meta);
  // its screen stays in front until the player closes it, won or lost: nothing behind it moves until then
  return !!held && !held.closed;
};

/** The distance the story told before a ship fight: grapnels, boarding planks or a ship alongside are close range, a
 *  ship within hail or in musket shot medium; anything else leaves the usual long range (null). */
export function shipToldRange(text: string): ShipRange | null {
  if (
    /\b(grapnels?|grappl(?:e|es|ed|ing)|boarding (?:planks?|hooks?|lines?)|alongside|lashed together|hull to hull|rail to rail|docking clamps?|tractor beams?)\b/i.test(
      text,
    )
  )
    return "close";
  if (/\b(within hail|hailing distance|musket shot|pistol shot|in range of (?:our|your|their) guns)\b/i.test(text))
    return "medium";
  return null;
}
