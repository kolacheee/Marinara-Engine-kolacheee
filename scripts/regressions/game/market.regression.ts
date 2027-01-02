// The market (hookup plan, phase 9): what goods are worth, what each settlement wants, how a town sold too much pays
// less and recovers, and special orders for made goods.
import assert from "node:assert/strict";
import {
  marketListWithRooms,
  marketWithRooms,
} from "../../../packages/server/src/services/game/game-market.service.js";
import { storySalesMetadata, storySoldGoods } from "../../../packages/server/src/services/game/story-sales.js";
import {
  WORLD_GENERATOR_VERSION,
  WORLD_STARTER_KITS,
  checkWorldBrief,
  gameTradePlace,
  isPlaceDescription,
  worldStartSizeAsked,
  compileGameWorld,
  parseWorldKit,
  worldGoodsWorth,
  worldMarketAfterSale,
  worldMarketFromMetadata,
  worldMarketPays,
  worldMarketStock,
  worldOrderStacks,
  worldRecipes,
  worldSpecialOrder,
  worldRecipeNotes,
  worldRecipesLine,
  worldRecipesUnknown,
  worldRecipePlans,
  worldRecipesUnfound,
  worldRecipesResearched,
  worldResearchWork,
  worldShopOffers,
  worldShopWorth,
  marinaraItemName,
  marinaraItemPlace,
  worldWareOnShelves,
  worldWareTrade,
  worldShopSoldFromMetadata,
  worldTownRecipes,
  worldTownTaste,
  type GameWorld,
} from "../../../packages/shared/src/index.js";

