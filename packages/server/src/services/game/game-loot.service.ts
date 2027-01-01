// What a won fight drops, in every Game Mode game (#6758, #6894).
//
// One rule decides where it comes from. A ruleset that declares loot tables drops its own items: each
// defeated bestiary creature rolls the table it names. Otherwise, while the game's native items are on
// (no ruleset, or one that leaves them on), Game Mode's own tables drop their items, more and rarer on
// a harder game. A ruleset that turns its native items off and declares no tables drops nothing.
//
// Planned before the chat's queue is held, then added inside the caller's transaction, so a fight's
// last step and what it drops are written together, or neither is.

import {
  applyGameInventoryOps,
  marinaraGameItemPlace,
  marinaraVictoryLoot,
  readMarinaraCardProgression,
  type MarinaraFighter,
  gameWorldFromMetadata,
  gameWorldKitFromMetadata,
  worldLootWords,
  normalizeCharacterLookupName,
  rollRulesetLootTable,
  rulesetCombatRoller,
  type RulesetDefinition,
  type RulesetItemBook,
  type GameInventoryItemRules,
  type GameInventoryJournalEntry,
  type GameInventoryOp,
  type GameInventoryStack,
} from "@marinara-engine/shared";
import { normalizeGameDifficulty } from "@marinara-engine/shared";
import type { DB } from "../../db/connection.js";
import { rollDieSecurely } from "./dice-rng.js";
import { generateCombatLoot } from "./loot.service.js";
import {
  commitGameInventoryChange,
  gameRulesetTurnsNativeItemsOff,
  loadGameInventoryItemBook,
} from "./game-inventory.service.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { loadGameRulesetSheetContext } from "./ruleset-sheet-turn.service.js";
import {
  activeGamePartyCards,
  normalizeGameInventoryStacks,
  worldRecipeNotes,
  worldRecipes,
  worldRecipesResearched,
  worldRecipesUnfound,
} from "@marinara-engine/shared";
import { dungeonSiteHere, gameDungeonFightFromMetadata } from "./dungeon-spawns.service.js";
import { loadGameWorld } from "./game-world.service.js";

/** What dropped, as the recap and the journal say it: how many of each went into the bags, and how
 *  many nobody could carry. */
export interface GameLootDrop {
  name: string;
  quantity: number;
  left?: number;
}

/** The adds a win makes, worked out and rolled, and the rules a ruleset's items are placed by. */
export interface GameLootPlan {
  ops: Array<Extract<GameInventoryOp, { op: "add" }>>;
  rules?: GameInventoryItemRules;
}

/**
 * The loot of one won fight. `tables` are the loot tables of the defeated opponents that carry one
 * (a ruleset fight's bestiary creatures), each with the attacks it had; `defeated` is how many opponents fell, which the native tables
 * count by; `difficulty` is the game's; `carried` is what the defeated still had on them (1.795), each by
 * its item reference, which drops as it is. Null when nothing drops.
 */
