// Life skills (hookup plan, phase 9): who does the work, what they learn, and where easy work stops teaching.
import assert from "node:assert/strict";
import {
  applyGameInventoryOps,
  gameCraftQuality,
  gameInventoryTotals,
  normalizeGameInventoryStacks,
  worldHasMagic,
  gameLifeSkillBest,
  gameLifeSkillBook,
  gameLifeSkillLevel,
  gameLifeSkillPerks,
  gameLifeSkillPractise,
  gameLifeSkillPointsAt,
  gameLifeSkillsOf,
  gameLifeSkillWorker,
  gameRecipeWork,
  worldGatherRoll,
  type GameLifeSkillBook,
  type GameWorld,
  type WorldGatherNode,
  WORLD_STARTER_KITS,
  parseWorldKit,
} from "../../../packages/shared/src/index.js";
import {
  loadGameFightItems,
  loadGameFightUseEffects,
} from "../../../packages/server/src/services/game/game-inventory.service.js";

assert.deepEqual(
  [0, 19.9, 20, 59, 60, 900, 5000].map((points) => gameLifeSkillLevel(points)),
  [1, 1, 2, 2, 3, 10, 10],
);

// Four hours of mining reach the second level; a reserve learns at a fifth of the pace. The name's spelling doesn't matter.
const mine = { skill: "mining" as const, minutes: 60, difficulty: 1 };
const work = (hours: number, reserve = false) => {
  let book: GameLifeSkillBook = {};
  for (let i = 0; i < hours; i++) book = gameLifeSkillPractise(book, i % 2 ? "ANA" : " Ana", { ...mine, reserve }).book;
  return gameLifeSkillLevel(gameLifeSkillsOf(book, "Ana").mining);
};
assert.deepEqual([work(3), work(4), work(4, true), work(16, true), work(20, true)], [1, 2, 1, 1, 2]);

// The simplest work never makes a master; harder work goes on teaching.
const long = (difficulty: number) => {
  let book: GameLifeSkillBook = {};
  for (let i = 0; i < 1000; i++) book = gameLifeSkillPractise(book, "Ana", { ...mine, difficulty }).book;
  return gameLifeSkillLevel(gameLifeSkillsOf(book, "Ana").mining);
};
assert.deepEqual([long(1), long(5), long(8)], [4, 8, 10]);

const book = { bo: { mining: gameLifeSkillPointsAt(3) }, cy: { mining: gameLifeSkillPointsAt(5) } };
assert.equal(gameLifeSkillBest(book, ["Hero", "Bo", "Cy"], "mining"), "Cy");
assert.equal(gameLifeSkillBest(book, ["Hero", "Bo", "Cy"], "fishing"), "Hero", "nobody is better: the player");

assert.deepEqual(gameLifeSkillPerks(1), { time: 1, rare: 0, extra: 0 });
assert.ok(Math.abs(gameLifeSkillPerks(10).time - 2 / 3) < 1e-9);
assert.deepEqual(gameRecipeWork({ skill: "smithing", difficulty: 2 }), { skill: "smithing", difficulty: 2 });
assert.deepEqual(gameRecipeWork({}), { skill: "tinkering", difficulty: 3 });
// the one asked for does the work; somebody who isn't there leaves it to the best
{
  const known = { ana: { mining: 200 } };
  assert.equal(gameLifeSkillWorker(known, ["Bo", "Ana"], "mining"), "Ana");
  assert.equal(gameLifeSkillWorker(known, ["Bo", "Ana"], "mining", "bo"), "Bo");
  assert.equal(gameLifeSkillWorker(known, ["Bo", "Ana"], "mining", "Cato"), "Ana");
}
assert.deepEqual(
  gameLifeSkillBook({ gameLifeSkills: { ana: { mining: 5, flying: 9, cooking: "x" }, bo: 3, cy: {} } }),
  { ana: { mining: 5 } },
);
assert.deepEqual(gameLifeSkillBook({}), {});
// A master's takes: quicker, more in all, more rare finds; nobody's level changes what an unskilled take gives.
const land = { seed: 21 } as GameWorld;
const node: WorldGatherNode = { id: "g7", kind: "ore", at: { x: 1, y: 1 }, item: "Ore", rare: "Gem" };
const takes = (level: number) =>
  Array.from({ length: 400 }, (_, i) => worldGatherRoll(land, node, i, gameLifeSkillPerks(level)));
