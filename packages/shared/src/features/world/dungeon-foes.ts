// The foes on a dungeon's map (Capability API 1.890): those a maker drew on a map made by hand, those the Game Master
// puts there during play, and the ways the Game Master sends any of them. The game keeps what changed per place and
// floor, so the beaten stay gone. How they walk, see and reach the party is dungeon-foe-walk.ts.
import { z } from "zod";
import {
  gameDungeonFoesSchema,
  WORLD_MAP_FOE_COUNT_MAX,
  WORLD_MAP_FOE_PATH_MAX,
  WORLD_MAP_FOE_TIERS,
  WORLD_MAP_FOES_MAX,
  type GameDungeonFoe,
} from "./dungeon-foe-schema.js";
import { dungeonFromGameDungeonMap, dungeonPath, dungeonWalkable, type GameDungeonMap } from "./dungeon-map.js";
import { gameDungeonSiteKey } from "./dungeon-spawns.js";
import { madeDungeonState } from "./made-dungeon.js";
import type { WorldPlaceMap } from "./place-maps.js";

type Cell = { x: number; y: number };

/** One group of foes as the map shows it, whoever put it there. */
export interface DungeonFoeMark {
  /** `f3` for one placed by the maker or the Game Master, `a3` for whoever holds area 3. */
  id: string;
  name: string;
  x: number;
  y: number;
  path: Cell[];
  sight: number;
  /** Who is drawn, one figure each; `drawnAs` is what one with a name of its own is ("Barrow Bones"). */
  members: Array<{ name: string; creature?: string; person?: true; drawnAs?: string }>;
  /** The chief of the place. */
  heart?: true;
}

const moved = z.object({
  x: z.number().int().min(0).max(63),
  y: z.number().int().min(0).max(63),
  path: z.array(z.object({ x: z.number().int().min(0).max(63), y: z.number().int().min(0).max(63) })).max(24),
});
const keptSchema = z.object({
  /** The placed foes as they are now; unset, they are still the maker's own. */
  foes: gameDungeonFoesSchema.optional(),
  /** Where the Game Master sent whoever holds an area, by `a<area>`. */
  moves: z.record(z.string().regex(/^a\d{1,2}$/u), moved).optional(),
});
type Kept = z.infer<typeof keptSchema>;
const KEY = "gameDungeonFoes";
/** At most this many maps are kept; the oldest go first. */
const KEPT_MAX = 64;

/** The key a map's foes are kept under: its place, and the floor of it. */
export const gameDungeonFoesKey = (map: GameDungeonMap): string =>
  `${gameDungeonSiteKey(map)}:${map.site?.level ?? map.floor ?? 1}`;

function keptFoes(metadata: Record<string, unknown> | null | undefined, key: string): Kept {
  const all = metadata?.[KEY];
  const read = keptSchema.safeParse(all && typeof all === "object" ? (all as Record<string, unknown>)[key] : undefined);
  return read.success ? read.data : {};
}

function keptPatch(metadata: Record<string, unknown>, key: string, next: Kept): Record<string, unknown> {
  const { [key]: _old, ...rest } = (metadata[KEY] ?? {}) as Record<string, unknown>;
  return { [KEY]: Object.fromEntries([...Object.entries(rest), [key, next]].slice(-KEPT_MAX)) };
}

/** The foes placed on this map as they are now. */
export const gameDungeonFoes = (
  metadata: Record<string, unknown> | null | undefined,
  map: GameDungeonMap,
): GameDungeonFoe[] => keptFoes(metadata, gameDungeonFoesKey(map)).foes ?? map.foes ?? [];

/** Where the Game Master sent whoever holds an area. */
export const gameDungeonFoeMoves = (
  metadata: Record<string, unknown> | null | undefined,
  map: GameDungeonMap,
): NonNullable<Kept["moves"]> => keptFoes(metadata, gameDungeonFoesKey(map)).moves ?? {};

/** The metadata without one placed foe: beaten, or gone. */
export function gameDungeonFoeGonePatch(
  metadata: Record<string, unknown>,
  map: GameDungeonMap,
  id: string,
): Record<string, unknown> {
  const key = gameDungeonFoesKey(map);
  const foes = gameDungeonFoes(metadata, map).filter((foe) => foe.id !== id);
  return keptPatch(metadata, key, { ...keptFoes(metadata, key), foes });
}

