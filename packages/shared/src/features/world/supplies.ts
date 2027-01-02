// Supplies on the world map (fork; the owner 2026-12-18): what the party carries and uses up out on the land.
// Food and water each day away from a settlement (twice as fast in deserts and wastelands), light for each
// stretch in the dark (a dungeon, a cave, a night's roam), a tent for a full rest in the wild, and a vehicle's
// fodder, fuel or charge by the distance it goes. A ruleset's own `items.supplies` (upstream Capability API 1.873)
// replace the setting's; Marinara RPG games and games without a ruleset use the setting's, named per setting.
// Running out: rests restore nothing or half, the party sees less far and is set upon more often, a vehicle
// stands. Resolved from data with no model call; what happened goes to the Game Master in the acts digest.

import type { RulesetDefinition } from "../../schemas/ruleset.schema.js";
import type { RulesetSupplyOut } from "../rulesets/supplies.js";
import { MARINARA_CONSUMABLES } from "../marinara-items.js";
import { worldKitArtFamily, worldKitWords, worldKitWordsFamily } from "./art-family.js";
import type { GameWorld } from "./game-world.js";
import { worldMeals, worldRecipeOutputName } from "./gather.js";
import { SHIP_LINE_INFO, shipLineOf } from "../ships/ships.js";

export type WorldSupplyUse = "day" | "rest" | "dark" | "distance";

export interface WorldSupply {
  id: string;
  label: string;
  /** Item names that count as it, one each, in the order they are used. */
  names: string[];
  /** The one a party sets out with, when it is not the last named. */
  stock?: string;
  use: WorldSupplyUse;
  per: "member" | "party" | "vehicle";
  count: number;
  /** dark: hours one use lasts; distance: map cells. */
  every: number;
  kept?: boolean;
  /** Habitats (the world map's land names) where it goes `times` as fast; `all` for every wild land. */
  harsh?: { habitats: string[] | "all"; times: number };
  vehicles?: string[];
  out: { effects: RulesetSupplyOut[]; condition?: string; after: number };
  /** What the party starts with, per member (per party or vehicle by `per`), the first time supplies count. */
  start: number;
}

/** Per setting family: [provisions, light, tent, [upkeep label, item, vehicle words, cells per use]...]. */
const FAMILY: Record<
  string,
  { food: string; light: string; tent: string; upkeep: Array<[string, string, string[], number]>; starving: string }
> = {
  fantasy: {
    food: "Trail rations",
    light: "Lamp oil",
    tent: "Canvas tent",
    upkeep: [["Fodder", "Fodder sacks", ["horse", "horses", "wagon", "cart", "carriage", "mount", "coach"], 6]],
    starving: "Starving",
  },
  wuxia: {
    food: "Dried rations",
    light: "Lantern candles",
    tent: "Travel tent",
    upkeep: [["Fodder", "Fodder bundles", ["horse", "horses", "mule", "cart", "carriage", "mount"], 6]],
    starving: "Starving",
  },
  modern: {
    food: "Canned food",
    light: "Batteries",
    tent: "Camping tent",
    upkeep: [["Fuel", "Fuel cans", ["car", "motorbike", "truck", "jeep", "van", "motorcycle"], 8]],
    starving: "Starving",
  },
  jazz_age: {
    food: "Canned goods",
    light: "Flashlight batteries",
    tent: "Canvas tent",
    upkeep: [
      ["Fuel", "Gas cans", ["motorcar", "car", "airplane", "aeroplane", "truck"], 8],
      ["Fodder", "Fodder sacks", ["horse", "horses", "wagon", "carriage"], 6],
    ],
    starving: "Starving",
  },
  wasteland: {
    food: "Scavenged tins",
    light: "Lamp fuel",
    tent: "Tarp shelter",
    upkeep: [["Fuel", "Fuel cans", ["car", "truck", "bike", "motorbike", "buggy", "rig", "jeep"], 6]],
    starving: "Starving",
  },
  // the Wild West and the Victorian city read these, not the 1920s' (worldKitWordsFamily): no gas cans or flashlights in 1878
  frontier: {
    food: "Beans and jerky",
    light: "Lamp oil",
    tent: "Canvas tent",
    upkeep: [
      ["Fodder", "Fodder sacks", ["horse", "horses", "pony", "mule", "wagon", "buckboard", "stagecoach", "mount"], 6],
    ],
    starving: "Starving",
  },
  victorian: {
    food: "Tinned provisions",
    light: "Lamp oil",
    tent: "Canvas tent",
    upkeep: [
      ["Fodder", "Fodder sacks", ["horse", "horses", "carriage", "cab", "hansom", "cart", "coach", "omnibus"], 6],
    ],
    starving: "Starving",
  },
  scifi: {
    food: "Ration packs",
    light: "Power cells",
    tent: "Shelter pod",
    upkeep: [
      ["Charge", "Fuel cells", ["ship", "shuttle", "freighter", "aerodyne", "skiff", "hover", "rover"], 10],
      ["Charge", "Battery packs", ["motorbike", "bike", "car"], 8],
    ],
    starving: "Starving",
  },
};

