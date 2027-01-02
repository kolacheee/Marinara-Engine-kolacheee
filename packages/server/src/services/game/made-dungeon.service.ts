// The doors, traps and chests a maker put on a map drawn by hand (Capability API 1.889), in a game: the map of a place
// with what became of them on earlier visits, opening one, and what a reply's tags ask of them.
import {
  applyGameInventoryOps,
  applyGameInventoryTags,
  dungeonFinds,
  dungeonLore,
  dungeonSetForHandMap,
  gameDungeonBeside,
  gameDungeonMapFromMetadata,
  gameDungeonMapFromPlaceMap,
  gameDungeonMapSchema,
  gameDungeonThing,
  gameDungeonUseLine,
  gameDungeonWalkFromMetadata,
  gameInventoryNameStem,
  gameStoryFromMetadata,
  gameWorldKitFromMetadata,
  madeDungeonPatch,
  madeDungeonState,
  madeDungeonStateWithTag,
  madeDungeonWithTag,
  openGameDungeonThing,
  placeMapWithResidents,
  readMadeDungeonTags,
  rollDieSecurely,
  worldCast,
  worldLootWords,
  worldKitArtFamily,
  worldPlaceByName,
  worldPlaceMap,
  type DungeonSet,
  type GameDungeonMap,
  type GameDungeonUse,
  type GameDungeonWalk,
  type GameInventoryRulesetItem,
  type GameWorld,
} from "@marinara-engine/shared";
import type { DB } from "../../db/connection.js";
import { trapHarm } from "./game-traps.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { parseMeta } from "./game-chat-records.js";
import { gameHomeGatherCoins, gameHomeMoney } from "./game-homes.service.js";
import { commitGameInventoryChange, gameRulesetTurnsNativeItemsOff, loadGameInventoryItemBook } from "./game-inventory.service.js";
import { gameTrapSkills } from "./dungeon-spawns.service.js";
import { resolveChatSkillCheck, SkillCheckUntrainedError } from "./skill-check-resolution.service.js";
import { GameRouteRefusal } from "./game-request-results.js";
import { gameCompanionNames } from "./game-loyalty.service.js";
import { gameRepliesBefore } from "./game-market.service.js";
import { loadGameWorld } from "./game-world.service.js";
import { partyHeld } from "./party-held.service.js";
import { storyAhead } from "./story-ahead.service.js";

/** A place's hand-made map as the party finds it now, or null when it has none the game can keep. */
export function madeDungeonMap(
  world: GameWorld,
  metadata: Record<string, unknown>,
  placeId: string,
  at?: { name?: string; set?: DungeonSet; key?: string },
): GameDungeonMap | null {
  const drawn = worldPlaceMap(world, placeId);
  if (!drawn) return null;
  const travelling = new Set(gameCompanionNames(metadata).map((name) => name.toLowerCase()));
  const residents = (world.edits?.addedPeople ?? []).filter(
    (person) => person.at === placeId && !travelling.has(person.name.trim().toLowerCase()),
  );
  const hand = placeMapWithResidents(
    drawn,
    residents.map((person) => person.id),
  );
  const place = world.world.places.find((each) => each.id === placeId);
  const name = at?.name ?? place?.name ?? placeId;
  const family = worldKitArtFamily(gameWorldKitFromMetadata(metadata) ?? undefined);
  const key = at?.key ?? placeId;
  const kept = gameDungeonMapSchema.safeParse(
    gameDungeonMapFromPlaceMap(
      hand,
      name,
      at?.set ?? dungeonSetForHandMap({ name, tags: place?.tags }, family),
      crypto.randomUUID(),
      key,
      (person) => worldCast(world, person.replace(/-e?\d+$/u, "")).find((each) => each.id === person)?.name,
      madeDungeonState(metadata, key),
    ),
  );
  return kept.success ? kept.data : null;
}

/** The skills a lock is picked or forced with, the first the party's rules know. */
const DUNGEON_PICK_SKILLS = ["Sleight of Hand", "Thievery", "Lockpicking", "Security", "Dexterity"];
const DUNGEON_FORCE_SKILLS = ["Athletics", "Might", "Strength"];

/** What a game fills the chests, desks and crates of a generated floor with (dungeon-finds.ts): its setting's loot,
 *  its smallest coin, and traps in lids where its rules can find them. Read before a map is made; `withFinds` then adds
 *  them to each new floor. */
