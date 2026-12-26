// ──────────────────────────────────────────────
// The Earth seed's past: what really befell the cities of an Earth map before the story's year, so the towns, their
// people and the Journal have a past there too. Three sources, all baked: the dated news (earth-news.ts) read
// narrowly, only what befell a city itself (a siege, a great fire, an earthquake, a plague); the realms that held
// the land, only the changes that lasted and that the whole country round the city shares (the borders are rough);
// and the counted people, for a boom or a fall. A few a city, sampled once with the map and kept in the brief. The
// Game Master is only told a town's own while the party is in it (owner 2026-11-08: never bombarded with events).
// ──────────────────────────────────────────────
import type { WorldEarth } from "../../schemas/world-brief.schema.js";
import { worldEarthPeopleIn, worldEarthPolityAt, type WorldEarthHistory } from "./earth-history.js";
import type { WorldEarthNewsData } from "./earth-news.js";
import { worldEarthRealmNames } from "./earth-old-names.js";

export type WorldEarthPastEvent = NonNullable<WorldEarth["past"]>[number];

/** How far back a town still tells of what befell it. */
export const WORLD_EARTH_PAST_YEARS = 120;
/** The cities whose past is read (the biggest), and the most events kept in all and of the news for each. */
const CITIES = 60;
const EVENTS = 120;
const NEWS_EACH = 4;
/** A rule shorter than this is passed over, as is one the border data is not sure of. */
const RULE_YEARS = 15;
const REALM_NEAR = 0.6;
const AROUND = [
  [0, 0],
  [REALM_NEAR, 0],
  [-REALM_NEAR, 0],
  [0, REALM_NEAR],
  [0, -REALM_NEAR],
] as const;

interface PastCity {
  name: string;
  country: string;
  state?: string;
  lon: number;
  lat: number;
  pop: number;
}

/** What an event's name must say befell the city (`@`), by the woe; anything else in the city's name (a ball club, a
 *  treaty, a burned theatre) is not the city's own past. */
const BEFELL: ReadonlyArray<readonly [WorldEarthPastEvent["kind"], string]> = [
  [
    "conflict",
    "\\b(?:battle|siege|sack|capture|bombing|bombardment|blitz|surrender|liberation|fall) of @|@ (?:(?:\\w+ )?uprising|blitz|falls|surrenders)|\\b(?:captures?|conquers?|besieges?|sacks?|occup(?:y|ies)|bombs?|bombs on|besieged) @",
  ],
  ["catastrophe", "\\bgreat (?:fire|flood|plague|earthquake) of @|\\bgreat @ (?:fire|flood|earthquake)|@ fire of \\d"],
  [
    "catastrophe",
    "\\bearthquake .*\\b(?:devastates|destroys|strikes|hits|levels|in|at|near) (?:\\w+ and )?@|@ earthquake",
  ],
  [
    "catastrophe",
    "\\b(?:flood|hurricane|typhoon|cyclone|tornado) (?:engulfs|devastates|destroys|strikes|hits|floods) @",
  ],
  [
    "catastrophe",
    "\\b(?:plague|cholera|smallpox|yellow fever|influenza|epidemic)\\b.*\\b(?:in|reaches|strikes|kills .* in) @|@ (?:plague|cholera|epidemic)",
  ],
  ["catastrophe", "\\bfire (?:destroys|devastates|burns|levels) (?:(?:most|much|half|a third|part) of )?@"],
];

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const safe = (text: string) => !/[\r\n\u0000-\u001F\u007F[\]]|\{\{|\}\}/.test(text);

/** An event's name as a sentence: one cut short in the data ends at its last whole clause. */
function told(name: string): string | undefined {
  let text = name.trim();
  if (/…$/.test(text)) {
    const clause =
      /^(.{20,}?[^,;]*)[,;:][^,;:]*…$/u.exec(text)?.[1] ??
      /^(.{24,}) (?:and|as|by|after|with|who|which|killing) .*…$/u.exec(text)?.[1];
    if (!clause) return undefined;
    text = clause;
  }
  text = text.replace(/\s*\([^)]*$/u, "").replace(/[\s.,;:—–-]+$/u, "");
  return text && safe(text) && text.length <= 200 ? `${text}.` : undefined;
}