const sum = (level: number) => takes(level).reduce((all, take) => all + take.count, 0);
const rares = (level: number) => takes(level).filter((take) => take.rare).length;
assert.deepEqual(
  takes(1),
  Array.from({ length: 400 }, (_, i) => worldGatherRoll(land, node, i)),
);
assert.ok(sum(10) > sum(1) && rares(10) > rares(1));
assert.deepEqual([takes(1)[0]!.minutes, takes(10)[0]!.minutes], [45, 30]);
// Quality: a beginner's easy work is common, too hard a piece may come out crude, a master's is never less than fine.
assert.deepEqual(
  [gameCraftQuality(1, 1, 0), gameCraftQuality(1, 1, 0.999), gameCraftQuality(1, 3, 0), gameCraftQuality(1, 3, 0.9)],
  [undefined, undefined, "crude", undefined],
);
assert.deepEqual([gameCraftQuality(10, 3, 0), gameCraftQuality(10, 3, 0.9)], ["fine", "masterwork"]);
// Goods of one quality by one maker stack together and with nothing else, and the worst are used first.
{
  const add = (quality?: "crude" | "fine", maker?: string) =>
    ({ op: "add", name: "Remedy", count: 1, ...(quality ? { quality, maker } : {}) }) as const;
  const made = applyGameInventoryOps(
    [],
    [add("fine", "Ana"), add(), add("fine", "Ana"), add("fine", "Bo"), add("crude")],
  );
  const seen = (stacks: typeof made.stacks) => stacks.map((each) => [each.quality, each.maker, each.quantity]);
  assert.deepEqual(seen(made.stacks), [
    ["fine", "Ana", 2],
    [undefined, undefined, 1],
    ["fine", "Bo", 1],
    ["crude", undefined, 1],
  ]);
  assert.deepEqual(normalizeGameInventoryStacks(JSON.parse(JSON.stringify(made.stacks))), made.stacks);
  assert.equal(gameInventoryTotals(made.stacks).length, 4);
  assert.equal(gameInventoryTotals(made.stacks, undefined, true).length, 1);
  const used = applyGameInventoryOps(made.stacks, [{ op: "take", name: "Remedy", count: 2, as: "used" }]);
  assert.deepEqual(seen(used.stacks), [
    ["fine", "Ana", 2],
    ["fine", "Bo", 1],
  ]);
}
// Magic: as the kit says, else by its family.
assert.deepEqual(
  [
    worldHasMagic({ id: "high_fantasy" }),
    worldHasMagic({ id: "space_opera" }),
    worldHasMagic({ id: "space_opera", magic: true }),
    worldHasMagic(null),
  ],
  [true, false, true, false],
);
console.log("life skills ok");