/** Shop goods that count as a supply too, by name: a kit's own "Torch" or "Bread and cheese". */
const SHOP_ALIASES: Record<string, RegExp> = {
  provisions:
    /\b(bread|rations?|sandwich(es)?|buns?|jerky|biscuits?|tins?|canned|dumplings?|rice balls?|noodles?|meals?)\b/i,
  tent: /\btents?\b/i,
  light: /\b(torch(es)?|candles?|flares?|glow ?sticks?|lamp oil)\b/i,
  // drinking water a kit sells on its own (a wasteland's "Clean Water"): never holy water or a water filter
  water:
    /\b(clean|fresh|drinking|bottled|purified|boiled) water\b|\bwater (rations?|bottles?|jugs?|flasks?|skins?)\b|\b(canteens?|waterskins?)\b/i,
};

/** Whether a thing by this name is a meal carried along. */
export const worldIsFood = (name: string): boolean => SHOP_ALIASES.provisions!.test(name);

/** Whether a thing in the bags is plain bread or dry food that a day on the road may use up, by its name alone. */
export const worldIsRoadFood = (name: string): boolean =>
  /\b(?:loaf|loaves|bread|rations?|sandwich(?:es)?|buns?|jerky|biscuits?|hard ?tack)$/iu.test(
    name
      .replace(/\([^()]*\)/g, " ")
      .replace(/\s+of\s+(?:\p{L}+ )?bread\s*$/iu, " bread")
      .trim(),
  );

/** The rations a fight leaves or a shop sells as a stamina item (Hard-tack, a Ration Bar, Steamed Buns): food too,
 *  eaten after the party's own (Sonnet company playtest, 2026-12-23: out of provisions with a Hard-tack in the bag). */
const FIGHT_RATIONS = [
  ...new Set(
    MARINARA_CONSUMABLES.filter((each) => each.id === "stamina-1").flatMap((each) => Object.values(each.names)),
  ),
];

/** The food a party sets out with: the setting's, or the shop's own rations where it sells some, so a counter never
 *  lists the same food twice (Sonnet space playtest, 2026-12-23: "Ration Pack" beside "Ration packs"). */
function packedFood(kit: { shop?: ReadonlyArray<{ name: string; service?: boolean }> }, food: string): string {
  const kept = /\b(rations?|canned|tinned|tins?)\b/i;
  return (kit.shop ?? []).find((thing) => !thing.service && kept.test(thing.name))?.name ?? food;
}

/** What a settlement's shop sells of the setting's supplies (fork): food and light in every place, a tent and
 *  a vehicle's upkeep from a village up, priced off the kit's cheapest everyday good (a meal). Goods the kit's
 *  own shop already has keep its price. */
/** What a kit's shop is, as far as prices go. */
interface PricedShop {
  shop?: ReadonlyArray<{ name: string; price: number; from?: number; service?: boolean }>;
}
const shopStep = (value: number) => {
  const step = value >= 1000 ? 50 : value >= 100 ? 10 : 1;
  return Math.max(1, Math.round(value / step) * step);
};
/** The cheapest thing the smallest place sells. */
function cheapestGood(kit: PricedShop): number {
  const goods = (kit.shop ?? []).filter((thing) => !thing.service);
  const least = Math.min(...goods.filter((thing) => (thing.from ?? 0) === 0).map((thing) => thing.price), Infinity);
  return Math.max(1, Number.isFinite(least) && least > 0 ? least : (goods[0]?.price ?? 1));
}
/** A day's plain food for one, in the kit's smallest coin. */
export function worldMealPrice(kit: PricedShop): number {
  const meal = (kit.shop ?? []).find((thing) => !thing.service && SHOP_ALIASES.provisions!.test(thing.name));
  return meal?.price ?? shopStep(cheapestGood(kit) * 1.5);
}

