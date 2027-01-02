// Ships the company owns (the owner 2027-01-01): a ship is bought, told by the story or won as a bag item, and kept as
// a record with its hull class and the hull it has left; it opens the ways its kind of ship sails, by its condition,
// and sells for what it is worth in the shape it is in.
import assert from "node:assert/strict";
import {
  shipsSynced,
  shipToldRange,
  shipHullWidgetUpdates,
  shipHandsOn,
  shipCrewInFight,
  shipUnmannedSkill,
  shipHireWhyNot,
  shipHireCost,
  shipEscortWhyNot,
  shipEscorts,
  shipFightStart,
  shipFightRound,
  shipFighterOf,
  shipFoeFighter,
  shipRooms,
  shipAboard,
  shipHullClass,
  shipFactsLines,
  shipPrizeTold,
  shipToldDamage,
  shipAfterToldDamage,
  shipLodgingRoom,
  companyHomeShip,
  shipLifeFromMetadata,
  shipLifeVoyageFactor,
  shipTradeCart,
  COMPANY_CART_CAPACITY,
  shipFurnitureWhyNot,
  shipFurniturePiece,
  SHIP_FURNITURE_FOR_SALE,
  shipLaidOut,
  shipBelongingPiece,
  shipPieceBelonging,
  buildingLayoutWith,
  companyLodgings,
  shipSpaceWeather,
  shipWeatherDown,
  shipWeatherWear,
  shipMaxHull,
  VOYAGE_EVENTS,
  voyageEventChance,
  voyageEventFor,
  voyageDerelict,
  derelictTrapRoll,
  voyageLine,
  voyageRoll,
  voyageShipAfter,
  SHIP_LINES,
  shipDeck,
  shipTopDeck,
  shipHullClasses,
  worldInteriorOpen,
  companyLodgings,
  gameBondKey,
  gameCampSize,
  lodgingAutoBerths,
  lodgingNight,
  lodgingsNights,
  shipSleepSpace,
  sleepWishOf,
  type Lodging,
  type SleepWish,
  WORLD_STARTER_KITS,
  companyJobDay,
  settleCompany,
  shipMendsItem,
  shipRepairStint,
  shipYardRepairDays,
  worldShipMendsGoods,
  type CompanyJobWorld,
  type GameCompany,
  type GameReserve,
  parseWorldKit,
  shipCanCross,
  shipHullFromName,
  shipsFromMetadata,
  shipOfHullMeter,
  shipLineOf,
  shipMeansNames,
  shipSellDays,
  shipState,
  shipsContext,
  shipsSynced,
  worldTravelMeans,
  worldVehicleShopGoods,
  worldWayVehicle,
  shipAfterFight,
  shipFightLogLines,
  shipFightRound,
  shipFightStart,
  shipFighterOf,
  shipFoesFor,
  shipFoesFromTag,
  shipLossTerms,
  shipsFromVesselsTag,
  SHIP_UPGRADES,
  shipSlotsFree,
  shipUpgradeBonus,
  shipUpgradeBuild,
  shipUpgradeName,
  shipUpgradesResearched,
  type ShipFight,
  type ShipPost,
} from "../../../packages/shared/src/index.js";

const kitOf = (id: string) => {
  const read = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.id === id)!);
  assert.ok(read.ok);
  return read.kit;
};

// Names: the class a name's words say, and no ship for what only speaks of one.
assert.equal(shipHullFromName("Pirate frigate", "sail")?.label, "Frigate");
assert.equal(shipHullFromName("Courier ship", "space")?.label, "Cutter");
assert.equal(shipHullFromName("Courier", "space")?.label, "Cutter");
assert.equal(shipHullFromName("Lander", "space")?.label, "Shuttle");
// A ship the story put into the bags is the company's from then on, before anybody opens the Ships tab.
assert.deepEqual(
  shipsFromMetadata({
    gameWorldKit: { id: "space_opera" },
    gameInventory: [{ name: "Light freighter Lantern Moth", quantity: 1 }],
  }).map((ship) => [ship.item, ship.hullClass]),
  [["Light freighter Lantern Moth", "space.freighter"]],
);
assert.equal(shipHullFromName("Salvage tug Marrow", "space")?.label, "Cutter");
assert.equal(shipHullFromName("Patrol boat", "motor")?.label, "Patrol boat");
assert.equal(shipHullFromName("Ship's deed", "sail")?.label, "Brig");
assert.equal(shipHullFromName("Ship in a bottle", "sail"), undefined);
assert.equal(shipHullFromName("Passage to Tortuga", "sail"), undefined);
assert.equal(shipHullFromName("Longsword", "sail"), undefined);
assert.equal(shipLineOf(kitOf("pirate_isles")), "sail");
assert.equal(shipLineOf(kitOf("space_opera")), "space");
assert.equal(shipLineOf(kitOf("norse_saga")), "longship");

// Records follow the bags: one per ship held, kept by item name, gone when the item is.
const bags = [
  { name: "Brig", count: 1, nickname: "The Gull" },
  { name: "Rum", count: 3 },
];
const first = shipsSynced([], bags, "sail", 4);
assert.equal(first.length, 1);
assert.equal(first[0]!.name, "The Gull");
assert.equal(first[0]!.hull, 80);
assert.equal(first[0]!.since, 4);
const hurt = [{ ...first[0]!, hull: 30 }];
assert.equal(shipsSynced(hurt, bags, "sail")[0]!.hull, 30, "a ship keeps the hull it lost");
assert.deepEqual(shipsSynced(hurt, [{ name: "Rum", count: 3 }], "sail"), []);

// Condition: slower below half, limping below a quarter, crippled at none; it never heals by itself.
assert.equal(shipState({ ...first[0]!, hull: 80 }), "sound");
assert.equal(shipState({ ...first[0]!, hull: 30 }), "damaged");
assert.equal(shipState({ ...first[0]!, hull: 10 }), "limping");
assert.equal(shipState({ ...first[0]!, hull: 0 }), "crippled");
assert.ok(!shipCanCross({ ...first[0]!, hull: 10 }));
assert.ok(!shipCanCross({ ...first[0]!, down: ["drive"] }));

// Travel: a brig sails the sea lanes a "ship" opens; a crippled one opens nothing.
const pirate = kitOf("pirate_isles");
const sea = pirate.travel.find((way) => way.needs?.includes("ship"))!;
assert.ok(worldTravelMeans(pirate, shipMeansNames(first))!.ways.has(sea.id));
assert.ok(!worldTravelMeans(pirate, shipMeansNames([{ ...first[0]!, hull: 0 }]))!.ways.has(sea.id));
assert.equal(worldWayVehicle(pirate, sea.id, ["Rum", "Brig"]), "Brig");

// A space ship: a cutter flies the jump lanes, a shuttle only the shuttle runs.
const opera = kitOf("space_opera");
const jump = opera.travel.find((way) => way.id.includes("jump"))!;
const cutter = shipsSynced([], [{ name: "Courier ship", count: 1 }], "space");
const shuttle = shipsSynced([], [{ name: "Shuttle", count: 1 }], "space");
assert.ok(worldTravelMeans(opera, shipMeansNames(cutter))!.ways.has(jump.id));
assert.ok(!worldTravelMeans(opera, shipMeansNames(shuttle))!.ways.has(jump.id));

