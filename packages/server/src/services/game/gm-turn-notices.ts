/**
 * The turn's own facts for the Game Master, said in the turn part of the reminder just before its
 * closing lines. A small model reads past a general rule ("an item the pack does not list does not
 * exist") but follows a plain fact about this turn: told the bags hold no torch, it stops handing one
 * over (Gemini Flash-Lite went from 0 to 4 clean replies of 6).
 */

import { gameInventoryNameStem, escapeRegExp } from "@marinara-engine/shared";

/** The most missing items one notice names. */
const MAX_MISSING_NAMED = 8;

/** Whether `text` names `name` as a whole word, singular or plural, ignoring case. */
function namesItem(text: string, name: string): boolean {
  const base = gameInventoryNameStem(name);
  if (base.length < 3) return false;
  return new RegExp(`(?<![\\p{L}\\p{N}])${escapeRegExp(base)}(?:e?s|e)?(?![\\p{L}\\p{N}])`, "iu").test(text);
}

/**
 * The items the player's message names that no bag in the party holds, as one line, or nothing. Plain
 * facts, no orders: the item may still be in the scene, so it says nobody carries it, not that it
 * isn't there.
 */
export function gmTurnNotices(input: {
  playerMessage: string;
  /** Item names the Engine knows: the ruleset's item book. */
  knownItems: readonly string[];
  /** What the bags hold, each by its own name and its nickname. */
  heldItems: readonly string[];
}): string[] {
  if (!input.playerMessage.trim()) return [];
  const missing = [...new Set(input.knownItems.map((name) => name.trim()).filter(Boolean))].filter(
    (name) =>
      namesItem(input.playerMessage, name) &&
      !input.heldItems.some((held) => namesItem(held, name) || namesItem(name, held)),
  );
  // A longer name that holds a shorter one ("Torch" in "Everburning Torch") is said once, as the shorter;
  // two that name each other ("Torch" and "Torches") once, as the first the book lists.
  const said = missing.filter(
    (name, index) =>
      !missing.some((other, at) => at !== index && namesItem(name, other) && (at < index || !namesItem(other, name))),
  );
  return said.length ? [`Nobody in the party carries: ${said.slice(0, MAX_MISSING_NAMED).join(", ")}.`] : [];
}

/**
 * What the player asked for when the game was set up, told once more for the first reply: the people who travel with
 * them from the start join the party in it. A crew asked for by name was only ever talked about, and the captain fought
 * every boarding alone (space and sea playtests N111, 2027-01-02).
 */
export function gmFirstReplyNotice(asked: unknown, party: readonly string[]): string | null {
  const text = typeof asked === "string" ? asked.replace(/[[\]]/g, " ").trim() : "";
  const room = 3 - party.length;
  if (!text || room < 1) return null;
  return [
    `This is the first reply of the game. When the player set the game up, they asked for this: "${text}"`,
    `If that names people who travel with the player from the start (a crew, a partner, a guard) and who are not in the party yet, add each of them in this reply with [party_change: character="Name" change="add"], ${room === 1 ? "one person" : `up to ${room} people`}. Use the names the story gives them. Any others stay aboard or nearby as NPCs. If it names nobody, add nobody.`,
    `If it gives the party a ship, a boat, a vehicle or a mount of their own, add that to their bags in this reply too.`,
  ].join("\n");
}