export function worldSupplyShopGoods(
  kit: PricedShop & { id: string; family?: string },
): Array<{ name: string; price: number; from: number; service?: boolean }> {
  const f = worldKitWords(FAMILY, kit) ?? FAMILY.fantasy!;
  const goods = (kit.shop ?? []).filter((thing) => !thing.service);
  if (!goods.length) return [];
  const base = cheapestGood(kit);
  const have = new Set(goods.map((thing) => thing.name.toLowerCase()));
  const round = shopStep;
  // the rest is priced off a day's food (loop panel r3: off the cheapest good, a 1920s matchbook, a tent was 12 cents)
  const meal = worldMealPrice(kit);
  return [
    // the food a party sets out with, also beside a kit's own meal: a story buys more of what it carries
    { name: packedFood(kit, f.food), price: meal, from: 0 },
    // a kit that already sells a torch sells that as the light
    ...(goods.some((thing) => SHOP_ALIASES.light!.test(thing.name))
      ? []
      : [{ name: f.light, price: round(Math.max(base, meal / 3)), from: 0 }]),
    { name: f.tent, price: round(meal * 8), from: 1 },
    ...f.upkeep.map(([, item]) => ({ name: item, price: round(meal * 2), from: 1 })),
  ].filter((thing) => !have.has(thing.name.toLowerCase()));
}

/** Of these goods, the food a party sets out with where the shop has a meal of its own too: the same food twice says
 *  nothing more of what things cost, so everyday prices leave it out. */
export function worldSecondMeals(names: readonly string[]): Set<string> {
  const packed = new Set(Object.values(FAMILY).map((each) => each.food.toLowerCase()));
  const other = names.some((name) => SHOP_ALIASES.provisions!.test(name) && !packed.has(name.toLowerCase()));
  return new Set(other ? names.filter((name) => packed.has(name.toLowerCase())) : []);
}

/** The word a vehicle for sale is named after, of a way's `needs`: the plain vehicle where the list has one. */
const VEHICLE_WORDS = [
  "boat",
  "shuttle",
  "starship",
  "motorcar",
  "car",
  "carriage",
  "bicycle",
  "motorbike",
  "aerodyne",
  "flying sword",
  "airplane",
];
const VEHICLE_NAMES: Record<string, string> = { boat: "Sailing boat", car: "Used car", ship: "Sailing ship" };
/** Its price in days of one member's food (loop panel r3: priced off the dearest good, a 1920s motorcar was 7000
 *  shifts): with the whole party working shifts and filling orders, a bicycle is a couple of weeks away, a car or
 *  a boat a season, a starship a long campaign. */
const VEHICLE_PRICE: Record<string, number> = {
  bicycle: 15,
  bike: 15,
  motorbike: 60,
  carriage: 60,
  horse: 60,
  camel: 60,
  pony: 40,
  mule: 30,
  boat: 60,
  car: 100,
  motorcar: 100,
  "flying sword": 150,
  shuttle: 120,
  ship: 200,
  aerodyne: 300,
  airplane: 400,
  starship: 500,
};

/**
 * The vehicles a settlement sells (the owner 2026-12-19: big stations sell ships, other settings cars and boats
 * the same way): one for each of the kit's ways of travel that needs something owned, named so that its name
 * holds a word the way needs (whole words, overworld.ts worldWayNeeds), so buying it opens that way. A way an
 * earlier vehicle already opens gets none of its own (a starship also flies the freighter routes). Cheap ones
 * from a village up, fast ones from a town, flying and star-going ones only in the largest places.
 */