export async function planGameVictoryLoot(
  db: DB,
  chatId: string,
  fight: {
    tables: ReadonlyArray<{ table: string; blows: readonly string[] }>;
    defeated: number;
    difficulty: string;
    carried?: ReadonlyArray<{ ref: string; name: string; count: number }>;
  },
  roll: (sides: number) => number,
  random: () => number = Math.random,
): Promise<GameLootPlan | null> {
  const context = await loadGameRulesetSheetContext(db, chatId);
  if (context?.definition.items?.lootTables?.length || (context && fight.carried?.length)) {
    const book = await loadGameInventoryItemBook(db, { chatId }, "player");
    if (!book) return null;
    // Into the shared view, the player's own bag asked first: the card named for who the chat plays
    // as, or the first card, is the player's.
    const key = normalizeCharacterLookupName;
    const player =
      (context.playerName ? context.cards.find((card) => key(card.name) === key(context.playerName!)) : undefined) ??
      context.cards[0];
    const among = ["", ...context.cards.filter((card) => card !== player).map((card) => card.name)];
    const counts = new Map<string, { name: string; count: number }>();
    for (const { table, blows } of fight.tables) {
      for (const drop of rollRulesetLootTable(context.definition, book, table, roll, blows) ?? []) {
        const before = counts.get(drop.item)?.count ?? 0;
        counts.set(drop.item, { name: drop.name, count: before + drop.count });
      }
    }
    for (const had of fight.carried ?? []) {
      const before = counts.get(had.ref)?.count ?? 0;
      counts.set(had.ref, { name: counts.get(had.ref)?.name ?? had.name, count: before + had.count });
    }
    const ops = [...counts].map(([item, drop]) => ({
      op: "add" as const,
      name: drop.name,
      item,
      count: drop.count,
      among,
      log: true,
    }));
    return ops.length > 0 ? { ops, rules: book } : null;
  }
  if (fight.defeated < 1) return null;
  const chat = await createChatsStorage(db).getById(chatId);
  const metadata = readMetadata(chat?.metadata);
  if (await gameRulesetTurnsNativeItemsOff(db, metadata)) return null;
  // In the setting's own words: the game's kit, else its genre's starter kit, else words
  // that belong to no setting.
  const setup = metadata.gameSetupConfig as { genre?: unknown } | undefined;
  const loot = worldLootWords(
    gameWorldKitFromMetadata(metadata),
    typeof setup?.genre === "string" ? setup.genre : undefined,
  );
  const ops = generateCombatLoot(fight.defeated, fight.difficulty, random, loot).map((drop) => ({
    op: "add" as const,
    name: drop.item.name,
    count: drop.quantity,
    // Native items weigh nothing, so they go to the player's bag, as every weightless item does.
    holder: "",
    log: true,
  }));
  const recipe = await dungeonRecipeDrop(db, chatId, metadata, random);
  if (recipe) ops.push({ op: "add" as const, name: recipe, count: 1, holder: "", log: true });
  return ops.length > 0 ? { ops } : null;
}

/**
 * The loot of a won Classic Marinara fight (marinara-items.ts tables): each beaten foe's drops by its
 * rank, bestiary family and tier, named in the game's setting, and gold in the game's own coins. Into
 * the player's bag, as native loot goes. Null when nothing drops.
 */
export async function planMarinaraVictoryLoot(
  db: DB,
  chatId: string,
  fighters: readonly MarinaraFighter[],
  seed: string,
  away?: {
    left?: readonly MarinaraFighter[];
    fled?: readonly string[];
    stealOnly?: boolean;
    creatures?: readonly string[];
  },
): Promise<GameLootPlan | null> {
  const chat = await createChatsStorage(db).getById(chatId);
  const metadata = readMetadata(chat?.metadata);
  const book = await loadGameInventoryItemBook(db, { metadata }, "player");
  const cards = activeGamePartyCards(metadata);
  const loot = marinaraVictoryLoot({
    fighters,
    ...(away?.left?.length ? { left: away.left } : {}),
    ...(away?.fled?.length ? { fled: away.fled } : {}),
    ...(away?.stealOnly ? { stealOnly: true } : {}),
    ...(away?.creatures?.length ? { creatures: away.creatures } : {}),
    worldPrices: !!gameWorldFromMetadata(metadata),
    place: marinaraGameItemPlace(metadata),
    seed,
    // The game's money, coin by coin, when it has some.
    coins: (book?.coins ?? []).flatMap((coin) =>
      coin.coin ? [{ item: coin.item, name: coin.coin.one ?? coin.name, value: coin.coin.value }] : [],
    ),
    equipment: cards.map(
      (card) => readMarinaraCardProgression((card as { marinara?: unknown } | null)?.marinara)?.equipment,
    ),
  });
  const ops = loot.lines.map((line) => ({
    op: "add" as const,
    name: line.name,
    ...(line.item ? { item: line.item } : {}),
    count: line.count,
    holder: "",
    log: true,
  }));
  const recipe = away?.stealOnly ? null : await dungeonRecipeDrop(db, chatId, metadata, seededRandom(seed));
  if (recipe) ops.push({ op: "add" as const, name: recipe, count: 1, holder: "", log: true });
  return ops.length > 0 ? { ops, ...(book ? { rules: book } : {}) } : null;
}

