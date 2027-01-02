// What each region's land is rich and poor in (the owner 2026-12-22): amounts and quality differ from region to region
// and by material, spots and takes follow them, and good stuff makes better work.
import assert from "node:assert/strict";
import {
  WORLD_LEGENDARY_FINDS,
  WORLD_LEGEND_DIFFICULTY,
  worldGatherDifficulty,
  worldKitArtFamily,
  WORLD_GENERATOR_VERSION,
  WORLD_STARTER_KITS,
  checkWorldBrief,
  companyJobDay,
  compileGameWorld,
  gameCraftQuality,
  gameStuffGrade,
  gameStuffQuality,
  parseWorldKit,
  worldGatherNodes,
  worldGatherRoll,
  worldGatherYields,
  worldRichesAt,
  worldRichesLine,
  worldTownTaste,
  type CompanyJobWorld,
  type CompanyLand,
  type GameCompany,
  type GameReserve,
  type GameWorld,
} from "../../../packages/shared/src/index.js";

for (const id of ["high_fantasy", "post_apocalyptic", "space_opera"]) {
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
  const world = () => ({ kit, ...stored, world: compileGameWorld({ kit, ...stored }) }) as GameWorld;
  const game = world();
  const towns = game.world.places.filter((place) => place.rank !== undefined);
  // every material has a region with plenty of it and one with little, one where it is fine and one where it is poor
  for (const { item } of worldGatherYields(game)) {
    const lands = game.world.places
      .filter((place) => kit.scale === "sector" || place.rank !== undefined)
      .map((place) => worldRichesAt(game, place.at).get(item)!);
    for (const amount of ["scarce", "some", "plenty"] as const)
      assert.ok(
        lands.some((land) => land.amount === amount),
        `${id}: nowhere has ${amount} ${item}`,
      );
    for (const quality of ["crude", undefined, "fine"])
      assert.ok(
        lands.some((land) => land.quality === quality),
        `${id}: ${item} is nowhere ${quality ?? "common"}`,
      );
  }
  // the two metals are ranked apart: somewhere one is better than the other
  const metals = worldGatherYields(game).filter((each) => each.kind === "ore");
  assert.equal(metals.length, 2);
  assert.ok(
    towns.some((town) => {
      const [one, other] = metals.map((each) => worldRichesAt(game, town.at).get(each.item)!);
      return one!.amount !== other!.amount && one!.quality !== other!.quality;
    }),
    `${id}: the metals go together everywhere`,
  );
  const nodes = worldGatherNodes(game);
  assert.deepEqual(worldGatherNodes(world()), nodes, "the same world has the same spots");
  for (const kind of ["ore", "crop"])
    assert.ok(
      nodes.some((node) => node.kind === kind),
      `${id}: no ${kind}`,
    );
  for (const node of nodes) {
    const land = worldRichesAt(
      game,
      kit.scale === "sector"
        ? node.at
        : { x: +node.id.slice(1) % game.world.width, y: Math.floor(+node.id.slice(1) / game.world.width) },
    ).get(node.item)!;
    assert.deepEqual([node.amount, node.quality], [land.amount, land.quality]);
    const take = worldGatherRoll(game, node, 3);
    assert.equal(take.quality, node.quality);
    assert.equal(take.found, take.rare ? node.rare : undefined, "a rare find comes on top of the haul");
    // a hunt brings meat home, and a hide for every beast or two (hunting skill, 2027-01-01)
    if (node.kind === "game") {
      const hide = worldGatherYields(game).find((each) => each.kind === "game" && each.item !== node.item)!.item;
      assert.deepEqual(take.also, { item: hide, count: Math.ceil(take.count / 2) }, `${id}: a hunt's hides`);
    } else assert.equal(take.also, undefined, `${id}: only a hunt brings hides`);
    // a legendary find: only a master, only at the hardest spots, now and then (2027-01-01)
    assert.equal(take.legend, undefined, "a beginner finds nothing legendary");
    const hard = worldGatherDifficulty(game, node) >= WORLD_LEGEND_DIFFICULTY;
    const found = Array.from(
      { length: 200 },
      (_, counter) => worldGatherRoll(game, node, counter, undefined, 10).legend,
    );
    const legendary = WORLD_LEGENDARY_FINDS[worldKitArtFamily(kit) ?? "fantasy"]?.[node.kind];
    if (!hard || !legendary)
      assert.ok(
        found.every((each) => !each),
        `${id}/${node.id}: no legend at an easy spot`,
      );
    else {
      assert.ok(
        found.every((each) => !each || each === legendary),
        `${id}/${node.id}: the kind's own legend`,
      );
      const share = found.filter(Boolean).length / found.length;
      assert.ok(share > 0.02 && share < 0.25, `${id}/${node.id}: legendary finds are rare (${share})`);
      assert.ok(
        Array.from({ length: 200 }, (_, counter) => worldGatherRoll(game, node, counter, undefined, 9)).every(
          (each) => !each.legend,
        ),
        `${id}: only a master`,
      );
    }
  }
  // game roams a land's open ground and woods; a star map's places are worked from orbit
  assert.equal(
    nodes.some((node) => node.kind === "game"),
    kit.scale !== "sector",
    `${id}: game trails`,
  );
  // Plenty means more of it to gather: a sector's places (one spot each) yield what their region is rich in more often
  // than what it is poor in (playtest, 2026-12-22: on a star map "plenty" came with no more than "scarce").
  if (kit.scale === "sector") {
    const rate = (amount: "scarce" | "plenty") => {
      let hit = 0;
      let all = 0;
      for (const node of nodes)
        for (const land of worldRichesAt(game, node.at).values())
          if (land.amount === amount) {
            all++;
            if (land.item === node.item) hit++;
          }
      return hit / Math.max(1, all);
    };
    assert.ok(rate("plenty") > rate("scarce"), `${id}: plenty ${rate("plenty")}, scarce ${rate("scarce")}`);
  }
  // a good the land has little of is never what the town has plenty of
  for (const town of towns)
    for (const item of worldTownTaste(game, town.id, 3)!.plenty)
      assert.notEqual(worldRichesAt(game, town.at).get(item)?.amount, "scarce");
  assert.match(
    worldRichesLine(game, towns[0]!.at, new Set(metals.map((each) => each.item))),
    /soil|ore|Ore|scrap|iron/,
  );
}

