// What a real country pays in, in its time: a game in London in 1926 is priced in pounds, shillings and pence, not in
// the dollars its setting kit was written with (Sonnet 1920s playtest, 2026-12-26).
import type { WorldBrief } from "../../schemas/world-brief.schema.js";
import type { WorldEarthData } from "./earth-sample.js";
import { worldEarthFold } from "./real-cities.js";
import type { WorldKit } from "../../schemas/world-kit.schema.js";

type Units = ReadonlyArray<readonly [label: string, value: number]>;
/** `rate`: how many of the smallest coin a cent of the kit's dollars buys, in round figures. */
interface Money {
  units: Units;
  rate: number;
  /** The last year it was used. */
  until?: number;
}
const of = (coin: string, small: string, perDollar: number, until?: number): Money => ({
  units: [
    [small, 1],
    [coin, 100],
  ],
  rate: perDollar,
  ...(until ? { until } : {}),
});
/** Money that is counted in one coin only. */
const whole = (coin: string, perDollar: number, until?: number): Money => ({
  units: [[coin, 1]],
  rate: perDollar / 100,
  ...(until ? { until } : {}),
});
const STERLING: Units = [
  ["penny", 1],
  ["shilling", 12],
  ["pound", 240],
];
const sterling = (until: number): Money => ({ units: STERLING, rate: 0.5, until });
const EURO = of("euro", "cent", 0.92);

/** Each country's money, the oldest first. A country left out keeps the kit's. */
const MONEY: Record<string, readonly Money[]> = {
  "United Kingdom": [sterling(1970), of("pound", "penny", 0.8)],
  Ireland: [sterling(1970), of("pound", "penny", 0.8, 2001), EURO],
  Australia: [sterling(1965), of("dollar", "cent", 1.5)],
  "New Zealand": [sterling(1966), of("dollar", "cent", 1.6)],
  "South Africa": [sterling(1960), of("rand", "cent", 18)],
  France: [of("franc", "centime", 25, 1959), of("franc", "centime", 6, 2001), EURO],
  Belgium: [of("franc", "centime", 30, 2001), EURO],
  Luxembourg: [of("franc", "centime", 30, 2001), EURO],
  Switzerland: [of("franc", "centime", 5, 1970), of("franc", "centime", 0.9)],
  Germany: [of("mark", "pfennig", 4, 2001), EURO],
  Austria: [of("schilling", "groschen", 8, 2001), EURO],
  Italy: [of("lira", "centesimo", 25, 1943), whole("lira", 1500, 2001), EURO],
  Spain: [of("peseta", "céntimo", 7, 1950), whole("peseta", 120, 2001), EURO],
  Portugal: [of("escudo", "centavo", 20, 2001), EURO],
  Netherlands: [of("guilder", "cent", 2.5, 2001), EURO],
  Greece: [whole("drachma", 80, 2001), EURO],
  Finland: [of("markka", "penni", 40, 1962), of("markka", "penni", 5, 2001), EURO],
  Denmark: [of("krone", "øre", 4, 1945), of("krone", "øre", 7)],
  Norway: [of("krone", "øre", 4, 1945), of("krone", "øre", 10)],
  Sweden: [of("krona", "öre", 4, 1945), of("krona", "öre", 10)],
  Poland: [of("złoty", "grosz", 8, 1945), of("złoty", "grosz", 4)],
  Hungary: [of("pengő", "fillér", 6, 1945), whole("forint", 350)],
  Russia: [of("ruble", "kopek", 2, 1990), of("ruble", "kopek", 90)],
  Ukraine: [of("ruble", "kopek", 2, 1990), of("hryvnia", "kopiyka", 41)],
  Turkey: [of("lira", "kuruş", 2, 1945), of("lira", "kuruş", 34)],
  Egypt: [of("pound", "piastre", 0.2, 1945), of("pound", "piastre", 48)],
  India: [
    {
      units: [
        ["pice", 1],
        ["anna", 4],
        ["rupee", 64],
      ],
      rate: 1.75,
      until: 1956,
    },
    whole("rupee", 85),
  ],
  Japan: [of("yen", "sen", 2, 1945), whole("yen", 150)],
  China: [of("yuan", "fen", 2, 1948), of("yuan", "fen", 7)],
  "South Korea": [of("yen", "sen", 2, 1945), whole("won", 1350)],
  Thailand: [of("baht", "satang", 2.3, 1945), whole("baht", 34)],
  Vietnam: [of("piastre", "cent", 2.5, 1954), whole("dong", 25000)],
  Indonesia: [of("guilder", "cent", 2.5, 1949), whole("rupiah", 16000)],
  Philippines: [of("peso", "centavo", 2, 1950), of("peso", "centavo", 57)],
  Mexico: [of("peso", "centavo", 2, 1945), of("peso", "centavo", 18)],
  Israel: [sterling(1948), of("shekel", "agora", 3.6)],
};
for (const euro of ["Croatia", "Cyprus", "Estonia", "Latvia", "Lithuania", "Malta", "Slovakia", "Slovenia"])
  MONEY[euro] = [{ ...EURO }];

