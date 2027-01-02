// Dungeons the story makes up (the owner, 2026-12-25): a cave, a ruin or a station the Game Master or a quest names and
// the world does not have gets a spot on the map, so the party can travel there and back. They are kept beside the
// world's recipe (`gameWorld.dungeons`), laid over the compiled world whenever it is read, and never part of it.
import type { WorldKit } from "../../schemas/world-kit.schema.js";
import {
  compileLinks,
  worldStream,
  WORLD_DAYS_PER_CELL,
  worldTerrainEntries,
  type CompiledWorld,
  type WorldPlace,
} from "./compile.js";
import { dungeonBuildingSetForName, dungeonSetFor, dungeonSetForPlace, type DungeonSet } from "./dungeon-map.js";
import { worldSettlementOf } from "./engine.js";
import { gameWorldSchema, worldKitSize, worldPlaceByName, type GameWorld } from "./game-world.js";
import { WORLD_HOLD_KINDS, worldHoldKindOf, worldHoldStyle, type WorldHoldKind } from "./hold-kinds.js";
import { worldTrip } from "./sites.js";
import { worldPlaceReach } from "./overworld.js";
import { worldRoamGrid, worldRoamOpen, type WorldPoint } from "./roam.js";
import { WORLD_STORY_DUNGEONS_MAX, type WorldStoryDungeon } from "./story-dungeon-schema.js";

const SIDES: Record<string, [number, number]> = {
  north: [0, -1],
  northeast: [1, -1],
  east: [1, 0],
  southeast: [1, 1],
  south: [0, 1],
  southwest: [-1, 1],
  west: [-1, 0],
  northwest: [-1, -1],
};
/** How far off what it is near a dungeon stands when nobody says. A cell is hours to a day of walking, and such a place
 *  is mostly told of as close by. */
const NEAR_CELLS = 2;
/** The farthest one is put from what it is near, in cells. */
const FAR_CELLS = 40;

/** Places under or inside a town, which stay in it. */
const IN_TOWN =
  /\b(?:sewers?|crypts?|catacombs?|cellars?|vaults?|basements?|undercity|undercroft|subway|metro|drains|service levels)\b/iu;
export const worldDungeonStaysInTown = (name: string, kind: string | undefined) =>
  kind === "station" || IN_TOWN.test(name);

/** The dungeons the story put on the map the party is on. */
export function worldStoryDungeons(
  metadata: Record<string, unknown> | null | undefined,
  mapId: string | undefined,
): WorldStoryDungeon[] {
  const parsed = gameWorldSchema.shape.dungeons.safeParse(
    (metadata?.gameWorld as { dungeons?: unknown } | null | undefined)?.dungeons,
  );
  return parsed.success ? (parsed.data ?? []).filter((each) => each.map === mapId) : [];
}

const isHoldKind = (kind: string): kind is WorldHoldKind => kind in WORLD_HOLD_KINDS;

const laid = new WeakMap<CompiledWorld, { key: string; world: CompiledWorld }>();

