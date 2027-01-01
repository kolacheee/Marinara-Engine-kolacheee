// How far apart the brief says two of its places are ("The village stands a day's walk from the capital"), read from
// its premise and its places' notes, so the compile can lay them that far apart (playtest N39, 2026-12-31: a hamlet said
// to be a day's walk from the capital was put 56 days off).

export interface WorldBriefDistancePlace {
  name: string;
  /** The size's id and label, lower case ("village", "capital city"). */
  size?: string;
  tags?: readonly string[];
  note?: string;
  start?: boolean;
}

export interface WorldBriefDistance {
  /** The place laid by the other, by its name as the brief gives it. */
  place: string;
  from: string;
  days: number;
}

const COUNT: Record<string, number> = {
  a: 1,
  an: 1,
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
  ten: 10,
  twelve: 12,
  "a few": 3,
  few: 3,
  "a couple of": 2,
  "half a": 0.5,
  half: 0.5,
};
const UNIT: Record<string, number> = { hour: 1 / 24, day: 1, night: 1, week: 7 };
const SPAN = new RegExp(
  String.raw`\b(half an?|a few|a couple of|an?|one|two|three|four|five|six|seven|eight|nine|ten|twelve|\d{1,3}(?:\.\d)?)\s+` +
    String.raw`(hour|day|night|week)s?(?:['’]s?)?(?:\s+(?:walk|ride|march|journey|sail|travel|trek|drive|flight|hike))?`,
  "giu",
);
const KIND_WORDS = ["hamlet", "village", "town", "city", "capital", "port", "fort", "castle", "abbey", "monastery"];
const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&");

/** The brief's places told as a distance from another. Each place is laid by one other at most, the first told. */
export function worldBriefDistances(premise: string, places: readonly WorldBriefDistancePlace[]): WorldBriefDistance[] {
  if (places.length < 2) return [];
  const byName = places
    .map((place) => ({ place, at: new RegExp(`(?<![\\p{L}])${escape(place.name)}(?![\\p{L}])`, "iu") }))
    .sort((a, b) => b.place.name.length - a.place.name.length);
  // "the village", "the capital": the one place of that kind, or the one the party starts in
  const ofKind = (word: string): WorldBriefDistancePlace | undefined => {
    const fits = places.filter((place) =>
      word === "capital"
        ? place.tags?.some((tag) => /capital|seat/iu.test(tag)) || /\bcapital\b/iu.test(`${place.size} ${place.note}`)
        : new RegExp(`\\b${word}\\b`, "iu").test(place.size ?? "") ||
          new RegExp(`^(?:the )?${word}\\b`, "iu").test(place.note ?? ""),
    );
    return fits.length === 1 ? fits[0] : (fits.find((place) => place.start) ?? undefined);
  };
  const mentions = (text: string) => {
    const found: Array<{ place: WorldBriefDistancePlace; index: number }> = [];
    for (const { place, at } of byName) {
      const hit = at.exec(text);
      if (hit && !found.some((each) => hit.index >= each.index && hit.index < each.index + each.place.name.length))
        found.push({ place, index: hit.index });
    }
    for (const word of KIND_WORDS)
      for (const hit of text.matchAll(new RegExp(`\\bthe\\s+${word}\\b`, "giu"))) {
        const place = ofKind(word);
        if (place && !found.some((each) => each.place === place)) found.push({ place, index: hit.index });
      }
    return found.sort((a, b) => a.index - b.index);
  };
  const out: WorldBriefDistance[] = [];
  const read = (text: string, own?: WorldBriefDistancePlace) => {
    for (const sentence of text.split(/(?<=[.!?;])\s+/u)) {
      let from = 0;
      for (const span of sentence.matchAll(SPAN)) {
        const start = from;
        from = span.index + span[0].length;
        const count = COUNT[span[1]!.toLowerCase()] ?? Number(span[1]);
        const days = count * UNIT[span[2]!.toLowerCase()]!;
        if (!(days > 0) || days > 60) continue;
        const after = sentence.slice(from);
        const lead =
          /^\s*(?:away\s+)?(?:from|of|to|out of|beyond|past|north|south|east|west|up|down|along|across|by)\b/iu;
        if (!lead.test(after)) continue;
        const before = mentions(sentence.slice(start, span.index));
        const ahead = mentions(after);
        const target = ahead[0]?.place;
        // "Two days north of Keld lies Ardevain": the place named after the other; "a day's walk down the east road
        // lies Ardevain", naming one place only: it is that far from where the party starts, which the words are told from
        const subject =
          before.filter((each) => each.place !== target).at(-1)?.place ??
          own ??
          ahead.find((each) => each.place !== target)?.place ??
          places.find((place) => place.start && place !== target);
        if (!target || !subject || subject === target) continue;
        if (out.some((each) => each.place === subject.name)) continue;
        out.push({ place: subject.name, from: target.name, days });
      }
    }
  };
  read(premise);
  for (const place of places) if (place.note) read(place.note, place);
  return out;
}

/** The sentences of a text that tell a distance ("A day's walk down the east road lies Ardevain"), on one line and
 *  without brackets or braces, at most `max` characters: what of a world overview is kept with the brief. */
export function worldDistanceSentences(text: string, max = 3000): string | undefined {
  const kept: string[] = [];
  let length = 0;
  for (const sentence of text
    .replace(/[\r\n\u0085\u2028\u2029\u0000-\u001F\u007F]+/gu, " ")
    .replace(/[[\]{}]/gu, "")
    .split(/(?<=[.!?;])\s+/u)) {
    const line = sentence.trim();
    SPAN.lastIndex = 0;
    if (!line || !SPAN.test(line) || length + line.length + 1 > max) continue;
    kept.push(line);
    length += line.length + 1;
  }
  return kept.length ? kept.join(" ") : undefined;
}
