// What a settlement runs short of or has too much of (the owner, 2026-12-25: a world that acts by itself). A war makes
// food, remedies and arms dear where it is felt; in peace a harvest fails, a sickness goes round or a good year fills the
// stores, a month at a time, by the town and the seed, sooner where times are hard. Shops and the story's prices follow.
import { worldFestivalsOn } from "./calendar.js";
import type { WorldEngineState } from "./engine.js";
import type { GameWorld } from "./game-world.js";
import { worldGatherHash } from "./gather.js";
import { worldWareTrade, type WorldWareTrade } from "./shop-wares.js";
import { WORLD_WAR_PRICES, worldHasStrife, worldWarFelt } from "./war.js";

export const WORLD_DEARTHS = Object.freeze([
  "siege",
  "threatened",
  "wartime",
  "raided",
  "carts",
  "harvest",
  "sickness",
  "arms",
  "water",
  "plenty",
  "festival",
] as const);
export type WorldDearthKind = (typeof WORLD_DEARTHS)[number];
export interface WorldDearth {
  kind: WorldDearthKind;
  /** Price beside the usual, by the trade that sells a thing. */
  times: Partial<Record<WorldWareTrade, number>>;
  /** What water costs beside the usual, where it runs short. */
  water?: number;
}

const DEARTH_DAYS = 28;
const war = (times: number): WorldDearth["times"] => ({
  meal: times,
  remedy: 1 + (times - 1) * 0.6,
  arms: 1 + (times - 1) * 0.4,
});
/** What a settlement is short of, or has too much of: its traders never came, or the story said so (ledger.ts `dear`). */
const SHORT_TIMES: Record<
  "carts" | "raided" | "harvest" | "sickness" | "arms" | "water" | "plenty",
  WorldDearth["times"]
> = {
  carts: war(1.3),
  raided: war(1.5),
  harvest: { meal: 1.6 },
  sickness: { remedy: 1.7 },
  arms: { arms: 1.35 },
  water: {},
  plenty: { meal: 0.7 },
};
/** What the Game Master may say is dear or cheap in a settlement, as the kind of shortage it is. */
export const WORLD_DEAR = { food: "harvest", remedies: "sickness", arms: "arms", water: "water" } as const;
const WATER_TIMES = 2.5;
const WATER = /\bwater\b/iu;
const idOf = (id: string) => [...id].reduce((sum, each) => (sum * 31 + each.charCodeAt(0)) % 1_000_003, 7);

/** How a settlement's shelves stand on a day, or undefined when they are as usual. */
export function worldTownDearth(
  game: GameWorld,
  state: Pick<WorldEngineState, "wars" | "keepers" | "held" | "fortune" | "short" | "day">,
  townId: string,
  day: number,
): WorldDearth | undefined {
  const fought = worldWarFelt(game, state, townId);
  if (fought) return { kind: fought, times: war(WORLD_WAR_PRICES[fought]) };
  const short = state.short?.[townId];
  if (short && short.until > state.day)
    return {
      kind: short.kind,
      times: SHORT_TIMES[short.kind],
      ...(short.kind === "water" ? { water: WATER_TIMES } : {}),
    };
  if (worldFestivalsOn(game, day, townId).some((feast) => !feast.away))
    return { kind: "festival", times: { meal: 0.75 } };
  // The first weeks of a game are as its price list says.
  const month = Math.floor((day - 1) / DEARTH_DAYS + worldGatherHash(game.seed, idOf(townId), 83));
  if (day <= 7 || month < 0) return undefined;
  const roll = worldGatherHash(game.seed, idOf(townId), month, 89);
  const hard = (state.fortune[townId] ?? 50) < 34 ? 1.6 : 1;
  if (roll < 0.08 * hard) return { kind: "harvest", times: SHORT_TIMES.harvest };
  if (roll < 0.14 * hard) return { kind: "sickness", times: SHORT_TIMES.sickness };
  if (worldHasStrife(game) && roll < 0.18 * hard) return { kind: "arms", times: SHORT_TIMES.arms };
  return roll > 0.9 && hard === 1 ? { kind: "plenty", times: SHORT_TIMES.plenty } : undefined;
}

/** What a thing costs there beside the usual. */
export const worldDearthTimes = (dearth: WorldDearth | undefined, name: string, category = ""): number =>
  (WATER.test(name) ? dearth?.water : undefined) ?? dearth?.times[worldWareTrade(name, category)] ?? 1;

const TOLD: Record<WorldDearthKind, string> = {
  siege: "nothing comes in, and food costs two or three times the usual",
  threatened: "people are laying in food, and prices climb by the day",
  wartime: "the war takes its share, and food and remedies are a little dearer",
  raided: "raiders took what they could carry, and what is left is dear",
  carts: "a caravan expected here never came in, and what it carried is short and dear",
  harvest: "food is short here this month (a failed harvest, a blight, late carts), and dear",
  sickness: "a sickness is going round, and remedies are short and dear",
  arms: "somebody has been buying up arms here, and what is left is dear",
  water: "water is short here and rationed, and it costs two or three times the usual",
  festival: "it is a feast day, and food and drink are cheap in the streets",
  plenty: "the stores are full here this month, and food is cheap",
};
/** For the Game Master. */
export const worldDearthLine = (dearth: WorldDearth): string =>
  `- The shops here: ${TOLD[dearth.kind]}. The prices the Engine gives already count it. Goods brought in from elsewhere are welcome, and somebody here would pay for them.`;