// what is made is as good as what goes into it
const stack = (id: string, quantity: number, quality?: "crude" | "fine") => ({
  id,
  name: "Iron ore",
  quantity,
  ...(quality ? { quality } : {}),
});
const before = [stack("a", 2, "crude"), stack("b", 4), stack("c", 6, "fine")];
assert.equal(gameStuffGrade(before, [stack("b", 4), stack("c", 6, "fine")], ["iron ore"]), -1);
assert.equal(gameStuffGrade(before, [stack("a", 2, "crude"), stack("b", 2), stack("c", 4, "fine")], ["Iron ore"]), 0.5);
assert.deepEqual([-1, -0.4, 0, 0.5].map(gameStuffQuality), ["crude", undefined, undefined, "fine"]);
assert.equal(gameCraftQuality(5, 3, 0.5), undefined);
assert.equal(gameCraftQuality(5 + 1.5, 3, 0.5), "fine");

// a farmer needs a field and a tool, brings in more from rich soil, and a field has room for three
const land = (amount: CompanyLand["amount"], quality?: CompanyLand["quality"]): CompanyLand => ({
  kind: "crop",
  item: "Barley",
  rare: "Saffron",
  difficulty: 3,
  amount,
  quality,
});
const hands: GameReserve[] = ["Ada", "Bo", "Cy", "Di"].map((name) => ({
  id: name,
  name,
  card: null,
  post: { kind: "place", placeId: "town" },
}));
const worked = (farm: CompanyLand, field = true, tool = true, who = 0, kind: "farm" | "gather" = "farm") => {
  const company = {
    buildings: field
      ? [
          {
            placeId: "town",
            words: "field",
            owners: ["Hero"],
            how: "bought",
            day: 1,
            kind: "field",
            stations: [],
            shop: false,
            rentPerMonth: 0,
            nextRentDay: 999,
          },
        ]
      : [],
    stashes: { town: { items: tool ? [{ id: "hoe", name: "Hoe", quantity: 1 }] : [], money: 0, orders: [] } },
    members: Object.fromEntries(hands.map((r) => [r.id, { since: 0, wagePerDay: 0, morale: 50, job: { kind } }])),
    supplies: [],
    currency: [],
  } as unknown as GameCompany;
  const world = {
    seed: 7,
    places: { town: { gather: [farm], farm, recipes: [], worth: {}, taste: null, dayFood: 10 } },
    skills: {},
    loyalty: {},
    magic: false,
    market: {},
    supplies: [],
  } as CompanyJobWorld;
  return companyJobDay({
    company,
    reserve: hands[who]!,
    job: { kind },
    inventory: [],
    world,
    day: 3,
    market: {},
    reserves: hands,
  }).day;
};
assert.equal(worked(land("some"), false).stopped, "needs-field");
assert.equal(worked(land("some"), true, false).stopped, "needs-tool");
assert.equal(worked(land("some"), true, true, 3).stopped, "field-full");
const grown = (["scarce", "some", "plenty"] as const).map((amount) => worked(land(amount)).made.Barley!);
assert.ok(grown[0]! < grown[1]! && grown[1]! < grown[2]!, grown.join());
assert.ok(worked(land("plenty", "fine")).made["fine Barley"]! > 0);
assert.equal(worked(land("some")).practice!.skill, "farming");
// A field is worth having: its rows bring in more than picking the same crop wild (playtest, 2026-12-22: a gatherer
// with the field's hoe brought in more barley than the farmer).
for (const amount of ["scarce", "some", "plenty"] as const) {
  const sown = worked(land(amount)).made.Barley!;
  const wild = worked(land(amount), true, true, 0, "gather").made.Barley!;
  assert.ok(sown >= 1.25 * wild, `${amount}: farmed ${sown}, gathered ${wild}`);
}
console.info("riches: every material has its rich and poor regions; quality carries through; farming");
