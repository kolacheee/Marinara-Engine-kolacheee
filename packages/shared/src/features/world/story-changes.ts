// What a story does to the world and its people beyond its own scenes (the owner, 2026-12-26: whatever the Game Master
// can do, a maker's story can too): each a tag the Game Master writes in play, written by the Engine at its moment.
import { z } from "zod";
import { worldPlaceMap } from "./place-maps.js";
import { WEATHER_TYPES } from "../combat-conditions.js";
import { GAME_HURT_PARTS } from "../game-hurts.js";
import { promptSafeText } from "../../schemas/prompt-safe-text.js";
import { WORLD_SUCCESSIONS } from "./chronicle.js";
import { WORLD_DEAR } from "./dearth.js";
import { GAME_LIGHT_HOLDS } from "./environment.js";
import type { GameWorld } from "./game-world.js";
import { WORLD_HOME_GAINS, WORLD_HOME_STATUSES } from "./homes.js";
import type { WorldPerson } from "./people.js";
import { WORLD_SERVICE_ENDS, WORLD_SERVICE_PAYS } from "./service.js";

const place = z.string().min(1).max(120);
const person = z.string().min(1).max(40);
const words = (max: number) =>
  promptSafeText(max).refine((value) => !value.includes('"'), "Text cannot contain double quotes");
/** A party member by name; everyone in the party when left out. */
/** Someone of the party: `player`, a companion's id, or a name on a card. Left out, everyone. */
const who = words(80).optional();
/** So much health, half of it or all of it. */
const health = z.union([z.enum(["half", "full"]), z.number().int().min(1).max(100_000)]);

/** How somebody comes to see the party differently: the deeds the Game Master's own tag knows, best first. */
export const STORY_REGARDS = Object.freeze([
  "allied",
  "rescued",
  "helped",
  "complimented",
  "insulted",
  "threatened",
  "attacked",
  "betrayed",
] as const);

