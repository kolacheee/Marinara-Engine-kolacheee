// Phase 9 step C: a reserve posted at a company place works a day at a time as the clock passes.
import assert from "node:assert/strict";
import {
  companyJobDay,
  companyJobBlocked,
  settleCompany,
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
      gather: [{ kind: "ore", item: "Iron ore", rare: "Silver nugget" }],
      recipes: [ingot, knife],
      worth: { "Iron ore": 0.2, "Silver nugget": 1, "Iron ingot": 1, "Iron knife": 3, Rations: 1 },
      taste: { wants: [], plenty: [] },
      dayFood: 10,
      workRate: 2,
    },
  },
  skills: { ada: { smithing: 400 } },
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
assert.deepEqual(meta.gameLifeSkills, { ada: { smithing: 400 } }, "no life skill gained off screen");
// Without the jobs context (an old caller), jobs don't run.
assert.equal(settleCompany(meta, 4 * 1440 + 60).company.stashes.town!.money, 0);
// Tool wear: a common pick breaks after forty working days, a masterwork one lasts twice as long.
const wearOut = (quality?: "masterwork") => {
  const c = fresh([{ id: "pick", name: "Miner's pick", quantity: 1, ...(quality ? { quality } : {}) }]);
  building.kind = "warehouse"; // room for a long dig
  for (let d = 0; d < 200; d++) {
    const one = companyJobDay({
      company: c,
      reserve: ada,
      job: { kind: "gather" },
      inventory: [],
      world: jobs,
      day: d,
      market: {},
    });
    if (one.day.broke)
      return { days: d + 1, broke: one.day.broke, left: c.stashes.town!.items.some((s) => s.id === "pick") };
  }
  return null;
};
const common = wearOut();
assert.deepEqual(common, { days: 40, broke: { id: "pick", name: "Miner's pick", carried: false }, left: false });
assert.equal(wearOut("masterwork")?.days, 80);
// A pick the worker carries: settleCompany takes it from the inventory, and says so.
building.kind = "warehouse";
const carriedMeta = {
  gameCompany: {
    ...fresh([]),
    members: { "npc:ada": { since: 1440, wagePerDay: 0, morale: 50, job: { kind: "gather" } } },
    wear: { pick: 39 * 480 },
  },
  gameReserves: [ada],
  gameInventory: [{ id: "pick", name: "Miner's pick", quantity: 1, holder: "Ada" }],
};
const broke = settleCompany(carriedMeta, 2 * 1440 + 60, jobs);
assert.ok(!broke.inventory.some((s) => s.id === "pick"));
assert.ok(broke.lines.includes("Ada's Miner's pick wore out and broke."), broke.lines.join(" | "));
console.info("company jobs: gather, craft, sell, work, settle, tool wear");
