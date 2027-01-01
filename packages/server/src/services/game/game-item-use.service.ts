// The player's Use button on one of a ruleset's items, outside a fight. What the item does to its
// user lands on their sheet with the Engine's dice, the item is spent, and both are written together:
// the bag in the chat's metadata and the sheet on the game-state row the player sees, inside the
// chat's metadata queue and one transaction, so a use either changes both or changes neither.
import {
  activeGamePartyCards,
  applyRulesetSheetOp,
  readRulesetLive,
  defaultRulesetSheetBuild,
  normalizeCharacterLookupName,
  normalizeGameInventoryStacks,
  rechargeRulesetItems,
  rollRulesetItemGate,
  rulesetCombatRoller,
  rulesetItemUseLine,
  rulesetSheetDead,
  rulesetSheetItems,
  settleRulesetSheetDying,
  revealGameInventoryFake,
  useRulesetItemOutsideFight,
  type RulesetItemRecharge,
  type GameInventoryItemUser,
  type GameInventoryStack,
  type RulesetItemBook,
  type RulesetItemUseOutcome,
  type RulesetItemUseRefusal,
  type RulesetItemUseSaid,
  type RulesetLiveStates,
  type RulesetSheetOp,
  applyRulesetRestRecoveries,
  marinaraPartyFighter,
  readMarinaraCardProgression,
  readMarinaraVitals,
  starveMarinaraVitals,
  withMarinaraVitals,
  rulesetRestRecoveries,
  type RulesetRestRecovery,
  type RulesetUseRecover,
  setGameInventoryStackQuantity,
  type RulesetMaterialTaken,
  rulesetRestMinutes,
  rulesetRestTooSoon,
  worldIsFood,
} from "@marinara-engine/shared";
import { assertSoloGameSettled, hostsLiveRoom } from "../multiplayer/generation-policy.js";
import type { DB } from "../../db/connection.js";
import { resolveVisibleGameStateAnchor } from "../../routes/generate/generate-route-utils.js";
import { createChatsStorage, withChatMetadataPatchQueue } from "../storage/chats.storage.js";
import { createGameStateStorage, parseStoredRulesetLive } from "../storage/game-state.storage.js";
import { rollDieSecurely } from "./dice-rng.js";
import { gameClockMinutes } from "./time.service.js";
import { applyGameInventoryChangeHeld, loadGameInventoryItemBook } from "./game-inventory.service.js";
import {
  loadGameRulesetSheetContext,
  loadTurnRulesetCatalogs,
  saveGameRulesetAdvancement,
  type GameRulesetSheetContext,
} from "./ruleset-sheet-turn.service.js";
import { parseJsonRecord } from "../../utils/large-json.js";

export type GameItemUseResult =
  | {
      ok: true;
      inventory: GameInventoryStack[];
      rulesetLive: RulesetLiveStates;
      said: RulesetItemUseSaid;
      /** What happened, in one line for the Game Master. */
      line: string;
      /** A fake used was shown for what it truly is first (1.79): its true name. */
      revealed?: string;
      playerStats?: unknown;
    }
  | {
      ok: false;
      status: 404 | 409;
      error: string;
      reason?: RulesetItemUseRefusal | "no-ruleset" | "no-state";
      /** For `slots-full` (1.808): what holds the slots the item needs to be drawn, by name. */
      heldBy?: string[];
    };

/** The card a character plays with, and the bag they carry: the player's own for the player's card
 *  (the one named for who the chat plays as, or the first card), and their own otherwise. */
function cardAndBag(
  context: GameRulesetSheetContext,
  name: string,
): { card: GameRulesetSheetContext["cards"][number]; holder: string | undefined } | null {
  const key = normalizeCharacterLookupName(name);
  const card = context.cards.find((each) => normalizeCharacterLookupName(each.name) === key);
  if (!card) return null;
  const player =
    (context.playerName
      ? context.cards.find(
          (each) => normalizeCharacterLookupName(each.name) === normalizeCharacterLookupName(context.playerName!),
        )
      : undefined) ?? context.cards[0];
  return { card, holder: card === player ? undefined : card.name };
}

/**
 * What the Game Master's rests bring back to the items each resting character carries, on the stacks a
 * turn works from. Dice come from `seed` (kept apart from the uses' own), so the answer worked out
 * before the reply is saved and the one saved agree.
 */
export function gameInventoryRestRecharge(
  context: GameRulesetSheetContext,
  itemOf: RulesetItemBook["itemOf"],
  rests: ReadonlyArray<{ who: string; rest: string }>,
  seed: number,
): (stacks: GameInventoryStack[]) => GameInventoryStack[] {
  return (stacks) => {
    const roll = rulesetCombatRoller(seed, 10_000);
    let current = stacks;
    for (const { who, rest } of rests) {
      const found = cardAndBag(context, who);
      if (!found) continue;
      current = rechargeRulesetItems({
        definition: context.definition,
        itemOf,
        stacks: current,
        holder: found.holder,
        rest,
        roll,
      }).stacks;
    }
    return current;
  };
}

