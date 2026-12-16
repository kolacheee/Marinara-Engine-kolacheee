// ──────────────────────────────────────────────
// Game: the overworld (worldgen W8)
// The game's world drawn as a pixel overworld: its ground, ways and settlements, and the party, which
// walks from settlement to settlement along the world's ways. It runs on the game's clock as Pixelforge's
// world does: while it is in front and the game waits on the player, a game minute passes every five real
// seconds, and a walk passes its days. The next turn tells the Game Master where the party walked.
// ──────────────────────────────────────────────
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { DoorOpen, Footprints, MapPin, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import {
  WORLD_EDGE_PIECE_BY_MASK,
  worldGroundCells,
  worldRoadCells,
  worldPathCells,
  worldEdgePiece,
  worldJoinedPieces,
  WORLD_DECOR_LOOKS,
  WORLD_PROP_LOOK_TILES,
  WORLD_PROP_KEEPS_GROUND,
  WORLD_BUILDING_LOOKS,
  WORLD_BUILDING_PIECES,
  WORLD_BUILDING_YARDS,
  WORLD_TREELINE_LOOKS,
  worldTreelineTrees,
  worldRangePeaks,
  worldRangeRidges,
  worldRoadBridgePiece,
  worldHistory,
  worldBeyondGround,
  worldEdgeMask,
  WORLD_FRINGE_ORDER,
  WORLD_SQUARE_LOOKS,
  worldGroundLooks,
  worldSites,
  worldTrip,
  type GameWorld,
  characterFacing,
  characterFrameAt,
  type CharacterFacing,
  type TilePack,
  type WorldPlace,
  worldDrawnSeason,
  environmentHeldCells,
  type GameLightHold,
  worldSeasonCells,
  worldWeatherBlocks,
  worldRoamGrid,
  worldRoamOpen,
  WORLD_ROAM_AT_PLACE,
  type WeatherType,
  type WorldSeason,
} from "@marinara-engine/shared";
import {
  drawOverworldWeather,
  loadOverworldWeatherArt,
  overworldCellWeather,
  overworldWeatherMoves,
  type OverworldWeatherArt,
  type OverworldWeatherScene,
  overworldWeatherIcon,
} from "./overworld-weather";
import { gameKeys, useDungeonEnter, useOverworld, useOverworldRoam, useOverworldWalk } from "../../hooks/use-game";
import { chatKeys } from "../../hooks/use-chats";
import { useQueryClient } from "@tanstack/react-query";
import {
  overworldCamera,
  overworldBaseResolution,
  useOverworldAtlas,
  useOverworldClock,
  type OverworldClockHandle,
} from "../../hooks/use-overworld-view";
import { useGameStateStore } from "../../stores/game-state.store";
import {
  OVERWORLD_TILE,
  cellNoise,
  overworldDarkness,
  paintGround,
  paintParty,
  paintSettlement,
  paintSite,
  paintShore,
  paintWay,
  paintRivers,
} from "../../lib/overworld-paint";
import { cn } from "../../lib/utils";
import { GAME_SECTION_CLASS } from "../../lib/chat-widget-colors";
import { useHd2dPrebuild } from "../../hooks/use-hd2d-prebuild";
import type { Overworld3dApi } from "../../lib/overworld3d/scene";
import { Overworld3dView } from "./Overworld3dView";

/** How much larger an image pack's settlement marker is drawn, by the place's tier (hamlet to city). */
const MARKER_GROWTH = [1.25, 1.75, 2.25, 3] as const;

/** Beyond the world's edge: the ground its border has most of (the sea around an island, open space), and
 *  whether that is water. */
function worldBeyond(game: Parameters<typeof worldGroundLooks>[0], world: Parameters<typeof worldGroundCells>[0]) {
  const looks = worldGroundLooks(game);
  const cells = worldGroundCells(world);
  const count = new Map<number, number>();
  for (let y = 0; y < world.height; y++)
    for (let x = 0; x < world.width; x++) {
      // The whole border: the top and bottom rows and the first and last columns.
      if (y > 0 && y < world.height - 1 && x > 0 && x < world.width - 1) continue;
      const cell = cells[y * world.width + x]!;
      count.set(cell, (count.get(cell) ?? 0) + 1);
    }
  const cell = [...count].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0]?.[0] ?? 0;
  // An Earth world (the Earth seed) is cut from real land: its border is the real coast, never a ragged
  // one drawn over it.
  const wet =
    !game.brief.earth &&
    (game.kit.terrain?.find((entry) => entry.id === world.terrain[cell])?.kind ?? "open") === "water";
  return { look: looks[cell] ?? looks[0]!, wet };
}

/** What the game screen can ask of the overworld: send the real time it has passed so far. */
export type WorldOverworldHandle = OverworldClockHandle;

interface WorldOverworldProps {
  chatId: string;
  game: GameWorld;
  /** Changes after each turn, so where the party is is read again. */
  turnKey: string | null;
  /** The game's clock, as the chat has it. */
  time: { day: number; hour: number; minute: number } | null;
  /** The clock runs: the overworld is in front and the game waits on the player. */
  clockRunning: boolean;
  canWalk: boolean;
  /** The setting's art family, whose tiles the overworld is drawn with when it has them. */
  family?: string;
  /** The game's own tiles (an Experience's map pack), drawn before the setting family's. */
  tilePack?: TilePack | null | "loading";
  /** Opens the town the party is in (worldgen W8b). */
  onEnterTown?: () => void;
  /** The weather where the party is, as the chat has it (a scene may have set it); drawn over its block. */
  partyWeather?: WeatherType | null;
  /** Weather drawn on the map (the player's weather effects setting). */
  weatherEffects?: boolean;
  handleRef?: MutableRefObject<WorldOverworldHandle | null>;
  /** Drawn in 3D (Overworld3dView) instead of the 2D canvas; the party, card, places and walk stay. */
  view3d?: boolean;
  /** Sends a player turn (free roaming: a meeting in the wild is told, and fought, at once). */
  onSendTurn?: (text: string) => void;
}

type Point = { x: number; y: number };

/** Cells a second the party walks on screen, and the shortest and longest a walk is shown for. */
const WALK_CELLS_PER_SECOND = 6;
const WALK_SHORTEST_MS = 1200;
const WALK_LONGEST_MS = 6000;
/** Pixels a press moves before it is a drag of the map rather than a click. */
const DRAG_PIXELS = 6;

const settlementTier = (place: WorldPlace, top: number) =>
  Math.min(3, Math.floor(((place.rank ?? 0) * 3) / Math.max(1, top)));
const centre = (place: WorldPlace): Point => ({
  x: place.at.x * OVERWORLD_TILE + OVERWORLD_TILE / 2,
  y: place.at.y * OVERWORLD_TILE + OVERWORLD_TILE / 2,
});