// Shipyards sell the setting's four hull classes, the largest only in the largest ports, dearer as they grow.
const yard = worldVehicleShopGoods(pirate).filter((good) =>
  ["Sloop", "Brig", "Frigate", "Galleon"].includes(good.name),
);
assert.deepEqual(
  yard.map((good) => good.name),
  ["Sloop", "Brig", "Frigate", "Galleon"],
);
assert.ok(yard.every((good, index) => index === 0 || good.price > yard[index - 1]!.price));
assert.equal(yard.at(-1)!.from, pirate.sizes.length - 1);
assert.ok(yard.every((good) => good.ways.includes(sea.id)));
assert.ok(!worldVehicleShopGoods(pirate).some((good) => good.name === "Sailing ship"));
const starYard = worldVehicleShopGoods(opera).map((good) => good.name);
assert.ok(
  ["Shuttle", "Cutter", "Freighter", "Frigate"].every((name) => starYard.includes(name)),
  starYard.join(),
);

// Selling: three fifths of its worth by condition, salvage when crippled.
const whole = shipSellDays(first[0]!);
assert.equal(whole, 1200);
assert.ok(shipSellDays({ ...first[0]!, hull: 40 }) < whole);
assert.equal(shipSellDays({ ...first[0]!, hull: 0 }), 200);