/** The priced materials a turn's casts used up (1.790), taken off the stacks they came out of. */
export function gameInventoryMaterialsTaken(
  materials: ReadonlyArray<RulesetMaterialTaken>,
): (stacks: GameInventoryStack[]) => GameInventoryStack[] {
  return (stacks) => {
    let current = stacks;
    for (const one of materials.flatMap((material) => material.stacks)) {
      const stack = current.find((each) => each.id === one.id);
      if (stack) current = setGameInventoryStackQuantity(current, one.id, Math.max(0, stack.quantity - one.count));
    }
    return current;
  };
}

/** Uses the item on one stack for whoever carries it: the party member the stack names, or the player.
 *  `live` is every character's live state, and the one who used it comes back changed. */
function useForCarrier(
  context: GameRulesetSheetContext,
  itemOf: RulesetItemBook["itemOf"],
  stacks: readonly GameInventoryStack[],
  stackId: string,
  live: RulesetLiveStates,
  roll: (sides: number) => number,
  options: { more?: number; lasts?: number; newId?: () => string; keepsUnhurt?: boolean },
): { outcome: RulesetItemUseOutcome; live: RulesetLiveStates; revealed?: string } {
  const stack = stacks.find((each) => each.id === stackId);
  const holder = stack?.holder;
  const named = (name: string) =>
    context.cards.find((each) => normalizeCharacterLookupName(each.name) === normalizeCharacterLookupName(name));
  // The player's own bag is the player's sheet: the card named for who the chat plays as, or the first
  // card when none is, as the inventory and checks read it.
  const card = holder
    ? named(holder)
    : ((context.playerName ? named(context.playerName) : undefined) ?? context.cards[0]);
  const name = holder ?? card?.name ?? context.playerName ?? "The player";
  const key = normalizeCharacterLookupName(name);
  // A fake used is shown for what it truly is first (1.79), and what it truly does is what happens.
  const revealed = stack?.truly ? (itemOf(stack.truly)?.name ?? stack.truly) : undefined;
  const working = stack?.truly ? revealGameInventoryFake([...stacks], stackId, { itemOf }) : [...stacks];
  const outcome = useRulesetItemOutsideFight({
    definition: context.definition,
    itemOf,
    stacks: working,
    stackId,
    user: { name, build: card?.build ?? defaultRulesetSheetBuild(context.definition), live: live[key] },
    roll,
    ...options,
  });
  if (!outcome.ok && revealed) {
    // What it truly does is nothing the rules work out: it is still found out, and the Game Master
    // tells what it did.
    return {
      outcome: {
        ok: true,
        stacks: working,
        journal: [],
        live: live[key] ?? {},
        said: {
          user: name,
          item: revealed,
          parts: [],
          aimed: `it was really ${revealed}, not what it seemed; the Game Master decides and describes what it does`,
          left: { count: stack!.quantity },
        },
      },
      live,
      revealed,
    };
  }
  if (!outcome.ok) return { outcome, live };
  const next: RulesetLiveStates = { ...live };
  // A character back at their defaults drops out of the store, as the in-game sheet leaves them.
  if (outcome.live && Object.keys(outcome.live).length > 0) next[key] = outcome.live;
  else delete next[key];
  return { outcome, live: next, ...(revealed ? { revealed } : {}) };
}

/**
 * What the Game Master's `[inventory: action="use"]` uses items with, on a working copy of the party's
 * live sheets that starts from `baseLive`. Dice come from `seed`, so a reply's answers are worked out
 * twice (before and after it is saved) with the same rolls.
 */
export function gameInventoryItemUser(
  context: GameRulesetSheetContext,
  itemOf: RulesetItemBook["itemOf"],
  baseLive: RulesetLiveStates,
  seed: number,
): { useItem: GameInventoryItemUser; live: () => RulesetLiveStates; used: () => boolean } {
  let live = baseLive;
  let used = false;
  const roll = rulesetCombatRoller(seed, 0);
  return {
    useItem: (stacks, stackId, newId) => {
      const done = useForCarrier(context, itemOf, stacks, stackId, live, roll, { newId });
      // A meal has no use the rules work out, and told as used it is eaten.
      const meal = stacks.find((each) => each.id === stackId);
      if (!done.outcome.ok && done.outcome.reason === "no-use" && meal && worldIsFood(meal.name))
        return {
          ok: true,
          stacks: setGameInventoryStackQuantity([...stacks], stackId, meal.quantity - 1),
          journal: [{ item: meal.name, action: "used" as const, quantity: 1 }],
          line: `${meal.name}: one eaten, ${meal.quantity - 1} left`,
        };
      if (!done.outcome.ok) return { ok: false, reason: done.outcome.reason };
      live = done.live;
      used = true;
      return {
        ok: true,
        stacks: done.outcome.stacks,
        journal: done.outcome.journal,
        line: rulesetItemUseLine(done.outcome.said),
        ...(done.revealed ? { revealed: done.revealed } : {}),
      };
    },
    live: () => live,
    used: () => used,
  };
}