for (const id of ["high_fantasy", "space_opera"]) {
  const parsed = parseWorldKit(WORLD_STARTER_KITS.find((each) => each.id === id)!);
  assert.ok(parsed.ok);
  const kit = parsed.kit;
  const brief = checkWorldBrief(kit, {
    briefVersion: 1,
    premise: "A valley held at harvest",
    places: [
      {
        name: "Thrushwick",
        layer: kit.layers.find((each) => each.settlements)!.id,
        size: kit.sizes.at(-1)!.id,
        tags: [],
      },
    ],
    peopleNames: kit.cultures.map((culture) => ({
      culture: culture.id,
      given: ["Ama", "Tobin", "Hesk", "Mira", "Elara", "Oswin", "Bryn", "Cato", "Tamsin", "Wren", "Edda", "Fenn"],
      family: ["Arnwald", "Fennick", "Holt", "Marrow", "Voss", "Drey", "Callow"],
    })),
  });
  assert.ok(brief.ok, JSON.stringify(brief));
  const stored = {
    seed: 7,
    generatorVersion: WORLD_GENERATOR_VERSION,
    grounding: "expand" as const,
    brief: brief.brief,
  };
  const game: GameWorld = { kit, ...stored, world: compileGameWorld({ kit, ...stored }) };
  const worth = worldGoodsWorth(game);
  {
    // The counter also buys what else has a price, for less than the shops ask (Sonnet screens playtest, 2026-12-24).
    const skins = worldShopWorth(game, worldRecipes(game), 4, new Map(), ["Adder skin", "Skeleton key"]);
    assert.deepEqual([skins.has("Adder skin"), skins.has("Skeleton key")], [true, false]);
    const stocked = worldShopWorth(game, worldRecipes(game), 4, new Map([["Hawk-eye Charm", 40]]));
    assert.equal(stocked.get("Hawk-eye Charm"), 2.5);
    assert.equal(worth.has("Hawk-eye Charm"), false);
    assert.equal(worldWareTrade("Hawk-eye Charm"), "charm");
    assert.equal(worldWareTrade("Iron Shortsword"), "arms");
    assert.equal(worldWareTrade("Healing Potion"), "remedy");
    assert.equal(worldWareTrade("Boar spear", "weapon"), "arms");
    assert.equal(worldWareTrade("Rope (50ft)"), "sundry");
    assert.equal(worldWareTrade("Jar of wine"), "meal");
    const today = marinaraItemPlace("modern_day");
    const named = (id: string) => marinaraItemName(id, today);
    assert.equal(worldWareTrade(named("leathers-t1"), undefined, today), "dress");
    assert.equal(worldWareTrade(named("smoke-bomb"), undefined, today), "arms", "a smoke grenade is no medicine");
    assert.equal(worldWareOnShelves(named("bomb-fire-1"), today), false, "no counter sells grenades today");
    assert.equal(worldWareOnShelves(named("ammo-fire"), today), false);
    assert.equal(worldWareOnShelves(named("ammo-pierce"), today), true);
    const fantasy = marinaraItemPlace("high_fantasy");
    assert.equal(worldWareOnShelves(marinaraItemName("bomb-fire-1", fantasy), fantasy), true);
  }
  {
    // The inn asks in the story what the town card does, however the reply counts the beds.
    const quoter = {
      quote: ({ item }: { item: string }) => ({
        ok: true as const,
        item,
        name: item,
        service: true,
        family: [],
        owed: 5,
        price: "5 copper",
        level: "fair",
      }),
    };
    const market = marketWithRooms(quoter, { price: 3, said: "3 copper", members: 3 });
    const asked = (item: string, count: number) => {
      const quote = market.quote({ item, count, stacks: [] });
      return quote.ok ? [quote.owed, quote.price] : null;
    };
    assert.deepEqual(asked("A night at the inn", 1), [3, "3 copper"]);
    assert.deepEqual(asked("A night at the inn", 3), [3, "3 copper"]);
    assert.equal(asked("A night at the inn", 4)![0], 6);
    assert.equal(asked("A haircut", 1)![0], 5);
    assert.equal(
      marketListWithRooms(
        "- Sold here: Rope 2 copper, A night at the inn 5 copper (a service), Night oil 3 copper, A bath 1 copper (a service)",
        { price: 2, said: "2 copper", members: 3 },
      ),
      "- Sold here: Rope 2 copper, A night at the inn 2 copper for the whole party (a service), Night oil 3 copper, A bath 1 copper (a service)",
    );
  }
  {
    // Goods sold in the story fill the shelves and the day's count; telling the reply again counts them once.
    const [item] = [...worth.keys()];
    const town = game.world.places.find((place) => place.rank !== undefined)!;
    const earned = `[inventory: action="earn" item="Coin" count="4" result="ok"]`;
    const journal = [{ item: item!.toUpperCase(), action: "removed", quantity: 5 }];
    assert.deepEqual(storySoldGoods("They hand it over.", journal), [], "a gift is no sale");
    const sold = storySoldGoods(earned, journal);
    assert.equal(sold.length, 1);
    const tell = (metadata: Record<string, unknown>, more: object = {}) => ({
      ...metadata,
      ...storySalesMetadata({ metadata, world: game, placeName: town.name, day: 3, messageId: "m1", sold, ...more }),
    });
    const counts = (metadata: Record<string, unknown>) => worldShopSoldFromMetadata(metadata)[town.id]?.count ?? 0;
    const once = tell({});
    assert.equal(counts(once), 5);
    assert.ok(worldMarketFromMetadata(once)[town.id]?.[item!]);
    assert.deepEqual(tell(once), once, "told again");
    assert.equal(counts(tell(once, { continues: true })), 10, "the rest of a reply sells more");
    assert.equal(counts(tell(once, { messageId: "m2" })), 10, "the next reply too");
    assert.equal(counts(tell(once, { sold: [] })), 0, "a telling without the sale takes it back");
    assert.deepEqual(
      storySalesMetadata({ metadata: once, world: game, placeName: undefined, day: 3, messageId: "m2", sold }),
      {},
    );
  }
  // everything the setting's workshops make has a price, even where the land gives none of what goes into it
  for (const recipe of worldRecipes(game))
    assert.ok(worth.has(recipe.output.item), `${kit.id}: ${recipe.id} has no price`);
  assert.ok(worth.size >= 4, `${id}: ${worth.size} goods have a price`);
  // making a thing is worth the trouble: it sells for more than what went into it
  for (const recipe of worldRecipes(game)) {
    const made = worth.get(recipe.output.item);
    if (made === undefined) continue;
    const spent = recipe.inputs.reduce((sum, input) => sum + worth.get(input.item)! * input.count, 0);
    assert.ok(made * recipe.output.count > spent, `${id}: ${recipe.id}`);
  }
  const towns = game.world.places.filter((place) => place.rank !== undefined);
  let orders = 0;
  for (const town of towns) {
    const taste = worldTownTaste(game, town.id, 3)!;
    assert.deepEqual(worldTownTaste(game, town.id, 28), taste, "the season's taste holds for four weeks");
    assert.ok(taste.wants.length <= 3 && taste.wants.every((item) => worth.has(item) && !taste.plenty.includes(item)));
    const sold = worldTownRecipes(game, town.id, 3);
    assert.ok(town.rank ? sold.length > 0 : sold.length === 0, "a town of some size sells a recipe to find");
    assert.ok(sold.every((each) => each.price > 0 && (each.recipe.difficulty ?? 0) > 3));
    const order = worldSpecialOrder(game, town.id, 3);
    if (!order) continue;
    orders++;
    assert.ok(order.rate > 0 && order.count > 0 && order.until === 14 && worth.has(order.item));
    assert.notEqual(worldSpecialOrder(game, town.id, 15)!.id, order.id, "a new one each fortnight");
  }
  assert.ok(orders > 0, `${id}: somebody posts a special order`);
}

