// Phase 9 step C: a reserve posted at a company place works a day at a time as the clock passes.
import assert from "node:assert/strict";
import {
  companyBathAsk,
  companyBathDay,
  companyBathReason,
  companyBathSizeReason,
  buildingLayoutWith,
  buildingRoomMissing,
  buildingRoomUseOf,
  buildingLayoutWords,
  companyBathSizeAsk,
  companyJobDay,
  companyBusinessCustomers,
  companyBusinessDay,
  companyDrinkLaw,
  COMPANY_RAID_ODDS,
  COMPANY_RIVAL_HIT,
  companyTradeWords,
  COMPANY_TRADES,
  companyGoodUses,
  companyTradeReason,
  companyJobBlocked,
  companyCapacity,
  companyJobReason,
  companyPermitAsk,
  companyCartRisk,
  companyTheftRisk,
  companyContext,
  createMarinaraCardProgression,
  MARINARA_PARTY_TEMPERAMENTS,
  readMarinaraCardProgression,
  settleCompany,
  companyGoodTags,
  companyMenuAfter,
  companyMenuToday,
  companySignatureReady,
  companyMenuNews,
  companyMenuWants,
  COMPANY_SOLD_OUT_HIT,
  companySellers,
  companyHerdDay,
  companyHerdTend,
  companyButcher,
  companyAnimalRoom,
  companyAnimalsOf,
  COMPANY_HUNGRY_DIE,
  type CompanyHerd,
  companySupplyDay,
  companyBusinessLine,
  companyContractsBroken,
  COMPANY_CONTRACT_OFF,
  COMPANY_BORED_FLOOR,
  COMPANY_TASTE_MATCH,
  type CompanyMenu,
  type CompanyBuilding,
  type CompanyJobWorld,
  type GameCompany,
  type GameReserve,
  type WorldRecipe,
} from "../../../packages/shared/src/index.js";

const building: CompanyBuilding = {
  placeId: "town",
  words: "Workshop",
  owners: ["Hero"],
  how: "bought",
  price: 10,
  day: 1,
  kind: "storefront",
  stations: ["forge"],
  shop: true,
  rentPerMonth: 0,
  nextRentDay: 999,
};
const ingot: WorldRecipe = {
  id: "ingot",
  station: "town",
  skill: "smithing",
  difficulty: 2,
  minutes: 60,
  inputs: [{ item: "Iron ore", count: 3 }],
  output: { item: "Iron ingot", count: 1 },
};
const knife: WorldRecipe = {
  id: "knife",
  station: "forge",
  skill: "smithing",
  difficulty: 3,
  minutes: 120,
  graded: true,
  inputs: [{ item: "Iron ingot", count: 1 }],
  output: { item: "Iron knife", count: 1 },
};
const fresh = (items: GameCompany["stashes"][string]["items"], money = 0): GameCompany => ({
  buildings: [building],
  stashes: { town: { items, money, orders: [] } },
  members: {},
  supplies: [],
  currency: [],
});
const ada: GameReserve = { id: "npc:ada", name: "Ada", card: null, post: { kind: "place", placeId: "town" } };
const jobs: CompanyJobWorld = {
  seed: 7,
  places: {
    town: {
      townId: "town",
      rank: 2,
      gather: [{ kind: "ore", item: "Iron ore", rare: "Silver nugget", difficulty: 1 }],
      recipes: [ingot, knife],
      worth: { "Iron ore": 0.2, "Silver nugget": 1, "Iron ingot": 1, "Iron knife": 3, Rations: 1 },
      taste: { wants: [], plenty: [] },
      dayFood: 10,
      workRate: 2,
    },
  },
  skills: { ada: { smithing: 400 } },
  loyalty: {},
  magic: true,
  market: {},
  supplies: ["Rations"],
};
const day = (company: GameCompany, job: Parameters<typeof companyJobDay>[0]["job"], inventory = [] as never[]) =>
  companyJobDay({ company, reserve: ada, job, inventory, world: jobs, day: 3, market: {} });

// Gathering needs the tool: with none, nothing; with a pick in the stash, ore comes in.
let company = fresh([]);
assert.equal(companyJobBlocked(company, ada, { kind: "gather" }, jobs.places.town, []), "needs-tool");
assert.equal(day(company, { kind: "gather" }).day.stopped, "needs-tool");
company = fresh([{ id: "pick", name: "Miner's pick", quantity: 1 }]);
const gathered = day(company, { kind: "gather" });
const ore = company.stashes.town!.items.filter((s) => s.name !== "Miner's pick");
assert.ok(ore.length && ore.every((s) => s.name === "Iron ore" || s.name === "Silver nugget"), JSON.stringify(ore));
assert.ok(Object.values(gathered.day.made).reduce((a, b) => a + b, 0) >= 8, "a day's takes, not one");
// With tools for two things, a gatherer brings what a crafter posted here is short of, and leaves a full pile be.
{
  const both: CompanyJobWorld = {
    ...jobs,
    places: {
      town: {
        ...jobs.places.town!,
        gather: [
          { kind: "timber", item: "Firewood", rare: "Heartwood", difficulty: 1 },
          { kind: "ore", item: "Iron ore", rare: "Silver nugget", difficulty: 1 },
        ],
      },
    },
    skills: { ada: { woodcutting: 400 } },
  };
  const brings = (piled: number, smith: boolean, item?: string) => {
    const held = fresh([
      { id: "pick", name: "Miner's pick", quantity: 1 },
      { id: "axe", name: "Axe", quantity: 1 },
      ...(piled ? [{ id: "wood", name: "Firewood", quantity: piled }] : []),
    ]);
    const bea: GameReserve = { ...ada, id: "npc:bea", name: "Bea" };
    if (smith)
      held.members["npc:bea"] = {
        since: 0,
        wagePerDay: 0,
        morale: 50,
        job: { kind: "craft", station: "forge", recipe: "ingot" },
      };
    const args = {
      company: held,
      reserve: ada,
      job: { kind: "gather" as const, item },
      inventory: [],
      day: 3,
      market: {},
    };
    const made = companyJobDay({ ...args, world: both, reserves: [ada, bea] }).day.made;
    return made["Iron ore"] ? "ore" : "wood";
  };
  assert.deepEqual([brings(0, false), brings(40, false), brings(0, true)], ["wood", "ore", "ore"]);
  // told what to gather, they gather that; what the land there hasn't is left to them
  assert.deepEqual(
    [brings(0, false, "Iron ore"), brings(0, true, "Firewood"), brings(0, false, "Pearls")],
    ["ore", "wood", "wood"],
  );
}
// The same day gives the same take (seeded), so settling twice can't differ.
const again = fresh([{ id: "pick", name: "Miner's pick", quantity: 1 }]);
day(again, { kind: "gather" });
assert.deepEqual(again.stashes.town, company.stashes.town);

// Crafting at the owned forge takes inputs from the stash; a graded output carries its quality and maker.
company = fresh([{ id: "ing", name: "Iron ingot", quantity: 2 }]);
const crafted = day(company, { kind: "craft", station: "forge", recipe: "knife" });
const knives = company.stashes.town!.items.filter((s) => s.name === "Iron knife");
assert.equal(knives.reduce((n, s) => n + s.quantity, 0) >= 2, true, JSON.stringify(crafted));
assert.ok(!company.stashes.town!.items.some((s) => s.name === "Iron ingot"), "both ingots used");
assert.ok(knives.every((s) => !s.quality || s.quality === "crude" || s.maker === "Ada"));
// Light at the bench (the owner, 2027-01-01): a windowless room with no lit lamps is too dark to work in; one window or a
// single lamp is dim (slower work, a level worse); two windows or two lamps are fully lit. Lamps burn fuel from the store.
{
  const lit = (lighting: { windows: number; lamps: number }, fuel: boolean, family = "fantasy") => {
    const held = fresh([
      { id: "ing", name: "Iron ingot", quantity: 8 },
      ...(fuel ? [{ id: "oil", name: "Lamp oil", quantity: 5 }] : []),
    ]);
    held.buildings = [{ ...building, lighting } as never];
    return companyJobDay({
      company: held,
      reserve: ada,
      job: { kind: "craft", station: "forge", recipe: "knife" },
      inventory: [],
      world: { ...jobs, family },
      day: 3,
      market: {},
    }).day;
  };
  const knivesMade = (made: Record<string, number>) =>
    Object.entries(made).reduce((n, [name, count]) => n + (name.endsWith("Iron knife") ? count : 0), 0);
  assert.equal(lit({ windows: 0, lamps: 0 }, false).stopped, "needs-light");
  assert.equal(lit({ windows: 0, lamps: 2 }, false).stopped, "needs-light", "lamps with nothing to burn");
  assert.equal(lit({ windows: 0, lamps: 2 }, false, "modern").stopped, undefined, "electric lamps need no fuel");
  const full = knivesMade(lit({ windows: 2, lamps: 0 }, false).made);
  const dim = knivesMade(lit({ windows: 1, lamps: 0 }, false).made);
  assert.ok(full > dim && dim > 0, `dim light is slower work (${full} against ${dim})`);
  assert.equal(knivesMade(lit({ windows: 0, lamps: 2 }, true).made), full, "two fuelled lamps light it fully");
}
// No station of that kind here: refused with the reason.
company = fresh([{ id: "ing", name: "Iron ingot", quantity: 2 }]);
assert.equal(day(company, { kind: "craft", station: "loom" }).day.stopped, "needs-loom");