/**
 * The check one of the ruleset's items asks before it works (`gate`), rolled as a party member uses it
 * in one of the Engine's own Classic or Tactical fights (#6909), which roll none of the ruleset's own
 * dice: for the card of that member's name, with the sheet as the player sees it and the worn items in
 * that member's bag, as the Use button rolls it. Only the player's own unit falls back on the player's
 * card; anybody else without a card rolls on a blank sheet, as a ruleset fight builds them. Null when the
 * item asks no check, or its `unless` holds; otherwise whether it passed, and the fight log's line.
 */
export async function rollGameFightItemGate(
  db: DB,
  chatId: string,
  who: string,
  item: string,
  roll: (sides: number) => number = rollDieSecurely,
): Promise<{ success: boolean; line: string } | null> {
  const context = await loadGameRulesetSheetContext(db, chatId);
  const book = context ? await loadGameInventoryItemBook(db, { chatId }, "player") : undefined;
  const read = book?.itemOf(item);
  if (!context || !book || !read?.entry.item?.use?.gate) return null;
  const named = (name: string) =>
    context.cards.find((each) => normalizeCharacterLookupName(each.name) === normalizeCharacterLookupName(name));
  const player = (context.playerName ? named(context.playerName) : undefined) ?? context.cards[0];
  const own = named(who);
  const isPlayer = own
    ? own === player
    : !!context.playerName && normalizeCharacterLookupName(who) === normalizeCharacterLookupName(context.playerName);
  const card = own ?? (isPlayer ? player : undefined);
  const chats = createChatsStorage(db);
  const chat = await chats.getById(chatId);
  const metadata = parseJsonRecord(chat?.metadata);
  const visibleAnchor = resolveVisibleGameStateAnchor(await chats.listMessages(chatId));
  const row = await createGameStateStorage(db).getForGeneration(chatId, { preferLatestVisible: true, visibleAnchor });
  const live = (parseStoredRulesetLive(row?.rulesetLive) ?? {})[normalizeCharacterLookupName(card?.name ?? who)];
  const gate = rollRulesetItemGate({
    definition: context.definition,
    itemOf: book.itemOf,
    stacks: normalizeGameInventoryStacks(metadata.gameInventory),
    holder: isPlayer ? undefined : (card?.name ?? who),
    item: read.entry.item,
    user: { build: card?.build ?? defaultRulesetSheetBuild(context.definition), live },
    roll,
  });
  if (!gate) return null;
  return {
    success: gate.success,
    line: `${who} rolls ${gate.check} to use ${read.name}: ${gate.total} against ${gate.difficulty}, ${
      gate.success ? "passed" : "failed, and the item is used up with no effect"
    }.`,
  };
}

/** A use refused inside the transaction, so nothing it touched is written. */
export class ItemUseRefused extends Error {
  constructor(
    readonly reason: RulesetItemUseRefusal | "no-state",
    readonly heldBy?: string[],
  ) {
    super(reason);
  }
}

export async function useGameRulesetItem(
  db: DB,
  chatId: string,
  stackId: string,
  roll: (sides: number) => number = rollDieSecurely,
  /** One of its further uses (1.267, 1.519), by its place in `moreUses` from 1. */
  more?: number,
  /** How long what it makes lasts (1.760), by its place in `makesItems.lasts` from 1. */
  lasts?: number,
): Promise<GameItemUseResult> {
  // Read before the chat's queue is held, as every other inventory change reads them.
  const context = await loadGameRulesetSheetContext(db, chatId);
  const book = context ? await loadGameInventoryItemBook(db, { chatId }, "player") : undefined;
  if (!context || !book)
    return { ok: false, status: 409, error: "This game has no ruleset items", reason: "no-ruleset" };
  try {
    return await withChatMetadataPatchQueue(chatId, () =>
      db.transaction((tx) => useGameRulesetItemHeld(tx, chatId, stackId, context, book, { roll, more, lasts })),
    );
  } catch (error) {
    if (!(error instanceof ItemUseRefused)) throw error;
    if (error.reason === "no-stack")
      return { ok: false, status: 404, error: "Item stack not found", reason: "no-stack" };
    // Drawn as it is used (1.808), with its slots held by what is not put away for it.
    if (error.reason === "slots-full")
      return {
        ok: false,
        status: 409,
        error: error.heldBy?.length
          ? `The item could not be drawn because these are using its slots: ${error.heldBy.join(", ")}`
          : "The item could not be drawn because its user does not have enough of the slots it needs",
        reason: error.reason,
        heldBy: error.heldBy ?? [],
      };
    return { ok: false, status: 409, error: `The item could not be used (${error.reason})`, reason: error.reason };
  }
}