export function worldVehicleShopGoods(kit: {
  id?: string;
  family?: string;
  variant?: string;
  shop?: ReadonlyArray<{ name: string; price: number; from?: number; service?: boolean }>;
  travel?: ReadonlyArray<{ id?: string; label: string; crosses?: string; speed?: number; needs?: readonly string[] }>;
  sizes?: readonly unknown[];
}): Array<{
  name: string;
  price: number;
  from: number;
  service?: undefined;
  vehicle: true;
  ship?: true;
  way?: string;
  ways: string[];
  /** Its price in days of plain food, for a market with prices of its own. */
  days: number;
  /** The words that name one in an order: a horse, a pony. */
  words: string[];
}> {
  const goods = (kit.shop ?? []).filter((thing) => !thing.service);
  if (!goods.length) return [];
  // a day's food for one, as the shop sells it (worldSupplyShopGoods): the kit's own meal, else half again its
  // cheapest everyday good
  const cheapest = Math.max(
    1,
    Math.min(...goods.filter((thing) => (thing.from ?? 0) === 0).map((thing) => thing.price), Infinity) ||
      goods[0]!.price,
  );
  const base =
    goods.find((thing) => SHOP_ALIASES.provisions!.test(thing.name))?.price ?? Math.max(1, Math.round(cheapest * 1.5));
  const top = Math.max(1, (kit.sizes?.length ?? 4) - 1);
  const ways = [...(kit.travel ?? [])]
    .filter((way) => way.needs?.length)
    .sort((a, b) => (a.speed ?? 1) - (b.speed ?? 1));
  const out: Array<{
    name: string;
    price: number;
    from: number;
    service?: undefined;
    vehicle: true;
    ship?: true;
    way?: string;
    ways: string[];
    days: number;
    words: string[];
  }> = [];
  const opens = (name: string, needs: readonly string[]) =>
    needs.some((word) => new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(name));
  // Ships (the owner 2027-01-01: ships are bought, sold and upgraded): a way over the water, or any of a space setting's
  // own, that a ship opens is sold as the setting's four hull classes (ships.ts), small ones from a village up and the two
  // largest only in the largest places, each opening every such way (a shuttle only the short runs).
  const line = shipLineOf(kit);
  const means = SHIP_LINE_INFO[line].means;
  const shipWay = (way: (typeof ways)[number]) =>
    (way.crosses === "water" || line === "space") &&
    way.needs!.some((need) => need === means || need === "ship" || need === "starship" || need === "boat");
  const shipWays = ways.filter(shipWay);
  if (shipWays.length) {
    for (const hull of SHIP_LINE_INFO[line].classes) {
      const opened =
        line === "space" && hull.size === 1 ? shipWays.filter((way) => way.needs!.includes("shuttle")) : shipWays;
      const price = base * hull.price;
      const step = price >= 1000 ? 50 : price >= 100 ? 10 : 1;
      out.push({
        name: hull.label,
        price: Math.max(1, Math.round(price / step) * step),
        from: hull.size === 1 ? Math.min(1, top) : hull.size === 2 ? Math.min(2, top) : top,
        vehicle: true,
        ship: true,
        ...(opened[0]?.id ? { way: opened[0].id } : {}),
        ways: opened.flatMap((each) => (each.id ? [each.id] : [])),
        days: hull.price,
        words: [hull.label.toLowerCase(), ...(hull.words ?? [])],
      });
    }
  }
  for (const way of ways) {
    const needs = way.needs!;
    if (shipWays.includes(way)) continue;
    if (out.some((each) => opens(each.name, needs))) continue;
    // The setting's own shop sells one at its own price: a horse went for 3 silver beside the list's riding horse of 25
    // gold (Turn-Based playtest N110, 2027-01-02).
    const listed = goods.find((thing) => opens(thing.name.split(/\s/u).at(-1)!, needs));
    if (listed) {
      out.push({
        name: listed.name,
        price: listed.price,
        from: Math.min(listed.from ?? 0, top),
        vehicle: true,
        ...(way.id ? { way: way.id } : {}),
        ways: (kit.travel ?? []).flatMap((each) =>
          each.id && each.needs?.length && opens(listed.name, each.needs) ? [each.id] : [],
        ),
        days: Math.max(1, Math.round(listed.price / base)),
        words: needs.filter((each) => !/\b(?:passage|berth|ticket)$/i.test(each)),
      });
      continue;
    }
    const word =
      (way.crosses === "water" && needs.includes("boat") ? "boat" : undefined) ??
      VEHICLE_WORDS.find((each) => needs.includes(each)) ??
      needs.find((each) => !/^(passage|berth|ticket|plane ticket|air ticket)$/i.test(each)) ??
      needs[0]!;
    const name = VEHICLE_NAMES[word] ?? word.charAt(0).toUpperCase() + word.slice(1);
    const speed = way.speed ?? 1;
    const times =
      VEHICLE_PRICE[word] ??
      (way.crosses === "any" ? 300 : speed >= 20 ? 500 : way.crosses === "water" ? 60 : speed <= 3 ? 15 : 100);
    const wheels = /^(bicycle|bike|motorbike|motorcar|car)$/.test(word);
    const from =
      way.crosses === "any" || (speed >= 20 && !wheels) || times >= 300 ? top : times > 20 ? Math.min(2, top) : 1;
    const price = base * times;
    const step = price >= 1000 ? 50 : price >= 100 ? 10 : 1;
    // every way of the kit this vehicle's name opens (a starship flies the freighter routes too)
    const ways = (kit.travel ?? [])
      .filter((each) => each.id && each.needs?.length && opens(name, each.needs))
      .map((each) => each.id!);
    out.push({
      name,
      price: Math.max(1, Math.round(price / step) * step),
      from,
      vehicle: true,
      ...(way.id ? { way: way.id } : {}),
      ways,
      days: times,
      words: needs.filter((each) => !/\b(?:passage|berth|ticket)$/i.test(each)),
    });
  }
  return out;
}

/** The repair materials for the setting's ships (ships/repair.ts), sold from a village up where a ship can sail: two
 *  days of one member's food a piece. None where no way needs a ship. */