/** What is behind the party on every map made by hand, whenever it was: the doors and chests it opened and the placed foes
 *  that are gone. */
export function gameDungeonDone(
  metadata: Record<string, unknown> | null | undefined,
  maps: ReadonlyArray<Pick<WorldPlaceMap, "place" | "foes">> | undefined,
): Array<{ place: string; thing: string }> {
  return (maps ?? []).flatMap(({ place, foes }) => {
    const state = madeDungeonState(metadata, place);
    const now = keptFoes(metadata, `${place}:1`).foes;
    return [
      ...(state?.open ?? []).filter((id) => id.startsWith("d")),
      ...(state?.empty ?? []),
      ...(now ? (foes ?? []).filter((foe) => !now.some((each) => each.id === foe.id)).map((foe) => foe.id) : []),
    ].map((thing) => ({ place, thing }));
  });
}

/** Which foes have reached the party, from the touch until the fight is over. */
const metSchema = z.object({ map: z.string(), foe: z.string().regex(/^[af]\d{1,2}$/u) });
export function gameDungeonMet(metadata: Record<string, unknown>, map: GameDungeonMap): string | null {
  const read = metSchema.safeParse(metadata.gameDungeonMet);
  return read.success && read.data.map === map.id ? read.data.foe : null;
}

/** The walkable cell nearest to one, by steps over the grid; null when the map has none. */
export function dungeonNearestCell(map: GameDungeonMap, to: Cell): Cell | null {
  const cells = dungeonFromGameDungeonMap(map);
  let best: Cell | null = null;
  let near = Infinity;
  for (let y = 0; y < map.height; y++)
    for (let x = 0; x < map.width; x++) {
      const far = Math.abs(x - to.x) + Math.abs(y - to.y);
      if (far < near && dungeonWalkable(cells, x, y)) [best, near] = [{ x, y }, far];
    }
  return best;
}

/** A spot on the map as a tag says it: "area 3", "7,4", "party", "entrance", or the id of a door, chest or foe, or the
 *  name of a room or a spot. */
export function dungeonCellSaid(
  map: GameDungeonMap,
  said: string,
  foes: readonly (Cell & { id: string })[],
): Cell | null {
  const text = said.trim().toLowerCase();
  const pair = /^\(?(\d{1,2})\s{0,2},\s{0,2}(\d{1,2})\)?$/u.exec(text);
  if (pair) return dungeonNearestCell(map, { x: Number(pair[1]), y: Number(pair[2]) });
  if (text === "party" || text === "the party") return dungeonNearestCell(map, map.at);
  if (/^(?:the )?(?:entrance|entry|way in|way out|exit)$/u.test(text)) return dungeonNearestCell(map, map.entrance);
  const id = [...(map.doors ?? []), ...(map.chests ?? []), ...foes].find((each) => each.id === text);
  if (id) return dungeonNearestCell(map, id);
  const number = /^area\s{0,2}(\d{1,2})$/u.exec(text)?.[1];
  const room = number
    ? map.rooms[Number(number) - 1]
    : map.rooms[map.roomInfo?.findIndex((each) => each.name.toLowerCase() === text) ?? -1];
  if (room) return dungeonNearestCell(map, { x: room.x + (room.w >> 1), y: room.y + (room.h >> 1) });
  const spot = map.spots?.find((each) => each.name.toLowerCase() === text);
  return spot ? dungeonNearestCell(map, spot) : null;
}

/** What a reply asks of the foes on the map: `[foe: place ...]`, `[foe: send id= to=]`, `[foe: patrol id= path=]`,
 *  `[foe: gone id=]`. */
