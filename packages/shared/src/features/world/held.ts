// What a town's buildings hold captive: a research lab's caged specimens and jars of samples, a monster in a pen, and the
// people the setting says are held prisoner (the owner, 2027-01-02: "Dr. Hong's lab would have a zombie or two held
// captive for research purposes or zombified body parts"; "would Medic also look like he's being held captive"). The
// walk-in town draws each in its building (a cage, a specimen tank, a slab, a cell or chains); the Game Master is told.
// What the lore says wins: it gives the count and the creature, or says the lab holds none. A research lab in a zombie
// world holds an infected or two when the lore says nothing.
import type { GameWorld } from "./game-world.js";
import type { WorldPerson } from "./people.js";
import type { WorldTown, WorldTownBuilding } from "./town.js";
import { worldKitVariant } from "./art-family.js";

/** One thing a building holds. `person` is the id of a held person of the town. */
export interface WorldHeld {
  kind: "creature" | "part" | "person";
  /** The creature ("infected"), the sample ("infected tissue") or the person's name. */
  what: string;
  count: number;
  hold: "cage" | "tank" | "slab" | "cell" | "chains";
  person?: string;
  /** Who holds a person prisoner: the group the setting names, else the group they are kept among. */
  by?: string;
  /** The setting's own words for how a person is held ("imprisoned in the Snake Pit"). */
  said?: string;
}

const LAB = /\b(lab(?:orator(?:y|ies))?s?|research|alchem\w*|bio-?tech\w*|cloning|vivari\w+)\b/i;
const PENS = /\b(menager\w+|zoo|kennels?|beast ?pens?|bestiar\w+|arena|fighting pits?)\b/i;
const NONE =
  /\b(?:no|never|without|not any)\s+(?:(?:captive|caged|live|living)\s+)?(?:test subjects?|specimens?|captives?|samples?|experiments?)\b/i;
const SPECIMEN =
  /\b(test subjects?|specimens?|captives?|caged|held captive|samples?|tissue|body parts?|experiments? on|studies|vivisect\w*|dissect\w*)\b/i;
const NUMBER: Record<string, number> = {
  a: 1,
  an: 1,
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  few: 3,
  several: 3,
  couple: 2,
  pair: 2,
};
const STOP = new Set([
  "the",
  "her",
  "his",
  "their",
  "its",
  "our",
  "some",
  "live",
  "living",
  "captive",
  "caged",
  "of",
  "and",
  "for",
  "research",
  "test",
  "as",
  "used",
  "kept",
  "being",
  "several",
  "few",
]);
const ZOMBIE = /\b(infected|zombies?|walkers?|biters?|shamblers?|the dead|undead|ghouls?|corpses?)\b/i;

/** The count a phrase's number word gives ("two", "3", "a couple of"), or 1. */
function countIn(words: string): number {
  const number = words.match(
    /\b(\d{1,2}|a|an|one|two|three|four|five|six|few|several|couple|pair)\b(?![^,.;]*\b(?:one|two|three)\b)/i,
  );
  if (!number) return 1;
  const word = number[1]!.toLowerCase();
  return Math.max(1, Math.min(4, Number(word) || NUMBER[word] || 1));
}

/** The creature a text keeps captive: a zombie word, else the noun before "specimen"/"test subject" or after
 *  "captive"/"caged"; none when the text names none. */
function creatureIn(text: string, zombies: boolean): { what: string; count: number } | null {
  const zombie = text.match(new RegExp(`((?:\\b\\w+\\s+){0,3})${ZOMBIE.source}`, "i"));
  if (zombie)
    return {
      what: zombies || /infected/i.test(zombie[2]!) ? "infected" : zombie[2]!.toLowerCase(),
      count: countIn(zombie[1]!),
    };
  const after = text.match(/\b((?:\w+\s+){0,2})(?:captive|caged)\s+(?:(?:live|living|wild)\s+)?([a-z][a-z-]+)/i);
  if (after && !STOP.has(after[2]!.toLowerCase())) return { what: after[2]!.toLowerCase(), count: countIn(after[1]!) };
  const before = text.match(/((?:\b\w+\s+){0,3})\b([a-z][a-z-]+)\s+(?:test subjects?|specimens?)\b/i);
  if (before && !STOP.has(before[2]!.toLowerCase()))
    return { what: before[2]!.toLowerCase(), count: countIn(before[1]!) };
  return null;
}

/** How a held person is kept, from the words that say so. */
const personHold = (words: string): WorldHeld["hold"] =>
  /\b(chain\w*|shackle\w*|manacle\w*|tied|bound|strapped|restrained)\b/i.test(words) ? "chains" : "cell";

