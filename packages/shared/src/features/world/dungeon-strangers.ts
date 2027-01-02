// Dungeon step 5 (owner 2027-01-02): people on a generated floor who are not hostile. Placed from the map alone, with
// no model call: a prisoner the raiders hold behind a locked door, a hermit in a cave or ruin nobody holds, squatters in
// a later world's ruin, or a rival party exploring the same place. Each can tell the party one fact about the floor
// (where a key is, which container is trapped, where the way down is), which the Game Master is told to use.
import { dungeonAreaAt, dungeonFromGameDungeonMap, mulberry32, type GameDungeonMap } from "./dungeon-map.js";
import type { GameDungeonStranger } from "./made-dungeon.js";

export interface DungeonStrangerInput {
  /** Whoever holds the place are people (bandits, cultists, raiders): they keep prisoners and drive everyone else out. */
  raiders?: boolean;
  /** The kind of place (dungeonSiteOrigin): hermits live in caves, mines and ruins. */
  origin?: string;
  /** Given names and family names in the setting's own sound (worldSpareNames). */
  names: { given: readonly string[]; family: readonly string[]; order: "given-family" | "family-given" | "given" };
}

const LATER = /^(?:twenties|modern|wasteland|cyberpunk|space)$/u;

export function dungeonStrangers(map: GameDungeonMap, input: DungeonStrangerInput): GameDungeonStranger[] {
  if (map.hand || !map.rooms.length || !input.names.given.length) return [];
  const random = mulberry32((map.seed ^ 0x5bd1e995 ^ [...map.set].reduce((h, c) => Math.imul(h, 31) + c.charCodeAt(0), 7)) >>> 0);
  const cells = dungeonFromGameDungeonMap(map);
  const taken = new Set([...(map.chests ?? []), ...(map.doors ?? [])].map((each) => each.y * map.width + each.x));
  taken.add(map.at.y * map.width + map.at.x);
  const free = (x: number, y: number) => {
    const i = y * map.width + x;
    return cells.ground[i] === "floor" && cells.props[i]! < 0 && !taken.has(i);
  };
  const spotIn = (index: number) => {
    const room = map.rooms[index]!;
    const cx = room.x + (room.w >> 1), cy = room.y + (room.h >> 1);
    let best: { x: number; y: number } | null = null, far = 1e9;
    for (let y = room.y; y < room.y + room.h; y++)
      for (let x = room.x; x < room.x + room.w; x++) {
        const d = Math.abs(x - cx) + Math.abs(y - cy);
        if (free(x, y) && d < far) [best, far] = [{ x, y }, d];
      }
    return best;
  };
  const area = (x: number, y: number) => dungeonAreaAt(map, x, y);
  const where = (x: number, y: number) => (area(x, y) ? `area ${area(x, y)}` : "a passage");
  const startRoom = area(map.at.x, map.at.y) - 1;
  // One fact about the floor the group can tell, the most useful first.
  const facts: string[] = [];
  for (const door of map.doors ?? []) {
    const holder = door.key && (map.chests ?? []).find((chest) => chest.holds.some((held) => held.item === door.key));
    if (holder && !door.open) facts.push(`the ${door.key}, which opens the ${door.name}, is in the ${holder.name} in ${where(holder.x, holder.y)}`);
  }
  for (const chest of map.chests ?? [])
    if (chest.trap && !chest.empty) facts.push(`the ${chest.name} in ${where(chest.x, chest.y)} is trapped (${chest.trap.what})`);
  if (map.down) facts.push(`the way down to the next floor is in ${where(map.down.x, map.down.y)}`);
  // A secret someone who lives or is held here would know of (dungeon step 6) comes first.
  for (const secret of map.secrets ?? []) {
    if (secret.found) continue;
    const near = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => area(secret.x + dx!, secret.y + dy!)).find((n) => n > 0);
    facts.unshift(`there is a secret door in a wall of ${near ? `area ${near}` : "a passage"}, ${secret.kind === "room" ? "into a small hidden room" : "which is a shortcut"}`);
  }
  // (else the best of the floor's containers: the one holding the most)
  const best = [...(map.chests ?? [])].filter((chest) => !chest.empty).sort((a, b) => b.holds.length - a.holds.length)[0];
  if (best && !facts.length) facts.push(`the ${best.name} in ${where(best.x, best.y)} holds the best things on this floor`);
  const fact = () => facts.splice(Math.floor(random() * Math.min(2, facts.length)), 1)[0];
  const person = (kin?: string) => {
    const given = input.names.given[Math.floor(random() * input.names.given.length)]!;
    const family = kin ?? input.names.family[Math.floor(random() * input.names.family.length)];
    if (!family || input.names.order === "given") return given;
    return input.names.order === "family-given" ? `${family} ${given}` : `${given} ${family}`;
  };
  // Squatters are one family; a rival party is strangers to each other where the names allow it.
  const group = (n: number, family: boolean) => {
    const kin = family ? input.names.family[Math.floor(random() * input.names.family.length)] : undefined;
    const out: string[] = [];
    for (let tries = 0; out.length < n && tries < 16; tries++) {
      const name = person(kin);
      const parts = (each: string) => each.split(" ");
      const clash = out.some((each) => parts(each)[0] === parts(name)[0] || (!family && tries < 10 && parts(each).at(-1) === parts(name).at(-1)));
      if (!clash) out.push(name);
    }
    return out;
  };
  const rooms = map.rooms.map((_, i) => i).filter((i) => i !== startRoom);
  const shut = new Set(
    (map.doors ?? []).filter((door) => !door.open).flatMap((door) => {
      // the room a door shuts: the one beside its doorway that is not the way the party comes
      const beside = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => area(door.x + dx!, door.y + dy!) - 1).filter((i) => i >= 0);
      return beside.slice(0, 1);
    }),
  );
  const out: GameDungeonStranger[] = [];
  const add = (kind: GameDungeonStranger["kind"], index: number | undefined, n: number) => {
    const at = index === undefined ? null : spotIn(index);
    if (!at) return;
    taken.add(at.y * map.width + at.x);
    const knows = fact();
    out.push({ id: `n${out.length + 1}`, kind, x: at.x, y: at.y, names: group(n, kind === "squatters"), ...(knows ? { knows } : {}) });
  };
  const pick = (list: number[]) => list[Math.floor(random() * list.length)];
  if (input.raiders) {
    // Raiders keep a prisoner behind a locked door where they have one, else in a far room.
    const cells = rooms.filter((i) => shut.has(i));
    if (random() < 0.5) add("prisoner", pick(cells.length ? cells : rooms.slice(-2)), 1);
  } else if (/^(?:cave|mine|ruin)$/u.test(input.origin ?? "") && random() < 0.25) {
    // A hermit keeps to a room with one way in, away from the entrance.
    add("hermit", pick(rooms.filter((i) => !shut.has(i)).slice(-3)), 1);
  } else if ((LATER.test(map.period ?? "") || /derelict|overgrown/u.test(map.variant ?? "")) && random() < 0.35) {
    add("squatters", pick(rooms.filter((i) => !shut.has(i))), 2 + Math.floor(random() * 2));
  }
  if (map.rooms.length >= 5 && random() < 0.25) {
    const middle = rooms.filter((i) => !shut.has(i)).slice(1, -1);
    add("rivals", pick(middle.length ? middle : rooms), 3);
  }
  return out;
}

