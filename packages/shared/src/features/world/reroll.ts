// A world grown again from another seed, keeping the settlements its maker picked (a maker offers
// the ones they made or changed by hand first: worldPlacesByHand). A kept settlement goes over as a place added by hand that is still drawn
// from its old seed and id (WorldPlace.drawn), so its town, rooms and people stay as they were; the ground round it
// goes over as painted ground. Everything else is the new seed's.
import type { CompiledWorld, WorldPlace } from "./compile.js";
import { WORLD_EDITS_MAX_ADDED, worldEditsVersioned, worldPersonByHand, type WorldEdits } from "./edits.js";
import { compileGameWorld, type GameWorld } from "./game-world.js";
import { worldCast } from "./people.js";

/** How far round a kept settlement its ground is kept, and new settlements keep off it, in cells. */
const KEPT_GROUND = 3;

/** The settlements a maker has put work into, or kept before: the ones to keep unless they say otherwise. */
export function worldPlacesByHand(game: GameWorld): Set<string> {
  const { edits, world } = game;
  const touched = new Set<string>([
    ...(edits?.added ?? []).map((each) => each.id),
    ...(edits?.places ?? []).map((each) => each.id),
    ...(edits?.addedPeople ?? []).map((each) => each.placeId),
    ...(edits?.people ?? []).map((each) => each.id.replace(/-\d+$/, "")),
    ...(edits?.battlefields ?? []).map((each) => each.place),
    ...(edits?.towns ?? []).map((each) => each.settlement),
    ...(edits?.interiors ?? []).map((each) => each.settlement),
    ...(edits?.maps ?? []).map((each) => each.place),
    ...(edits?.sites ?? []).map((each) => each.place),
    ...(edits?.bands ?? []).map((each) => each.place),
  ]);
  return settlementsOf(world, touched);
}

/** The settlements these places are, or are in. */
function settlementsOf(world: CompiledWorld, ids: Iterable<string>): Set<string> {
  const byId = new Map(world.places.map((place) => [place.id, place]));
  const found = new Set<string>();
  for (const id of ids) {
    let place = byId.get(id);
    while (place && place.rank === undefined) place = place.parentId ? byId.get(place.parentId) : undefined;
    if (place) found.add(place.id);
  }
  return found;
}

const near = (a: WorldPlace["at"], b: WorldPlace["at"]) => Math.hypot(a.x - b.x, a.y - b.y);
const key = (name: string) => name.trim().toLowerCase();

