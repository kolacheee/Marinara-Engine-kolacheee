// Sites on the overworld (docs/development/overworld-games.md): a cave, a mine, a crypt, a ruin or any place
// with a map made for it, out in the world rather than in a town. A site is worked out from the world,
// never stored: a place with its own cell that is not a settlement, not in one and holds none, and is one
// to go into, with a cell of its own out of its settlement's (a cave a few steps out of a village). Trips to
// and from a site leave the world's ways on foot at its settlement (or, in none, the nearest).
import { worldKitArtFamily } from "./art-family.js";
import { WORLD_DAYS_PER_CELL, type WorldLink, type WorldPlace } from "./compile.js";
import { dungeonSetForPlace, readGameDungeonTags } from "./dungeon-map.js";
import { worldSettlementOf } from "./engine.js";
import { worldPlaceByName, type GameWorld } from "./game-world.js";
import type { WorldPresent } from "./ledger.js";
import { worldOverworldHere, worldRoute, type WorldRoute, type WorldTravelMeans } from "./overworld.js";
import { worldPlaceMap, worldSiteLock } from "./place-maps.js";
import type { StoryScript } from "./story.js";

const sitesOfGame = new WeakMap<GameWorld, WorldPlace[]>();

/** The world's sites, in the world's order. */
export function worldSites(game: GameWorld): WorldPlace[] {
  let found = sitesOfGame.get(game);
  if (!found) {
    const places = game.world.places;
    const byId = new Map(places.map((place) => [place.id, place]));
    // The places that hold a settlement (a realm, a province, a system): never a site.
    const holding = new Set<string>();
    for (const settlement of places.filter((place) => place.rank !== undefined))
      for (let up = byId.get(settlement.parentId ?? ""); up; up = byId.get(up.parentId ?? "")) holding.add(up.id);
    const family = worldKitArtFamily(game.kit);
    const byName = game.world.generatorVersion >= 2;
    found = places.filter((place) => {
      if (place.rank !== undefined || holding.has(place.id)) return false;
      if (place.dungeon) return true;
      // Out of its settlement's own cell (a cave a few steps out of a village), or in no settlement.
      const settlement = worldSettlementOf(game, place.id);
      if (settlement && settlement.at.x === place.at.x && settlement.at.y === place.at.y) return false;
      // A map made by hand makes a site in any world; a name alone only from generator 2, the one that
      // made sites, so a version 1 world's towns keep every building they had.
      if (worldPlaceMap(game, place.id) !== null) return true;
      // One its maker put on a cell of its own is out there too, with or without anything to go into.
      if (place.byHand && !place.drawn && settlement) return true;
      return byName && dungeonSetForPlace(place, family) !== null;
    });
    sitesOfGame.set(game, found);
  }
  return found;
}

/** Whether a site is a spot in the open (a boundary stone, a stretch of road): gone to, with nothing to go into. */
export function worldSiteIsOpen(game: GameWorld, placeId: string): boolean {
  const site = worldSites(game).find((each) => each.id === placeId);
  return (
    !!site &&
    !site.dungeon &&
    worldPlaceMap(game, placeId) === null &&
    dungeonSetForPlace(site, worldKitArtFamily(game.kit)) === null
  );
}

/** Whether a place is one of the world's sites. */
export function worldIsSite(game: GameWorld, placeId: string | undefined): boolean {
  return placeId !== undefined && worldSites(game).some((site) => site.id === placeId);
}

/** The settlement a site's trips leave the world's ways at: its own, else the nearest by a straight line
 *  (ties to the one the world lists first). */
export function worldSiteAnchor(game: GameWorld, site: WorldPlace): WorldPlace | undefined {
  const own = worldSettlementOf(game, site.id);
  if (own) return own;
  const away = (other: WorldPlace) => Math.hypot(other.at.x - site.at.x, other.at.y - site.at.y);
  return game.world.places
    .filter((place) => place.rank !== undefined)
    .reduce<WorldPlace | undefined>((best, place) => (!best || away(place) < away(best) ? place : best), undefined);
}

/** A leg off the world's ways, on foot: the straight line's cells at the kit's first way over open ground. */
function offRoad(game: GameWorld, from: WorldPlace, to: WorldPlace): WorldLink {
  const way = game.kit.travel.find((each) => (each.crosses ?? "open") === "open") ?? game.kit.travel[0]!;
  const cells = Math.hypot(from.at.x - to.at.x, from.at.y - to.at.y);
  const days = Math.max(
    0.01,
    Math.round(((cells * WORLD_DAYS_PER_CELL[game.kit.scale]) / (way.speed ?? 1)) * 100) / 100,
  );
  return { from: from.id, to: to.id, way: way.id, days: Math.max(0.01, days) };
}