export function WorldOverworld({
  chatId,
  game,
  turnKey,
  time,
  clockRunning,
  canWalk,
  family,
  tilePack,
  onEnterTown,
  handleRef,
  partyWeather = null,
  weatherEffects = true,
  view3d = false,
  onSendTurn,
}: WorldOverworldProps) {
  const { t } = useTranslation();
  const { data: overworld } = useOverworld(chatId, turnKey, true);
  const walkMutation = useOverworldWalk();
  const roamMutation = useOverworldRoam();
  const queryClient = useQueryClient();
  const enterMutation = useDungeonEnter();

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const walkChipRef = useRef<HTMLSpanElement>(null);
  /** The 3D scene's handle (view3d), once it is drawn, and the card's pin on it. */
  const [scene3d, setScene3d] = useState<Overworld3dApi | null>(null);
  const cardPinRef = useRef<HTMLDivElement | null>(null);
  /** The scene a walk's frames move the party in (a new one may be swapped in mid-walk, at nightfall). */
  const scene3dRef = useRef<Overworld3dApi | null>(null);
  scene3dRef.current = scene3d;
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [selected, setSelected] = useState<string | null>(null);
  const [placesOpen, setPlacesOpen] = useState(false);
  /** Where the view looks, in world pixels; none: at the party. */
  const [lookAt, setLookAt] = useState<Point | null>(null);
  const [walking, setWalking] = useState(false);
  const walkingRef = useRef(false);

  const { world, kit } = game;
  const byId = useMemo(() => new Map(world.places.map((place) => [place.id, place])), [world]);
  const top = Math.max(1, kit.sizes.length - 1);
  const here = overworld?.here ?? null;
  // HD-2D towns (fork): the cities near the party made ahead, so entering one is quick.
  useHd2dPrebuild(game, here, overworld?.walk?.to ?? null);
  const ruined = useMemo(() => new Set(overworld?.ruined ?? []), [overworld?.ruined]);
  const scale = Math.max(2, Math.min(4, Math.floor(Math.min(size.width / 400, size.height / 260))));
  // The world's sites (a cave, a mine, a ruin out in the world), gone to and into as settlements are.
  // A hidden site is not drawn or listed until the Game Master reveals it; a sealed one is, but closed.
  const hiddenKey = (overworld?.hidden ?? []).join(",");
  const siteIds = useMemo(() => {
    const hidden = new Set(hiddenKey ? hiddenKey.split(",") : []);
    return new Set(
      worldSites(game)
        .map((place) => place.id)
        .filter((id) => !hidden.has(id)),
    );
  }, [game, hiddenKey]);
  const sealed = (id: string) => overworld?.locked?.[id] === "sealed";
  const sealedKey = Object.keys(overworld?.locked ?? {})
    .sort()
    .join(",");
  // Settlements and sites nearest the party first, by the days the way takes; those no way reaches last.
  const settlements = useMemo(() => {
    const days = (place: WorldPlace) =>
      place.id === here ? -1 : here ? (worldTrip(game, here, place.id)?.days ?? Infinity) : 0;
    return world.places
      .filter((place) => place.rank !== undefined || siteIds.has(place.id))
      .map((place) => ({ place, days: days(place) }))
      .sort((a, b) => a.days - b.days || a.place.name.localeCompare(b.place.name));
  }, [game, here, siteIds, world]);

  // ── The clock (Pixelforge's): a game minute every five real seconds while the overworld waits ──
  const { pendingMinutes, flush } = useOverworldClock(chatId, clockRunning, () => walkingRef.current, handleRef);

  const clockMinutes = time ? (time.day * 24 + time.hour) * 60 + time.minute + pendingMinutes : null;
  const darkness = clockMinutes === null ? 0 : overworldDarkness(Math.floor(clockMinutes / 60) % 24, clockMinutes % 60);
  const lit = darkness > 0.25;

  // ── The family's tiles: drawn plain until (and unless) they load ──
  // Drawn in the season of the game's day (seasonal tiles, where the pack has them), as the map's climate
  // has it: the south's summer in the north's winter, no winter at all in the tropics (climate.ts).
  const day = time?.day;
  const drawnSeason = useMemo(() => (day ? worldDrawnSeason(game, day) : undefined), [game, day]);
  const drawTile = useOverworldAtlas(family, tilePack, drawnSeason);
  // The places the story holds at a season of their own (1.351): each cell drawn in its nearest place's.
  const seasonsKey = JSON.stringify(overworld?.seasons ?? {});
  const heldCells = useMemo(
    () => worldSeasonCells(game, JSON.parse(seasonsKey) as Record<string, WorldSeason>),
    [game, seasonsKey],
  );

  // The places the Game Master holds at night or dusk (environment.ts): their cells drawn dark whatever
  // the clock, as a cursed city of endless night.
  const lightsKey = JSON.stringify(overworld?.lights ?? {});
  const lightCells = useMemo(
    () => environmentHeldCells(game, JSON.parse(lightsKey) as Record<string, GameLightHold>),
    [game, lightsKey],
  );

  // ── The weather over the map (art round 16): each block's own, the Game Master's holds over it ──
  const [weatherArt, setWeatherArt] = useState<OverworldWeatherArt | null>(null);
  useEffect(() => {
    if (!weatherEffects) return;
    let live = true;
    void loadOverworldWeatherArt().then((art) => live && setWeatherArt(art));
    return () => {
      live = false;
    };
  }, [weatherEffects]);
  const weatherDay = time?.day;
  // Read again each quarter hour of the game's clock: the systems drift a few km in that time.
  const weatherHour = time ? time.hour + Math.floor(time.minute / 15) / 4 : undefined;
  const weatherBlocks = useMemo(
    () =>
      weatherEffects && weatherDay !== undefined && weatherHour !== undefined
        ? worldWeatherBlocks(game, weatherDay, weatherHour, heldCells)
        : null,
    [game, heldCells, weatherDay, weatherEffects, weatherHour],
  );
  const weathersKey = JSON.stringify(overworld?.weathers ?? {});
  const heldWeatherCells = useMemo(
    () => environmentHeldCells(game, JSON.parse(weathersKey) as Record<string, WeatherType>),
    [game, weathersKey],
  );
  const reducedMotion = useMemo(
    () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true,
    [],
  );

  // ── What is drawn once: the ground and its ways, then the settlements ──
  // The land past the map's edge (the owner, 2026-11-08), drawn as the map is, a pad of cells round it: the
  // ground is drawn over the larger grid, the map's places, ways and rivers moved in by the pad.
  const outer = useMemo(() => {
    const beyond = worldBeyondGround(game as Parameters<typeof worldBeyondGround>[0]);
    const { pad } = beyond;
    const shift = (at: number) => (Math.floor(at / world.width) + pad) * beyond.width + (at % world.width) + pad;
    const move = <T extends { at: { x: number; y: number } }>(each: T): T => ({
      ...each,
      at: { x: each.at.x + pad, y: each.at.y + pad },
    });
    const padded = {
      ...world,
      width: beyond.width,
      height: beyond.height,
      ground: Array.from(beyond.cells, (cell) => cell.toString(36)).join(""),
      places: world.places.map(move),
      links: world.links.map((link) => (link.path ? { ...link, path: link.path.map(shift) } : link)),
      rivers: [...(world.rivers ?? []).map((river) => ({ ...river, path: river.path.map(shift) })), ...beyond.rivers],
      resources: world.resources?.map(move),
    };
    const held = heldCells
      ? Array.from({ length: beyond.width * beyond.height }, (_, at) => {
          const [x, y] = [(at % beyond.width) - pad, Math.floor(at / beyond.width) - pad];
          return x >= 0 && y >= 0 && x < world.width && y < world.height ? heldCells[y * world.width + x] : undefined;
        })
      : heldCells;
    return {
      pad,
      world: padded,
      byId: new Map(padded.places.map((place) => [place.id, place])),
      held,
      lost: worldHistory(game).lost.map(move),
    };
  }, [game, heldCells, world]);
  // In world units (16 a cell) at `resolution` canvas pixels a unit (an image pack's detail, as far as
  // the two canvases' size allows).
  const worldSize = { width: world.width * OVERWORLD_TILE, height: world.height * OVERWORLD_TILE };
  const resolution = overworldBaseResolution(
    drawTile,
    2 * (world.width + 2 * outer.pad) * (world.height + 2 * outer.pad) * OVERWORLD_TILE * OVERWORLD_TILE,
    scale * (typeof window === "undefined" ? 1 : window.devicePixelRatio || 1),
  );
  const { canvas: ground, trees } = useMemo(() => {
    // Drawn over the larger grid (see `outer`): these name its world, places and cells, not the map's.
    const { world, byId, held: heldCells, pad } = outer;
    const canvas = document.createElement("canvas");
    if (drawTile.loading)
      return { canvas, trees: [] as Array<{ x: number; y: number; id: string; pick: number; w: number; h: number }> };
    canvas.width = world.width * OVERWORLD_TILE * resolution;
    canvas.height = world.height * OVERWORLD_TILE * resolution;
    const ctx = canvas.getContext("2d");
    if (!ctx)
      return { canvas, trees: [] as Array<{ x: number; y: number; id: string; pick: number; w: number; h: number }> };
    ctx.scale(resolution, resolution);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    const looks = worldGroundLooks(game);
    const cells = worldGroundCells(world);
    const water = world.terrain.map(
      (id) => (game.kit.terrain?.find((entry) => entry.id === id)?.kind ?? "open") === "water",
    );
    const wet = (x: number, y: number) =>
      x < 0 || y < 0 || x >= world.width || y >= world.height ? true : water[cells[y * world.width + x]!]!;
    const { width, height } = world;
    // Where the sea lies beyond the map's edge, the land along the border gives way to it unevenly (a
    // coast, not the map's straight edge): border cells up to two deep, by a smooth noise along the edge,
    // are drawn as water, never a place, a way or the cells beside them.
    const wetCell: boolean[] = Array.from(cells, (cell) => water[cell]!);
    if (!pad && worldBeyond(game, world).wet && drawTile.hasEdges("water")) {
      const kept = new Set<number>();
      const keep = (x: number, y: number) => {
        for (let dy = -1; dy <= 1; dy++)
          for (let dx = -1; dx <= 1; dx++)
            if (x + dx >= 0 && y + dy >= 0 && x + dx < width && y + dy < height) kept.add((y + dy) * width + x + dx);
      };
      for (const place of world.places) keep(place.at.x, place.at.y);
      // The ways as the road pass below lays them.
      const joined = drawTile.hasPiece("road_joined", 0);
      for (const link of world.links) {
        const [from, to] = [byId.get(link.from), byId.get(link.to)];
        if (!from || !to) continue;
        const skip = (x: number, y: number) => wet(x, y);
        const cellsOn = link.path
          ? worldPathCells(link.path, width, skip, joined)
          : worldRoadCells(from.at, to.at, skip, joined);
        for (const { x, y } of cellsOn) keep(x, y);
      }
      // Depth along an edge: smooth noise over runs of about five cells, 0 to 2 cells deep.
      const depth = (edge: number, at: number) => {
        const [i, f] = [Math.floor(at / 5), (at % 5) / 5];
        const [a, b] = [cellNoise(i, edge)(83), cellNoise(i + 1, edge)(83)];
        const t = f * f * (3 - 2 * f);
        return Math.floor((a + (b - a) * t) * 3);
      };
      for (let y = 0; y < height; y++)
        for (let x = 0; x < width; x++) {
          const at = y * width + x;
          if (wetCell[at] || kept.has(at)) continue;
          if (y < depth(0, x) || height - 1 - y < depth(1, x) || x < depth(2, y) || width - 1 - x < depth(3, y))
            wetCell[at] = true;
        }
    }
    /** What follows is drawn in the season the story holds the cell at (x, y) in, or the day's. */
    const inSeason = (x: number, y: number) => {
      if (!heldCells) return;
      const at = Math.min(height - 1, Math.max(0, y)) * width + Math.min(width - 1, Math.max(0, x));
      drawTile.setCellSeason(heldCells[at] ?? undefined);
    };
    // With water edge tiles, a water cell is under-painted with the land most of its neighbours are, and
    // the water itself is drawn by the edge pieces (so a rounded shore shows land under it).
    const waterEdges = drawTile.hasEdges("water");
    const landUnder = (x: number, y: number) => {
      const count = new Map<number, number>();
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const [nx, ny] = [x + dx, y + dy];
          if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
          const cell = cells[ny * width + nx]!;
          if (!water[cell]) count.set(cell, (count.get(cell) ?? 0) + 1);
        }
      return [...count].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0]?.[0];
    };
    // The look each cell is drawn with (a water cell under its edge pieces: the land under it).
    const drawnLook: string[] = new Array(width * height);
    for (let y = 0; y < height; y++)
      for (let x = 0; x < width; x++) {
        const own = cells[y * width + x]!;
        drawnLook[y * width + x] = looks[waterEdges && wetCell[y * width + x] ? (landUnder(x, y) ?? own) : own]!;
      }
    // A wooded look with trees and a fringe: its own ground only on cells wholly among it, its edge cells
    // painted with the ground beside them, and its trees (after) standing where its fringe would curve, so
    // no forest floor shows past the trees at its edge.
    const treeLooks = new Set<string>(
      WORLD_TREELINE_LOOKS.filter((look) => drawTile.hasPiece(`treeline_${look}`, 0) && drawTile.hasFringe(look)),
    );
    // Looks whose trees hide their ground's edge, so the edge is drawn as the ground beside them. A range's
    // peaks stand apart, so its rock keeps its own fringe and the peaks stand on it.
    // Built-up looks a pack draws as buildings over street ground (like a wood's trees over its floor).
    const builtLooks = new Set<string>(
      WORLD_BUILDING_LOOKS.filter((look) => drawTile.hasPiece(`buildings_${look}`, 0)),
    );
    const coveredLooks = new Set<string>([...treeLooks].filter((look) => look !== "mountains"));
    const lookAt = (x: number, y: number) =>
      drawnLook[Math.min(height - 1, Math.max(0, y)) * width + Math.min(width - 1, Math.max(0, x))]!;
    // A cell in the middle of its look, with no water beside it: water keeps the look of the land under
    // it, and trees stand back from the shore, so a wood's floor beside water would show bare.
    const wetAt = (x: number, y: number) =>
      wetCell[Math.min(height - 1, Math.max(0, y)) * width + Math.min(width - 1, Math.max(0, x))]!;
    const inner = (x: number, y: number) => {
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++)
          if (lookAt(x + dx, y + dy) !== lookAt(x, y) || wetAt(x + dx, y + dy)) return false;
      return true;
    };
    // Fields and built-up ground keep to their own cells: a wood beside one stands on open ground (grass).
    const square = new Set<string>(WORLD_SQUARE_LOOKS.filter((look) => !builtLooks.has(look)));
    const besideLook = (x: number, y: number) => {
      const count = new Map<string, number>();
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const other = lookAt(x + dx, y + dy);
          // Water's own look (a lake with no land beside it) is never the ground under a wood's edge.
          if (wetAt(x + dx, y + dy) && drawTile.hasEdges("water")) continue;
          if (other !== lookAt(x, y) && !square.has(other) && !propLooks.has(other))
            count.set(other, (count.get(other) ?? 0) + 1);
        }
      return [...count].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0]?.[0] ?? "grass";
    };
    // Looks drawn as props over the ground beside them (the owner, 2026-11-07: craters "as like, a prop
    // that goes on top of another tile like flowers are, and the color changes to match the color
    // underneath"): the pack's crater scars are shading only, laid over open ground.
    const propLooks = new Set<string>(
      Object.entries(WORLD_PROP_LOOK_TILES)
        .filter(([, id]) => drawTile.hasPiece(id, 0))
        .map(([look]) => look),
    );
    const openGround = (look: string) =>
      !square.has(look) &&
      !propLooks.has(look) &&
      !builtLooks.has(look) &&
      !coveredLooks.has(look) &&
      look !== "mountains";
    // The open ground most of the map has, for a prop look with none near it.
    const commonOpen = (() => {
      const count = new Map<string, number>();
      drawnLook.forEach((look, at) => {
        if (!wetCell[at] && openGround(look)) count.set(look, (count.get(look) ?? 0) + 1);
      });
      return [...count].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0]?.[0] ?? "grass";
    })();
    // Each field of a prop look becomes one open ground (the one most of its border has), so its cells meet
    // the ground round them through that ground's own fringes, not in squares; the props go over it after.
    const propCells = new Map<number, string>();
    // Built-up looks the same way (the owner, 2026-11-07: the street "blob underneath" looked wrong): their
    // ground is the open ground round them, their buildings stand on it, and lanes run in to their places.
    const builtCells = new Map<number, string>();
    for (let start = 0; start < drawnLook.length; start++) {
      const look = drawnLook[start]!;
      const fieldCells = builtLooks.has(look) ? builtCells : propCells;
      if ((!propLooks.has(look) && !builtLooks.has(look)) || fieldCells.has(start)) continue;
      const field = [start];
      const seen = new Set<number>(field);
      const border = new Map<string, number>();
      for (let i = 0; i < field.length; i++) {
        const [x, y] = [field[i]! % width, Math.floor(field[i]! / width)];
        for (let dy = -1; dy <= 1; dy++)
          for (let dx = -1; dx <= 1; dx++) {
            const [nx, ny] = [x + dx, y + dy];
            if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
            const at = ny * width + nx;
            if (drawnLook[at] === look) {
              if (!seen.has(at)) {
                seen.add(at);
                field.push(at);
              }
            } else if (!wetCell[at] && openGround(drawnLook[at]!))
              border.set(drawnLook[at]!, (border.get(drawnLook[at]!) ?? 0) + 1);
          }
      }
      const ground = [...border].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0]?.[0] ?? commonOpen;
      for (const at of field) fieldCells.set(at, look);
      if (!WORLD_PROP_KEEPS_GROUND.includes(look)) for (const at of field) drawnLook[at] = ground;
    }
    const groundOf = (x: number, y: number, drawn: string, on: CanvasRenderingContext2D = ctx) => {
      const noise = cellNoise(x, y);
      inSeason(x, y);
      if (!drawTile(on, drawn, x * OVERWORLD_TILE, y * OVERWORLD_TILE, noise(99))) {
        paintGround(on, drawn as (typeof looks)[number], x * OVERWORLD_TILE, y * OVERWORLD_TILE, noise);
      }
    };
    // A wood's floor under its trees: the pack's own where it has one, else its ground in shade (the owner,
    // 2026-11-07: the old texture "looks a bit weird underneath the trees").
    const floorOf = (x: number, y: number, look: string, on: CanvasRenderingContext2D = ctx) => {
      inSeason(x, y);
      if (drawTile(on, `floor_${look}`, x * OVERWORLD_TILE, y * OVERWORLD_TILE, cellNoise(x, y)(99))) return;
      groundOf(x, y, look, on);
      // A light wood (bamboo) only a little, so the gaps by its rivers don't open dark.
      on.fillStyle = look === "bamboo" ? "rgba(10, 22, 14, 0.2)" : "rgba(10, 22, 14, 0.55)";
      on.fillRect(x * OVERWORLD_TILE, y * OVERWORLD_TILE, OVERWORLD_TILE, OVERWORLD_TILE);
    };
    // A wood's floor lies only inside it, off its roads and back from its places (the trees stand clear of
    // them, so the ground beside shows there instead).
    const clearing = new Set<number>();
    // Where history says a place stood and fell: cleared like a place, its ruins drawn there (below).
    const lostSpots = drawTile.hasPiece("ruins_props", 0) ? outer.lost : [];
    for (const lost of lostSpots)
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) clearing.add((lost.at.y + dy) * width + lost.at.x + dx);
    for (const place of world.places)
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) clearing.add((place.at.y + dy) * width + place.at.x + dx);
    // A road's cells and the cells beside them: its trees stand back from it, so the floor beside it would
    // show bare up to the road's edge.
    for (const link of world.links)
      for (const at of link.path ?? []) {
        const [x, y] = [at % width, Math.floor(at / width)];
        for (let dy = -1; dy <= 1; dy++)
          for (let dx = -1; dx <= 1; dx++)
            if (x + dx >= 0 && y + dy >= 0 && x + dx < width && y + dy < height)
              clearing.add((y + dy) * width + x + dx);
      }
    // Soft ground fades the same way instead of a hard fringe (the owner, 2026-11-07, of the sand's stepped
    // edge: "can tiles bordering deserts not have the fade effect like forest and grassland did").
    const softGround = new Set<string>(["desert"]);
    const softAt = (x: number, y: number) =>
      x >= 0 &&
      y >= 0 &&
      x < width &&
      y < height &&
      !wetCell[y * width + x] &&
      softGround.has(drawnLook[y * width + x]!);
    // Its cells wholly among it (water aside): the edge cells are drawn as the ground beside, and the soft
    // ground fades out over them from these, so its outline is a gradient, never a step of whole cells.
    const softInner = (x: number, y: number) => {
      if (!softAt(x, y)) return false;
      // On the shore the sand runs to the water (the owner, 2026-11-07: "shores are an issue for deserts").
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const [nx, ny] = [x + dx, y + dy];
          if (nx >= 0 && ny >= 0 && nx < width && ny < height && wetCell[ny * width + nx]) return true;
        }
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const [nx, ny] = [x + dx, y + dy];
          if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
          if (!softAt(nx, ny) && !wetCell[ny * width + nx]) return false;
        }
      return true;
    };
    // Under the water's edge beside whole soft ground: that ground, so the sand runs to the waterline (the
    // owner, 2026-11-07: "shores are an issue for deserts").
    const softShore = (x: number, y: number) => {
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) if (softAt(x + dx, y + dy)) return drawnLook[(y + dy) * width + x + dx];
      return undefined;
    };
    const softBeside = (x: number, y: number) => {
      const beside = besideLook(x, y);
      return openGround(beside) && !softGround.has(beside) ? beside : commonOpen;
    };
    // A built-up look's street runs over all its cells, right up to its places and its edge (its rings are
    // narrow, so an inner-only street would leave its buildings standing on the open ground beside).
    const floorAt = (x: number, y: number) =>
      x >= 0 &&
      y >= 0 &&
      x < width &&
      y < height &&
      coveredLooks.has(drawnLook[y * width + x]!) &&
      (builtLooks.has(drawnLook[y * width + x]!)
        ? !wetCell[y * width + x]
        : inner(x, y) && !clearing.has(y * width + x));
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const own = cells[y * width + x]!;
        const look = drawnLook[y * width + x]!;
        const drawn =
          coveredLooks.has(look) && !floorAt(x, y)
            ? besideLook(x, y)
            : softAt(x, y) && !softInner(x, y)
              ? softBeside(x, y)
              : wetCell[y * width + x] && softShore(x, y)
                ? softShore(x, y)!
                : look;
        if (coveredLooks.has(drawn) && drawn === look) floorOf(x, y, look);
        else groundOf(x, y, drawn);
        if (water[own] && !waterEdges) {
          paintShore(ctx, x * OVERWORLD_TILE, y * OVERWORLD_TILE, {
            n: !wet(x, y - 1),
            s: !wet(x, y + 1),
            w: !wet(x - 1, y),
            e: !wet(x + 1, y),
          });
        }
      }
    }
    // The floor fades into the ground beside it (the owner, 2026-11-07: its hard edge "looks really
    // unnatural"): over each cell next to a floor, the floor again, its alpha falling away from the floor's
    // cells over most of a cell.
    {
      const T = OVERWORLD_TILE;
      const make = () => {
        const each = document.createElement("canvas");
        each.width = each.height = Math.ceil(T * resolution);
        return each;
      };
      const [layer, mask] = [make(), make()];
      const [lctx, mctx] = [layer.getContext("2d"), mask.getContext("2d")];
      if (lctx && mctx)
        for (let y = 0; y < height; y++)
          for (let x = 0; x < width; x++) {
            // Under the water's edge too, so the ground under a shore blends as the land beside it does.
            if (floorAt(x, y) || softInner(x, y) || (wetCell[y * width + x] && softShore(x, y))) continue;
            // What fades in here, by look: a wood's floor, or soft ground (sand) from its cells beside.
            const near = new Map<string, Array<[number, number]>>();
            for (let dy = -1; dy <= 1; dy++)
              for (let dx = -1; dx <= 1; dx++) {
                if (!dx && !dy) continue;
                const [nx, ny] = [x + dx, y + dy];
                const nearLook = floorAt(nx, ny)
                  ? drawnLook[ny * width + nx]!
                  : softInner(nx, ny)
                    ? drawnLook[ny * width + nx]!
                    : nx >= 0 && ny >= 0 && nx < width && ny < height && wetCell[ny * width + nx]
                      ? softShore(nx, ny)
                      : undefined;
                if (nearLook) near.set(nearLook, [...(near.get(nearLook) ?? []), [dx, dy]]);
              }
            for (const [look, from] of near) {
              mctx.setTransform(resolution, 0, 0, resolution, 0, 0);
              mctx.globalCompositeOperation = "source-over";
              mctx.clearRect(0, 0, T, T);
              mctx.globalCompositeOperation = "lighter";
              for (const [dx, dy] of from) {
                // Each source's centre nudged by its own noise, so the edge wanders rather than steps.
                const wobble = cellNoise(x + dx, y + dy);
                const [gx, gy] = [(dx + 0.5 + (wobble(41) - 0.5) * 0.4) * T, (dy + 0.5 + (wobble(42) - 0.5) * 0.4) * T];
                // A street fades in a shorter reach than a wood's floor: past its buildings it is bare asphalt.
                const reach = builtLooks.has(look) ? 0.9 : softGround.has(look) ? 1.5 : 1.25;
                const fade = mctx.createRadialGradient(gx, gy, T * 0.45, gx, gy, T * reach);
                fade.addColorStop(0, "rgba(0,0,0,0.9)");
                fade.addColorStop(1, "rgba(0,0,0,0)");
                mctx.fillStyle = fade;
                mctx.fillRect(0, 0, T, T);
              }
              lctx.setTransform(resolution, 0, 0, resolution, -x * T * resolution, -y * T * resolution);
              lctx.globalCompositeOperation = "source-over";
              lctx.clearRect(x * T, y * T, T, T);
              if (softGround.has(look) && !coveredLooks.has(look)) groundOf(x, y, look, lctx);
              else floorOf(x, y, look, lctx);
              lctx.setTransform(1, 0, 0, 1, 0, 0);
              lctx.globalCompositeOperation = "destination-in";
              lctx.drawImage(mask, 0, 0);
              lctx.globalCompositeOperation = "source-over";
              ctx.drawImage(layer, x * T, y * T, T, T);
            }
          }
    }
    // Fringes: where the pack has one for a look, the look spills past its cells onto the ground beside it,
    // taller ground drawn last so it overhangs.
    for (const look of WORLD_FRINGE_ORDER) {
      if (
        !drawTile.hasFringe(look) ||
        !drawnLook.includes(look) ||
        coveredLooks.has(look) ||
        square.has(look) ||
        softGround.has(look) ||
        (propLooks.has(look) && !WORLD_PROP_KEEPS_GROUND.includes(look))
      )
        continue;
      // Soft ground counts as the look, so no fringe spills over it (it fades in over the look instead).
      const isLook = (x: number, y: number) =>
        drawnLook[y * width + x] === look || softAt(x, y) || (wetCell[y * width + x] && softShore(x, y) !== undefined);
      // Laid out as an edge tile is: with slanted corners and curved runs where the fringe has them.
      const fringeRows = drawTile.fringeRows(look);
      for (let y = 0; y <= height; y++)
        for (let x = 0; x <= width; x++) {
          const mask = worldEdgeMask(isLook, x, y, width, height);
          if (mask === 0 || mask === 15) continue;
          inSeason(x, y);
          drawTile.fringe(
            ctx,
            look,
            worldEdgePiece(isLook, x, y, width, height, fringeRows),
            x * OVERWORLD_TILE,
            y * OVERWORLD_TILE,
            (cx, cy) => cellNoise(cx, cy)(99),
            cellNoise(x, y)(79),
          );
        }
    }
    // Square looks drawn again over whatever fringe spilled onto them, so their edges stay the cell lines.
    if (WORLD_FRINGE_ORDER.some((look) => drawTile.hasFringe(look)))
      for (let y = 0; y < height; y++)
        for (let x = 0; x < width; x++) {
          const look = drawnLook[y * width + x]!;
          if (!square.has(look) || wetCell[y * width + x]) continue;
          groundOf(x, y, look);
        }
    /** A dual-grid pass: every corner of the map whose four cells are partly or wholly the terrain. */
    // `beyondWet`: the sea beyond the map's edge counts as water, so land on the border gets its shore
    // instead of a straight cut where the map ends (worked on the map with a ring of water around it).
    const edgePass = (terrain: "water" | "road", filled: (x: number, y: number) => boolean, beyondWet = false) => {
      const rows = drawTile.edgeRows(terrain);
      const ringed = (x: number, y: number) =>
        x < 1 || y < 1 || x > width || y > height ? true : filled(x - 1, y - 1);
      for (let y = 0; y <= height; y++)
        for (let x = 0; x <= width; x++) {
          const piece = beyondWet
            ? worldEdgePiece(ringed, x + 1, y + 1, width + 2, height + 2, rows)
            : worldEdgePiece(filled, x, y, width, height, rows);
          if (piece < 0) continue;
          inSeason(x, y);
          drawTile.edge(
            ctx,
            terrain,
            piece,
            x * OVERWORLD_TILE,
            y * OVERWORLD_TILE,
            cellNoise(x, y)(terrain === "water" ? 71 : 73),
          );
        }
    };
    if (waterEdges) edgePass("water", (x, y) => wetCell[y * width + x]!, !pad && worldBeyond(game, world).wet);
    // Rivers (world generator 7), over the ground and its shores and under the roads: each from its source
    // to the shore it runs into (a little past it, under the water's edge), the river it joins, or past
    // the map's edge.
    const riverCells = new Set<number>();
    // Each stretch of each river as drawn (in cells, with its half width), kept by the cell it starts in.
    const riverStretches = new Map<number, Array<readonly [number, number, number, number, number]>>();
    /** Whether a point (in cells) stands on a river as drawn, or within a third of a cell of its bank. */
    const byRiver = (px: number, py: number) => {
      const [cx, cy] = [Math.floor(px), Math.floor(py)];
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++)
          for (const [ax, ay, bx, by, half] of riverStretches.get((cy + dy) * width + cx + dx) ?? []) {
            const [vx, vy] = [bx - ax, by - ay];
            const t = Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / (vx * vx + vy * vy || 1)));
            if (Math.hypot(px - (ax + vx * t), py - (ay + vy * t)) < half + 0.3) return true;
          }
      return false;
    };
    if (world.rivers?.length) {
      const centre = (cell: number) => ({
        x: (cell % width) * OVERWORLD_TILE + OVERWORLD_TILE / 2,
        y: Math.floor(cell / width) * OVERWORLD_TILE + OVERWORLD_TILE / 2,
      });
      const courses = world.rivers.map((river) => {
        const points = river.path.map((cell, index) => ({ ...centre(cell), size: river.width[index] ?? 1 }));
        // A river never runs ruler-straight: each bend point between the ends is set off its line a little,
        // across the river's way, by its own cell's noise (the same world always winds the same way).
        for (let i = 1; i < points.length - 1; i++) {
          const [a, b] = [centre(river.path[i - 1]!), centre(river.path[i + 1]!)];
          const length = Math.hypot(b.x - a.x, b.y - a.y) || 1;
          // A slow swing along the river (bends a few cells long) and a little wobble of each cell's own.
          const phase = cellNoise(river.path[0]! % width, Math.floor(river.path[0]! / width))(97) * Math.PI * 2;
          const shift =
            Math.sin(i * 0.8 + phase) * 0.45 +
            (cellNoise(river.path[i]! % width, Math.floor(river.path[i]! / width))(91) - 0.5) * 0.4;
          points[i]!.x += (-(b.y - a.y) / length) * shift * OVERWORLD_TILE;
          points[i]!.y += ((b.x - a.x) / length) * shift * OVERWORLD_TILE;
        }
        const last = river.path[river.path.length - 1]!;
        if (points.length >= 2 && wetCell[last]) {
          const [a, b] = [points[points.length - 2]!, points[points.length - 1]!];
          points[points.length - 1] = { ...b, x: a.x + (b.x - a.x) * 0.7, y: a.y + (b.y - a.y) * 0.7 };
        } else if (points.length >= 2) {
          const [lx, ly] = [last % width, Math.floor(last / width)];
          if (lx === 0 || ly === 0 || lx === width - 1 || ly === height - 1) {
            const [a, b] = [points[points.length - 2]!, points[points.length - 1]!];
            points.push({ ...b, x: b.x + (b.x - a.x), y: b.y + (b.y - a.y) });
          }
        }
        for (const cell of river.path) if (!wetCell[cell]) riverCells.add(cell);
        return { points, mouth: wetCell[last] === true };
      });
      // The rivers in the colour the sea is drawn in: a water cell with water all round it, sampled.
      let waterColour = "#4a7fb5";
      let waterPattern: CanvasPattern | null = null;
      try {
        const deep = [...wetCell.keys()].find((cell) => {
          const [x, y] = [cell % width, Math.floor(cell / width)];
          if (x < 1 || y < 1 || x >= width - 1 || y >= height - 1) return false;
          for (let dy = -1; dy <= 1; dy++)
            for (let dx = -1; dx <= 1; dx++) if (!wetCell[(y + dy) * width + x + dx]) return false;
          return true;
        });
        if (deep !== undefined) {
          const [x, y] = [deep % width, Math.floor(deep / width)];
          const size = Math.max(1, Math.round(OVERWORLD_TILE * resolution));
          const data = ctx.getImageData(x * size, y * size, size, size).data;
          let [r, g, b, n] = [0, 0, 0, 0];
          for (let i = 0; i < data.length; i += 4) {
            r += data[i]!;
            g += data[i + 1]!;
            b += data[i + 2]!;
            n++;
          }
          if (n) waterColour = `rgb(${Math.round(r / n)}, ${Math.round(g / n)}, ${Math.round(b / n)})`;
          // The sea's own ripples, so a river reads as the same water, not a painted line.
          const tile = document.createElement("canvas");
          [tile.width, tile.height] = [size, size];
          tile.getContext("2d")?.putImageData(ctx.getImageData(x * size, y * size, size, size), 0, 0);
          waterPattern = ctx.createPattern(tile, "repeat");
          waterPattern?.setTransform(new DOMMatrix().scale(1 / resolution));
        }
      } catch {
        // A canvas the browser will not read back keeps the plain blue.
      }
      for (const drawn of paintRivers(ctx, courses, waterColour, waterPattern))
        for (let i = 1; i < drawn.length; i++) {
          const [a, b] = [drawn[i - 1]!, drawn[i]!];
          const stretch = [
            a.x / OVERWORLD_TILE,
            a.y / OVERWORLD_TILE,
            b.x / OVERWORLD_TILE,
            b.y / OVERWORLD_TILE,
            Math.max(a.w, b.w) / 2 / OVERWORLD_TILE,
          ] as const;
          const cell = Math.floor(stretch[1]) * width + Math.floor(stretch[0]);
          riverStretches.set(cell, [...(riverStretches.get(cell) ?? []), stretch]);
        }
    }
    // Props over their ground (crater scars, ruins, a marsh's pools and reeds): about two cells in three, half
    // of them large (two cells by two, spilling onto their neighbours).
    // The ground's own swells (craters, hills, dunes) under the ways; what stands on it (ruins, a marsh's
    // reeds) after them, a cell clear of every road and lane, so no dune lies over a ruin and no road over
    // either (the owner, 2026-11-07).
    // A road or lane on or beside the cell.
    const byWay = (x: number, y: number) => {
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const at = (y + dy) * width + x + dx;
          if (roads.has(at) || lanes.has(at)) return true;
        }
      return false;
    };
    const drawProps = (pass: 0 | 1) => {
      for (let y = 0; y < height; y++)
        for (let x = 0; x < width; x++) {
          const look = propCells.get(y * width + x);
          // Nor on a river (its rubble would lie over the stream).
          if (!look || wetCell[y * width + x] || riverCells.has(y * width + x)) continue;
          if ((look === "ruins" || look === "marsh") !== (pass === 1)) continue;
          if (pass === 1 && byWay(x, y)) continue;
          // Dunes only where the sand is whole (its edge cells fade into the ground beside).
          if (softGround.has(look) && !softInner(x, y)) continue;
          const noise = cellNoise(x, y);
          // Hills stand apart (a slope every cell reads as a heap of lumps), the rest about two cells in three.
          if (noise(63) >= (look === "hills" ? 0.35 : 0.65)) continue;
          // A large one spills half a cell round it, so never beside water (its pools would lie over the lake).
          let shore = false;
          for (let dy = -1; dy <= 1; dy++)
            for (let dx = -1; dx <= 1; dx++)
              if (wetAt(x + dx, y + dy) || riverCells.has((y + dy) * width + x + dx)) shore = true;
          const large = !shore && noise(62) < 0.55;
          let piece = large ? 4 + Math.floor(noise(64) * 4) : Math.floor(noise(65) * 4);
          // A hill field's last pieces are boulder piles: one in four of them stays, the rest are mounds.
          if (look === "hills" && piece % 4 === 3 && noise(60) < 0.75) piece -= 1 + Math.floor(noise(59) * 3);
          inSeason(x, y);
          drawTile.piece(
            ctx,
            WORLD_PROP_LOOK_TILES[look as keyof typeof WORLD_PROP_LOOK_TILES],
            piece,
            x * OVERWORLD_TILE,
            y * OVERWORLD_TILE,
            noise(66),
          );
        }
    };
    drawProps(0);
    // Ways over open ground: as road cells with joined road pieces (laid corner to corner) or road edge
    // tiles, else drawn as lines.
    const roadJoined = drawTile.hasPiece("road_joined", 0);
    const roadEdges = roadJoined || drawTile.hasEdges("road");
    const roads = new Set<number>();
    for (const link of world.links) {
      const from = byId.get(link.from);
      const to = byId.get(link.to);
      if (!from || !to) continue;
      const crosses = kit.travel.find((way) => way.id === link.way)?.crosses ?? "open";
      if (roadEdges && crosses === "open") {
        // Through the settlements too (the owner, 2026-11-07: "paths should go through and under
        // settlements"): the marker stands over the road's end.
        const skip = (x: number, y: number) => wet(x, y);
        // A way laid along the land (generator 8) runs over its own cells; an older one, straight.
        const cellsOn = link.path
          ? worldPathCells(link.path, width, skip, roadJoined)
          : worldRoadCells(from.at, to.at, skip, roadJoined);
        for (const { x, y } of cellsOn) roads.add(y * width + x);
        continue;
      }
      if (link.path) {
        for (let i = 1; i < link.path.length; i++) {
          const [a, b] = [link.path[i - 1]!, link.path[i]!];
          paintWay(
            ctx,
            { x: a % width, y: Math.floor(a / width) },
            { x: b % width, y: Math.floor(b / width) },
            crosses,
          );
        }
        continue;
      }
      paintWay(ctx, from.at, to.at, crosses);
    }
    // Lanes through built-up ground (the owner, 2026-11-07: "tiny roads centralizing around the city ... like a
    // highway system"), joining the roads they branch from.
    const lanes = new Set<number>();
    // Its own lane art where the pack has it, else the town path.
    const laneId = drawTile.hasPiece("lane_joined", 0) ? "lane_joined" : "path_joined";
    if (builtCells.size && drawTile.hasPiece(laneId, 0)) {
      // A street grid through built-up ground (the owner, 2026-11-07: the lanes "still don't lead *into* the
      // building clusters" and the city is "desperately missing a street system"): every third row and column
      // of built-up cells is a street, the grid lined up on the nearest town so its streets meet at the town's
      // heart, and the buildings stand in the blocks between.
      const AXES = [
        [1, 0],
        [0, 1],
        [-1, 0],
        [0, -1],
      ] as const;
      const placeAt = new Set(world.places.map((place) => place.at.y * width + place.at.x));
      const wayAt = (x: number, y: number) =>
        x >= 0 && y >= 0 && x < width && y < height && (lanes.has(y * width + x) || roads.has(y * width + x));
      const passable = (at: number) => !wetCell[at] && !placeAt.has(at) && (!riverCells.has(at) || roads.has(at));
      const towns = world.places.filter((place) => place.rank !== undefined);
      const anchors = towns.length ? towns : world.places;
      // Each built-up field's size: a grid only through a field of a dozen cells or more; a smaller one gets a
      // single street from its middle out to the nearest way.
      const fieldOf = new Map<number, number[]>();
      for (const start of builtCells.keys()) {
        if (fieldOf.has(start)) continue;
        const field = [start];
        fieldOf.set(start, field);
        for (let i = 0; i < field.length; i++) {
          const [x, y] = [field[i]! % width, Math.floor(field[i]! / width)];
          for (const [ax, ay] of AXES) {
            const [nx, ny] = [x + ax, y + ay];
            const next = ny * width + nx;
            if (nx < 0 || ny < 0 || nx >= width || ny >= height || fieldOf.has(next) || !builtCells.has(next)) continue;
            fieldOf.set(next, field);
            field.push(next);
          }
        }
      }
      const seeds = new Set<number>();
      for (const field of new Set(fieldOf.values())) {
        if (field.length >= 12 || field.length < 3) continue;
        const [mx, my] = [
          field.reduce((sum, at) => sum + (at % width), 0) / field.length,
          field.reduce((sum, at) => sum + Math.floor(at / width), 0) / field.length,
        ];
        const middle = field
          .filter((at) => passable(at) && !roads.has(at))
          .sort(
            (a, b) =>
              Math.hypot((a % width) - mx, Math.floor(a / width) - my) -
              Math.hypot((b % width) - mx, Math.floor(b / width) - my),
          )[0];
        if (middle === undefined) continue;
        const [cx, cy] = [middle % width, Math.floor(middle / width)];
        if (AXES.some(([ax, ay]) => wayAt(cx + ax, cy + ay))) continue;
        lanes.add(middle);
        seeds.add(middle);
      }
      for (const at of builtCells.keys()) {
        if (!passable(at) || roads.has(at) || (fieldOf.get(at)?.length ?? 0) < 12) continue;
        const [x, y] = [at % width, Math.floor(at / width)];
        const town = anchors.reduce<(typeof anchors)[number] | undefined>(
          (best, place) =>
            !best || Math.hypot(place.at.x - x, place.at.y - y) < Math.hypot(best.at.x - x, best.at.y - y)
              ? place
              : best,
          undefined,
        );
        const [ox, oy] = town ? [town.at.x, town.at.y] : [0, 0];
        if ((((x - ox) % 3) + 3) % 3 === 0 || (((y - oy) % 3) + 3) % 3 === 0) lanes.add(at);
      }
      // A street runs between blocks: a grid cell with too few built-up cells beside it (where the built-up
      // ground is a thin strip) is no street.
      for (const at of [...lanes]) {
        if (seeds.has(at)) continue;
        const [x, y] = [at % width, Math.floor(at / width)];
        let blocks = 0;
        for (let dy = -1; dy <= 1; dy++)
          for (let dx = -1; dx <= 1; dx++) {
            const next = (y + dy) * width + x + dx;
            if (
              (dx || dy) &&
              x + dx >= 0 &&
              x + dx < width &&
              builtCells.has(next) &&
              !lanes.has(next) &&
              !roads.has(next)
            )
              blocks++;
          }
        if (blocks < 3) lanes.delete(at);
      }
      // Each run of streets joins the ways: one that meets no road is led to the nearest along the cheapest
      // ground; a run of one or two cells is no street.
      const runs: number[][] = [];
      const inRun = new Set<number>();
      for (const start of lanes) {
        if (inRun.has(start)) continue;
        const run = [start];
        inRun.add(start);
        for (let i = 0; i < run.length; i++) {
          const [x, y] = [run[i]! % width, Math.floor(run[i]! / width)];
          for (const [ax, ay] of AXES) {
            const next = (y + ay) * width + x + ax;
            if (x + ax >= 0 && x + ax < width && lanes.has(next) && !inRun.has(next)) {
              inRun.add(next);
              run.push(next);
            }
          }
        }
        runs.push(run);
      }
      for (const run of runs) {
        if (run.length < 3 && !run.some((at) => seeds.has(at))) {
          for (const at of run) lanes.delete(at);
          continue;
        }
        const own = new Set(run);
        const meets = run.some((at) => {
          const [x, y] = [at % width, Math.floor(at / width)];
          return AXES.some(
            ([ax, ay]) => roads.has((y + ay) * width + x + ax) || placeAt.has((y + ay) * width + x + ax),
          );
        });
        if (meets) continue;
        // Out from the run to the nearest road or other street.
        const back = new Map<number, number>();
        const queue = [...run];
        for (const at of run) back.set(at, -1);
        let reached: number | undefined;
        for (let i = 0; i < queue.length && reached === undefined; i++) {
          const at = queue[i]!;
          const [x, y] = [at % width, Math.floor(at / width)];
          for (const [ax, ay] of AXES) {
            const [nx, ny] = [x + ax, y + ay];
            if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
            const next = ny * width + nx;
            if (back.has(next) || !passable(next)) continue;
            back.set(next, at);
            if (roads.has(next) || (lanes.has(next) && !own.has(next))) {
              reached = next;
              break;
            }
            queue.push(next);
          }
          if (queue.length > 4000) break;
        }
        if (reached === undefined) continue;
        for (let at = back.get(reached)!; at !== -1 && !own.has(at); at = back.get(at)!) lanes.add(at);
      }
      // A one-cell spur off a street (where the grid clips a corner of the built-up ground) goes.
      for (const at of [...lanes]) {
        const [x, y] = [at % width, Math.floor(at / width)];
        const ways = AXES.filter(([ax, ay]) => wayAt(x + ax, y + ay)).length;
        const core = AXES.some(([ax, ay]) => placeAt.has((y + ay) * width + x + ax));
        if (ways <= 1 && !core) {
          const [ax, ay] = AXES.find(([ax, ay]) => wayAt(x + ax, y + ay)) ?? [0, 0];
          const [nx, ny] = [x + ax, y + ay];
          const onward = AXES.filter(([bx, by]) => wayAt(nx + bx, ny + by)).length;
          if (onward >= 3 || ways === 0) lanes.delete(at);
        }
      }
      // No two-by-two of way: a lane cell that squares with its neighbours goes.
      for (const at of [...lanes]) {
        const [x, y] = [at % width, Math.floor(at / width)];
        if (
          [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1],
          ].some(([sx, sy]) => wayAt(x + sx!, y) && wayAt(x, y + sy!) && wayAt(x + sx!, y + sy!))
        )
          lanes.delete(at);
      }
      for (const at of roads) lanes.delete(at);
    }
    if (roads.size && roadJoined) {
      // Flat on the ground, each road cell's pieces by its road neighbours; pieces that spill past their
      // cells (the diagonal ones) after the rest.
      // A lane counts as a neighbour, so the road opens a junction toward it.
      const isRoad = (x: number, y: number) =>
        x >= 0 && y >= 0 && x < width && y < height && (roads.has(y * width + x) || lanes.has(y * width + x));
      const spilling: Array<() => void> = [];
      for (const at of roads) {
        const [x, y] = [at % width, Math.floor(at / width)];
        const pick = cellNoise(x, y)(73);
        const has = (piece: number) => drawTile.hasPiece("road_joined", piece, pick);
        const pieces = worldJoinedPieces(isRoad, x, y, has);
        const drawPieces = () => {
          inSeason(x, y);
          for (const piece of pieces)
            drawTile.piece(ctx, "road_joined", piece, x * OVERWORLD_TILE, y * OVERWORLD_TILE, pick);
        };
        if (pieces.some((piece) => piece >= 20)) spilling.push(drawPieces);
        else drawPieces();
      }
      for (const drawPieces of spilling) drawPieces();
    } else if (roads.size) edgePass("road", (x, y) => roads.has(y * width + x));
    if (builtCells.size && drawTile.hasPiece(laneId, 0)) {
      const joins = (x: number, y: number) =>
        x >= 0 && y >= 0 && x < width && y < height && (lanes.has(y * width + x) || roads.has(y * width + x));
      for (const at of lanes) {
        const [x, y] = [at % width, Math.floor(at / width)];
        const pick = cellNoise(x, y)(74);
        const has = (piece: number) => drawTile.hasPiece(laneId, piece, pick);
        inSeason(x, y);
        for (const piece of worldJoinedPieces(joins, x, y, has))
          drawTile.piece(ctx, laneId, piece, x * OVERWORLD_TILE, y * OVERWORLD_TILE, pick);
      }
    }
    // Bridges where a road crosses a river (the owner, 2026-11-07: "bridges that go over water instead of
    // path"), over the road's own piece on that cell.
    if (roads.size && drawTile.hasPiece("road_bridge", 0)) {
      const isRoad = (x: number, y: number) => x >= 0 && y >= 0 && x < width && y < height && roads.has(y * width + x);
      for (const at of roads) {
        if (!riverCells.has(at)) continue;
        const [x, y] = [at % width, Math.floor(at / width)];
        // A crossing, not a road running along the river: at most one of its road neighbours on the river too
        // (a diagonal crossing takes two cells).
        let onRiver = 0;
        for (let dy = -1; dy <= 1; dy++)
          for (let dx = -1; dx <= 1; dx++)
            if ((dx || dy) && isRoad(x + dx, y + dy) && riverCells.has((y + dy) * width + x + dx)) onRiver++;
        if (onRiver > 1) continue;
        // The river's run through the cell, for a road that only turns there.
        const along = (dx: number, dy: number) => riverCells.has((y + dy) * width + x + dx);
        const across = along(0, -1) || along(0, 1) ? "ns" : along(-1, 0) || along(1, 0) ? "ew" : undefined;
        const piece = worldRoadBridgePiece(isRoad, x, y, across);
        const pick = cellNoise(x, y)(73);
        if (!drawTile.hasPiece("road_bridge", piece, pick)) continue;
        inSeason(x, y);
        drawTile.piece(ctx, "road_bridge", piece, x * OVERWORLD_TILE, y * OVERWORLD_TILE, pick);
      }
    }
    drawProps(1);
    drawTile.setCellSeason(undefined);
    // The trees on wooded looks that have them, with the markers: on the look's floor as drawn through its
    // fringe (so they follow its curved edge), never on a road or a place.
    const placed = new Set(world.places.map((place) => place.at.y * width + place.at.x));
    const lostCells = new Set(lostSpots.map((lost) => lost.at.y * width + lost.at.x));
    const trees: Array<{ x: number; y: number; id: string; pick: number; w: number; h: number }> = [];
    for (const look of treeLooks) {
      if (!drawnLook.includes(look)) continue;
      const isLook = (x: number, y: number) => drawnLook[y * width + x] === look;
      const fringeRows = drawTile.fringeRows(look);
      const onFloor = (px: number, py: number) => {
        const [cx, cy] = [Math.floor(px), Math.floor(py)];
        if (cx < 0 || cy < 0 || cx >= width || cy >= height) return false;
        if (roads.has(cy * width + cx) || placed.has(cy * width + cx) || byRiver(px, py)) return false;
        // Clear of the roads and places beside it too (the owner, 2026-11-07: trees hid a settlement and a
        // path): no trunk within most of a cell of a road's middle, nor within two cells of a place's.
        for (let dy = -2; dy <= 2; dy++)
          for (let dx = -2; dx <= 2; dx++) {
            const [nx, ny] = [cx + dx, cy + dy];
            if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
            const far = Math.hypot(px - (nx + 0.5), py - (ny + 0.5));
            if (far < 0.85 && roads.has(ny * width + nx)) return false;
            if (far < 1.9 && (placed.has(ny * width + nx) || lostCells.has(ny * width + nx))) return false;
          }
        if (square.has(drawnLook[cy * width + cx]!)) return false;
        // Never in the water (a water cell is drawn over the land under it, which may be the wood's),
        // nor so near it that the trunk stands past the shore.
        for (const [dx, dy] of [
          [0, 0],
          [-0.3, 0],
          [0.3, 0],
          [0, -0.3],
          [0, 0.3],
        ] as const) {
          const [wx, wy] = [Math.floor(px + dx), Math.floor(py + dy)];
          if (wx >= 0 && wy >= 0 && wx < width && wy < height && wetCell[wy * width + wx]) return false;
        }
        if (isLook(cx, cy) && inner(cx, cy)) return true;
        // The corner whose fringe piece the point lies in.
        const [kx, ky] = [Math.round(px), Math.round(py)];
        const mask = worldEdgeMask(isLook, kx, ky, width, height);
        if (mask === 15) return true;
        if (mask === 0) return false;
        const piece = worldEdgePiece(isLook, kx, ky, width, height, fringeRows);
        return drawTile.fringeCovers(look, piece, cellNoise(kx, ky)(79), px - kx + 0.5, py - ky + 0.5);
      };
      const ridged = look === "mountains" && drawTile.hasPiece("mountain_ridges", 0);
      // The range's own pines, else the pack's conifers.
      const pineId = drawTile.hasPiece("mountain_pines", 0) ? "mountain_pines" : "treeline_conifer_forest";
      const pined = look === "mountains" && drawTile.hasPiece(pineId, 0);
      const [ranges, peaks, pines]: Array<typeof trees> = [[], [], []];
      for (let y = 0; y < height; y++)
        for (let x = 0; x < width; x++) {
          // The look's cells and those its fringe reaches onto.
          let near = false;
          for (let dy = -1; dy <= 1 && !near; dy++)
            for (let dx = -1; dx <= 1 && !near; dx++)
              near = x + dx >= 0 && y + dy >= 0 && x + dx < width && y + dy < height && isLook(x + dx, y + dy);
          if (!near) continue;
          if (look !== "mountains") {
            for (const tree of worldTreelineTrees(onFloor, x, y))
              trees.push({ ...tree, id: `treeline_${look}`, w: 1, h: 1 });
            continue;
          }
          // A range (the owner, 2026-11-07: peaks alone read as "a bunch of randomly placed tall rocks"):
          // chains of peaks standing in overlapping rows where the pack has them, single peaks where no chain
          // fits, and pines on the foothills where the range meets other ground.
          if (ridged)
            for (const ridge of worldRangeRidges(onFloor, x, y))
              ranges.push({ ...ridge, id: "mountain_ridges", w: 3, h: 2 });
          for (const peak of worldRangePeaks(onFloor, x, y))
            peaks.push({ ...peak, id: "treeline_mountains", w: 2, h: 2 });
          if (pined && isLook(x, y) && !inner(x, y))
            for (const pine of worldTreelineTrees(onFloor, x, y))
              if (cellNoise(Math.floor(pine.x * 4), Math.floor(pine.y * 4))(57) < 0.45)
                pines.push({ ...pine, id: pineId, w: 1, h: 1 });
        }
      if (look === "mountains") {
        trees.push(...ranges);
        // A peak only where no chain stands already.
        for (const peak of peaks)
          if (!ranges.some((ridge) => Math.abs(ridge.x - peak.x) < 1.7 && Math.abs(ridge.y - peak.y) < 0.75))
            trees.push(peak);
        trees.push(...pines);
      }
    }
    // Buildings over built-up ground (the owner, 2026-11-07: "make buildings as props"), one to a cell like a
    // wood's trees: a large one (two by two) where its four cells are free, else a mid-rise or a small one, a
    // gap now and then for the street; none on a road, nor so near a place that it hides its marker.
    // Only the places with a marker on the map (settlements and sites) keep buildings back: a city's own
    // districts and streets are places too, and kept clear they left empty lots all over it.
    const marked = world.places.filter((place) => place.rank !== undefined || siteIds.has(place.id));
    for (const look of builtLooks) {
      const id = `buildings_${look}`;
      const pieces = WORLD_BUILDING_PIECES[id]!;
      const bySize = (w: number, h: number) =>
        pieces.flatMap((piece, index) => (piece.w === w && piece.h === h ? [index] : []));
      // A suburb's yard props (hedges, sheds, pools) stand in the gaps between its houses, not for one.
      const yardsFrom = WORLD_BUILDING_YARDS[id] ?? pieces.length;
      const yards = pieces.flatMap((_, index) => (index >= yardsFrom ? [index] : []));
      const [small, medium, large] = [bySize(1, 1).filter((index) => index < yardsFrom), bySize(1, 2), bySize(2, 2)];
      // Suburbs lie looser than a city.
      const gap = yards.length ? 0.25 : 0.03;
      const taken = new Set<number>();
      const free = (x: number, y: number) => {
        if (x < 0 || y < 0 || x >= width || y >= height) return false;
        const at = y * width + x;
        if (builtCells.get(at) !== look || wetCell[at] || roads.has(at) || lanes.has(at) || taken.has(at)) return false;
        // Clear of its places, except the row behind one (drawn behind its marker, so the city closes round it).
        for (const place of marked) {
          const [dx, dy] = [x - place.at.x, y - place.at.y];
          // A suburb is a ring a cell or two round its town: its houses may stand beside the marker and
          // behind it (drawn behind it), only never on it or in the row before it.
          if (
            yards.length
              ? Math.abs(dx) <= 1 && (dy === 0 ? dx === 0 : dy === 1)
              : Math.hypot(dx, dy) < 1.5 && !(dy < 0 && Math.abs(dx) >= 1)
          )
            return false;
        }
        return true;
      };
      for (let y = 0; y < height; y++)
        for (let x = 0; x < width; x++) {
          if (!free(x, y)) continue;
          const noise = cellNoise(x, y);
          const pick = (from: number[]) => from[Math.floor(noise(82) * from.length)]!;
          if (noise(81) < gap) {
            if (yards.length && noise(86) < 0.6) {
              taken.add(y * width + x);
              trees.push({ x: x + 0.5 + (noise(85) - 0.5) * 0.2, y: y + 0.95, id, pick: pick(yards), w: 1, h: 1 });
            }
            continue;
          }
          if (large.length && noise(83) < 0.3 && free(x + 1, y) && free(x, y + 1) && free(x + 1, y + 1)) {
            for (const [dx, dy] of [
              [0, 0],
              [1, 0],
              [0, 1],
              [1, 1],
            ] as const)
              taken.add((y + dy) * width + x + dx);
            trees.push({ x: x + 1, y: y + 1.95, id, pick: pick(large), w: 2, h: 2 });
            continue;
          }
          taken.add(y * width + x);
          // Packed like a wood's trees (the owner, 2026-11-07: "placed more densely"): two or three to a cell,
          // staggered and overlapping, the tall ones toward the middle of the district and small ones at its edge.
          const pickOf = (from: number[], salt: number) => from[Math.floor(noise(salt) * from.length)]!;
          const core = inner(x, y);
          const spots: Array<[number, number]> = yards.length
            ? [[0.5 + (noise(85) - 0.5) * 0.12, 0.95]]
            : look === "industry"
              ? [
                  [0.3, 0.55],
                  [0.72, 0.97],
                ]
              : [
                  [0.25, 0.5],
                  [0.75, 0.58],
                  [0.5, 0.97],
                ];
          spots.forEach(([sx, sy], at) => {
            const tall = medium.length > 0 && at === spots.length - 1 && noise(84) < (core ? 0.55 : 0.15);
            trees.push({
              x: x + sx + (noise(88 + at) - 0.5) * 0.1,
              y: y + sy,
              id,
              pick: tall ? pickOf(medium, 90 + at) : pickOf(small, 94 + at),
              w: 1,
              h: tall ? 2 : 1,
            });
          });
        }
    }
    // Landmarks over built-up ground where the pack has them (a city's towers, industry's stacks and cooling
    // towers): about one cell in four, standing on its foot near the cell's bottom, never on a road or a place.
    for (const [look, id] of [
      ["city", "standing_city"],
      ["industry", "standing_industry"],
    ] as const) {
      if (!drawTile.hasPiece(id, 0)) continue;
      for (let y = 0; y < height; y++)
        for (let x = 0; x < width; x++) {
          const at = y * width + x;
          if (builtCells.get(at) !== look || wetCell[at] || roads.has(at) || lanes.has(at) || placed.has(at)) continue;
          const noise = cellNoise(x, y);
          if (noise(71) >= 0.25) continue;
          trees.push({
            x: x + 0.3 + noise(72) * 0.4,
            y: y + 0.8 + noise(73) * 0.15,
            id,
            pick: Math.floor(noise(74) * 8),
            w: 1,
            h: 2,
          });
        }
    }
    // Farms over the fields (the owner, 2026-11-07, farmsteads as props): now and then a farmhouse on a field
    // cell, with one or two of its outbuildings (a barn, a granary, a cart, a pen, a silo) on the field cells
    // beside, each farm two cells or more from the next, never on a way, a river or beside a place.
    const farmedCells = new Set<number>();
    if (drawTile.hasPiece("farmstead_props", 0)) {
      const farmed = farmedCells;
      const free = (x: number, y: number) => {
        if (x < 0 || y < 0 || x >= width || y >= height) return false;
        const at = y * width + x;
        if (drawnLook[at] !== "farmland" || wetCell[at] || riverCells.has(at) || farmed.has(at)) return false;
        for (let dy = -1; dy <= 1; dy++)
          for (let dx = -1; dx <= 1; dx++) {
            const near = (y + dy) * width + x + dx;
            if (placed.has(near)) return false;
            if (!dx && !dy && (roads.has(near) || lanes.has(near))) return false;
          }
        return true;
      };
      for (let y = 0; y < height; y++)
        for (let x = 0; x < width; x++) {
          const noise = cellNoise(x, y);
          if (noise(90) >= 0.14 || !free(x, y)) continue;
          let crowded = false;
          for (let dy = -2; dy <= 2; dy++)
            for (let dx = -2; dx <= 2; dx++) if (farmed.has((y + dy) * width + x + dx)) crowded = true;
          if (crowded) continue;
          const farm: Array<[number, number, number]> = [[x, y, 0]];
          // Its outbuildings, each a different one, on the free field cells beside.
          let next = 1 + Math.floor(noise(91) * 5);
          const want = noise(92) < 0.5 ? 1 : 2;
          for (const [dx, dy] of [
            [1, 0],
            [0, 1],
            [-1, 0],
            [1, 1],
          ] as const) {
            if (farm.length > want) break;
            if (!free(x + dx, y + dy) || noise(93 + dx + dy * 2) < 0.3) continue;
            farm.push([x + dx, y + dy, next]);
            next = 1 + (next % 5);
          }
          for (const [fx, fy, piece] of farm) {
            farmed.add(fy * width + fx);
            const spot = cellNoise(fx, fy);
            trees.push({
              x: fx + 0.5 + (spot(94) - 0.5) * 0.2,
              y: fy + 0.92,
              id: "farmstead_props",
              pick: piece,
              w: 1,
              h: 1,
            });
          }
        }
    }
    // Orchards and vineyards over some of the fields (BRIEF-10): whole plots of three by three cells, about one
    // plot in five an orchard and one in ten a vineyard, each cell a row of trees or vines that joins its
    // neighbours', never on a farm's buildings, a way, a river or beside a place.
    const planted = new Set<number>();
    const orchards = drawTile.hasPiece("orchard_props", 0);
    const vineyards = drawTile.hasPiece("vineyard_props", 0);
    if (orchards || vineyards) {
      for (let y = 0; y < height; y++)
        for (let x = 0; x < width; x++) {
          const at = y * width + x;
          if (drawnLook[at] !== "farmland" || wetCell[at] || riverCells.has(at) || farmedCells.has(at)) continue;
          if (roads.has(at) || lanes.has(at)) continue;
          let besidePlace = false;
          for (let dy = -1; dy <= 1; dy++)
            for (let dx = -1; dx <= 1; dx++) if (placed.has((y + dy) * width + x + dx)) besidePlace = true;
          if (besidePlace) continue;
          const plot = cellNoise(Math.floor(x / 3), Math.floor(y / 3))(95);
          const id =
            plot < 0.2 && orchards ? "orchard_props" : plot >= 0.2 && plot < 0.3 && vineyards ? "vineyard_props" : "";
          if (!id) continue;
          planted.add(at);
          trees.push({ x: x + 0.5, y: y + 0.92, id, pick: Math.floor(cellNoise(x, y)(96) * 8), w: 1, h: 1 });
        }
    }
    // A setting's landmarks (BRIEF-10: a well, a shrine, standing stones, a watchtower, a windmill): sparse, on
    // open grass wholly inside its look, away from ways and places, each six cells or more from the next.
    const landmarkCells = new Set<number>();
    if (drawTile.hasPiece("landmark_props", 0)) {
      const spots: Array<[number, number]> = [];
      for (let y = 0; y < height; y++)
        for (let x = 0; x < width; x++) {
          const at = y * width + x;
          const look = drawnLook[at]!;
          if (!(WORLD_DECOR_LOOKS as readonly string[]).includes(look)) continue;
          const noise = cellNoise(x, y);
          if (noise(97) >= 0.02 || !inner(x, y) || byWay(x, y) || propCells.has(at)) continue;
          let nearPlace = false;
          for (let dy = -2; dy <= 2; dy++)
            for (let dx = -2; dx <= 2; dx++) if (placed.has((y + dy) * width + x + dx)) nearPlace = true;
          if (nearPlace || spots.some(([sx, sy]) => Math.hypot(sx - x, sy - y) < 6)) continue;
          if (lostSpots.some((lost) => Math.hypot(lost.at.x - x, lost.at.y - y) < 3)) continue;
          spots.push([x, y]);
          landmarkCells.add(at);
          trees.push({ x: x + 0.5, y: y + 0.92, id: "landmark_props", pick: Math.floor(noise(98) * 8), w: 1, h: 1 });
        }
    }
    // Small things on open ground (a flower clump, a rock, a bush): about one cell in five wholly inside
    // its look, never on or beside a road or a place, so nothing is cut by another ground's edge.
    const nearWay = (x: number, y: number) => {
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const at = (y + dy) * width + (x + dx);
          if (roads.has(at) || placed.has(at) || riverCells.has(at)) return true;
        }
      return false;
    };
    for (let y = 0; y < height; y++)
      for (let x = 0; x < width; x++) {
        const look = drawnLook[y * width + x]!;
        if (!(WORLD_DECOR_LOOKS as readonly string[]).includes(look)) continue;
        const noise = cellNoise(x, y);
        if (
          noise(61) >= 0.2 ||
          !inner(x, y) ||
          nearWay(x, y) ||
          propCells.has(y * width + x) ||
          landmarkCells.has(y * width + x)
        )
          continue;
        inSeason(x, y);
        drawTile(ctx, `decor_${look}`, x * OVERWORLD_TILE, y * OVERWORLD_TILE, noise(67));
      }
    // Ruins where history says a place stood and fell (the owner, 2026-11-07: does their placement "make
    // sense ... there was a civilization there at some point?"): a cluster round each lost place, on open
    // ground (a wood's trees stand back from it) and never on a field, a built-up look, water, a road or a place.
    for (const lost of lostSpots) {
      // Each small ruin in a cluster a different one, so no two arches stand side by side alike.
      let next = Math.floor(cellNoise(lost.at.x, lost.at.y)(70) * 4);
      for (let dy = -2; dy <= 2; dy++)
        for (let dx = -2; dx <= 2; dx++) {
          const [x, y] = [lost.at.x + dx, lost.at.y + dy];
          if (x < 0 || y < 0 || x >= width || y >= height) continue;
          const at = y * width + x;
          const look = drawnLook[at]!;
          if (
            wetCell[at] ||
            riverCells.has(at) ||
            byWay(x, y) ||
            placed.has(at) ||
            builtCells.has(at) ||
            square.has(look)
          )
            continue;
          const noise = cellNoise(x, y);
          const reach = Math.hypot(dx, dy);
          if (reach > 1.6 || noise(67) > (reach < 0.5 ? 1 : 0.7)) continue;
          let shore = false;
          for (let ny = -1; ny <= 1; ny++)
            for (let nx = -1; nx <= 1; nx++)
              if (wetAt(x + nx, y + ny) || riverCells.has((y + ny) * width + x + nx)) shore = true;
          // The heart of the place a large ruin (a shell, a fallen tower), the rest smaller rubble round it.
          const piece = reach < 0.5 && !shore ? 4 + Math.floor(noise(68) * 4) : next++ % 4;
          inSeason(x, y);
          drawTile.piece(ctx, "ruins_props", piece, x * OVERWORLD_TILE, y * OVERWORLD_TILE, noise(66));
        }
    }
    drawTile.setCellSeason(undefined);
    return { canvas, trees };
  }, [drawTile, game, kit.travel, outer, resolution, siteIds]);
  const markers = useMemo(() => {
    const canvas = document.createElement("canvas");
    if (drawTile.loading) return canvas;
    // Over the larger grid, as the ground is: the map's places moved in by the pad, the trees already there.
    const { pad } = outer;
    canvas.width = (world.width + 2 * pad) * OVERWORLD_TILE * resolution;
    canvas.height = (world.height + 2 * pad) * OVERWORLD_TILE * resolution;
    const ctx = canvas.getContext("2d");
    if (!ctx) return canvas;
    ctx.scale(resolution, resolution);
    ctx.translate(pad * OVERWORLD_TILE, pad * OVERWORLD_TILE);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    const drawPlace = (place: (typeof settlements)[number]["place"]) => {
      const [x, y] = [place.at.x * OVERWORLD_TILE, place.at.y * OVERWORLD_TILE];
      // After dark, a warm glow of lit windows under each place still standing.
      if (lit && !ruined.has(place.id)) {
        const glow = ctx.createRadialGradient(x + 8, y + 9, 1, x + 8, y + 9, 13);
        glow.addColorStop(0, "rgba(255, 196, 90, 0.55)");
        glow.addColorStop(1, "rgba(255, 196, 90, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(x - 6, y - 5, 28, 28);
      }
      if (siteIds.has(place.id)) {
        // A pack's site marker, one of its variants by the place (one per kind of site), else a cave mouth.
        const pick = ([...place.id].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7) % 100) / 100;
        // A sealed site is drawn faded: on the map, but not to be gone to yet.
        ctx.globalAlpha = sealedKey.split(",").includes(place.id) ? 0.45 : 1;
        if (!drawTile(ctx, "site", x, y, pick)) paintSite(ctx, place.at.x, place.at.y);
        ctx.globalAlpha = 1;
        return;
      }
      const tier = settlementTier(place, top);
      // An image pack's marker grows with the place (a city near three times a hamlet's size), standing on its cell's
      // bottom, centred across it, so a city reads as one from afar.
      // A marker drawn at its own size (several cells, the sprite inside at its size on the map: the built-in
      // art) is drawn as it is; a one-cell marker is scaled up to it.
      const id = ruined.has(place.id) ? "ruin" : `marker${tier}`;
      const grow = drawTile.image && !drawTile.sprite(id) ? (MARKER_GROWTH[tier] ?? 1) : 1;
      const box =
        grow > 1
          ? {
              at: [x - ((grow - 1) * OVERWORLD_TILE) / 2, y - (grow - 1) * OVERWORLD_TILE] as const,
              size: { w: grow * OVERWORLD_TILE, h: grow * OVERWORLD_TILE },
            }
          : null;
      if (!(box ? drawTile(ctx, id, box.at[0], box.at[1], 0, box.size) : drawTile(ctx, id, x, y))) {
        paintSettlement(ctx, place.at.x, place.at.y, tier, ruined.has(place.id), lit);
      }
    };
    // Back to front by where each stands: trees (trunk at the bottom) and the places among them.
    const standing: Array<{ base: number; draw: () => void }> = trees.map((tree) => ({
      base: tree.y,
      draw: () =>
        // Each stands on its foot, centred across it (a wood's tree one cell, a range's peak two by two, a
        // chain of peaks three by two); the piece is drawn centred on the cell given.
        drawTile.piece(
          ctx,
          tree.id,
          tree.pick,
          (tree.x - pad) * OVERWORLD_TILE - OVERWORLD_TILE / 2,
          (tree.y - pad) * OVERWORLD_TILE - (tree.h * OVERWORLD_TILE * 46) / 48 + ((tree.h - 1) * OVERWORLD_TILE) / 2,
        ),
    }));
    for (const { place } of settlements) standing.push({ base: place.at.y + 1, draw: () => drawPlace(place) });
    standing.sort((a, b) => a.base - b.base);
    for (const each of standing) each.draw();
    return canvas;
  }, [
    drawTile,
    lit,
    outer,
    resolution,
    ruined,
    sealedKey,
    settlements,
    siteIds,
    top,
    trees,
    world.height,
    world.width,
  ]);

  // Beyond the world's edge, the ground its edge has most of (the sea around an island, open space).
  const beyond = useMemo(() => {
    const { look, wet: wetLook } = worldBeyond(game, world);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = OVERWORLD_TILE;
    const ctx = canvas.getContext("2d");
    if (!ctx) return canvas;
    // Water beyond the edge, with water edge tiles, is their middle piece, as the water inside the map is.
    if (wetLook && drawTile.edge(ctx, "water", WORLD_EDGE_PIECE_BY_MASK[15]!, OVERWORLD_TILE / 2, OVERWORLD_TILE / 2))
      return canvas;
    if (!drawTile(ctx, look, 0, 0)) paintGround(ctx, look, 0, 0, cellNoise(0, 0));
    return canvas;
  }, [drawTile, game, world]);

  // ── The view: where it looks, kept inside the world ──
  const homeAt = here ? byId.get(here) : undefined;
  const partyRef = useRef<Point | null>(null);
  if (!walkingRef.current) partyRef.current = homeAt ? centre(homeAt) : null;
  /** Which way the party faces: the way it last walked. */
  const facingRef = useRef<CharacterFacing>("down");
  const camera = useCallback(
    (at: Point) => overworldCamera(at, worldSize, size, scale),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [worldSize.width, worldSize.height, scale, size],
  );
  const restingCamera = camera(lookAt ?? partyRef.current ?? { x: worldSize.width / 2, y: worldSize.height / 2 });
  const [cameraX, cameraY] = [restingCamera.x, restingCamera.y];

  const draw = useCallback(
    (cam: Point, frame = 1) => {
      const step = frame !== 1;
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx || size.width === 0) return;
      const dpr = window.devicePixelRatio || 1;
      const width = Math.round(size.width * dpr);
      const height = Math.round(size.height * dpr);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.imageSmoothingEnabled = false;
      ctx.fillStyle = "#05060a";
      ctx.fillRect(0, 0, width, height);
      ctx.setTransform(scale * dpr, 0, 0, scale * dpr, -cam.x * dpr, -cam.y * dpr);
      const pattern = ctx.createPattern(beyond, "repeat");
      if (pattern) {
        ctx.fillStyle = pattern;
        ctx.fillRect(
          Math.floor(cam.x / scale / OVERWORLD_TILE - 1) * OVERWORLD_TILE,
          Math.floor(cam.y / scale / OVERWORLD_TILE - 1) * OVERWORLD_TILE,
          size.width / scale + OVERWORLD_TILE * 3,
          size.height / scale + OVERWORLD_TILE * 3,
        );
        // Dimmed past the map's edge, so where the map ends reads as its border, not a seam in the land.
        ctx.fillStyle = "rgba(5, 6, 10, 0.45)";
        ctx.beginPath();
        ctx.rect(
          Math.floor(cam.x / scale / OVERWORLD_TILE - 1) * OVERWORLD_TILE,
          Math.floor(cam.y / scale / OVERWORLD_TILE - 1) * OVERWORLD_TILE,
          size.width / scale + OVERWORLD_TILE * 3,
          size.height / scale + OVERWORLD_TILE * 3,
        );
        ctx.rect(0, 0, worldSize.width, worldSize.height);
        ctx.fill("evenodd");
      }
      // Smooth only where the base is shown smaller than it was drawn (an image pack's art).
      ctx.imageSmoothingEnabled = drawTile.image && resolution > scale * dpr;
      const off = -outer.pad * OVERWORLD_TILE;
      ctx.drawImage(ground, off, off, ground.width / resolution, ground.height / resolution);
      ctx.drawImage(markers, off, off, markers.width / resolution, markers.height / resolution);
      // The land past the edge dimmed, so where the map ends reads as its border.
      if (outer.pad) {
        ctx.fillStyle = "rgba(5, 6, 10, 0.4)";
        ctx.beginPath();
        ctx.rect(off, off, worldSize.width - 2 * off, worldSize.height - 2 * off);
        ctx.rect(0, 0, worldSize.width, worldSize.height);
        ctx.fill("evenodd");
      }
      if (lightCells) {
        ctx.globalCompositeOperation = "multiply";
        for (let at = 0; at < lightCells.length; at++) {
          const light = lightCells[at];
          if (light !== "dark" && light !== "dusk") continue;
          ctx.fillStyle = light === "dark" ? "rgba(30, 36, 92, 0.75)" : "rgba(150, 90, 120, 0.45)";
          ctx.fillRect(
            (at % world.width) * OVERWORLD_TILE,
            Math.floor(at / world.width) * OVERWORLD_TILE,
            OVERWORLD_TILE,
            OVERWORLD_TILE,
          );
        }
        ctx.globalCompositeOperation = "source-over";
      }
      const party = partyRef.current;
      if (weatherArt && weatherBlocks) {
        drawOverworldWeather(
          ctx,
          weatherArt,
          {
            width: world.width,
            height: world.height,
            blocks: weatherBlocks,
            held: heldWeatherCells,
            party:
              party && partyWeather
                ? {
                    x: Math.floor(party.x / OVERWORLD_TILE),
                    y: Math.floor(party.y / OVERWORLD_TILE),
                    weather: partyWeather,
                  }
                : null,
          },
          {
            x0: cam.x / scale,
            y0: cam.y / scale,
            x1: (cam.x + size.width) / scale,
            y1: (cam.y + size.height) / scale,
          },
          performance.now(),
          reducedMotion,
        );
      }
      ctx.imageSmoothingEnabled = false;
      if (party) {
        const [x, y] = [Math.round(party.x) - 8, Math.round(party.y) - 14 - (step ? 1 : 0)];
        const drawn = drawTile.character(
          ctx,
          "party",
          Math.round(party.x) - 8,
          Math.round(party.y) - 8,
          facingRef.current,
          frame,
        );
        if (!drawn && !drawTile(ctx, "party", x, y)) paintParty(ctx, x + 1, y + 1, step);
      }
      if (darkness > 0) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalCompositeOperation = "multiply";
        ctx.fillStyle = `rgba(40, 52, 120, ${Math.min(0.85, darkness * 1.5)})`;
        ctx.fillRect(0, 0, width, height);
        ctx.globalCompositeOperation = "source-over";
      }
      if (layerRef.current) layerRef.current.style.transform = `translate(${-cam.x}px, ${-cam.y}px)`;
    },
    [
      beyond,
      darkness,
      drawTile,
      ground,
      heldWeatherCells,
      lightCells,
      partyWeather,
      reducedMotion,
      weatherArt,
      weatherBlocks,
      world.height,
      world.width,
      markers,
      outer.pad,
      resolution,
      scale,
      size.height,
      size.width,
      worldSize.height,
      worldSize.width,
    ],
  );

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setSize({ width: entry.contentRect.width, height: entry.contentRect.height });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!walkingRef.current) draw({ x: cameraX, y: cameraY });
  }, [cameraX, cameraY, draw, here]);
  // The weather where the party stands, in the corner: the sheet's 24 px icon drawn at twice its size.
  const weatherIcon =
    weatherArt && partyWeather ? weatherArt.frames[overworldWeatherIcon(partyWeather, time?.hour ?? 12)] : null;
  const weatherBadge = weatherArt && partyWeather && weatherIcon && (
    <div
      className="pointer-events-none flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/65 py-0.5 pl-1 pr-2.5 text-xs font-semibold text-white/85 shadow-lg backdrop-blur-md"
      data-component="WorldOverworld.Weather"
      role="status"
    >
      <span
        aria-hidden
        className="block shrink-0"
        style={{
          width: weatherIcon[2] * 2,
          height: weatherIcon[3] * 2,
          backgroundImage: `url(${weatherArt.image.src})`,
          backgroundPosition: `${-weatherIcon[0] * 2}px ${-weatherIcon[1] * 2}px`,
          backgroundSize: `${weatherArt.image.naturalWidth * 2}px ${weatherArt.image.naturalHeight * 2}px`,
          imageRendering: "pixelated",
        }}
      />
      {t(`game.combat.weather.type.${partyWeather}`)}
    </div>
  );
  // The weather moves while the map stands still: frames for it about ten times a second (a walk draws its own).
  const restingRef = useRef({ x: cameraX, y: cameraY });
  restingRef.current = { x: cameraX, y: cameraY };
  const weatherMoves = Boolean(
    weatherArt &&
    weatherBlocks &&
    !reducedMotion &&
    overworldWeatherMoves({
      width: world.width,
      height: world.height,
      blocks: weatherBlocks,
      held: heldWeatherCells,
      party: partyWeather ? { x: 0, y: 0, weather: partyWeather } : null,
    }),
  );
  useEffect(() => {
    if (!weatherMoves) return;
    const timer = window.setInterval(() => {
      if (!walkingRef.current && document.visibilityState === "visible") drawRef.current(restingRef.current);
    }, 100);
    return () => window.clearInterval(timer);
  }, [weatherMoves]);
  // When the party is somewhere new, the view goes with it.
  useEffect(() => setLookAt(null), [here]);

  // The walk's frames draw with the latest view (the screen may turn mid-walk) and stop with the overworld.
  const drawRef = useRef(draw);
  drawRef.current = draw;
  const cameraOfRef = useRef(camera);
  cameraOfRef.current = camera;
  const frameRef = useRef<number | null>(null);
  const arrivalRef = useRef<(() => void) | null>(null);
  useEffect(
    () => () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      arrivalRef.current?.();
    },
    [],
  );

  /** Shows a settlement: chosen, and in view. */
  const choose = useCallback(
    (id: string | null) => {
      setSelected(id);
      const place = id ? byId.get(id) : undefined;
      if (place) setLookAt(centre(place));
      if (place) scene3d?.glideTo(place.id);
    },
    [byId, scene3d],
  );
  // ── The 3D scene (view3d): where the party stands, which places a click picks, the chosen one and its card ──
  const roamAt = overworld?.at ?? null;
  useEffect(() => {
    // while the party roams, the scene is ahead of what the Engine last kept: it is not put back
    if (!scene3d || walkingRef.current || roamBusyRef.current || Date.now() - roamedRef.current < 3000) return;
    if (roamAt) {
      scene3d.setParty(roamAt.x, roamAt.y);
      scene3d.glideTo([roamAt.x, roamAt.y]);
      return;
    }
    if (!homeAt) return;
    const spot = scene3d.spotOf(homeAt.id) ?? [homeAt.at.x, homeAt.at.y];
    scene3d.setParty(spot[0], spot[1]);
    scene3d.glideTo(homeAt.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene3d, homeAt, roamAt?.x, roamAt?.y]);
  // ── Free roaming (3D): WASD steps sent to the Engine in batches, one at a time ──
  const canRoam = view3d && kit.scale !== "sector";
  const roamOptions = useMemo(() => {
    if (!canRoam) return null;
    const grid = worldRoamGrid(game);
    return {
      open: (x: number, y: number) => worldRoamOpen(game, { x, y }),
      road: (x: number, y: number) => {
        const [cx, cy] = [Math.round(x), Math.round(y)];
        return cx >= 0 && cy >= 0 && cx < grid.width && cy < grid.height && grid.road[cy * grid.width + cx] === 1;
      },
      speed: 1.2,
    };
  }, [canRoam, game]);
  const roamBusyRef = useRef(false);
  const roamedRef = useRef(0);
  const roamQueueRef = useRef<Array<{ x: number; y: number }>>([]);
  const met = Boolean(overworld?.walk?.met);
  const roamHeld = met || !canWalk || walking;
  useEffect(() => scene3d?.haltRoam(roamHeld), [scene3d, roamHeld]);
  // The weather over the 3D map, cell by cell as the 2D map drew it: holds, the party's own block, the blocks.
  const partyCell = roamAt ? [Math.floor(roamAt.x), Math.floor(roamAt.y)] : homeAt ? [homeAt.at.x, homeAt.at.y] : null;
  useEffect(() => {
    if (!scene3d) return;
    if (!weatherBlocks) return scene3d.setWeather(null);
    const { width, height } = world;
    const sky: OverworldWeatherScene = {
      width,
      height,
      blocks: weatherBlocks,
      held: heldWeatherCells,
      party: partyCell && partyWeather ? { x: partyCell[0]!, y: partyCell[1]!, weather: partyWeather } : null,
    };
    const types = Array.from({ length: width * height }, (_, i) =>
      overworldCellWeather(sky, i % width, Math.floor(i / width)),
    );
    scene3d.setWeather({ width, height, types });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the party's cell, not its array
  }, [scene3d, weatherBlocks, heldWeatherCells, partyWeather, world, partyCell?.[0], partyCell?.[1]]);
  const sendRoam = useCallback(async () => {
    if (roamBusyRef.current || !roamQueueRef.current.length) return;
    const path = roamQueueRef.current;
    roamQueueRef.current = [];
    roamBusyRef.current = true;
    roamedRef.current = Date.now();
    try {
      await flush();
      const res = await roamMutation.mutateAsync({ chatId, path });
      const snapshot = useGameStateStore.getState().current;
      if (snapshot?.chatId === chatId) useGameStateStore.getState().setGameState({ ...snapshot, time: res.formatted });
      if (res.met) {
        roamQueueRef.current = [];
        scene3dRef.current?.haltRoam(true, [res.at.x, res.at.y]);
        onSendTurn?.(t("game.overworld.ambushTurn"));
      } else if (!roamQueueRef.current.length) {
        // stopped by a place: its card, to go in
        const near = res.walk.to ? byId.get(res.walk.to) : undefined;
        if (near && Math.hypot(near.at.x - res.at.x, near.at.y - res.at.y) <= WORLD_ROAM_AT_PLACE) choose(near.id);
      }
    } catch (error) {
      // the Engine did not take the steps: the party goes back to where it last stood
      roamQueueRef.current = [];
      toast.error(error instanceof Error && error.message ? error.message : t("game.overworld.walkFailed"));
      await queryClient.invalidateQueries({ queryKey: gameKeys.overworld(chatId) });
      roamedRef.current = 0;
    } finally {
      roamBusyRef.current = false;
      roamedRef.current = Date.now();
    }
    if (roamQueueRef.current.length) void sendRoam();
    else {
      void queryClient.invalidateQueries({ queryKey: gameKeys.overworld(chatId) });
      void queryClient.invalidateQueries({ queryKey: chatKeys.detail(chatId) });
    }
  }, [byId, chatId, choose, flush, onSendTurn, queryClient, roamMutation, t]);
  const onRoam = useCallback(
    (path: Array<[number, number]>) => {
      const points = path.map(([x, y]) => ({ x, y }));
      const queue = roamQueueRef.current;
      // a batch while one is on its way joins the next (its first point is the last one's end)
      roamQueueRef.current = queue.length ? [...queue, ...points.slice(1)] : points;
      if (roamQueueRef.current.length > 60) roamQueueRef.current = roamQueueRef.current.slice(-60);
      void sendRoam();
    },
    [sendRoam],
  );
  useEffect(() => scene3d?.setPickable(settlements.map(({ place }) => place.id)), [scene3d, settlements]);
  useEffect(() => {
    scene3d?.setSelected(selected);
    scene3d?.pin(cardPinRef.current, selected);
  }, [scene3d, selected]);
  const pick3d = useCallback(
    (id: string | null) => {
      if (walkingRef.current) return;
      if (id) choose(id === selected ? null : id);
      else setSelected(null);
    },
    [choose, selected],
  );

  // ── Dragging the map to look around ──
  const dragRef = useRef<{ x: number; y: number; from: Point; moved: boolean } | null>(null);
  const onPointerDown = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (walkingRef.current) return;
    const from = lookAt ?? partyRef.current ?? { x: worldSize.width / 2, y: worldSize.height / 2 };
    dragRef.current = { x: event.clientX, y: event.clientY, from, moved: false };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < DRAG_PIXELS) return;
    drag.moved = true;
    setLookAt({ x: drag.from.x - dx / scale, y: drag.from.y - dy / scale });
  };
  const onPointerUp = () => {
    const drag = dragRef.current;
    dragRef.current = null;
    // A press that did not drag is a click on the open map: the card closes.
    if (drag && !drag.moved) setSelected(null);
  };

  // ── Walking ──
  const route = useMemo(
    () => (here && selected && selected !== here ? worldTrip(game, here, selected) : null),
    [game, here, selected],
  );
  const startWalk = useCallback(
    async (to: string) => {
      if (!canWalk || walkingRef.current) return;
      // Under way from the first click, so a second one while the clock is sent starts nothing.
      walkingRef.current = true;
      await flush();
      let result;
      try {
        result = await walkMutation.mutateAsync({ chatId, to });
      } catch (error) {
        walkingRef.current = false;
        toast.error(error instanceof Error && error.message ? error.message : t("game.overworld.walkFailed"));
        return;
      }
      // Along each leg's road where it is laid along the land (generator 8), else straight between places.
      const points: Array<{ x: number; y: number }> = [];
      result.route.path.forEach((id, index) => {
        const place = byId.get(id);
        if (!place) return;
        const before = index > 0 ? result.route.path[index - 1] : undefined;
        const link = before
          ? world.links.find(
              (each) => (each.from === before && each.to === id) || (each.from === id && each.to === before),
            )
          : undefined;
        if (link?.path) {
          const cells = link.from === id ? [...link.path].reverse() : link.path;
          for (const cell of cells.slice(1, -1))
            points.push({
              x: (cell % world.width) * OVERWORLD_TILE + OVERWORLD_TILE / 2,
              y: Math.floor(cell / world.width) * OVERWORLD_TILE + OVERWORLD_TILE / 2,
            });
        }
        // in 3D a place stands where the scene built it (a town's square), which may be off its cell's middle
        const spot = scene3d?.spotOf(id);
        points.push(
          spot ? { x: (spot[0] + 0.5) * OVERWORLD_TILE, y: (spot[1] + 0.5) * OVERWORLD_TILE } : centre(place),
        );
      });
      const lengths = points
        .slice(1)
        .map((point, index) => Math.hypot(point.x - points[index]!.x, point.y - points[index]!.y));
      const total = lengths.reduce((sum, length) => sum + length, 0);
      const duration = Math.min(
        WALK_LONGEST_MS,
        Math.max(WALK_SHORTEST_MS, (total / OVERWORLD_TILE / WALK_CELLS_PER_SECOND) * 1000),
      );
      const fromDay = time?.day ?? 1;
      const fromMinutes = time ? time.hour * 60 + time.minute : 8 * 60;
      walkingRef.current = true;
      setWalking(true);
      setSelected(null);
      setLookAt(null);
      scene3dRef.current?.follow(true);
      const started = performance.now();
      // The clock as the walk left it, shown once the party arrives (or the overworld closes first).
      arrivalRef.current = () => {
        arrivalRef.current = null;
        const snapshot = useGameStateStore.getState().current;
        if (snapshot?.chatId === chatId) {
          useGameStateStore.getState().setGameState({ ...snapshot, time: result.formatted });
        }
      };
      const frame = (now: number) => {
        const progress = Math.min(1, (now - started) / duration);
        let along = progress * total;
        let at = points[0]!;
        for (let index = 0; index < lengths.length; index++) {
          const length = lengths[index]!;
          if (along <= length || index === lengths.length - 1) {
            const share = length === 0 ? 1 : Math.min(1, along / length);
            const [a, b] = [points[index]!, points[index + 1]!];
            at = { x: a.x + (b.x - a.x) * share, y: a.y + (b.y - a.y) * share };
            // Facing the way the leg goes, by its larger axis.
            facingRef.current = characterFacing(b.x - a.x, b.y - a.y, facingRef.current);
            break;
          }
          along -= length;
        }
        partyRef.current = at;
        scene3dRef.current?.follow(true);
        scene3dRef.current?.setParty(at.x / OVERWORLD_TILE - 0.5, at.y / OVERWORLD_TILE - 0.5);
        if (walkChipRef.current) {
          const day = fromDay + Math.floor((fromMinutes + result.route.days * 24 * 60 * progress) / (24 * 60));
          walkChipRef.current.textContent = t("game.overworld.walking", { day });
        }
        drawRef.current(cameraOfRef.current(at), characterFrameAt(now));
        if (progress < 1) {
          frameRef.current = requestAnimationFrame(frame);
          return;
        }
        frameRef.current = null;
        walkingRef.current = false;
        setWalking(false);
        scene3dRef.current?.follow(false);
        arrivalRef.current?.();
      };
      frameRef.current = requestAnimationFrame(frame);
    },
    [byId, canWalk, chatId, flush, scene3d, t, time, walkMutation, world],
  );

  const tripText = (days: number) =>
    days < 1
      ? t("game.overworld.tripHours", { count: Math.max(1, Math.round(days * 24)) })
      : t("game.overworld.tripDays", { count: Math.round(days * 2) / 2 });
  const sizeLabel = (place: WorldPlace) =>
    kit.sizes.find((entry) => entry.id === place.size)?.label ?? place.size ?? "";
  const placeWords = (place: WorldPlace) =>
    siteIds.has(place.id)
      ? t("game.overworld.siteWords")
      : [sizeLabel(place), ...(ruined.has(place.id) ? [t("game.overworld.ruined")] : [])].join(", ");
  const walkedTo = overworld?.walk ? byId.get(overworld.walk.to) : undefined;
  const chosen = selected ? byId.get(selected) : undefined;
  const cell = OVERWORLD_TILE * scale;
  // The card beside its settlement, kept on screen: below it when the settlement is near the top.
  const cardAt = chosen
    ? (() => {
        const x =
          Math.min(Math.max(chosen.at.x * cell + cell / 2 - restingCamera.x, 120), size.width - 120) + restingCamera.x;
        const below = chosen.at.y * cell - restingCamera.y < 180;
        return { left: x, top: below ? chosen.at.y * cell + cell + 18 : chosen.at.y * cell - 6, below };
      })()
    : null;

  return (
    <>
      <div
        ref={containerRef}
        className="absolute inset-0 z-0 overflow-clip bg-black"
        role="region"
        aria-label={t("game.overworld.region")}
        data-component="WorldOverworld"
        data-tiles={drawTile.loading ? "loading" : drawTile.image ? "image" : "drawn"}
      >
        {view3d && (
          <Overworld3dView
            game={game}
            time={time}
            party={roamAt ?? (homeAt ? homeAt.at : null)}
            onApi={setScene3d}
            onPick={pick3d}
            roam={roamOptions}
            onRoam={onRoam}
            hidden={overworld?.hidden}
            ruined={overworld?.ruined}
            towns={overworld?.towns}
          />
        )}
        {!view3d && (
          <canvas
            ref={canvasRef}
            className="absolute inset-0 h-full w-full touch-none [image-rendering:pixelated]"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (dragRef.current = null)}
          />
        )}
        {!view3d && (
          <div
            ref={layerRef}
            className="absolute left-0 top-0"
            style={{ transform: `translate(${-restingCamera.x}px, ${-restingCamera.y}px)` }}
          >
            {settlements.map(({ place }) => {
              const isHere = place.id === here && !walking;
              const tier = siteIds.has(place.id) ? 0 : settlementTier(place, top);
              const words = placeWords(place);
              return (
                <div
                  key={place.id}
                  className="absolute"
                  style={{ left: place.at.x * cell, top: place.at.y * cell, width: cell, height: cell }}
                >
                  <button
                    type="button"
                    onClick={() => choose(selected === place.id ? null : place.id)}
                    onFocus={() => setLookAt(centre(place))}
                    className={cn(
                      // The hit area reaches past the cell, so a small village is easy to tap on a phone.
                      "absolute inset-0 rounded-sm outline-none transition-shadow before:absolute before:-inset-2 before:content-[''] hover:ring-2 hover:ring-white/60 focus-visible:ring-2 focus-visible:ring-white",
                      selected === place.id && "ring-2 ring-[var(--primary)]",
                    )}
                    aria-label={
                      isHere
                        ? t("game.overworld.settlementHere", { name: place.name, size: words })
                        : t("game.overworld.settlement", { name: place.name, size: words })
                    }
                    aria-pressed={selected === place.id}
                  />
                  {(tier >= 2 || isHere || selected === place.id) && (
                    <span
                      className={cn(
                        "pointer-events-none absolute left-1/2 top-full mt-0.5 -translate-x-1/2 whitespace-nowrap rounded px-1 text-[0.625rem] font-semibold text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.9)]",
                        isHere && "bg-black/45",
                      )}
                      aria-hidden="true"
                    >
                      {place.name}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
      {/* Above the narration: the card, the places and what the walk is doing. Clicks pass between them. */}
      <div className="pointer-events-none absolute inset-0 z-[25] overflow-clip" data-component="WorldOverworld.Chrome">
        {chosen && cardAt && (
          <div
            // In 3D the scene keeps the card on the chosen place's spot each frame, standing above it.
            ref={view3d ? cardPinRef : undefined}
            data-game-section="world-card"
            className={cn(
              GAME_SECTION_CLASS,
              "pointer-events-auto absolute z-10 w-56 -translate-x-1/2 rounded-xl border border-white/15 bg-black/80 p-3 text-xs text-white/85 shadow-xl backdrop-blur-md",
              (view3d || !cardAt.below) && "-translate-y-full",
            )}
            style={
              view3d ? { marginTop: -28 } : { left: cardAt.left - restingCamera.x, top: cardAt.top - restingCamera.y }
            }
            data-component="WorldOverworld.Card"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-white">{chosen.name}</div>
                <div className="text-white/55">{placeWords(chosen)}</div>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded p-0.5 text-white/50 hover:text-white"
                aria-label={t("game.overworld.close")}
              >
                <X size={12} />
              </button>
            </div>
            {chosen.id === here &&
            roamAt &&
            Math.hypot(chosen.at.x - roamAt.x, chosen.at.y - roamAt.y) > WORLD_ROAM_AT_PLACE ? (
              <div className="mt-2 text-white/60">{t("game.overworld.roamCloser")}</div>
            ) : chosen.id === here ? (
              <>
                <div className="mt-2 text-white/60">{t("game.overworld.here")}</div>
                {siteIds.has(chosen.id) ? (
                  <button
                    type="button"
                    disabled={!canWalk || walking || enterMutation.isPending}
                    onClick={() =>
                      enterMutation.mutate(
                        { chatId, place: chosen.id },
                        {
                          onSuccess: () => setSelected(null),
                          onError: (error) =>
                            toast.error(
                              error instanceof Error && error.message ? error.message : t("game.overworld.enterFailed"),
                            ),
                        },
                      )
                    }
                    className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-lg bg-[var(--primary)] px-3 py-1.5 text-xs font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 disabled:opacity-40"
                  >
                    <DoorOpen size={13} />
                    {t("game.overworld.enter", { name: chosen.name })}
                  </button>
                ) : (
                  onEnterTown && (
                    <button
                      type="button"
                      disabled={walking}
                      onClick={onEnterTown}
                      className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-lg bg-[var(--primary)] px-3 py-1.5 text-xs font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 disabled:opacity-40"
                    >
                      <DoorOpen size={13} />
                      {t("game.overworld.enter", { name: chosen.name })}
                    </button>
                  )
                )}
              </>
            ) : sealed(chosen.id) ? (
              <div className="mt-2 text-white/60">{t("game.overworld.sealed")}</div>
            ) : route ? (
              <>
                <div className="mt-2">{tripText(route.days)}</div>
                <div className="text-white/55">
                  {t("game.overworld.tripBy", {
                    ways: [
                      ...new Set(
                        route.legs.map((leg) => kit.travel.find((way) => way.id === leg.way)?.label ?? leg.way),
                      ),
                    ].join(", "),
                  })}
                </div>
                <button
                  type="button"
                  disabled={!canWalk || walking || walkMutation.isPending}
                  onClick={() => void startWalk(chosen.id)}
                  className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-lg bg-[var(--primary)] px-3 py-1.5 text-xs font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 disabled:opacity-40"
                >
                  <Footprints size={13} />
                  {t("game.overworld.walk")}
                </button>
              </>
            ) : (
              <div className="mt-2 text-white/60">{t("game.overworld.noWay")}</div>
            )}
          </div>
        )}

        {/* The places, nearest first: the same choice as the map, by keyboard or for a place off screen. */}
        <div className="pointer-events-auto absolute right-3 top-14 z-10 flex flex-col items-end gap-1.5">
          {weatherBadge}
          <button
            type="button"
            onClick={() => setPlacesOpen((open) => !open)}
            className="flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/65 px-3 py-1.5 text-xs font-semibold text-white/85 shadow-lg backdrop-blur-md transition-colors hover:bg-black/80 hover:text-white"
            aria-expanded={placesOpen}
          >
            <MapPin size={13} />
            {t("game.overworld.places")}
          </button>
          {placesOpen && (
            <ul
              className="max-h-[45vh] w-60 overflow-y-auto rounded-xl border border-white/15 bg-black/80 p-1 text-xs text-white/85 shadow-xl backdrop-blur-md"
              aria-label={t("game.overworld.places")}
            >
              {settlements.map(({ place, days }) => (
                <li key={place.id}>
                  <button
                    type="button"
                    onClick={() => {
                      choose(place.id);
                      setPlacesOpen(false);
                    }}
                    className="flex w-full items-baseline justify-between gap-2 rounded-lg px-2 py-1.5 text-left hover:bg-white/10"
                  >
                    <span className="min-w-0 truncate font-medium text-white">{place.name}</span>
                    <span className="shrink-0 text-[0.625rem] text-white/50">
                      {place.id === here ? t("game.overworld.youAreHere") : Number.isFinite(days) ? tripText(days) : ""}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {walking && (
          <div className="pointer-events-none absolute left-1/2 top-16 max-sm:top-28 z-10 -translate-x-1/2 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-white shadow-lg">
            <span ref={walkChipRef} />
          </div>
        )}
        {!walking && met && (
          <div
            className="pointer-events-none absolute left-1/2 top-16 max-sm:top-28 z-10 max-w-[60%] -translate-x-1/2 rounded-full bg-red-950/80 px-3 py-1 text-center text-xs font-semibold text-white shadow-lg"
            role="status"
          >
            {t("game.overworld.ambushed")}
          </div>
        )}
        {!walking && !met && walkedTo && (
          <div
            className="pointer-events-none absolute left-1/2 top-16 max-sm:top-28 z-10 max-w-[60%] -translate-x-1/2 rounded-full bg-black/70 px-3 py-1 text-center text-xs text-white/85 shadow-lg"
            role="status"
          >
            {overworld?.walk?.at
              ? t("game.overworld.roamed", { name: walkedTo.name })
              : t("game.overworld.walked", { name: walkedTo.name })}
          </div>
        )}
      </div>
    </>
  );
}