// Selling from the shop: goods go for money into the stash, the reserves' food and protected goods stay.
company = fresh([
  { id: "k", name: "Iron knife", quantity: 2 },
  { id: "r", name: "Rations", quantity: 5 },
  { id: "s", name: "Silver nugget", quantity: 4 },
]);
company.stashes.town!.orders = [{ kind: "protect", item: "Silver nugget", count: 0 }];
const sold = day(company, { kind: "sell" });
assert.ok(sold.day.earned > 0);
assert.equal(company.stashes.town!.money, sold.day.earned);
assert.ok(!company.stashes.town!.items.some((s) => s.name === "Iron knife"));
assert.equal(company.stashes.town!.items.find((s) => s.name === "Rations")?.quantity, 5);
// food past two weeks for the people posted there may go
{
  const larder = fresh([{ id: "r", name: "Rations", quantity: 16 }]);
  day(larder, { kind: "sell" });
  assert.equal(larder.stashes.town!.items[0]!.quantity, 14);
}
// goods the town has no price for: nobody buys them, which is not an empty stash
{
  const oil = fresh([{ id: "o", name: "Moon-lamp oil", quantity: 18 }]);
  assert.equal(day(oil, { kind: "sell" }).day.stopped, "no-buyers");
  assert.equal(day(fresh([]), { kind: "sell" }).day.stopped, "nothing-to-sell");
}
assert.equal(company.stashes.town!.items.find((s) => s.name === "Silver nugget")?.quantity, 4);
assert.ok(sold.market.town?.["Iron knife"], "the town's shelves remember the sale");

// A paid shift: the settlement's rate in days of food.
company = fresh([]);
assert.equal(day(company, { kind: "work" }).day.earned, 20);
assert.equal(company.stashes.town!.money, 20);