/** For the game screen and a room action that already owns the chat queue and transaction.
 * Throw on refusal so the caller rolls back the item, sheet and any room receipt together. */
export async function useGameRulesetItemHeld(
  db: DB,
  chatId: string,
  stackId: string,
  context: GameRulesetSheetContext,
  book: RulesetItemBook,
  options: { roll?: (sides: number) => number; more?: number; lasts?: number; guestHolder?: string; room?: boolean },
): Promise<Extract<GameItemUseResult, { ok: true }>> {
  const { roll = rollDieSecurely, more, lasts, guestHolder } = options;
  const states = createGameStateStorage(db);
  const visibleAnchor = resolveVisibleGameStateAnchor(await createChatsStorage(db).listMessages(chatId));
  const row = await states.getForGeneration(chatId, { preferLatestVisible: true, visibleAnchor });
  const stored: RulesetLiveStates = parseStoredRulesetLive(row?.rulesetLive) ?? {};
  const committed = await applyGameInventoryChangeHeld(db, chatId, async (stacks, metadata) => {
    // A stale Game screen must not bypass the room's spend-and-submit operation.
    if (!options.room && hostsLiveRoom(metadata)) throw new ItemUseRefused("forbidden");
    const done = useForCarrier(context, book.itemOf, stacks, stackId, stored, roll, { more, lasts, keepsUnhurt: true });
    if (!done.outcome.ok) throw new ItemUseRefused(done.outcome.reason, done.outcome.heldBy);
    // Taking up what the use creates and losing what a worn item sustained change this
    // same row. Apply both on top of the use, inside the caller's transaction.
    if (!(await writeGameRulesetLive(db, chatId, visibleAnchor, done.live))) throw new ItemUseRefused("no-state");
    return {
      guestHolder,
      stacks: done.outcome.stacks,
      journal: done.outcome.journal,
      value: { revealed: done.revealed, said: done.outcome.said },
    };
  });
  if (!committed) throw new ItemUseRefused("no-stack");
  const { said, revealed } = committed.value;
  const written = await states.getForGeneration(chatId, { preferLatestVisible: true, visibleAnchor });
  if (!written) throw new ItemUseRefused("no-state");
  return {
    ok: true,
    inventory: committed.stacks,
    rulesetLive: parseStoredRulesetLive(written.rulesetLive) ?? {},
    said,
    line: rulesetItemUseLine(said),
    ...(revealed ? { revealed } : {}),
    ...(committed.playerStats ? { playerStats: committed.playerStats } : {}),
  };
}

export type GameRestResult =
  | {
      ok: true;
      rulesetLive: RulesetLiveStates;
      /** The rest's own words for the sheet ("Grit 11/11"), and what came back to the items carried. */
      now: string;
      recharged: RulesetItemRecharge[];
      /** Skills grew at it (1.882), so the card itself has changed. */
      grown?: true;
      inventory?: GameInventoryStack[];
      playerStats?: unknown;
    }
  | { ok: false; status: 404 | 409; error: string; reason?: string };

/**
 * The sheet's Rest button: the rest on one character's sheet, and the charges it brings back to the items
 * they carry, written together inside the chat's metadata queue and one transaction.
 */