/** The country of today a real-Earth game starts in, whoever ruled it in the game's year: its starting city's, else the
 *  one of the biggest city near the middle of the map. */
export function worldEarthCountry(
  data: Pick<WorldEarthData, "features">,
  brief: Pick<WorldBrief, "places" | "earth">,
): string | undefined {
  const { earth } = brief;
  if (!earth) return undefined;
  const km = (city: { lon: number; lat: number }) =>
    Math.hypot(
      (city.lon - earth.lon) * 111.32 * Math.cos((earth.lat * Math.PI) / 180),
      (city.lat - earth.lat) * 110.57,
    );
  const near = data.features.cities.filter((city) => km(city) < 1500);
  const name = worldEarthFold(brief.places.find((place) => place.start)?.name ?? "");
  const start = near.filter((city) => worldEarthFold(city.name) === name).sort((a, b) => b.pop - a.pop)[0];
  return (start ?? near.sort((a, b) => b.pop / (1 + km(b) / 50) - a.pop / (1 + km(a) / 50))[0])?.country;
}

/** A price as somebody would ask it: two figures, or a round number of the bigger coins. */
function rounded(price: number, units: Units): number {
  const coin = [...units].reverse().find(([, value]) => value > 1 && price >= value * 3)?.[1];
  if (coin) return Math.round(price / coin) * coin;
  if (price < 20) return Math.max(1, Math.round(price));
  const step = units.some(([, value]) => value === 12) ? 6 : 10 ** (Math.floor(Math.log10(price)) - 1);
  return Math.round(price / step) * step;
}

/** A kit written in dollars, paid in the money of the country and time its real-Earth game is set in. */
export function worldKitPaidIn<T extends Pick<WorldKit, "money" | "shop">>(
  kit: T,
  country: string | undefined,
  year = 2025,
): T {
  const units = kit.money?.units;
  if (!units?.some((unit) => unit.label === "dollar") || !units.some((unit) => unit.label === "cent")) return kit;
  const money = country && MONEY[country]?.find((each) => each.until === undefined || year <= each.until);
  if (!money) return kit;
  return {
    ...kit,
    money: { ...kit.money!, units: money.units.map(([label, value]) => ({ label, value })) },
    ...(kit.shop
      ? {
          shop: kit.shop.map((thing) => ({
            ...thing,
            price: thing.price ? rounded(thing.price * money.rate, money.units) : 0,
          })),
        }
      : {}),
  };
}

/** The first year people could buy or ride a thing, for a story set before it. */
const FIRST_YEARS: ReadonlyArray<readonly [year: number, named: RegExp]> = [
  [2015, /\bwireless earbuds?\b/iu],
  [1995, /\bphone charger\b/iu],
  [1988, /\bgift card\b/iu],
  [1920, /\b(?:air)?planes?\b|\bspeakeasy\b|\bflask of gin\b|\bdrum magazine\b/iu],
  [1905, /\bbus\b|\bsnub-nose\b/iu],
  [1899, /\bflashlight\b|\baspirin\b/iu],
  [1896, /\b(?:motor)?car\b/iu],
  [1870, /\bbicycle\b/iu],
  [1830, /\b(?:rail|train|streetcar)\b/iu],
];

/**
 * A kit without what nobody had yet in the year its game is set in, and with a carriage where the motorcar goes: a
 * story in Venice in 1890 sold motorcars and airplanes (Sonnet Fate playtest, 2026-12-27).
 */
export function worldKitInYear<T extends Pick<WorldKit, "travel" | "shop" | "loot">>(
  kit: T,
  year: number | undefined,
): T {
  if (year === undefined) return kit;
  const had = (name: string) => !FIRST_YEARS.some(([first, named]) => year < first && named.test(name));
  const loot = kit.loot;
  if (
    kit.travel.every((way) => had(way.label)) &&
    (kit.shop ?? []).every((thing) => had(thing.name)) &&
    Object.values(loot ?? {}).every((names) => (names ?? []).every(had))
  )
    return kit;
  const travel = kit.travel.filter((way) => had(way.label));
  const drove = kit.travel.some((way) => /^(?:motor)?car$/u.test(way.id) && !had(way.label));
  const left = <Name>(all: Name[], name: (each: Name) => string) => {
    const kept = all.filter((each) => had(name(each)));
    return kept.length ? kept : all;
  };
  return {
    ...kit,
    travel:
      drove && !travel.some((way) => way.id === "carriage")
        ? [
            ...travel,
            { id: "carriage", label: "carriage", crosses: "open" as const, speed: 9, needs: ["carriage", "coach"] },
          ]
        : travel,
    ...(kit.shop ? { shop: left(kit.shop, (thing) => thing.name) } : {}),
    ...(loot
      ? {
          loot: Object.fromEntries(
            Object.entries(loot).map(([tier, names]) => [tier, names && left([...names], (name) => name)]),
          ) as T["loot"],
        }
      : {}),
  };
}
