// A dungeon, cave or station map the Game Master opened with `[map:]`: drawn with its set's tile pack when
// the player has it, else in plain colours; a click walks the party there by the shortest way, its minutes
// on the game's clock and the walk told on the next turn; from the way out, the party leaves.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FAMILY_SETTING } from "../../lib/dungeon3d/variant.js";
import {
  ArrowDownToLine,
  ArrowUpToLine,
  Coins,
  DoorOpen,
  Hammer,
  KeyRound,
  MessageCircle,
  PackageOpen,
  Pickaxe,
  RotateCcw,
  RotateCw,
  Search,
  Sprout,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { toastError } from "../../lib/error-text";
import { toast } from "sonner";
import {
  DUNGEON_EXIT_PROP,
  dungeonWayOutId,
  gameDungeonLinkAt,
  gameDungeonOnWayDown,
  gameDungeonOnWayOut,
  gameDungeonOnWayUp,
  gameDungeonSpotsAt,
  DUNGEON_SETS,
  characterFacing,
  characterFrameAt,
  dungeonAreaAt,
  dungeonFromGameDungeonMap,
  dungeonPath,
  type GameDungeonMap,
  dungeonWalkable,
  worldBackWallOpening,
  gameDungeonAtGate,
  gameDungeonRoadAt,
  gameDungeonRoadEnd,
  worldLivedFolk,
  worldChildParentId,
  worldPersonLook,
  gameWorldKitFromMetadata,
  worldKitArtFamily,
  WORLD_STARTER_KITS,
  worldEdgePiece,
  worldInteriorWallPiece,
  type CharacterFacing,
  type GameWorld,
  type TilePack,
  worldDrawnSeason,
} from "@marinara-engine/shared";
import {
  useDungeonEnter,
  useDungeonLeave,
  useDungeonMap,
  useDungeonMeet,
  useDungeonStairs,
  useDungeonSearch,
  useDungeonThing,
  useDungeonWalk,
  useOverworld,
  useOverworldAct,
} from "../../hooks/use-game";
import { belowLook } from "../../lib/below-look";
import { figureLook, type FigureLook } from "../../lib/figure-look";
import { personSheet } from "../../lib/person-sheet";
import { femByName } from "../../lib/told-look";
import { useCarried, useShopTrade } from "../../hooks/use-shop-trade";
import { GameShop } from "./ShopCounter";
import { useChat } from "../../hooks/use-chats";
import {
  overworldBaseResolution,
  overworldCamera,
  useOverworldAtlas,
  useTilePackLibrary,
  tilePackKeys,
} from "../../hooks/use-overworld-view";
import { api } from "../../lib/api-client";
import { cn } from "../../lib/utils";
import { useGameStateStore } from "../../stores/game-state.store";
import { OVERWORLD_TILE, cellNoise, paintGuard, paintParty } from "../../lib/overworld-paint";
import {
  buildingStyleOf,
  paintBuildingCourt,
  paintBuildingFloor,
  paintBuildingProp,
  paintBuildingWall,
  paintBuildingWater,
  paintFoundTrap,
  paintSiteLink,
} from "../../lib/building-paint";
import {
  dungeonPaintsSet,
  paintDungeonFloor,
  paintDungeonPool,
  paintPoolRim,
  paintDungeonProp,
  paintDungeonWall,
  paintDungeonWay,
} from "../../lib/dungeon-paint";
import type { Dungeon3dApi, Dungeon3dSite, Dungeon3dThing } from "../../lib/dungeon3d/scene";
import { Dungeon3dView } from "./Dungeon3dView";
import { overworld3dOn } from "./Overworld3dView";
import { Key } from "./menu/parts";
import { takesLetterKeys } from "../../lib/keyboard-shortcuts";
import { isAnyLayerOpen } from "../../lib/layer-stack";
import { useGameMenuStore } from "../../stores/game-menu.store";
import { creaturePicture, useOwnCreaturePacks } from "./CreatureArt";
import { useDungeonFoes, type DrawnDungeonFoe } from "./use-dungeon-foes";
import "../../styles/game-hud.css";

const T = OVERWORLD_TILE;
type Point = { x: number; y: number };
const WALK_MS_PER_CELL = 70;
const WALK_LONGEST_MS = 3000;
/** How long the notice of a sprung trap stays. */
const TRAP_TOLD_MS = 12_000;
/** Without the set's art: the ground in plain colours. */
const PLAIN = { floor: "#4a443d", wall: "#837767", liquid: "#245a78", prop: "#c9a86a" };
const centreOf = (cell: Point): Point => ({ x: cell.x * T + T / 2, y: cell.y * T + T / 2 });

/** The words for an unnamed area by its size: a title ("A chamber") or where the party is ("in a chamber"). */
function roomSizeKey(room: { w: number; h: number } | undefined, form: "title" | "in"): string {
  const a = room ? room.w * room.h : 0;
  const size = a >= 48 ? "Large" : a >= 20 ? "Mid" : "Small";
  return form === "title" ? `game.dungeon.room${size}` : `game.dungeon.inRoom${size}`;
}

/** The set's own tile pack: the Experience's dungeon look by that id (1.357), else the player's library's
 *  pack by the set's name, else the Engine's own art for the set (the fork's built-ins). */
function useDungeonPack(set: string | undefined, looks?: readonly TilePack[]): TilePack | null | "loading" {
  const { data: library, isPending } = useTilePackLibrary();
  const look = set ? looks?.find((pack) => pack.id === set) : undefined;
  // A pack saved to the library is filed as `local/<its id>`: a pack made for a set carries the set's id.
  const entry = set && !look ? library?.packs.find((pack) => pack.id === set || pack.id === `local/${set}`) : undefined;
  const builtIn = Boolean(set && !look && !entry && library?.builtInDungeons?.includes(set));
  const { data, isPending: packPending } = useQuery({
    queryKey: [...tilePackKeys.dungeon(set, entry?.version ?? null), entry?.id ?? null, builtIn],
    queryFn: async () =>
      (
        await api.get<{ pack: TilePack }>(
          entry
            ? `/game-tile-packs/pack?id=${encodeURIComponent(entry.id)}`
            : `/game-tile-packs/builtin/dungeon/${encodeURIComponent(set!)}`,
        )
      ).pack,
    enabled: Boolean(entry) || builtIn,
    staleTime: Infinity,
  });
  if (look) return look;
  if (isPending || ((entry || builtIn) && packPending)) return "loading";
  return entry || builtIn ? (data ?? null) : null;
}

/** The cell beside a door or a chest the party gets to soonest, or null when it can't get there. */
function thingSide(map: GameDungeonMap, thing: Point): Point | null {
  const cells = dungeonFromGameDungeonMap(map);
  const ways = [
    [0, 1],
    [1, 0],
    [-1, 0],
    [0, -1],
  ].flatMap(([dx, dy]) => {
    const cell = { x: thing.x + dx!, y: thing.y + dy! };
    if (cell.x === map.at.x && cell.y === map.at.y) return [{ cell, far: 0 }];
    const path = dungeonPath(cells, map.at, cell);
    return path ? [{ cell, far: path.length }] : [];
  });
  return ways.sort((a, b) => a.far - b.far)[0]?.cell ?? null;
}

export function DungeonMapView({
  chatId,
  turnKey,
  canWalk,
  held = null,
  onLeft,
  hour,
  day,
  dungeonLooks,
  onCaught,
  game,
  lookOf,
  onSendTurn,
}: {
  chatId: string;
  turnKey: string | null;
  /** False while a turn is under way: the party stays put. */
  canWalk: boolean;
  /** Who or what holds the party, when it can't walk off. */
  held?: string | null;
  /** The party left by the way out. */
  onLeft: () => void;
  /** The game's hour, for who stands on a hand-made map's spots. */
  hour?: number;
  /** The game's day, for the season outdoors. */
  day?: number;
  /** The Experience's own looks for maps made by hand (1.357), named by a map's pack. */
  dungeonLooks?: readonly TilePack[];
  /** Foes caught the party on its walk (walking in on them): the fight starts. */
  onCaught?: () => void;
  /** The game's world, for whoever lives down here. */
  game?: GameWorld | null;
  /** What is known of somebody's looks. */
  lookOf?: (name: string) => FigureLook;
  /** Says something as the player, as going up to somebody. */
  onSendTurn?: (text: string) => void;
}) {
  const { t } = useTranslation();
  const { data } = useDungeonMap(chatId, turnKey, true);
  const kept = data?.map ?? null;
  // The game's setting (its world kit's id) dresses the 3D sets: a modern sewer's strip lights, a wuxia temple.
  const { data: chatDetail } = useChat(chatId);
  const setting = useMemo(() => {
    const raw = (chatDetail?.metadata as Record<string, unknown> | string | undefined) ?? {};
    try {
      const meta = (typeof raw === "string" ? JSON.parse(raw || "{}") : raw) as Record<string, unknown>;
      // A kit the game made itself draws from its art family's sets, under its own variant (variant.js).
      const kit = gameWorldKitFromMetadata(meta);
      if (!kit) return null;
      return WORLD_STARTER_KITS.some((each) => each.id === kit.id) ? kit.id : (FAMILY_SETTING[worldKitArtFamily(kit) ?? ""] ?? kit.id);
    } catch {
      return null;
    }
  }, [chatDetail?.metadata]);
  const variant = useMemo(() => {
    const raw = (chatDetail?.metadata as Record<string, unknown> | string | undefined) ?? {};
    try {
      const meta = (typeof raw === "string" ? JSON.parse(raw || "{}") : raw) as Record<string, unknown>;
      return gameWorldKitFromMetadata(meta)?.variant ?? null;
    } catch {
      return null;
    }
  }, [chatDetail?.metadata]);
  // Each walk writes a new record (its `at` moves); the cells, and the base canvas drawn from them, follow
  // the map's layout only.
  const layoutKey = kept
    ? JSON.stringify([
        kept.set,
        kept.seed,
        kept.width,
        kept.height,
        kept.ground,
        kept.props,
        kept.rooms,
        kept.entrance,
        kept.hand ?? null,
        kept.links ?? null,
        kept.site?.level ?? null,
        kept.floor ?? null,
        kept.down ?? null,
        kept.style ?? null,
        kept.pieces ?? null,
      ])
    : null;
  // eslint-disable-next-line react-hooks/exhaustive-deps -- the layout key stands for every field the cells read
  const cells = useMemo(() => (kept ? dungeonFromGameDungeonMap(kept) : null), [layoutKey]);
  // Drawn in 3D with the 3D Overworld (3D pivot phase 6), a map made by hand too (place-looks.ts says how).
  const view3d = Boolean(cells) && overworld3dOn();
  const api3d = useRef<Dungeon3dApi | null>(null);
  // A planned building's ways to its other levels, and a carved place's ways out, up and down.
  const links = useMemo(
    () => ({
      list: kept?.links ?? [],
      level: kept?.site?.level ?? 0,
      down: kept?.down,
      floor: kept?.floor ?? 1,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the layout key stands for the links and the ways
    [layoutKey],
  );
  const set = kept ? DUNGEON_SETS.find((each) => each.id === kept.set) : undefined;
  const pack = useDungeonPack(kept?.pack ?? kept?.set, dungeonLooks);
  // A pack of the set's own: "dungeon" names no family the library chooses for, so only `own` draws.
  const drawTile = useOverworldAtlas("dungeon", pack === null ? undefined : pack);
  const walkMutation = useDungeonWalk();
  const thingMutation = useDungeonThing();
  const searchMutation = useDungeonSearch();
  const gatherMutation = useOverworldAct();
  const meetMutation = useDungeonMeet();
  /** Everybody hostile where they are now, for the flat view; the 3D scene is handed them as they move. */
  const foesRef = useRef<DrawnDungeonFoe[]>([]);
  /** The party's walk is being asked for, or foes have it: nobody moves till that is settled. */
  const askingRef = useRef(false);
  const leaveMutation = useDungeonLeave();
  const stairsMutation = useDungeonStairs();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const walkingRef = useRef(false);
  const [walking, setWalking] = useState(false);
  // The 3D view turned a quarter at a time (owner 2027-01-02): Q turns it left, R right.
  const [turn, setTurn] = useState(0);
  const scale = Math.max(2, Math.min(4, Math.floor(Math.min(size.width / 360, size.height / 260))));

  // The map, drawn once: ground, the liquid's edges, then the props from the back row to the front
  const shownAt = scale * (typeof window === "undefined" ? 1 : window.devicePixelRatio || 1);
  const resolution = cells ? overworldBaseResolution(drawTile, cells.width * T * cells.height * T, shownAt) : 1;
  const base = useMemo(() => {
    const canvas = document.createElement("canvas");
    if (!cells || drawTile.loading) return canvas;
    canvas.width = cells.width * T * resolution;
    canvas.height = cells.height * T * resolution;
    const ctx = canvas.getContext("2d");
    if (!ctx) return canvas;
    ctx.scale(resolution, resolution);
    ctx.imageSmoothingEnabled = true;
    // A building gone bad with no pack of its own: drawn as a building, walls, hall, rooms and furniture.
    const building = buildingStyleOf(cells.set);
    const coded = !drawTile.image && (building !== null || dungeonPaintsSet(cells.set));
    // Round a planned building's floors at and above the ground lies the land it stands on; round those
    // below it, the earth it is cut in: never a black void (panel 2026-11-16).
    const siteDepth = kept?.site ? (kept.site.levels[kept.site.level]?.depth ?? -1) : null;
    const outdoors = siteDepth !== null && siteDepth >= 0;
    const buried = siteDepth !== null && siteDepth < 0;
    if (coded) {
      const at = (x: number, y: number) =>
        x < 0 || y < 0 || x >= cells.width || y >= cells.height ? "rock" : cells.ground[y * cells.width + x];
      // Open courts: a planned building's rooms open to the sky.
      const courts = cells.rooms.filter((_, n) => kept?.roomInfo?.[n]?.use === "open");
      const inRoom = (x: number, y: number) =>
        cells.rooms.some((room) => x >= room.x && x < room.x + room.w && y >= room.y && y < room.y + room.h);
      // The hall: floor outside every room, but for a doorway (walls either side), laid as the room's floor.
      const isHall = (x: number, y: number) =>
        at(x, y) === "floor" &&
        !inRoom(x, y) &&
        // A doorway into a room is laid as the room's floor, never a lone square of the hall's.
        !inRoom(x - 1, y) &&
        !inRoom(x + 1, y) &&
        !inRoom(x, y - 1) &&
        !inRoom(x, y + 1) &&
        !(at(x - 1, y) === "wall" && at(x + 1, y) === "wall") &&
        !(at(x, y - 1) === "wall" && at(x, y + 1) === "wall");
      for (let y = 0; y < cells.height; y++)
        for (let x = 0; x < cells.width; x++) {
          const ground = at(x, y);
          const noise = cellNoise(x, y);
          if (ground === "rock") {
            // Round a planned building's floors at and above the ground lies the land it stands on, not a
            // black void (panel 2026-11-16).
            if (outdoors) paintBuildingCourt(ctx, x * T, y * T, false, noise);
            else if (buried && building) paintBuildingWall(ctx, building, x * T, y * T, false, noise);
            else if (buried) paintDungeonWall(ctx, cells.set, x * T, y * T, false, noise);
            continue;
          }
          if (ground === "wall") {
            const below = at(x, y + 1);
            const face = below === "floor" || below === "liquid";
            if (building) paintBuildingWall(ctx, building, x * T, y * T, face, noise);
            else paintDungeonWall(ctx, cells.set, x * T, y * T, face, noise);
          } else if (ground === "liquid") {
            if (building) paintBuildingWater(ctx, x * T, y * T, noise);
            else paintDungeonPool(ctx, cells.set, x * T, y * T, noise);
            const dry = (dx: number, dy: number) => at(x + dx, y + dy) !== "liquid";
            paintPoolRim(ctx, x * T, y * T, { n: dry(0, -1), s: dry(0, 1), w: dry(-1, 0), e: dry(1, 0) });
          } else if (building)
            if (
              courts.some((court) => x >= court.x && x < court.x + court.w && y >= court.y && y < court.y + court.h)
            ) {
              // A path across the court from each opening in its walls.
              const court = courts.find(
                (each) => x >= each.x && x < each.x + each.w && y >= each.y && y < each.y + each.h,
              )!;
              const mid = { x: court.x + Math.floor(court.w / 2), y: court.y + Math.floor(court.h / 2) };
              paintBuildingCourt(ctx, x * T, y * T, x === mid.x || y === mid.y, noise);
            } else
              paintBuildingFloor(ctx, building, x * T, y * T, isHall(x, y), noise, {
                up: isHall(x, y - 1),
                down: isHall(x, y + 1),
              });
          // A planned crypt's hall is set apart from its rooms; a carved place's ground is all one.
          else paintDungeonFloor(ctx, cells.set, x * T, y * T, noise, Boolean(cells.roomNames) && isHall(x, y));
        }
      const wayOut = dungeonWayOutId(DUNGEON_SETS.find((each) => each.id === cells.set));
      const way = wayOut === "ladder" ? "ladder" : wayOut === "ladder_hatch" ? "hatch" : "stairs";
      for (let y = 0; y < cells.height; y++)
        for (let x = 0; x < cells.width; x++) {
          const prop = cells.props[y * cells.width + x]!;
          if (prop < 0) continue;
          if (building) paintBuildingProp(ctx, building, prop, x * T, y * T);
          else if (prop === DUNGEON_EXIT_PROP) {
            // The way: out on the first floor, up on the floors below it, and down where the floor goes on.
            const isDown = links.down?.x === x && links.down?.y === y;
            paintDungeonWay(ctx, way, isDown ? "down" : links.floor > 1 ? "up" : "out", x * T, y * T);
          } else paintDungeonProp(ctx, cells.set, prop, x * T, y * T);
        }
      for (const link of links.list) paintSiteLink(ctx, link.kind, link.level > links.level, link.x * T, link.y * T);
      return canvas;
    }
    const plain = (colour: string, x: number, y: number) => {
      ctx.fillStyle = colour;
      ctx.fillRect(x, y, T, T);
    };
    // One chosen cell of a pattern tile, drawn at (x, y): the pattern is read by position, so the canvas is
    // shifted to put that cell's position under (x, y).
    const drawPatternCell = (
      target: CanvasRenderingContext2D,
      id: string,
      col: number,
      row: number,
      x: number,
      y: number,
      pick: number,
    ) => {
      target.save();
      target.translate((x - col) * T, (y - row) * T);
      const drew = drawTile(target, id, col * T, row * T, pick);
      target.restore();
      return drew;
    };
    const liquidEdges = drawTile.hasEdges("dn_liquid");
    // Walls seen three-quarters on, as a room's: a face a row to each cell up from the floor (over the rock
    // behind a wall too), the top elsewhere, where the pack has them.
    const solid = cells.ground.map((ground) => (ground === "wall" || ground === "rock" ? "#" : ".")).join("");
    const [faceW, faceH] = drawTile.blockSize("dn_wall_face") ?? [0, 0];
    for (let y = 0; y < cells.height; y++)
      for (let x = 0; x < cells.width; x++) {
        const ground = cells.ground[y * cells.width + x];
        if (ground === "wall" || ground === "rock") {
          const wall = worldInteriorWallPiece(solid, cells.width, cells.height, x, y, false);
          if (wall.face !== null && wall.face < faceH) {
            if (drawTile.piece(ctx, "dn_wall_face", (faceH - 1 - wall.face) * faceW + (x % faceW), x * T, y * T))
              continue;
          } else if (ground === "wall" && drawTile.piece(ctx, "dn_wall_top", wall.top, x * T, y * T)) continue;
        }
        const pick = cellNoise(x, y)(5);
        if (ground === "rock") {
          if (outdoors) paintBuildingCourt(ctx, x * T, y * T, false, cellNoise(x, y));
          else if (buried && !drawTile(ctx, "dn_wall", x * T, y * T, pick)) plain(PLAIN.wall, x * T, y * T);
          continue;
        }
        // A wall shows its face where a floor lies below it and its top elsewhere, when the pack has them.
        // The face is a pattern two cells tall: its lower row, so a wall one cell thick still stands on the
        // floor. The top is a 4x4 autotile keyed by which sides meet a wall (N 1, E 2, S 4, W 8), so its rim
        // runs round the wall's outline instead of boxing every cell.
        if (ground === "wall") {
          const at = (dx: number, dy: number) => {
            const [nx, ny] = [x + dx, y + dy];
            return nx >= 0 && ny >= 0 && nx < cells.width && ny < cells.height
              ? cells.ground[ny * cells.width + nx]
              : "rock";
          };
          const below = at(0, 1);
          if (below === "floor" || below === "liquid") {
            if (drawPatternCell(ctx, "dn_wall_face", x % 6, 1, x, y, pick)) continue;
          } else {
            const mask =
              (at(0, -1) === "wall" ? 1 : 0) |
              (at(1, 0) === "wall" ? 2 : 0) |
              (below === "wall" ? 4 : 0) |
              (at(-1, 0) === "wall" ? 8 : 0);
            if (drawPatternCell(ctx, "dn_wall_top", mask % 4, Math.floor(mask / 4), x, y, pick)) continue;
          }
        }
        // With the liquid's edge pieces, a pool is under-painted as floor and drawn by the pieces.
        const id = ground === "wall" ? "dn_wall" : ground === "liquid" && !liquidEdges ? "dn_liquid" : "dn_floor";
        const colour =
          ground === "wall" ? PLAIN.wall : ground === "liquid" && !liquidEdges ? PLAIN.liquid : PLAIN.floor;
        if (!drawTile(ctx, id, x * T, y * T, pick)) plain(colour, x * T, y * T);
      }
    if (liquidEdges) {
      const rows = drawTile.edgeRows("dn_liquid");
      const filled = (x: number, y: number) => cells.ground[y * cells.width + x] === "liquid";
      for (let y = 0; y <= cells.height; y++)
        for (let x = 0; x <= cells.width; x++) {
          const piece = worldEdgePiece(filled, x, y, cells.width, cells.height, rows);
          if (piece >= 0) drawTile.edge(ctx, "dn_liquid", piece, x * T, y * T, cellNoise(x, y)(71));
        }
    }
    // A way north out of a room through its back wall: a door (just the door) over the wall's face carried
    // across the gap, where the set has one; other openings are gaps the floor runs through.
    const opening = (x: number, y: number) => worldBackWallOpening(solid, cells.width, cells.height, x, y);
    for (let y = 0; y < cells.height; y++)
      for (let x = 0; x < cells.width; x++)
        if (opening(x, y) === "door" && drawTile.blockSize("dn_door_wall")) {
          for (let face = 0; face < Math.min(faceH, y + 1); face++)
            drawTile.piece(ctx, "dn_wall_face", (faceH - 1 - face) * faceW + (x % faceW), x * T, (y - face) * T);
          drawTile(ctx, "dn_door_wall", x * T, y * T, cellNoise(x, y)(7));
        }
    for (let y = 0; y < cells.height; y++)
      for (let x = 0; x < cells.width; x++) {
        const prop = cells.props[y * cells.width + x]!;
        if (prop < 0) continue;
        // The way out set into the back wall right behind it, where the wall rises there.
        if (prop === DUNGEON_EXIT_PROP && opening(x, y) === "stairs" && drawTile(ctx, "dn_prop5", x * T, (y - 1) * T))
          continue;
        if (!drawTile(ctx, `dn_prop${prop}`, x * T, y * T)) {
          ctx.fillStyle = PLAIN.prop;
          if (prop === DUNGEON_EXIT_PROP) {
            ctx.fillRect(x * T + 3, y * T + 3, T - 6, T - 6);
          } else {
            ctx.beginPath();
            ctx.arc(x * T + T / 2, y * T + T / 2, T / 3, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    for (const link of links.list) paintSiteLink(ctx, link.kind, link.level > links.level, link.x * T, link.y * T);
    // A map made by hand has no way-out prop: where the party came in is marked as the way out.
    if (cells.drawnProps) {
      const { x, y } = cells.entrance;
      ctx.strokeStyle = PLAIN.prop;
      ctx.lineWidth = 2;
      ctx.strokeRect(x * T + 3, y * T + 3, T - 6, T - 6);
    }
    return canvas;
  }, [cells, drawTile, links, resolution, kept?.roomInfo]);
  const mapSize = cells ? { width: cells.width * T, height: cells.height * T } : { width: 0, height: 0 };

  // The party, and the view
  const partyRef = useRef<Point | null>(null);
  const facingRef = useRef<CharacterFacing>("down");
  if (!walkingRef.current) partyRef.current = kept ? centreOf(kept.at) : null;
  const camera = useCallback(
    (at: Point) => overworldCamera(at, mapSize, size, scale),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [mapSize.width, mapSize.height, scale, size],
  );
  const resting = camera(partyRef.current ?? { x: mapSize.width / 2, y: mapSize.height / 2 });

  const standing = useMemo(
    () => [
      ...(kept && hour !== undefined
        ? gameDungeonSpotsAt(kept, hour).flatMap((spot) =>
            spot.people[0] ? [{ at: { x: spot.x, y: spot.y }, person: spot.people[0] }] : [],
          )
        : []),
      // People on a generated floor who are not hostile (dungeon step 5): the one who speaks for a group stands on its
      // cell, the rest on open floor beside them.
      ...(kept?.strangers ?? []).flatMap((group) => {
        const open = (x: number, y: number) =>
          kept!.ground[y * kept!.width + x] === "." && (kept!.props?.[y * kept!.width + x] ?? "-") === "-";
        const cells = [[0, 0], [1, 0], [-1, 0], [0, 1], [1, 1], [-1, 1]]
          .map(([dx, dy]) => ({ x: group.x + dx!, y: group.y + dy! }))
          .filter((at, i) => i === 0 || open(at.x, at.y));
        return group.names.slice(0, cells.length).map((name, i) => ({ at: cells[i]!, person: { id: `${group.id}-${i}`, name } }));
      }),
    ],
    [hour, kept],
  );
  // Whoever lives here (shared world/below-folk.ts), drawn where they stand at this hour.
  const folk = useMemo(() => (game && kept?.lived ? worldLivedFolk(game, kept.lived) : null), [game, kept?.lived]);
  const standingKey = JSON.stringify(standing.map(({ at, person }) => [person.id, person.name, at.x, at.y]));
  const people3d = useMemo(
    () =>
      (JSON.parse(standingKey) as Array<[string, string, number, number]>).map(([id, name, x, y]) => {
        const parentId = worldChildParentId(id);
        const person = folk?.people.find((each) => each.id === (parentId ?? id));
        const drawn = person ? figureLook(worldPersonLook(person)) : {};
        if (parentId) {
          const { race, skin, hairColor } = drawn;
          const fem = femByName(name);
          const look = {
            kid: true,
            ...(race ? { race } : {}),
            ...(skin ? { skin } : {}),
            ...(hairColor ? { hairColor } : {}),
          };
          return { id, x, y, sheet: personSheet(game?.kit.id, name, { ...look, fem }) ?? null };
        }
        const worn = person && folk ? belowLook(folk.style, person.role, name, drawn.fem ?? femByName(name)) : {};
        const told = lookOf?.(name);
        // (the city knows its own people best: "a dwarf" of a grey dwarf hold is a grey dwarf)
        const race = told?.race && told.race !== drawn.race ? told.race : (worn.race ?? drawn.race);
        const look = { ...worn, ...drawn, ...told, ...(race ? { race } : {}) };
        return { id, x, y, sheet: personSheet(game?.kit.id, name, look) ?? null };
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the looks are read when somebody comes or goes
    [standingKey, folk, game],
  );
  const { data: overworld, isLoading: overworldLoading } = useOverworld(
    chatId,
    turnKey,
    Boolean(kept?.lived || kept?.look),
  );
  // A map made by hand under the sky: the season its place is held at or the day's, and the light of the hour,
  // by day, low in the morning and evening, or by night (each a scene of its own).
  const season = !kept?.look
    ? undefined
    : (overworld?.seasons?.[kept.place ?? ""] ??
      overworld?.seasons?.["*"] ??
      (game && day !== undefined ? worldDrawnSeason(game, day) : undefined));
  const light =
    !kept?.look || hour === undefined
      ? undefined
      : hour >= 8 && hour < 17
        ? 11
        : hour < 5 || hour >= 20
          ? 0
          : hour < 12
            ? 6
            : 18;
  const enterMutation = useDungeonEnter();
  const { trade, trading } = useShopTrade(chatId);
  const carried = useCarried(chatDetail?.metadata);
  const [shopping, setShopping] = useState(false);
  // A planned building: rooms the party has not been into stay dark, and the traps it has found show.
  const fogged = useMemo(() => {
    if (!kept?.site) return [];
    const seen = new Set(kept.site.seen[String(kept.site.level)] ?? []);
    return kept.rooms.filter((_, index) => !seen.has(index));
  }, [kept]);
  const foundTraps = useMemo(() => (kept?.traps ?? []).filter((trap) => trap.found), [kept]);
  // What the 3D scene draws of a planned building beside its cells: the ways to its other floors and the found traps.
  // Keyed by what it holds, so a step taken doesn't rebuild the scene.
  const siteKey =
    kept?.links?.length || foundTraps.length
      ? JSON.stringify([
          kept?.site?.level ?? 0,
          kept?.links ?? [],
          foundTraps.map(({ x, y }) => ({ x, y })),
          kept?.site?.levels?.[kept.site.level]?.depth ?? null,
        ])
      : null;
  const site3d = useMemo<Dungeon3dSite | null>(() => {
    if (!siteKey) return null;
    const [level, siteLinks, traps, depth] = JSON.parse(siteKey) as [
      number,
      Dungeon3dSite["links"],
      Dungeon3dSite["traps"],
      number | null,
    ];
    return { level, links: siteLinks, traps, ...(depth === null ? {} : { depth }) };
  }, [siteKey]);
  // The doors and chests of a map made by hand, as they stand now: only these change as one is opened.
  const thingsKey =
    kept?.doors || kept?.chests || kept?.fixtures || kept?.secrets?.some((each) => each.found)
      ? JSON.stringify([
          ...(kept.doors ?? []).map(({ id, x, y, open, how }) => ({ id, kind: "door", x, y, open: open ?? false, ...(how ? { how } : {}) })),
          ...(kept.fixtures ?? []).map(({ id, kind, x, y, used }) => ({ id, kind, x, y, open: used ?? false })),
          ...(kept.secrets ?? []).filter((each) => each.found).map(({ id, x, y }) => ({ id, kind: "door", x, y, open: true, how: "secret" })),
          ...(kept.chests ?? []).map(({ id, x, y, empty, locked }) => ({
            id,
            kind: "chest",
            x,
            y,
            open: empty ?? false,
            locked: locked ?? false,
          })),
        ])
      : null;
  const things3d = useMemo<Dungeon3dThing[]>(() => (thingsKey ? JSON.parse(thingsKey) : []), [thingsKey]);
  const draw = useCallback(
    (cam: Point, frame = 1) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx || size.width === 0) return;
      const dpr = window.devicePixelRatio || 1;
      const [width, height] = [Math.round(size.width * dpr), Math.round(size.height * dpr)];
      if (canvas.width !== width || canvas.height !== height) [canvas.width, canvas.height] = [width, height];
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = "#05060a";
      ctx.fillRect(0, 0, width, height);
      ctx.setTransform(scale * dpr, 0, 0, scale * dpr, -cam.x * dpr, -cam.y * dpr);
      ctx.imageSmoothingEnabled = drawTile.image && resolution > scale * dpr;
      ctx.drawImage(base, 0, 0, base.width / resolution, base.height / resolution);
      ctx.imageSmoothingEnabled = false;
      for (const trap of foundTraps) paintFoundTrap(ctx, trap.x * T, trap.y * T);
      for (const thing of things3d) {
        ctx.fillStyle = thing.open ? "#3a2a1c" : "#8a5a30";
        if (thing.kind === "door") ctx.fillRect(thing.x * T, thing.y * T, thing.open ? 3 : T, T);
        else ctx.fillRect(thing.x * T + 2, thing.y * T + 4, T - 4, T - 7);
      }
      // On a map made by hand, someone at each spot in use at the hour (map editor Phase 3).
      for (const { at, person } of standing) {
        if (drawTile.character(ctx, { person: person.id }, at.x * T, at.y * T)) continue;
        const pick = ([...person.id].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7) % 100) / 100;
        if (!drawTile(ctx, "folk", at.x * T, at.y * T - 4, pick)) paintParty(ctx, at.x * T + 1, at.y * T - 3, false);
      }
      // Whoever is hostile here, the chief crowned. A group of more than one shows a second figure a step behind the
      // first, and one that has seen the party a mark over it.
      for (const foe of foesRef.current) {
        const [x, y] = [foe.x * T, foe.y * T];
        if (foe.members.length > 1) paintGuard(ctx, x + 7, y - 5, false);
        paintGuard(ctx, x + (foe.members.length > 1 ? -3 : 1), y - 3, foe.heart);
        if (foe.after) {
          ctx.fillStyle = "#ffcf4a";
          ctx.fillRect(x + T / 2 - 1, y - 13, 2, 5);
          ctx.fillRect(x + T / 2 - 1, y - 7, 2, 2);
        }
      }
      ctx.fillStyle = "rgba(5, 6, 10, 0.88)";
      for (const room of fogged) ctx.fillRect(room.x * T, room.y * T, room.w * T, room.h * T);
      const party = partyRef.current;
      if (party) {
        const drawn = drawTile.character(
          ctx,
          "party",
          Math.round(party.x) - 8,
          Math.round(party.y) - 8,
          facingRef.current,
          frame,
        );
        const [x, y] = [Math.round(party.x) - 8, Math.round(party.y) - 14];
        if (!drawn && !drawTile(ctx, "party", x, y)) paintParty(ctx, x + 1, y + 1, frame !== 1);
      }
    },
    [base, drawTile, fogged, foundTraps, resolution, scale, size.height, size.width, standing, things3d],
  );
  const drawRef = useRef(draw);
  drawRef.current = draw;
  const cameraRef = useRef(camera);
  cameraRef.current = camera;

  const hasMap = Boolean(kept);
  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setSize({ width: entry.contentRect.width, height: entry.contentRect.height });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [hasMap]);
  useEffect(() => {
    if (!walkingRef.current) draw(resting);
  }, [draw, resting.x, resting.y]); // eslint-disable-line react-hooks/exhaustive-deps

  // Walking
  const frameRef = useRef<number | null>(null);
  const endWalkRef = useRef<(() => void) | null>(null);
  const mountedRef = useRef(true);
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      endWalkRef.current?.();
    };
  }, []);
  const walkTo = useCallback(
    async (to: Point) => {
      if (!kept || !cells || !canWalk || walkingRef.current || askingRef.current) return;
      if (to.x === kept.at.x && to.y === kept.at.y) return;
      // A shut door or a chest: the party goes up to it and opens it.
      const thing = things3d.find((each) => each.x === to.x && each.y === to.y && !each.open);
      if (thing) {
        const beside = thingSide(kept, thing);
        if (!beside) {
          toast.info(t("game.dungeon.inTheWay"), { id: "dungeon-in-the-way" });
          return;
        }
        if (beside.x !== kept.at.x || beside.y !== kept.at.y) {
          await walkToRef.current?.(beside);
          const now = keptRef.current;
          if (!mountedRef.current || !now || now.at.x !== beside.x || now.at.y !== beside.y) return;
        }
        await openThingRef.current?.(thing.id);
        return;
      }
      // Somebody stands there: the party goes up to them.
      if (standing.some(({ at }) => at.x === to.x && at.y === to.y)) {
        const beside = [
          [0, 1],
          [1, 0],
          [-1, 0],
          [0, -1],
        ]
          .map(([dx, dy]) => ({ x: to.x + dx!, y: to.y + dy! }))
          .filter(
            (cell) =>
              dungeonWalkable(cells, cell.x, cell.y) && !standing.some(({ at }) => at.x === cell.x && at.y === cell.y),
          )
          .sort(
            (a, b) => Math.hypot(a.x - kept.at.x, a.y - kept.at.y) - Math.hypot(b.x - kept.at.x, b.y - kept.at.y),
          )[0];
        if (!beside || (beside.x === kept.at.x && beside.y === kept.at.y)) return;
        to = beside;
      }
      const open = kept.hand ? dungeonFromGameDungeonMap(kept) : cells;
      if (!dungeonWalkable(open, to.x, to.y)) {
        // A wall says so itself; something standing on open floor gets a word (Codex playtest 14).
        const i = to.y * cells.width + to.x;
        if (cells.ground[i] === "floor" && (cells.props[i] !== -1 || open.blocked?.has(i)))
          toast.info(t("game.dungeon.inTheWay"), { id: "dungeon-in-the-way" });
        return;
      }
      walkingRef.current = true;
      askingRef.current = true;
      let result;
      try {
        result = await walkMutation.mutateAsync({ chatId, map: kept.id, x: to.x, y: to.y });
        askingRef.current = false;
      } catch (error) {
        askingRef.current = false;
        walkingRef.current = false;
        toastError(error, t("game.dungeon.walkFailed"));
        return;
      }
      if (!mountedRef.current) {
        walkingRef.current = false;
        return;
      }
      // A planned building's news from the walk: a lock opened by its key, a hidden trap set off.
      if (result.step?.unlocked.length)
        toast.success(t("game.dungeon.unlocked", { rooms: result.step.unlocked.join(", ") }));
      if (result.step?.found) toast.success(t("game.dungeon.doorFound", { name: result.step.found }));
      // (told once the party stands in it, and long enough to read: three builders never saw it)
      const tellTrap = () => {
        const trap = result.step?.trap;
        if (trap)
          toast.warning(
            trap.what ? t("game.dungeon.trapSprungWhat", { what: trap.what }) : t("game.dungeon.trapSprung"),
            { description: trap.said, duration: TRAP_TOLD_MS },
          );
      };
      const points = [centreOf(kept.at), ...result.path.map(centreOf)];
      const duration = Math.min(WALK_LONGEST_MS, Math.max(300, result.path.length * WALK_MS_PER_CELL));
      setWalking(true);
      if (api3d.current) {
        // The 3D scene walks the path itself; the clock moves once it arrives (or by the clock, should it stall).
        await Promise.race([
          api3d.current.walk(result.path, duration),
          new Promise((done) => setTimeout(done, duration + 800)),
        ]);
        walkingRef.current = false;
        partyRef.current = centreOf(result.map.at);
        if (!mountedRef.current) return;
        setWalking(false);
        tellTrap();
        const snapshot = useGameStateStore.getState().current;
        if (snapshot?.chatId === chatId)
          useGameStateStore.getState().setGameState({ ...snapshot, time: result.formatted });
        return;
      }
      const started = performance.now();
      // The walk ends on its last frame, or by the clock when frames stall (a hidden tab, a draw that throws).
      let ended = false;
      const end = () => {
        if (ended) return;
        ended = true;
        endWalkRef.current = null;
        clearTimeout(fallback);
        if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
        walkingRef.current = false;
        partyRef.current = centreOf(result.map.at);
        setWalking(false);
        tellTrap();
        const snapshot = useGameStateStore.getState().current;
        if (snapshot?.chatId === chatId)
          useGameStateStore.getState().setGameState({ ...snapshot, time: result.formatted });
      };
      const fallback = setTimeout(end, duration + 500);
      endWalkRef.current = end;
      const frame = (now: number) => {
        const progress = Math.min(1, (now - started) / duration);
        try {
          const along = progress * (points.length - 1);
          const index = Math.max(0, Math.min(points.length - 2, Math.floor(along)));
          const [a, b] = [points[index]!, points[index + 1] ?? points[index]!];
          const part = along - index;
          partyRef.current = { x: a.x + (b.x - a.x) * part, y: a.y + (b.y - a.y) * part };
          facingRef.current = characterFacing(b.x - a.x, b.y - a.y, facingRef.current);
          drawRef.current(cameraRef.current(partyRef.current), characterFrameAt(now));
        } catch {
          end();
          return;
        }
        if (progress < 1) {
          frameRef.current = requestAnimationFrame(frame);
          return;
        }
        end();
      };
      frameRef.current = requestAnimationFrame(frame);
    },
    [canWalk, cells, chatId, kept, standing, t, things3d, walkMutation],
  );
  // Everybody hostile here walks their round, comes after the party when they see it, and starts the fight by touching it.
  // A creature somebody drew is shown by its own picture, as the fight shows it.
  const creaturePacks = useOwnCreaturePacks();
  const foeMarks = useMemo(
    () =>
      (data?.foes ?? []).map((mark) => ({
        ...mark,
        members: mark.members.map((one, index) => ({
          ...one,
          picture: creaturePicture(creaturePacks, one.name, `${mark.id}-${index}`),
        })),
      })),
    [data?.foes, creaturePacks],
  );
  const foeCells = useMemo(() => (kept ? dungeonFromGameDungeonMap(kept) : null), [kept]);
  const foes = useDungeonFoes({
    mapKey: kept ? `${kept.id}:${kept.site?.level ?? kept.floor ?? 0}` : null,
    cells: foeCells,
    marks: foeMarks,
    party: () => {
      if (view3d) return api3d.current?.partyPoint() ?? null;
      const at = partyRef.current;
      return at && { x: at.x / T - 0.5, y: at.y / T - 0.5 };
    },
    running: () => canWalk && !askingRef.current && !shopping,
    onTouch: (id, at) => void meetFoe(id, at),
    draw: (all) => {
      // Those in rooms the party has not been into stay unseen.
      const seen = all.filter(
        ({ x, y }) => !fogged.some((room) => x >= room.x && x < room.x + room.w && y >= room.y && y < room.y + room.h),
      );
      foesRef.current = seen;
      if (view3d) api3d.current?.setFoes(seen);
      else if (!walkingRef.current) drawRef.current(cameraRef.current(partyRef.current ?? resting));
    },
  });
  const meetFoe = async (id: string, at: Point) => {
    if (!kept || askingRef.current) return;
    askingRef.current = true;
    api3d.current?.halt();
    endWalkRef.current?.();
    foes.calm(id);
    try {
      const met = await meetMutation.mutateAsync({ chatId, map: kept.id, foe: id, ...at });
      if (!mountedRef.current) return;
      toast.warning(t("game.dungeon.reached", { name: met.name }));
      onCaught?.();
    } catch (error) {
      toastError(error, t("game.dungeon.meetFailed"));
    } finally {
      askingRef.current = false;
    }
  };
  const walkToRef = useRef<typeof walkTo | null>(null);
  walkToRef.current = walkTo;
  const keptRef = useRef(kept);
  keptRef.current = kept;
  /** Opens the door or chest the party stands beside. */
  const openThing = async (id: string, how?: "pick" | "force") => {
    if (!kept || thingMutation.isPending) return;
    let result;
    try {
      result = await thingMutation.mutateAsync({ chatId, map: kept.id, thing: id, ...(how ? { how } : {}) });
    } catch (error) {
      toastError(error, t("game.dungeon.openFailed"));
      return;
    }
    const { name } = result;
    if (result.why === "failed" && result.check) {
      toast.info(t("game.dungeon.lockHeld", { name, ...result.check }));
      return;
    }
    if (result.used) {
      toast.success(t("game.dungeon.fixtureUsed", { name }));
      return;
    }
    if (result.why) {
      const said = {
        locked: "game.dungeon.thingLocked",
        empty: "game.dungeon.thingEmpty",
        failed: "game.dungeon.thingLocked",
        untrained: "game.dungeon.lockUntrained",
        nolock: "game.dungeon.noLockToPick",
      } as const;
      toast.info(t(said[result.why], { name }));
      return;
    }
    if (result.trap)
      toast.warning(t("game.dungeon.trapSprungWhat", { what: result.trap.what }), {
        description: result.trap.said,
        duration: TRAP_TOLD_MS,
      });
    const found = [
      ...(result.holds ?? []).map((each) => (each.count > 1 ? `${each.count} × ${each.item}` : each.item)),
      ...(result.money ? [result.money] : []),
    ];
    if (found.length) toast.success(t("game.dungeon.thingHeld", { name, things: found.join(", ") }));
    else if (result.holds) toast.info(t("game.dungeon.thingEmpty", { name }));
    else if (result.key) toast.success(t("game.dungeon.thingKey", { name, key: result.key }));
    // A letter or a map found inside is read at once; a site it marks now shows on the world map.
    if (result.lore)
      toast.info(result.lore.title, {
        description: result.lore.place ? `${result.lore.text} ${t("game.dungeon.loreSiteShown")}` : result.lore.text,
        duration: TRAP_TOLD_MS,
      });
  };
  /** Searches the walls where the party stands for hidden doors. */
  const searchWalls = async () => {
    if (!kept || searchMutation.isPending) return;
    let result;
    try {
      result = await searchMutation.mutateAsync({ chatId, map: kept.id });
    } catch (error) {
      toastError(error, t("game.dungeon.searchFailed"));
      return;
    }
    if (result.why === "untrained") toast.info(t("game.dungeon.searchUntrained"));
    else if (result.found.length) toast.success(t("game.dungeon.searchFound", { count: result.found.length }));
    else if (result.check) toast.info(t("game.dungeon.searchNothing", result.check));
  };
  const openThingRef = useRef<typeof openThing | null>(null);
  openThingRef.current = openThing;

  // The party moved by other means (a new turn, a reload): the 3D scene follows.
  const atX = kept?.at.x;
  const atY = kept?.at.y;
  useEffect(() => {
    const api = api3d.current;
    if (!api || walkingRef.current || atX === undefined || atY === undefined) return;
    const now = api.partyAt();
    if (now.x !== atX || now.y !== atY) api.place({ x: atX, y: atY });
  }, [atX, atY]);

  // A room entered for the first time says what is in it (Codex playtest 15: a walk only changed the area number).
  const roomsSeen = useRef(new Set<string>());
  const enteredArea = kept && cells ? dungeonAreaAt(kept, kept.at.x, kept.at.y) : 0;
  useEffect(() => {
    if (!kept || !cells || !set || !enteredArea) return;
    const key = `${kept.id}:${kept.floor ?? 1}:${enteredArea}`;
    if (roomsSeen.current.has(key)) return;
    const first = roomsSeen.current.size === 0;
    roomsSeen.current.add(key);
    // the room the party starts in is the one the narration just described
    if (first) return;
    const room = kept.rooms[enteredArea - 1]!;
    const things = new Map<string, number>();
    for (let y = room.y; y < room.y + room.h; y++)
      for (let x = room.x; x < room.x + room.w; x++) {
        const prop = cells.props[y * cells.width + x] ?? -1;
        const name = prop >= 0 ? set.props[prop] : undefined;
        if (name) things.set(name, (things.get(name) ?? 0) + 1);
      }
    const name = kept.roomInfo?.[enteredArea - 1]?.name ?? t(roomSizeKey(room, "title"));
    const size = t(
      room.w * room.h >= 48
        ? "game.dungeon.roomLarge"
        : room.w * room.h >= 20
          ? "game.dungeon.roomMid"
          : "game.dungeon.roomSmall",
    );
    toast(name, {
      id: "dungeon-room",
      description: things.size
        ? t("game.dungeon.roomWith", { size, things: [...things.keys()].slice(0, 4).join(", ") })
        : t("game.dungeon.roomEmpty", { size }),
    });
  }, [kept, cells, set, enteredArea, t]);

  const onCanvasClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
    if (!cells) return;
    const rect = event.currentTarget.getBoundingClientRect();
    // The camera is in screen pixels of the scaled map, as the town's is.
    const x = Math.floor((event.clientX - rect.left + resting.x) / scale / T);
    const y = Math.floor((event.clientY - rect.top + resting.y) / scale / T);
    void walkTo({ x, y });
  };

  // The HUD's window names the place and, under it, the floor and the area the party stands in.
  const here = kept ? dungeonAreaAt(kept, kept.at.x, kept.at.y) : null;
  const detail = !kept
    ? ""
    : [
        kept.floors && kept.floors > 1
          ? t(kept.road ? "game.dungeon.stretch" : "game.dungeon.floor", {
              floor: kept.floor ?? 1,
              floors: kept.floors,
            })
          : // one floor and no stairs down: said, so nobody searches every room for them (Codex playtest 17)
            !kept.hand && !kept.site && !kept.lived && !kept.road && !kept.look && t("game.dungeon.singleFloor"),
        kept.site?.levels[kept.site.level]?.name,
        // A map made by hand has no areas: its name alone. A planned building names its rooms.
        kept.rooms.length > 0 &&
          ((here ? kept.roomInfo?.[here - 1]?.name : undefined) ??
            (here
              ? // an unnamed area is told by its size, never by a number (a space playtest read "area 1" as a debug label)
                t(roomSizeKey(kept.rooms[here - 1], "in"))
              : t(kept.roomInfo && !kept.lived ? "game.dungeon.hall" : "game.dungeon.passage"))),
      ]
        .filter(Boolean)
        .join(" · ");
  const placeName = kept?.name;
  useEffect(() => {
    useGameMenuStore.setState({ spot: placeName ? { name: placeName, detail } : null });
    return () => useGameMenuStore.setState({ spot: null });
  }, [placeName, detail]);
  const keys = useRef<((event: KeyboardEvent) => void) | null>(null);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => keys.current?.(event);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!kept || !cells || !set) {
    keys.current = null;
    return <div className="absolute inset-0 z-0 bg-black" role="region" aria-label={t("game.dungeon.region")} />;
  }
  const onWayOut = gameDungeonOnWayOut(kept);
  const roadEnd = gameDungeonRoadEnd(kept);
  const roadDoor = gameDungeonRoadAt(kept);
  // A place deeper than one floor (owner 2026-11-13: separate maps per floor): its stairs down and up.
  const floor = kept.floor ?? 1;
  // A planned building: the stairs, ladder or hole the party stands on, to which level.
  const link = gameDungeonLinkAt(kept);
  const site = kept.site;
  const linkTo = link && site ? site.levels[link.level] : undefined;
  const stairs = kept.floors
    ? gameDungeonOnWayDown(kept)
      ? floor + 1
      : gameDungeonOnWayUp(kept)
        ? floor - 1
        : null
    : null;
  const takeStairs = async () => {
    try {
      await stairsMutation.mutateAsync({ chatId, map: kept.id });
    } catch (error) {
      toast.error(error instanceof Error && error.message ? error.message : t("game.dungeon.stairsFailed"));
    }
  };
  // The levels the party has been on, top to bottom, the one it is on marked.
  const visited = site
    ? site.levels.flatMap((level, index) =>
        index === site.level || site.seen[String(index)] !== undefined ? [{ index, name: level.name }] : [],
      )
    : [];
  const leave = async () => {
    try {
      await leaveMutation.mutateAsync({ chatId, map: kept.id });
      onLeft();
    } catch (error) {
      toastError(error, t("game.dungeon.leaveFailed"));
    }
  };

  // Whoever stands beside the party, and what they do here.
  const near = standing
    .map((each) => ({ ...each, away: Math.max(Math.abs(each.at.x - kept.at.x), Math.abs(each.at.y - kept.at.y)) }))
    .filter((each) => each.away <= 1)
    .sort((a, b) => a.away - b.away)[0]?.person;
  const nearRole = near && folk?.people.find((person) => person.id === near.id)?.role;
  const goods = near && folk?.people[1]?.id === near.id ? (overworld?.supplyShop ?? []) : [];
  const enterDoor = async (door: { gate: true } | { road: true }) => {
    try {
      await enterMutation.mutateAsync({ chatId, ...door });
    } catch (error) {
      toastError(error, t("game.town.goDownFailed"));
    }
  };
  /** What the party can take from the cell it stands on. */
  const besideThing = things3d.find(
    (each) => !each.open && Math.max(Math.abs(each.x - kept.at.x), Math.abs(each.y - kept.at.y)) <= 1,
  );
  const besideName =
    besideThing &&
    [...(kept.doors ?? []), ...(kept.chests ?? []), ...(kept.fixtures ?? [])].find((each) => each.id === besideThing.id)?.name;
  const fixtureKind = besideThing && (besideThing.kind === "lever" || besideThing.kind === "valve" || besideThing.kind === "vent") ? besideThing.kind : null;
  // A cave's gathering node within reach (shared dungeon-gather.ts): taken like the Overworld's, through its act.
  const besideNode = (data?.gather ?? []).find(
    (node) => !node.taken && Math.max(Math.abs(node.at.x - kept.at.x), Math.abs(node.at.y - kept.at.y)) <= 1,
  );
  const gather = async (id: string) => {
    try {
      const res = await gatherMutation.mutateAsync({ chatId, target: id });
      const snapshot = useGameStateStore.getState().current;
      if (snapshot?.chatId === chatId) useGameStateStore.getState().setGameState({ ...snapshot, time: res.formatted });
      toast.success(
        res.found
          ? t("game.overworld3d.gatheredFound", { count: res.count, item: res.item, found: res.found })
          : t("game.overworld3d.gathered", { count: res.count, item: res.item }),
        res.by ? { description: res.by } : undefined,
      );
    } catch (error) {
      toastError(error, t("game.dungeon.gatherFailed"));
    }
  };
  const ways = [
    ...(besideNode
      ? [
          {
            label: t(besideNode.kind === "ore" ? "game.dungeon.mine" : "game.dungeon.gather", { item: besideNode.item }),
            icon: besideNode.kind === "ore" ? Pickaxe : Sprout,
            go: () => gather(besideNode.id),
            busy: gatherMutation.isPending,
          },
        ]
      : []),
    // A lever, valve or vent is used with no roll (dungeon step 7).
    ...(besideThing && fixtureKind
      ? [
          {
            label: t(fixtureKind === "lever" ? "game.dungeon.pullLever" : fixtureKind === "valve" ? "game.dungeon.turnValve" : "game.dungeon.openVent"),
            icon: Hammer,
            go: () => openThing(besideThing.id),
            busy: thingMutation.isPending,
          },
        ]
      : []),
    // Rubble, a barred gate or a flooded passage has no lock: it can only be forced, by a check the game's rules roll.
    ...(besideThing && besideThing.how
      ? [
          {
            label: t(besideThing.how === "rubble" ? "game.dungeon.clearRubble" : besideThing.how === "bar" ? "game.dungeon.forceGate" : "game.dungeon.swimThrough"),
            icon: Hammer,
            go: () => openThing(besideThing.id, "force"),
            busy: thingMutation.isPending,
          },
        ]
      : []),
    ...(besideThing && !fixtureKind && !besideThing.how
      ? [
          {
            label: t("game.dungeon.openThing", { name: besideName }),
            icon: besideThing.kind === "door" ? DoorOpen : PackageOpen,
            go: () => openThing(besideThing.id),
            busy: thingMutation.isPending,
          },
          // A locked one can also be picked or forced, by a check the game's rules roll.
          ...(besideThing.locked || (besideThing.kind === "door" && !besideThing.open)
            ? (["pick", "force"] as const).map((how) => ({
                label: t(how === "pick" ? "game.dungeon.pickLock" : "game.dungeon.forceLock"),
                icon: how === "pick" ? KeyRound : Hammer,
                go: () => openThing(besideThing.id, how),
                busy: thingMutation.isPending,
              }))
            : []),
        ]
      : []),
    ...(near && onSendTurn
      ? [
          {
            label: t("game.town3d.near.guest", { name: near.name }),
            icon: MessageCircle,
            go: async () =>
              onSendTurn(
                t(nearRole ? "game.dungeon.goUpTo" : "game.dungeon.goUpToNobody", { name: near.name, role: nearRole }),
              ),
            busy: false,
          },
        ]
      : []),
    ...(goods.length
      ? [{ label: t("game.dungeon.trade"), icon: Coins, go: async () => setShopping(true), busy: false }]
      : []),
    ...(gameDungeonAtGate(kept)
      ? [
          {
            label: t("game.dungeon.goInto", { name: kept.gate!.name }),
            icon: DoorOpen,
            go: () => enterDoor({ gate: true }),
            busy: enterMutation.isPending,
          },
        ]
      : []),
    ...(roadDoor
      ? [
          {
            label: roadDoor.to
              ? t("game.dungeon.takeRoad", { road: roadDoor.name, name: roadDoor.to })
              : t("game.dungeon.takeRoadDark"),
            icon: DoorOpen,
            go: () => enterDoor({ road: true }),
            busy: enterMutation.isPending,
          },
        ]
      : []),
    ...(link && linkTo
      ? [
          {
            label: t(link.level > site!.level ? "game.dungeon.goDown" : "game.dungeon.goUp", { level: linkTo.name }),
            icon: link.level > site!.level ? ArrowDownToLine : ArrowUpToLine,
            go: takeStairs,
            busy: stairsMutation.isPending,
          },
        ]
      : []),
    ...(onWayOut && !held
      ? [
          {
            label:
              roadEnd === null
                ? t("game.dungeon.leave", {
                    way: t(`game.dungeon.wayOut.${kept.look ? "way_out" : dungeonWayOutId(set)}`),
                  })
                : t("game.dungeon.leaveRoad"),
            icon: DoorOpen,
            go: leave,
            busy: leaveMutation.isPending,
          },
        ]
      : []),
    ...(stairs !== null
      ? [
          {
            label: kept.road
              ? t("game.dungeon.roadOn", { count: Math.max(1, Math.round((kept.road.days / (kept.floors ?? 1)) * 24)) })
              : t(stairs > floor ? "game.dungeon.down" : "game.dungeon.up", { floor: stairs }),
            icon: stairs > floor ? ArrowDownToLine : ArrowUpToLine,
            go: takeStairs,
            busy: stairsMutation.isPending,
          },
        ]
      : []),
  ];

  // From anywhere in the game, as in town; not while something is typed, a window is open or a list has the arrows.
  keys.current = (event) => {
    if (event.defaultPrevented || takesLetterKeys(event.target) || useGameMenuStore.getState().page || isAnyLayerOpen())
      return;
    if (event.target instanceof Element && event.target.closest("[role='dialog'], [data-chat-floating-panel]")) return;
    if (event.key.startsWith("Arrow") && event.target instanceof Element && event.target.closest("button, ul, ol"))
      return;
    if (event.key.toLowerCase() === "e" && !event.repeat && ways[0] && canWalk && !walking) {
      event.preventDefault();
      void ways[0].go();
    } else if (view3d && !event.repeat && (event.key.toLowerCase() === "q" || event.key.toLowerCase() === "r")) {
      event.preventDefault();
      setTurn((was) => (was + (event.key.toLowerCase() === "q" ? 3 : 1)) % 4);
    } else onKeyDown(event);
  };
  const onKeyDown = (event: KeyboardEvent) => {
    // WASD as on the Overworld and in town (Codex playtest 4: only the arrows stepped in a dungeon).
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    const step = (
      {
        ArrowUp: [0, -1],
        ArrowDown: [0, 1],
        ArrowLeft: [-1, 0],
        ArrowRight: [1, 0],
        w: [0, -1],
        s: [0, 1],
        a: [-1, 0],
        d: [1, 0],
      } as Record<string, [number, number] | undefined>
    )[key];
    if (!step) return;
    event.preventDefault();
    // Up on the screen, whichever way the 3D view is turned.
    let [dx, dy] = step;
    for (let i = 0; i < (view3d ? turn : 0); i++) [dx, dy] = [dy, -dx];
    void walkTo({ x: kept.at.x + dx, y: kept.at.y + dy });
  };

  return (
    <>
      <div
        ref={containerRef}
        className="absolute inset-0 z-0 overflow-clip bg-black"
        role="region"
        aria-label={t("game.dungeon.region")}
        data-component="DungeonMapView"
        data-tiles={drawTile.loading ? "loading" : drawTile.image ? "image" : "plain"}
        data-walking={walking ? "true" : "false"}
        data-can-walk={canWalk ? "true" : "false"}
        // Until the view is measured, its scale and camera are for an empty view: none is shown.
        data-scale={size.width > 0 ? scale : undefined}
        data-camera={size.width > 0 ? `${Math.round(resting.x)},${Math.round(resting.y)}` : undefined}
        data-view={view3d ? "3d" : "2d"}
      >
        {view3d && kept.look && overworldLoading ? null : view3d ? (
          <Dungeon3dView
            setting={setting}
            variant={variant}
            tilePack={pack === "loading" || kept.look ? null : pack}
            season={season}
            hour={light}
            map={cells}
            site={site3d}
            at={kept.at}
            people={people3d}
            things={things3d}
            hoard={data?.hoard}
            dark={kept.hazards?.filter((hazard) => hazard.kind === "dark" && !hazard.gone).map((hazard) => hazard.room)}
            gas={kept.hazards?.filter((hazard) => hazard.kind === "gas" && !hazard.gone).map((hazard) => hazard.room)}
            gather={data?.gather}
            onApi={(api) => {
              api3d.current = api;
            }}
            turn={turn}
            onPick={(x, y) => void walkTo({ x, y })}
          />
        ) : (
          <canvas
            ref={canvasRef}
            onClick={onCanvasClick}
            tabIndex={0}
            className="absolute inset-0 h-full w-full cursor-pointer [image-rendering:pixelated] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white/60"
            aria-label={t("game.dungeon.canvas", { name: kept.name })}
          />
        )}
      </div>
      {/* On the right, under the quest, as every view's own buttons. The name and the area are the HUD's (useGameMenuStore spot). */}
      <div data-chat-window-top-obstacle className="gm-skin gm-hudright z-[25]">
        <span className="sr-only" role="status">
          {kept.name} {detail}
        </span>
        {visited.length > 1 && (
          <ol className="flex flex-wrap justify-end gap-1.5" aria-label={t("game.dungeon.levels")}>
            {visited.map((level) => (
              <li
                key={level.index}
                aria-current={level.index === site!.level ? "location" : undefined}
                className={cn("gm-chip", level.index === site!.level && "is-on")}
              >
                {level.name}
              </li>
            ))}
          </ol>
        )}
        {view3d && (
          <div className="flex justify-end gap-1.5">
            {kept && !kept.hand && kept.rooms.length > 0 && (
              <button
                type="button"
                onClick={() => void searchWalls()}
                disabled={walking || searchMutation.isPending}
                className="gm-chip min-h-11 disabled:opacity-50"
                title={t("game.dungeon.searchHint")}
              >
                <Search size={16} aria-hidden="true" />
                {t("game.dungeon.search")}
              </button>
            )}
            <button
              type="button"
              onClick={() => setTurn((was) => (was + 3) % 4)}
              className="gm-chip min-h-11"
              aria-label={t("game.dungeon.turnLeft")}
              title={t("game.dungeon.turnLeft")}
            >
              <Key name="Q" />
              <RotateCcw size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setTurn((was) => (was + 1) % 4)}
              className="gm-chip min-h-11"
              aria-label={t("game.dungeon.turnRight")}
              title={t("game.dungeon.turnRight")}
            >
              <Key name="R" />
              <RotateCw size={16} aria-hidden="true" />
            </button>
          </div>
        )}
        {ways.map((way, index) => (
          <button
            key={way.label}
            type="button"
            onClick={() => void way.go()}
            disabled={!canWalk || walking || way.busy}
            className="gm-chip min-h-11 disabled:opacity-50"
          >
            {index === 0 ? <Key name="E" /> : null}
            <way.icon size={16} aria-hidden="true" />
            {way.label}
          </button>
        ))}
      </div>
      {shopping && goods.length && overworld ? (
        <GameShop
          title={near?.name ?? kept.name}
          overworld={overworld}
          held={carried}
          // nobody sells a cart or a car down here
          goods={goods.filter((good) => !["vehicle", "ride"].includes(good.trade ?? good.supply))}
          disabled={!canWalk || trading}
          waiting={canWalk ? undefined : t("game.overworld3d.waitNarration")}
          onBuy={(item, count) => trade({ kind: "buy", item, count })}
          onSell={(kind, count) => trade({ kind: "sell", goods: kind, count })}
          onOrder={(item, count) => trade({ kind: "order", item, count })}
          onCollect={() => trade({ kind: "collect" })}
          onClose={() => setShopping(false)}
        />
      ) : null}
    </>
  );
}