export async function restGameRulesetCharacter(
  db: DB,
  chatId: string,
  character: string,
  rest: string,
  roll: (sides: number) => number = rollDieSecurely,
  /** The dice spent to heal first, by pool: the hit dice a Short rest asks for. */
  diceFrom?: Record<string, number>,
  /** The features the player chose to use as it ends (1.789), with what each gives back. */
  recover?: ReadonlyArray<{ name: string; recover: RulesetUseRecover[] }>,
): Promise<GameRestResult> {
  const context = await loadGameRulesetSheetContext(db, chatId);
  if (!context) return { ok: false, status: 409, error: "This game has no ruleset", reason: "no-ruleset" };
  const found = cardAndBag(context, character);
  if (!found) return { ok: false, status: 404, error: "No such character", reason: "unknown-character" };
  const catalogs = recover?.length ? await loadTurnRulesetCatalogs(context, "", { force: true }) : {};
  const book = await loadGameInventoryItemBook(db, { chatId }, "player");
  const key = normalizeCharacterLookupName(found.card.name);
  let result: GameRestResult | null = null;
  try {
    await withChatMetadataPatchQueue(chatId, () =>
      db.transaction(async () => {
        const states = createGameStateStorage(db);
        const messages = await createChatsStorage(db).listMessages(chatId);
        const visibleAnchor = resolveVisibleGameStateAnchor(messages);
        // A new session opens with its recap alone, and that is when the rest between two cases is taken: what grows then
        // is kept with the recap. (Sonnet Call of Cthulhu playtest, 2027-01-01: the ticks stayed and no skill grew.)
        const recap = visibleAnchor
          ? undefined
          : [...messages].reverse().find((message) => message.role === "narrator");
        const grownAt =
          visibleAnchor ?? (recap ? { messageId: recap.id, swipeIndex: recap.activeSwipeIndex ?? 0 } : null);
        const row = await states.getForGeneration(chatId, { preferLatestVisible: true, visibleAnchor });
        // A game that has no state yet rests from a fresh sheet, and the row is made as it is written.
        const stored: RulesetLiveStates = parseStoredRulesetLive(row?.rulesetLive) ?? {};
        // What they carry counts, as on their sheet: an Amulet of Health's hit points are healed to.
        const chat = await createChatsStorage(db).getById(chatId);
        assertSoloGameSettled(parseJsonRecord(chat?.metadata));
        const held = book
          ? rulesetSheetItems(
              { itemOf: book.itemOf },
              normalizeGameInventoryStacks(parseJsonRecord(chat?.metadata).gameInventory),
              found.holder,
            )
          : undefined;
        // Where dying is a value, the dead are not rested back, as by the Game Master's own rest.
        if (
          context.definition.combat?.dying?.kind === "value" &&
          rulesetSheetDead(context.definition, found.card.build, stored[key], held)
        )
          throw new RestRefused("dead");
        // The clock as this rest began: for whoever else takes the one the party just took, before that.
        const chatMeta = parseJsonRecord(chat?.metadata);
        const clock = gameClockMinutes(chatMeta.gameTime);
        const last = chatMeta.gameSheetRest as { rest?: unknown; until?: unknown } | null | undefined;
        const kind = context.definition.rests.find((each) => each.id === rest);
        const began =
          clock !== undefined && kind && last?.rest === rest && last.until === clock
            ? clock - rulesetRestMinutes(kind)
            : clock;
        if (rulesetRestTooSoon(context.definition, stored[key], rest, began)) throw new RestRefused("rested-already");
        const rested = applyRulesetSheetOp(
          context.definition,
          found.card.build,
          stored[key],
          // Skills that grow at it (1.882) are kept with the message the player sees, as the Game Master's advances are.
          { op: "rest", rest, ...(diceFrom ? { diceFrom } : {}), ...(grownAt ? {} : { keepTicks: true }) },
          roll,
          held,
        );
        if (!rested.ok) throw new RestRefused(rested.reason);
        // What the player chose to use as it ends (1.789): Arcane Recovery's slots, after the rest.
        if (recover?.length) {
          const used = applyRulesetRestRecoveries(
            context.definition,
            found.card.build,
            rested.live,
            catalogs,
            rest,
            recover,
            roll,
            held,
          );
          if (!used.ok) throw new RestRefused(used.reason);
          rested.live = (used.live ?? {}) as typeof rested.live;
          rested.now = [rested.now, ...used.now].join("; ");
        }
        // Where dying is a value, whoever it all brought above 0 is no longer dying.
        const grown = rested.build;
        const settled = settleRulesetSheetDying(context.definition, found.card.build, stored[key], rested.live, held, {
          setsWounded: rested.setsWounded,
        });
        rested.live =
          kind?.every !== undefined && began !== undefined
            ? { ...settled.live, rested: { ...settled.live.rested, [rest]: { at: began } } }
            : settled.live;
        rested.now = [rested.now, ...settled.said].join("; ");
        let recharged: RulesetItemRecharge[] = [];
        const committed = book
          ? await applyGameInventoryChangeHeld(db, chatId, (stacks) => {
              const outcome = rechargeRulesetItems({
                definition: context.definition,
                itemOf: book.itemOf,
                stacks,
                holder: found.holder,
                rest,
                roll,
              });
              recharged = outcome.recharged;
              return {
                stacks: recharged.length > 0 || outcome.reset ? outcome.stacks : stacks,
                journal: [],
                value: null,
              };
            })
          : null;
        const next: RulesetLiveStates = { ...stored };
        if (Object.keys(rested.live).length > 0) next[key] = rested.live;
        else delete next[key];
        const written = await writeGameRulesetLive(db, chatId, visibleAnchor, next);
        if (!written) throw new ItemUseRefused("no-state");
        if (grown && grownAt)
          await saveGameRulesetAdvancement(
            db,
            chatId,
            grownAt.messageId,
            grownAt.swipeIndex,
            context.definition,
            { builds: { [key]: grown }, baseBuilds: { [key]: found.card.build } },
            { newMessageInTransaction: true },
          );
        result = {
          ok: true,
          rulesetLive: parseStoredRulesetLive(written.rulesetLive) ?? {},
          now: rested.now,
          ...(grown ? { grown: true as const } : {}),
          recharged,
          ...(committed ? { inventory: committed.stacks } : {}),
          ...(committed?.playerStats ? { playerStats: committed.playerStats } : {}),
        };
      }),
    );
  } catch (error) {
    if (error instanceof RestRefused)
      return { ok: false, status: 409, error: `The rest could not be taken (${error.reason})`, reason: error.reason };
    if (error instanceof ItemUseRefused)
      return { ok: false, status: 409, error: "This game has no state yet", reason: error.reason };
    throw error;
  }
  return result ?? { ok: false, status: 404, error: "Chat not found", reason: "no-chat" };
}

