// Property the Game Master's telling has the party buy or rent is paid for, once, near its listed price.
import assert from "node:assert/strict";
import {
  companyPropertyAsk,
  worldHomeHeldAs,
  worldHomeSaid,
  type GameInventoryStack,
  type WorldHome,
} from "../../../packages/shared/src/index.js";
import {
  propertyPaidUntagged,
  buysNotMade,
  propertyToldOnly,
  settleGameHomesTold,
} from "../../../packages/server/src/services/game/game-homes-told.js";
import { gameHomeWorth, type GameHomeMoney } from "../../../packages/server/src/services/game/game-homes.service.js";

const coin = (name: string, value: number) => ({ item: name, name, value, family: "coins" });
const money = {
  family: [coin("gold", 100), coin("silver", 10), coin("copper", 1)],
  everyday: 4,
} as unknown as GameHomeMoney;
const purse = (copper: number) =>
  [{ id: "c", name: "copper", item: "copper", quantity: copper }] as unknown as GameInventoryStack[];
const ask = companyPropertyAsk("storefront", 0, money.everyday);
const home = (over: Partial<WorldHome> = {}): WorldHome => ({
  placeId: "p1",
  words: "the old chandlery on Mill Lane",
  owners: ["Ada"],
  how: "bought",
  kind: "storefront",
  price: ask.price,
  priceWords: worldHomeSaid(ask.price, money.family),
  day: 3,
  ...over,
});
const tag = (each: WorldHome) =>
  `She signs. [world: owned="${each.words}" place="Mill" owner="Ada" how="${each.how}" building="storefront" result="ok"]`;
const settle = (each: WorldHome, coins: number, before: WorldHome[] = [], more = "") =>
  settleGameHomesTold(tag(each) + more, {
    before,
    after: [...before.filter((held) => held.words !== each.words), each],
    money,
    stacks: purse(coins),
    rankOf: () => 0,
  });
const paid = (text: string) =>
  [...text.matchAll(/action="pay" amount="(\d+) (\w+)"/g)].reduce(
    (sum, [, count, name]) => sum + Number(count) * money.family.find((each) => each.name === name)!.value,
    0,
  );

