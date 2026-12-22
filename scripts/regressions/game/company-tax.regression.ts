// Land tax (owner 2026-12-22, like Kenshi): land the party owns in or near a settlement is taxed by it each month,
// paid from the place's money and then the purses; a month unpaid is owed, and at the next one missed the
// settlement takes the property. Rented property pays none: its rent covers it.
import assert from "node:assert/strict";
import {
  COMPANY_BEDS,
  COMPANY_BUILDINGS,
  COMPANY_CAPACITY,
  companyBuildingWords,
  companyPropertyAsk,
  companyContext,
  companyTaxed,
  settleCompany,
  worldLandTax,
  worldLandTaxRate,
  worldTaxingTown,
  WORLD_HOME_RENT_SHARE,
  type CompanyBuilding,
  type GameCompany,
} from "../../../packages/shared/src/index.js";

// The rate: from 0.3% to 1% a month, more in a big and thriving place, a little of each settlement's own.
const small = worldLandTaxRate(5, { id: "hamlet", rank: 0, prosperity: "struggling" });
const big = worldLandTaxRate(5, { id: "city", rank: 4, prosperity: "thriving" });
assert.ok(small < big, `${small} ${big}`);
// Owning stays cheaper than renting: the tax is a small part of the rent (it was nearly all of it), so a bought
// building pays for itself in well under the 100 months of rent its price is.
for (const rank of [0, 1, 2, 3, 4])
  for (const prosperity of ["struggling", "modest", "thriving"])
    for (let i = 0; i < 20; i++) {
      const rate = worldLandTaxRate(i, { id: `p${i}`, rank, prosperity });
      assert.ok(
        rate >= WORLD_HOME_RENT_SHARE * 0.08 && rate <= WORLD_HOME_RENT_SHARE * 0.3,
        `${rank} ${prosperity} ${rate}`,
      );
      assert.ok(1 / (WORLD_HOME_RENT_SHARE - rate) < 145, "months for a bought building to pay for itself");
    }
assert.ok(big > small, "a big thriving city taxes more than a struggling hamlet");
assert.equal(worldLandTaxRate(5, { id: "city", rank: 4 }), worldLandTaxRate(5, { id: "city", rank: 4 }));
const rates = new Set(Array.from({ length: 12 }, (_, i) => worldLandTaxRate(5, { id: `t${i}`, rank: 2 })));
assert.ok(rates.size > 3, "each settlement sets its own");
assert.equal(worldLandTax(10_000, 0.005), 50);
assert.equal(worldLandTax(10, 0.005), 1, "never less than the smallest coin");

// Who collects: the settlement itself, else the nearest one within reach, else nobody.
const places = [
  { id: "town", at: { x: 10, y: 10 }, rank: 2 },
  { id: "far-town", at: { x: 30, y: 10 }, rank: 3 },
  { id: "farm", at: { x: 13, y: 10 } },
  { id: "wilds", at: { x: 20, y: 30 } },
];
assert.equal(worldTaxingTown(places, "town", 4)?.id, "town");
assert.equal(worldTaxingTown(places, "farm", 4)?.id, "town", "land just outside pays the nearest settlement");
assert.equal(worldTaxingTown(places, "wilds", 4), undefined, "out past a day's walk nobody collects");

// Collecting: one line a settlement, from the stash first.
const owned = (words: string, tax?: CompanyBuilding["tax"]): CompanyBuilding => ({
  placeId: "town",
  words,
  owners: ["Party"],
  how: "bought",
  price: 1000,
  day: 1,
  kind: "home",
  stations: [],
  shop: false,
  rentPerMonth: 0,
  nextRentDay: 999,
  ...(tax ? { tax } : {}),
});
const taxOf = (perMonth: number) => ({ townId: "town", townName: "Ashby", perMonth, nextDay: 31 });
const rented: CompanyBuilding = {
  ...owned("stall on the market street", taxOf(5)),
  how: "rented",
  rentPerMonth: 1,
  nextRentDay: 31,
};
assert.equal(companyTaxed(rented), false, "a rented building's rent covers the tax");
const company = (money: number): GameCompany => ({
  buildings: [owned("house by the well", taxOf(4)), owned("workshop on the market street", taxOf(6)), rented],
  stashes: { town: { items: [], money, orders: [] } },
  members: {},
  supplies: [],
  currency: [],
});
const meta = (c: GameCompany, day: number) => ({ gameCompany: c, gameInventory: [], gameTime: { day } });
const paid = settleCompany(meta(company(100), 31), 31 * 1440 + 600, undefined);
assert.equal(paid.company.stashes.town!.money, 100 - 4 - 6 - 1, "both taxes and the rent paid from the stash");
const taxLines = paid.lines.filter((l) => /land tax/.test(l));
assert.deepEqual(taxLines, [
  "Paid 10 land tax to Ashby for the house by the well and the workshop on the market street.",
]);
assert.ok(paid.company.buildings.filter(companyTaxed).every((b) => b.tax.nextDay === 61));

