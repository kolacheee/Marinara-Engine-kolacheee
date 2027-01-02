// A world for a maker: what a world editor draws, a place's people, what a
// story can name, and whether hand edits leave a story whole. Shared by a game's world and a world in
// the library, so a maker edits either the same way.
import { z } from "zod";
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
  worldOutInTheLand,
  worldPersonByHand,
  worldPlaceReach,
  worldPlacesByHand,
  worldSeasonNumbers,
  storyPlaceSeasons,
  storySeasonAt,
  worldTerrainEntries,
  worldTown,
  worldTownHd2dSpec,
  worldTownPeoples,
  worldTownTones,
  worldTravelMeans,
  worldTrip,
  type CompiledWorld,
  type GameWorld,
  type StoryScript,
  type WorldEdits,
  WORLD_FURNITURE,
  layOutInterior,
  worldBuildingHasRooms,
  worldPlaceUnasked,
  WEATHER_TYPES,
  WORLD_PEOPLE_ARCHETYPES,
  WORLD_PEOPLE_TEMPERS,
  WORLD_SETTING_KEYS,
  checkWorldBrief,
  worldBriefPlaced,
  worldPeoples,
  worldPlaceNamed,
  worldSettingFestivals,
  worldSettingOf,
  type WorldBrief,
  worldInteriorByHand,
  worldTownBase,
} from "@marinara-engine/shared";

/** Who can fight a war: the lands towns stand in, the groups and the peoples (Capability API 1.889). */
const worldPowersOf = ({ world, brief }: GameWorld) => [
  ...new Set([
    ...world.places
      .filter((place) => place.rank === undefined)
      .filter((place) => world.places.some((each) => each.parentId === place.id && each.rank !== undefined))
      .map((place) => place.name),
    ...brief.groups.map((group) => group.name),
    ...brief.peoples.map((people) => people.name),
  ]),
];

/** The most of an unfinished story kept, as JSON text. */
const STORY_DRAFT_MAX_CHARS = 2_000_000;
/** An unfinished story as a maker sends it: any object, since what is missing is why it is a draft. */
export const storyDraftBodySchema = z.object({
  draft: z
    .record(z.string(), z.unknown())
    .refine((draft) => JSON.stringify(draft).length <= STORY_DRAFT_MAX_CHARS)
    .nullable(),
});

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
      ...(place.note ? { note: place.note } : {}),
      ...(place.abandoned ? { abandoned: true } : {}),
      /** The description names it: it stays in a world of only the maker's own (`edits.onlyMade`). */
      ...(place.named ? { named: true } : {}),
    })),
    startId: compiled.startId,
    /** The groups a person added by hand may lead. */
    groups: game.brief.groups.map((group) => group.name),
    powers: worldPowersOf(game),
    layers: game.kit.layers.map((layer) => ({
      id: layer.id,
      label: layer.label,
      settlements: Boolean(layer.settlements),
    })),
    /** `reach`: how many cells from its middle the settlement's own ground goes, where the overworld shows no other place. */
    sizes: game.kit.sizes.map((size, rank) => ({ id: size.id, label: size.label, reach: worldPlaceReach({ rank }) })),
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
      alone: edited.edits?.onlyMade === true,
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
    // As the setting describes them, for a maker who writes the rest of their card.
    ...(person.look ? { look: person.look } : {}),
    // The place in town they are found at.
    ...(person.at ? { at: person.at } : {}),
  }));
}

/** What a story can name in this world, for a story maker: its places as edited, its groups, the deeds
 *  its kit has on, and the expressions a speaker can wear (its people come from `worldPeopleOf`). */