export function worldShipMendsGoods(kit: Parameters<typeof worldVehicleShopGoods>[0]): Array<{
  name: string;
  price: number;
  from: number;
  service?: undefined;
}> {
  const ships = worldVehicleShopGoods(kit).filter((good) => good.ship);
  if (!ships.length) return [];
  const goods = (kit.shop ?? []).filter((thing) => !thing.service);
  const cheapest = Math.max(
    1,
    Math.min(...goods.filter((thing) => (thing.from ?? 0) === 0).map((thing) => thing.price), Infinity) ||
      goods[0]!.price,
  );
  const base =
    goods.find((thing) => SHOP_ALIASES.provisions!.test(thing.name))?.price ?? Math.max(1, Math.round(cheapest * 1.5));
  const top = Math.max(1, (kit.sizes?.length ?? 4) - 1);
  return [{ name: SHIP_LINE_INFO[shipLineOf(kit)].mends, price: Math.max(1, base * 2), from: Math.min(1, top) }];
}

/** The supplies in force: a ruleset's own where it declares any, else the setting's. */
export function worldSupplies(
  game: GameWorld,
  definition?: RulesetDefinition | null,
  nameOf?: (ref: string) => string | undefined,
  /** What the ruleset's own goods are called: its rations, torches and tents count beside the setting's (Sonnet
   *  Pathfinder playtest, 2026-12-26: camp said no tent and no provisions with both in the bags). */
  goods: readonly string[] = [],
): WorldSupply[] {
  const declared = definition?.items?.supplies;
  if (declared?.length) {
    const name = (ref: string) => nameOf?.(ref) ?? ref.split("/")[1]!.replace(/-/g, " ");
    return declared.map((supply) => ({
      id: supply.id,
      label: supply.label ?? supply.id.replace(/_/g, " "),
      names: supply.items.map(name),
      use: supply.use,
      per: supply.per,
      count: supply.count,
      every: supply.every ?? 1,
      ...(supply.kept ? { kept: true } : {}),
      ...(supply.harsh ? { harsh: { habitats: [...supply.harsh.habitats], times: supply.harsh.times } } : {}),
      ...(supply.vehicles ? { vehicles: [...supply.vehicles] } : {}),
      out: {
        effects: [...supply.out.effects],
        ...(supply.out.puts ? { condition: supply.out.puts } : {}),
        after: supply.out.after,
      },
      start: 0,
    }));
  }
  const family = worldKitArtFamily(game.kit) ?? "fantasy";
  const f = worldKitWords(FAMILY, game.kit) ?? FAMILY.fantasy!;
  // a city's people set out with no tent on their back: they sleep in rooms, and a shop sells one to who wants it
  // (Sonnet 1920s and modern playtests, 2026-12-23: an ambulance medic began with a tent and eighteen batteries)
  const town = (family === "modern" || family === "jazz_age") && worldKitWordsFamily(game.kit) !== "frontier";
  // plain cooking is eaten first, then the rations, and a fine meal only when nothing else is left
  const meals = worldMeals(game);
  const torch = worldRecipeOutputName(game, "torch");
  const shopped = (id: string) =>
    (game.kit.shop ?? [])
      .filter((thing) => !thing.service && SHOP_ALIASES[id]!.test(thing.name))
      .map((thing) => thing.name);
  const own = (id: string) => goods.filter((name) => SHOP_ALIASES[id]!.test(name));
  const harsh = { habitats: family === "wasteland" ? ("all" as const) : ["desert"], times: 2 };
  // A kit that sells drinking water of its own counts it as a supply of its own (playtest 20: a week's walk in the
  // wasteland ate 18 tins and left all 7 Clean Water untouched). Then the heat doubles water, not food.
  const water = shopped("water");
  return [
    {
      id: "provisions",
      label: "Provisions",
      names: [
        ...new Set([
          ...meals.plain,
          ...shopped("provisions"),
          ...own("provisions"),
          f.food,
          ...FIGHT_RATIONS,
          ...meals.fine,
        ]),
      ],
      stock: packedFood(game.kit, f.food),
      use: "day",
      per: "member",
      count: 1,
      every: 1,
      ...(water.length ? {} : { harsh }),
      out: { effects: ["no-recovery"], condition: f.starving, after: 2 },
      // a week's food (the owner 2026-12-18: real distances, so a party sets out for a week), and what a city kitchen
      // holds (Sonnet slice-of-life playtest, 2026-12-25: three flatmates began with 21 tins)
      start: town ? 2 : 7,
    },
    ...(water.length
      ? [
          {
            id: "water",
            label: "Water",
            names: water,
            use: "day",
            per: "member",
            count: 1,
            every: 1,
            harsh,
            out: { effects: ["no-recovery"], condition: "Parched", after: 1 },
            start: 7,
          } satisfies WorldSupply,
        ]
      : []),
    {
      id: "light",
      label: "Light",
      names: [...new Set([...(torch ? [torch] : []), ...shopped("light"), ...own("light"), f.light])],
      use: "dark",
      per: "party",
      count: 1,
      every: 3,
      out: { effects: ["short-sight", "more-ambush"], after: 0 },
      start: town ? 2 : 18, // about a week of nights; townsfolk start with a couple
    },
    {
      id: "tent",
      label: "Tent",
      names: [...new Set([f.tent, ...own("tent")])],
      use: "rest",
      per: "party",
      count: 1,
      every: 1,
      kept: true,
      out: { effects: ["half-rest"], after: 0 },
      start: town ? 0 : 1,
    },
    ...f.upkeep.map(([label, item, vehicles, every], index): WorldSupply => ({
      id: index ? `upkeep_${index}` : "upkeep",
      label,
      names: [item],
      use: "distance",
      per: "vehicle",
      count: 1,
      every,
      vehicles,
      out: { effects: ["no-travel"], after: 0 },
      start: 3,
    })),
  ];
}