/** The world with the story's dungeons on it, as places a few steps out of their settlement. */
export function withWorldStoryDungeons<T extends GameWorld | null>(
  game: T,
  metadata: Record<string, unknown> | null | undefined,
): T {
  if (!game) return game;
  const dungeons = worldStoryDungeons(metadata, game.mapId);
  if (!dungeons.length) return game;
  const key = JSON.stringify(dungeons);
  let kept = laid.get(game.world);
  if (kept?.key !== key) {
    const { layers } = game.kit;
    const settled = layers.findIndex((layer) => layer.settlements);
    const inner = layers[settled + 1];
    const places = [...game.world.places];
    const links = [...game.world.links];
    for (const dungeon of dungeons) {
      if (places.some((place) => place.id === dungeon.id)) continue;
      const own = nearestSettlement(game, dungeon.at);
      if (dungeon.kind === "settlement") {
        if (!layers[settled]) continue;
        const size = game.kit.sizes.find((each) => each.id === dungeon.size) ?? game.kit.sizes[0]!;
        const kind = worldHoldKindOf(dungeon.name, dungeon.set);
        const town: WorldPlace = {
          // (one the story says lies underground, or one the world had hidden there)
          ...(dungeon.hold && isHoldKind(dungeon.hold.kind)
            ? { hold: { ...dungeon.hold, kind: dungeon.hold.kind } }
            : kind
              ? {
                  hold: {
                    kind,
                    style: worldHoldStyle(
                      kind,
                      dungeon.name,
                      worldStream(game.seed, "hold-style", dungeon.name),
                      new Set(),
                    ),
                  },
                }
              : {}),
          id: dungeon.id,
          name: dungeon.name,
          layer: layers[settled]!.id,
          depth: settled,
          parentId: own?.parentId ?? null,
          at: dungeon.at,
          culture: own?.culture ?? game.kit.cultures[0]?.id ?? "",
          size: size.id,
          rank: game.kit.sizes.indexOf(size),
          prosperity: "modest",
          tags: [],
          named: true,
          byHand: true,
        };
        places.push(town);
        for (const to of roadsFrom(game, dungeon.at)) links.push(...linkBetween(game, to, town));
        continue;
      }
      places.push({
        id: dungeon.id,
        name: dungeon.name,
        layer: (inner ?? layers[settled] ?? layers[0]!).id,
        depth: inner ? settled + 1 : Math.max(0, settled),
        parentId: inner && own ? own.id : null,
        at: dungeon.at,
        culture: own?.culture ?? game.kit.cultures[0]?.id ?? "",
        tags: [],
        named: true,
        ...(dungeon.hold && isHoldKind(dungeon.hold.kind)
          ? { hold: { ...dungeon.hold, kind: dungeon.hold.kind } }
          : {}),
        dungeon: { ...(dungeon.kind ? { kind: dungeon.kind } : {}), ...(dungeon.set ? { set: dungeon.set } : {}) },
      });
    }
    kept = { key, world: { ...game.world, places, links } };
    laid.set(game.world, kept);
  }
  const hidden = game.hiddenHolds?.filter((hold) => !dungeons.some((dungeon) => dungeon.name === hold.name));
  return {
    ...game,
    compiled: game.compiled ?? game.world,
    world: kept.world,
    ...(game.hiddenHolds ? { hiddenHolds: hidden } : {}),
  };
}

/** The settlements a town the story added has a road to: the nearest, and up to two more that would be a long way round by
 *  way of the others. (Sonnet fantasy playtest, 2026-12-25: a hamlet on the way to Orrinsby had one road, back to the
 *  capital, and three days "down the road to Orrinsby" ended there.) */
export function roadsFrom(game: GameWorld, at: WorldPoint): WorldPlace[] {
  const away = (one: WorldPoint, other: WorldPoint) => Math.hypot(one.x - other.x, one.y - other.y);
  const settled = game.world.places
    .filter((place) => place.rank !== undefined)
    .sort((a, b) => away(a.at, at) - away(b.at, at));
  const roads = settled.slice(0, 1);
  for (const place of settled.slice(1, 10)) {
    if (roads.length > 2) break;
    if (roads.every((road) => away(road.at, at) + away(road.at, place.at) > 1.5 * away(place.at, at)))
      roads.push(place);
  }
  return roads;
}

/** One road between two settlements. */
function linkBetween(game: GameWorld, from: WorldPlace, to: WorldPlace) {
  const { world, kit } = game;
  const terrain = worldTerrainEntries(kit);
  return compileLinks(
    kit,
    Uint8Array.from(world.ground, (char) => parseInt(char, 36)),
    world.terrain.map((id) => terrain.find((entry) => entry.id === id) ?? { kind: "open" }),
    world.width,
    [from, to],
    world.generatorVersion >= 8 && world.rivers
      ? {
          rivers: new Set(world.rivers.flatMap((river) => river.path.slice(0, -1))),
          crossOnly: world.generatorVersion >= 10,
        }
      : undefined,
  );
}

const TOWN_WORDS: ReadonlyArray<readonly [RegExp, number]> = [
  [/\b(?:hamlet|farmstead|outpost|camp|homestead)\b/iu, 0],
  [/\b(?:village|settlement|colony|waystation)\b/iu, 0.25],
  [/\b(?:town|borough|township|suburb|port)\b/iu, 0.5],
  [/\b(?:city|metropolis|capital)\b/iu, 0.8],
];
/** The size of the kit's a story's town has: by the setting's own word, or by what it was called ("a village"). Undefined
 *  when neither word is one for a town. */
export function worldStoryTownSize(kit: WorldKit, size: string | undefined, kind?: string): string | undefined {
  const own = (size && worldKitSize(kit, size)) || (kind && worldKitSize(kit, kind));
  if (own) return own.id;
  for (const word of [size, kind])
    for (const [words, share] of TOWN_WORDS)
      if (word && words.test(word)) return kit.sizes[Math.round((kit.sizes.length - 1) * share)]?.id;
  return undefined;
}