/**
 * Writes the game's live sheets onto the row the player sees. A game with no state yet (its sheets
 * used before the first turn) gets one, made from the visible message or, with none, as a first row.
 */
/** The key a starving member's lost maximum is kept under on their sheet (live-state `lowered`). */
const STARVING = "starving";

/**
 * Starving (fork, the owner 2026-12-19: "starving can cost health and temporarily reduce max HP (scaling) until the
 * member is fed"). Each day the party goes without food, every member loses 5% of their health's maximum for each
 * day starved so far (day 1 5%, day 2 10%, ...), never below 1, and what it takes stays off their maximum (sealed,
 * kept by `starving`) so no healing gets it back. Fed again, the maximum comes back; the hit points themselves
 * heal the usual way. A game with no ruleset health pool is left to the Game Master's line.
 */
export async function starveGameRulesetParty(
  db: DB,
  chatId: string,
  change: { starvedDays: number; newDays: number } | { fed: true },
): Promise<string[]> {
  const context = await loadGameRulesetSheetContext(db, chatId);
  if (!context) return starveMarinaraParty(db, chatId, change);
  const rule = context.definition.combat?.health ?? context.definition.battle?.health;
  if (!rule || !("pool" in rule)) return [];
  const poolId = rule.pool;
  const lines: string[] = [];
  await withChatMetadataPatchQueue(chatId, () =>
    db.transaction(async () => {
      const states = createGameStateStorage(db);
      const visibleAnchor = resolveVisibleGameStateAnchor(await createChatsStorage(db).listMessages(chatId));
      const row = await states.getForGeneration(chatId, { preferLatestVisible: true, visibleAnchor });
      const stored: RulesetLiveStates = parseStoredRulesetLive(row?.rulesetLive) ?? {};
      const next: RulesetLiveStates = { ...stored };
      let changed = false;
      for (const card of context.cards) {
        const key = normalizeCharacterLookupName(card.name);
        const live = readRulesetLive(context.definition, card.build, stored[key]);
        const pool = live.pools.find((entry) => entry.key === poolId);
        if (!pool || pool.max <= 0) continue;
        if ("fed" in change) {
          const own = (stored[key] ?? {}) as {
            pools?: Record<string, { value: number; sealed?: number; lasting?: number }>;
            lowered?: Record<string, number>;
          };
          const lowered = own.lowered?.[STARVING] ?? 0;
          if (lowered <= 0) continue;
          const entry = own.pools?.[pool.key];
          const lowerTo = { ...(own.lowered ?? {}) };
          delete lowerTo[STARVING];
          const pools = { ...(own.pools ?? {}) };
          if (entry) {
            // what the damage both sealed off the maximum and kept past a rest comes back together (as live-state's
            // giveBackLowered does for a cured condition)
            const sealed = Math.max(0, (entry.sealed ?? 0) - lowered);
            const lasting = Math.max(0, (entry.lasting ?? 0) - lowered);
            const back: { value: number; sealed?: number; lasting?: number } = { ...entry, sealed, lasting };
            if (sealed <= 0) delete back.sealed;
            if (lasting <= 0) delete back.lasting;
            pools[pool.key] = back;
          }
          next[key] = { ...own, pools, ...(Object.keys(lowerTo).length ? { lowered: lowerTo } : {}) } as never;
          if (!Object.keys(lowerTo).length) delete (next[key] as { lowered?: unknown }).lowered;
          lines.push(`${card.name} has eaten: ${pool.label}'s maximum is back up by ${lowered}`);
          changed = true;
          continue;
        }
        let amount = 0;
        for (let day = change.starvedDays - change.newDays + 1; day <= change.starvedDays; day++)
          amount += Math.ceil(pool.max * 0.05 * Math.max(1, day));
        amount = Math.min(amount, Math.max(0, pool.value - 1)); // starving wears a member down; it does not kill outright
        if (amount <= 0) continue;
        const hurt = applyRulesetSheetOp(context.definition, card.build, stored[key], {
          op: "damage",
          pool: pool.key,
          amount,
          keptBy: STARVING,
        });
        if (!hurt.ok) continue;
        next[key] = hurt.live as never;
        lines.push(
          `${card.name} is starving: loses ${amount} ${pool.label}, and the maximum is ${amount} lower until the party eats`,
        );
        changed = true;
      }
      if (changed) await writeGameRulesetLive(db, chatId, visibleAnchor, next);
    }),
  );
  return lines;
}