// wanted goods pay more, plentiful ones less; quality and a practised seller lift the price; a full shelf lowers it
const taste = { wants: ["Tonic"], plenty: ["Herb"] };
const pays = (item: string, more: Partial<Parameters<typeof worldMarketPays>[0]> = {}) =>
  worldMarketPays({ worth: 10, item, count: 1, taste, stock: 0, ...more });
assert.deepEqual([pays("Rope"), pays("Tonic"), pays("Herb")], [6, 9, 4.2]);
assert.deepEqual([pays("Rope", { quality: "masterwork" }), pays("Rope", { quality: "crude" })], [24, 3]);
assert.equal(pays("Rope", { trade: 10 }), 9.6);
assert.deepEqual([pays("Rope", { stock: 5 }), pays("Rope", { stock: 500 })], [4.8, 2]);
assert.ok(pays("Rope", { count: 10 }) < pays("Rope") * 10);

// shelves fill with each sale and empty by the day, a bigger town's faster
let market = worldMarketAfterSale({}, { townId: "a", item: "Rope", count: 20, day: 1, rank: 0 });
market = worldMarketAfterSale(market, { townId: "a", item: "Rope", count: 2, day: 4, rank: 0 });
assert.equal(worldMarketStock(market, "a", "Rope", 4, 0), 10);
assert.equal(worldMarketStock(market, "a", "Rope", 5, 1), 3);
assert.equal(worldMarketStock(market, "a", "Rope", 40, 0), 0);
assert.deepEqual(
  Object.keys(worldMarketAfterSale(market, { townId: "a", item: "Herb", count: 1, day: 40, rank: 0 }).a!),
  ["Herb"],
  "emptied shelves are forgotten",
);
assert.deepEqual(worldMarketFromMetadata(JSON.parse(JSON.stringify({ gameMarket: market }))), market);
assert.deepEqual(worldMarketFromMetadata({ gameMarket: { a: { x: 3, y: null } } }), {});

// an order takes the least good that will do, never a crude one or a fake
const stack = (id: string, quantity: number, more = {}) => ({ id, name: "Tonic", quantity, ...more });
const held = [
  stack("1", 2, { quality: "masterwork", maker: "Ana" }),
  stack("2", 1),
  stack("3", 5, { quality: "crude", maker: "Bo" }),
  stack("4", 1, { quality: "fine", maker: "Bo" }),
];
const taken = (count: number, quality?: "fine" | "masterwork") =>
  worldOrderStacks(held, { item: "tonic", count, quality })?.map((lot) => lot.count) ?? null;