/** The actions themselves (Capability API 1.889), one key each. */
export const storyChangeShapes = {
  /** Holds a place's weather and light, or the whole world's, whatever the day; `release` gives them back. */
  sky: {
    sky: z.union([
      z.object({ place: place.optional(), release: z.literal(true) }).strict(),
      z
        .object({
          place: place.optional(),
          weather: z.enum(WEATHER_TYPES).optional(),
          light: z.enum(GAME_LIGHT_HOLDS).optional(),
          note: words(200).optional(),
        })
        .strict()
        .refine((sky) => sky.weather || sky.light, { message: "It needs a weather or a light" }),
    ]),
  },
  /** Lets time pass. */
  pass: {
    pass: z.union([
      z.object({ hours: z.number().int().min(1).max(23) }).strict(),
      z.object({ days: z.number().int().min(1).max(365) }).strict(),
    ]),
  },
  heal: { heal: z.object({ who, amount: health }).strict() },
  /** Costs health outside a fight, never the last of it. */
  harm: {
    harm: z.object({ who, amount: z.union([z.literal("half"), z.number().int().min(1).max(100_000)]) }).strict(),
  },
  /** A lasting injury, or its being healed. */
  injure: {
    injure: z.union([
      z
        .object({
          who,
          part: z.enum(GAME_HURT_PARTS),
          what: words(60).optional(),
          days: z.number().int().min(3).max(60).optional(),
          scar: words(80).optional(),
        })
        .strict(),
      z.object({ who, healed: z.literal(true) }).strict(),
    ]),
  },
  /** A person of the world dies, and who takes up their work. */
  death: {
    death: z
      .object({
        person,
        how: words(200).optional(),
        successor: words(80).optional(),
        relation: z.enum(WORLD_SUCCESSIONS).optional(),
      })
      .strict(),
  },
  /** What two companions are to each other moves. */
  bond: {
    bond: z
      .object({
        a: person,
        b: person,
        by: z.number().int().min(-20).max(20),
        as: words(30).optional(),
        why: words(120).optional(),
      })
      .strict(),
  },
  /** A person of the world sees the party differently. */
  regard: { regard: z.object({ person, for: z.enum(STORY_REGARDS) }).strict() },
  /** A settlement runs short of something, or has food to spare. */
  prices: {
    prices: z
      .object({
        place,
        goods: z.enum(Object.keys(WORLD_DEAR) as [keyof typeof WORLD_DEAR, ...Array<keyof typeof WORLD_DEAR>]),
        cheap: z.literal(true).optional(),
        days: z.number().int().min(1).max(365).optional(),
      })
      .strict()
      .refine((prices) => !prices.cheap || prices.goods === "food", { message: "Only food can be cheap" }),
  },
  /** The party is given a home. */
  home: {
    home: z
      .object({
        what: words(120),
        place,
        who,
        how: z.enum(WORLD_HOME_GAINS).optional(),
        status: z.enum(WORLD_HOME_STATUSES).optional(),
      })
      .strict(),
  },
  /** The party enters somebody's service, rises in it, or it ends. */
  service: {
    service: z.union([
      z.object({ ends: z.enum(WORLD_SERVICE_ENDS) }).strict(),
      z
        .object({
          as: words(80),
          group: words(80),
          rank: words(60).optional(),
          unit: words(80).optional(),
          duty: words(160).optional(),
          pay: z.enum(WORLD_SERVICE_PAYS).optional(),
        })
        .strict(),
    ]),
  },
  /** A tale of the party goes round. */
  tale: {
    tale: z
      .object({
        text: words(200),
        place: place.optional(),
        mood: z.enum(["praise", "shame", "awe"]),
        weight: z.number().int().min(1).max(3).optional(),
      })
      .strict(),
  },
  /** Somebody holds something against the party, or lets it go. */
  grudge: {
    grudge: z.union([
      z.object({ who: words(80), over: words(200) }).strict(),
      z.object({ who: words(80), ends: z.literal(true) }).strict(),
    ]),
  },
  /** A war begins between two groups or lands, or the one going on ends. */
  war: {
    war: z.union([
      z
        .object({ sides: z.tuple([words(80), words(80)]), over: words(200).optional() })
        .strict()
        .refine((war) => war.sides[0].toLowerCase() !== war.sides[1].toLowerCase(), {
          message: "A war needs two different sides",
        }),
      z.object({ ends: z.literal(true) }).strict(),
    ]),
  },
  /** How strong the foes around a town are, or back to the world's own. */
  danger: {
    danger: z.union([
      z.object({ place, reset: z.literal(true) }).strict(),
      z
        .object({
          place,
          low: z.number().int().min(1).max(100),
          high: z.number().int().min(1).max(100),
        })
        .strict()
        .refine((danger) => danger.low <= danger.high, { message: "The lowest level is above the highest" }),
    ]),
  },
  /** A door or a chest of a place's hand-made map is locked no more. */
  unlock: { unlock: z.object({ place, thing: z.string().min(1).max(4) }).strict() },
  /** Whoever holds the building or dungeon the party is in leaves it for good. */
  clear: { clear: z.literal(true) },
} as const;

type Shapes = typeof storyChangeShapes;
type ShapeOf<K extends keyof Shapes> = z.infer<z.ZodObject<Shapes[K]>>;
export type StoryChange = { [K in keyof Shapes]: ShapeOf<K> }[keyof Shapes];
const KEYS = Object.keys(storyChangeShapes) as Array<keyof Shapes>;
/** Which change an action is, if it is one of these. */
export const storyChangeKind = (action: object): keyof Shapes | undefined => KEYS.find((key) => key in action);

/** The places and people of the world a change names, for a script to be checked against. */
export function storyChangeNames(change: StoryChange): { places: string[]; people: string[] } {
  const places: Array<string | undefined> = [];
  const people: string[] = [];
  if ("sky" in change) places.push(change.sky.place);
  else if ("prices" in change) places.push(change.prices.place);
  else if ("home" in change) places.push(change.home.place);
  else if ("tale" in change) places.push(change.tale.place);
  else if ("danger" in change) places.push(change.danger.place);
  else if ("unlock" in change) places.push(change.unlock.place);
  else if ("death" in change) people.push(change.death.person);
  else if ("bond" in change) people.push(change.bond.a, change.bond.b);
  else if ("regard" in change) people.push(change.regard.person);
  return { places: places.filter((each) => each !== undefined), people };
}