export function storyNamesOf(game: GameWorld) {
  const byId = new Map(game.world.places.map((place) => [place.id, place]));
  const inSettlement = (place: GameWorld["world"]["places"][number]): boolean => {
    const parent = byId.get(place.parentId ?? "");
    return !!parent && (parent.rank !== undefined || inSettlement(parent));
  };
  const onFoot = worldTravelMeans(game.kit, []);
  return {
    /** Nobody has written yet what this world is: it still has its setting kit's general description. */
    ...(game.brief.premise === game.kit.summary ? { unwritten: true } : {}),
    /** Its maker's festivals that are over before the day games begin, in the same season. */
    past: (game.edits?.begins?.day === undefined ? [] : (game.brief.festivals ?? []))
      .filter(
        ({ season, day }) =>
          WORLD_SEASONS[Math.floor(game.edits!.begins!.day! / 90)] === season &&
          day < (game.edits!.begins!.day! % 90) + 1,
      )
      .map(({ name }) => name),
    places: game.world.places
      .filter((place) => !worldPlaceUnasked(game, place))
      .map((place) => {
        const parent = byId.get(place.parentId ?? "");
        const walk = worldTrip(game, game.world.startId, place.id, onFoot)?.days;
        return {
          id: place.id,
          name: place.name,
          parentId: place.parentId ?? null,
          settlement: place.rank !== undefined,
          /** How many days on foot it is from where the game starts. */
          ...(walk ? { walk } : {}),
          // What a place above the settlements is: "Sector", "Kingdom".
          ...(place.rank === undefined && !inSettlement(place) && game.kit.layers[place.depth]
            ? { kind: game.kit.layers[place.depth]!.label }
            : {}),
          // Out in the land its settlement stands in, not in its streets.
          ...(parent?.rank !== undefined && worldOutInTheLand(place, parent) ? { out: true } : {}),
        };
      }),
    groups: game.brief.groups.map((group) => group.name),
    powers: worldPowersOf(game),
    deeds: (Object.keys(WORLD_DEED_KINDS) as Array<keyof typeof WORLD_DEED_KINDS>).filter(
      (deed) => game.kit.change.kinds[WORLD_DEED_KINDS[deed]].on,
    ),
    expressions: STORY_EXPRESSIONS,
    // The setting its enemies are measured in.
    kit: { id: game.kit.id, family: worldKitArtFamily(game.kit) ?? null },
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
  if (fits.ok) return null;
  // By the names the maker gave them, not by the ids the script keeps.
  const things = new Map(
    (game.edits?.maps ?? []).flatMap((map) =>
      [...(map.doors ?? []), ...(map.chests ?? [])].flatMap((thing) =>
        thing.name ? [[thing.id, thing.name] as const] : [],
      ),
    ),
  );
  const titles = new Map((story.quests ?? []).map((quest) => [quest.id, quest.title]));
  const issues = fits.issues.map((issue) =>
    issue
      .replace(/door or chest "([^"]+)"/u, (all, id: string) => (things.has(id) ? `"${things.get(id)}"` : all))
      .replace(/\bquest "([^"]+)"/iu, (all, id: string) =>
        titles.get(id) ? `${all.slice(0, all.indexOf('"'))}"${titles.get(id)}"` : all,
      ),
  );
  return {
    error: `The game's story still uses something that these edits remove: ${issues[0]} Undo the change, or change that part of the story first.`,
    issues,
  };
}

/** A world's setting for a maker: what is written of it, and what it can be written with. */
export function worldSettingForEditor(game: GameWorld) {
  const { kit, brief, world } = game;
  const written = new Set(brief.peoples.map((people) => people.name));
  return {
    // By what each place is called now.
    setting: worldSettingOf(
      worldBriefPlaced(brief, (name) => worldPlaceNamed(world.places, name)?.name ?? (brief.hand ? undefined : name)),
    ),
    words: {
      groupKinds: kit.groupKinds.map((kind) => ({ id: kind.id, label: kind.label })),
      eventKinds: (Object.keys(kit.change.kinds) as Array<keyof typeof kit.change.kinds>).filter(
        (kind) => kit.change.kinds[kind].on,
      ),
      powers: worldPowersOf(game),
      weathers: WEATHER_TYPES,
      archetypes: WORLD_PEOPLE_ARCHETYPES,
      tempers: WORLD_PEOPLE_TEMPERS,
      /** The peoples the world drew for itself, beside the written ones. */
      drawnPeoples: worldPeoples(kit, world, brief.peoples)
        .filter((people) => !written.has(people.name))
        .map((people) => people.name),
      festivals: worldSettingFestivals(kit),
    },
  };
}

/** The world's brief with its setting written anew, or why it cannot be. Everything it names has to be there. */
export function worldSettingWritten(
  game: GameWorld,
  input: unknown,
): { brief: WorldBrief } | { refused: string; issues: string[] } {
  const refuse = (issues: string[]) => ({ refused: issues[0]!, issues });
  if (!input || typeof input !== "object" || Array.isArray(input)) return refuse(["Send the world's setting."]);
  const unknown = Object.keys(input).find((key) => !(WORLD_SETTING_KEYS as readonly string[]).includes(key));
  if (unknown) return refuse([`A world's setting has no "${unknown}".`]);
  const rest: Record<string, unknown> = { ...game.brief };
  for (const key of WORLD_SETTING_KEYS) delete rest[key];
  const checked = checkWorldBrief(game.kit, { premise: game.brief.premise, ...rest, ...input, hand: true });
  if (!checked.ok) return refuse(checked.issues);
  if (checked.repairs.length) return refuse(checked.repairs);
  const missing: string[] = [];
  const brief = worldBriefPlaced(checked.brief, (name) => {
    const place = worldPlaceNamed(game.world.places, name)?.name;
    if (!place) missing.push(name);
    return place;
  });
  // A side of the war may be a group or a people as well as a place.
  const powers = new Set([...brief.groups, ...brief.peoples].map((each) => each.name.toLowerCase()));
  const nowhere = missing.filter((name) => !powers.has(name.toLowerCase()));
  if (nowhere.length) return refuse(nowhere.map((name) => `This world has no place called "${name}".`));
  const [a, b] = brief.war?.sides ?? [];
  if (a && a.toLowerCase() === b?.toLowerCase()) return refuse(["A war needs two different sides."]);
  return { brief };
}
