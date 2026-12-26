// A world for a maker: what a world editor draws, a place's people, what a
// story can name, and whether hand edits leave a story whole. Shared by a game's world and a world in
// the library, so a maker edits either the same way.
import {
  STORY_EXPRESSIONS,
  WORLD_DEED_KINDS,
  WORLD_SEASONS,
  checkStoryScript,
  compileGameWorld,
  worldCast,
  worldEditIssues,
  worldEditsSchema,
  worldGroundLooks,
  worldKitArtFamily,
  worldOverworld3dData,
  worldPersonByHand,
  worldPlacesByHand,
  worldSeasonNumbers,
  storyPlaceSeasons,
  storySeasonAt,
  worldTerrainEntries,
  worldTown,
  worldTownHd2dSpec,
  worldTownPeoples,
  worldTownTones,
  type CompiledWorld,
  type GameWorld,
  type StoryScript,
  type WorldEdits,
  WORLD_FURNITURE,
  layOutInterior,
  worldBuildingHasRooms,
  worldInteriorByHand,
  worldTownBase,
} from "@marinara-engine/shared";

/** A world as compiled, in the shape a world editor draws: the ground and its classes (with the look
 *  each is drawn as), the places, and the kit's words for layers, sizes and tags. */
export function worldForEditor(game: GameWorld) {
  const compiled: CompiledWorld = compileGameWorld({ ...game, edits: undefined });
  const looks = worldGroundLooks({ ...game, world: compiled });
  const terrain = worldTerrainEntries(game.kit);
  return {
    width: compiled.width,
    height: compiled.height,
    ground: compiled.ground,
    terrain: compiled.terrain.map((id, index) => {
      const entry = terrain.find((each) => each.id === id);
      return { id, label: entry?.label ?? id, kind: entry?.kind ?? "open", look: looks[index] };
    }),
    places: compiled.places.map((place) => ({
      id: place.id,
      name: place.name,
      layer: place.layer,
      depth: place.depth,
      parentId: place.parentId,
      at: place.at,
      ...(place.size ? { size: place.size, rank: place.rank } : {}),
      tags: place.tags,
    })),
    startId: compiled.startId,
    /** The groups a person added by hand may lead. */
    groups: game.brief.groups.map((group) => group.name),
    layers: game.kit.layers.map((layer) => ({
      id: layer.id,
      label: layer.label,
      settlements: Boolean(layer.settlements),
    })),
    sizes: game.kit.sizes.map((size) => ({ id: size.id, label: size.label })),
    placeTags: game.kit.placeTags.map((tag) => ({ id: tag.id, label: tag.label })),
    kit: game.kit.id,
    family: worldKitArtFamily(game.kit) ?? null,
  };
}

/** The world with these edits, saved or not (null: as it stands), or why they do not fit. */
function editedWorld(game: GameWorld, input: unknown): GameWorld | { refused: string } {
  if (input == null) return game;
  const parsed = worldEditsSchema.safeParse(input);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return { refused: `The edits do not read: ${issue?.path.join(".")}: ${issue?.message}` };
  }
  const issues = worldEditIssues(game, parsed.data);
  if (issues.length) return { refused: issues.join(" ") };
  const { edits: _edits, world: _world, frozen: _frozen, compiled: _compiled, ...inputs } = game;
  const recipe = { ...inputs, edits: parsed.data };
  return { ...recipe, world: compileGameWorld(recipe) };
}

/** What the 3D map draws for a world with these edits, saved or not, and the places its maker has made or changed; with
 *  a `town`, what the 3D town draws of that settlement instead; with one of its buildings too (`building`), its rooms:
 *  as the world lays them out and as these edits have them. */