export async function dungeonFindsFor(db: DB, chatId: string, metadata: Record<string, unknown>) {
  const [book, off, traps, world] = await Promise.all([
    loadGameInventoryItemBook(db, { chatId }, "game-master"),
    gameRulesetTurnsNativeItemsOff(db, metadata),
    gameTrapSkills(metadata),
    loadGameWorld(db, chatId, metadata).catch(() => null),
  ]);
  const setup = metadata.gameSetupConfig as { genre?: unknown } | undefined;
  const kit = gameWorldKitFromMetadata(metadata);
  const loot = worldLootWords(kit, typeof setup?.genre === "string" ? setup.genre : undefined);
  const smallest = [...(book?.coins ?? [])].sort((a, b) => (a.coin?.value ?? 1) - (b.coin?.value ?? 1))[0];
  const coin =
    (smallest ? (smallest.coin?.one ?? smallest.name) : undefined) ??
    [...(kit?.money?.units ?? [])].sort((a, b) => a.value - b.value)[0]?.label;
  return (map: GameDungeonMap, fresh: Record<string, unknown>): GameDungeonMap => ({
    ...map,
    // the sub-setting's condition (ivy in a zombie city, frost in a nuclear winter), drawn and told on every floor
    ...(kit?.variant && !map.hand ? { variant: kit.variant } : {}),
    // A ruleset that keeps the Engine's own items out has none of these names in its book: its finds are coin only.
    ...dungeonFinds(map, { loot, coin, traps: traps.length > 0, items: !off, metadata: fresh, lore: loreFor(map, fresh) }),
  });
  // Written finds from the world's history go on the first floor of a place only, so a deep site does not repeat them.
  function loreFor(map: GameDungeonMap, fresh: Record<string, unknown>) {
    if (!world || !map.place || map.hand || (map.site ? map.site.level > 0 : (map.floor ?? 1) > 1)) return undefined;
    const discovered = Array.isArray(fresh.gameDiscovered) ? (fresh.gameDiscovered as string[]) : [];
    return dungeonLore(world, map.place, discovered, map.period);
  }
}

/** The map drawn by hand of the place the Game Master names, for `[map:]`. */
export function madeDungeonNamed(
  world: GameWorld,
  metadata: Record<string, unknown>,
  name: string,
): GameDungeonMap | null {
  const place = worldPlaceByName(world.world, name);
  return place ? madeDungeonMap(world, metadata, place.id) : null;
}

/** Money a maker wrote as a bare number is so many of the world's own everyday coin (Sonnet builder playtest,
 *  2026-12-31: "40" in a chest became an item named "40"). */
function coinsWritten(written: string, money: Awaited<ReturnType<typeof gameHomeMoney>>): string {
  if (!/^\s*\d+\s*$/u.test(written)) return written;
  const coins = (money?.family ?? []).filter((coin) => !coin.rare);
  const coin = coins[Math.floor(coins.length / 2)];
  return coin ? `${written.trim()} ${coin.name}` : written;
}

/** The ruleset's item a maker's words name, unless it is a plain thing under a name of their own: the "Rime Lantern" a
 *  quest is about was in the bag as "Lantern" (Sonnet builder playtest, 2027-01-02). */
export function writtenItem(found: GameInventoryRulesetItem | undefined, written: string) {
  if (!found || gameInventoryNameStem(found.name) === gameInventoryNameStem(written)) return found;
  const does = found.slots || found.charges || found.toggle || found.binds || found.stack || DOES.test(written);
  return does ? found : undefined;
}
const DOES =
  /\b(?:potions?|elixirs?|draughts?|scrolls?|salves?|ointments?|antidotes?|tonics?|bandages?|medicines?|medkits?|kits?|rations?|arrows?|bolts?|bullets?|cartridges?|shells?|ammo|ammunition|bombs?|grenades?|oil|coins?)\b/iu;

/** What the story gives with its next reply, by name: a finished step's reward is the party's already, so its key opens
 *  (Sonnet builder playtest, 2027-01-01: the cook's key did nothing until one more message was sent). */
