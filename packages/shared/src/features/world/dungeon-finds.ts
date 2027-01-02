// ──────────────────────────────────────────────
// Things to search in a laid-out dungeon (owner 2027-01-02: dungeons felt empty; searchable things first). The chests,
// desks, coffins, lockers and crates a generated floor already draws become the chests of a hand-made map
// (made-dungeon.ts): the party opens one it stands beside (POST map/use), a locked one wants its key, which lies in
// another container on the same floor, or the story's lockpick or crowbar; a trapped one springs unless found first.
// What is in each follows from the setting's loot words, the kind of thing and how deep the floor is, seeded by the
// map so a floor holds the same finds each time it is laid out; what the party took is kept between visits.
// ──────────────────────────────────────────────
import type { WorldLoot } from "../../schemas/world-kit.schema.js";
import { dungeonFromGameDungeonMap, dungeonPropWordAt, mulberry32, DUNGEON_EXIT_PROP, type GameDungeonMap } from "./dungeon-map.js";
import { worldLootPick, type WorldLootRarity } from "./loot.js";
import { gameDungeonThings, madeDungeonKey, madeDungeonState, worldMapThingShapes, WORLD_MAP_DC } from "./made-dungeon.js";
import type { z } from "zod";

type FindKind = "strong" | "grave" | "desk" | "shelf" | "crate";
type ChestWords = NonNullable<z.infer<typeof worldMapThingShapes.chests>>[number];