// Through settleCompany: three days of work at a post, one line, and the reserve's own sheet is untouched.
company = fresh([]);
company.members["npc:ada"] = { since: 1440, wagePerDay: 0, morale: 50, job: { kind: "work" } };
const meta = {
  gameCompany: company,
  gameReserves: [ada],
  gameInventory: [],
  gameLifeSkills: { ada: { smithing: 400 } },
};
const settled = settleCompany(meta, 4 * 1440 + 60, { ...jobs, say: (n) => `${n} copper` });
assert.equal(settled.company.stashes.town!.money, 60);
assert.ok(
  settled.lines.some((l) => l === "Ada earned 60 copper over 3 days."),
  settled.lines.join(" | "),
);
assert.deepEqual(
  settled.company.news?.filter((n) => n.work).map((n) => n.text),
  ["Ada earned 60 copper over 3 days."],
  "the Game Master hears what was earned",
);
// Making something teaches its craft, at a pace of its own for a reserve.
const smith = settleCompany(
  {
    ...meta,
    gameLifeSkills: {},
    gameCompany: {
      ...fresh([{ id: "ingots", name: "Iron ingot", quantity: 4 }]),
      members: {
        "npc:ada": {
          since: 1440,
          wagePerDay: 0,
          morale: 50,
          job: { kind: "craft", station: "forge", recipe: "knife" },
        },
      },
    },
  },
  2 * 1440 + 60,
  { ...jobs, skills: {} },
);
// (a storefront has one window, so its forge is dim: three knives in the day, not four)
assert.deepEqual(smith.skills, { ada: { smithing: 9 } });
// Without the jobs context (an old caller), jobs don't run.
assert.equal(settleCompany(meta, 4 * 1440 + 60).company.stashes.town!.money, 0);
// With nothing in the store, the people waiting in a town eat from the place's money, and the journal says it once.
{
  const supplies = [
    {
      id: "provisions",
      label: "Food",
      names: ["Bread"],
      stock: "Bread",
      use: "day",
      per: "member",
      count: 1,
      every: 1,
      out: { effects: [], after: 2 },
    },
  ] as never;
  const poor = (money: number) => ({
    ...meta,
    gameCompany: {
      ...fresh([]),
      supplies,
      stashes: { town: { items: [], money, orders: [] } },
      members: { "npc:ada": { since: 1440, wagePerDay: 0, morale: 50 } },
    },
  });
  const each = Math.round(jobs.places.town!.dayFood);
  const fed = settleCompany(poor(each * 10), 4 * 1440 + 60, { ...jobs, say: (n) => `${n} copper` });
  assert.equal(fed.company.members["npc:ada"]!.hungry, false);
  assert.equal(fed.company.stashes.town!.money, each * 7);
  assert.ok(
    fed.lines.includes(`Food and drink for the people waiting cost ${each * 3} copper.`),
    fed.lines.join(" | "),
  );
  const broke = settleCompany(poor(0), 2 * 1440 + 60, jobs);
  assert.ok(broke.lines.includes("Ada has nothing to eat."), broke.lines.join(" | "));
  const still = settleCompany({ ...poor(0), gameCompany: broke.company }, 3 * 1440 + 60, jobs);
  assert.deepEqual(still.lines, [], "the same hunger is not told again every day");
  // With no food and no money, they eat the store's raw crops or fish, two for a day's meal, before they go hungry,
  // and the journal says so once; ore and other goods are left alone (playtest: workers starved beside 992 barley).
  const fields: CompanyJobWorld = {
    ...jobs,
    places: {
      town: {
        ...jobs.places.town!,
        farm: { kind: "crop", item: "Barley", rare: "Golden wheat", difficulty: 3 },
        gather: [...jobs.places.town!.gather, { kind: "fish", item: "Trout", rare: "Pike", difficulty: 2 }],
      },
    },
  };
  const stocked = (items: { name: string; quantity: number }[]) => {
    const start = poor(0);
    start.gameCompany.stashes.town!.items = items.map((item, i) => ({ id: `s${i}`, ...item }));
    return start;
  };
  const farmed = settleCompany(
    stocked([
      { name: "Iron ore", quantity: 50 },
      { name: "Barley", quantity: 3 },
      { name: "Trout", quantity: 9 },
    ]),
    4 * 1440 + 60,
    fields,
  );
  const left = (name: string) =>
    farmed.company.stashes.town!.items.filter((s) => s.name === name).reduce((sum, s) => sum + s.quantity, 0);
  assert.equal(farmed.company.members["npc:ada"]!.hungry, false, farmed.lines.join(" | "));
  assert.equal(left("Iron ore"), 50, "ore is not food");
  assert.equal(left("Barley") + left("Trout"), 12 - 6, "three days, two raw pieces a meal");
  assert.equal(left("Bread"), 0, "no meal left over as bread");
  assert.equal(farmed.lines.filter((line) => /eats raw/.test(line)).length, 1, farmed.lines.join(" | "));
  const later = settleCompany({ ...poor(0), gameCompany: farmed.company }, 5 * 1440 + 60, fields);
  assert.deepEqual(
    later.lines.filter((line) => /eats raw/.test(line)),
    [],
    "told once",
  );
  // Bought food comes first: with money for it, the harvest is kept.
  const paid = settleCompany(
    {
      ...stocked([{ name: "Barley", quantity: 10 }]),
      gameCompany: {
        ...stocked([]).gameCompany,
        stashes: { town: { items: [{ id: "b", name: "Barley", quantity: 10 }], money: each * 10, orders: [] } },
      },
    },
    4 * 1440 + 60,
    fields,
  );
  assert.equal(paid.company.stashes.town!.items.find((s) => s.name === "Barley")?.quantity, 10);
  // A single piece is not a meal: hungry with one barley left.
  const scraps = settleCompany(stocked([{ name: "Barley", quantity: 1 }]), 2 * 1440 + 60, fields);
  assert.ok(scraps.lines.includes("Ada has nothing to eat."), scraps.lines.join(" | "));
}
// The shop keeps what the smith posted beside it works with.
{
  const both = fresh([{ id: "ingots", name: "Iron ingot", quantity: 40 }]);
  both.members["npc:bea"] = {
    since: 0,
    wagePerDay: 0,
    morale: 50,
    job: { kind: "craft", station: "forge", recipe: "knife" },
  };
  const bea: GameReserve = { ...ada, id: "npc:bea", name: "Bea" };
  const sells = {
    company: both,
    reserve: ada,
    job: { kind: "sell" as const },
    inventory: [],
    world: jobs,
    day: 3,
    market: {},
  };
  assert.equal(companyJobDay({ ...sells, reserves: [ada, bea] }).day.stopped, "nothing-to-sell");
  assert.ok(companyJobDay(sells).day.earned > 0);
}
// A better forge gets more done in the day.
const forged = (fine?: ["forge"]) => {
  const c = fresh([{ id: "ingots", name: "Iron ingot", quantity: 40 }]);
  c.buildings = [{ ...building, ...(fine ? { upgrades: { fine } } : {}) }];
  return Object.values(day(c, { kind: "craft", station: "forge", recipe: "knife" }).day.made).reduce(
    (a, b) => a + b,
    0,
  );
};
assert.ok(forged(["forge"]) > forged());
// Hunger and a week's unpaid wages wear a reserve's loyalty down, and an unhappy one gets less done.
const sour = settleCompany(
  { ...meta, gameCompany: { ...fresh([]), members: { "npc:ada": { since: 6 * 1440, wagePerDay: 5, morale: 50 } } } },
  8 * 1440,
  jobs,
);
assert.ok(sour.loyalty.ada!.value < 50, JSON.stringify(sour.loyalty));
// A cart in the square: no building, room for twelve stacks, and selling needs a permit that runs out.
const cartCompany: GameCompany = {
  buildings: [],
  stashes: { town: { items: [{ id: "k", name: "Iron knife", quantity: 3 }], money: 0, orders: [] } },
  members: {},
  supplies: [],
  currency: [],
  carts: [{ id: "cart-1", words: "Cart 1", placeId: "town" }],
};
assert.equal(companyCapacity(cartCompany, "town"), 12);
assert.equal(companyJobReason(cartCompany, "town", { kind: "sell" }), "needs-permit");
assert.equal(day(cartCompany, { kind: "sell" }).day.stopped, "needs-permit");
cartCompany.permits = { town: { until: 3, name: "Harrow" } };
assert.equal(companyJobReason(cartCompany, "town", { kind: "sell" }), undefined);
assert.ok(day(cartCompany, { kind: "sell" }).day.earned > 0, "sells from the cart on a day the permit covers");
cartCompany.stashes.town!.items = [{ id: "k2", name: "Iron knife", quantity: 3 }];
const late = companyJobDay({
  company: cartCompany,
  reserve: ada,
  job: { kind: "sell" },
  inventory: [],
  world: jobs,
  day: 4,
  market: {},
});
assert.equal(late.day.stopped, "needs-permit", "not after it runs out");
// settleCompany warns on the last day and says when it has run out.
const permitMeta = {
  gameCompany: { ...cartCompany, permits: { town: { until: 2, name: "Harrow" } } },
  gameReserves: [],
};
const warned = settleCompany(permitMeta, 2 * 1440 + 60);
assert.ok(
  warned.lines.includes("The trading permit in Harrow runs out at the end of today."),
  warned.lines.join(" | "),
);
const gone = settleCompany({ ...permitMeta, gameCompany: warned.company }, 3 * 1440 + 60);
assert.ok(
  gone.lines.some((l) => l.startsWith("The trading permit in Harrow has run out")),
  gone.lines.join(" | "),
);
assert.equal(gone.company.permits?.town, undefined);
// Permits cost more in a bigger place and less by the day when longer.
assert.ok(companyPermitAsk(4, 10, "day") > companyPermitAsk(0, 10, "day"));
assert.ok(companyPermitAsk(2, 10, "season") / 84 < companyPermitAsk(2, 10, "day"));
// A cart on the road: it arrives when its days are up, unloads into the destination's stash, and its people are
// posted there. Guards make the road safer.
assert.ok(companyCartRisk(3, 3).foughtOff > companyCartRisk(3, 1).foughtOff);
assert.equal(companyCartRisk(3, 0).foughtOff, 0);
const boProgression = createMarinaraCardProgression({
  gameId: "g",
  card: { name: "Bo", class: "Fighter" },
  temperament: MARINARA_PARTY_TEMPERAMENTS[0],
});
const bo: GameReserve = {
  id: "npc:bo",
  name: "Bo",
  card: { name: "Bo", marinara: boProgression },
  post: { kind: "place", placeId: "town" },
};
const roadCompany = (cart: string): GameCompany => ({
  buildings: [],
  stashes: {},
  members: {},
  supplies: [],
  currency: [],
  carts: [
    {
      id: cart,
      words: "Cart 1",
      placeId: "town",
      trip: {
        to: "port",
        toName: "Port",
        fromName: "Harrow",
        arrive: 3 * 1440,
        days: 2,
        members: ["npc:ada", "npc:bo"],
        hired: 0,
        cargo: [
          { id: "a", name: "Iron knife", quantity: 2 },
          { id: "b", name: "Iron ingot", quantity: 4 },
        ],
      },
    },
  ],
});
const onRoad = settleCompany({ gameCompany: roadCompany("cart-a"), gameReserves: [ada, bo] }, 2 * 1440);
assert.ok(onRoad.company.carts![0]!.trip, "still on the road before it arrives");
assert.equal(onRoad.reserves, undefined);
const outcomes = new Set<string>();
for (const id of Array.from({ length: 120 }, (_, n) => `cart-${n}`)) {
  const arrived = settleCompany({ gameCompany: roadCompany(id), gameReserves: [ada, bo] }, 3 * 1440 + 10);
  assert.equal(arrived.company.carts![0]!.placeId, "port");
  assert.equal(arrived.company.carts![0]!.trip, undefined);
  assert.deepEqual(
    arrived.reserves!.map((r) => r.post),
    [
      { kind: "place", placeId: "port" },
      { kind: "place", placeId: "port" },
    ],
  );
  assert.ok(
    arrived.lines.some((l) => l.startsWith("Cart 1 reached Port from Harrow with Ada, Bo")),
    arrived.lines.join(" | "),
  );
  const loads = arrived.company.stashes.port!.items.length;
  outcomes.add(loads === 2 ? (arrived.lines.some((l) => l.includes("fought")) ? "fought" : "safe") : "robbed");
  const boAfter = readMarinaraCardProgression(arrived.reserves!.find((r) => r.id === "npc:bo")!.card?.marinara)!;
  if (arrived.lines.some((l) => l.includes("fought"))) {
    assert.ok(boAfter.xp > boProgression.xp, "a guard who fought off an attack gains XP");
    assert.ok(
      arrived.lines.some((l) => /^Bo gained \d+ XP fending off the attack/.test(l)),
      arrived.lines.join(" | "),
    );
    assert.equal(
      readMarinaraCardProgression(arrived.reserves![0]!.card?.marinara),
      undefined,
      "the seller has no card",
    );
  } else assert.equal(boAfter.xp, boProgression.xp, "no attack fought off, no XP");
}
assert.deepEqual([...outcomes].sort(), ["fought", "robbed", "safe"], "every outcome happens across trips");
// Thieves: drawn by what a place holds, put off by guards; each whole day is rolled once.
assert.ok(companyTheftRisk(400, 0).attempt > companyTheftRisk(40, 0).attempt);
assert.ok(companyTheftRisk(400, 2).attempt < companyTheftRisk(400, 0).attempt);
assert.equal(companyTheftRisk(0, 0).attempt, 0);
const rich = (): GameCompany => ({
  buildings: [
    {
      placeId: "town",
      words: "warehouse on the market street",
      owners: ["Party"],
      how: "bought",
      price: 1,
      kind: "warehouse",
      stations: [],
      shop: false,
      market: true,
      day: 0,
      rentPerMonth: 0,
      nextRentDay: 30,
    },
  ],
  stashes: { town: { items: [{ id: "kn", name: "Iron knife", quantity: 2000 }], money: 4000, orders: [] } },
  members: {},
  supplies: [],
  currency: [],
  watchedDay: 0,
});
const robbed = settleCompany({ gameCompany: rich(), gameReserves: [] }, 60 * 1440 + 5, {
  ...jobs,
  say: (n) => `${n}c`,
});
const breakIns = robbed.lines.filter((l) => l.startsWith("Thieves broke into the warehouse on the market street"));
assert.ok(breakIns[0]?.endsWith("Give someone the Guard job here to drive thieves off."), breakIns[0]);
assert.ok(breakIns.length >= 2, robbed.lines.join(" | "));
assert.match(breakIns[0]!, /took 1000 Iron knife and 80c\. /);
assert.equal(robbed.company.watchedDay, 59);
const robbedAgain = settleCompany({ gameCompany: robbed.company, gameReserves: [] }, 60 * 1440 + 600, jobs);
assert.equal(
  robbedAgain.lines.filter((l) => l.startsWith("Thieves")).length,
  0,
  "a day already rolled is not rolled again",
);
const guard: GameReserve = { ...bo, post: { kind: "place", placeId: "town" } };
// Across nights and worlds a guard puts thieves off and drives some away, earning XP; one who loses is hurt and
// stops guarding until mended (company-harm.regression.ts).
let guardedBreakIns = 0;
let openBreakIns = 0;
let drove: ReturnType<typeof settleCompany> | undefined;
for (let seed = 1; seed <= 12; seed++) {
  const guarded = rich();
  guarded.members["npc:bo"] = { since: 60 * 1440, wagePerDay: 0, morale: 50, job: { kind: "guard" } };
  const kept = settleCompany({ gameCompany: guarded, gameReserves: [guard] }, 60 * 1440 + 5, { ...jobs, seed });
  const open = settleCompany({ gameCompany: rich(), gameReserves: [] }, 60 * 1440 + 5, { ...jobs, seed });
  guardedBreakIns += kept.lines.filter((l) => l.startsWith("Thieves broke into")).length;
  openBreakIns += open.lines.filter((l) => l.startsWith("Thieves broke into")).length;
  if (!drove && kept.lines.some((l) => l.endsWith("Bo drove them off."))) drove = kept;
}
assert.ok(guardedBreakIns < openBreakIns, `a guard puts thieves off (${guardedBreakIns} < ${openBreakIns})`);
assert.ok(drove, "a guard drives thieves off");
assert.ok(
  readMarinaraCardProgression(drove.reserves!.find((r) => r.id === "npc:bo")!.card?.marinara)!.xp > boProgression.xp,
);
const oldSave = settleCompany(
  { gameCompany: { ...rich(), watchedDay: undefined }, gameReserves: [] },
  60 * 1440 + 5,
  jobs,
);
assert.equal(oldSave.lines.filter((l) => l.startsWith("Thieves")).length, 0, "no break-ins backdated on an old save");
// News: robberies and the like are kept for the Game Master a couple of days, with carts on the road.
// Settled a day at a time, the first break-in is news on the day after it.
let daily = rich();
let breakInDay = 0;
for (let d = 2; d <= 60 && !breakInDay; d++) {
  const one = settleCompany({ gameCompany: daily, gameReserves: [] }, d * 1440 + 5, jobs);
  daily = one.company;
  if (one.lines.some((l) => l.startsWith("Thieves broke into"))) breakInDay = d;
}
assert.ok(breakInDay, "a rich, unguarded warehouse is broken into within two months");
assert.ok(
  daily.news?.some((n) => n.day === breakInDay - 1 && n.text.startsWith("Thieves broke into")),
  JSON.stringify(daily.news),
);
assert.ok(!robbed.company.news?.some((n) => n.day < 58), "a long settle keeps only the last days' news");
const told = companyContext(
  { gameCompany: { ...daily, carts: roadCompany("cart-x").carts }, gameTime: { day: breakInDay, hour: 1, minute: 0 } },
  (id) => (id === "town" ? "Harrow" : undefined),
);
assert.ok(
  told.some((l) => l.startsWith("Company at Harrow: warehouse on the market street")),
  told.join("\n"),
);
assert.ok(told.includes("Cart 1 is on the road from Harrow to Port."), told.join("\n"));
const posted = companyContext(
  {
    gameCompany: { ...daily, members: { "npc:bo": { since: 0, wagePerDay: 0, morale: 50 } } },
    gameReserves: [bo],
    gameTime: { day: breakInDay, hour: 1, minute: 0 },
  },
  () => "Harrow",
);
assert.ok(
  posted[0]!.includes("waiting: Bo (rest) (they fight beside the party if a fight breaks out here)"),
  posted.join("\n"),
);
assert.ok(
  told.some((l) => l.startsWith("Word from the company's places") && l.includes("Thieves broke into")),
  told.join("\n"),
);
const stale = companyContext(
  { gameCompany: robbed.company, gameTime: { day: 70, hour: 1, minute: 0 } },
  () => "Harrow",
);
assert.ok(!stale.some((l) => l.startsWith("Word from")), "old news is not told");
const quiet = settleCompany({ gameCompany: daily, gameReserves: [] }, (breakInDay + 5) * 1440 + 5, {
  ...jobs,
  seed: 1,
});
assert.ok(!quiet.company.news?.some((n) => n.day < breakInDay + 3), "old news is dropped");
console.info(
  "company jobs: gather, craft, sell, work, settle, learning, loyalty, carts, permits, cart trips, theft, news",
);

