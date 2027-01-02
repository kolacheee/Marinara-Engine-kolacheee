// ──────────────────────────────────────────────
// The world as the 3D Overworld (client lib/overworld3d) builds it: each cell's ground look and whether it is
// water, the places, ways, rivers and lost places, and a ring of the land past the map's edge
// (worldBeyondGround) for the scene's border. Plain JSON, so it can be cached or sent to a worker.
// ──────────────────────────────────────────────
import { WORLD_HOLD_KINDS } from "./hold-kinds.js";
import { worldKitArtFamily, worldKitVariant } from "./art-family.js";
import type { WorldPlace } from "./compile.js";
import { worldBeyondGround } from "./beyond.js";
import { worldPlaceUnasked, type GameWorld } from "./game-world.js";
import { worldHistory } from "./history.js";
import { worldGroundCells, worldGroundLooks, type WorldGroundLook } from "./overworld.js";
import { worldPlaceLook, type WorldPlaceLook } from "./place-looks.js";
import { worldPlaceMap } from "./place-maps.js";
import { worldSiteIsOpen, worldSites } from "./sites.js";
import { worldTownHd2dPlanned, worldTownHd2dSpec, type WorldTownHd2dSpec } from "./town-hd2d.js";

/** Cells of the land past the edge the scene draws on every side. */
export const WORLD_OVERWORLD_3D_PAD = 3;

export type WorldOverworld3dPlace = Pick<
  WorldPlace,
  "id" | "name" | "at" | "layer" | "depth" | "parentId" | "size" | "rank" | "prosperity" | "tags" | "culture"
> & {
  /** A dungeon site (worldSites). */
  site: boolean;
  /** What a site is drawn as: its hand-made map's look, or "open" for a spot with nothing to go into. */
  look?: WorldPlaceLook | "open";
  /** The words a site's model is picked by, where its name alone doesn't say what it is (a dungeon the story made). */
  words?: string;
  /** A settlement the story has ruined (the overworld's `ruined`): built as burnt shells. Set by the client. */
  ruined?: boolean;
  /** The settlement's HD-2D town spec (worldTownHd2dSpec), where its game opens settlements as HD-2D towns: the
   *  3D map builds the same town plan in miniature, so a town looks the same from the map and inside. */
  town?: WorldTownHd2dSpec;
};

export interface WorldOverworld3dData {
  /** The kit's id: the scene keys a few looks on it (cyberpunk, space). */
  kit: string;
  /** The kit's art family (worldKitArtFamily): the building style. */
  family?: string;
  /** The kit's look within its family (world-kit WORLD_KIT_VARIANTS), when it has one. */
  variant?: string;
  seed: number;
  width: number;
  height: number;
  /** Each cell's ground look and whether it is water, row by row. */
  look: WorldGroundLook[];
  wet: number[];
  /** Each cell's season where a story holds places at one (`worldSeasonNumbers`), for a world maker's map. */
  seasonCells?: Array<number | null>;
  /** The land past the edge: a ring `pad` cells wide, as a grid of (width + 2 pad) x (height + 2 pad), and the
   *  sides (west, east, north, south) where land runs on past it, not the sea. */
  beyond: { pad: number; look: WorldGroundLook[]; wet: number[]; land?: boolean[] };
  places: WorldOverworld3dPlace[];
  links: GameWorld["world"]["links"];
  rivers: NonNullable<GameWorld["world"]["rivers"]>;
  /** Where lost places stood (worldHistory). */
  lost: { at: { x: number; y: number } }[];
  startId?: string;
  /** Cells whose ground was painted by hand (y * width + x): drawn as painted, fields far from any town too. */
  painted?: number[];
}