// The Game Master hears what the company owns and that it mends only by repair.
const said = shipsContext([{ ...first[0]!, hull: 30, down: ["weapons"] }]).join("\n");
assert.match(said, /"The Gull", a brig/);
assert.match(said, /damaged \(hull 30\/80\)/);
assert.match(said, /out of action: cannon/);
assert.match(said, /only by repair/);
// and how to start a fight between ships, even for a crippled ship (it is boarded at once), never naming its own
assert.match(said, /\[vessels: pirate brig Black Gull; 2 navy cutters\]\) right before \[state: combat\]/);
assert.match(said, /Never list the company's own ship/);
assert.match(shipsContext([{ ...first[0]!, hull: 0 }]).join("\n"), /\[vessels:/);
// the hull is always told as the Engine keeps it, so the story never makes up its own
assert.match(shipsContext([{ ...first[0]!, hull: 80 }]).join("\n"), /sound \(hull 80\/80\)/);

// Repair (the owner 2027-01-01): nothing mends on its own; work under Tinkering mends it, systems first, with materials.
{
  const brig = { ...first[0]!, hull: 20, down: ["weapons" as const] };
  assert.equal(shipMendsItem(brig), "Timber and pitch");
  const none = shipRepairStint(brig, { level: 2, minutes: 240, materials: 0 });
  assert.equal(none.mended, 0);
  assert.equal(none.stopped, "materials");
  const stint = shipRepairStint(brig, { level: 2, minutes: 240, materials: 5 });
  assert.deepEqual(stint.fixed, ["weapons"], "a knocked-out system comes first");
  assert.equal(stint.ship.down, undefined);
  assert.equal(stint.mended, 6, "two hours left at 3 an hour");
  assert.equal(stint.used, 2);
  const better = shipRepairStint({ ...brig, down: undefined }, { level: 10, minutes: 240, materials: 5 });
  assert.ok(better.mended > stint.mended, "a better hand mends more");
  const together = shipRepairStint({ ...brig, down: undefined }, { level: 2, minutes: 240, materials: 5, hands: 3 });
  assert.equal(together.mended, 24, "two more hands, twice the pace");
  assert.equal(shipRepairStint(first[0]!, { level: 2, minutes: 240, materials: 5 }).stopped, "whole");
  assert.equal(shipYardRepairDays(first[0]!), 0);
  assert.ok(shipYardRepairDays(brig) > shipYardRepairDays({ ...brig, down: undefined }));
  // materials are sold where ships sail, and nowhere else
  assert.deepEqual(
    worldShipMendsGoods(pirate).map((good) => good.name),
    ["Timber and pitch"],
  );
  assert.deepEqual(worldShipMendsGoods(kitOf("modern_day")), []);

  // A reserve aboard (in the camp) given the repair job works on the ship each day, with the bags' materials.
  const bosun: GameReserve = { id: "npc:bosun", name: "Bosun", card: null, post: { kind: "camp" } };
  const company: GameCompany = {
    buildings: [],
    stashes: {},
    members: { "npc:bosun": { since: 1440, wagePerDay: 0, morale: 50, job: { kind: "repair" } } },
    supplies: [],
    currency: [],
  };
  const jobs: CompanyJobWorld = {
    seed: 3,
    places: {},
    skills: { bosun: { tinkering: 0 } },
    loyalty: {},
    magic: false,
    market: {},
    supplies: [],
  };
  const hurtBrig = { ...first[0]!, hull: 20 };
  const meta = {
    gameCompany: company,
    gameReserves: [bosun],
    gameInventory: [{ id: "tp", name: "Timber and pitch", quantity: 3 }],
    gameShips: [hurtBrig],
  };
  const settled = settleCompany(meta, 3 * 1440 + 60, jobs);
  assert.ok(settled.ships, "the ships changed");
  assert.ok(settled.ships![0]!.hull > 20, JSON.stringify(settled.ships));
  assert.ok(settled.ships![0]!.hull <= 50, "three pieces mend at most 30");
  const left = settled.inventory.find((stack) => stack.name === "Timber and pitch")?.quantity ?? 0;
  assert.ok(left < 3, "materials were used from the bags");
  // A reserve posted in a town the party isn't at can't reach the ship.
  const ashore: GameReserve = { ...bosun, post: { kind: "place", placeId: "far" } };
  assert.equal(
    companyJobDay({
      company,
      reserve: ashore,
      job: { kind: "repair" },
      inventory: [],
      world: { ...jobs, ships: [hurtBrig], partyAt: "here" },
      day: 2,
      market: {},
    }).day.stopped,
    "ship-away",
  );
  // No ship: nothing to do.
  assert.equal(
    companyJobDay({ company, reserve: bosun, job: { kind: "repair" }, inventory: [], world: jobs, day: 2, market: {} })
      .day.stopped,
    "needs-ship",
  );
}

// Ship fights: the Game Master's [vessels: ...] tag, rounds worked out without a model, and losing without dying.
{
  const tagged = shipsFromVesselsTag("pirate brig Black Gull; 2 cutters; a strange hulk", "sail");
  assert.deepEqual(
    tagged.map((entry) => [entry.label, entry.count, entry.hull.label]),
    [
      ["pirate brig Black Gull", 1, "Brig"],
      ["cutters", 2, "Sloop"],
      ["strange hulk", 1, "Brig"],
    ],
  );
  const foes = shipFoesFromTag(tagged);
  assert.deepEqual(
    foes.map((foe) => foe.name),
    ["Pirate brig Black Gull", "Cutter 1", "Cutter 2", "Strange hulk"],
  );
  assert.equal(shipsFromVesselsTag("2 corvettes", "space")[0]!.hull.label, "Cutter");

  const brig: GameShip = { id: "s1", item: "Brig", name: "Gull", hullClass: "sail.brig", hull: 80 };
  const posts: ShipPost[] = (["helm", "guns", "engineering", "command"] as const).map((station) => ({
    station,
    name: station,
    skill: 3,
  }));
  const start = () => shipFightStart("sail", shipFighterOf(brig, "party"), shipFoesFor("sail", 5, 7), 42);
  const play = (fight: ShipFight, orders: Parameters<typeof shipFightRound>[1]) => {
    let f = fight;
    while (!f.outcome && f.round < 40) f = shipFightRound(f, orders, posts);
    return f;
  };
  // Seeded: the same fight plays the same way.
  assert.deepEqual(
    play(start(), { helm: "close", engineering: "brace" }),
    play(start(), { helm: "close", engineering: "brace" }),
  );
  // Fights last a while: over many seeds, the middle fight takes more than three rounds.
  const lengths = Array.from({ length: 60 }, (_, n) => {
    let f = shipFightStart("sail", shipFighterOf(brig, "party"), shipFoesFor("sail", 5, n), n);
    f = play(f, { helm: "close", engineering: "brace" });
    return f.round;
  }).sort((a, b) => a - b);
  assert.ok(lengths[30]! > 3, `middle fight ${lengths[30]} rounds`);
  // Fleeing is always an order: from long range a faster ship gets away.
  const sloop: GameShip = { id: "s2", item: "Sloop", name: "", hullClass: "sail.sloop", hull: 40 };
  const escapes = Array.from({ length: 30 }, (_, n) => {
    const foe = shipFoesFor("sail", 9, n).slice(0, 1);
    return play(shipFightStart("sail", shipFighterOf(sloop, "party"), foe, n), { helm: "flee", engineering: "boost" })
      .outcome?.kind;
  });
  assert.ok(escapes.filter((kind) => kind === "escaped").length >= 15, escapes.join(","));
  // Yielding ends it at once, and the foe's kind decides the terms: a navy tows, pirates take cargo.
  const yielded = shipFightRound(start(), { command: "yield" }, posts);
  assert.equal(yielded.outcome?.kind, "yielded");
  assert.deepEqual(shipLossTerms("navy", "sail"), { cargo: 0, towed: true, adrift: false, fineDays: 10 });
  assert.equal(shipLossTerms("pirate", "sail").adrift, true);
  // Boarding hands over to an ordinary fight with the boarders: it needs ships side by side and someone at command.
  let near = start();
  near = {
    ...near,
    ships: near.ships.map((ship) => (ship.side === "foe" ? { ...ship, range: "close" as const } : ship)),
  };
  // (a foe that keeps its distance can stop it, so this one holds its course)
  const boarded = shipFightRound(near, { helm: "close", command: "board" }, posts, {
    orders: { "foe-ship-1": { helm: "hold" } },
  });
  assert.ok(
    boarded.outcome?.kind === "boarding" && boarded.outcome.by === "party" && boarded.outcome.boarders > 0,
    JSON.stringify(boarded.outcome),
  );
  // No regen: what the hull lost in the fight stays on the record.
  const fought = play(start(), { helm: "close", engineering: "brace" });
  const after = shipAfterFight(brig, fought);
  assert.equal(after.hull, fought.ships[0]!.hull);
  assert.ok(after.hull < brig.hull, "the brig took damage");
  // Every event has a log line.
  assert.ok(shipFightLogLines(fought).length === fought.events.length);
}

// Upgrades (the owner 2027-01-01): researched once under Research, built into a ship under Tinkering, one slot a rank.
{
  const sloop: GameShip = { id: "s", item: "Sloop", name: "", hullClass: "sail.sloop", hull: 40 };
  assert.deepEqual(shipUpgradeBuild(sloop, "guns", []), { ok: false, reason: "not-researched" });
  const plan = shipUpgradeBuild(sloop, "guns", ["guns"]);
  assert.ok(plan.ok && plan.rank === 1 && plan.materials === 3 && plan.minutes === 360, JSON.stringify(plan));
  // a size-1 hull takes one extra gun at most, and two slots in all
  assert.deepEqual(shipUpgradeBuild({ ...sloop, upgrades: { guns: 1 } }, "guns", ["guns"]), {
    ok: false,
    reason: "too-small",
  });
  const full = { ...sloop, upgrades: { guns: 1, sensors: 1 } };
  assert.equal(shipSlotsFree(full), 0);
  assert.deepEqual(shipUpgradeBuild(full, "hull", ["hull"]), { ok: false, reason: "no-slot" });
  assert.deepEqual(shipUpgradeBuild({ ...sloop, hullClass: "sail.galleon", upgrades: { hull: 3 } }, "hull", ["hull"]), {
    ok: false,
    reason: "maxed",
  });
  assert.deepEqual(shipUpgradesResearched({ gameShipUpgradesResearched: ["guns", "nonsense", "drive"] }), [
    "guns",
    "drive",
  ]);
  assert.equal(shipUpgradeName("guns", "sail"), "Extra cannon");
  assert.equal(shipUpgradeName("sensors", "space"), "Sensor suite");
  assert.ok(Object.values(SHIP_UPGRADES).every((one) => one.max >= 1));
  // built upgrades count in a fight: an extra gun fires, armour takes more off, and the Game Master hears of them
  const gunned = shipFighterOf({ ...sloop, upgrades: { guns: 1, armour: 1 } }, "party");
  assert.deepEqual(gunned.bonus, shipUpgradeBonus({ ...sloop, upgrades: { guns: 1, armour: 1 } }));
  const foe = shipFoesFor("sail", 2, 3)
    .slice(0, 1)
    .map((one) => ({ ...one, range: "close" as const }));
  const shots = (party: typeof gunned) =>
    shipFightRound(shipFightStart("sail", party, foe, 9), { helm: "hold" }, [
      { station: "guns", name: "g", skill: 3 },
    ]).events.filter((event) => event.kind === "shot" && event.ship === party.id).length;
  assert.equal(shots(gunned), shots(shipFighterOf(sloop, "party")) + 1);
  assert.match(
    shipsContext([{ ...first[0]!, upgrades: { guns: 2 } }]).join("\n"),
    /4 cannon.*upgrades: Extra cannon ×2/,
  );
}

// beds (the owner 2027-01-01): rooms aboard, wishes per person, hotbeds, people who can't stand each other kept apart,
// bed quality, and the nights moving loyalty
{
  assert.deepEqual(sleepWishOf("Mara"), sleepWishOf(" mara "));
  const spread = { any: 0, share: 0, own: 0 };
  for (let n = 0; n < 400; n++) spread[sleepWishOf(`Sailor ${n}`).room]++;
  assert.ok(spread.any > spread.share && spread.share > spread.own && spread.own > 30, JSON.stringify(spread));
  const brig: GameShip = { id: "b", item: "Brig", name: "Gull", hullClass: "sail.brig", hull: 80 };
  const space = shipSleepSpace(brig);
  assert.equal(space.rooms[0]!.id, "captain");
  assert.equal(space.rooms.find((room) => room.id === "crew")?.quality, "poor");
  const wishes: Record<string, SleepWish> = {
    Ada: { room: "own", quality: false },
    Bo: { room: "any", quality: false },
    Cy: { room: "any", quality: false },
    Di: { room: "any", quality: true },
  };
  const lodging: Lodging = {
    id: "t",
    label: "t",
    spaces: [
      {
        id: "s",
        label: "s",
        rooms: [
          { id: "single", label: "Single", beds: 1, quality: "fine" },
          { id: "bunk", label: "Bunk", beds: 2, quality: "plain" },
          { id: "hold", label: "Hold", beds: 2, quality: "poor" },
        ],
      },
    ],
    people: ["Ada", "Bo", "Cy", "Di"],
  };
  const bonds = { [gameBondKey("Bo", "Cy")]: { value: -60 } };
  const placed = lodgingAutoBerths(lodging, bonds, (name) => wishes[name]!).s!;
  assert.deepEqual(placed.single, ["Ada"], "the one who wants a room alone gets the single");
  const roomOf = (name: string) => Object.keys(placed).find((room) => placed[room]!.includes(name));
  assert.notEqual(roomOf("Bo"), roomOf("Cy"), "people who can't stand each other sleep apart");
  assert.equal(roomOf("Di"), "bunk", "the one who cares about the bed gets the better room");
  // a crowded night: hotbeds, a rival in the room and no bed at all
  const night = lodgingNight(
    { ...lodging, people: [...lodging.people, "Ed", "Fy", "Gu", "Hal"] },
    { s: { single: ["Ada", "Bo"], bunk: ["Cy", "Di", "Ed"], hold: [] } },
    bonds,
  );
  const of = (name: string) => night.find((one) => one.name === name)!;
  assert.equal(of("Ada").bed, "hotbed");
  assert.ok(of("Ada").why.some((why) => why.code === "wants-own-room") || sleepWishOf("Ada").room !== "own");
  assert.equal(of("Hal").bed, "none");
  assert.equal(of("Hal").by, -3);
  assert.ok(of("Fy").why.some((why) => why.code === "no-bed"));
  // a ship's berths grow the camp; the nights move loyalty for everybody but the player
  const meta = {
    gameShips: [brig],
    gameCharacterCards: [{ name: "Ada" }],
    gameReserves: [
      { id: "npc:bo", name: "Bo", post: { kind: "camp" } },
      { id: "npc:cy", name: "Cy", post: { kind: "camp" } },
    ],
    gameBonds: bonds,
    gameBerths: { "ship:b": { captain: ["Bo", "Cy"] } },
  };
  assert.ok(gameCampSize(meta) > 4, `camp ${gameCampSize(meta)}`);
  assert.equal(gameCampSize({}), 4);
  const lodgings = companyLodgings(meta, "Me");
  assert.deepEqual(lodgings[0]!.people, ["Me", "Ada", "Bo", "Cy"]);
  const after = lodgingsNights(meta, {}, 3, "Me");
  assert.equal(after.book.me, undefined, "the player has no loyalty");
  assert.ok(after.book.bo!.value < 50 && after.book.cy!.value < 50, "a shared hotbed with a rival costs loyalty");
}

// the deck below (the owner 2027-01-01: ships have interiors like buildings): every hull class has one that can be
// walked, with a bed for every berth and the cabins named as the Beds tab names them
{
  for (const line of SHIP_LINES)
    for (const hull of shipHullClasses(line)) {
      const ship: GameShip = { id: "d", item: hull.label, name: "", hullClass: hull.id, hull: hull.hull };
      const deck = shipDeck(ship);
      assert.ok(worldInteriorOpen(deck), `${hull.id}: every floor cell is reached`);
      const beds = deck.furniture.reduce((n, p) => n + (p.kind === "bed_bunk" ? 1 : p.kind === "bed" ? 0.5 : 0), 0);
      const sleep = shipSleepSpace(ship);
      assert.equal(
        beds,
        sleep.rooms.reduce((n, room) => n + room.beds, 0),
        `${hull.id}: a bed per berth`,
      );
      for (const room of sleep.rooms) assert.ok(deck.berths.includes(room.id), `${hull.id}: ${room.id} has a cabin`);
      assert.equal(deck.names.length, deck.rooms.length);
      // the biggest hulls (a galleon, a cruiser) run longest, with their sick bay, mess, chart room and heads
      assert.ok(deck.width <= 40, `${hull.id}: ${deck.width} wide`);
      // below deck there is a stove to cook at and the works to run the ship, each a post; a mess from a middling ship up
      const posts = new Set((deck.fittings ?? []).map((f) => f.post).filter(Boolean));
      assert.ok(posts.has("cook") && posts.has("repair"), `${hull.id}: a galley stove and a bench below`);
      assert.ok(
        posts.has(
          line === "space"
            ? "lifesupport"
            : line === "sail" || line === "longship" || line === "dhow" || line === "eastern"
              ? "pumps"
              : "engine",
        ),
        `${hull.id}: the works below`,
      );
      assert.ok(!deck.furniture.some((p) => p.kind === "hearth"), `${hull.id}: no stone hearth aboard`);
      if (hull.size >= 2)
        assert.ok(deck.rooms.length >= 6 && deck.names.some((n) => /Mess|lounge/.test(n)), `${hull.id}: a mess`);
      assert.equal(
        deck.era,
        line === "space" ? "space" : ["steam", "motor", "scrap"].includes(line) ? "engine" : "sea",
      );
    }
  // extra berths built in add bunks below
  const brig: GameShip = { id: "b", item: "Brig", name: "", hullClass: "sail.brig", hull: 80 };
  const count = (ship: GameShip) => shipDeck(ship).furniture.filter((p) => p.kind.startsWith("bed")).length;
  assert.ok(count({ ...brig, upgrades: { berths: 1 } }) > count(brig));
}

// the top deck (the owner 2027-01-02): every hull class has one the party can walk from the gangway to the hatch,
// and every post (the wheel, a gun, a station) can be reached
{
  for (const line of SHIP_LINES)
    for (const hull of shipHullClasses(line)) {
      const ship: GameShip = { id: "t", item: hull.label, name: "", hullClass: hull.id, hull: hull.hull };
      const top = shipTopDeck(ship);
      assert.ok(worldInteriorOpen(top), `${hull.id}: every deck cell is reached`);
      assert.equal(top.names.length, top.rooms.length);
      assert.equal(top.open.length, top.rooms.length);
      const blocked = new Set(top.fittings.filter((f) => f.kind !== "hatch").map((f) => f.y * top.width + f.x));
      for (const f of top.fittings)
        assert.notEqual(top.ground[f.y * top.width + f.x], "#", `${hull.id}: ${f.kind} on the deck`);
      const walk = (cell: number) =>
        cell >= 0 && cell < top.ground.length && top.ground[cell] !== "#" && !blocked.has(cell);
      const seen = new Set([top.door.y * top.width + top.door.x]);
      for (const queue = [...seen]; queue.length;) {
        const cell = queue.pop()!;
        for (const next of [cell - 1, cell + 1, cell - top.width, cell + top.width])
          if (!seen.has(next) && walk(next)) {
            seen.add(next);
            queue.push(next);
          }
      }
      assert.ok(seen.has(top.hatch.y * top.width + top.hatch.x), `${hull.id}: the hatch is reached`);
      for (const f of top.fittings.filter((one) => one.post)) {
        const cell = f.y * top.width + f.x;
        assert.ok(
          [cell - 1, cell + 1, cell - top.width, cell + top.width].some((next) => seen.has(next)),
          `${hull.id}: the ${f.kind} (${f.post}) can be reached`,
        );
      }
      assert.ok(
        top.fittings.some((f) => f.post === "helm"),
        `${hull.id}: someone can steer`,
      );
    }
}

// voyage events (the owner 2027-01-02, life aboard): seeded by the walk, more likely the longer the crossing, never
// sinking the ship, and told to the Game Master once
{
  assert.equal(voyageEventFor("w1", 3, "sail")?.id, voyageEventFor("w1", 3, "sail")?.id);
  assert.equal(voyageEventChance(0), 0);
  assert.ok(voyageEventChance(1) > 0.3 && voyageEventChance(7) <= 0.85);
  let met = 0;
  const seen = new Set<string>();
  for (let n = 0; n < 300; n++) {
    const event = voyageEventFor(`walk-${n}`, 2, "space");
    if (!event) continue;
    met++;
    seen.add(event.id);
  }
  assert.ok(met > 100 && met < 250, `${met} of 300 two-day crossings met something`);
  assert.ok(seen.size >= 6, [...seen].join(","));
  for (const event of VOYAGE_EVENTS)
    assert.ok(
      event.choices.some((choice) => !choice.skill),
      `${event.id} has a sure way`,
    );
  const storm = VOYAGE_EVENTS.find((event) => event.id === "storm")!;
  const through = storm.choices.find((choice) => choice.id === "through")!;
  assert.equal(voyageRoll("w", through, 20).passed, true);
  assert.equal(voyageRoll("w", through, -20).passed, false);
  const sloop: GameShip = { id: "s", item: "Sloop", name: "", hullClass: "sail.sloop", hull: 5 };
  assert.equal(voyageShipAfter(sloop, { hull: -50 }, 40).hull, 1, "an event never sinks the ship");
  // derelicts: a wreck of the setting's own line, the same for the same walk, something in most rooms
  for (const line of ["sail", "steam", "space"] as const) {
    const wreck = voyageDerelict("wreck-1", line);
    assert.deepEqual(wreck, voyageDerelict("wreck-1", line));
    assert.ok(wreck.hullClass.startsWith(`${line}.`), wreck.hullClass);
    assert.equal(wreck.rooms.length, wreck.deck.rooms.length);
    assert.equal(wreck.rooms[0]!.kind, "empty");
    // a wreck: debris where things were torn loose, and every floor cell still reached
    assert.ok(
      wreck.deck.belongings.some((b) => b.kind === "debris"),
      `${line}: a wreck has debris`,
    );
    assert.ok(worldInteriorOpen(wreck.deck), `${line}: a wreck can still be walked`);
  }
  // no two wrecks alike: the rooms along the top run in different orders
  const orders = new Set(
    Array.from({ length: 12 }, (_, n) => voyageDerelict(`wreck-${n}`, "sail").deck.names.join("|")),
  );
  assert.ok(orders.size >= 4, `derelicts vary (${orders.size} layouts in 12)`);
  const kinds = new Set(
    Array.from({ length: 30 }, (_, n) => voyageDerelict(`wreck-${n}`, "sail").rooms.map((room) => room.kind)).flat(),
  );
  assert.deepEqual([...kinds].sort(), ["empty", "loot", "trap"]);
  const trap = { kind: "trap" as const, skill: "tinkering" as const, difficulty: 3 };
  assert.equal(derelictTrapRoll("w", 2, trap, 20).passed, true);
  assert.equal(derelictTrapRoll("w", 2, trap, -20).passed, false);
  const told = voyageLine(storm, through, false, "sail", "Mara", "Gull");
  assert.match(told, /storm.*Mara.*went badly.*damage/);
  const patrol = VOYAGE_EVENTS.find((event) => event.id === "patrol")!;
  assert.match(
    voyageLine(
      patrol,
      patrol.choices.find((c) => c.id === "run")!,
      false,
      "space",
      "Kit",
      "Gull",
    ),
    /navy ships.*fight between ships/,
  );
}

// Space weather on starships: an ion storm jams sensors, a flare takes the shields too, a debris shower wears the hull
// each hour (armour cuts it) but never wrecks the ship; none of it touches a sailing ship or counts outside space
{
  const star = { id: "s", item: "Cutter", name: "Kite", hullClass: "space.cutter", hull: 0 };
  star.hull = shipMaxHull(star);
  const inSpace = (type: string) => ({ gameWeather: { type, climate: { zone: "space" } } });
  assert.equal(
    shipSpaceWeather({ gameWeather: { type: "ion_storm", climate: { zone: "temperate" } } }),
    null,
    "space weather counts only in space",
  );
  assert.deepEqual(
    shipWeatherDown(star, shipSpaceWeather(inSpace("ion_storm"))!.effects),
    ["sensors"],
    "an ion storm jams the sensors",
  );
  assert.ok(
    shipWeatherDown(star, shipSpaceWeather(inSpace("solar_flare"))!.effects).includes("defence"),
    "a flare drains the shields",
  );
  assert.deepEqual(
    shipWeatherDown({ hullClass: "sail.brig" }, shipSpaceWeather(inSpace("ion_storm"))!.effects),
    [],
    "a sailing ship is untouched",
  );
  const debris = shipSpaceWeather(inSpace("debris_shower"))!.effects;
  const worn = shipWeatherWear(star, debris, 5);
  assert.ok(worn.lost > 0 && worn.ship.hull === star.hull - worn.lost, "debris wears the hull by the hour");
  const armoured = shipWeatherWear({ ...star, upgrades: { armour: 2 } }, debris, 5);
  assert.ok(armoured.lost < worn.lost, "armour takes some of the wear");
  assert.equal(shipWeatherWear(star, debris, 10_000).ship.hull, 1, "weather never wrecks a ship");
}

{
  // build mode aboard: rooms chosen and renamed through the shared layout record
  const ship = { id: "bm", item: "Brig", name: "Gull", hullClass: "sail.brig", hull: 1 } as GameShip;
  ship.hull = shipMaxHull(ship);
  const deck = shipDeck(ship);
  const rooms = shipRooms(ship, deck);
  assert.ok(
    rooms.some((room) => room.use === "bedroom") && rooms.some((room) => room.use === "kitchen"),
    "fit-out uses read as build mode's",
  );
  const bed = rooms.find((room) => room.use === "bedroom")!;
  const galley = rooms.find((room) => room.use === "kitchen")!;
  let layout = buildingLayoutWith(undefined, bed.key, { name: "The Snug" });
  layout = buildingLayoutWith(layout, galley.key, { use: "dining" });
  const laid = { ...ship, layout };
  const after = shipRooms(laid, deck);
  assert.equal(after.find((room) => room.key === bed.key)!.name, "The Snug", "a room aboard takes its new name");
  assert.equal(after.find((room) => room.key === galley.key)!.use, "dining", "a room aboard takes its new use");
  assert.ok(shipLaidOut(laid, deck).names.includes("The Snug"), "the deck walk shows the new name");
  assert.ok(
    shipRooms(laid, shipTopDeck(laid), "top").every((room) => room.key.startsWith("1:")),
    "the top deck is floor 1",
  );
  const item = deck.belongings[0]!;
  assert.deepEqual(
    { ...shipPieceBelonging(shipBelongingPiece(item)), own: item.own ?? true },
    { ...item, own: item.own ?? true },
    "belongings survive as pieces",
  );
  // part two: the furniture below deck moved, taken out or bought, checked against the deck's floor
  assert.equal(shipFurnitureWhyNot(deck, deck.furniture), null, "the fit-out's own furniture is a good arrangement");
  const piece = deck.furniture[0]!;
  assert.ok(shipFurnitureWhyNot(deck, [...deck.furniture, { ...piece }]), "two pieces never share a cell");
  const wall = { x: 0, y: 0, kind: piece.kind };
  assert.ok(shipFurnitureWhyNot(deck, [wall]), "furniture stands on the floor, not in the hull");
  const moved = deck.furniture.slice(1);
  const furnished = {
    ...laid,
    layout: {
      ...layout,
      floors: [
        {
          f: 0,
          props: [...moved.map(shipFurniturePiece), ...deck.belongings.map(shipBelongingPiece)],
        },
      ],
    },
  } as GameShip;
  const walked = shipLaidOut(furnished, deck);
  assert.equal(walked.furniture.length, deck.furniture.length - 1, "a piece taken out stays out");
  assert.equal(walked.belongings.length, deck.belongings.length, "arranging keeps the belongings");
  const cleared = { ...furnished, layout: { ...layout, floors: [{ f: 0, props: [] }] } } as GameShip;
  assert.equal(shipLaidOut(cleared, deck).furniture.length, 0, "a cleared deck stays clear");
  assert.ok(SHIP_FURNITURE_FOR_SALE.includes("bed_bunk"), "bunks are for sale aboard");
  const lodging = companyLodgings({ gameShips: [laid] });
  const berthName = shipSleepSpace(laid).rooms.find((room) => room.id === bed.id)?.label;
  assert.ok(
    !berthName || lodging[0]!.spaces[0]!.rooms.some((room) => room.label === "The Snug"),
    "the Beds tab calls the room by its new name",
  );
}

{
  // mutiny and discipline: the crew's mood grows a step at a time, and the captain's answers ease it
  const { shipMutinyDays, shipAnswer, shipRefusers } = await import("../../../packages/shared/src/index.js");
  const crew = ["Ann", "Bo", "Cy"];
  let book = { ann: { value: 10 }, bo: { value: 18 }, cy: { value: 20 } };
  let held = { mood: "calm" as const, since: 0 } as {
    mood: "calm" | "grumbling" | "refusing" | "mutiny";
    since: number;
  };
  const moods: string[] = [];
  let left: string[] = [];
  for (let day = 1; day <= 12 && !left.length; day++) {
    const ran = shipMutinyDays(held as never, book, crew, day);
    held = ran.held as typeof held;
    moods.push(held.mood);
    left = ran.leaves;
  }
  assert.equal(moods[0], "grumbling", "the captain hears the first grumble at once");
  assert.ok(moods.includes("refusing") && moods.includes("mutiny"), moods.join(" "));
  assert.deepEqual(left.sort(), ["Ann", "Bo", "Cy"], "an unanswered mutiny ends with the mutineers leaving");
  assert.equal(moods.indexOf("mutiny") - moods.indexOf("refusing") >= 2, true, "each step holds before the next");
  const refusing = { mood: "refusing", since: 3 } as never;
  assert.deepEqual(
    [...shipRefusers({ gameShipMutiny: refusing }, book, crew, 4)].sort(),
    ["Ann", "Bo", "Cy"],
    "the unhappy man no station while the crew refuses orders",
  );
  const leave = shipAnswer(refusing, book, crew, "leave", 4, { roll: 0.5 });
  assert.equal(leave.held.mood, "grumbling", "shore leave eases the unrest a step");
  assert.ok(leave.book.ann!.value > book.ann.value, "and everyone is happier");
  const brig = shipAnswer(refusing, book, crew, "brig", 4, { roll: 0.5 });
  assert.equal(brig.held.brig?.Ann, 7, "the ringleader sits in the brig three days");
  assert.ok(shipRefusers({ gameShipMutiny: { ...brig.held, mood: "calm" } }, brig.book, crew, 5).has("Ann"));
  const talkWell = shipAnswer(refusing, book, crew, "talk", 4, { roll: 0 });
  const talkBadly = shipAnswer(refusing, book, crew, "talk", 4, { roll: 0.99 });
  assert.ok(
    talkWell.worked && !talkBadly.worked && talkBadly.book.bo!.value < book.bo.value,
    "a talk can go either way",
  );
  const navy = shipAnswer(refusing, book, crew, "punish", 4, { roll: 0.5, navy: true });
  const pirate = shipAnswer(refusing, book, crew, "punish", 4, { roll: 0.5 });
  assert.ok(navy.book.bo!.value > pirate.book.bo!.value, "a navy crew takes punishment less hard");
  // a content crew settles back to calm
  book = { ann: { value: 70 }, bo: { value: 70 }, cy: { value: 70 } };
  assert.equal(shipMutinyDays({ mood: "grumbling", since: 1 }, book, crew, 5).held.mood, "calm");
}

{
  // watches: a single watch is tired; a night attack finds those off duty asleep, then groggy
  const { shipWatchSkill, shipWatchOnDuty } = await import("../../../packages/shared/src/index.js");
  const crew = ["Ann", "Bo"];
  assert.equal(shipWatchSkill(5, { count: 1 }, crew, "Ann", { hour: 12, round: 1 }), 4, "one watch is tired");
  assert.equal(shipWatchOnDuty({ count: 2 }, 23), 1);
  assert.equal(shipWatchSkill(5, { count: 2 }, crew, "Bo", { hour: 23, round: 1 }), 5, "the night watch is awake");
  assert.equal(shipWatchSkill(5, { count: 2 }, crew, "Ann", { hour: 23, round: 1 }), -1, "the rest are asleep");
  assert.equal(shipWatchSkill(5, { count: 2 }, crew, "Ann", { hour: 23, round: 2 }), 3, "then groggy");
  assert.equal(shipWatchSkill(5, { count: 2 }, crew, "Ann", { hour: 12, round: 1 }), 5, "by day all are awake");
}

{
  // notoriety from either side of the law: outlaws grow wanted, a navy crew earns rank for hunting pirates
  const { shipNotorietyAfterFight, shipNotorietyOn, shipNotorietyLine, shipRank } =
    await import("../../../packages/shared/src/index.js");
  const base = { flag: "free" as const, wanted: 0, standing: 0, day: 1 };
  const won = { kind: "won" as const, prizes: ["foe-ship-1"] };
  const vsNavy = shipNotorietyAfterFight(base, "sail", won, [{ role: "navy" }]);
  assert.equal(vsNavy.held.wanted, 20, "beating the navy makes the company wanted");
  assert.equal(shipNotorietyOn(vsNavy.held, 11).wanted, 10, "and it fades a point a day");
  const navyCrew = { ...base, flag: "service" as const, serves: "the Royal Navy" };
  let service = navyCrew as typeof navyCrew & { standing: number };
  for (let n = 0; n < 3; n++)
    service = shipNotorietyAfterFight(service, "sail", won, [{ role: "pirate" }]).held as typeof service;
  assert.equal(service.standing, 30, "a navy crew earns standing for every pirate it beats");
  assert.equal(shipRank(service), "Commander", "and rises in rank");
  assert.match(shipNotorietyLine(service, "sail", false), /service of the Royal Navy.*Commander/);
  assert.match(
    shipNotorietyLine({ ...base, flag: "outlaw", wanted: 60 }, "space", true),
    /wanted by the patrol.*hidden compartments/,
  );
  assert.equal(shipNotorietyLine(base, "sail", false), "", "an unknown trader needs no line");
}

{
  // trade runs and passengers: a port's offers hold all day, fit the room aboard, and pay half when late
  const { shipContractOffers, shipContractPay, shipContractsLine } =
    await import("../../../packages/shared/src/index.js");
  const ask = {
    here: { id: "a", name: "Port Royal" },
    ports: [
      { id: "a", name: "Port Royal", days: 0 },
      { id: "b", name: "Tortuga", days: 3 },
    ],
    day: 4,
    line: "sail" as const,
    cargoRoom: 60,
    berthsFree: 2,
    dayFood: 10,
  };
  const offers = shipContractOffers(ask);
  assert.deepEqual(offers, shipContractOffers(ask), "the same offers all day");
  assert.notDeepEqual(offers, shipContractOffers({ ...ask, day: 5 }), "new ones the next");
  assert.ok(
    offers.every((one) => one.to === "b"),
    "never to the port it is offered in",
  );
  assert.ok(
    offers.some((one) => one.kind === "passengers" && one.size <= 2),
    "passengers fit the free berths",
  );
  assert.ok(offers.filter((one) => one.kind === "cargo").every((one) => one.size <= 60 && one.goods));
  const first = offers[0]!;
  assert.equal(shipContractPay(first, first.due), first.pay);
  assert.equal(shipContractPay(first, first.due + 1), Math.max(1, Math.round(first.pay / 2)), "late pays half");
  assert.match(
    shipContractsLine([{ ...first, kind: "passengers", trouble: "fugitive" }]),
    /bound for Tortuga \(secretly, one is a fugitive/,
  );
  assert.deepEqual(shipContractOffers({ ...ask, ports: [ask.ports[0]!] }), [], "a lone port offers nothing");
}

{
  // chases: speed, the helm and the weather settle a run before the guns come out
  const { shipChase, shipChaseChance, shipChaseWeather, shipFightStart, shipFighterOf } =
    await import("../../../packages/shared/src/index.js");
  const sloop = shipFighterOf({ id: "s", item: "Sloop", name: "", hullClass: "sail.sloop", hull: 40 }, "party");
  const galleon = {
    ...shipFighterOf({ id: "g", item: "Galleon", name: "", hullClass: "sail.galleon", hull: 300 }, "g"),
    role: "navy",
  };
  const fight = shipFightStart("sail", sloop, [galleon], 3);
  const clear = shipChaseWeather("clear", "sail");
  const fog = shipChaseWeather("fog", "sail");
  assert.ok(shipChaseChance(fight, 0, fog, "run") > shipChaseChance(fight, 0, clear, "run"), "fog helps a runner");
  assert.ok(shipChaseChance(fight, 6, clear, "run") > shipChaseChance(fight, 0, clear, "run"), "a good helm helps");
  assert.equal(shipChase(fight, "run", { helm: 0, weather: clear, roll: 0 }).fight.outcome?.kind, "escaped");
  assert.equal(shipChase(fight, "run", { helm: 0, weather: clear, roll: 0.99 }).fight.outcome, undefined, "caught");
  const closed = shipChase(fight, "close", { helm: 0, weather: clear, roll: 0 }).fight;
  assert.equal(closed.ships.find((one) => one.side === "foe")!.range, "close", "closing in starts it near");
  assert.equal(fight.ships.find((one) => one.side === "foe")!.range, "long", "the fight passed in is untouched");
}

{
  // the ship as a character: a figurehead (an AI in space) and an animal drawn per ship, the player's words first
  const { shipCharacterOf, shipCharacterLine, shipLogWith } = await import("../../../packages/shared/src/index.js");
  const star = { id: "st", item: "Cutter", name: "Kestrel Dawn", hullClass: "space.cutter", hull: 1 } as GameShip;
  assert.match(shipCharacterOf(star).figurehead, /AI/, "a starship has an AI");
  assert.deepEqual(shipCharacterOf(star), shipCharacterOf(star), "the same for the same ship");
  assert.equal(
    shipCharacterOf({ ...star, character: { mascot: "a fat cat called Jonesy" } }).mascot,
    "a fat cat called Jonesy",
  );
  let book = {};
  for (let n = 0; n < 40; n++) book = shipLogWith(book, "st", n, `entry ${n}`);
  assert.equal((book as Record<string, unknown[]>).st!.length, 30, "the log keeps its last thirty entries");
  assert.match(shipCharacterLine(star, book), /Kestrel Dawn has .* as its ship's AI.*day 39: entry 39/);
}

{
  // a ship kept to travel or to carry the trade (the owner 2027-01-02): beds only for those aboard, no nagging, and a
  // ship handed to the trade in lieu of a cart
  const sloop = { id: "tr", item: "Sloop", name: "Tern", hullClass: "sail.sloop", hull: 1 } as GameShip;
  sloop.hull = shipMaxHull(sloop);
  const room = shipLodgingRoom(sloop);
  const reserves = Array.from({ length: room + 3 }, (_, n) => ({
    id: `npc:r${n}`,
    name: `R${n}`,
    post: { kind: "camp" },
  }));
  const meta = { gameShips: [sloop], gameCharacterCards: [{ name: "Ada" }], gameReserves: reserves };
  const aboard = shipAboard(meta, "Me");
  assert.equal(aboard.length, room, "only as many sail aboard as the ship sleeps; the rest keep camp");
  assert.deepEqual(aboard.slice(0, 2), ["Me", "Ada"], "the party is always aboard");
  assert.deepEqual(companyLodgings(meta, "Me")[0]!.people, aboard, "the Beds tab counts only those aboard");
  assert.equal(shipLifeFromMetadata({}), "light", "a fantasy game keeps the ship light unless the player asks");
  assert.equal(shipLifeFromMetadata({ gameWorldKit: { id: "pirate_isles" } }), "full");
  assert.equal(
    shipLifeFromMetadata({ gameWorldKit: { id: "pirate_isles" }, gameShipLife: { life: "light" } }),
    "light",
  );
  assert.ok(shipLifeVoyageFactor("light") < shipLifeVoyageFactor("full"), "a light life meets less on a crossing");
  const cart = shipTradeCart(sloop, "p11");
  assert.ok(cart.ship!.capacity > COMPANY_CART_CAPACITY, "a ship holds more than a cart");
  const traded = { ...sloop, trader: true };
  assert.deepEqual(shipMeansNames([traded]), [], "the party can't sail in a ship away with the trade");
  assert.equal(companyHomeShip({ gameShips: [traded] }), undefined, "nobody lives aboard a ship sailing for the trade");
}

{
  // harm the story does to the ship outside a ship fight (combat thread's space game, 2027-01-02)
  const moth = {
    id: "lm",
    item: "Light freighter",
    name: "Lantern Moth",
    hullClass: "space.cutter",
    hull: 1,
  } as GameShip;
  moth.hull = shipMaxHull(moth);
  const event =
    '[world: event="A drifting mine struck the Lantern Moth amidships above Vedrassa, wrecking her engines and jump drive. Everyone aboard survived." kind="catastrophe" place="Vedrassa"]';
  const [wreck] = shipToldDamage(event, [moth]);
  assert.equal(wreck?.hit, "wrecked", "an event that wrecks the ship's engines cripples it");
  assert.equal(shipState(shipAfterToldDamage(moth, wreck!)), "crippled");
  assert.deepEqual(shipMeansNames([shipAfterToldDamage(moth, wreck!)]), [], "a crippled ship flies nowhere");
  assert.deepEqual(
    shipToldDamage("The mine nearly wrecked the Lantern Moth, but it drifted past.", [moth]),
    [],
    "a near miss does nothing",
  );
  assert.deepEqual(shipToldDamage("They toast the Lantern Moth's good luck.", [moth]), []);
  const [tagged] = shipToldDamage('Rocks scrape the keel. [ship: hit=heavy down="sensors"]', [moth]);
  assert.equal(tagged?.hit, "heavy");
  const holed = shipAfterToldDamage(moth, tagged!);
  assert.ok(
    holed.hull < moth.hull && holed.hull > 0 && holed.down?.includes("sensors"),
    "a heavy hit takes half and the named system",
  );
}

assert.equal(shipHullFromName("Drone cutter array", "space"), undefined, "a salvage kit is no starship");
assert.equal(shipHullFromName("Plasma cutter", "space"), undefined, "a cutting tool is no cutter");
assert.equal(shipHullFromName("Salvage tug Flare Runner", "space")?.id, "space.cutter", "a tug flies");

{
  // laptop playtest 2027-01-02: the top deck draws the Engine's guns, the GM hears who is aboard, a boarding wins a prize
  const brig = { id: "pb", item: "Brig", name: "Gull", hullClass: "sail.brig", hull: 1 } as GameShip;
  brig.hull = shipMaxHull(brig);
  const cannon = shipTopDeck(brig).fittings.filter((one) => one.kind === "cannon").length;
  assert.equal(cannon, shipHullClass("sail.brig")!.mounts, "the top deck draws as many cannon as the ship has");
  const facts = shipFactsLines({ gameShips: [brig], gameCharacterCards: [{ name: "Ada" }] }).join("\n");
  assert.match(facts, /Living aboard the Gull: Ada/);
  assert.match(facts, /owns only the ships listed here/);
  assert.ok(shipPrizeTold('The last pirate drops his cutlass. [ship: prize name="Black Gull"]', "Black Gull"));
  assert.ok(shipPrizeTold("The Black Gull strikes her colours.", "Black Gull"));
  assert.ok(!shipPrizeTold("The Black Gull nearly strikes her colours but fights on.", "Black Gull"));
}

{
  // a hull meter names a ship the story gave the party, called by its class where the story says one
  const meter = (label: string, story: string, line: "space" | "sail" = "space") =>
    shipOfHullMeter({ gameBlueprint: { hudWidgets: [{ label }] }, gameWorldOverview: story }, line);
  assert.equal(meter("Lark Hull", 'You own the tug "Lark", patched twice.'), "Tug Lark");
  assert.equal(meter("The Tern's Hull", "The Tern is an old sloop.", "sail"), "Sloop Tern");
  assert.equal(meter("Lark Hull", "Your own ship, the Lark. The Lark is yours, a squat salvage tug."), "Tug Lark");
  assert.equal(meter("Hull Integrity", "You own the tug Lark."), null);
  assert.equal(meter("Ship Hull", ""), null);
}

// The story's own hull meter follows the Engine's hull.
{
  const lark: GameShip = { id: "l", item: "Tug Lark", name: "", hullClass: "space.cutter", hull: 43 };
  const max = shipMaxHull(lark);
  const bar = (label: string, value: number, barMax = max) =>
    ({ id: label, type: "progress_bar", label, position: "hud_left", config: { value, max: barMax } }) as const;
  assert.deepEqual(shipHullWidgetUpdates([bar("Lark Hull", 20)], [lark]), [
    { widgetId: "Lark Hull", changes: { value: 43 } },
  ]);
  assert.deepEqual(shipHullWidgetUpdates([bar("Ship Hull", 43)], [lark]), []);
  assert.deepEqual(shipHullWidgetUpdates([bar("Hull Integrity", 100, 100)], [lark]), [
    { widgetId: "Hull Integrity", changes: { value: Math.round((43 / max) * 100) } },
  ]);
  assert.deepEqual(shipHullWidgetUpdates([bar("Gull Hull", 5)], [lark]), []);
  assert.deepEqual(shipHullWidgetUpdates([bar("Ship Hull", 5)], [lark, { ...lark, id: "m", item: "Sloop" }]), []);
}

// Hired sailors and escorts (crew.ts).
{
  const frigate: GameShip = { id: "f", item: "Frigate", name: "Kestrel", hullClass: "sail.frigate", hull: 140 };
  const hired = { ...frigate, hands: { count: 8, until: 40 } };
  assert.equal(shipHandsOn(hired, 39), 8);
  assert.equal(shipHandsOn(hired, 40), 0, "sailors leave when their 30 days are up");
  assert.equal(shipCrewInFight(frigate, 2, 10), 9, "without sailors the ship keeps three quarters of its crew");
  assert.equal(shipCrewInFight(hired, 2, 10), 10);
  assert.equal(shipCrewInFight({ ...frigate, hands: { count: 12, until: 40 } }, 2, 10), 12, "never above the class");
  assert.equal(shipUnmannedSkill(frigate, 2, 10), -2);
  assert.equal(shipUnmannedSkill(hired, 2, 10), 1);
  assert.equal(shipHireWhyNot(frigate, 12), null);
  assert.match(shipHireWhyNot(frigate, 13) ?? "", /room for 12/);
  assert.equal(shipHireCost(2), 240);
  const sloop: GameShip = { id: "s", item: "Sloop", name: "Tern", hullClass: "sail.sloop", hull: 40, escort: true };
  assert.match(shipEscortWhyNot(sloop, 10) ?? "", /needs at least 1 hired sailor/);
  const crewed = { ...sloop, hands: { count: 1, until: 40 } };
  assert.equal(shipEscortWhyNot(crewed, 10), null);
  assert.deepEqual(
    shipEscorts([frigate, crewed], "f", 10).map((one) => one.id),
    ["s"],
  );
  assert.deepEqual(shipEscorts([frigate, crewed], "s", 10), [], "the ship that leads is no escort");
  assert.deepEqual(shipEscorts([frigate, { ...crewed, trader: true }], "f", 10), []);

  // an escort fires at the party's target and the foes share their fire
  const foes = [0, 1, 2].map((n) => shipFoeFighter(shipHullClass("sail.sloop")!, `foe-${n}`, `Pirate ${n}`));
  let fight = shipFightStart("sail", shipFighterOf(frigate, "party", { unmanned: 1 }), foes, 7, [
    shipFighterOf(crewed, "party", { unmanned: 1 }),
  ]);
  assert.equal(fight.ships[1]!.escort, true);
  const shots: Array<{ ship: string; at: string }> = [];
  for (let n = 0; n < 6 && !fight.outcome; n += 1) {
    fight = shipFightRound(fight, { target: "foe-0", helm: "close", aim: "hull", engineering: "fix" }, []);
    for (const event of fight.events) if (event.kind === "shot") shots.push(event);
  }
  assert.ok(
    shots.some((one) => one.ship === "s"),
    "the escort fires",
  );
  assert.ok(
    shots.some((one) => one.at === "s"),
    "foes fire at the escort too",
  );
  assert.ok(shots.some((one) => one.ship.startsWith("foe") && one.at === "f"));
}

// The story's own distance sets where a ship fight starts.
assert.equal(shipToldRange("Grapnels bite into the rail as the pirates haul close."), "close");
assert.equal(shipToldRange("The raider comes alongside."), "close");
assert.equal(shipToldRange("They close to within hail."), "medium");
assert.equal(shipToldRange("A black sail on the horizon."), null);

// A second ship of a class already owned becomes a ship too: bag stacks count with `quantity`.
assert.equal(shipsSynced([], [{ name: "Brig", quantity: 2 }], "sail").length, 2);

console.log("ships regression passed");
