// Life aboard, step 7.5 (approved by the owner 2027-01-01; "not all players will play the pirate, some may want to
// play as the navy", 2027-01-01 23:17 UTC): notoriety from either side of the law. The company sails under no flag
// (merchants, who meet both pirates and the customs men), as outlaws (wanted, with a bounty that brings patrols and
// bounty hunters), or in a service (a navy or patrol: rank, standing and prize money with its admiralty, hunting
// pirates and smugglers). Ship fights move it (game-ship-fight.service.ts settle); the Game Master plays what follows.
// Pure; numbers are mine, to be tuned in play.
import { isJsonRecord } from "../../utils/json-record.js";
import { shipRoleWords, type ShipFightOutcome, type ShipFoeRole } from "./fight.js";
import type { ShipLine } from "./ships.js";

export const SHIP_FLAGS = ["free", "outlaw", "service"] as const;
export type ShipFlag = (typeof SHIP_FLAGS)[number];

/** Kept in the game's metadata as `gameShipNotoriety`. */
export interface ShipNotoriety {
  flag: ShipFlag;
  /** For a crew in service: whom it serves ("the Royal Navy"). */
  serves?: string;
  /** 0 to 100: how badly the law wants the company. Falls a point a day. */
  wanted: number;
  /** 0 to 100: standing with the service, for a crew in it. */
  standing: number;
  /** The game day `wanted` was last settled. */
  day: number;
}

export const SHIP_RANKS = ["Lieutenant", "Commander", "Captain", "Commodore"] as const;

export function shipNotorietyFromMetadata(meta: Record<string, unknown>): ShipNotoriety {
  const raw = meta.gameShipNotoriety;
  if (!isJsonRecord(raw)) return { flag: "free", wanted: 0, standing: 0, day: 0 };
  const num = (value: unknown) => (typeof value === "number" && Number.isFinite(value) ? value : 0);
  return {
    flag: SHIP_FLAGS.includes(raw.flag as ShipFlag) ? (raw.flag as ShipFlag) : "free",
    ...(typeof raw.serves === "string" && raw.serves.trim() ? { serves: raw.serves.trim().slice(0, 80) } : {}),
    wanted: Math.max(0, Math.min(100, num(raw.wanted))),
    standing: Math.max(0, Math.min(100, num(raw.standing))),
    day: num(raw.day),
  };
}

/** The notoriety on a day: wanted falls a point a day since it was last settled. */
export function shipNotorietyOn(held: ShipNotoriety, day: number): ShipNotoriety {
  const days = Math.max(0, day - held.day);
  return { ...held, wanted: Math.max(0, held.wanted - days), day: Math.max(held.day, day) };
}

export const shipRank = (held: Pick<ShipNotoriety, "standing">) =>
  SHIP_RANKS[Math.min(SHIP_RANKS.length - 1, Math.floor(held.standing / 30))]!;

export type ShipWantedBand = "unknown" | "known" | "wanted" | "notorious";
export const shipWantedBand = (wanted: number): ShipWantedBand =>
  wanted >= 80 ? "notorious" : wanted >= 50 ? "wanted" : wanted >= 20 ? "known" : "unknown";

/** Which side of the law a foe ship's sailors are on. */
function roleOf(line: ShipLine, role: string | undefined): ShipFoeRole | null {
  if (!role) return null;
  for (const one of ["navy", "pirate", "smuggler", "raider"] as const)
    if (shipRoleWords(line, one) === role) return one;
  return null;
}

/** What a ship fight's end does to the company's name: each foe ship's sailors, and how it ended. */
export function shipNotorietyAfterFight(
  held: ShipNotoriety,
  line: ShipLine,
  outcome: ShipFightOutcome,
  foes: ReadonlyArray<{ role?: string }>,
): { held: ShipNotoriety; change: { wanted: number; standing: number } } {
  const won =
    outcome.kind === "won" || outcome.kind === "foes-fled" || (outcome.kind === "boarding" && outcome.by === "party");
  const gaveIn = outcome.kind === "yielded" || outcome.kind === "crippled";
  let wanted = 0;
  let standing = 0;
  for (const foe of foes) {
    const role = roleOf(line, foe.role) ?? "pirate";
    if (role === "navy") {
      // fighting the law makes the company outlaws, whatever flag it flies; giving in to it pays off a little
      if (held.flag !== "service") wanted += won ? 20 : gaveIn ? -10 : 10;
    } else if (held.flag === "service") {
      // a crew in service earns standing for every pirate, raider or smuggler it beats
      if (won) standing += role === "smuggler" ? 5 : 10;
    } else if (held.flag === "outlaw") {
      // outlaws taking merchants and smugglers grow more wanted
      if (won && role === "smuggler") wanted += 10;
    } else if (won && (role === "pirate" || role === "raider")) wanted -= 5;
  }
  const next = {
    ...held,
    wanted: Math.max(0, Math.min(100, held.wanted + wanted)),
    standing: Math.max(0, Math.min(100, held.standing + standing)),
  };
  return { held: next, change: { wanted: next.wanted - held.wanted, standing: next.standing - held.standing } };
}

/** The company's name for the Game Master, from whichever side of the law it sails on. */
export function shipNotorietyLine(held: ShipNotoriety, line: ShipLine, hidden: boolean): string {
  const navy = shipRoleWords(line, "navy");
  const stash = hidden ? " Its ship has hidden compartments: a search misses what is stowed there." : "";
  if (held.flag === "service") {
    const serves = held.serves ?? `the ${navy}`;
    return `- The company sails in the service of ${serves}: its captain holds the rank of ${shipRank(held)} (standing ${Math.round(held.standing)} of 100). It answers to its admiralty, hunts pirates and smugglers, may stop and search ships, and earns prize money for ships it takes. Orders, promotions and reprimands come from its superiors.${stash}`;
  }
  const band = shipWantedBand(held.wanted);
  const wantedWords =
    band === "unknown"
      ? ""
      : band === "known"
        ? ` The ${navy} knows its name: customs search it in port.`
        : band === "wanted"
          ? ` It is wanted by the ${navy}, with a bounty on it: patrols hunt it and customs search it in every port.`
          : ` It is notorious: a big bounty brings bounty hunters and rivals after it, and the ${navy} sends warships.`;
  if (held.flag === "outlaw")
    return `- The company sails as outlaws under its own flag.${wantedWords || " Nobody has put a name to it yet."}${stash}`;
  return wantedWords || stash ? `- The company sails under no flag, as traders.${wantedWords}${stash}` : "";
}