/** How far from a road a site may stand and still be come to by it, in cells. */
const SITE_ROAD_REACH = 3;

/** The ways a site adds to the world's own for a trip that starts or ends there: off the road to its settlement, and by
 *  each road that runs past it to either end of that road, so a halt on the pass is on the way over it.
 *  `arrives`: the trip ends at the site. */
function siteLinks(game: GameWorld, site: WorldPlace, other: WorldPlace, arrives: boolean): WorldLink[] {
  const { links, width } = game.world;
  const anchor = worldSiteAnchor(game, site);
  const near = (path: readonly number[], at: { x: number; y: number }) =>
    path.reduce<{ index: number; cells: number }>(
      (best, cell, index) => {
        const cells = Math.hypot((cell % width) - at.x, Math.floor(cell / width) - at.y);
        return cells < best.cells ? { index, cells } : best;
      },
      { index: 0, cells: Infinity },
    );
  const off = (place: WorldPlace) => (arrives ? offRoad(game, place, site) : offRoad(game, site, place));
  const out: WorldLink[] = anchor ? [off(anchor)] : [];
  const otherSite = worldIsSite(game, other.id);
  // two sites of one settlement: straight across, not back through it
  if (otherSite && anchor && worldSiteAnchor(game, other)?.id === anchor.id) out.push(off(other));
  for (const link of links) {
    const { path } = link;
    if (!path || path.length < 2) continue;
    const { index: at, cells } = near(path, site.at);
    if (cells > SITE_ROAD_REACH) continue;
    const part = (from: string, to: string, first: number, last: number, off: number): WorldLink => ({
      ...link,
      from,
      to,
      path: path.slice(first, last + 1),
      days: Math.max(0.01, Math.round((link.days * (last - first + off) * 100) / (path.length - 1)) / 100),
    });
    if (at > 0) out.push(part(link.from, site.id, 0, at, cells));
    if (at < path.length - 1) out.push(part(site.id, link.to, at, path.length - 1, cells));
    const beside = otherSite ? near(path, other.at) : null;
    if (!beside || beside.cells > SITE_ROAD_REACH || beside.index === at) continue;
    const [first, last] = beside.index < at ? [other.id, site.id] : [site.id, other.id];
    out.push(part(first, last, Math.min(at, beside.index), Math.max(at, beside.index), cells + beside.cells));
  }
  return out;
}

/** A trip on the overworld between two settlements or sites: by the world's ways, and off them to a site or by the
 *  road that runs past it. Null when it is no trip (the same spot, or no way joins them). */
export function worldTrip(
  game: GameWorld,
  fromId: string,
  toId: string,
  means?: WorldTravelMeans | null,
): WorldRoute | null {
  const place = (id: string) => game.world.places.find((each) => each.id === id);
  // A place inside a settlement is as far as the settlement (live playtest, 2027-01-01: no time was told for a cheese
  // house in the next town).
  const onMap = (id: string) => {
    let at = place(id);
    while (at && at.rank === undefined && !worldIsSite(game, at.id) && at.parentId) at = place(at.parentId);
    return at?.rank !== undefined ? at : place(id);
  };
  const [from, to] = [onMap(fromId), onMap(toId)];
  if (!from || !to || from === to) return null;
  [fromId, toId] = [from.id, to.id];
  // (between the stars the party may lie by a sun no lane touches: it flies on from there, space playtest, 2027-01-02)
  const adrift =
    game.kit.scale === "sector" && !game.world.links.some((link) => link.from === fromId || link.to === fromId);
  const added = [
    ...(worldIsSite(game, fromId) || adrift ? siteLinks(game, from, to, false) : []),
    ...(worldIsSite(game, toId) ? siteLinks(game, to, from, true) : []),
  ];
  if (!added.length) return worldRoute(game.world, fromId, toId, means ?? undefined);
  // (off the road too, only by what the party can take: in space, the first way is a ship's)
  const route = worldRoute({ ...game.world, links: [...game.world.links, ...added] }, fromId, toId, means ?? undefined);
  return route && { ...route, days: Math.round(route.days * 100) / 100 };
}

/** Where the party is on the overworld: a site, when the place in force is one; else the
 *  settlement of the place in force (`worldOverworldHere`). */