// In a fight a made remedy does what it does, not what a model guessed, and as well as it was made.
{
  const parsed = parseWorldKit(WORLD_STARTER_KITS.find((each) => each.id === "high_fantasy")!);
  assert.ok(parsed.ok);
  const stack = (id: string, name: string, quality?: string) => ({
    id,
    name,
    quantity: 1,
    ...(quality ? { quality } : {}),
  });
  const meta = {
    gameWorldKit: parsed.kit,
    gameInventory: [
      stack("1", "Herbal remedy", "masterwork"),
      stack("2", "Herbal remedy", "crude"),
      stack("3", "Herbal remedy"),
      stack("4", "Rope"),
    ],
  };
  const db = null as never; // a game without a ruleset reads nothing from it
  const guess = (name: string) => ({ name, target: "any", type: "utility", description: "?", power: 0.9 }) as const;
  const fight = await loadGameFightItems(db, meta, [guess("Herbal remedy"), guess("Rope")]);
  const remedy = fight.effects.filter((effect) => effect.name === "Herbal remedy");
  assert.deepEqual([remedy.length, remedy[0]!.type, remedy[0]!.power], [1, "heal", 0.25]);
  assert.equal(fight.effects.find((effect) => effect.name === "Rope")!.power, 0.9);
  // food does a little with no guess, and what does nothing is not offered: it broke the turn
  const bag = [stack("1", "Steamed buns"), stack("2", "Candles"), stack("3", parsed.kit.money!.units[0]!.label)];
  const plain = await loadGameFightItems(db, { ...meta, gameInventory: bag }, []);
  assert.deepEqual(
    [plain.lines.map((line) => line.name), plain.effects.map((effect) => effect.type)],
    [["Steamed buns"], ["heal"]],
  );
  // medicine heals though a model guessed a boost ("Stim Patch: +0 HP")
  const patch = await loadGameFightItems(db, { ...meta, gameInventory: [stack("1", "Healing potion")] }, [
    { name: "Healing potion", target: "ally", type: "buff", description: "?", power: 0.3 },
  ]);
  assert.deepEqual(
    patch.effects.map((effect) => effect.type),
    ["heal"],
  );
  // and it can be handed to a companion though the guess says "any", which offered only foes (space playtest, 2026-12-25)
  const any = await loadGameFightItems(db, { ...meta, gameInventory: [stack("1", "Healing potion")] }, [
    { name: "Healing potion", target: "any", type: "heal", description: "?", power: 0.3 },
  ]);
  assert.deepEqual(
    any.effects.map((effect) => [effect.target, effect.power]),
    [["ally", 0.3]],
  );
  // the worst goes first
  const uses = (await loadGameFightUseEffects(db, meta))!;
  assert.deepEqual(
    [0, 1, 2].map((nth) => uses.effectOf("Herbal remedy", remedy[0]!, nth).power),
    [0.125, 0.25, 0.5],
  );
  assert.equal(await loadGameFightUseEffects(db, { ...meta, gameInventory: [stack("3", "Herbal remedy")] }), null);
}
console.log("made goods in a fight ok");

// Somebody who joins already knows something: the trade told of them, or a little of one plain kind of work.
{
  const { gameRecruitSkills } = await import("../../../packages/shared/src/index.js");
  const { mergeRecruitIntoGameMetadata } =
    await import("../../../packages/server/src/services/game/game-party-roster.js");
  const smith = gameRecruitSkills("Ada", "Blacksmith. Patient; honest.", true);
  assert.deepEqual(Object.keys(smith), ["smithing"]);
  assert.ok(gameLifeSkillLevel(smith.smithing) >= 3 && gameLifeSkillLevel(smith.smithing) <= 5);
  assert.deepEqual(gameRecruitSkills("Ada", "Blacksmith. Patient; honest.", true), smith);
  assert.ok(gameRecruitSkills("Oz", "A wizard", true).enchanting);
  assert.equal(gameRecruitSkills("Oz", "A wizard", false).enchanting, undefined);
  for (const name of ["A", "B", "C", "D", "E", "F", "G", "H"]) {
    const plain = Object.entries(gameRecruitSkills(name, "Quiet; loyal.", true));
    assert.equal(plain.length, 1);
    assert.notEqual(plain[0]![0], "enchanting");
    assert.equal(gameLifeSkillLevel(plain[0]![1]), 2);
  }
  const join = (current: Record<string, unknown>) =>
    mergeRecruitIntoGameMetadata({
      current,
      recruitId: "npc:ada",
      recruitName: "Ada",
      nextCard: { name: "Ada", shortDescription: "Blacksmith. Patient; honest." },
      existingCardIndex: -1,
      fallbackSetupConfig: { partyCharacterIds: [] } as never,
      chatCharacterIds: [],
    }).patch as { gameLifeSkills?: Record<string, unknown> };
  const parsed = parseWorldKit(WORLD_STARTER_KITS.find((each) => each.id === "high_fantasy")!);
  assert.ok(parsed.ok);
  const kit = { gameWorldKit: parsed.kit };
  assert.deepEqual(join(kit).gameLifeSkills, { ada: smith });
  assert.equal(join({}).gameLifeSkills, undefined, "a game without an Overworld keeps no life skills");
  assert.equal(join({ ...kit, gameLifeSkills: { ada: { cooking: 9 } } }).gameLifeSkills, undefined);
}
console.log("what a recruit already knows ok");