/**
 * A change the Engine itself makes to the party's ruleset sheets, between replies: `change` answers for each card
 * with the sheet commands to play on it, in order. One the sheet refuses is passed over. What each command did comes
 * back in words. Null for a game on no ruleset.
 */
export async function changeGameRulesetSheets(
  db: DB,
  chatId: string,
  change: (
    card: GameRulesetSheetContext["cards"][number],
    live: ReturnType<typeof readRulesetLive>,
    context: GameRulesetSheetContext,
  ) => RulesetSheetOp[] | ((live: ReturnType<typeof readRulesetLive>) => RulesetSheetOp[])[],
  /** The clock as the rests among them began, and who is told of one that comes too soon after the last. */
  rests?: { began: number; tooSoon: (name: string) => void },
): Promise<Array<{ name: string; now: string }> | null> {
  const context = await loadGameRulesetSheetContext(db, chatId);
  if (!context) return null;
  const done: Array<{ name: string; now: string }> = [];
  await withChatMetadataPatchQueue(chatId, () =>
    db.transaction(async () => {
      const states = createGameStateStorage(db);
      const visibleAnchor = resolveVisibleGameStateAnchor(await createChatsStorage(db).listMessages(chatId));
      const row = await states.getForGeneration(chatId, { preferLatestVisible: true, visibleAnchor });
      const next: RulesetLiveStates = { ...(parseStoredRulesetLive(row?.rulesetLive) ?? {}) };
      const away = new Set((context.away ?? []).map(normalizeCharacterLookupName));
      for (const card of context.cards) {
        const key = normalizeCharacterLookupName(card.name);
        if (away.has(key)) continue;
        const read = () => readRulesetLive(context.definition, card.build, next[key]);
        for (const step of change(card, read(), context))
          for (const op of typeof step === "function" ? step(read()) : [step]) {
            const rest = rests && op.op === "rest" ? op.rest : undefined;
            if (rest !== undefined && rulesetRestTooSoon(context.definition, next[key], rest, rests!.began)) {
              rests!.tooSoon(card.name);
              continue;
            }
            const played = applyRulesetSheetOp(context.definition, card.build, next[key], op);
            if (!played.ok) continue;
            next[key] = played.live as never;
            if (rest !== undefined && context.definition.rests.some((each) => each.id === rest && each.every))
              next[key] = { ...played.live, rested: { ...played.live.rested, [rest]: { at: rests!.began } } } as never;
            if (played.now) done.push({ name: card.name, now: played.now });
          }
      }
      if (done.length) await writeGameRulesetLive(db, chatId, visibleAnchor, next);
    }),
  );
  return done;
}

/** The same in a Classic game, on the health its party's cards keep between fights. */
async function starveMarinaraParty(
  db: DB,
  chatId: string,
  change: { starvedDays: number; newDays: number } | { fed: true },
): Promise<string[]> {
  const lines: string[] = [];
  await createChatsStorage(db).patchMetadata(chatId, (current) => {
    lines.length = 0;
    const active = new Set(activeGamePartyCards(current).map((card) => card.name));
    const cards = Array.isArray(current.gameCharacterCards)
      ? (current.gameCharacterCards as Record<string, unknown>[])
      : [];
    const next = cards.map((card) => {
      const progression = readMarinaraCardProgression(card.marinara);
      if (!progression || typeof card.name !== "string" || !active.has(card.name)) return card;
      const was = readMarinaraVitals(card);
      if ("fed" in change) {
        if (!was?.starved) return card;
        lines.push(`${card.name} has eaten: maximum HP is back up by ${was.starved}`);
        return withMarinaraVitals(card, { hpLost: was.hpLost, mpLost: was.mpLost });
      }
      const maxHp = marinaraPartyFighter(card.name, card.name, progression).maxHp;
      const now = starveMarinaraVitals(was, maxHp, { starved: change.starvedDays, new: change.newDays });
      if (!now) return card;
      const lost = now.hpLost - (was?.hpLost ?? 0);
      lines.push(`${card.name} is starving: loses ${lost} HP, and maximum HP is ${lost} lower until the party eats`);
      return withMarinaraVitals(card, now);
    });
    return lines.length ? { gameCharacterCards: next } : {};
  });
  return lines;
}