// A business (2027-01-01): a building with a trade serves customers from its store, above market worth.
{
  const tavern = (items: GameCompany["stashes"][string]["items"], standing = 30): GameCompany => ({
    ...fresh(items),
    buildings: [{ ...building, stations: ["stove"], trade: "tavern", standing }],
    members: {
      "npc:ada": { since: 0, wagePerDay: 0, morale: 50, job: { kind: "serve" } },
      "npc:bea": { since: 0, wagePerDay: 0, morale: 50, job: { kind: "serve" } },
    },
  });
  const bea: GameReserve = { ...ada, id: "npc:bea", name: "Bea" };
  const world: CompanyJobWorld = {
    ...jobs,
    places: { town: { ...jobs.places.town!, worth: { ...jobs.places.town!.worth, "Venison stew": 1, Ale: 0.5 } } },
    uses: companyGoodUses([{ ...ingot, id: "stew", skill: "cooking", output: { item: "Venison stew", count: 1 } }]),
  };
  const serve = (company: GameCompany, who = ada) =>
    companyJobDay({
      company,
      reserve: who,
      job: { kind: "serve" },
      inventory: [],
      world,
      day: 3,
      market: {},
      reserves: [ada, bea],
    });
  // a trade needs its stations and a building of the right size; serving needs a business
  assert.equal(companyTradeReason({ kind: "storefront", stations: [] }, "tavern"), "needs-stove");
  assert.equal(companyTradeReason({ kind: "stall", stations: ["stove"] }, "tavern"), "wrong-building");
  assert.equal(companyJobReason(fresh([]), "town", { kind: "serve" }), "needs-business");
  const stocked = tavern([
    { id: "stew", name: "Venison stew", quantity: 40 },
    { id: "ale", name: "Ale", quantity: 40 },
  ]);
  assert.equal(companyJobReason(stocked, "town", { kind: "serve" }), undefined);
  const served = serve(stocked);
  const b = served.day.business!;
  assert.ok(b.served > 0 && b.sold["Venison stew"]! > 0 && b.sold.Ale! > 0, JSON.stringify(b));
  // each customer pays more than the stew and ale are worth: the house's markup
  assert.ok(served.day.earned > (b.sold["Venison stew"]! * 1 + b.sold.Ale! * 0.5) * 10, String(served.day.earned));
  assert.equal(stocked.stashes.town!.items.find((s) => s.name === "Ale")!.quantity, 40 - b.sold.Ale!);
  assert.ok(stocked.buildings[0]!.standing! > 30, "served customers lift standing");
  {
    // a kitchen's own meals that are also the workers' food are served, keeping back one day's share for each worker
    // (business playtest 2027-01-01: the workers held back 14 days each, so a new tavern sold nothing for weeks)
    const meals = tavern([{ id: "stew", name: "Venison stew", quantity: 6 }]);
    const sold = companyJobDay({
      company: meals,
      reserve: ada,
      job: { kind: "serve" },
      inventory: [],
      world: { ...world, supplies: ["Venison stew"] },
      day: 3,
      market: {},
      reserves: [ada, bea],
    }).day.business!;
    assert.ok((sold.sold["Venison stew"] ?? 0) > 0, JSON.stringify(sold));
  }
  {
    // a business kitchen cooks for a crowd: four servings a pot, from twice the ingredients
    const stew: WorldRecipe = {
      ...ingot,
      id: "stew",
      skill: "cooking",
      inputs: [{ item: "Game meat", count: 1 }],
      output: { item: "Venison stew", count: 1 },
    };
    const cookWorld: CompanyJobWorld = {
      ...world,
      places: {
        town: { ...world.places.town!, recipes: [stew], worth: { ...world.places.town!.worth, "Game meat": 0.25 } },
      },
    };
    const cook = (company: GameCompany) => {
      companyJobDay({
        company,
        reserve: ada,
        job: { kind: "craft", station: "stove" },
        inventory: [],
        world: cookWorld,
        day: 3,
        market: {},
        reserves: [ada],
      });
      const left = company.stashes.town!.items;
      const used = 40 - (left.find((s) => s.name === "Game meat")?.quantity ?? 0);
      const made = left.filter((s) => s.name === "Venison stew").reduce((n, s) => n + s.quantity, 0);
      return { used, made };
    };
    const kitchen = cook(tavern([{ id: "meat", name: "Game meat", quantity: 40 }]));
    assert.ok(kitchen.used > 0 && kitchen.made >= 2 * kitchen.used, JSON.stringify(kitchen));
    // following the menu, the cook stops once the menu is stocked: two days of sales, at least six
    const stocked = tavern([
      { id: "meat", name: "Game meat", quantity: 40 },
      { id: "stew", name: "Venison stew", quantity: 10 },
    ]);
    stocked.buildings[0]!.menu = { week: { "venison stew": 14 } };
    const rested = companyJobDay({
      company: stocked,
      reserve: ada,
      job: { kind: "craft", station: "stove" },
      inventory: [],
      world: cookWorld,
      day: 3,
      market: {},
      reserves: [ada],
    });
    assert.equal(rested.day.stopped, "menu-stocked");
    const low = tavern([
      { id: "meat", name: "Game meat", quantity: 40 },
      { id: "stew", name: "Venison stew", quantity: 1 },
    ]);
    low.buildings[0]!.menu = { week: { "venison stew": 14 } };
    const topped = cook(low);
    assert.ok(topped.made >= 6 && topped.made <= 6 + 5, JSON.stringify(topped));
    const plain = cook({
      ...fresh([{ id: "meat", name: "Game meat", quantity: 40 }]),
      buildings: [{ ...building, stations: ["stove"] }],
    });
    assert.ok(plain.used > 0 && plain.made < 2 * plain.used, JSON.stringify(plain));
  }
  // the journal says when the servers were the limit
  assert.equal(
    companyBusinessLine(
      "At the Stag, Ada",
      { served: 14, turnedAway: 6, overCapacity: 6, sold: {}, services: 0, rooms: 0 },
      "9c",
    ),
    "At the Stag, Ada served 14 customers, took in 9c; 6 went away unserved, all because too few people were serving (post another server or hire hands).",
  );
  assert.equal(
    companyBusinessLine("At the Stag, Ada", { served: 4, turnedAway: 6, sold: {}, services: 0, rooms: 0 }, "9c"),
    "At the Stag, Ada served 4 customers, took in 9c; 6 went away unserved.",
  );
  // the second server learns beside the first, who keeps the day's book
  const second = serve(stocked, bea);
  assert.equal(second.day.earned, 0);
  assert.equal(second.day.practice?.skill, "trading");
  // an empty tavern turns its customers away and loses standing
  const empty = tavern([]);
  assert.equal(serve(empty).day.stopped, "nothing-to-serve");
  assert.ok(empty.buildings[0]!.standing! < 30);
  // a better-liked house in a bigger town draws more
  const few = companyBusinessCustomers({ trade: "tavern", rank: 0, standing: 10, seats: 50, roll: 0.5 });
  const many = companyBusinessCustomers({ trade: "tavern", rank: 3, standing: 90, seats: 50, roll: 0.5 });
  assert.ok(many > 2 * few, `${few} ${many}`);
  assert.ok(
    companyBusinessCustomers({ trade: "tavern", rank: 3, standing: 90, seats: 5, roll: 0.5 }) <= 10,
    "seats cap it",
  );
  // settled over days, the journal names the house and what it served
  const book = tavern([
    { id: "stew", name: "Venison stew", quantity: 60 },
    { id: "ale", name: "Ale", quantity: 60 },
  ]);
  book.buildings[0]!.tradeName = "The Stag";
  book.members["npc:ada"]!.since = 1440;
  delete book.members["npc:bea"];
  const run = settleCompany(
    { gameCompany: book, gameReserves: [ada], gameInventory: [], gameLifeSkills: {} },
    4 * 1440 + 60,
    { ...world, say: (n) => `${n} copper` },
  );
  assert.ok(
    run.lines.some((l) =>
      /^At The Stag, Ada served \d+ customers \(.*Venison stew.*\).*took in \d+ copper over 3 days/.test(l),
    ),
    run.lines.join(" | "),
  );
  // hired hands serve beside the members and are paid by the day out of the takings
  const fullHouse = () =>
    tavern(
      [
        { id: "stew", name: "Venison stew", quantity: 400 },
        { id: "ale", name: "Ale", quantity: 400 },
      ],
      95,
    );
  const alone = fullHouse();
  delete alone.members["npc:bea"];
  const helped = fullHouse();
  delete helped.members["npc:bea"];
  helped.buildings[0]!.hands = 3;
  const serveAlone = (c: GameCompany) =>
    companyJobDay({
      company: c,
      reserve: ada,
      job: { kind: "serve" },
      inventory: [],
      world,
      day: 3,
      market: {},
      reserves: [ada],
    }).day;
  const a = serveAlone(alone);
  const h = serveAlone(helped);
  assert.ok(h.business!.served > a.business!.served, `${a.business!.served} ${h.business!.served}`);
  assert.equal(h.wages, Math.round(3 * 0.4 * jobs.places.town!.dayFood));
  assert.equal(h.earned, h.business!.earned - h.business!.spent - h.wages!);
  // hired hands keep the house open on days no member serves
  const handsOnly = fullHouse();
  delete handsOnly.members["npc:bea"];
  handsOnly.members["npc:ada"]!.job = { kind: "rest" };
  handsOnly.buildings[0]!.hands = 2;
  handsOnly.buildings[0]!.tradeName = "The Stag";
  const meta = { gameCompany: handsOnly, gameReserves: [ada], gameInventory: [], gameLifeSkills: {} };
  const first = settleCompany(meta, 1 * 1440 + 60, { ...world, say: (n) => `${n} copper` });
  const later = settleCompany({ ...meta, gameCompany: first.company }, 4 * 1440 + 60, {
    ...world,
    say: (n) => `${n} copper`,
  });
  assert.ok(
    later.lines.some((l) =>
      /^At The Stag, the hired hands served \d+ customers and took in \d+ copper over 3 days/.test(l),
    ),
    later.lines.join(" | "),
  );
}
// Building work finishes on its day: the new storey is the building's, and the journal says so.
{
  const built = fresh([]);
  built.buildings = [{ ...building, works: { work: "floor", room: "beds", until: 2 } }];
  const done = settleCompany({ gameCompany: built, gameReserves: [], gameInventory: [] }, 3 * 1440, jobs);
  const b = done.company.buildings[0]!;
  assert.equal(b.works, undefined);
  assert.equal(b.shape?.storeys, 2);
  assert.ok(
    done.lines.some((l) => /new storey of the Workshop is finished/.test(l)),
    done.lines.join(" | "),
  );
}
// Lamps where somebody crafts burn a piece of fuel each a day; electric ones (a modern setting) burn nothing.
{
  const lit = (family?: string) => {
    const c = fresh([{ id: "oil", name: "Lamp oil", quantity: 10 }]);
    c.buildings = [{ ...building, lighting: { windows: 1, lamps: 2 } }];
    c.watchedDay = 0;
    c.members["npc:ada"] = { since: 3 * 1440, wagePerDay: 0, morale: 50, job: { kind: "craft", station: "forge" } };
    const out = settleCompany({ gameCompany: c, gameReserves: [ada], gameInventory: [] }, 3 * 1440, {
      ...jobs,
      ...(family ? { family } : {}),
    });
    return out.company.stashes.town!.items.find((s) => s.name === "Lamp oil")?.quantity;
  };
  assert.equal(lit(), 10 - 2 * 2);
  assert.equal(lit("modern"), 10);
}
// Buying in: an empty tavern with money and the switch on buys what it serves from the market and keeps its customers,
// for little or no profit; its standing crossing a step is news.
{
  const c = fresh([], 1000);
  c.buildings = [{ ...building, stations: ["stove"], trade: "tavern", standing: 49.8, buyIn: true }];
  c.members["npc:ada"] = { since: 0, wagePerDay: 0, morale: 50, job: { kind: "serve" } };
  const world: CompanyJobWorld = {
    ...jobs,
    places: { town: { ...jobs.places.town!, worth: { ...jobs.places.town!.worth, "Venison stew": 1, Ale: 0.5 } } },
  };
  const one = companyJobDay({
    company: c,
    reserve: ada,
    job: { kind: "serve" },
    inventory: [],
    world,
    day: 3,
    market: {},
    reserves: [ada],
  });
  const b = one.day.business!;
  assert.ok(b.served > 0 && b.spent > 0 && b.bought.Ale! > 0 && b.bought.Rations! > 0, JSON.stringify(b));
  assert.equal(c.stashes.town!.money, 1000 + b.earned - b.spent);
  assert.ok(b.earned - b.spent < b.spent, "bought-in goods earn little");
  c.buildings[0]!.standing = 49.8;
  c.members["npc:ada"]!.since = 1440;
  // a practised server sees everybody, so the day lifts the house over the step
  const run = settleCompany({ gameCompany: c, gameReserves: [ada], gameInventory: [] }, 2 * 1440 + 60, {
    ...world,
    skills: { ada: { trading: 900 } },
    say: (n) => `${n} copper`,
  });
  assert.ok(
    run.lines.some((l) => /has regulars now/.test(l)),
    run.lines.join(" | "),
  );
}
// Every trade has a name in every setting, and a house that sells only its work serves every customer with it.
{
  for (const trade of COMPANY_TRADES)
    for (const family of ["fantasy", "wuxia", "jazz_age", "modern", "wasteland", "scifi"])
      assert.ok(companyTradeWords(trade, family), `${trade} ${family}`);
  assert.equal(companyTradeWords("bathhouse", "modern"), "Gym and spa");
  const stable = companyBusinessDay({
    trade: "stable",
    items: [],
    sellable: () => 0,
    worth: {},
    dayFood: 10,
    rank: 1,
    standing: 50,
    seats: 30,
    capacity: 40,
    roll: 0.5,
  });
  assert.ok(stable.customers > 0 && stable.served === stable.customers && stable.services === stable.customers);
  assert.ok(stable.earned > 0);
}