/** One country under another rule ("French Third Republic", "Weimar Republic") is not a change of hands. */
const SAME_LAND: readonly RegExp[] = [
  /\b(?:french|france)\b/i,
  /\b(?:german|germany|weimar)\b/i,
  /\baustria/i,
  /\b(?:irish|ireland|éire)/i,
  /\b(?:spanish|spain)\b/i,
  /\b(?:portuguese|portugal)\b/i,
  /\b(?:polish|poland)\b/i,
  /\b(?:russian|russia|soviet)\b/i,
  /\b(?:british|britain|england|united kingdom)\b/i,
  /\b(?:china|chinese|qing|ming|yuan)\b/i,
  /\b(?:japan|shogunate)\b/i,
  /\b(?:turkey|ottoman)\b/i,
  /\b(?:ital(?:y|ian))\b/i,
  /\b(?:hungar(?:y|ian))\b/i,
  /\b(?:brazil|brazilian)\b/i,
];
const sameLand = (a: string, b: string) => SAME_LAND.some((land) => land.test(a) && land.test(b));
/** The Soviet Union as the records draw it takes in the states beside it that it only held sway over. */
const SOVIET = /\bSoviet\b/;
const WAS_SOVIET =
  /^(?:Russia|Ukraine|Belarus|Moldova|Estonia|Latvia|Lithuania|Georgia|Armenia|Azerbaijan|Kazakhstan|Uzbekistan|Turkmenistan|Kyrgyzstan|Tajikistan)$/;

