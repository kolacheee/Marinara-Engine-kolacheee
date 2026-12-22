// Phase 9: reserves are hurt or taken, never killed, when thieves or road attackers win (owner 2026-12-22). A hurt
// one can't work until mended by days in a bed; a badly hurt or captive one joins no fight; a captive is held at a
// real place until a fight won there or a ransom frees them.
import assert from "node:assert/strict";
import {
  companyContext,
  companyFightersAt,
  companyFreeCaptives,
  companyLaidUp,
  companyReserveHurt,
  createMarinaraCardProgression,
  marinaraPartyFighter,
  MARINARA_PARTY_TEMPERAMENTS,
  settleCompany,
  type CompanyBuilding,
  type CompanyJobWorld,
  type GameCompany,
  type GameReserve,
} from "../../../packages/shared/src/index.js";

const progression = createMarinaraCardProgression({
  gameId: "g",
  card: { name: "Bo", class: "Fighter" },
  temperament: MARINARA_PARTY_TEMPERAMENTS[0],
});
const most = marinaraPartyFighter("npc:bo", "Bo", progression).maxHp;
const bo: GameReserve = {
  id: "npc:bo",
  name: "Bo",
  card: { name: "Bo", marinara: progression },
  post: { kind: "place", placeId: "town" },
};
const ada: GameReserve = { id: "npc:ada", name: "Ada", card: null, post: { kind: "place", placeId: "town" } };
const home: CompanyBuilding = {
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
};
const jobs: CompanyJobWorld = {
  seed: 7,
  places: {
    town: {
      townId: "town",
      rank: 2,
      gather: [],
      recipes: [],
      worth: { "Iron knife": 3 },
      taste: { wants: [], plenty: [] },
      dayFood: 10,
      workRate: 2,
    },
  },
  skills: {},
  loyalty: {},
  magic: false,
  market: {},
  supplies: [],
  say: (n) => `${n}c`,
  hideout: () => ({ id: "den", name: "Wolf Den" }),
};

// A robbed cart: everyone with it is hurt or taken, and nobody dies.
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
        from: "town",
        to: "port",
        toName: "Port",
        fromName: "Harrow",
        arrive: 3 * 1440,
        days: 9,
        members: ["npc:ada", "npc:bo"],
        hired: 0,
        cargo: [{ id: "a", name: "Iron knife", quantity: 2 }],
      },
    },
  ],
});
const seen = new Set<string>();
for (let n = 0; n < 200; n++) {
  const after = settleCompany({ gameCompany: roadCompany(`cart-${n}`), gameReserves: [ada, bo] }, 3 * 1440 + 10, jobs);
  if (!after.lines.some((l) => l.startsWith("Cart 1 was robbed"))) {
    assert.ok(!after.company.members["npc:bo"]?.captive);
    continue;
  }
  const boNow = after.reserves!.find((r) => r.id === "npc:bo")!;
  const captive = after.company.members["npc:bo"]?.captive;
  if (captive) {
    seen.add("taken");
    assert.deepEqual({ placeId: captive.placeId, name: captive.name }, { placeId: "den", name: "Wolf Den" });
    assert.ok(captive.ransom > 0);
    assert.ok(
      after.lines.some((l) =>
        l.startsWith(
          `Bo was taken in the robbery on the road to Port and is held at Wolf Den; the takers ask ${captive.ransom}c`,
        ),
      ),
      after.lines.join(" | "),
    );
    assert.ok(!after.lines.some((l) => l.includes("reached Port") && l.includes("Bo")), "a captive never arrives");
    assert.equal(companyFightersAt({ gameCompany: after.company, gameReserves: after.reserves }, "port").length, 0);
  } else {
    seen.add("hurt");
    const hurt = companyReserveHurt(boNow);
    assert.ok(hurt > 0 && hurt < most, `hurt, never killed (${hurt} of ${most})`);
    assert.ok(after.lines.includes("Bo was hurt in the robbery on the road to Port and can't work until mended."));
  }
  if (after.company.members["npc:ada"]?.captive) seen.add("ada taken");
}
assert.deepEqual([...seen].sort(), ["ada taken", "hurt", "taken"], [...seen].join());
// Someone who never fought a Classic fight has no hit points written yet, and is hurt all the same.
{
  const plain = { ...bo, card: { name: "Bo" } };
  const hurt = Array.from({ length: 40 }, (_, n) =>
    settleCompany({ gameCompany: roadCompany(`cart-${n}`), gameReserves: [ada, plain] }, 3 * 1440 + 10, jobs),
  ).find((after) => after.lines.some((l) => l.startsWith("Bo was hurt")))!;
  assert.ok(companyLaidUp(hurt.reserves!.find((r) => r.id === "npc:bo")!));
}