// Hired hands, the drink law and rivals (plan calls, 2027-01-01)
{
  assert.equal(companyDrinkLaw("fantasy"), "free");
  assert.equal(companyDrinkLaw("modern"), "licence");
  assert.equal(companyDrinkLaw("scifi"), "licence");
  assert.equal(companyDrinkLaw("jazz_age"), "prohibition");
  const day = (drink: "open" | "none" | "secret" | undefined, luck = 0.5, standing = 50) => {
    const items = [
      { id: "ale", name: "Ale", quantity: 40 },
      { id: "stew", name: "Venison stew", quantity: 40 },
    ];
    const out = companyBusinessDay({
      trade: "tavern",
      items,
      sellable: (name) => items.find((i) => i.name === name)?.quantity ?? 0,
      worth: { Ale: 1, "Venison stew": 1 },
      uses: { "venison stew": "meal" },
      dayFood: 10,
      rank: 1,
      standing,
      seats: 30,
      capacity: 40,
      ...(drink ? { drink } : {}),
      roll: 0.5,
      luck,
    });
    return { out, items };
  };
  const open = day("open");
  assert.ok(open.out.sold.Ale! > 0, "drink sold openly");
  // no licence: no drink poured, only food
  const none = day("none");
  assert.ok(!none.out.sold.Ale && none.out.sold["Venison stew"]! > 0);
  // a speakeasy sells dearer, and now and then the police pour half of it away and fine the house
  const secret = day("secret");
  assert.ok(secret.out.earned > open.out.earned && !secret.out.raid);
  const raided = day("secret", COMPANY_RAID_ODDS / 2);
  assert.ok(raided.out.raid && raided.out.raid.fine > 0 && raided.out.raid.seized.Ale! > 0);
  assert.ok(
    raided.items.find((i) => i.name === "Ale")!.quantity < secret.items.find((i) => i.name === "Ale")!.quantity,
  );
  // rivals trouble a well-liked house now and then, not a little-known one
  const spite = day("open", 0.999, 80);
  assert.equal(spite.out.rival, COMPANY_RIVAL_HIT);
  assert.ok(spite.out.standing < day("open", 0.5, 80).out.standing);
  assert.equal(day("open", 0.999, 20).out.rival, undefined);
}