export function worldOverworldSpot(
  game: GameWorld,
  present: WorldPresent,
  name: string | undefined,
): WorldPlace | undefined {
  // A place the story added is in a settlement, never a site: only the world's own places are.
  const place = name ? worldPlaceByName(game.world, name) : undefined;
  if (place && worldIsSite(game, place.id)) return place;
  return worldOverworldHere(game, present, name);
}

// Story locks (sites that matter to the storyline stay closed until the Game
// Master opens them)

/** How a site is closed: shown but sealed (no trip, no going in), or hidden from the overworld. */
export type WorldSiteLock = "sealed" | "hidden";

/** The sites the story script names (anywhere in it: an arrival, an event's or a flag's place). */
function storySiteIds(game: GameWorld, story: StoryScript | null | undefined): Set<string> {
  const sites = new Set(worldSites(game).map((site) => site.id));
  const named = new Set<string>();
  if (!story) return named;
  const walk = (value: unknown) => {
    if (typeof value === "string") {
      if (sites.has(value)) named.add(value);
    } else if (Array.isArray(value)) value.forEach(walk);
    // (the weather or light a story gives a place sends nobody there: a wood made dark was shut, builder round 14)
    else if (value && typeof value === "object")
      Object.entries(value).forEach(([key, each]) => key !== "sky" && walk(each));
  };
  walk(story);
  return named;
}

/** The sites still closed: those the story names, less those the Game Master has opened in the replies
 *  so far (`[map: reveal name="..."]`, or a `[map: name="..."]` that opened its map). Read from the replies,
 *  so a regenerated or deleted reply takes its opening with it. */
export function worldSiteLocks(
  game: GameWorld,
  story: StoryScript | null | undefined,
  replies: readonly string[],
  /** The places a quest has sent the party to (`storyQuestPlaces`), open unless the creator locked them. */
  asked?: ReadonlySet<string>,
): Map<string, WorldSiteLock> {
  const locks = new Map<string, WorldSiteLock>();
  // The creator's lock (Pixelforge's `edits.sites`) where there is one; else sealed when the story names it,
  // but for a spot in the open: with nothing to go into there is nothing to keep shut.
  const named = storySiteIds(game, story);
  for (const site of worldSites(game)) {
    const lock =
      worldSiteLock(game, site.id) ??
      ((named.has(site.id) && !asked?.has(site.id) && !worldSiteIsOpen(game, site.id)) || site.hold?.sealed
        ? "sealed"
        : "open");
    if (lock !== "open") locks.set(site.id, lock);
  }
  // A building or a room inside a settlement is shut only where its maker said so, and to be seen all the same (Sonnet
  // builder playtest, 2027-01-01: a lab its maker had locked stood open in the station).
  for (const { place, lock } of game.edits?.sites ?? [])
    if (lock !== "open" && !locks.has(place) && !worldIsSite(game, place)) locks.set(place, "sealed");
  if (!locks.size) return locks;
  for (const reply of replies)
    for (const tag of readGameDungeonTags(reply)) {
      if (tag.leave) continue;
      const place = worldPlaceByName(game.world, tag.name);
      if (place) locks.delete(place.id);
    }
  return locks;
}

/** What the Game Master is told of the closed sites, or nothing. */
export function worldSiteLocksText(game: GameWorld, locks: ReadonlyMap<string, WorldSiteLock>): string {
  const names = [...locks.keys()].flatMap((id) => game.world.places.find((place) => place.id === id)?.name ?? []);
  if (!names.length) return "";
  return `Closed to the party until you reveal them with [map: reveal name="..."]: ${names.join(", ")}.`;
}

/**
 * The map cell a place's weather is read at. On a star map a colony's district or building stands on its planet, so
 * it reads the planet's cell, where its sky is; a site of its own out in space (a derelict, a wreck, a buoy) reads its
 * own cell, not the planet it is listed under (space recheck 2027-01-02: a derelict in orbit got the hot desert's clear
 * sky). The server's weather and the client's forecast both read it here, so they agree.
 */
export function worldWeatherCellOf(
  game: GameWorld,
  place: { id?: string; at: { x: number; y: number }; layer?: string; parentId?: string | null },
): { x: number; y: number } {
  if (game.kit.scale !== "sector" || place.layer === "world" || (place.id && worldIsSite(game, place.id))) return place.at;
  let up: { at: { x: number; y: number }; layer?: string; parentId?: string | null } | undefined = place;
  for (let i = 0; up && up.layer !== "world" && up.parentId && i < 8; i++) {
    const id: string = up.parentId;
    up = game.world.places.find((each) => each.id === id);
  }
  return up?.layer === "world" ? up.at : place.at;
}