/** The world's new recipe (seed and edits), and each kept place's new id by its old one. */
export function rerollWorld(
  game: GameWorld,
  seed: number,
  keep: readonly string[],
): { seed: number; edits: WorldEdits; ids: Record<string, string> } | { refused: string } {
  const { world, edits } = game;
  const kept = settlementsOf(world, keep);
  const { edits: _edits, world: _world, frozen: _frozen, compiled: _compiled, ...inputs } = game;
  const next = compileGameWorld({ ...inputs, seed });
  const settlements = world.places.filter((place) => kept.has(place.id));
  const depths = [...new Set(settlements.map((place) => place.depth))];
  const inside = new Set(kept);
  for (const place of world.places) if (place.parentId && inside.has(place.parentId)) inside.add(place.id);
  const carried = world.places.filter((place) => inside.has(place.id));
  if (carried.length > WORLD_EDITS_MAX_ADDED)
    return { refused: `A world keeps at most ${WORLD_EDITS_MAX_ADDED} places when it is grown again; keep fewer.` };

  // Ids: a place added before keeps its own; the rest take the next free ones.
  const taken = new Set((edits?.added ?? []).map((each) => each.id));
  const ids: Record<string, string> = {};
  let number = 0;
  for (const place of carried) {
    if (taken.has(place.id)) ids[place.id] = place.id;
    else {
      do number++;
      while (taken.has(`e${number}`));
      ids[place.id] = `e${number}`;
    }
  }
  const holders = next.places.filter((place) => place.depth === (depths[0] ?? 0) - 1);
  const added = carried.map((place) => {
    const outer = kept.has(place.id)
      ? [...holders].sort((a, b) => near(a.at, place.at) - near(b.at, place.at))[0]?.id
      : ids[place.parentId!];
    const before = edits?.added?.find((each) => each.id === place.id);
    return {
      id: ids[place.id]!,
      name: place.name,
      layer: place.layer,
      ...(outer ? { parentId: outer } : {}),
      at: place.at,
      ...(place.size ? { size: place.size } : {}),
      ...(place.tags.length ? { tags: place.tags.slice(0, 4) } : {}),
      ...((before?.note ?? place.note) ? { note: (before?.note ?? place.note)!.slice(0, 240) } : {}),
      ...(place.culture ? { culture: place.culture } : {}),
      ...(place.prosperity ? { prosperity: place.prosperity } : {}),
      drawn: place.drawn ?? { seed: game.seed, id: place.id },
    };
  });

  // New settlements make room: none on a kept one's doorstep, none by a kept place's name.
  const names = new Set(carried.flatMap((place) => [place.name, ...(place.aliases ?? [])]).map(key));
  const removed = next.places
    .filter(
      (place) =>
        (place.rank !== undefined && settlements.some((each) => near(each.at, place.at) < KEPT_GROUND)) ||
        (place.depth >= (depths[0] ?? Infinity) && names.has(key(place.name))),
    )
    .map((place) => place.id);

  // The ground: what was painted, and the land round every kept settlement, by what it is in the new world's list.
  const terrainOf = world.terrain.map((id) => next.terrain.indexOf(id));
  const ground = Array.from(next.ground, (_, cell) => {
    const at = { x: cell % world.width, y: Math.floor(cell / world.width) };
    const painted = edits?.ground?.[cell];
    if ((!painted || painted === ".") && !settlements.some((place) => near(place.at, at) <= KEPT_GROUND)) return ".";
    const terrain = terrainOf[parseInt(world.ground[cell]!, 36)] ?? -1;
    return terrain < 0 ? "." : terrain.toString(36);
  }).join("");

  // Its people keep their names: who came from where is the new world's, and names follow from it.
  const people = carried.flatMap((place) =>
    worldCast(game, place.id).flatMap((person) =>
      person.named && !worldPersonByHand(person.id)
        ? [{ id: `${ids[place.id]}${person.id.slice(place.id.length)}`, name: person.name }]
        : [],
    ),
  );
  const swap = <T extends object>(list: readonly T[] | undefined, field: keyof T) =>
    (list ?? []).flatMap((each) => {
      const id = ids[each[field] as string];
      return id ? [{ ...each, [field]: id }] : [];
    });
  const person = (id: string) => {
    const at = id.lastIndexOf("-");
    return `${ids[id.slice(0, at)] ?? id.slice(0, at)}${id.slice(at)}`;
  };
  const layer: WorldEdits = {
    editsVersion: 1,
    ...(/[^.]/.test(ground) ? { ground } : {}),
    ...(removed.length ? { removed } : {}),
    ...(edits?.cozy ? { cozy: true as const } : {}),
    ...(edits?.onlyMade ? { onlyMade: true as const } : {}),
    ...(edits?.player ? { player: edits.player } : {}),
    ...(edits?.start && ids[edits.start] ? { start: ids[edits.start] } : {}),
    ...(added.length ? { added } : {}),
    ...(people.length ? { people: people.slice(0, 500) } : {}),
  };
  const carriedOver = {
    addedPeople: swap(edits?.addedPeople, "placeId").map(({ at, ...each }) => ({
      ...each,
      ...(at && ids[at] ? { at: ids[at] } : {}),
      id: person(each.id),
    })),
    battlefields: swap(edits?.battlefields, "place"),
    towns: swap(edits?.towns, "settlement"),
    interiors: swap(edits?.interiors, "settlement"),
    maps: swap(edits?.maps, "place").map((map) => ({
      ...map,
      ...(map.spots
        ? { spots: map.spots.map((spot) => ({ ...spot, ...(spot.people ? { people: spot.people.map(person) } : {}) })) }
        : {}),
    })),
    sites: swap(edits?.sites, "place"),
    bands: swap(edits?.bands, "place"),
  };
  for (const [name, list] of Object.entries(carriedOver)) if (list.length) Object.assign(layer, { [name]: list });
  return { seed, edits: worldEditsVersioned(layer), ids };
}