// Hurt: no work while hurt; past half their hit points, no fights either; days in a bed mend them, told once.
const hurtBo = (hpLost: number): GameReserve => ({
  ...bo,
  card: { ...bo.card!, marinaraVitals: { hpLost, mpLost: 0 } },
});
const badly = hurtBo(most - 1);
const lightly = hurtBo(1);
assert.ok(companyLaidUp(badly) && !companyLaidUp(lightly));
const atHome: GameCompany = {
  buildings: [home],
  stashes: { town: { items: [], money: 0, orders: [] } },
  members: { "npc:bo": { since: 1440, wagePerDay: 0, morale: 50, job: { kind: "work" } } },
  supplies: [],
  currency: [],
  watchedDay: 99,
};
assert.deepEqual(
  companyFightersAt({ gameCompany: atHome, gameReserves: [badly] }, "town").map((r) => r.id),
  [],
  "too badly hurt to fight",
);
assert.deepEqual(
  companyFightersAt({ gameCompany: atHome, gameReserves: [lightly] }, "town").map((r) => r.id),
  ["npc:bo"],
  "a scratch still fights",
);
let mending = settleCompany({ gameCompany: atHome, gameReserves: [badly] }, 2 * 1440 + 5, jobs);
let mendingReserves = mending.reserves ?? [badly];
assert.equal(mending.company.members["npc:bo"]!.jobStopped, "hurt", "no work while hurt");
assert.ok(companyReserveHurt(mending.reserves![0]!) < most - 1, "a day in a bed mends some");
let mendedOn = 0;
let told = 0;
for (let d = 3; d < 20; d++) {
  mending = settleCompany({ gameCompany: mending.company, gameReserves: mendingReserves }, d * 1440 + 5, jobs);
  mendingReserves = mending.reserves ?? mendingReserves;
  told += mending.lines.filter((l) => l === "Bo has mended and can work again.").length;
  if (!mendedOn && !companyReserveHurt(mendingReserves[0]!)) mendedOn = d;
}
assert.ok(mendedOn > 0 && mendedOn < 12, `mended in days (${mendedOn})`);
assert.equal(told, 1, "the mending is told once");
assert.notEqual(mending.company.members["npc:bo"]!.jobStopped, "hurt", "back at work once mended");
// With no bed where they wait, a wound stays.
const noBed = settleCompany({ gameCompany: { ...atHome, buildings: [] }, gameReserves: [badly] }, 5 * 1440 + 5, jobs);
assert.equal(companyReserveHurt((noBed.reserves ?? [badly])[0]!), most - 1, "no bed, no mending");

// Captive: no upkeep, work or fights; the Game Master hears where; freed by a fight or a ransom there.
const held: GameCompany = {
  ...atHome,
  members: {
    "npc:bo": {
      since: 1440,
      wagePerDay: 3,
      morale: 50,
      job: { kind: "work" },
      captive: { placeId: "den", name: "Wolf Den", ransom: 100, day: 1 },
    },
  },
};
const meta = { gameCompany: held, gameReserves: [bo], gameTime: { day: 4, hour: 1, minute: 0 } };
const waited = settleCompany(meta, 4 * 1440 + 60, jobs);
assert.equal(waited.company.members["npc:bo"]!.since, 1440, "a captive's days don't run");
assert.equal(waited.company.members["npc:bo"]!.wagesOwed ?? 0, 0, "nor their wages");
assert.deepEqual(companyFightersAt(meta, "town"), [], "a captive joins no fight at their post");
const context = companyContext(meta, (id) => (id === "town" ? "Harrow" : undefined));
assert.ok(
  context.some((l) => l.startsWith("Bo of the company is held captive at Wolf Den; a fight the party wins there")),
  context.join(" | "),
);
assert.ok(!context.some((l) => l.includes("waiting: Bo")), "a captive isn't waiting at their post");
assert.equal(companyFreeCaptives(meta, "town", 4 * 1440, "fight"), null, "a fight elsewhere frees nobody");
const freed = companyFreeCaptives(meta, "den", 4 * 1440 + 60, "fight")!;
assert.deepEqual(freed.freed, ["Bo"]);
assert.equal(freed.company.members["npc:bo"]!.captive, undefined);
assert.equal(freed.company.members["npc:bo"]!.since, 4 * 1440 + 60, "their days start again when freed");
assert.ok(freed.company.news!.some((n) => n.text === "Bo was freed at Wolf Den when the party won the fight there."));
const ransomed = companyFreeCaptives(meta, "den", 4 * 1440 + 60, "ransom", "npc:bo")!;
assert.ok(ransomed.company.news!.some((n) => n.text === "Bo was let go at Wolf Den for the ransom."));

// A break-in its guards lose hurts or takes them.
const rich = (): GameCompany => ({
  buildings: [{ ...home, words: "warehouse on the market street", kind: "warehouse" }],
  stashes: { town: { items: [{ id: "kn", name: "Iron knife", quantity: 2000 }], money: 4000, orders: [] } },
  members: { "npc:bo": { since: 60 * 1440, wagePerDay: 0, morale: 50, job: { kind: "guard" } } },
  supplies: [],
  currency: [],
  watchedDay: 0,
});
let taken = 0;
let lost = 0;
for (let seed = 1; seed <= 3000; seed++) {
  const night = settleCompany({ gameCompany: { ...rich(), watchedDay: 58 }, gameReserves: [bo] }, 60 * 1440 + 5, {
    ...jobs,
    seed,
  });
  const boNow = (night.reserves ?? [bo]).find((r) => r.id === "npc:bo")!;
  if (night.lines.some((l) => l.startsWith("Bo was hurt in the break-in at the warehouse on the market street"))) {
    assert.ok(companyReserveHurt(boNow) > 0 && companyReserveHurt(boNow) < most);
    lost++;
  } else if (night.company.members["npc:bo"]?.captive) {
    assert.ok(night.lines.some((l) => l.startsWith("Bo was taken in the break-in")));
    lost++;
    taken++;
  }
}
// Three in ten are taken: the roll must not follow the ones that decided the break-in itself.
assert.ok(lost > 50 && taken / lost > 0.18 && taken / lost < 0.42, `taken in ${taken} of ${lost} lost break-ins`);
console.info("company harm: robbed carts and lost break-ins hurt or take reserves; mending; captives freed");