/** What the Game Master is told of them, with the map's doors and chests. */
export function dungeonStrangersPromptText(map: GameDungeonMap): string {
  const lines = (map.strangers ?? []).map((group) => {
    const at = dungeonAreaAt(map, group.x, group.y);
    const place = at ? `area ${at}` : "a passage";
    const [first, ...rest] = group.names;
    const all = rest.length ? `${group.names.slice(0, -1).join(", ")} and ${group.names.at(-1)}` : first!;
    const tell = group.knows ? ` They know that ${group.knows}, and tell the party if it earns their trust.` : "";
    switch (group.kind) {
      case "prisoner":
        return `In ${place}: ${first}, a prisoner the holders of this place keep locked up. They are not hostile and beg to be freed.${group.knows ? ` If the party frees them, they tell the party that ${group.knows}.` : ""}`;
      case "hermit":
        return `In ${place}: ${first}, a hermit who lives here alone. They are wary but not hostile, and trade for food.${tell}`;
      case "squatters":
        return `In ${place}: ${all}, squatters living rough here. They are not hostile unless threatened, trade water and scrap, and want to be left alone.${tell}`;
      default:
        return `In ${place}: ${all}, a rival party exploring the same place. They are not hostile unless the party threatens them, and they want the best loot for themselves.${tell}`;
    }
  });
  if (!lines.length) return "";
  return [
    "PEOPLE ON THIS MAP WHO ARE NOT HOSTILE (the player sees them standing there; they speak and act only in your story, and never start a fight unless the party does):",
    ...lines.map((line) => `- ${line}`),
  ].join("\n");
}