/** The count of supplies kept in metadata (`gameSupplies`): minutes away and in the dark not yet used up, cells a
 *  vehicle supply went, and how many uses each supply has gone short in a row. */
export interface WorldSupplyState {
  started?: boolean;
  /** The vehicle supplies a first stock was given of. */
  fuelled?: string[];
  away: number;
  dark: number;
  cells: Record<string, number>;
  short: Record<string, number>;
}

export function worldSupplyState(stored: unknown): WorldSupplyState {
  const s = (stored && typeof stored === "object" ? stored : {}) as Partial<WorldSupplyState>;
  return {
    ...(s.started ? { started: true } : {}),
    ...(Array.isArray(s.fuelled) ? { fuelled: s.fuelled.map(String) } : {}),
    away: Number(s.away) || 0,
    dark: Number(s.dark) || 0,
    cells: { ...(s.cells ?? {}) },
    short: { ...(s.short ?? {}) },
  };
}

/** Whether a vehicle supply feeds a means (an item or a way name), by a whole word. */
export function worldSupplyFeeds(supply: WorldSupply, means: string): boolean {
  const words = new Set(
    means
      .toLowerCase()
      .split(/[^a-z-]+/)
      .filter(Boolean),
  );
  return (supply.vehicles ?? []).some((word) => words.has(word));
}

export interface WorldSupplyOccasion {
  /** Party members it is counted for. */
  members: number;
  /** Minutes spent away from a settlement (walking, roaming, camping, a waystone's step). */
  awayMinutes?: number;
  /** Minutes in the dark. */
  darkMinutes?: number;
  /** A rest taken out on the land. */
  rest?: boolean;
  /** A night in a room, which needs no tent: whoever is hungry still eats what is in the bags. */
  eats?: boolean;
  /** That rest was under a roof (aboard a ship): nothing to pitch, so no tent is missed. */
  sheltered?: boolean;
  /** Map cells a vehicle went, by the vehicle (its means' name). */
  vehicleCells?: Array<{ means: string; cells: number }>;
  /** The share (0..1) of the way that lay on each habitat, for harsh supplies. */
  habitatShare?: (habitats: string[] | "all") => number;
  /** Vehicles the party owns, by item name (for a first grant of their upkeep). */
  vehicles?: string[];
}

export interface WorldSupplyOutcome {
  state: WorldSupplyState;
  take: Array<{ name: string; count: number }>;
  add: Array<{ name: string; count: number }>;
  lines: string[];
  /** Effects in force after this occasion. */
  effects: RulesetSupplyOut[];
  conditions: string[];
  /** A rest out without its kept supply: what it gives instead. */
  rest?: "half" | "none";
}

const EFFECT_WORDS: Record<RulesetSupplyOut, string> = {
  "no-recovery": "rests restore nothing",
  "half-rest": "rests restore half",
  "short-sight": "the party sees less far",
  "more-ambush": "ambushes come more often",
  "no-travel": "the vehicle cannot be used",
};

/** The upkeep a vehicle comes with the first time the party has one of its kind. Its ship is often named only in the
 *  game's opening, after the party's stores were given (Sonnet space playtest, 2026-12-25: a freighter with no fuel, and
 *  "No route" to every world). */