assert.deepEqual([taken(3), taken(2, "fine"), taken(2, "masterwork"), taken(5)], [[1, 1, 1], [1, 1], [2], null]);
// plain recipes are known to all; a found one only once it is researched (the owner 2027-01-01, as in Kenshi): notes
// held are plans to research, and a researched recipe stays known when the notes are gone
{
  const recipe = (id: string, source?: "town" | "ruin", difficulty?: number) => ({
    id,
    station: "camp" as const,
    inputs: [],
    output: { item: id, count: 1 },
    minutes: 30,
    source,
    difficulty,
  });
  const all = [recipe("Salve"), recipe("Elixir", "town", 4), recipe("Greatsword", "ruin", 8)];
  assert.deepEqual(
    worldRecipesUnknown(all, []).map((each) => each.id),
    ["Elixir", "Greatsword"],
  );
  assert.deepEqual(
    worldRecipesUnknown(all, ["Elixir"]).map((each) => each.id),
    ["Greatsword"],
    "researched, the notes no longer matter",
  );
  assert.deepEqual(
    worldRecipePlans(all, ["recipe: elixir", "Salve"], []).map((each) => each.id),
    ["Elixir"],
    "notes held are a plan to research, not a recipe known",
  );
  assert.deepEqual(worldRecipePlans(all, ["recipe: elixir"], ["Elixir"]), [], "nothing left to research");
  const left = worldRecipesUnfound(all, ["recipe: elixir"], []);
  assert.deepEqual(left.map(worldRecipeNotes), ["Recipe: Greatsword"]);
  assert.match(worldRecipesLine(left), /cannot yet make: Greatsword\. .*"Recipe: Greatsword".*research/u);
  assert.equal(worldRecipesLine([]), "");
  assert.deepEqual(worldRecipesResearched({ gameRecipesResearched: ["Elixir", 3, ""] }), ["Elixir"]);
  // an hour and a half a level, quicker for a practised hand, and out of reach three levels past the researcher
  assert.deepEqual(worldResearchWork(all[1]!, 1), { difficulty: 4, minutes: 360, tooHard: false });
  assert.equal(worldResearchWork(all[2]!, 4).tooHard, true);
  assert.equal(worldResearchWork(all[2]!, 5).tooHard, false);
  assert.equal(worldResearchWork(all[1]!, 1, 0.5).minutes, 180);
}
// selling over the counter: only goods with a price, nothing worn or fake, no further than the shops take today
{
  const offers = worldShopOffers({
    stacks: [stack("1", 3), stack("2", 2, { holder: "Bo" }), stack("3", 1, { quality: "fine", maker: "Bo" })].concat([
      { ...stack("4", 1), name: "Keepsake" },
      { ...stack("5", 40), name: "Herb" },
      stack("6", 1, { equipped: true }),
      stack("7", 1, { truly: "Water" }),
    ]),
    worths: new Map([
      ["Tonic", 10],
      ["Herb", 0.05],
    ]),
    taste,
    market: {},
    town: { id: "a", rank: 0 },
    day: 1,
    trade: 1,
    dayFood: 2,
    left: 12,
  });
  assert.deepEqual(
    offers.map((each) => [each.item, each.quality, each.held, each.asked, each.prices.length, each.prices[0]]),
    [
      ["Tonic", "fine", 1, "wanted", 1, offers[0]!.prices[0]],
      ["Tonic", undefined, 5, "wanted", 5, 18],
      ["Herb", undefined, 40, "plenty", 12, 0],
    ],
  );
  assert.ok(offers[0]!.prices[0]! > 18 && offers[1]!.prices[4]! < 18 * 5 && offers[1]!.prices[4]! > 18 * 4);
  assert.deepEqual(worldShopSoldFromMetadata({ gameShopSold: { a: { day: 2, count: 4 }, b: null, c: { day: 1 } } }), {
    a: { day: 2, count: 4 },
  });
}
console.log("market ok");

// Trade counts where it is told, though the reply ends on the road out of town.
{
  const station = { name: "Saltrow", size: "city" };
  const road = { name: "The road to Ravensby" };
  const buy = '[inventory: action="buy" item="Bus Pass"]';
  const out = '[place: name="The road to Ravensby" result="ok"]';
  assert.deepEqual(gameTradePlace(`${buy} The bus pulls out. ${out}`, station, road), station);
  assert.deepEqual(gameTradePlace(`${out} A hawker on the road. ${buy}`, station, road), road);
  for (const name of ["The City", "town", "River mill town"]) assert.ok(isPlaceDescription(name), name);
  for (const name of ["Capital Hill", "Mill Town", "Port Vale"]) assert.ok(!isPlaceDescription(name), name);
}

// "Start in a small town" starts there, not in the capital; a brief's own start wins.
{
  const parsed = parseWorldKit(WORLD_STARTER_KITS.find((each) => each.id === "high_fantasy")!);
  assert.ok(parsed.ok);
  const kit = parsed.kit;
  assert.equal(worldStartSizeAsked(kit, "Start in a small town. We are a small company."), "town");
  assert.equal(worldStartSizeAsked(kit, "We begin our story in a quiet village by the sea."), "village");
  assert.equal(worldStartSizeAsked(kit, "I like cities."), undefined);
  const checked = checkWorldBrief(kit, { briefVersion: 1, premise: "Old roads.", places: [], startSize: "town" });
  assert.ok(checked.ok);
  const made = compileGameWorld({
    kit,
    seed: 7,
    generatorVersion: WORLD_GENERATOR_VERSION,
    grounding: "expand",
    brief: checked.brief,
  });
  assert.equal(made.places.find((place) => place.id === made.startId)?.size, "town");
}
