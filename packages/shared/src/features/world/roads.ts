// What goes on along the roads without the party (the owner, 2026-12-25: a world acting by itself, "bandit raiding and
// such" beside its wars). Traders go back and forth between settlements on days anybody can work out from the seed, so
// the map draws them where they are with nothing stored. Some are robbed on the way, more of them near a war, and the
// town they were bound for runs short; now and then raiders come down on a village. What the party does about a caravan
// (sees it safe, robs it) is kept by the caravan's own id.
import { worldKitArtFamily } from "./art-family.js";
import { worldStream, type WorldPlace } from "./compile.js";
import type { WorldEngineState } from "./engine.js";
import type { GameWorld } from "./game-world.js";
import { worldGatherHash } from "./gather.js";
import { worldRoute, worldRoutePoints } from "./overworld.js";
import { worldHasStrife, worldOfStreets, worldWarFelt } from "./war.js";

export interface WorldCaravan {
  /** The traders and which of their trips this is. */
  id: string;
  from: string;
  to: string;
  at: { x: number; y: number };
  /** The day it comes in, when nothing stops it. */
  due: number;
  /** Robbers lie in wait for it further on. */
  marked: boolean;
}

/** Days traders rest in a town between two trips. */
const REST = 2;
/** The longest road traders take, in days, and the most of them on one world's roads. */
const FAR = 7;
const MOST = 10;
/** The chance that a trip is robbed in peace, and with a war at either end of it. */
const ROBBED = 0.01;
const ROBBED_AT_WAR = 0.05;
/** Days a town is short of what a lost caravan carried, or of what raiders took. */
export const WORLD_SHORT_DAYS = 14;

interface Round {
  from: WorldPlace;
  to: WorldPlace;
  days: number;
  points: Array<{ x: number; y: number }>;
}
const rounds = new WeakMap<object, Round[]>();

/** The roads traders go by: from each settlement of some size to its nearest others. */
function roundsOf(game: GameWorld): Round[] {
  const known = rounds.get(game.world);
  if (known) return known;
  const towns = game.world.places.filter((place) => place.rank !== undefined && !place.byHand);
  const found: Round[] = [];
  const pairs = new Set<string>();
  // no road is laid between worlds: a star map's lanes are ridden, not walked
  const bySize =
    worldKitArtFamily(game.kit) === "space"
      ? []
      : [...towns].sort((a, b) => b.rank! - a.rank! || (a.id < b.id ? -1 : 1));
  for (const from of bySize) {
    if (found.length >= MOST) break;
    const near = towns
      .filter((place) => place !== from && !pairs.has([from.id, place.id].sort().join("|")))
      .map((place) => ({ place, far: Math.hypot(place.at.x - from.at.x, place.at.y - from.at.y) }))
      .sort((a, b) => a.far - b.far)
      .slice(0, 3);
    for (const { place: to } of near) {
      const route = worldRoute(game.world, from.id, to.id);
      const points = route ? worldRoutePoints(game.world, route) : [];
      if (!route || route.days > FAR || route.days < 0.3 || points.length < 3) continue;
      pairs.add([from.id, to.id].sort().join("|"));
      found.push({ from, to, days: route.days, points });
      break;
    }
  }
  rounds.set(game.world, found);
  return found;
}

type RoadState = Pick<WorldEngineState, "ruined" | "caravans" | "wars" | "keepers" | "held">;

/** The trip a round of traders is on, on a day: which one, which way, and how far along (0 to 1; below 0 it rests). */
function tripOf(game: GameWorld, round: Round, index: number, day: number) {
  const leg = round.days + REST;
  const at = day + worldGatherHash(game.seed, index, 211) * leg * 2;
  const number = Math.floor(at / leg);
  const back = number % 2 === 1;
  const starts = day - (at - number * leg) + REST;
  return {
    id: `c${index + 1}-${number}`,
    number,
    from: back ? round.to : round.from,
    to: back ? round.from : round.to,
    back,
    along: (day - starts) / round.days,
    due: starts + round.days,
  };
}

/** How far along a trip is robbed, or nowhere. */
function robbedAt(game: GameWorld, state: RoadState, index: number, trip: ReturnType<typeof tripOf>) {
  if (!worldHasStrife(game) || state.caravans?.[trip.id] === "safe") return undefined;
  const war = worldWarFelt(game, state, trip.from.id) ?? worldWarFelt(game, state, trip.to.id);
  return worldGatherHash(game.seed, index, trip.number, 223) < (war ? ROBBED_AT_WAR : ROBBED)
    ? 0.35 + 0.4 * worldGatherHash(game.seed, index, trip.number, 227)
    : undefined;
}