async function storyGifts(db: DB, chatId: string): Promise<string[]> {
  const chat = await createChatsStorage(db).getById(chatId);
  const meta = parseMeta(chat?.metadata);
  const world = meta.gameStory ? await loadGameWorld(db, chatId, meta) : null;
  const story = gameStoryFromMetadata(meta, world);
  if (!world || !story) return [];
  const ahead = await storyAhead(db, chatId, meta, world, story, await gameRepliesBefore(db, chatId));
  return [...(ahead?.prepend ?? "").matchAll(/\[inventory: action="add" item="([^"]+)"/gu)].map((gift) => gift[1]!);
}

/** The party opens a door or a chest of the map it is on. `forced` is the story's or the Game Master's say, whatever the
 *  lock and wherever on the map the party stands. */
/** A hand-made map, or a generated one given doors or containers when the party went in. */
const hasMadeThings = (map: GameDungeonMap) => !!(map.hand || map.chests?.length || map.doors?.length);

export async function useMadeDungeonThing(
  db: DB,
  chatId: string,
  body: { map?: string; thing: string; how?: "pick" | "force"; who?: string },
  forced = false,
) {
  if (!forced) {
    const held = await partyHeld(db, chatId);
    if (held) return held;
  }
  // Picking a lock or forcing it is a check by the game's own rules, rolled here: the story only hears what came of it.
  let picked: string | undefined;
  if (body.how && !forced) {
    const chat = await createChatsStorage(db).getById(chatId);
    const map = gameDungeonMapFromMetadata(parseMeta(chat?.metadata));
    const thing = map && gameDungeonThing(map, body.thing);
    const lock = thing && (thing.door ?? thing.chest);
    if (!map || (body.map && body.map !== map.id) || !lock) return new GameRouteRefusal(409, { error: "There is nothing like that here." });
    const locked = thing.door ? !thing.door.open : Boolean(thing.chest?.locked);
    if (locked) {
      if (!gameDungeonBeside(map, lock)) return new GameRouteRefusal(409, { error: "The party is not beside it." });
      const skills = body.how === "pick" ? DUNGEON_PICK_SKILLS : DUNGEON_FORCE_SKILLS;
      let check: Awaited<ReturnType<typeof resolveChatSkillCheck>> | null = null;
      for (const skill of skills) {
        try {
          check = await resolveChatSkillCheck(db, chatId, { skill, dc: lock.dc, ...(body.who ? { who: body.who } : {}) });
          break;
        } catch (error) {
          if (!(error instanceof SkillCheckUntrainedError)) throw error;
        }
      }
      if (!check) return { opened: false, why: "untrained" as const, name: lock.name };
      const roll = { skill: check.skill, total: check.total, dc: check.dc };
      if (!check.success) return { opened: false, why: "failed" as const, name: lock.name, check: roll };
      picked = `${body.how === "pick" ? "picked the lock" : "forced it"} (${check.skill} ${check.total} against DC ${check.dc})`;
    }
  }
  const [book, money, gifts] = await Promise.all([
    loadGameInventoryItemBook(db, { chatId }, "game-master"),
    gameHomeMoney(db, chatId),
    forced ? [] : storyGifts(db, chatId),
  ]);
  let refused: string | null = null;
  let did: GameDungeonUse | null = null;
  let now: { map: GameDungeonMap; walk: GameDungeonWalk } | null = null;
  let read: { title: string; text: string; place?: string } | null = null;
  const committed = await commitGameInventoryChange(db, chatId, (stacks, fresh) => {
    const same = { stacks, journal: [], value: null };
    const map = gameDungeonMapFromMetadata(fresh);
    const thing = map && gameDungeonThing(map, body.thing);
    if (!map || (body.map && body.map !== map.id) || !thing) {
      refused = "There is nothing like that here.";
      return same;
    }
    if (!forced && !gameDungeonBeside(map, thing.door ?? thing.chest)) {
      refused = "The party is not beside it.";
      return same;
    }
    const stem = (name: string) => gameInventoryNameStem(book?.itemOf(name)?.name ?? name);
    const use = openGameDungeonThing(
      map,
      body.thing,
      (key) =>
        stacks.some((stack) => stem(stack.name) === stem(key) || (stack.item && stack.item === key)) ||
        gifts.some((gift) => stem(gift) === stem(key)),
      forced || Boolean(picked),
    );
    did = use;
    if (!use?.ok || use.map === map) return same;
    // A letter or map inside is read on the spot: a site it shows is one the party now knows of.
    const lore = use.holds && thing.chest?.lore ? thing.chest.lore : undefined;
    read = lore ?? null;
    const harm = use.trap ? trapHarm(fresh, use.trap) : null;
    if (harm) use.trap!.said = harm.said;
    let bag = stacks;
    const journal: ReturnType<typeof applyGameInventoryOps>["journal"] = [];
    const left: string[] = [];
    const add = (written: string, count: number) => {
      const item = book?.itemOf(written) ?? writtenItem(book?.itemNamed(written), written);
      // (added by the maker's own name, which the ruleset must not read as its plain item again)
      const rules = item || !book ? book : { ...book, itemNamed: () => undefined };
      const outcome = applyGameInventoryOps(
        bag,
        [{ op: "add", name: item?.name ?? written, ...(item ? { item: item.item } : {}), count, log: true }],
        undefined,
        rules,
        rollDieSecurely,
      );
      bag = outcome.stacks;
      journal.push(...outcome.journal);
      const [result] = outcome.results;
      if (!result?.ok) left.push(count > 1 ? `${count} ${written}` : written);
    };
    for (const each of use.holds ?? []) add(each.item, each.count);
    if (use.money) {
      use.money = coinsWritten(use.money, money);
      // As a story pays it: by the game's own coins, or as a thing by that name where it has none.
      const paid = applyGameInventoryTags(
        `[inventory: action="earn" amount="${use.money}"]`,
        bag,
        { members: [] },
        undefined,
        book,
      );
      if (paid.stacks !== bag && paid.journal.length) {
        bag = money ? gameHomeGatherCoins(paid.stacks, money) : paid.stacks;
        journal.push(...paid.journal);
      } else {
        const [, count, coin] = /^\s*(\d{1,3})\s+(\S.*)$/u.exec(use.money) ?? [];
        add(coin ?? use.money, Number(count ?? 1));
      }
    }
    const pending = gameDungeonWalkFromMetadata(fresh);
    const before = pending?.map === map.id ? pending : undefined;
    // An opened door is only told when it took a key: the Game Master's own opening it told itself.
    const line =
      use.holds || !forced
        ? `${gameDungeonUseLine(use)}${picked ? ` They ${picked}.` : ""}${left.length ? ` They could not carry ${left.join(", ")}, which is left lying there.` : ""}${lore ? ` They read the ${lore.title.charAt(0).toLowerCase()}${lore.title.slice(1)}. ${lore.text}` : ""}`
        : undefined;
    const known = (fresh.gameDiscovered as string[] | undefined) ?? [];
    const walk: GameDungeonWalk = {
      ...(before ?? { map: map.id, from: map.at, to: map.at, minutes: 0, cells: 0 }),
      id: crypto.randomUUID(),
      ...(map.place ? { place: map.place } : {}),
      opened: [...(before?.opened ?? []), body.thing].slice(-60),
      ...(line || before?.did ? { did: [...(before?.did ?? []), ...(line ? [line] : [])].slice(-60) } : {}),
    };
    now = { map: use.map, walk };
    return {
      stacks: bag,
      journal,
      value: null,
      metadata: {
        gameDungeonMap: use.map,
        gameDungeonWalk: walk,
        ...madeDungeonPatch(fresh, use.map, map),
        ...(harm?.cards ? { gameCharacterCards: harm.cards } : {}),
        ...(lore?.place && !known.includes(lore.place) ? { gameDiscovered: [...known, lore.place].slice(-400) } : {}),
      },
    };
  });
  if (!committed) return new GameRouteRefusal(404, { error: "Chat not found" });
  if (refused) return new GameRouteRefusal(409, { error: refused });
  const use = did as GameDungeonUse | null;
  const after = now as { map: GameDungeonMap; walk: GameDungeonWalk } | null;
  return {
    opened: Boolean(use?.ok),
    ...(use && !use.ok ? { why: use.why } : {}),
    name: use?.name ?? "",
    ...(use?.ok && use.key ? { key: use.key } : {}),
    ...(use?.ok && use.holds ? { holds: use.holds, ...(use.money ? { money: use.money } : {}) } : {}),
    ...(use?.ok && use.trap ? { trap: use.trap } : {}),
    ...(read ? { lore: read as { title: string; text: string; place?: string } } : {}),
    ...(after ? after : {}),
  };
}

/** Lays a reply's tags for doors, traps and chests on the map the party is on, or on what the game keeps of another. */
export async function applyMadeDungeonTags(
  db: DB,
  chatId: string,
  reply: string,
  world: GameWorld | null,
): Promise<void> {
  for (const tag of readMadeDungeonTags(reply)) {
    const chat = await createChatsStorage(db).getById(chatId);
    const here = chat && gameDungeonMapFromMetadata(parseMeta(chat.metadata));
    const place = tag.place
      ? (world?.world.places.find((each) => each.id === tag.place)?.id ??
        (world ? worldPlaceByName(world.world, tag.place)?.id : undefined))
      : here?.place;
    if (!place || (tag.place && !world)) continue;
    const thing = here && hasMadeThings(here) && here.place === place ? gameDungeonThing(here, tag.id) : null;
    // One the reply itself opens gives what it holds and counts as opened by the party; the story's own, with its
    // place named, only undoes the lock.
    if (thing && !tag.place && (tag.does === "open" || (tag.does === "unlock" && thing.door))) {
      await useMadeDungeonThing(db, chatId, { thing: tag.id }, true);
      continue;
    }
    await createChatsStorage(db).patchMetadata(
      chatId,
      (stored) => {
        const map = gameDungeonMapFromMetadata(stored);
        if (map && hasMadeThings(map) && map.place === place) {
          const next = madeDungeonWithTag(map, tag.does === "open" ? { ...tag, does: "unlock" } : tag);
          return { gameDungeonMap: next, ...madeDungeonPatch(stored, next, map) };
        }
        return world && worldPlaceMap(world, place) ? madeDungeonStateWithTag(stored, place, tag) : {};
      },
      { touchUpdatedAt: false },
    );
  }
}