export async function writeGameRulesetLive(
  db: DB,
  chatId: string,
  visibleAnchor: ReturnType<typeof resolveVisibleGameStateAnchor>,
  rulesetLive: RulesetLiveStates,
) {
  const states = createGameStateStorage(db);
  const written =
    (visibleAnchor
      ? await states.updateByMessage(visibleAnchor.messageId, visibleAnchor.swipeIndex, chatId, { rulesetLive })
      : null) ?? (await states.updateLatest(chatId, { rulesetLive }));
  if (written) return written;
  await states.create({
    chatId,
    messageId: "",
    swipeIndex: 0,
    date: null,
    time: null,
    location: null,
    weather: null,
    temperature: null,
    worldCustomFields: [],
    presentCharacters: [],
    recentEvents: [],
    playerStats: null,
    personaStats: null,
    fieldLocks: null,
    hiddenTrackerFields: null,
    rulesetLive,
  });
  return states.getLatest(chatId);
}

/**
 * One character's live sheet set from the in-game sheet, merged into the others on the server: the
 * way a sheet edit is saved while the screen has no state to patch (before the game's first turn).
 */
export async function setGameRulesetLive(
  db: DB,
  chatId: string,
  character: string,
  live: RulesetLiveStates[string] | null,
  room?: { roomId: string; expected: RulesetLiveStates[string] | null },
): Promise<{ ok: true; rulesetLive: RulesetLiveStates } | { ok: false; status: 404 | 409; error: string }> {
  return withChatMetadataPatchQueue(chatId, () =>
    db.transaction(async (tx) => {
      const chats = createChatsStorage(tx);
      const metadata = parseJsonRecord((await chats.getById(chatId))?.metadata);
      assertSoloGameSettled(metadata);
      const context = await loadGameRulesetSheetContext(tx, chatId);
      if (!context) return { ok: false, status: 409, error: "This game has no ruleset" } as const;
      const found = cardAndBag(context, character);
      if (!found) return { ok: false, status: 404, error: "No such character" } as const;
      const key = normalizeCharacterLookupName(found.card.name);
      const visibleAnchor = resolveVisibleGameStateAnchor(await chats.listMessages(chatId));
      const row = await createGameStateStorage(tx).getForGeneration(chatId, {
        preferLatestVisible: true,
        visibleAnchor,
      });
      const next = parseStoredRulesetLive(row?.rulesetLive) ?? {};
      // A guest may have healed this same character since the host opened the sheet.
      // Compare just the displayed entry, under the same queue as the guest's item use.
      if (hostsLiveRoom(metadata) || room) {
        if (
          !room ||
          !hostsLiveRoom(metadata) ||
          parseJsonRecord(metadata.multiplayer).roomId !== room.roomId ||
          JSON.stringify(next[key] ?? null) !== JSON.stringify(room.expected)
        )
          return { ok: false, status: 409, error: "The shared sheet changed" } as const;
      }
      if (live && Object.keys(live).length > 0) next[key] = live;
      else delete next[key];
      const written = await writeGameRulesetLive(tx, chatId, visibleAnchor, next);
      if (!written) return { ok: false, status: 404, error: "Chat not found" } as const;
      return { ok: true, rulesetLive: parseStoredRulesetLive(written.rulesetLive) ?? {} } as const;
    }),
  );
}

/** A rest the sheet refused, so nothing it touched is written. */
class RestRefused extends Error {
  constructor(readonly reason: string) {
    super(reason);
  }
}

/** The features a rest offers this character to use as it ends (1.789), read off their sheet as it
 *  stands: what the rest dialog lists, each with what it would give back by itself. */
export async function gameRulesetRestOffers(
  db: DB,
  chatId: string,
  character: string,
  rest: string,
): Promise<{ ok: true; offers: RulesetRestRecovery[] } | { ok: false; status: 404 | 409; error: string }> {
  const context = await loadGameRulesetSheetContext(db, chatId);
  if (!context) return { ok: false, status: 409, error: "This game has no ruleset" };
  const found = cardAndBag(context, character);
  if (!found) return { ok: false, status: 404, error: "No such character" };
  // Only a rest some feature names is worth reading catalogs for.
  if (!context.definition.rests.some((one) => one.id === rest)) return { ok: true, offers: [] };
  const catalogs = await loadTurnRulesetCatalogs(context, "", { force: true });
  const visibleAnchor = resolveVisibleGameStateAnchor(await createChatsStorage(db).listMessages(chatId));
  const row = await createGameStateStorage(db).getForGeneration(chatId, { preferLatestVisible: true, visibleAnchor });
  const stored: RulesetLiveStates = parseStoredRulesetLive(row?.rulesetLive) ?? {};
  const key = normalizeCharacterLookupName(found.card.name);
  return {
    ok: true,
    offers: rulesetRestRecoveries(context.definition, found.card.build, stored[key], catalogs, rest),
  };
}
