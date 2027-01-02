// Damage the story does to the company's ship outside a ship fight (the combat thread's played space game, 2027-01-02:
// "A drifting mine struck the Lantern Moth amidships ... wrecking her engines and jump drive" left the hull at 100 and
// the map still flew the ship on). The Game Master writes [ship: ...] when it harms the ship; an event or a line that
// plainly names the ship wrecked, crippled, sunk or its engines destroyed counts too. The hull is the Engine's, so only
// these change it: a light hit takes a sixth of the most, a heavy one half, and a wreck leaves it crippled (hull 0),
// going nowhere until repaired. Pure.
import { SHIP_SYSTEMS, shipMaxHull, type GameShip, type ShipSystem } from "./ships.js";

export type ShipToldHit = "light" | "heavy" | "wrecked";
export interface ShipToldDamage {
  shipId: string;
  hit: ShipToldHit;
  down: ShipSystem[];
  /** The words that told it, for the journal. */
  said: string;
}

const SYSTEM_WORDS: Array<[RegExp, ShipSystem]> = [
  [
    /\b(?:engines?|drive|jump drive|sails?|masts?|rigging|rudder|oars|boilers?|propell?ers?|screws?|thrusters?)\b/i,
    "drive",
  ],
  [/\b(?:guns?|cannons?|turrets?|batter(?:y|ies)|weapons?|ballistas?)\b/i, "weapons"],
  [/\b(?:shields?|armou?r|plating)\b/i, "defence"],
  [/\b(?:sensors?|scanners?|radar|crow'?s nest|lookouts?)\b/i, "sensors"],
  [/\b(?:life support|air|pumps?)\b/i, "life"],
];

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** A sentence that only might have happened, or didn't. */
const HEDGED =
  /\b(?:nearly|almost|would|could|might|if|unless|not|never|no longer at risk|narrowly|barely missed|threaten(?:s|ed|ing)?)\b/i;
const WRECKED =
  /\b(?:wreck(?:s|ed|ing)?|cripple(?:s|d)?|crippling|sank|sunk|sinks|sinking|scuttle(?:s|d)?|broke(?:n)? (?:apart|in two)|dead in the (?:water|void)|(?:engines?|drive|jump drive|boilers?)\b[^.!?]{0,40}\b(?:destroyed|wrecked|dead|gone|torn (?:out|apart)|blown))\b/i;
const HEAVY = /\b(?:holed|hull breach|breached|badly damaged|heavily damaged|torn open|on fire|burning|listing)\b/i;

function hitOf(text: string): ShipToldHit | null {
  if (WRECKED.test(text)) return "wrecked";
  if (HEAVY.test(text)) return "heavy";
  return null;
}

function systemsIn(text: string): ShipSystem[] {
  return [...new Set(SYSTEM_WORDS.filter(([words]) => words.test(text)).map(([, system]) => system))];
}

/** What a reply does to the company's ships: [ship: hit=... down=...] tags first, else plain words that name a ship. */
export function shipToldDamage(content: string, ships: readonly GameShip[]): ShipToldDamage[] {
  if (!ships.length) return [];
  const out = new Map<string, ShipToldDamage>();
  const named = (text: string) =>
    ships.find((ship) =>
      [ship.name, ship.item].some((word) => word?.trim() && new RegExp(`\\b${escape(word.trim())}\\b`, "i").test(text)),
    );
  // the tag: [ship: hit=heavy down="drive, sensors" name="Lantern Moth"]; with one ship the name may be left out
  for (const match of content.matchAll(/\[ship:\s*([^\]]*)\]/gi)) {
    const body = match[1] ?? "";
    const value = (key: string) =>
      body
        .match(new RegExp(`\\b${key}\\s*=\\s*(?:"([^"]*)"|([^\\s\\]]+))`, "i"))
        ?.slice(1)
        .find((v) => v !== undefined);
    const ship = named(value("name") ?? body) ?? (ships.length === 1 ? ships[0] : undefined);
    if (!ship) continue;
    const raw = (value("hit") ?? body).toLowerCase();
    const hit: ShipToldHit | null = /wreck|crippl|sunk|sink/.test(raw)
      ? "wrecked"
      : /heavy|bad/.test(raw)
        ? "heavy"
        : /light|minor|scratch/.test(raw)
          ? "light"
          : null;
    const down = (value("down") ?? "")
      .split(/[,;]\s*|\s+/)
      .map((word) => word.trim().toLowerCase())
      .flatMap((word) => ((SHIP_SYSTEMS as readonly string[]).includes(word) ? [word as ShipSystem] : systemsIn(word)));
    if (!hit && !down.length) continue;
    out.set(ship.id, { shipId: ship.id, hit: hit ?? "light", down: [...new Set(down)], said: body.trim() });
  }
  if (out.size) return [...out.values()];
  // plain words: an event, or a sentence of the telling, that names the ship and says it is wrecked or holed
  const events = [...content.matchAll(/\[world:[^\]]*?event\s*=\s*"([^"]*)"/gi)].map((m) => m[1] ?? "");
  const prose = content.replace(/\[[^\]]*\]/g, " ").split(/(?<=[.!?])\s+/);
  for (const sentence of [...events, ...prose]) {
    if (HEDGED.test(sentence)) continue;
    const ship = named(sentence);
    const hit = ship ? hitOf(sentence) : null;
    if (!ship || !hit || out.has(ship.id)) continue;
    out.set(ship.id, {
      shipId: ship.id,
      hit,
      down: hit === "wrecked" ? [] : systemsIn(sentence),
      said: sentence.trim(),
    });
  }
  return [...out.values()];
}

/** A ship after the damage told to it: never better than it was. */
export function shipAfterToldDamage(ship: GameShip, damage: ShipToldDamage): GameShip {
  const most = shipMaxHull(ship);
  const hull =
    damage.hit === "wrecked" ? 0 : Math.max(1, ship.hull - Math.ceil(most * (damage.hit === "heavy" ? 0.5 : 1 / 6)));
  const down = [...new Set([...(ship.down ?? []), ...damage.down])];
  return { ...ship, hull: Math.min(ship.hull, hull), ...(down.length ? { down } : {}) };
}

/** Whether a reply tells the party took the ship it boarded: [ship: prize ...], or plain words that it is theirs. */
export function shipPrizeTold(content: string, foe: string): boolean {
  for (const match of content.matchAll(/\[ship:\s*([^\]]*)\]/gi)) if (/\bprize\b/i.test(match[1] ?? "")) return true;
  const name = new RegExp(`\\b${escape(foe)}\\b`, "i");
  return content
    .replace(/\[[^\]]*\]/g, " ")
    .split(/(?<=[.!?])\s+/)
    .some(
      (sentence) =>
        name.test(sentence) &&
        !HEDGED.test(sentence) &&
        /\b(?:is (?:ours|yours|theirs)|taken as (?:a )?prize|claim(?:s|ed)? (?:her|it|the ship) as (?:a )?prize|strikes? (?:her|its) colou?rs|surrender(?:s|ed)|captured|seized)\b/i.test(
          sentence,
        ),
    );
}