export function worldViewForEditor(
  game: GameWorld,
  input: unknown,
  town?: unknown,
  story?: StoryScript | null,
  building?: unknown,
) {
  const edited = editedWorld(game, input);
  if ("refused" in edited) return edited;
  if (town == null) {
    // The places a story holds at a season of their own are drawn in it from the start.
    const seasonCells = story && worldSeasonNumbers(edited, storyPlaceSeasons(story, undefined, edited));
    return {
      data: { ...worldOverworld3dData(edited), ...(seasonCells ? { seasonCells } : {}) },
      byHand: [...worldPlacesByHand(edited)],
    };
  }
  const place = edited.world.places.find((each) => each.id === town);
  const laidOut = place && worldTown(edited, place.id);
  const spec = place && worldTownHd2dSpec(edited, place.id);
  if (!place || !laidOut || !spec) return { refused: "No such settlement in this world." };
  const kit = { id: edited.kit.id, family: worldKitArtFamily(edited.kit) ?? null };
  if (building != null) {
    const inTown = laidOut.buildings.find((each) => each.id === building);
    if (!inTown || !worldBuildingHasRooms(edited, inTown)) return { refused: "This building has no rooms." };
    const { seats: _seats, ...plain } = layOutInterior(edited, laidOut, inTown);
    return { data: { kit }, laidOut: plain, rooms: worldInteriorByHand(edited, laidOut, inTown.id) };
  }
  const { people: _people, homeOf: _homeOf, workOf: _workOf, ...drawn } = laidOut;
  const held = story && storySeasonAt(story, undefined, edited, place.id, 0);
  return {
    // The season its story holds the town at, as `season` is asked for (0 spring to 3 winter).
    ...(held?.held ? { season: WORLD_SEASONS.indexOf(held.season) } : {}),
    data: {
      town: { ...drawn, people: [] },
      spec,
      kit,
      people: worldTownPeoples(edited, place),
      tones: worldTownTones(edited, place.id) ?? null,
    },
    // What a maker names the buildings by, and how the town is built as the world has it.
    buildings: drawn.buildings
      .filter((each) => each.kind !== "home")
      .map((each) => ({
        id: each.id,
        kind: each.kind,
        name: each.name,
        role: each.role,
        near: each.near,
        door: each.door3d,
        rooms: worldBuildingHasRooms(edited, each),
      })),
    spec,
  };
}

/** A settlement's town as a town editor lays it out: as the world lays it out, without its
 *  own hand layout (which the editor applies as it edits), with its lots; and that layout. Null for a
 *  place that is not a settlement. */
export function worldTownForEditor(game: GameWorld, settlementId: string) {
  const town = worldTown(game, settlementId, undefined, { byHand: false });
  if (!town) return null;
  const { people: _people, homeOf: _homeOf, workOf: _workOf, ...drawn } = town;
  return { town: drawn, layout: game.edits?.towns?.find((each) => each.settlement === settlementId) ?? null };
}

/** A building's rooms for a room editor: as laid out (in the town as laid out by hand),
 *  before any furniture placed by hand, with the hand furnishing kept for it, if any. Null for no such
 *  building, or one that is a part of town. */
export function worldInteriorForEditor(game: GameWorld, settlementId: string, buildingId: string) {
  const town = worldTownBase(game, settlementId);
  const building = town?.buildings.find((each) => each.id === buildingId);
  if (!town || !building || !worldBuildingHasRooms(game, building)) return null;
  const { seats: _seats, ...interior } = layOutInterior(game, town, building);
  return {
    interior,
    edit:
      game.edits?.interiors?.find((each) => each.settlement === settlementId && each.building === buildingId) ?? null,
    furniture: WORLD_FURNITURE,
  };
}

/** A place's people as the world has them, its hand edits applied. */
export function worldPeopleOf(game: GameWorld, placeId: string) {
  return worldCast(game, placeId).map((person) => ({
    id: person.id,
    name: person.name,
    named: person.named,
    role: person.role,
    byHand: worldPersonByHand(person.id),
  }));
}

/** What a story can name in this world, for a story maker: its places as edited, its groups, the deeds
 *  its kit has on, and the expressions a speaker can wear (its people come from `worldPeopleOf`). */
export function storyNamesOf(game: GameWorld) {
  return {
    places: game.world.places.map((place) => ({
      id: place.id,
      name: place.name,
      parentId: place.parentId ?? null,
      settlement: place.rank !== undefined,
    })),
    groups: game.brief.groups.map((group) => group.name),
    deeds: (Object.keys(WORLD_DEED_KINDS) as Array<keyof typeof WORLD_DEED_KINDS>).filter(
      (deed) => game.kit.change.kinds[WORLD_DEED_KINDS[deed]].on,
    ),
    expressions: STORY_EXPRESSIONS,
  };
}

/** Why a world's story would not survive these hand edits (it names something they take away), or
 *  null. */
export function editsStoryRefusal(
  game: GameWorld,
  edits: WorldEdits | undefined,
  story: StoryScript | null,
): { error: string; issues: string[] } | null {
  if (!story) return null;
  const fits = checkStoryScript({ ...game, edits, world: compileGameWorld({ ...game, edits }) }, story);
  return fits.ok
    ? null
    : { error: `The game's story names what these edits take away: ${fits.issues[0]}`, issues: fits.issues };
}