// Unpaid: owed and warned; the next month unpaid too, the settlement takes it and its tag ends as lost.
const broke = settleCompany(meta(company(0), 31), 31 * 1440 + 600, undefined);
const house = broke.company.buildings.find((b) => b.words === "house by the well")!;
assert.equal(house.tax?.owed, 4);
assert.equal(house.tax?.missed, 1);
assert.equal(house.lapsed, undefined);
assert.ok(broke.lines.some((l) => /Ashby's tax collector came for 4 land tax on the house by the well/.test(l)));
assert.match(
  companyContext(meta(broke.company, 31), (id) => (id === "town" ? "Ashby" : undefined)).join(" "),
  /land tax 4 a month to Ashby, next on day 61, 4 unpaid: Ashby takes it if the next goes unpaid too/,
);
const seized = settleCompany(meta(broke.company, 61), 61 * 1440 + 600, undefined);
const gone = seized.company.buildings.find((b) => b.words === "house by the well")!;
assert.equal(gone.lapsed, true);
assert.equal(gone.seized, true);
assert.ok(seized.ended.some((b) => b.words === "house by the well"));
assert.ok(seized.lines.some((l) => /Ashby has seized the house by the well for unpaid land tax/.test(l)));

// Paying late clears what was owed: last month's and this month's together.
const late = structuredClone(broke.company);
late.stashes.town!.money = 100;
const caught = settleCompany(meta(late, 61), 61 * 1440 + 600, undefined);
const kept = caught.company.buildings.find((b) => b.words === "house by the well")!;
assert.equal(kept.lapsed, undefined);
assert.equal(kept.tax?.owed, undefined);
assert.ok(
  caught.lines.some((l) => /Paid 20 land tax to Ashby/.test(l)),
  caught.lines.join(" | "),
);

// A field: land just outside the settlement, bought or rented and taxed like the rest; a small store and two beds.
assert.ok(COMPANY_BUILDINGS.includes("field"));
assert.equal(COMPANY_BEDS.field, 2);
assert.ok(COMPANY_CAPACITY.field <= COMPANY_CAPACITY.stall);
assert.equal(companyBuildingWords("field"), "field on the edge of town");
assert.equal(
  companyBuildingWords("field", { id: "space_opera", family: "scifi" }),
  "growing dome on the edge of the station",
);
assert.equal(companyBuildingWords("stall"), "stall on the market street");
// A space setting has no market street: its shops stand on the station's concourse.
assert.equal(companyBuildingWords("storefront", { id: "space_opera", family: "scifi" }), "storefront on the concourse");
const fieldAsk = companyPropertyAsk("field", 2, 10);
assert.ok(fieldAsk.price > 0 && fieldAsk.price < companyPropertyAsk("warehouse", 2, 10).price);
const field = { ...owned("field on the edge of town", taxOf(3)), kind: "field" as const };
const farmed = settleCompany(meta({ ...company(100), buildings: [field] }, 31), 31 * 1440 + 600, undefined);
assert.ok(farmed.lines.includes("Paid 3 land tax to Ashby for the field on the edge of town."));

// The collector leaves the food money of the people posted there while the party's purse can pay (playtest,
// 2026-12-22: the stash was emptied for the tax and three workers went hungry beside a full purse); when the purse
// can't, the food money goes too rather than the land.
{
  const posted = { id: "ada", name: "Ada", card: null, post: { kind: "place", placeId: "town" } };
  const jobs = {
    seed: 1,
    places: { town: { gather: [], recipes: [], worth: {}, taste: null, dayFood: 2 } },
    skills: {},
    loyalty: {},
    magic: false,
    market: {},
    supplies: [],
  } as unknown as Parameters<typeof settleCompany>[2];
  const fed = (purse: number) => {
    const c = company(20); // less than two weeks of food for one: 28
    c.buildings = [c.buildings[0]!]; // the house: 4 a month
    c.members = { ada: { since: 31 * 1440 + 600, wagePerDay: 0, morale: 50, job: { kind: "rest" } } };
    c.currency = [{ item: "coin:coin", name: "coin", value: 1 }];
    return settleCompany(
      {
        gameCompany: c,
        gameReserves: [posted],
        gameInventory: purse ? [{ id: "purse", name: "coin", item: "coin:coin", quantity: purse }] : [],
        gameTime: { day: 31 },
      },
      31 * 1440 + 600,
      jobs,
    );
  };
  const rich = fed(500);
  assert.equal(rich.company.stashes.town!.money, 20, "the food money stays");
  assert.equal(rich.inventory.find((s) => s.id === "purse")?.quantity, 496, "the purse pays");
  const poor = fed(0);
  assert.equal(poor.company.stashes.town!.money, 16, "no purse: the food money pays");
  assert.equal(poor.company.buildings[0]!.tax?.owed, undefined);
}

console.log("company-tax: ok");