// a price in words counts whatever the number of its coins is called
{
  const modern = { family: [coin("dollar", 100), coin("cent", 1)], everyday: 1500 } as unknown as GameHomeMoney;
  assert.equal(gameHomeWorth("1,110 dollars a month", modern), 111000);
  assert.equal(gameHomeWorth("1 dollar 5 cents", modern), 105);
}
// paid in full when the reply takes nothing itself
assert.equal(paid(settle(home(), ask.price)), ask.price);
assert.match(settle(home(), ask.price), /result="ok"/);
// a price left out is the listed one
assert.equal(paid(settle(home({ price: undefined, priceWords: undefined }), ask.price)), ask.price);
// what the reply already pays is not taken twice
assert.equal(paid(settle(home(), ask.price, [], `[inventory: action="pay" amount="${ask.price} copper"]`)), ask.price);
// the reply's own payment and the Engine's are taken from every purse, not the player's alone
{
  const both = settle(home(), ask.price, [], `[inventory: action="pay" amount="5 copper"]`);
  assert.match(both, /\[inventory: action="pay" amount="5 copper" who="party"\]/);
  assert.ok([...both.matchAll(/action="pay"[^\]]*\]/g)].every(([one]) => /who="party"/.test(one)));
}
// a rent takes its first month
const rented = home({ how: "rented", price: ask.rent, priceWords: worldHomeSaid(ask.rent, money.family) });
assert.equal(paid(settle(rented, ask.price)), ask.rent);
// a bunk in a hostel may cost far less than a house, which may not
{
  const month = companyPropertyAsk("home", 0, money.everyday).rent;
  const cheap = (words: string) =>
    settle(home({ words, kind: "home", how: "rented", price: Math.ceil(month / 10), priceWords: undefined }), month);
  assert.match(cheap("a three-bunk capsule room at Bayo's hostel"), /result="ok"/);
  assert.match(cheap("the tall house on the square"), /far-below/);
}
// told again, in the same words or nearly, it costs nothing more; bought after it was rented, it does
assert.equal(paid(settle(home(), ask.price, [home()])), 0);
assert.equal(paid(settle(home({ words: "chandlery, Mill Lane" }), ask.price, [home()])), 0);
assert.equal(paid(settle(home(), ask.price, [rented])), ask.price);
// one shared landmark does not make two stalls one
{
  const stall = (words: string) => home({ words, kind: "stall", how: "rented" });
  const first = stall("a market stall on the square, beside the chandler's front");
  assert.ok(
    paid(settle(stall("a second market stall on the square, across from the chandler's front"), ask.price, [first])) >
      0,
  );
  assert.equal(paid(settle(stall("the market stall beside the chandler's front"), ask.price, [first])), 0);
}
// a second property is another purchase
assert.equal(paid(settle(home({ words: "the tannery by the weir" }), ask.price, [home()])), ask.price);
// too poor, or a price nobody would sell for: no deal, and the reason names the price
const poor = settle(home(), ask.price - 1);
assert.equal(paid(poor), 0);
assert.match(poor, /result="refused" reason="the-party-cannot-pay-/);
const cheap = settle(home({ price: 3, priceWords: "3 copper" }), ask.price);
assert.equal(paid(cheap), 0);
assert.match(cheap, /result="refused" reason="far-below-its-price-of-/);
// gifts and what they always had stay free
assert.equal(paid(settle(home({ how: "given" }), 0)), 0);
assert.match(settle(home({ how: "given" }), 0), /result="ok"/);

console.info("Company story purchase regression passed.");

// a deal told and paid without its tag is noticed, and what it took is not taken again once the tag comes
{
  const deal = 'She counts the coins for the first month. [inventory: action="pay" amount="5 copper" result="ok"]';
  assert.ok(propertyToldOnly(deal));
  assert.equal(buysNotMade('[inventory: action="buy" item="Kit" result="ok"]'), "");
  assert.match(
    buysNotMade(
      '[inventory: action="buy" item="Kit" result="ok"] [inventory: action="buy" item="Flashlight" result="refused" reason="cannot-afford" price="18 dollar"]',
    ),
    /Not bought last turn.*: Flashlight \(the purse did not hold the price; 18 dollar\)\. /u,
  );
  const answered = (result: string) =>
    `[world: owned="the eaves room" place="Ashby" owner="Hero" how="rented" building="home" price="84 copper" ${result}]`;
  assert.equal(
    propertyPaidUntagged([deal, answered('result="refused" reason="x"'), "Rain."]),
    deal,
    "still to be tagged",
  );
  assert.equal(propertyPaidUntagged([deal, answered('result="ok"'), "Rain."]), undefined, "settled");
  assert.ok(!propertyToldOnly('Stew and bread. [inventory: action="pay" amount="5 copper" result="ok"]'));
  assert.ok(!propertyToldOnly(tag(home({ how: "rented" })) + deal));
  const late = settleGameHomesTold(tag(home()), {
    before: [],
    after: [home()],
    money,
    stacks: purse(ask.price - 5),
    rankOf: () => 0,
    paidBefore: 5,
  });
  assert.match(late, /result="ok"/);
  assert.equal(paid(late), ask.price - 5);
}

// a neighbour's flat the story speaks of is not the party's; one they pay for is
{
  const flat = (words: string) => home({ words, how: "rented", kind: undefined, price: 100, priceWords: undefined });
  const mine = flat("a small flat above the launderette on Mill Row");
  const next = flat("the flat downstairs on Mill Row");
  assert.match(settle(next, 100000, [mine]), /result="refused"/);
  assert.match(settle(next, 100000, [mine], " You pay the first month's rent."), /result="ok"/);
}

// told again in fewer words, a rented place is the one the party has
{
  const shop = {
    placeId: "p1",
    words: "the Corder wheelwright's shop on Shut Row, yard and loft",
    kind: "workshop" as const,
  };
  const held = [{ ...shop, owners: ["Oren"], how: "rented" as const, day: 2 }];
  assert.equal(worldHomeHeldAs({ ...shop, words: "the Corder wheelwright's shop on Shut Row" }, held), held[0]);
  assert.equal(worldHomeHeldAs({ ...shop, words: "the cooper's yard on Shut Row" }, held), undefined);
}
