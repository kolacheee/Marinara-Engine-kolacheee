// A base that grows and is defended (the owner's list, 2026-12-25): the watch hears of raids, the party can stand
// against them, and walls and guards hold without it.
import assert from "node:assert/strict";
import {
  companyContext,
  companyRaidFought,
  companyRaidRisk,
  companyUpgrade,
  companyUpgradeReason,
  settleCompany,
  type CompanyBuilding,
  type CompanyJobWorld,
  type GameCompany,
} from "../../../packages/shared/src/index.js";

const home = (defence: number): CompanyBuilding => ({
  placeId: "town",
  words: "house by the well",
  owners: ["Hero"],
  how: "bought",
  price: 10,
  day: 1,
  kind: "home",
  stations: [],
  shop: false,
  rentPerMonth: 0,
  nextRentDay: 999,
  ...(defence ? { upgrades: { defence } } : {}),
});
const jobs = (partyAt?: string): CompanyJobWorld => ({
  seed: 7,
  places: {
    town: {
      gather: [],
      recipes: [],
      worth: { "Iron knife": 3 },
      taste: null,
      dayFood: 10,
      raiders: "bandits",
      peril: 3,
    },
  },
  ...(partyAt ? { partyAt } : {}),
  skills: {},
  loyalty: {},
  magic: false,
  market: {},
  supplies: [],
  say: (n) => `${n}c`,
});
const company = (defence: number, more: Partial<GameCompany> = {}): GameCompany => ({
  buildings: [home(defence)],
  stashes: { town: { items: [{ id: "a", name: "Iron knife", quantity: 40 }], money: 6000, orders: [] } },
  members: {},
  supplies: [],
  currency: [],
  ...more,
});
const settle = (kept: GameCompany, day: number, partyAt?: string) =>
  settleCompany({ gameCompany: kept }, day * 1440 + 60, jobs(partyAt));

// Each way to grow is bought step by step, three at most, and only on what the company owns.
const grown = home(2);
assert.equal(companyUpgradeReason(grown, "defence"), undefined);
companyUpgrade(grown, "defence");
companyUpgrade(grown, "comfort");
assert.deepEqual(grown.upgrades, { defence: 3, comfort: 1 });
assert.equal(companyUpgradeReason(grown, "defence"), "upgraded");
// a tenant may hang a padlock and light a hearth, no more (playtest, 2026-12-25: a rented shed had nothing to add)
assert.equal(companyUpgradeReason({ ...home(0), how: "rented" }, "defence"), undefined);
assert.equal(companyUpgradeReason({ ...home(1), how: "rented" }, "defence"), "needs-owned");
assert.equal(companyUpgradeReason({ ...home(0), how: "rented" }, "beds"), "needs-owned");
assert.equal(companyRaidRisk(900, 0, 0).beaten, 0);
assert(companyRaidRisk(900, 2, 3).beaten > companyRaidRisk(900, 2, 0).beaten);

// Over a season something comes, never twice within a fortnight, and a watched place hears of it first.
let kept = company(1);
const days: number[] = [];
let warned = 0;
for (let day = 2; day < 200; day++) {
  const now = settle(kept, day);
  if (now.warnings.some((line) => line.includes("gives word"))) warned++;
  if (now.company.raidedDay !== undefined && now.company.raidedDay !== kept.raidedDay) days.push(now.company.raidedDay);
  // the owner puts right what was broken and taken
  kept = { ...now.company, buildings: [home(1)], stashes: company(1).stashes };
}
assert(days.length >= 2, `raids on ${days.join(", ")}`);
assert(days.every((day, index) => !index || day - days[index - 1]! >= 15));
assert(warned >= days.length);

// Heard of: the Game Master is told the day. The party away: it is settled without them.
const coming = company(0, { watchedDay: 9, raid: { placeId: "town", who: "bandits", day: 10, heard: true } });
assert.match(companyContext({ gameCompany: coming }, () => "Hollin").join("\n"), /on day 10/u);
const away = settle(coming, 11);
assert.equal(away.company.raid, undefined);
assert.match(away.warnings.join(" "), /with the party away: they took 20 Iron knife, 2000c/u);

// The party there: they are at the doors, and the fight decides it. Coming home a day late still meets them.
for (const day of [10, 11]) {
  const met = settle(coming, day, "town");
  assert(met.company.raid?.here, `day ${day}`);
  const meta = { gameCompany: met.company };
  assert.match(companyContext(meta, () => "Hollin").join("\n"), /NOW: bandits are attacking/u);
  assert.equal(companyRaidFought(meta, "elsewhere", true, day * 1440), null);
  const won = companyRaidFought(meta, "town", true, day * 1440)!;
  assert.equal(won.raid, undefined);
  assert.equal(won.stashes.town!.money, 6000);
  assert(companyRaidFought(meta, "town", false, day * 1440)!.stashes.town!.money < 6000);
  // Nothing done about it: it is over the day after.
  assert.equal(settle(met.company, day + 1, "town").company.raid, undefined);
}
console.info("Company raids: grown step by step, heard of, fought or left to the walls.");