/** The share of fights won in a ruin's other rooms that leave notes for a recipe behind (the owner 2027-01-01: recipes
 *  are found as drops in dungeons); its heart always does. */
export const DUNGEON_RECIPE_ODDS = 0.2;

/** A written recipe a won fight in a ruin leaves (market.ts, recipes to find): always from whoever holds its heart, now
 *  and then from the foes of its other rooms. One the party has neither researched nor carries; the ones no shop sells
 *  first. `random` gives 0 to 1. */
async function dungeonRecipeDrop(
  db: DB,
  chatId: string,
  metadata: Record<string, unknown>,
  random: () => number,
): Promise<string | null> {
  const fight = gameDungeonFightFromMetadata(metadata);
  if (!fight) return null;
  const setup = metadata.gameSetupConfig as Record<string, unknown> | undefined;
  const here = dungeonSiteHere({ meta: metadata, setup, world: null });
  if (here?.key !== fight.key) return null;
  const heart = here.areas.find((each) => each.area === fight.area)?.role === "heart";
  if (!heart && random() >= DUNGEON_RECIPE_ODDS) return null;
  // a ruleset's own recipes are open to all, as the Game Master is told (run-generation)
  if (metadata.gameRuleset != null) return null;
  const world = await loadGameWorld(db, chatId, metadata);
  if (!world) return null;
  const recipes = worldRecipes(world);
  const carried = normalizeGameInventoryStacks(metadata.gameInventory).map((stack) => stack.name);
  // a ruin hides the recipes no shop sells; once those are all found, one a shop might
  const left = worldRecipesUnfound(recipes, carried, worldRecipesResearched(metadata));
  const hidden = left.filter((recipe) => recipe.source === "ruin");
  const unknown = hidden.length ? hidden : left;
  return unknown.length ? worldRecipeNotes(unknown[Math.floor(random() * unknown.length)]!) : null;
}

/** A roll from 0 to 1 that is the same for the same seed each time it is asked, for loot worked out twice. */
function seededRandom(seed: string): () => number {
  let h = [...seed].reduce((sum, letter) => (sum * 31 + letter.charCodeAt(0)) >>> 0, 7);
  return () => {
    h = (Math.imul(h ^ (h >>> 15), 2246822519) + 0x9e3779b9) >>> 0;
    return (h >>> 8) / 16777216;
  };
}

/** The plan added to the stacks, for `applyGameInventoryChangeHeld`: what went in and what was left. */
export function addGameLoot(
  stacks: GameInventoryStack[],
  plan: GameLootPlan,
): { stacks: GameInventoryStack[]; journal: GameInventoryJournalEntry[]; dropped: GameLootDrop[] } {
  const outcome = applyGameInventoryOps(stacks, plan.ops, undefined, plan.rules);
  const dropped = plan.ops.flatMap((op, index): GameLootDrop[] => {
    const result = outcome.results[index];
    const added = result?.ok ? (result.count ?? 0) : 0;
    const left = result?.ok ? (result.left ?? 0) : op.count;
    if (added + left === 0) return [];
    return [{ name: op.name, quantity: added, ...(left > 0 ? { left } : {}) }];
  });
  return { stacks: outcome.stacks, journal: outcome.journal, dropped };
}

/**
 * The Game Master's `[loot:]`, rolled with dice from `seed`, so a reply's answers are worked out twice
 * (before and after it is saved) with the same drops. Undefined when the ruleset has no loot tables,
 * and a loot tag is then refused.
 */