/** What a prop is, by its words. First match wins, so a "chest of drawers" is a shelf, a "grave-goods chest" a grave. */
const KINDS: Array<[RegExp, FindKind]> = [
  [/door|column|statue|altar|cushion|bed\b|bunk|stove|hearth|fireplace|brazier|burner|lamp|torch|tripod|pipe|grate|ladder|stairs|valve|rubble|skeleton|spire|boulder|trap|wreath|bell|font|pew|organ|pulpit|radiator|column/i, "crate"],
  [/chest of drawers|wardrobe|dresser|shel(f|ves|ving)|bookcase|book ?shelves|weapon rack|cupboard|pantry|sample freezer|seed storage|\bstores\b/i, "shelf"],
  [/coffin|casket|sarcophag|bier|grave|urn\b|ossuar|crypt front|reliquar/i, "grave"],
  [/chest|strongbox|safe\b|trunk|footlocker|locker|coffer|offering box|cash box|\btill\b|cabinet/i, "strong"],
  [/desk|bureau|writing table|magistrate's table|workbench|counter|lab bench|tool cart/i, "desk"],
  [/crate|barrel|drum|basket|\bjar\b|sack|pots\b|junk|scrap|heaped|hamper|canisters|containers/i, "crate"],
];
/** Props that are scenery, never searched, matched by the first row above. */
const SCENERY = KINDS[0]![0];

const kindOf = (word: string): FindKind | null => {
  if (SCENERY.test(word) && !/chest|locker|crate|barrel|coffin|casket|sarcophag|desk|shel/i.test(word)) return null;
  for (const [pattern, kind] of KINDS.slice(1)) if (pattern.test(word)) return kind;
  return null;
};

/** Searched first, when a floor has more than it holds. */
const RANK: Record<FindKind, number> = { strong: 0, grave: 1, desk: 2, shelf: 3, crate: 4 };

/** What each kind holds: how many things, at what rarity, and coin. */
const HOLDS: Record<FindKind, { items: [number, number]; rare: number; uncommon: number; coin: [number, number] }> = {
  strong: { items: [1, 2], rare: 0.2, uncommon: 0.55, coin: [8, 30] },
  grave: { items: [1, 1], rare: 0.15, uncommon: 0.6, coin: [0, 12] },
  desk: { items: [1, 1], rare: 0.03, uncommon: 0.25, coin: [1, 8] },
  shelf: { items: [1, 2], rare: 0.02, uncommon: 0.15, coin: [0, 0] },
  crate: { items: [1, 2], rare: 0.01, uncommon: 0.1, coin: [0, 0] },
};

/** A trap in a lid, in the map's own terms. */
const trapWords = (map: GameDungeonMap, roll: number): string => {
  const scifi = map.set.startsWith("station_") || /cyber|space/.test(map.period ?? "");
  const guns = /twenties|modern|wasteland/.test(map.period ?? "") || /modern|wasteland|twenties/.test(map.site?.style ?? "");
  const list = scifi
    ? ["a shock plate wired to the lock", "a gas canister rigged to the lid"]
    : guns
      ? ["a shotgun shell rigged to the lid", "a tripwire to a jar of lye"]
      : ["a poison needle in the lock", "a blade that springs from the lid", "a puff of choking dust"];
  return list[Math.floor(roll * list.length)]!;
};

const plain = (word: string) => word.replace(/^(a|an|the)\s+/i, "").trim().slice(0, 60);
const title = (word: string) => word.charAt(0).toUpperCase() + word.slice(1);

/**
 * The things to search on a generated floor, as the chests of a hand-made map, with what became of them on an earlier
 * visit. A hand-made map keeps its maker's own; a map that already has chests keeps them.
 */
export function dungeonFinds(
  map: GameDungeonMap,
  input: { loot: WorldLoot; coin?: string; traps?: boolean; items?: boolean; metadata?: Record<string, unknown> | null },
): Pick<GameDungeonMap, "chests"> {
  // A cave is no treasure trove unless somebody lives there (owner 2026-12-31): its hoard says so, not its props.
  if (map.hand || map.chests?.length || map.set.startsWith("cave_")) return {};
  const cells = dungeonFromGameDungeonMap(map);
  const W = cells.width;
  const depth = Math.max(0, (map.floor ?? 1) - 1) + Math.max(0, -(map.site?.levels[map.site.level]?.depth ?? 0));
  const wealth = map.site?.wealth ?? 2;
  const random = mulberry32(((map.siteSeed ?? map.seed) * 977 + (map.floor ?? 1) * 131 + (map.site?.level ?? 0) * 17) >>> 0);
  const found: Array<{ x: number; y: number; kind: FindKind; word: string; h: number }> = [];
  for (let y = 0; y < cells.height; y++)
    for (let x = 0; x < W; x++) {
      const slot = cells.props[y * W + x]!;
      if (slot < 0 || slot === DUNGEON_EXIT_PROP) continue;
      const word = dungeonPropWordAt(cells, x, y);
      const kind = word ? kindOf(word) : null;
      if (!word || !kind) continue;
      if (Math.hypot(x - map.entrance.x, y - map.entrance.y) < 4) continue;
      // reachable: an open floor cell beside it
      if (![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => cells.ground[(y + dy!) * W + x + dx!] === "floor" && cells.props[(y + dy!) * W + x + dx!] === -1)) continue;
      found.push({ x, y, kind, word, h: random() });
    }
  found.sort((a, b) => RANK[a.kind] - RANK[b.kind] + (a.h - b.h) * 2.5);
  const want = Math.min(6, 2 + Math.floor(random() * 3) + Math.min(2, depth) + (wealth === 3 ? 1 : 0));
  const picked: typeof found = [];
  for (const each of found) {
    if (picked.length >= want) break;
    if (picked.some((other) => Math.hypot(other.x - each.x, other.y - each.y) < 3)) continue;
    picked.push(each);
  }
  if (!picked.length) return {};
  const rarity = (kind: FindKind): WorldLootRarity => {
    const rule = HOLDS[kind], roll = random(), lift = depth * 0.04 + (wealth - 2) * 0.05;
    return roll < rule.rare + lift * 0.5 ? (random() < 0.15 + lift ? "epic" : "rare") : roll < rule.rare + rule.uncommon + lift ? "uncommon" : "common";
  };
  const placed = new Set<string>();
  const chests: ChestWords[] = picked.map((each, i) => {
    const rule = HOLDS[each.kind];
    const n = input.items === false ? 0 : rule.items[0] + Math.floor(random() * (rule.items[1] - rule.items[0] + 1));
    const holds = new Map<string, number>();
    for (let k = 0; k < n; k++) {
      // the same thing in every box reads as a bug: a few tries for one not found on this floor yet
      let item = worldLootPick(input.loot, rarity(each.kind), random);
      for (let tries = 0; tries < 4 && placed.has(item); tries++) item = worldLootPick(input.loot, rarity(each.kind), random);
      placed.add(item);
      holds.set(item, (holds.get(item) ?? 0) + 1);
    }
    const [lo, hi] = rule.coin;
    const coins = hi > 0 ? Math.round((lo + random() * (hi - lo)) * (1 + depth * 0.5) * (wealth / 2)) : 0;
    const locked = (each.kind === "strong" && random() < 0.45) || (each.kind === "desk" && random() < 0.2);
    const trapped = input.traps && each.kind === "strong" && random() < 0.2 + depth * 0.05;
    return {
      id: `c${i + 1}`,
      x: each.x,
      y: each.y,
      name: plain(each.word),
      ...(holds.size ? { holds: [...holds].map(([item, count]) => ({ item, count })) } : {}),
      ...(coins > 0 && input.coin ? { money: `${coins} ${input.coin}` } : {}),
      ...(locked ? { locked: true as const, dc: WORLD_MAP_DC - 2 + depth + (each.kind === "strong" ? 2 : 0) } : {}),
      ...(trapped ? { trap: { what: trapWords(map, random()), dc: WORLD_MAP_DC - 1 + depth } } : {}),
    };
  });
  // Half the locks have their key in another thing on the floor, one that is not itself locked.
  for (const chest of chests) {
    if (!chest.locked || random() < 0.5) continue;
    const holder = chests.filter((other) => other !== chest && !other.locked);
    const into = holder[Math.floor(random() * holder.length)];
    if (!into) continue;
    const same = chests.filter((other) => other.key && other.name === chest.name).length;
    const nth = (["second", "third", "fourth"] as const)[same - 1] ?? "other";
    chest.key = title(same ? `${nth} ${chest.name} key` : `${chest.name} key`).slice(0, 80);
    into.holds = [...(into.holds ?? []), { item: chest.key, count: 1 }];
  }
  const kept = gameDungeonThings({ chests }, madeDungeonState(input.metadata, madeDungeonKey(map))).chests ?? [];
  return kept.length ? { chests: kept } : {};
}