/** The traders on the road at a moment (a day and its part). */
export function worldCaravans(game: GameWorld, state: RoadState, day: number): WorldCaravan[] {
  return roundsOf(game).flatMap((round, index) => {
    const trip = tripOf(game, round, index, day);
    if (trip.along < 0 || trip.along >= 1 || state.caravans?.[trip.id] === "lost") return [];
    if (state.ruined.includes(trip.from.id) || state.ruined.includes(trip.to.id)) return [];
    if (worldWarFelt(game, state, trip.to.id) === "siege") return [];
    const robbed = robbedAt(game, state, index, trip);
    if (robbed !== undefined && trip.along >= robbed) return [];
    const way = trip.back ? 1 - trip.along : trip.along;
    const spot = way * (round.points.length - 1);
    const [a, b] = [round.points[Math.floor(spot)]!, round.points[Math.ceil(spot)]!];
    const part = spot - Math.floor(spot);
    return [
      {
        id: trip.id,
        from: trip.from.id,
        to: trip.to.id,
        at: { x: a.x + (b.x - a.x) * part, y: a.y + (b.y - a.y) * part },
        due: trip.due,
        marked: robbed !== undefined,
      },
    ];
  });
}

/** A caravan the party had a hand in: what it carried comes in, or doesn't. */
export function worldCaravanEnds(state: WorldEngineState, caravan: WorldCaravan, end: "lost" | "safe"): void {
  (state.caravans ??= {})[caravan.id] = end;
  if (end === "lost") (state.short ??= {})[caravan.to] = { kind: "carts", until: state.day + WORLD_SHORT_DAYS };
}

/** One week on the roads: which carts never came in, and whom raiders fell on. Never where the party is. */
export function stepRoads(
  game: GameWorld,
  state: WorldEngineState,
  step: number,
  day: number,
  density: number,
  partyAt: string | undefined,
): void {
  if (!worldHasStrife(game)) return;
  const nameOf = (id: string) => game.world.places.find((place) => place.id === id)?.name ?? id;
  let told = false;
  roundsOf(game).forEach((round, index) => {
    if (state.ruined.includes(round.from.id) || state.ruined.includes(round.to.id)) return;
    for (let on = day - 6.5; on <= day; on += 0.5) {
      const trip = tripOf(game, round, index, on);
      const robbed = trip.along < 0 ? undefined : robbedAt(game, state, index, trip);
      if (robbed === undefined || trip.along < robbed || trip.along >= 1 || state.caravans?.[trip.id]) continue;
      (state.caravans ??= {})[trip.id] = "lost";
      (state.short ??= {})[trip.to.id] = { kind: "carts", until: day + WORLD_SHORT_DAYS };
      if (told) continue;
      told = true;
      state.news.push({
        day,
        kind: "conflict",
        text: `Traders from ${nameOf(trip.from.id)} were robbed on the way to ${nameOf(trip.to.id)}, and nothing they carried came in.`,
        placeId: trip.to.id,
      });
    }
  });
  const random = worldStream(game.seed, "raids", String(step));
  if (step < 2 || worldOfStreets(game) || random() >= 0.12 * density) return;
  const open = game.world.places.filter(
    (place) =>
      place.rank !== undefined &&
      place.rank <= 1 &&
      !place.byHand &&
      place.id !== partyAt &&
      place.id !== game.world.startId &&
      !state.ruined.includes(place.id) &&
      !worldWarFelt(game, state, place.id),
  );
  const place = open[Math.floor(random() * open.length)];
  if (!place) return;
  state.fortune[place.id] = Math.max(0, (state.fortune[place.id] ?? 50) - 12);
  (state.short ??= {})[place.id] = { kind: "raided", until: day + WORLD_SHORT_DAYS };
  state.news.push({
    day,
    kind: "conflict",
    text: `Raiders came down on ${place.name} by night and carried off what they could.`,
    placeId: place.id,
  });
}

/** For the Game Master: the traders beside the party on the road. */
export function worldCaravanLine(game: GameWorld, caravan: WorldCaravan, day: number): string {
  const nameOf = (id: string) => game.world.places.find((place) => place.id === id)?.name ?? id;
  const left = Math.max(1, Math.round(caravan.due - day));
  return `Beside the party on the road: traders from ${nameOf(caravan.from)} bound for ${nameOf(caravan.to)}, about ${left} ${left === 1 ? "day" : "days"} from it, with laden wagons or whatever carries goods here, a few guards and news of where they have been. They sell what they carry a little under town prices.${
    caravan.marked
      ? " Robbers lie in wait for them further on: let there be a sign the party could notice, never a certainty told outright."
      : ""
  } If the party sees them safely past a real danger or all the way, record [world: caravan="${caravan.id}" end="safe" note="how"]; if they are robbed or driven off, by the party or in front of it, end="lost". Their goods are missed where they were bound.`;
}