// Menus and customer tastes (design 2027-01-01): customers choose by what they want, regulars tire of a dish most of
// them had, a signature needs three weeks of fine servings, and without a menu the day is as before
{
  assert.deepEqual(companyGoodTags("Fish stew").sort(), ["fish", "hot"]);
  assert.ok(companyGoodTags("Honey cake").includes("sweet"));
  assert.ok(companyGoodTags("Whisky").includes("strong"));
  // a tavern's menu always keeps a drink beside its meals
  const today = companyMenuToday({
    menu: undefined,
    stock: [
      { name: "Fish stew", quantity: 30, use: "meal" },
      { name: "Bread", quantity: 20, use: "meal" },
      { name: "Pie", quantity: 10, use: "meal" },
      { name: "Ale", quantity: 5, use: "drink" },
    ],
    size: 3,
  });
  assert.equal(today.length, 3);
  assert.ok(today.includes("ale"));
  const uses = { "Fish stew": "meal", "Roast pork": "meal", Ale: "drink" } as const;
  const worth = { "Fish stew": 1, "Roast pork": 1, Ale: 1 };
  const day = (menu?: Parameters<typeof companyBusinessDay>[0]["menu"]) =>
    companyBusinessDay({
      trade: "food",
      items: [
        { id: "f", name: "Fish stew", quantity: 99 },
        { id: "p", name: "Roast pork", quantity: 99 },
      ],
      sellable: () => 99,
      worth,
      uses,
      dayFood: 1,
      rank: 1,
      standing: 50,
      seats: 30,
      capacity: 40,
      roll: 0.5,
      luck: 0.5,
      ...(menu ? { menu, diners: { staples: ["fish"] }, seed: 7 } : {}),
    });
  const plain = day();
  assert.equal(plain.matched, undefined);
  // a fishing town's customers mostly want fish, and pay more for it
  const fish = day({ items: ["fish stew", "roast pork"] });
  assert.ok(fish.matched! > 0 && (fish.sold["Fish stew"] ?? 0) > (fish.sold["Roast pork"] ?? 0));
  assert.ok(fish.earned > plain.earned && fish.earned <= plain.earned * COMPANY_TASTE_MATCH + 1);
  // only what is on the menu is served
  const porkOnly = day({ items: ["roast pork"] });
  assert.equal(porkOnly.sold["Fish stew"], undefined);
  assert.ok(porkOnly.missed!.fish! > 0);
  // a tired dish sells for less
  const tired = day({
    items: ["fish stew", "roast pork"],
    appeal: { "fish stew": COMPANY_BORED_FLOOR, "roast pork": COMPANY_BORED_FLOOR },
  });
  assert.ok(tired.earned < fish.earned);
  // regulars tire of a dish that most of them had, slower for the signature, and warm to it again when rested
  const menu: CompanyMenu = {};
  for (let d = 0; d < 10; d++) companyMenuAfter(menu, d, { served: 10, sold: { "Fish stew": 9 } }, 2, ["fish stew"]);
  assert.equal(menu.appeal!["fish stew"], COMPANY_BORED_FLOOR);
  const signed: CompanyMenu = { signature: "fish stew" };
  companyMenuAfter(signed, 0, { served: 10, sold: { "Fish stew": 9 } }, 2, ["fish stew"]);
  const plainMenu: CompanyMenu = {};
  companyMenuAfter(plainMenu, 0, { served: 10, sold: { "Fish stew": 9 } }, 2, ["fish stew"]);
  assert.ok(signed.appeal!["fish stew"]! > plainMenu.appeal!["fish stew"]!);
  companyMenuAfter(menu, 11, { served: 10, sold: { "Roast pork": 9 } }, 2, ["fish stew", "roast pork"]);
  assert.ok(menu.appeal!["fish stew"]! > COMPANY_BORED_FLOOR);
  // a signature takes fine servings on three weeks of days, not one busy day
  const busy: CompanyMenu = {};
  companyMenuAfter(busy, 0, { served: 90, sold: { Pie: 90 }, fineSold: { Pie: 90 } });
  assert.equal(companySignatureReady(busy, "Pie"), false);
  for (let d = 1; d < 21; d++) companyMenuAfter(busy, d, { served: 9, sold: { Pie: 3 }, fineSold: { Pie: 3 } });
  assert.equal(companySignatureReady(busy, "Pie"), true);
  // a dish kept on the menu that runs out lets the regulars down
  const kept = day({ items: ["fish stew", "roast pork"], pinned: ["eel pie"] });
  assert.deepEqual(kept.soldOut, ["eel pie"]);
  assert.ok(Math.abs(fish.standing - COMPANY_SOLD_OUT_HIT - kept.standing) < 1e-9, `${fish.standing} ${kept.standing}`);
  // the journal: a sell-out told once until what ran out changes, a special that sold well, a dish ready to sign
  const newsMenu: CompanyMenu = { ...busy };
  const first = companyMenuNews("the Goose", newsMenu, { soldOut: ["eel pie"], special: "pie", sold: { Pie: 9 } });
  assert.ok(
    first.some((l) => l.startsWith("Eel pie ran out at the Goose")),
    first.join(" | "),
  );
  assert.ok(
    first.some((l) => l.includes("Today's special at the Goose, pie, sold 9")),
    first.join(" | "),
  );
  assert.ok(
    first.some((l) => l.includes("become the house signature")),
    first.join(" | "),
  );
  const again = companyMenuNews("the Goose", newsMenu, { soldOut: ["eel pie"], sold: { Pie: 2 } });
  assert.deepEqual(again, []);
  // crafters make what the menu wants first: the special, what is kept on it, then the best sellers
  const wants = companyMenuWants(
    {
      buildings: [
        {
          placeId: "town",
          trade: "food",
          menu: { special: "Pie", pinned: ["ale"], week: { stew: 30 }, missed: { fish: 3 } },
        },
      ],
    } as unknown as GameCompany,
    "town",
  );
  assert.deepEqual(
    wants.items.map((w) => w.name),
    ["pie", "ale", "stew"],
  );
  assert.equal(wants.items[2]!.keep, 9);
  assert.deepEqual(wants.missed, ["fish"]);
  // and enough for a day and a half of the customers who came, shared by what each dish sells
  const crowded = companyMenuWants(
    {
      buildings: [{ placeId: "town", trade: "food", menu: { week: { stew: 30, pie: 10 }, demand: 20 } }],
    } as unknown as GameCompany,
    "town",
  );
  assert.deepEqual(
    crowded.items.map((w) => [w.name, w.keep]),
    [
      ["stew", 23],
      ["pie", 8],
    ],
  );
}