/** Names that say a building, a street or a stretch of road, however big the place they were tagged with. */
const NO_TOWN =
  /^(?:the (?:road|way|path|track|trail)\b|outside|near|inside|between|aboard)|['’]s\b|,|\b(?:road|street|lane|alley|avenue|square|plaza|inn|tavern|teahouse|hotel|bar|pub|club|shop|store|market|stalls?|hall|house|home|manor|estate|mansion|villa|palace|castle|keep|temple|shrine|church|chapel|abbey|monastery|school|academy|office|agency|yamen|court|prison|jail|barracks|clinic|hospital|warehouses?|godowns?|docks?|wharf|pier|jetty|row|sheds?|tower|library|park|garden|yard|slums?|station|garage|workshop|smithy|farm|mill|mine|cave|caverns?|tunnels?|ruins?|crypt|tomb|barrow|forest|woods?|hills?|mountains?|river|lake|coast|beach|cliffs?|gates?|walls?|bridge|district|quarter|ward|rooms?|cellar|basement|apartment|flat|rooftop|deck|bay|ship|boat|barge|train|camp|campsite|clearing|crossroads|roadside|wilds?|wilderness|countryside)$/iu;
/** Whether a place the party was brought to can be a town of its own. */
export const worldNamesTown = (game: GameWorld, name: string) =>
  !NO_TOWN.test(name.trim()) &&
  name.trim().length <= 40 &&
  !game.world.places.some((place) => name.trim().toLowerCase().startsWith(`${place.name.toLowerCase()} `));

function nearestSettlement(game: GameWorld, at: WorldPoint): WorldPlace | undefined {
  const away = (place: WorldPlace) => Math.hypot(place.at.x - at.x, place.at.y - at.y);
  return game.world.places
    .filter((place) => place.rank !== undefined)
    .reduce<WorldPlace | undefined>((best, place) => (!best || away(place) < away(best) ? place : best), undefined);
}

/** The look a dungeon the Game Master names has: a building by its name (a manor, a keep, a temple) is laid out to a
 *  plan, unless it was named a cave or a station or given a look of its own; any other goes by its name too. */
export function namedDungeonSet(
  dungeon: { name: string; kind?: string; set?: string },
  family: string | undefined,
): DungeonSet {
  const building =
    !dungeon.set && dungeon.kind !== "cave" && dungeon.kind !== "station"
      ? dungeonBuildingSetForName(dungeon.name, family)
      : null;
  if (building || dungeon.set || dungeon.kind === "station")
    return building ?? dungeonSetFor(dungeon.kind, family, dungeon.set);
  // Any other goes by the words of its name, a pit or a quarry as a mine does; one that says nothing of itself is old
  // brickwork today, not a crypt with a chapel (Sonnet modern playtest, 2026-12-25: an iron mine called Kettle Pit).
  const named = dungeonSetForPlace(dungeon, family);
  if (named && (dungeon.kind !== "cave" || named.kind === "cave")) return named;
  if (/\b(?:pits?|shafts?|quarry|quarries|colliery|diggings?|workings|burrows?|dens?|hollows?)\b/iu.test(dungeon.name))
    return dungeonSetFor("cave", family);
  return dungeonSetFor(
    dungeon.kind,
    family,
    dungeon.kind !== "cave" && family === "modern" ? "dungeon_sewer" : undefined,
  );
}

/** Where a dungeon the story names stands: on free, crossable ground by `from`, on the side and as many days off as was
 *  said. `here`: the party stands before it, so it is on that very spot, or the nearest free one. */
export function worldStoryDungeonSpot(
  game: GameWorld,
  name: string,
  from: WorldPoint,
  said: { way?: string; days?: number; here?: boolean; town?: boolean } = {},
): WorldPoint | null {
  const { width, height, places } = game.world;
  const taken = new Set(places.map((place) => `${place.at.x},${place.at.y}`));
  const side = SIDES[(said.way ?? "").toLowerCase().replace(/[^a-z]/gu, "")];
  const asked = said.days ? said.days / (WORLD_DAYS_PER_CELL[game.kit.scale] ?? 1 / 4) : NEAR_CELLS;
  // (a town keeps clear of the ones there are; one told only hours off stands as near as it can: two hours down the road
  // were three and a half days on the map, playtest N98, 2027-01-01)
  const clear = said.days && asked < 4 ? 2 : 4;
  const want = said.here ? 0 : Math.max(said.town ? clear : 1, Math.min(FAR_CELLS, asked));
  const towns = said.town ? places.filter((place) => place.rank !== undefined) : [];
  let hash = 0x811c9dc5;
  for (const char of name.toLowerCase()) hash = Math.imul(hash ^ char.charCodeAt(0), 0x01000193) >>> 0;
  // As far as it is to walk, not as the crow flies: a day told was two and a half over the hills (Old-School playtest
  // N101, 2027-01-01).
  const grid = worldRoamGrid(game);
  const walked = (x: number, y: number) => {
    const steps = Math.max(1, Math.ceil(Math.hypot(x - from.x, y - from.y)));
    let days = 0;
    for (let step = 1; step <= steps; step++) {
      const along = (at: number, to: number) => Math.round(at + ((to - at) * step) / steps);
      days += grid.days[along(from.y, y) * width + along(from.x, x)] || grid.perCell * 3;
    }
    return ((days / grid.perCell) * Math.hypot(x - from.x, y - from.y)) / steps;
  };
  let best: { at: WorldPoint; cost: number } | null = null;
  const reach = Math.ceil(want) + 6;
  const [cx, cy] = [Math.round(from.x), Math.round(from.y)];
  for (let y = Math.max(1, cy - reach); y <= Math.min(height - 2, cy + reach); y++)
    for (let x = Math.max(1, cx - reach); x <= Math.min(width - 2, cx + reach); x++) {
      if (taken.has(`${x},${y}`) || !worldRoamOpen(game, { x, y })) continue;
      const [dx, dy] = [x - from.x, y - from.y];
      const far = Math.hypot(dx, dy);
      if (!said.here && far < 1) continue;
      if (
        towns.some(
          (place) =>
            Math.hypot(place.at.x - x, place.at.y - y) < Math.min(4, Math.max(clear, worldPlaceReach(place) + 0.5)),
        )
      )
        continue;
      // off the side it was said to be on costs as much as standing too near or too far
      const off = side && far ? 1 - (dx * side[0] + dy * side[1]) / (far * Math.hypot(...side)) : 0;
      const chance = (Math.imul(hash ^ (y * width + x), 0x9e3779b1) >>> 0) / 0xffffffff;
      const cost = Math.abs((said.days ? walked(x, y) : far) - want) + off * (want + 2) + (said.here ? 0 : chance);
      if (!best || cost < best.cost) best = { at: { x, y }, cost };
    }
  return best?.at ?? null;
}

/** The world's dungeons after a reply: what it added goes with another telling of it. */
export function worldStoryDungeonsWith(
  kept: readonly WorldStoryDungeon[],
  added: ReadonlyArray<Omit<WorldStoryDungeon, "id">>,
): WorldStoryDungeon[] {
  const out = [...kept];
  for (const each of added) {
    if (out.length >= WORLD_STORY_DUNGEONS_MAX) break;
    const next = Math.max(0, ...out.map((one) => Number(one.id.slice(1)))) + 1;
    out.push({ ...each, id: `d${next}` });
  }
  return out;
}

/** What the Game Master is told of them: they are on the party's map under these names. */
export function worldStoryDungeonsText(game: GameWorld): string {
  const lines = game.world.places
    .filter((place) => place.dungeon)
    .map((place) => {
      const by = worldSettlementOf(game, place.id) ?? nearestSettlement(game, place.at);
      const days = by ? worldTrip(game, by.id, place.id)?.days : undefined;
      const half = Math.max(0.5, Math.round((days ?? 0) * 2) / 2);
      const off = !days ? "" : days < 0.25 ? `${Math.round(days * 24)} h from` : `${half} days from`;
      return `${place.name}${by ? ` (${off || "by"} ${by.name})` : ""}`;
    });
  const towns = game.world.places.flatMap((place) => {
    if (place.rank === undefined || !/^d\d+$/u.test(place.id)) return [];
    const road = game.world.links.find((link) => link.from === place.id || link.to === place.id);
    const other = road && game.world.places.find((each) => each.id === (road.from === place.id ? road.to : road.from));
    const size = game.kit.sizes[place.rank]?.label.toLowerCase();
    return [`${place.name} (${size}${road && other ? `, ${road.days} days from ${other.name}` : ""})`];
  });
  return [
    ...(lines.length
      ? [`Dungeons the story put on the map, always by these names and that far to walk: ${lines.join(", ")}.`]
      : []),
    ...(towns.length ? [`Settlements the story put on the map, always by these names: ${towns.join(", ")}.`] : []),
  ].join("\n");
}

/** The place a tag's `near` means, on this map. */
export const worldDungeonNear = (game: GameWorld, near: string | undefined) => worldPlaceByName(game.world, near);