export function worldSupplyFirstFuel(
  supplies: readonly WorldSupply[],
  state: WorldSupplyState,
  vehicles: readonly string[],
): WorldSupply[] {
  return supplies.filter(
    (supply) =>
      supply.per === "vehicle" &&
      !!supply.start &&
      !state.fuelled?.includes(supply.id) &&
      vehicles.some((name) => worldSupplyFeeds(supply, name)),
  );
}

/** Use supplies up for one occasion: what to take from the bags, what to add the first time (a starting stock),
 *  the lines for the Game Master and what running short does now. */
export function worldSupplyTick(
  supplies: readonly WorldSupply[],
  stored: WorldSupplyState,
  held: (name: string) => number,
  at: WorldSupplyOccasion,
): WorldSupplyOutcome {
  const state = worldSupplyState(stored);
  const take: WorldSupplyOutcome["take"] = [];
  const add: WorldSupplyOutcome["add"] = [];
  const lines: string[] = [];
  const members = Math.max(1, at.members);
  const have = new Map<string, number>();
  const count = (name: string) => have.get(name) ?? Math.max(0, held(name));
  const first = !state.started;
  const fuel = worldSupplyFirstFuel(supplies, state, at.vehicles ?? []);
  if (first || fuel.length) {
    state.started = true;
    if (fuel.length) state.fuelled = [...(state.fuelled ?? []), ...fuel.map((supply) => supply.id)];
    for (const supply of supplies) {
      if (!supply.start || (supply.per === "vehicle" ? !fuel.includes(supply) : !first)) continue;
      const n = supply.start * (supply.per === "member" ? members : 1);
      const name = supply.stock ?? supply.names.at(-1)!;
      // What their own kits hold of it counts, by whatever name: ten torches and a week's rations from the rulebook came
      // on top of 18 oil and 14 rations, 60 pounds of it (Sonnet D&D and Old-School playtests, 2026-12-27).
      const own = [...new Set([...supply.names, name])].reduce((sum, each) => sum + count(each), 0);
      if (own >= n) continue;
      add.push({ name, count: n - own });
      have.set(name, count(name) + n - own);
    }
    if (add.length) lines.push(`set out with ${add.map((each) => `${each.count} × ${each.name}`).join(", ")}`);
  }
  let rest: WorldSupplyOutcome["rest"];
  const use = (supply: WorldSupply, needed: number, why: string, perUse = needed) => {
    if (needed <= 0) return;
    let left = needed;
    for (const name of supply.names) {
      const n = Math.min(left, count(name));
      if (n <= 0) continue;
      take.push({ name, count: n });
      have.set(name, count(name) - n);
      left -= n;
    }
    const used = needed - left;
    if (used) lines.push(`used ${used} × ${supply.label.toLowerCase()} (${why})`);
    if (left > 0) {
      state.short[supply.id] = (state.short[supply.id] ?? 0) + Math.max(1, Math.ceil(left / Math.max(1, perUse)));
      lines.push(
        `ran short of ${supply.label.toLowerCase()}: ${supply.out.effects.map((e) => EFFECT_WORDS[e]).join(", ") || "no effect yet"}`,
      );
    } else delete state.short[supply.id];
  };
  for (const supply of supplies) {
    const heads = supply.per === "member" ? members : 1;
    if (supply.use === "day" && at.awayMinutes) {
      state.away += at.awayMinutes;
      const days = Math.floor(state.away / 1440);
      if (days > 0) {
        state.away -= days * 1440;
        const share = supply.harsh ? (at.habitatShare?.(supply.harsh.habitats) ?? 0) : 0;
        const times = 1 + share * ((supply.harsh?.times ?? 1) - 1);
        use(
          supply,
          Math.ceil(days * heads * supply.count * times),
          `${days} day${days > 1 ? "s" : ""}${share >= 0.5 ? ", harsh land" : ""}`,
          Math.ceil(heads * supply.count * times),
        );
      }
    } else if (supply.use === "dark" && at.darkMinutes) {
      state.dark += at.darkMinutes;
      const uses = Math.floor(state.dark / (supply.every * 60));
      if (uses > 0) {
        state.dark -= uses * supply.every * 60;
        use(supply, uses * heads * supply.count, `${uses * supply.every} h in the dark`);
      }
    } else if (supply.use === "rest" && at.rest && !(supply.kept && at.sheltered)) {
      if (supply.kept) {
        const n = supply.names.reduce((sum, name) => sum + count(name), 0);
        if (n >= supply.count * heads) delete state.short[supply.id];
        else {
          state.short[supply.id] = (state.short[supply.id] ?? 0) + 1;
          lines.push(`rested without a ${supply.label.toLowerCase()}`);
          if (supply.out.effects.includes("no-recovery")) rest = "none";
          else if (supply.out.effects.includes("half-rest") && rest !== "none") rest = "half";
        }
      } else use(supply, heads * supply.count, "a rest");
    } else if (supply.use === "distance" && at.vehicleCells?.length) {
      for (const leg of at.vehicleCells) {
        if (!worldSupplyFeeds(supply, leg.means)) continue;
        const key = supply.id;
        state.cells[key] = (state.cells[key] ?? 0) + leg.cells;
        const uses = Math.floor(state.cells[key]! / supply.every);
        if (uses > 0) {
          state.cells[key]! -= uses * supply.every;
          use(supply, uses * supply.count, `${uses * supply.every} cells by ${leg.means.toLowerCase()}`);
        }
      }
    }
  }
  // Whoever makes camp hungry with food in the bags eats it there, and does not wait for the day to turn (space playtest,
  // 2027-01-02: a ration pack lay in the bags while the party starved). Less than everybody's share holds the worst off.
  if (at.rest || at.eats)
    for (const supply of supplies) {
      const short = state.short[supply.id] ?? 0;
      if (supply.use !== "day" || supply.kept || !short) continue;
      const share = Math.max(1, Math.ceil((supply.per === "member" ? members : 1) * supply.count));
      let left = share;
      for (const name of supply.names) {
        const n = Math.min(left, count(name));
        if (n <= 0) continue;
        take.push({ name, count: n });
        have.set(name, count(name) - n);
        left -= n;
      }
      if (left === share) continue;
      lines.push(`ate ${share - left} × ${supply.label.toLowerCase()} after going hungry`);
      if (left > 0) state.short[supply.id] = Math.min(short, Math.max(1, supply.out.after));
      else {
        delete state.short[supply.id];
        state.away = 0;
      }
    }
  // A rest out with no food: nothing restored.
  if (at.rest) {
    for (const supply of supplies) {
      if (supply.kept || !state.short[supply.id]) continue;
      if (supply.out.effects.includes("no-recovery")) rest = "none";
      else if (supply.out.effects.includes("half-rest") && rest !== "none") rest = "half";
    }
  }
  const { effects, conditions } = worldSupplyEffects(supplies, state);
  for (const supply of supplies) {
    const short = state.short[supply.id] ?? 0;
    if (supply.out.condition && short > supply.out.after && short - 1 <= supply.out.after)
      lines.push(
        `the party is now ${supply.out.condition}${supply.start ? " (max stamina capped until a full meal and a rest)" : ""}`,
      );
  }
  // Running low: under a day's food, the last light.
  for (const supply of supplies) {
    if (supply.kept || supply.use === "distance" || state.short[supply.id]) continue;
    const left = supply.names.reduce((sum, name) => sum + count(name), 0);
    const perUse = (supply.per === "member" ? members : 1) * supply.count;
    if (left > 0 && left < perUse * 2) lines.push(`${supply.label.toLowerCase()} running low (${left} left)`);
  }
  return { state, take, add, lines, effects, conditions, ...(rest ? { rest } : {}) };
}