/** The world as the 3D Overworld builds it; see the top of this file. */
export function worldOverworld3dData(game: GameWorld): WorldOverworld3dData {
  const { kit, world } = game;
  const looks = worldGroundLooks(game);
  const hd2d = worldTownHd2dPlanned(game);
  const isWater = world.terrain.map(
    (id) => (kit.terrain?.find((entry) => entry.id === id)?.kind ?? "open") === "water",
  );
  const cells = worldGroundCells(world);
  const sites = new Set(worldSites(game).map((place) => place.id));
  // What a site looks like from the land: its hand-made map's look, or a spot in the open.
  const siteLook = (id: string): WorldPlaceLook | "open" | undefined => {
    const map = sites.has(id) ? worldPlaceMap(game, id) : null;
    return map ? worldPlaceLook(map) : sites.has(id) && worldSiteIsOpen(game, id) ? "open" : undefined;
  };
  let lost: { at: { x: number; y: number } }[] = [];
  try {
    lost = worldHistory(game).lost.map((each) => ({ at: each.at }));
  } catch {
    // a world whose history cannot be told still has its land
  }
  // the ring past the edge, cut from the Engine's own land past the edge (the same the 2D map drew)
  const far = worldBeyondGround(game);
  const pad = Math.min(WORLD_OVERWORLD_3D_PAD, far.pad);
  const ringW = world.width + 2 * pad;
  const ringH = world.height + 2 * pad;
  const ringLook: WorldGroundLook[] = [];
  const ringWet: number[] = [];
  for (let y = 0; y < ringH; y++)
    for (let x = 0; x < ringW; x++) {
      const cell = far.cells[(y - pad + far.pad) * far.width + (x - pad + far.pad)]!;
      ringLook.push(looks[cell] ?? looks[0]!);
      ringWet.push(isWater[cell] ? 1 : 0);
    }
  // (the land kept round a town when its world was grown again is the town's, not a painter's)
  const kept = world.places.filter((place) => place.drawn && place.rank !== undefined);
  const painted = [...(game.edits?.ground ?? "")].flatMap((char, cell) => {
    const [x, y] = [cell % world.width, Math.floor(cell / world.width)];
    return char === "." || kept.some((place) => Math.hypot(place.at.x - x, place.at.y - y) <= 3) ? [] : [cell];
  });
  return {
    kit: kit.id ?? "",
    family: worldKitArtFamily(kit),
    ...(worldKitVariant(kit) ? { variant: worldKitVariant(kit) } : {}),
    seed: world.seed,
    width: world.width,
    height: world.height,
    look: Array.from(cells, (cell) => looks[cell]!),
    wet: Array.from(cells, (cell) => (isWater[cell] ? 1 : 0)),
    beyond: {
      pad,
      look: ringLook,
      wet: ringWet,
      land: (["west", "east", "north", "south"] as const).map(
        (side) => !!far.lands.find((land) => land.side === side && !land.sea),
      ),
    },
    places: world.places.map((place) => ({
      id: place.id,
      // (a region nobody asked for, in a world of only its maker's own, has no name on the map either)
      name: worldPlaceUnasked(game, place) ? "" : place.name,
      at: place.at,
      layer: place.layer,
      depth: place.depth,
      parentId: place.parentId,
      // A settlement underground is seen from the land by its way in only.
      size: place.hold ? undefined : place.size,
      rank: place.hold ? undefined : place.rank,
      prosperity: place.prosperity,
      tags: place.tags,
      site: sites.has(place.id) || !!place.hold,
      look: siteLook(place.id),
      ...(place.hold
        ? { words: WORLD_HOLD_KINDS[place.hold.kind].model }
        : place.dungeon
          ? { words: `${place.name} ${place.dungeon.kind ?? "dungeon"}` }
          : siteLook(place.id) === "open" && place.note
            ? { words: `${place.name}. ${place.note}` }
            : {}),
      culture: place.culture,
      ...(hd2d && place.rank !== undefined && !place.hold && !sites.has(place.id)
        ? { town: worldTownHd2dSpec(game, place.id) ?? undefined }
        : {}),
    })),
    links: world.links,
    rivers: world.rivers ?? [],
    lost,
    startId: world.startId,
    ...(painted.length ? { painted } : {}),
  };
}