// A character who starts in the party brings what their card tells of them (the owner, 2027-01-01), kept once they work.
{
  const cards = [
    { name: "Brenna", shortDescription: "A gruff blacksmith who hunts", class: "Warrior", strengths: ["Tanning"] },
    { name: "Sol", shortDescription: "A quiet scholar", class: "Mage", abilities: ["Fireball"] },
    { name: "Kit", shortDescription: "A drifter", class: "Rogue" },
    { name: "Ivo", shortDescription: "A travelling tailor", class: "Bard" },
  ];
  const book = gameLifeSkillBook({ gameCharacterCards: cards, gameLifeSkills: { sol: { cooking: 30 } } });
  assert.deepEqual(
    Object.keys(gameLifeSkillsOf(book, "Brenna")).sort(),
    ["hunting", "smithing"],
    "the first two trades told",
  );
  for (const value of Object.values(gameLifeSkillsOf(book, "Brenna")))
    assert.ok(gameLifeSkillLevel(value) >= 3 && gameLifeSkillLevel(value) <= 5);
  assert.deepEqual(gameLifeSkillsOf(book, "Sol"), { cooking: 30 }, "what the game kept wins over the card");
  assert.deepEqual(gameLifeSkillsOf(book, "Kit"), {}, "no trade told, nothing guessed");
  assert.ok(gameLifeSkillsOf(book, "Ivo").tailoring);
  const worked = gameLifeSkillPractise(book, "Ivo", { skill: "cooking", minutes: 60, difficulty: 1 }).book;
  assert.ok(gameLifeSkillsOf(worked, "Ivo").tailoring && gameLifeSkillsOf(worked, "Ivo").cooking, "kept on first work");
  const low = gameLifeSkillBook({
    gameCharacterCards: [{ name: "Oz", shortDescription: "A wizard" }],
    gameWorldKit: { id: "modern_day" },
  });
  assert.equal(gameLifeSkillsOf(low, "Oz").enchanting, undefined, "no magic in a setting without it");
}
console.log("what a starting character already knows ok");

// A master beside a beginner teaches: half again as much from three levels ahead, twice from six.
{
  const work = { skill: "smithing", minutes: 60, difficulty: 3 } as const;
  const gained = (level: number, beside: string[]) =>
    gameLifeSkillPractise({ ana: { smithing: gameLifeSkillPointsAt(level) } }, "Bo", { ...work, beside }).book.bo!
      .smithing;
  assert.deepEqual([gained(3, ["Ana", "Bo"]), gained(4, ["Ana", "Bo"]), gained(7, ["Bo", "Ana"])], [6, 9, 12]);
  assert.equal(gained(7, ["Bo"]), 6, "a master somewhere else teaches nobody");
}
console.log("teaching ok");

// A find lying in plain sight (the owner 2027-01-01): a rare one comes with every take; a legendary one only with a
// master's, and anyone less leaves it where it lies.
{
  const land = { seed: 5 } as GameWorld;
  const seen: WorldGatherNode = { id: "g9", kind: "ore", at: { x: 1, y: 1 }, item: "Ore", rare: "Gem", amount: "some" };
  const rare = Array.from({ length: 50 }, (_, i) => worldGatherRoll(land, { ...seen, showing: "rare" }, i));
  assert.ok(
    rare.every((take) => take.rare && take.found === "Gem"),
    "a rare find in sight is always taken",
  );
  const legendary = { ...seen, showing: "legendary" as const, legend: "Star iron" };
  assert.equal(worldGatherRoll(land, legendary, 1, undefined, 10).legend, "Star iron", "a master takes it");
  const novice = worldGatherRoll(land, legendary, 1, undefined, 9);
  assert.equal(novice.legend, undefined, "below level 10 it stays");
  assert.match(novice.line, /left the Star iron where it lay/);
  const plain = Array.from({ length: 400 }, (_, i) => worldGatherRoll(land, seen, i)).filter((take) => take.rare);
  assert.ok(plain.length > 20 && plain.length < 60, "elsewhere a rare find still turns up now and then");
}
console.log("finds in plain sight ok");