export interface GameDungeonFoeTag {
  does: "place" | "send" | "patrol" | "gone";
  id?: string;
  creature?: string;
  name?: string;
  count?: number;
  level?: number;
  tier?: GameDungeonFoe["tier"];
  to?: string;
  path?: string[];
}
export function readGameDungeonFoeTags(text: string): GameDungeonFoeTag[] {
  const tags: GameDungeonFoeTag[] = [];
  for (const [, does, rest] of text.matchAll(/\[foe:\s{0,4}(place|send|patrol|gone)\s([^[\]]{1,400})\]/giu)) {
    const said = (key: string) =>
      new RegExp(`\\b${key}\\s{0,2}=\\s{0,2}(?:"([^"]{1,200})"|([^\\s"]{1,60}))`, "iu")
        .exec(rest!)
        ?.slice(1)
        .find(Boolean)
        ?.trim();
    const number = (key: string, max: number) => {
      const value = Number(said(key));
      return Number.isFinite(value) && value >= 1 ? Math.min(max, Math.round(value)) : undefined;
    };
    const tag: GameDungeonFoeTag = {
      does: does!.toLowerCase() as GameDungeonFoeTag["does"],
      id: said("id")?.toLowerCase(),
      creature: said("creature")?.slice(0, 80),
      name: said("name")?.slice(0, 60),
      count: number("count", WORLD_MAP_FOE_COUNT_MAX),
      level: number("level", 40),
      tier: WORLD_MAP_FOE_TIERS.find((tier) => tier === said("tier")?.toLowerCase()),
      to: said("to"),
      path: said("path")
        // "4,9; 12,9", and the "4,9 12,9" a model writes as well
        ?.split(/;|(?<=,\s?\d{1,2})\s{1,3}(?=\(?\d)/u)
        .map((each) => each.trim())
        .filter(Boolean)
        .slice(0, WORLD_MAP_FOE_PATH_MAX),
    };
    if (tag.does === "place" ? tag.creature : /^[af]\d{1,2}$/u.test(tag.id ?? "")) tags.push(tag);
  }
  return tags;
}

/** The metadata with a reply's foe tags laid on the map the party is on. `marks` are the foes there now, for where they
 *  stand. (`gone` for an area's holders is the site's own to clear, and left alone here.) */
export function gameDungeonFoeTagsPatch(
  metadata: Record<string, unknown>,
  map: GameDungeonMap,
  tags: readonly GameDungeonFoeTag[],
  marks: readonly DungeonFoeMark[],
): Record<string, unknown> {
  const key = gameDungeonFoesKey(map);
  const kept = keptFoes(metadata, key);
  let foes = gameDungeonFoes(metadata, map);
  const moves = { ...kept.moves };
  const cells = dungeonFromGameDungeonMap(map);
  const stands = () => [...foes, ...marks.filter((mark) => !foes.some((foe) => foe.id === mark.id))];
  const cellsSaid = (path: readonly string[] | undefined, from: Cell) =>
    (path ?? []).flatMap((each) => {
      const cell = dungeonCellSaid(map, each, stands());
      return cell && dungeonPath(cells, from, cell) ? [cell] : [];
    });
  let changed = false;
  for (const tag of tags) {
    if (tag.does === "place") {
      const used = new Set(foes.map((foe) => foe.id));
      const id = Array.from({ length: 99 }, (_, n) => `f${n + 1}`).find((each) => !used.has(each));
      const at = placeFor(map, tag.to ? dungeonCellSaid(map, tag.to, stands()) : null);
      if (!id || !at || foes.length >= WORLD_MAP_FOES_MAX) continue;
      const path = cellsSaid(tag.path, at);
      const { creature, name, count, level, tier } = tag;
      const read = gameDungeonFoesSchema.element.safeParse({
        id,
        ...at,
        creature,
        ...(name ? { name } : {}),
        ...(count ? { count } : {}),
        ...(level ? { level } : {}),
        ...(tier ? { tier } : {}),
        ...(path.length ? { path } : {}),
      });
      if (!read.success) continue;
      foes = [...foes, read.data];
      changed = true;
      continue;
    }
    const id = tag.id!;
    const mark = foes.find((foe) => foe.id === id) ?? marks.find((each) => each.id === id);
    if (!mark) continue;
    if (tag.does === "gone") {
      if (!id.startsWith("f")) continue;
      foes = foes.filter((foe) => foe.id !== id);
      changed = true;
      continue;
    }
    // Sent somewhere, it stands there from now on; given a patrol, it walks that from its first cell.
    const [to, ...rest] = tag.does === "send" ? cellsSaid([tag.to ?? ""], mark) : cellsSaid(tag.path, mark);
    if (!to) continue;
    changed = true;
    if (id.startsWith("a")) moves[id] = { ...to, path: rest };
    else
      foes = foes.map(({ path: _path, ...foe }) =>
        foe.id === id
          ? { ...foe, ...to, ...(rest.length ? { path: rest } : {}) }
          : { ...foe, ...(_path ? { path: _path } : {}) },
      );
  }
  return changed ? keptPatch(metadata, key, { foes, ...(Object.keys(moves).length ? { moves } : {}) }) : {};
}

/** Where a new foe stands: the cell asked for, or some way off from the party, and never upon it. */
function placeFor(map: GameDungeonMap, asked: Cell | null): Cell | null {
  const cells = dungeonFromGameDungeonMap(map);
  const from = asked ?? map.at;
  const away = asked ? 0 : 6;
  let best: Cell | null = null;
  let score = Infinity;
  for (let y = 0; y < map.height; y++)
    for (let x = 0; x < map.width; x++) {
      if (!dungeonWalkable(cells, x, y)) continue;
      const party = Math.abs(x - map.at.x) + Math.abs(y - map.at.y);
      if (party < 3) continue;
      const off = Math.abs(Math.abs(x - from.x) + Math.abs(y - from.y) - away);
      if (off < score && dungeonPath(cells, map.at, { x, y })) [best, score] = [{ x, y }, off];
    }
  return best;
}

/** The foes a maker or the Game Master placed, and how to move any of the map's, for the Game Master alone. */
export function gameDungeonFoesPromptText(
  map: GameDungeonMap,
  placed: readonly GameDungeonFoe[],
  marks: readonly DungeonFoeMark[],
  /** The Engine runs this game's fights; else the Game Master tells them. */
  fights: boolean,
): string {
  const cell = (at: Cell) => `${at.x},${at.y}`;
  const lines = placed.map((foe) => {
    const count = foe.count ?? 1;
    const what = `${count > 1 ? `${count} × ` : ""}${foe.name ? `${foe.name} (${foe.creature})` : foe.creature}`;
    const more = [foe.tier, foe.level ? `level ${foe.level}` : ""].filter(Boolean).join(", ");
    return `- ${foe.id}: ${what}${more ? `, ${more}` : ""}, at ${cell(foe)}${
      foe.path?.length ? `, walking to ${foe.path.map(cell).join(" and ")} and back` : ", standing there"
    }.`;
  });
  const held = marks.filter((mark) => mark.id.startsWith("a"));
  const areas = map.rooms.length > 0;
  const [there, round, again] = areas
    ? ["area 2", "area 2; area 3", "area 1; area 2"]
    : ["9,4", "9,4; 3,4", "2,3; 7,3"];
  return [
    "FOES ON THE MAP: the player sees them on the map, walking about. They come after the party when they see it, and a fight starts when they touch it: the Engine runs that, so never start one for a foe that has not reached the party unless the party attacks it.",
    ...lines,
    ...(held.length
      ? [
          `- Those who hold an area are a and its number: ${held.map((mark) => `${mark.id} (${mark.name})`).join(", ")}. When the story shows a group or sends it to the party, tell exactly these, each kind and how many: the fight is with them.`,
        ]
      : []),
    `The party is at ${cell(map.at)} (column,row; the map is ${map.width} by ${map.height}). A place is said as "column,row"${areas ? ', "area 2"' : ""}, "entrance", "party", or the id of a door, chest or foe. When the story brings, moves or removes foes here, write: [foe: place creature="Goblin" count="3" level="2" to="${there}" path="${round}"] for new ones (tier="elite" or "boss" for strong ones; creature by its bestiary name); [foe: send id="f1" to="entrance"] to send some somewhere; [foe: patrol id="f1" path="${again}"] for a new round; [foe: gone id="f1"] when they flee, leave or make peace.${
      fights ? "" : ' Beaten in the story, they are gone too: write [foe: gone id="f1"].'
    } Only when the story gives a reason.`,
  ].join("\n");
}
