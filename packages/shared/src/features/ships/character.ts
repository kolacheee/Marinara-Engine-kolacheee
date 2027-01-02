// Life aboard, step 7.8 (approved by the owner 2027-01-01): the ship as a character. Besides its name, each ship has a
// figurehead (a ship's AI in space, a mascot badge on modern hulls), a ship's animal, and a ship's log of what it has
// been through, which the crew talk about. The player names them in the Ships tab; the Engine writes the log.
import { isJsonRecord } from "../../utils/json-record.js";
import { shipHullClass, shipsFromMetadata, type GameShip, type ShipLine } from "./ships.js";

export interface ShipCharacter {
  /** The figurehead, or the ship's AI in space. */
  figurehead?: string;
  /** The ship's animal: a cat, a parrot, a dog. */
  mascot?: string;
}
export const SHIP_CHARACTER_MAX = 80;

/** What a line calls the figurehead slot ("figurehead", "ship's AI"). */
/** Which the ship has, for the Ships tab's label: a figurehead, a badge or a ship's AI. */
export const shipFigureheadKind = (line: ShipLine): "figurehead" | "badge" | "ai" =>
  line === "space" ? "ai" : line === "steam" || line === "motor" || line === "scrap" ? "badge" : "figurehead";
export const shipFigureheadWord = (line: ShipLine) =>
  line === "space" ? "ship's AI" : line === "steam" || line === "motor" || line === "scrap" ? "badge" : "figurehead";

const FIGUREHEADS: Record<ShipLine, string[]> = {
  sail: ["a carved mermaid", "a gilded lion", "a sea eagle with spread wings", "a woman holding a lantern"],
  longship: ["a dragon's head", "a serpent's head", "a snarling wolf's head"],
  dhow: ["a painted eye on the bow", "a carved horse's head"],
  eastern: ["painted eyes on the bow", "a carved dragon"],
  steam: ["a brass star", "a painted crest"],
  motor: ["a chrome hood ornament", "a painted shark's mouth"],
  scrap: ["a welded skull", "a rusted bull's horns"],
  space: ["an old-fashioned AI called MOTHER", "a dry-witted AI called Hal-Nine", "a cheerful AI called Pip"],
};
const MASCOTS: Record<ShipLine, string[]> = {
  sail: ["a one-eyed ship's cat", "a foul-mouthed parrot", "a fat ginger cat"],
  longship: ["a raven", "a shaggy dog"],
  dhow: ["a sleek grey cat", "a talking myna bird"],
  eastern: ["a white cat for luck", "a cricket in a cage"],
  steam: ["a soot-black cat", "a terrier that chases rats"],
  motor: ["a lazy dog", "a tabby cat"],
  scrap: ["a three-legged dog", "a mangy cat"],
  space: ["a ship's cat that hates the airlock", "a maintenance drone with a personality"],
};

/** A fresh ship's figurehead and animal, picked from its id, so each ship has its own. */
export function shipCharacterDrawn(ship: Pick<GameShip, "id" | "hullClass">): Required<ShipCharacter> {
  const line = shipHullClass(ship.hullClass)?.line ?? "sail";
  const seed = [...ship.id].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) >>> 0, 7);
  return {
    figurehead: FIGUREHEADS[line][seed % FIGUREHEADS[line].length]!,
    mascot: MASCOTS[line][Math.floor(seed / 7) % MASCOTS[line].length]!,
  };
}

/** The ship's figurehead and animal: the player's own words, else drawn. */
export const shipCharacterOf = (ship: Pick<GameShip, "id" | "hullClass" | "character">): Required<ShipCharacter> => ({
  ...shipCharacterDrawn(ship),
  ...Object.fromEntries(
    Object.entries(ship.character ?? {}).filter(([, value]) => typeof value === "string" && value.trim()),
  ),
});

// ── the ship's log ────────────────────────────────────────────────────────────────────────────────────────────────

export interface ShipLogEntry {
  day: number;
  text: string;
}
/** Kept in the game's metadata as `gameShipLog`, by ship id, the newest last. */
export type ShipLogBook = Record<string, ShipLogEntry[]>;
const LOG_MOST = 30;

export function shipLogFromMetadata(meta: Record<string, unknown>): ShipLogBook {
  const raw = meta.gameShipLog;
  if (!isJsonRecord(raw)) return {};
  const out: ShipLogBook = {};
  for (const [id, entries] of Object.entries(raw))
    if (Array.isArray(entries))
      out[id] = entries.filter(
        (one): one is ShipLogEntry => isJsonRecord(one) && typeof one.text === "string" && typeof one.day === "number",
      );
  return out;
}

/** The log with one more entry for a ship. */
export function shipLogWith(book: ShipLogBook, shipId: string, day: number, text: string): ShipLogBook {
  return { ...book, [shipId]: [...(book[shipId] ?? []), { day, text: text.slice(0, 300) }].slice(-LOG_MOST) };
}

/** The ship's character for the Game Master: its figurehead, its animal, and the last of its log to be talked about. */
export function shipCharacterLine(ship: GameShip, book: ShipLogBook): string {
  const line = shipHullClass(ship.hullClass)?.line ?? "sail";
  const who = shipCharacterOf(ship);
  const called = ship.name ? `The ${ship.name}` : `The ${ship.item}`;
  const log = (book[ship.id] ?? []).slice(-3).map((one) => `day ${one.day}: ${one.text}`);
  return `- ${called} has ${who.figurehead} as its ${shipFigureheadWord(line)} and ${who.mascot} aboard; give them a moment now and then.${log.length ? ` The crew still talk about what its log says: ${log.join("; ")}.` : ""}`;
}

/** The party's own starship's AI, in the words its sheet has it ("a cheerful AI called Pip"), or null when the party
 *  has no starship (storm warnings come from it, owner 2027-01-02). */
export function shipAiOf(meta: Record<string, unknown> | null | undefined): string | null {
  const ship = shipsFromMetadata(meta).find((each) => !each.trader && shipHullClass(each.hullClass)?.line === "space");
  return ship ? shipCharacterOf(ship).figurehead : null;
}