/** The group that holds a person prisoner: one the words name ("imprisoned by SERPENTES"), else their own group. */
function captor(game: GameWorld, person: WorldPerson): { by?: string } {
  const words = person.held?.toLowerCase() ?? "";
  const named = game.brief.groups.find((group) => words.includes(group.name.toLowerCase()));
  const by = named?.name ?? person.group;
  return by ? { by } : {};
}

/** What each of a town's buildings holds, by building id. */
/** A world of the walking dead: the zombie kit, or a setting whose premise or groups speak of zombies (a zombie lore
 *  played with another kit, such as the post-apocalyptic one). */
export function worldHasZombies(game: GameWorld): boolean {
  if (worldKitVariant(game.kit) === "overgrown") return true;
  const words = [game.brief.premise, ...game.brief.groups.map((group) => group.note ?? "")].join(" ");
  return /\b(zombies?|the infected|undead|walking dead|outbreak)\b/i.test(words);
}

export function worldTownHeld(
  game: GameWorld,
  town: Pick<WorldTown, "buildings" | "people"> & Partial<Pick<WorldTown, "workOf" | "homeOf">>,
): Map<string, WorldHeld[]> {
  const out = new Map<string, WorldHeld[]>();
  const add = (building: WorldTownBuilding, held: WorldHeld) =>
    out.set(building.id, [...(out.get(building.id) ?? []), held]);
  const byId = new Map(town.people.map((person) => [person.id, person]));
  const zombies = worldHasZombies(game);
  const told = (person: WorldPerson) =>
    [person.look, person.habits, person.manner, person.wants, person.secret].filter(Boolean).join(". ");
  for (const building of town.buildings) {
    const people = building.people.map((id) => byId.get(id)).filter((person): person is WorldPerson => !!person);
    // The people held here: where their day keeps them (their work, else their home, as worldTownWhere has it).
    for (const person of people)
      if (person.held && (town.workOf?.[person.id] ?? town.homeOf?.[person.id] ?? building.id) === building.id)
        add(building, {
          kind: "person",
          what: person.name,
          count: 1,
          hold: personHold(person.held),
          person: person.id,
          said: person.held,
          ...captor(game, person),
        });
    if (building.kind === "home") continue;
    const words = `${building.name ?? ""} ${building.role ?? ""} ${building.about ?? ""}`;
    const lab = LAB.test(words) || people.some((person) => /^(?:scientist|professor|researcher)\b/i.test(person.role));
    const pens = PENS.test(words);
    if (!lab && !pens) continue;
    // What the lore says of the place and of those who work there.
    const place = building.placeId ? game.world.places.find((each) => each.id === building.placeId) : undefined;
    const lore = [place?.note, ...people.filter((person) => person.told).map(told)].filter(Boolean).join(". ");
    if (NONE.test(lore)) continue;
    const said = SPECIMEN.test(lore) ? creatureIn(lore, zombies) : null;
    const creature = said ?? (zombies && lab ? { what: "infected", count: 1 + (building.id.length % 2) } : null);
    if (!creature) continue;
    add(building, { kind: "creature", what: creature.what, count: creature.count, hold: "cage" });
    // A lab keeps samples of what it studies too; a lore line about body parts or tissue puts them on a slab as well.
    if (lab) {
      add(building, { kind: "part", what: `${creature.what} tissue`, count: 3, hold: "tank" });
      if (/\b(body parts?|corpses?|bodies|dissect\w*|vivisect\w*|autops\w*)\b/i.test(lore) || zombies)
        add(building, { kind: "part", what: `a dissected ${creature.what} body`, count: 1, hold: "slab" });
    }
  }
  return out;
}

/** What a town's buildings hold, in lines for the Game Master: each held person with who holds them and how, and each
 *  named building's creatures and samples ("Haven's laboratory: one caged infected, specimen jars of infected tissue"). */
export function worldHeldLine(town: Pick<WorldTown, "buildings">, held: Map<string, WorldHeld[]>): string[] {
  const words = ["", "one", "two", "three", "four"];
  return town.buildings.flatMap((building) => {
    const here = held.get(building.id) ?? [];
    const where = building.name ? ` in ${building.name}` : "";
    const people = here
      .filter((each) => each.kind === "person")
      .map(
        (each) =>
          `  - ${each.what}: held prisoner${each.by ? ` by ${each.by}` : ""}${where}, ${each.hold === "chains" ? "in chains" : "locked in a cell"}${each.said ? ` (${each.said})` : ""}`,
      );
    const things = here
      .filter((each) => each.kind !== "person")
      .map((each) =>
        each.hold === "cage"
          ? `${words[each.count] ?? each.count} caged ${each.what}`
          : each.hold === "tank"
            ? `specimen jars of ${each.what}`
            : each.what,
      );
    return [...people, ...(things.length ? [`  - ${building.name ?? "A building"}: ${things.join(", ")}`] : [])];
  });
}
