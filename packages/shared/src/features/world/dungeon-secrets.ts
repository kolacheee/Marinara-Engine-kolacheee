// Dungeon step 6 (owner 2027-01-02): hidden rooms and shortcuts, found like traps. Placed from the map alone: a secret
// door through a single wall that cuts a long walk short, or into a small pocket of rock beside a room that holds a
// stash. Until it is found, its cells are wall; a search check the game rolls, or the Game Master's tag, opens it.
import type { WorldLoot } from "../../schemas/world-kit.schema.js";
import { dungeonFromGameDungeonMap, dungeonPath, mulberry32, type GameDungeonMap } from "./dungeon-map.js";
import { worldLootPick } from "./loot.js";
import {
  gameDungeonSecretFound,
  madeDungeonKey,
  madeDungeonState,
  WORLD_MAP_DC,
  type GameDungeonChest,
  type GameDungeonSecret,
} from "./made-dungeon.js";

/** How far round a walk a shortcut must save to be worth hiding. */
const SHORTCUT_SAVES = 12;

export function dungeonSecrets(
  map: GameDungeonMap,
  input: { loot: WorldLoot; coin?: string; items?: boolean; metadata?: Record<string, unknown> | null },
): Partial<Pick<GameDungeonMap, "secrets" | "ground" | "props" | "chests">> {
  if (map.hand || map.secrets || !map.rooms.length) return {};
  const cells = dungeonFromGameDungeonMap(map);
  const W = cells.width, H = cells.height;
  const random = mulberry32((((map.siteSeed ?? map.seed) * 613 + (map.floor ?? 1) * 71 + (map.site?.level ?? 0) * 29 + 0x2f6b) ^ [...map.set].reduce((h, c) => Math.imul(h, 31) + c.charCodeAt(0), 11)) >>> 0);
  const depth = Math.max(0, (map.floor ?? 1) - 1);
  const open = (x: number, y: number) => x >= 0 && y >= 0 && x < W && y < H && (cells.ground[y * W + x] === "floor" || cells.ground[y * W + x] === "liquid");
  const solid = (x: number, y: number) => !open(x, y);
  const clear = (x: number, y: number) => open(x, y) && cells.ground[y * W + x] === "floor" && cells.props[y * W + x] === -1;
  const things = new Set([...(map.chests ?? []), ...(map.doors ?? [])].map((each) => each.y * W + each.x));
  const roomAt = (x: number, y: number) => map.rooms.findIndex((r) => x >= r.x && y >= r.y && x < r.x + r.w && y < r.y + r.h);
  const secrets: GameDungeonSecret[] = [];
  const dc = WORLD_MAP_DC + 2 + depth;

  // A shortcut: one wall cell with clear floor on two opposite sides that are far apart on foot.
  // The wall may be up to three cells thick; every cell of it but the first is the passage behind the door.
  if (random() < 0.5) {
    const ways: Array<{ x: number; y: number; rest?: { x: number; y: number; w: number; h: number } }> = [];
    for (let y = 1; y < H - 1; y++)
      for (let x = 1; x < W - 1; x++) {
        if (!solid(x, y)) continue;
        for (const [dx, dy] of [[1, 0], [0, 1]] as const) {
          const from = { x: x - dx, y: y - dy };
          if (!clear(from.x, from.y) || things.has(from.y * W + from.x)) continue;
          for (let len = 1; len <= 3; len++) {
            const to = { x: x + dx * len, y: y + dy * len };
            // the passage runs between solid cells on both sides, so it is a tunnel, not a gap in an open wall
            let walled = true;
            for (let k = 0; k < len; k++) if (!solid(x + dx * k, y + dy * k) || !solid(x + dx * k - dy, y + dy * k - dx) || !solid(x + dx * k + dy, y + dy * k + dx)) walled = false;
            if (!walled) break;
            if (!clear(to.x, to.y)) continue;
            if (things.has(to.y * W + to.x)) break;
            const walk = dungeonPath(cells, from, to);
            if (walk && walk.length >= SHORTCUT_SAVES + len)
              ways.push({ x, y, ...(len > 1 ? { rest: dx ? { x: x + 1, y, w: len - 1, h: 1 } : { x, y: y + 1, w: 1, h: len - 1 } } : {}) });
            break;
          }
        }
      }
    const way = ways[Math.floor(random() * ways.length)];
    if (way) secrets.push({ id: `h${secrets.length + 1}`, kind: "shortcut", x: way.x, y: way.y, dc, ...(way.rest ? { room: way.rest } : {}) });
  }

  // A hidden room: a pocket of rock two or three cells wide beside a room, with rock all round it, entered through one
  // wall cell. Not in caves, which hold no treasure unless somebody lives there (owner 2026-12-31).
  if (!map.set.startsWith("cave_") && random() < 0.4) {
    const pockets: Array<{ door: { x: number; y: number }; room: { x: number; y: number; w: number; h: number } }> = [];
    const rock = (x0: number, y0: number, w: number, h: number) => {
      for (let y = y0 - 1; y <= y0 + h; y++) for (let x = x0 - 1; x <= x0 + w; x++) if (x < 1 || y < 1 || x >= W - 1 || y >= H - 1 || !solid(x, y)) return false;
      return true;
    };
    for (let y = 1; y < H - 1; y++)
      for (let x = 1; x < W - 1; x++) {
        if (!clear(x, y) || roomAt(x, y) < 0 || things.has(y * W + x)) continue;
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
          const door = { x: x + dx, y: y + dy };
          if (!solid(door.x, door.y)) continue;
          const w = 2 + Math.floor(random() * 2), h = 2;
          const [rw, rh] = dx ? [h, w] : [w, h];
          const rx = dx > 0 ? door.x + 1 : dx < 0 ? door.x - rw : door.x - Math.floor(rw / 2);
          const ry = dy > 0 ? door.y + 1 : dy < 0 ? door.y - rh : door.y - Math.floor(rh / 2);
          // the door cell itself is in the ring round the pocket: all else round it must be rock
          if (rock(rx, ry, rw, rh) && solid(door.x - dy, door.y - dx) && solid(door.x + dy, door.y + dx)) pockets.push({ door, room: { x: rx, y: ry, w: rw, h: rh } });
        }
      }
    const pocket = pockets[Math.floor(random() * pockets.length)];
    if (pocket && !secrets.some((s) => Math.hypot(s.x - pocket.door.x, s.y - pocket.door.y) < 4)) {
      const lift = depth * 0.05 + ((map.site?.wealth ?? 2) - 2) * 0.05;
      const holds = new Map<string, number>();
      const n = input.items === false ? 0 : 2 + Math.floor(random() * 2);
      for (let k = 0; k < n; k++) {
        const item = worldLootPick(input.loot, random() < 0.25 + lift ? "epic" : "rare", random);
        holds.set(item, (holds.get(item) ?? 0) + 1);
      }
      const coins = Math.round((20 + random() * 40) * (1 + depth * 0.5));
      const later = /twenties|modern|wasteland|cyberpunk|space/.test(map.period ?? "") || map.set.startsWith("station_");
      const stash: GameDungeonChest = {
        id: `c${(map.chests?.length ?? 0) + 1}`,
        // the far corner from the door, so the stash never stands in the doorway
        x: Math.abs(pocket.room.x - pocket.door.x) > Math.abs(pocket.room.x + pocket.room.w - 1 - pocket.door.x) ? pocket.room.x : pocket.room.x + pocket.room.w - 1,
        y: Math.abs(pocket.room.y - pocket.door.y) > Math.abs(pocket.room.y + pocket.room.h - 1 - pocket.door.y) ? pocket.room.y : pocket.room.y + pocket.room.h - 1,
        name: later ? "hidden stash box" : "hidden coffer",
        holds: [...holds].map(([item, count]) => ({ item, count })),
        ...(input.coin ? { money: `${coins} ${input.coin}` } : {}),
        dc: WORLD_MAP_DC,
      };
      secrets.push({ id: `h${secrets.length + 1}`, kind: "room", x: pocket.door.x, y: pocket.door.y, dc, room: pocket.room, stash });
    }
  }
  if (!secrets.length) return {};
  // What an earlier visit found stays found, and a stash emptied stays empty.
  const state = madeDungeonState(input.metadata, madeDungeonKey(map) ?? "");
  let out: GameDungeonMap = { ...map, secrets };
  for (const secret of secrets)
    if (state?.found.includes(secret.id)) {
      if (secret.stash && state.empty.includes(secret.stash.id)) secret.stash = { ...secret.stash, empty: true, holds: [] };
      out = gameDungeonSecretFound(out, secret.id);
    }
  return {
    secrets: out.secrets!,
    ...(out.ground !== map.ground ? { ground: out.ground, props: out.props } : {}),
    ...(out.chests !== map.chests ? { chests: out.chests } : {}),
  };
}