// Suppliers (design 2027-01-01): a business keeps ingredients in stock, bought each morning from the first chosen
// seller with the goods at or under its price, paid from the place's money; a contract is cheaper and breaking it counts
{
  const coast: CompanyJobWorld = {
    ...jobs,
    places: {
      town: {
        ...jobs.places.town!,
        townName: "Port Ash",
        gather: [
          { kind: "fish", item: "Herring", rare: "Eel", difficulty: 1 },
          { kind: "crop", item: "Barley", rare: "Rye", difficulty: 1 },
        ],
        worth: { ...jobs.places.town!.worth, Herring: 0.5, Eel: 1.5, Barley: 0.3, Rye: 0.6, Salt: 0.4 },
      },
      inland: {
        ...jobs.places.town!,
        townId: "inland",
        gather: [{ kind: "crop", item: "Oats", rare: "Rye", difficulty: 1 }],
        worth: { Oats: 0.2, Rye: 0.6 },
      },
    },
  };
  const sellers = companySellers({ places: coast.places, at: "town", carts: false, wanted: ["Salt"] });
  assert.deepEqual(
    sellers.map((x) => x.id),
    ["market:town", "farm:town"],
  );
  assert.ok(
    sellers[0]!.goods.Herring && sellers[0]!.goods.Salt,
    "a market of some size sells goods from elsewhere too",
  );
  assert.ok(!sellers[1]!.goods.Herring && sellers[1]!.goods.Barley!.price < sellers[0]!.goods.Barley!.price);
  // another of the company's towns sells to it only with a cart to fetch the goods, and dearer
  const carted = companySellers({ places: coast.places, at: "town", carts: true });
  const inland = carted.find((x) => x.id === "market:inland")!;
  assert.ok(inland.haul && inland.goods.Oats);
  assert.equal(
    companySellers({ places: coast.places, at: "town", carts: false }).find((x) => x.id === "market:inland"),
    undefined,
  );
  // topped up to the level, first seller at or under the price; held goods count
  const items = [{ id: "h", name: "Herring", quantity: 4 }];
  const bought = companySupplyDay({
    orders: [
      { item: "Herring", keep: 10, most: 5, sellers: ["market:town"] },
      { item: "Barley", keep: 5, most: 0.01, sellers: ["farm:town"] },
    ],
    sellers,
    items,
    money: 100,
    day: 3,
    idFor: (item) => `buy-${item}`,
  });
  assert.equal(items[0]!.quantity, 10);
  assert.deepEqual(bought.short, [{ item: "Barley", why: "price" }]);
  assert.ok(bought.spent > 0);
  // a contract's seller is used first, at its discount
  const price = sellers[0]!.goods.Herring!.price;
  const deal = companySupplyDay({
    orders: [
      { item: "Herring", keep: 1, most: 5, sellers: ["market:town"], contract: { seller: "market:town", until: 9 } },
    ],
    sellers,
    items: [],
    money: 100,
    day: 3,
    idFor: () => "x",
  });
  assert.equal(deal.spent, Math.round(price * (1 - COMPANY_CONTRACT_OFF) * 100) / 100);
  // a farm under contract keeps its best for the house: its goods come fine; bought loose they are plain
  const farmStore: GameCompany["stashes"][string]["items"] = [];
  const barley = (contract?: { seller: string; until: number }) =>
    companySupplyDay({
      orders: [{ item: "Barley", keep: 4, most: 5, sellers: ["farm:town"], ...(contract ? { contract } : {}) }],
      sellers,
      items: farmStore,
      money: 100,
      day: 3,
      idFor: (item, seller) => `buy-${item}-${seller}-${farmStore.length}`,
    });
  barley({ seller: "farm:town", until: 9 });
  assert.deepEqual(
    farmStore.map((x) => [x.name, x.quantity, x.quality]),
    [["Barley", 4, "fine"]],
  );
  farmStore.length = 0;
  barley();
  assert.equal(farmStore[0]!.quality, undefined);
  // not enough money: as much as it buys, and the rest is short for money
  const poorDay = companySupplyDay({
    orders: [{ item: "Herring", keep: 20, most: 5, sellers: ["market:town"] }],
    sellers,
    items: [],
    money: price * 2.5,
    day: 3,
    idFor: () => "y",
  });
  assert.equal(poorDay.bought[0]!.count, 2);
  assert.equal(poorDay.short[0]!.why, "money");
  // dropping a contract before its day breaks it
  const signed = [
    { item: "Herring", keep: 1, most: 5, sellers: ["market:town"], contract: { seller: "market:town", until: 9 } },
  ];
  assert.deepEqual(companyContractsBroken(signed, [], 3), ["market:town"]);
  assert.deepEqual(companyContractsBroken(signed, [], 10), []);
  // through settleCompany: the business's store is filled each morning from the place's money, once a day
  const inn: CompanyBuilding = {
    ...building,
    trade: "tavern",
    orders: [{ item: "Herring", keep: 6, most: 5, sellers: ["market:town"] }],
  };
  const run = settleCompany(
    {
      gameCompany: { ...fresh([], 500), buildings: [inn] },
      gameReserves: [],
      gameInventory: [],
    },
    3 * 1440 + 60,
    { ...coast, say: (n) => `${n} copper` },
  );
  const herring = run.company.stashes.town!.items.find((x) => x.name === "Herring");
  assert.equal(herring?.quantity, 6);
  assert.ok(run.company.stashes.town!.money < 500);
  assert.ok(
    run.lines.some((l) => l.startsWith("Bought 6 Herring")),
    run.lines.join(" | "),
  );
}