export function gameLootTagRoller(
  definition: RulesetDefinition | undefined,
  book: RulesetItemBook | undefined,
  seed: number,
): ((table: string) => ReturnType<typeof rollRulesetLootTable>) | undefined {
  if (!definition?.items?.lootTables?.length || !book) return undefined;
  // Kept apart from the dice a use and a rest roll with the same seed, and each table's from the others', so what a
  // table gives first is the same whatever else a reply rolls before it.
  const rolls = new Map(
    definition.items.lootTables.map((table, index) => [
      table.id,
      rulesetCombatRoller((seed + index * 7_919) % (2 ** 31 - 1), 20_000),
    ]),
  );
  return (table) => {
    const roll = rolls.get(table);
    return roll ? rollRulesetLootTable(definition, book, table, roll) : null;
  };
}

/**
 * What each table gives the first time this turn's reply rolls it, for the Game Master to tell as it is: a reply wrote
 * [loot:] and told a find of its own beside it, so a potion the story never gave went into the bag and the silver it
 * told never came (Sonnet D&D playtest, 2026-12-27). Undefined when there is nothing to roll.
 */
export function gameLootAheadText(
  definition: RulesetDefinition | undefined,
  book: RulesetItemBook | undefined,
  seed: number,
): string | undefined {
  const roll = gameLootTagRoller(definition, book, seed);
  if (!roll) return undefined;
  const tables = definition!.items!.lootTables!.map((table) => {
    const drops = roll(table.id) ?? [];
    return `- ${table.id}: ${drops.map((drop) => (drop.count > 1 ? `${drop.count} ${drop.name}` : drop.name)).join(", ") || "nothing"}`;
  });
  return [
    `LOOT ALREADY ROLLED (what [loot:] puts in the bags the first time you write each table in this reply. When you write the tag, narrate exactly these things as what the characters find, and no other items or coins. When you don't write it, never mention them):`,
    ...tables,
  ].join("\n");
}

/** How many fights the chat remembers having dropped loot for, so a win reported twice drops once. */
const LOOTED_FIGHTS_KEPT = 20;

/**
 * The loot of a won fight the director did not run (Classic or Tactical, played on the screen alone),
 * known by the message that started it: dropped once, however often the win is reported. Such a fight
 * has no bestiary creatures, so only the native tables drop anything.
 */
export async function lootGameFight(
  db: DB,
  chatId: string,
  fight: string,
  defeated: number,
  roll: (sides: number) => number = rollDieSecurely,
  random: () => number = Math.random,
): Promise<{ loot: GameLootDrop[]; inventory: GameInventoryStack[]; playerStats?: unknown } | null> {
  const chat = await createChatsStorage(db).getById(chatId);
  if (!chat) return null;
  const setup = readMetadata(chat.metadata).gameSetupConfig as Record<string, unknown> | undefined;
  const plan = await planGameVictoryLoot(
    db,
    chatId,
    { tables: [], defeated, difficulty: normalizeGameDifficulty(setup?.difficulty) },
    roll,
    random,
  );
  const committed = await commitGameInventoryChange(db, chatId, (stacks, metadata) => {
    const looted = Array.isArray(metadata.gameLootedFights)
      ? metadata.gameLootedFights.filter((each): each is string => typeof each === "string")
      : [];
    if (looted.includes(fight)) return { stacks, journal: [], value: [] as GameLootDrop[] };
    const added = plan ? addGameLoot(stacks, plan) : { stacks, journal: [], dropped: [] };
    return {
      stacks: added.stacks,
      journal: added.journal,
      value: added.dropped,
      metadata: { gameLootedFights: [...looted, fight].slice(-LOOTED_FIGHTS_KEPT) },
    };
  });
  if (!committed) return null;
  return {
    loot: committed.value,
    inventory: committed.stacks,
    ...(committed.playerStats ? { playerStats: committed.playerStats } : {}),
  };
}

function readMetadata(raw: unknown): Record<string, unknown> {
  if (typeof raw === "string") {
    try {
      const parsed = JSON.parse(raw) as unknown;
      return parsed && typeof parsed === "object" ? (parsed as Record<string, unknown>) : {};
    } catch {
      return {};
    }
  }
  return raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
}