/** What the Game Master alone is told of them. */
export function dungeonSecretsPromptText(map: GameDungeonMap, skills: readonly string[] = []): string {
  const hidden = (map.secrets ?? []).filter((secret) => !secret.found);
  const found = (map.secrets ?? []).filter((secret) => secret.found);
  if (!hidden.length && !found.length) return "";
  const area = (x: number, y: number) => {
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
      const i = map.rooms.findIndex((r) => x + dx >= r.x && y + dy >= r.y && x + dx < r.x + r.w && y + dy < r.y + r.h);
      if (i >= 0) return `area ${i + 1}`;
    }
    return "a passage";
  };
  const by = skills.length ? skills.join(" or ") : "search";
  const line = (secret: GameDungeonSecret) =>
    `${secret.id}, a secret door in a wall of ${area(secret.x, secret.y)} (DC ${secret.dc} to find), ${
      secret.kind === "room" ? `into a small hidden room with a ${secret.stash?.name ?? "stash"}` : "a shortcut through to another part of the floor"
    }`;
  return [
    ...(hidden.length
      ? [
          `HIDDEN ON THIS MAP (the players don't know about these yet): ${hidden.map(line).join("; ")}. When the party searches the walls near one, call for a ${by} check against its DC. If the check succeeds, write [secret: found id="h1"] with that secret's id, and the map opens the door. The player can also press Search walls on the map, and the Engine rolls that check itself.`,
        ]
      : []),
    ...(found.length ? [`The party has already found and opened: ${found.map((secret) => secret.id).join(", ")}.`] : []),
  ].join("\n");
}