// Livestock (design 2027-01-01): animals eat the store's feed, give goods a keeper collects, have young and wool at a
// season's turn where the pens have room, and go hungry, sick and die without feed, each step warned the day before
{
  assert.ok(companyAnimalsOf("wuxia").includes("buffalo") && !companyAnimalsOf("wuxia").includes("cattle"));
  assert.deepEqual(companyAnimalsOf("scifi"), ["vat", "insects", "algae"]);
  const herds: CompanyHerd[] = [{ kind: "hen", count: 10 }];
  const items = [{ id: "b", name: "Barley", quantity: 5 }];
  const base = {
    pens: { coop: 1 },
    crops: new Set(["barley"]),
    season: "summer",
    turned: false,
    roll: 0.5,
    where: "the farm",
  };
  companyHerdDay({ ...base, herds, items });
  assert.equal(items[0]!.quantity, 4, "ten hens eat one piece of feed a day");
  assert.ok(herds[0]!.ready!.Egg! > 0);
  const tended = companyHerdTend(herds);
  assert.equal(tended.goods.Egg, 7);
  assert.equal(tended.difficulty, 2);
  // a season's turn: young where the coop has room (12 hens to a coop)
  const born = companyHerdDay({ ...base, herds, items, turned: true });
  assert.equal(herds[0]!.count, 12);
  assert.equal(born.born, 2);
  assert.equal(companyAnimalRoom({ coop: 1 }, herds, "hen"), 0);
  // sheep give wool at spring's turn, not winter's
  const flock: CompanyHerd[] = [{ kind: "sheep", count: 2 }];
  const hay = [{ id: "h", name: "Hay", quantity: 50 }];
  companyHerdDay({ ...base, pens: { pen: 1 }, herds: flock, items: hay, season: "winter", turned: true });
  assert.equal(flock[0]!.ready?.Wool, undefined);
  companyHerdDay({ ...base, pens: { pen: 1 }, herds: flock, items: hay, season: "spring", turned: true });
  assert.equal(flock[0]!.ready!.Wool, 6, "two sheep and the lamb born that turn");
  // no feed: warned, fewer goods, sick, then one dies a day
  const starving: CompanyHerd[] = [{ kind: "goat", count: 3 }];
  const told: string[] = [];
  for (let d = 0; d < COMPANY_HUNGRY_DIE; d++)
    told.push(...companyHerdDay({ ...base, pens: { pen: 1 }, herds: starving, items: [] }).lines);
  assert.ok(
    told.some((l) => l.includes("will fall sick tomorrow")),
    told.join(" | "),
  );
  assert.ok(
    told.some((l) => l.includes("will start to die tomorrow")),
    told.join(" | "),
  );
  assert.equal(starving[0]!.count, 2);
  assert.deepEqual(companyButcher("pig", 2), { Pork: 12, Lard: 4, Hide: 2 });
  // the keeper's job, then settleCompany feeding the animals from the store each day
  const farm: CompanyBuilding = { ...building, pens: { coop: 1 }, herds: [{ kind: "hen", count: 12 }] };
  const keeperCo = { ...fresh([{ id: "b", name: "Barley", quantity: 40 }]), buildings: [farm] };
  keeperCo.members["npc:ada"] = { since: 1440, wagePerDay: 0, morale: 50, job: { kind: "tend" } };
  assert.equal(companyJobBlocked(keeperCo, ada, { kind: "tend" }, jobs.places.town, []), undefined);
  assert.equal(companyJobBlocked(fresh([]), ada, { kind: "tend" }, jobs.places.town, []), "needs-animals");
  const fields: CompanyJobWorld = {
    ...jobs,
    places: { town: { ...jobs.places.town!, gather: [{ kind: "crop", item: "Barley", rare: "Rye", difficulty: 1 }] } },
    seasonOf: () => "summer",
  };
  const run = settleCompany(
    { gameCompany: keeperCo, gameReserves: [ada], gameInventory: [], gameLifeSkills: {} },
    4 * 1440 + 60,
    fields,
  );
  const store = run.company.stashes.town!.items;
  assert.ok(store.find((x) => x.name === "Egg")!.quantity >= 8, JSON.stringify(store));
  assert.ok(store.find((x) => x.name === "Barley")!.quantity < 40, "the hens ate from the store");
  assert.ok((run.skills.ada?.farming ?? 0) > 0, "tending trains farming");
}

// A bathhouse's bath rooms (owner 2027-01-02: separate baths, scented, private, a second great bath, a sauna): they bring
// more customers and dearer baths, a scented bath uses a scented good and a sauna a firewood a day
{
  assert.equal(companyBathReason({ trade: "tavern" }, "sauna"), "needs-bathhouse");
  assert.equal(companyBathReason({ trade: "bathhouse", how: "rented" }, "sauna"), "needs-owned");
  assert.equal(companyBathReason({ trade: "bathhouse", baths: ["sauna"] }, "sauna"), "upgraded");
  assert.equal(companyBathReason({ trade: "bathhouse" }, "sauna"), undefined);
  assert.ok(companyBathAsk("second", 2, 10) > companyBathAsk("second", 0, 10));
  // separate baths matter more where mixed bathing puts people off; a cold sauna draws nobody
  assert.ok(
    companyBathDay({ baths: ["split"] }, { family: "wuxia" }).draw >
      companyBathDay({ baths: ["split"] }, { family: "modern" }).draw,
  );
  assert.equal(companyBathDay({ baths: ["sauna"] }, { family: "fantasy", fuel: false }).draw, 1);
  assert.ok(
    companyBathDay({ baths: ["sauna"] }, { family: "modern", fuel: false }).sauna,
    "an electric sauna needs no wood",
  );
  // each bath can be rebuilt small, medium or large: more places to bathe the larger it is; separate baths bring their
  // customers only when one room is for men and the other for women (owner 2027-01-02)
  assert.equal(companyBathSizeReason({ trade: "bathhouse" }, "main", "medium"), "same-size");
  assert.equal(companyBathSizeReason({ trade: "bathhouse" }, "second", "large"), "needs-second-bath");
  assert.equal(companyBathSizeReason({ trade: "bathhouse", baths: ["split"] }, "second", "large"), undefined);
  assert.ok(companyBathSizeAsk("large", 0, 10) > companyBathSizeAsk("small", 0, 10));
  assert.ok(
    companyBathDay({ bathSizes: { main: "large" } }, {}).seats > companyBathDay({}, {}).seats &&
      companyBathDay({ bathSizes: { main: "small" } }, {}).seats < companyBathDay({}, {}).seats,
  );
  assert.ok(
    companyBathDay({ baths: ["split"] }, { family: "wuxia" }).draw >
      companyBathDay({ baths: ["split"], bathFor: { main: "mixed" } }, { family: "wuxia" }).draw,
    "a mixed room takes away what separate baths bring",
  );
  const bathhouse = (baths: string[]): GameCompany => ({
    ...fresh([
      { id: "oil", name: "Lavender oil", quantity: 30 },
      { id: "wood", name: "Firewood", quantity: 5 },
    ]),
    buildings: [{ ...building, kind: "storefront", stations: ["stove"], trade: "bathhouse", standing: 60, baths }],
    members: { "npc:ada": { since: 0, wagePerDay: 0, morale: 50, job: { kind: "serve" } } },
  });
  const day = (company: GameCompany) =>
    companyJobDay({
      company,
      reserve: ada,
      job: { kind: "serve" },
      inventory: [],
      world: jobs,
      day: 3,
      market: {},
      reserves: [ada],
    });
  const plain = bathhouse([]);
  const full = bathhouse(["split", "scented", "private", "second", "sauna"]);
  const a = day(plain);
  const b = day(full);
  assert.ok(
    b.day.business!.customers > a.day.business!.customers,
    `${a.day.business!.customers} ${b.day.business!.customers}`,
  );
  assert.ok(b.day.earned > a.day.earned, `${a.day.earned} ${b.day.earned}`);
  const left = (c: GameCompany, name: string) => c.stashes.town!.items.find((s) => s.name === name)?.quantity ?? 0;
  assert.equal(left(plain, "Firewood"), 5, "no sauna, no wood burnt");
  assert.equal(left(full, "Firewood"), 4, "the sauna burns one firewood");
  const bathDay = full.buildings[0]!.bathDay!;
  assert.ok(bathDay.scented > 0 && bathDay.sauna, JSON.stringify(bathDay));
  assert.equal(left(full, "Lavender oil"), 30 - bathDay.scented, "each scented bath uses one scented good");
}

// Build mode step 1 (owner 2027-01-02): a room's use and name are kept per room; an empty name gives the generated one
// back; a use says what the room still needs; the Game Master hears the names
{
  let layout = buildingLayoutWith(undefined, "0:2", { use: "bedroom", name: '  The "Blue"   Room  ' });
  assert.deepEqual(layout.rooms?.["0:2"], { use: "bedroom", name: "The Blue Room" });
  layout = buildingLayoutWith(layout, "0:2", { name: "" });
  assert.deepEqual(layout.rooms?.["0:2"], { use: "bedroom" });
  layout = buildingLayoutWith(layout, "0:2", { use: null });
  assert.equal(layout.rooms?.["0:2"], undefined, "a room with nothing chosen leaves the record");
  assert.equal(buildingRoomUseOf("chamber"), "bedroom");
  assert.equal(buildingRoomUseOf("kitchen"), "kitchen");
  assert.equal(buildingRoomUseOf("bathA"), "bath");
  assert.equal(buildingRoomUseOf("workshop"), "workshop");
  assert.equal(buildingRoomUseOf("shop"), "shop");
  assert.deepEqual(buildingRoomMissing("bedroom", ["chest", "chair"]), ["bed"]);
  assert.deepEqual(buildingRoomMissing("bedroom", ["bed"]), []);
  assert.deepEqual(buildingRoomMissing("dining", ["longtable"]), ["seats"]);
  assert.equal(
    buildingLayoutWords(buildingLayoutWith(undefined, "1:0", { use: "office", name: "Counting room" })),
    "Counting room (office)",
  );
}