const tag = (name: string, values: Record<string, string | number | undefined>, flag = "") =>
  `[${name}:${Object.entries(values)
    .flatMap(([key, value]) => (value === undefined ? [] : [` ${key}="${String(value).replace(/["[\]]/gu, "")}"`]))
    .join("")}${flag ? ` ${flag}` : ""}]`;

export interface StoryChangeTold {
  /** The tag in the reply, answered as the Game Master's own would be. */
  tag?: string;
  /** A tag on the party's own health, which the Engine applies before the reply's other tags. */
  body?: string;
  /** What the Game Master is told of it. */
  tell?: string;
}

/** One change as its tag, and what the Game Master is told: what the Engine has done, so it is told and never tagged a
 *  second time. */
export function storyChangeTold(
  game: GameWorld,
  change: StoryChange,
  personOf: (id: string) => WorldPerson | undefined,
  player: string | undefined,
): StoryChangeTold {
  const placeOf = (id: string | undefined) => (id ? game.world.places.find((each) => each.id === id)?.name : undefined);
  const settled = "The Engine has done this; tell it, and write no tag for it.";
  const whoOf = (who: string | undefined) => (who === "player" ? player : who && (personOf(who)?.name ?? who));
  if ("sky" in change) {
    const { sky } = change;
    const where = placeOf(sky.place) ?? "world";
    const at = sky.place ? `in ${where}` : "everywhere";
    if ("release" in sky)
      return {
        tag: tag("environment", { place: where }, "release"),
        tell: `The weather and the light ${at} are nature's own again. ${settled}`,
      };
    const said = [
      ...(sky.weather ? [`the weather is ${sky.weather.replace(/_/gu, " ")}`] : []),
      ...(sky.light ? [`it is ${sky.light === "dark" ? "dark as night" : sky.light}`] : []),
    ].join(" and ");
    return {
      tag: tag("environment", { place: where, weather: sky.weather, light: sky.light, note: sky.note }),
      tell: `From now on ${said} ${at}, whatever the hour or season${sky.note ? ` (${sky.note})` : ""}. ${settled}`,
    };
  }
  if ("pass" in change) {
    const [unit, count] =
      "days" in change.pass ? (["day", change.pass.days] as const) : (["hour", change.pass.hours] as const);
    return {
      tag: tag("world", { [`${unit}s`]: count }),
      tell: `${count} ${unit}${count === 1 ? " passes" : "s pass"} in this reply. Tell them passing. ${settled}`,
    };
  }
  if ("heal" in change) {
    const { amount } = change.heal;
    const healed = whoOf(change.heal.who);
    return {
      body: tag("mend", { who: healed ?? "party", amount }),
      tell: `${healed ?? "Everyone in the party"} gets ${amount === "full" ? "all their health" : amount === "half" ? "half of their lost health" : `${amount} health`} back. ${settled}`,
    };
  }
  if ("harm" in change) {
    const { amount } = change.harm;
    const harmed = whoOf(change.harm.who);
    return {
      body: tag("harm", { who: harmed ?? "party", amount }),
      tell: `${harmed ?? "Everyone in the party"} loses ${amount === "half" ? "half of their health" : `${amount} health`}, but nobody falls from it. ${settled}`,
    };
  }
  if ("injure" in change) {
    const { injure } = change;
    const one = whoOf(injure.who);
    const hurt = one ?? "Everyone in the party";
    if ("healed" in injure)
      return {
        body: tag("hurt", { who: one ?? "party", healed: "yes" }),
        tell: `${one ? `${hurt}'s injuries are` : "The party's injuries are"} healed. ${settled}`,
      };
    return {
      body: tag("hurt", {
        who: one ?? "party",
        part: injure.part,
        what: injure.what,
        days: injure.days ?? 14,
        scar: injure.scar,
      }),
      tell: `${hurt} is injured: ${injure.what ?? `an injured ${injure.part}`}, about ${injure.days ?? 14} days to heal${injure.scar ? `, and it will leave ${injure.scar}` : ""}. ${settled}`,
    };
  }
  if ("death" in change) {
    const dead = personOf(change.death.person);
    if (!dead?.named) return {};
    const { how, successor, relation } = change.death;
    return {
      tag: tag("world", { died: dead.name, note: how, successor, relation }),
      tell: `${dead.name} dies${how ? `: ${how}` : ""}.${successor ? ` ${successor} takes up their work.` : ""} ${settled}`,
    };
  }
  if ("bond" in change) {
    const [a, b] = [personOf(change.bond.a), personOf(change.bond.b)];
    if (!a?.named || !b?.named) return {};
    const { by, as, why } = change.bond;
    return {
      tag: tag("bond", { a: a.name, b: b.name, by, as, why }),
      tell: `${a.name} and ${b.name} ${by < 0 ? "grow apart" : by > 0 ? "grow closer" : "see each other differently"}${as ? ` (${as} now)` : ""}${why ? `, because ${why}` : ""}. ${settled}`,
    };
  }
  if ("regard" in change) {
    const seen = personOf(change.regard.person);
    if (!seen?.named) return {};
    const worse = STORY_REGARDS.indexOf(change.regard.for) >= STORY_REGARDS.indexOf("insulted");
    return {
      tag: tag("reputation", { npc: seen.name, action: change.regard.for }),
      tell: `${seen.name} thinks ${worse ? "worse" : "better"} of the party now (${change.regard.for.replace(/_/gu, " ")}). ${settled}`,
    };
  }
  if ("prices" in change) {
    const { goods, cheap, days } = change.prices;
    const town = placeOf(change.prices.place);
    if (!town) return {};
    return {
      tag: tag("world", { [cheap ? "cheap" : "dear"]: goods, place: town, days }),
      tell: `${goods === "arms" ? "Weapons and armor are" : `${goods[0]!.toUpperCase()}${goods.slice(1)} is`} ${cheap ? "cheap" : "scarce and costly"} in ${town} now${days ? `, for ${days} days` : ""}. ${settled}`,
    };
  }
  if ("home" in change) {
    const { what, how, status } = change.home;
    const town = placeOf(change.home.place);
    if (!town) return {};
    const owner = whoOf(change.home.who) ?? player;
    return {
      tag: tag("world", { owned: what, place: town, owner, how: how ?? "given", status }),
      tell: `${what} in ${town} is ${owner ? `${owner}'s` : "the party's"} home now. ${settled}`,
    };
  }
  if ("service" in change) {
    const { service } = change;
    if ("ends" in service)
      return {
        tag: tag("world", { service: service.ends }),
        tell: `The party's service ends: they ${service.ends === "left" ? "leave it" : "are turned out"}. ${settled}`,
      };
    const { as, group, rank, unit, duty, pay } = service;
    return {
      tag: tag("world", { service: as, group, rank, unit, duty, pay }),
      tell: `The party serves ${group} now, as ${as}${rank ? `, with the rank of ${rank}` : ""}${unit ? `, leading ${unit}` : ""}. ${settled}`,
    };
  }
  if ("tale" in change) {
    const { text, mood, weight } = change.tale;
    return {
      tag: tag("world", { legend: text, place: placeOf(change.tale.place), mood, by: weight ?? 2 }),
      tell: `A tale goes round about the party from now on: ${text}. ${settled}`,
    };
  }
  if ("grudge" in change) {
    const { grudge } = change;
    return "ends" in grudge
      ? {
          tag: tag("world", { grudge: grudge.who, end: "yes" }),
          tell: `${grudge.who} lets go of what they held against the party. ${settled}`,
        }
      : {
          tag: tag("world", { grudge: grudge.who, over: grudge.over }),
          tell: `${grudge.who} holds it against the party from now on: ${grudge.over}. ${settled}`,
        };
  }
  if ("war" in change) {
    const { war } = change;
    return "ends" in war
      ? { tag: tag("world", { war: "now", peace: "yes" }), tell: `The war is over: there is peace. ${settled}` }
      : {
          tag: tag("world", { war: "new", side: war.sides[0], with: war.sides[1], over: war.over }),
          tell: `War breaks out between ${war.sides[0]} and ${war.sides[1]}${war.over ? ` over ${war.over}` : ""}. ${settled}`,
        };
  }
  if ("danger" in change) {
    const { danger } = change;
    const town = placeOf(danger.place);
    if (!town) return {};
    return "reset" in danger
      ? {
          tag: tag("danger", { place: town }, "reset"),
          tell: `The country around ${town} is as dangerous as it used to be. ${settled}`,
        }
      : {
          tag: tag("danger", { place: town, low: danger.low, high: danger.high }),
          tell: `The country around ${town} has foes of level ${danger.low} to ${danger.high} now. ${settled}`,
        };
  }
  if ("unlock" in change) {
    const { place: id, thing } = change.unlock;
    const where = placeOf(id);
    const map = worldPlaceMap(game, id);
    const named = [...(map?.doors ?? []), ...(map?.chests ?? [])].find((each) => each.id === thing);
    if (!where || !named) return {};
    const what = named.name ?? (thing.startsWith("d") ? "locked door" : "chest");
    return {
      tag: tag("map", { id: thing, place: where }).replace("[map:", "[map: unlock"),
      tell: `The ${what} in ${where} is not locked any more. ${settled}`,
    };
  }
  return {
    tag: "[site: displaced]",
    tell: `Whoever held the place the party is in leaves it for good. ${settled}`,
  };
}
