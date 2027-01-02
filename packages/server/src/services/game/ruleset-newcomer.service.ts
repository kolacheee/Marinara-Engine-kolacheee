// Whoever joins a running game on a ruleset with an empty sheet gets one: their numbers, skills and gifts by the game's
// own rules, as strong as the party they join. (The owner, 2026-12-26: popular tabletop systems must be fully playable;
// a hired hand with a blank sheet could neither fight nor do anything.)
import {
  createRulesetSheetEnvelope,
  normalizeCharacterLookupName,
  readRulesetSheetDraft,
  readRulesetSheetEnvelope,
  rollDieSecurely,
  rollRulesetSheetDraft,
  rulesetSheetBuildIsBlank,
  rulesetSheetDraftCatalogs,
  rulesetSheetDraftPrompt,
  type RulesetCatalogEntriesById,
} from "@marinara-engine/shared";
import type { DB } from "../../db/connection.js";
import { logger } from "../../lib/logger.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { askGameJson } from "./ask-game-json.service.js";
import { loadGameInventoryItemBook } from "./game-inventory.service.js";
import { giveNewcomerGear, newcomerGearChoices } from "./newcomer-gear.js";
import { loadRulesetCatalogEntries } from "./ruleset-catalog.service.js";
import { loadRulesetRegistry, resolveGameRuleset } from "./ruleset-registry.service.js";

type Card = Record<string, unknown> & { name?: unknown; rulesetSheet?: unknown };
const cardsOf = (meta: Record<string, unknown>) =>
  Array.isArray(meta.gameCharacterCards) ? (meta.gameCharacterCards as Card[]) : [];

/** Fills in the empty sheet of `name`. False when there is none to fill, or the model gave nothing to fill it with; the
 *  sheet stays as it was then, for the player to fill in. */
export async function fillNewcomerSheet(
  db: DB,
  chatId: string,
  name: string,
  options: { who?: string; ask?: typeof askGameJson } = {},
): Promise<boolean> {
  try {
    const chats = createChatsStorage(db);
    const chat = await chats.getById(chatId);
    if (!chat) return false;
    const meta = (
      typeof chat.metadata === "string" ? JSON.parse(chat.metadata || "{}") : (chat.metadata ?? {})
    ) as Record<string, unknown>;
    if (meta.gameRuleset == null) return false;
    const pinned = resolveGameRuleset(meta, await loadRulesetRegistry());
    if (pinned.status !== "ok") return false;
    const { definition, packageId } = pinned;
    const key = normalizeCharacterLookupName(name);
    const is = (card: Card) => normalizeCharacterLookupName(String(card.name ?? "")) === key;
    const buildOf = (card: Card) => readRulesetSheetEnvelope(definition, card.rulesetSheet)?.build;
    const empty = (card: Card) => {
      const build = buildOf(card);
      return card.rulesetSheet == null || (!!build && rulesetSheetBuildIsBlank(definition, build));
    };
    const card = cardsOf(meta).find(is);
    if (!card || !empty(card)) return false;
    const peer = cardsOf(meta).find((one) => !is(one) && !empty(one) && buildOf(one));
    const measure = peer ? { name: String(peer.name), build: buildOf(peer)! } : null;
    const entries: RulesetCatalogEntriesById = {};
    const wanted = new Set(rulesetSheetDraftCatalogs(definition));
    for (const catalog of definition.catalogs ?? []) {
      if (!wanted.has(catalog.id)) continue;
      const read = await loadRulesetCatalogEntries(packageId, definition, catalog);
      if (read.ok) entries[catalog.id] = read.entries;
    }
    const book = definition.items
      ? await loadGameInventoryItemBook(db, { metadata: meta, resolved: pinned, playerName: null }, "player")
      : null;
    const { rulesetSheet: _sheet, ...told } = card;
    const prompt = rulesetSheetDraftPrompt(definition, {
      name,
      who: [JSON.stringify(told), options.who].filter(Boolean).join("\n"),
      measure,
      entries,
      gear: book ? newcomerGearChoices(definition, book).map((one) => one.name) : [],
    });
    const answer = await (options.ask ?? askGameJson)(
      db,
      chatId,
      [
        { role: "system", content: prompt },
        { role: "user", content: `Fill in the sheet of ${name} now.` },
      ],
      { what: "newcomer-sheet", maxTokens: 3000 },
    );
    if (!answer.ok) return false;
    const drafted = readRulesetSheetDraft(definition, answer.answer, { measure: measure?.build, entries });
    if (!drafted) return false;
    const build = rollRulesetSheetDraft(definition, drafted, rollDieSecurely);
    let filled = false;
    await chats.patchMetadata(
      chatId,
      (current) => ({
        gameCharacterCards: cardsOf(current).map((one) => {
          // Filled in by the player meanwhile, theirs stays.
          if (!is(one) || !empty(one)) return one;
          filled = true;
          return { ...one, rulesetSheet: createRulesetSheetEnvelope(definition, build) };
        }),
      }),
      { touchUpdatedAt: false },
    );
    logger.info(
      "[game/newcomer] chatId=%s filled=%s measured by %s",
      chatId,
      filled,
      measure ? "a member" : "the rules",
    );
    if (filled && book) {
      const gear = (answer.answer as { gear?: unknown } | null)?.gear;
      const given = await giveNewcomerGear(db, chatId, String(card.name), gear, definition, book);
      if (given.length) logger.info("[game/newcomer] chatId=%s brought along: %s", chatId, given.join(", "));
    }
    return filled;
  } catch (error) {
    logger.warn(error, "[game/newcomer] A newcomer's sheet could not be filled in for chat %s", chatId);
    return false;
  }
}