/** What running short does now, from the stored state. */
export function worldSupplyEffects(
  supplies: readonly WorldSupply[],
  state: WorldSupplyState,
): { effects: RulesetSupplyOut[]; conditions: string[] } {
  const effects = new Set<RulesetSupplyOut>();
  const conditions: string[] = [];
  for (const supply of supplies) {
    const short = state.short[supply.id] ?? 0;
    if (short <= 0 || supply.kept) continue;
    supply.out.effects.forEach((effect) => effects.add(effect));
    if (supply.out.condition && short > supply.out.after) conditions.push(supply.out.condition);
  }
  return { effects: [...effects], conditions };
}

/** Vehicles with no upkeep left stand: item names the party holds that such a supply feeds are left out of
 *  the means fast travel counts. */
export function worldSupplyStandingVehicles(
  supplies: readonly WorldSupply[],
  held: (name: string) => number,
  names: readonly string[],
): Set<string> {
  const out = new Set<string>();
  for (const supply of supplies) {
    if (supply.use !== "distance" || !supply.out.effects.includes("no-travel")) continue;
    if (supply.names.some((name) => held(name) > 0)) continue;
    for (const name of names) if (worldSupplyFeeds(supply, name)) out.add(name);
  }
  return out;
}

/** How far the party sees (the fog of war's radius, in map cells): light sets it at night or underground,
 *  and running short of light (or carrying none in the dark) shrinks it. */
export function worldSightRadius(base: number, dark: boolean, lit: boolean): number {
  if (!dark) return base;
  return lit ? base : Math.max(1, base * 0.5);
}