/** What befell the cities of an Earth map before its year, oldest first. */
export function worldEarthPast(
  data: {
    history?: WorldEarthHistory;
    news?: WorldEarthNewsData;
    features: {
      cities: ReadonlyArray<{ name: string; country: string; state?: string; pop: number; lon: number; lat: number }>;
    };
  },
  cities: readonly PastCity[],
  year: number,
): WorldEarthPastEvent[] {
  const { history, news } = data;
  if (!history) return [];
  const from = year - WORLD_EARTH_PAST_YEARS;
  const biggest = [...cities].sort((a, b) => b.pop - a.pop).slice(0, CITIES);
  const states = new Set(data.features.cities.flatMap((each) => [each.state ?? "", each.country]).filter(Boolean));
  const { step } = history.polities;
  const lately = history.polities.polities.filter((each) => each.to >= from && each.from < year);
  const rows: Array<[number, string]> = [];
  if (news)
    for (let at = Math.max(from, -3000); at < year; at++)
      for (const row of news[String(at)] ?? []) rows.push([at, row[2]]);

  const out: WorldEarthPastEvent[] = [];
  for (const city of biggest) {
    // The city today, for its other names and to be sure it is the one the news means.
    const near = (each: { lon: number; lat: number }) =>
      Math.abs(each.lon - city.lon) < 0.35 && Math.abs(each.lat - city.lat) < 0.35;
    const today = data.features.cities.filter(near).sort((a, b) => b.pop - a.pop)[0];
    const names = new Set([city.name]);
    if (today && (today.name === city.name || history.renames[today.name]?.some(([, , old]) => old === city.name))) {
      names.add(today.name);
      for (const [start, end, old] of history.renames[today.name] ?? [])
        if (end >= from && start < year) names.add(old);
    }
    const spelled = [...names].filter(
      (name) =>
        name.length > 2 &&
        !data.features.cities.some((each) => each.name === name && !near(each) && each.pop > (today?.pop ?? city.pop)),
    );
    if (spelled.length) {
      const here = `(?<!New |South |North |East |West |Fort |St\\. )(?:${spelled.map(escape).join("|")})(?! Wall|['’-]|\\w)`;
      const mine: WorldEarthPastEvent[] = [];
      for (const [at, name] of rows) {
        if (!spelled.some((each) => name.includes(each))) continue;
        // "Battle of Paris, Texas" is another Paris.
        const tail = new RegExp(`${here}, (\\p{Lu}[\\p{L} ]+)`, "u").exec(name)?.[1]?.trim();
        if (tail && states.has(tail) && ![city.state, city.country, today?.state, today?.country].includes(tail))
          continue;
        const kind = BEFELL.find(([, pattern]) => new RegExp(pattern.replaceAll("@", here), "iu").test(name))?.[0];
        const text = kind && told(name);
        if (!text || mine.some((each) => each.kind === kind && Math.abs(year - at - each.yearsAgo) <= 1)) continue;
        mine.push({ city: city.name, yearsAgo: year - at, kind, text });
      }
      out.push(...mine.slice(-NEWS_EACH));
    }

    // The realms that held it, where the country round it was held by the same.
    const around = {
      ...history,
      polities: {
        ...history.polities,
        polities: lately.filter(({ box: [x, y, w, h] }) => {
          const [cx, cy] = [(city.lon + 180) / step, (90 - city.lat) / step];
          const reach = REALM_NEAR / step + 2;
          return cx + reach >= x && cx - reach <= x + w && cy + reach >= y && cy - reach <= y + h;
        }),
      },
    };
    const masks = new Map<number, Uint8Array>();
    const held = (at: number) => {
      let shared: string | undefined;
      for (const [x, y] of AROUND) {
        const polity = worldEarthPolityAt(around, city.lon + x, city.lat + y, at, masks);
        if (!polity) continue;
        const { realm } = worldEarthRealmNames(polity.union, polity.member);
        if (shared !== undefined && shared !== realm) return undefined;
        shared = realm;
      }
      return shared && SOVIET.test(shared) && today && !WAS_SOVIET.test(today.country) ? undefined : shared;
    };
    // The borders only change in the years a realm begins or ends.
    const turns = [...new Set([from, ...around.polities.polities.flatMap((each) => [each.from, each.to + 1])])]
      .filter((at) => at >= from && at < year)
      .sort((a, b) => a - b);
    const rules: Array<{ realm: string; from: number; to: number }> = [];
    turns.forEach((at, index) => {
      const realm = held(at);
      if (!realm) return;
      const to = (turns[index + 1] ?? year) - 1;
      const last = rules.at(-1);
      if (last?.realm === realm) last.to = to;
      else rules.push({ realm, from: at, to });
    });
    const lasting = rules.filter((each) => each.to - each.from >= (each.to === year - 1 ? 3 : RULE_YEARS));
    for (let index = 1; index < lasting.length; index++) {
      const [before, after] = [lasting[index - 1]!, lasting[index]!];
      // Unsure for long between the two: when it passed is not known.
      if (after.realm === before.realm || after.from - before.to > 12 || sameLand(after.realm, before.realm)) continue;
      const text = `${city.name} passed from ${worldEarthRealmSaid(before.realm)} to ${worldEarthRealmSaid(after.realm)}.`;
      if (safe(text) && text.length <= 200)
        out.push({ city: city.name, yearsAgo: year - after.from, kind: "leadership", text });
    }

    // How its people grew or fell over the last generation (today's counts are of whole city regions: not compared).
    const counted = year < 2000 && history.cities.find((each) => near(each) && names.has(each.name));
    if (counted) {
      const then = worldEarthPeopleIn(counted.pops, year - 30, today?.pop);
      const now = worldEarthPeopleIn(counted.pops, year, today?.pop);
      const grew = then >= 1000 ? now / then : 1;
      if (grew >= 1.6 || (grew <= 0.8 && now > 0))
        out.push({
          city: city.name,
          yearsAgo: 30,
          kind: "fortunes",
          grew: Math.round(Math.min(20, grew) * 100) / 100,
          text:
            grew > 1
              ? `About ${rounded(then)} people lived in ${city.name}; it has grown to about ${rounded(now)} since.`
              : `About ${rounded(then)} people lived in ${city.name}; about ${rounded(now)} are left.`,
        });
    }
  }
  return out.sort((a, b) => b.yearsAgo - a.yearsAgo).slice(-EVENTS);
}

/** "the Russian Empire", "Prussia", "the Netherlands". */
function worldEarthRealmSaid(name: string) {
  return /\b(?:empire|kingdom|republic|states|caliphate|sultanate|duchy|union|confederation|shogunate|dynasty|crown|lands|state|horde|commonwealth|emirate|federation|khanate|principality|county|netherlands)\b/i.test(
    name,
  ) && !/^the /i.test(name)
    ? `the ${name}`
    : name;
}

const rounded = (value: number) => {
  const step = 10 ** Math.max(1, Math.floor(Math.log10(Math.max(10, value))) - 1);
  return (Math.round(value / step) * step).toLocaleString("en-US");
};
