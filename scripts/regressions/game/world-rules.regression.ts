// A ruleset's world rules (Capability API 1.880; the owner, 2026-12-26: "build the things for V20"): the clock plays its
// hours on the sheets, the sun harms those it harms, somebody goes out to feed, and a town keeps its secret and court.
// 5e's own file plays the vampire here: nothing below belongs to one system.
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  WORLD_GENERATOR_VERSION,
  WORLD_STARTER_KITS,
  applyWorldTags,
  defaultRulesetSheetBuild,
  parseRulesetDefinition,
  parseWorldKit,
  readRulesetLive,
  readWorldLedger,
  worldBriefSchema,
  rulesetShownCounters,
  rulesetShowsCounter,
  worldCourtAsTold,
  worldOfficeNamed,
  worldPlaceReach,
  worldRulesSetupText,
  worldCourt,
  worldDaylightMinutes,
  worldFeedingState,
  worldHoursPassed,
  worldPeopleOf,
  worldPresent,
  worldSecretLevel,
} from "../../../packages/shared/src/index.js";

const dir = mkdtempSync(join(tmpdir(), "world-rules-"));
process.env.DATA_DIR = dir;
process.env.FILE_STORAGE_DIR = join(dir, "files");
process.env.MARINARA_ENV_FILE = join(dir, ".env");
process.env.MARINARA_LITE = "true";
const { getDB, closeDB } = await import("../../../packages/server/src/db/connection.js");
const { createChatsStorage } = await import("../../../packages/server/src/services/storage/chats.storage.js");
const { createGameStateStorage } = await import("../../../packages/server/src/services/storage/game-state.storage.js");
const { createGameRulesetsStorage } =
  await import("../../../packages/server/src/services/storage/game-rulesets.storage.js");
const { loadGameWorld } = await import("../../../packages/server/src/services/game/game-world.service.js");
const rulesService = await import("../../../packages/server/src/services/game/game-world-rules.service.js");
const { changeGameRulesetSheets } = await import("../../../packages/server/src/services/game/game-item-use.service.js");
const { addClockToRulesetLive } = await import("../../../packages/server/src/routes/generate/generate-route-utils.js");
const db = await getDB();

// ── The clock and the sun ──
const sunOn = () => ({ rise: 360, set: 1080 });
assert.deepEqual(
  worldHoursPassed(1000, 1440 + 400, sunOn).map((hour) => hour.at),
  ["sunset", "midnight", "sunrise"],
);
assert.deepEqual(worldHoursPassed(1080, 1080, sunOn), [], "no time, no hour");
assert.deepEqual(worldHoursPassed(1080, 1090, sunOn), [], "an hour is played once, when it is reached");
assert.equal(worldDaylightMinutes(300, 400, sunOn), 40);
const low = {
  state: "hunger",
  otherwise: "sated",
  steps: [
    { at: 5, value: "hungry" },
    { at: 2, value: "starving" },
  ],
};
assert.deepEqual(
  [0, 2, 3, 6].map((value) => worldFeedingState(low, value)),
  ["starving", "starving", "hungry", "sated"],
);
// What was seen is forgotten a step at a time.
const seen = [
  { day: 10, by: 4 },
  { day: 12, by: 2 },
  { day: 12, by: -1 },
];
assert.deepEqual(
  [12, 18, 19, 60].map((day) => worldSecretLevel(seen, 7, day)),
  [5, 5, 4, 0],
);

try {
  const document = JSON.parse(
    readFileSync(new URL("../../../docs/development/ruleset-5e-2014.example.json", import.meta.url), "utf8"),
  );
  document.id = "night-e";
  const who = { field: "race", is: ["Vampire"] };
  document.world = {
    clock: [
      { at: "sunset", rest: "long", who, label: "Rises" },
      { at: "session", rest: "long", who: { field: "race", is: ["Human"] }, label: "A new chapter" },
    ],
    night: [{ rest: "long", who: { field: "race", is: ["Human"] }, label: "A night's sleep" }],
    daylight: { label: "Sunlight", who, harm: { pool: "hp", amount: 1 } },
    feeding: {
      label: "Hunt",
      who,
      pool: "hit_dice",
      night: true,
      ways: [
        { id: "sure", label: "Easy prey", skill: "stealth", dc: -50, gain: { flat: 1 } },
        { id: "never", label: "The guarded house", skill: "stealth", dc: 900, gain: { flat: 1 }, shows: 2 },
        { id: "wild", label: "Hunt animals", skill: "survival", dc: 1, gain: { flat: 1 }, wild: true },
      ],
    },
    secret: { label: "The Quiet", stages: [{ at: 2, label: "Rumors", text: "People talk." }] },
    court: {
      ruler: "Prince",
      label: "The night court",
      offices: ["Sheriff"],
      houses: ["Red", "Black"],
      people: 100,
      hidden: true,
    },
  };
  const bad = structuredClone(document);
  bad.world.clock[0].rest = "nap";
  assert.equal(parseRulesetDefinition(bad).ok, false, "a rest the ruleset does not have");
  const sleepless = structuredClone(document);
  sleepless.world.night[0].rest = "nap";
  assert.equal(parseRulesetDefinition(sleepless).ok, false, "a night the ruleset does not have");
  const parsed = parseRulesetDefinition(document);
  assert.ok(parsed.ok, parsed.ok ? "" : parsed.issues.join("; "));
  const { definition } = parsed;
  await createGameRulesetsStorage(db).put({
    rulesetId: "local/night-e",
    version: definition.version,
    sourceKind: "local",
    definition: JSON.stringify(document),
  });
  const kit = parseWorldKit(WORLD_STARTER_KITS.find((one) => one.id === "high_fantasy")!);
  assert.ok(kit.ok);
  const card = (name: string, race: string) => {
    const build = defaultRulesetSheetBuild(definition);
    return {
      name,
      rulesetSheet: { v: 1, build: { ...build, fields: { ...build.fields, race, level: 5, hp_max: 30 } } },
    };
  };
  const cards = [card("Mina", "Vampire"), card("Jon", "Human")];
  const chats = createChatsStorage(db);
  const chat = await chats.create({ name: "Night", mode: "game", characterIds: [] });
  const meta = async () => JSON.parse((await chats.getById(chat.id))!.metadata) as Record<string, any>;
  await chats.patchMetadata(chat.id, {
    gameRuleset: { id: "local/night-e", version: definition.version, packageId: null, options: {} },
    gameWorldKit: kit.kit,
    gameWorld: {
      seed: 5,
      generatorVersion: WORLD_GENERATOR_VERSION,
      grounding: "expand",
      brief: worldBriefSchema.parse({ briefVersion: 1, premise: "A quiet market.", places: [] }),
    },
    gameSetupConfig: { genre: "fantasy", partyCharacterIds: [] },
    gameCharacterCards: cards,
    gameTime: { day: 1, hour: 12, minute: 0 },
  });
  const game = (await loadGameWorld(db, chat.id, await meta()))!;
  const town = game.world.places.find((place) => place.rank !== undefined && worldPeopleOf(game, place.id) >= 1000)!;
  // After the fall (owner 2027-01-02): the same town in a post-apocalyptic setting holds far fewer people.
  {
    const fallen = { ...game, kit: { ...game.kit, family: "wasteland" } } as typeof game;
    const before = worldPeopleOf(game, town.id), after = worldPeopleOf(fallen, town.id);
    assert.ok(after > 0 && after <= before / 4, `a fallen town keeps a quarter of its people at most (${before} -> ${after})`);
  }
  const message = await chats.createMessage({
    chatId: chat.id,
    role: "assistant",
    content: `[place: name="${town.name}" size="town" result="ok"]`,
  });
  await createGameStateStorage(db).create({
    chatId: chat.id,
    messageId: message!.id,
    swipeIndex: 0,
    date: null,
    time: null,
    location: null,
    weather: null,
    temperature: null,
    presentCharacters: [],
    recentEvents: [],
    playerStats: null,
    personaStats: null,
  } as never);
  const pools = async (name: string) => {
    const row = await createGameStateStorage(db).getLatest(chat.id);
    const live = JSON.parse((row?.rulesetLive as string | null) ?? "{}");
    const build = cards.find((one) => one.name === name)!.rulesetSheet.build;
    const view = readRulesetLive(definition, build, live[name.toLowerCase()]);
    return Object.fromEntries(view.pools.map((pool) => [pool.key, pool.value]));
  };
  const at = (day: number, hour: number) => chats.patchMetadata(chat.id, { gameTime: { day, hour, minute: 0 } });
  const rules = rulesService.createGameWorldRules(db);
  const seenBy = async () => (await rules.view(chat.id)) as any;

  // Both are hurt; the sunset heals the one who rises, once.
  await changeGameRulesetSheets(db, chat.id, () => [
    { op: "damage", pool: "hp", amount: 12 },
    { op: "spend", pool: "hit_dice", amount: 4 },
  ]);
  const hurt = (await pools("Jon")).hp!;
  assert.equal((await pools("Mina")).hp, hurt);
  await rulesService.passGameWorldRules(db, chat.id); // the first look only sets the clock
  assert.equal((await pools("Mina")).hp, hurt);
  await at(1, 23);
  await rulesService.passGameWorldRules(db, chat.id);
  const whole = (await pools("Mina")).hp!;
  assert.ok(whole > hurt, "she rises");
  assert.equal((await pools("Jon")).hp, hurt, "he does not");
  assert.match((await meta()).gameActsPending.lines.join("\n"), /Mina: Rises/u);
  await changeGameRulesetSheets(db, chat.id, () => [{ op: "damage", pool: "hp", amount: 2 }]);
  await rulesService.passGameWorldRules(db, chat.id);
  assert.equal((await pools("Mina")).hp, whole - 2, "the same sunset is not played again");

  // The sun: only her, only by day, never the last of her.
  assert.deepEqual(await rulesService.gameUnderTheSun(db, chat.id, 60), [], "it is night");
  await at(2, 13);
  assert.equal((await rulesService.gameUnderTheSun(db, chat.id, 30)).length, 1);
  assert.equal((await pools("Mina")).hp, whole - 5);
  assert.deepEqual(await rulesService.gameUnderTheSun(db, chat.id, 3000), [], "a long journey finds shelter");
  await rulesService.gameUnderTheSun(db, chat.id, 300);
  await rulesService.gameUnderTheSun(db, chat.id, 300);
  assert.equal((await pools("Mina")).hp, 1);

  // A night's sleep mends him, and is no rest for her.
  assert.ok((await rulesService.gameNightSlept(db, chat.id)).every((line: string) => line.startsWith("Jon: ")));
  assert.ok((await pools("Jon")).hp! > hurt, "he slept");
  assert.equal((await pools("Mina")).hp, 1, "she did not");
  assert.match((await meta()).gameActsPending.lines.join("\n"), /Jon: A night's sleep/u);

  // Going out: refused by day and to him; it fills the pool, and a failure is seen in the town.
  const refusal = async (body: { way: string; who: string }) => ((await rules.feed(chat.id, body)) as any).body?.reason;
  assert.equal(await refusal({ way: "sure", who: "Mina" }), "daylight");
  await at(2, 23);
  assert.equal(await refusal({ way: "wild", who: "Mina" }), "notHere");
  assert.equal(await refusal({ way: "sure", who: "Jon" }), "notTheirs");
  await changeGameRulesetSheets(db, chat.id, () => [{ op: "spend", pool: "hit_dice", amount: 1 }]);
  const before = (await pools("Mina")).hit_dice!;
  const fed = (await rules.feed(chat.id, { way: "sure", who: "Mina" })) as any;
  assert.deepEqual([fed.success, fed.gained, fed.shown], [true, 1, false]);
  assert.equal((await pools("Mina")).hit_dice, before + 1);
  assert.equal((await meta()).gameTime.hour, 1, "two hours went by");
  assert.equal((await seenBy()).rules.secret.level, 0);
  assert.equal(await refusal({ way: "sure", who: "Mina" }), "full", "nobody goes out for what they have no room for");
  await changeGameRulesetSheets(db, chat.id, () => [{ op: "spend", pool: "hit_dice", amount: 1 }]);
  const caught = (await rules.feed(chat.id, { way: "never", who: "Mina" })) as any;
  assert.deepEqual([caught.success, caught.shown], [false, true]);
  const told = (await seenBy()).rules;
  assert.ok(told.secret.level >= 2, "somebody saw");
  assert.equal(told.secret.stage, "Rumors");
  assert.equal(told.court, undefined, "nobody knows of the court until they have met it");
  assert.deepEqual(
    told.feeding.ways.map((way: { id: string }) => way.id),
    ["sure", "never"],
  );

  // The court is the same on every visit, and what the story says of it is kept.
  const court = worldCourt(game, town.id, definition.world!.court!)!;
  assert.deepEqual(worldCourt(game, town.id, definition.world!.court!), court);
  assert.equal(new Set([court.ruler.name, ...court.offices.map((one) => one.name)]).size, 2);
  assert.ok(court.districts.length === 5 && ["Red", "Black"].includes(court.ruler.house!));
  const prompt = await rulesService.gameWorldRulesPrompt(db, chat.id, await meta());
  assert.ok(prompt.includes(`Prince ${court.ruler.name}`) && /Rumors/u.test(prompt), prompt);
  const said = applyWorldTags(
    `[world: court="presented" place="${town.name}" note="x"][world: boon="owed" who="${court.ruler.name}" kind="minor" note="a body"]`,
    game,
    readWorldLedger([]),
  );
  await chats.createMessage({ chatId: chat.id, role: "assistant", content: said });
  const now = worldPresent(game, readWorldLedger([said]));
  assert.equal(now.courts?.[town.id], "presented (x)");
  const met = (await seenBy()).rules;
  assert.deepEqual([met.court.ruler.name, met.court.standing], [court.ruler.name, "presented"]);
  assert.deepEqual([met.boons.length, met.boons[0].owed, met.boons[0].size], [1, true, "minor"]);

  // Somebody the story made Prince is the Prince; whoever serves one is not.
  const people = [
    { name: "Oren Vash", description: "The Prince's driver. He says little." },
    { name: "Ada Quill", description: "Answers to the Prince. A Sheriff of the Red house." },
    { name: "Prince Marcus Lantry", description: "Has ruled the city for a century." },
  ];
  const story = worldCourtAsTold(court, { people, houses: ["Red", "Black"] });
  assert.deepEqual([story.ruler.name, story.ruler.house], ["Marcus Lantry", undefined]);
  assert.equal(story.offices[0]!.name, court.offices[0]!.name, "somebody told of further on is not guessed at");
  const sheriff = worldCourtAsTold(court, {
    people: [{ name: "Ada Quill", role: "Sheriff", description: "Red to the bone." }],
    houses: ["Red", "Black"],
  });
  assert.deepEqual([sheriff.offices[0]!.name, sheriff.offices[0]!.house], ["Ada Quill", "Red"]);
  assert.equal(sheriff.ruler.name, court.ruler.name);
  assert.equal(
    story.districts.find((_, at) => court.districts[at]!.holder === court.ruler.name)?.holder,
    "Marcus Lantry",
  );
  // The setting's own words name the ruler too.
  assert.equal(
    worldCourtAsTold(court, { words: "Marcus Lantry took the throne in 1931. The Court of Prince Lantry fears him." })
      .ruler.name,
    "Marcus Lantry",
  );
  assert.equal(worldOfficeNamed("Prince", "The Prince of Chicago is unseen."), undefined);
  assert.equal(worldOfficeNamed("Sheriff", "Beware Sheriff Ada Quill’s hounds."), "Ada Quill");
  // What the hours did is added to what the same reply's commands did.
  assert.deepEqual(
    addClockToRulesetLive(
      { mina: { pools: { blood: 8, will: 5 } } },
      { mina: { pools: { blood: 6, will: 5 }, states: { mood: "low" } } },
      { mina: { pools: { blood: 7, will: 5 } }, jon: { pools: { will: 2 } } } as never,
    ),
    { mina: { pools: { blood: 5, will: 5 }, states: { mood: "low" } }, jon: { pools: { will: 2 } } },
  );
  const named = applyWorldTags(
    `[world: office="Sheriff" who="Ivo Brand" place="${town.name}"]`,
    game,
    readWorldLedger([]),
  );
  await chats.createMessage({ chatId: chat.id, role: "assistant", content: named });
  assert.equal((await seenBy()).rules.court.offices[0].name, "Ivo Brand", "an office passes by the story's word");

  // Woken a little before the almanac's sunset, the night has begun; and it begins once.
  const sun = () => ({ rise: 390, set: 1052 });
  assert.deepEqual(
    worldHoursPassed(500, 1051, sun).map((one) => one.at),
    ["noon", "sunset"],
  );
  assert.deepEqual(worldHoursPassed(1051, 1100, sun), []);

  // No gauge doubles a counter of the rules, and the setup is told who sits in the court.
  const shown = rulesetShownCounters(definition);
  assert.ok(rulesetShowsCounter(shown, "Quiet") && !rulesetShowsCounter(shown, "Threat clock"));
  const setup = worldRulesSetupText(definition.world, shown, court);
  assert.ok(setup.includes(`Prince ${court.ruler.name}`) && setup.includes("The Quiet"), setup);

  const spot = Array.from({ length: game.world.width * 4 }, (_, i) => ({
    x: i % game.world.width,
    y: Math.floor(i / game.world.width) * 7 + 3,
    place: town.name,
  })).find((at) => game.world.places.every((p) => Math.hypot(p.at.x - at.x, p.at.y - at.y) > worldPlaceReach(p) + 2))!;
  // Out in the country there are only animals, and the sheet comes back with the answer.
  await chats.patchMetadata(chat.id, { gameTime: { day: 9, hour: 22, minute: 0 }, gameWorldAt: spot });
  await rulesService.passGameWorldRules(db, chat.id);
  await changeGameRulesetSheets(db, chat.id, () => [{ op: "spend", pool: "hit_dice", amount: 1 }]);
  const wild = (await rules.feed(chat.id, { way: "wild", who: "Mina" })) as any;
  assert.ok(wild.line && wild.rulesetLive, JSON.stringify(wild).slice(0, 400));
  await at(10, 5);
  assert.equal(await refusal({ way: "wild", who: "Mina" }), "nearDawn");

  // As a new session begins, whoever the ruleset says gets back what it says.
  await changeGameRulesetSheets(db, chat.id, () => [{ op: "damage", pool: "hp", amount: 3 }]);
  const tired = [(await pools("Jon")).hp!, (await pools("Mina")).hp!];
  await rulesService.gameSessionBegun(db, chat.id);
  assert.deepEqual([(await pools("Jon")).hp! > tired[0]!, (await pools("Mina")).hp], [true, tired[1]]);
  assert.match((await meta()).gameActsPending.lines.join("\n"), /Jon: A new chapter/u);

  // A player who burns in daylight lives by night: they wake after sunset and their story opens in the dark.
  const { gameLivesByNight, nightOpening } = rulesService;
  const nightOnly = { ...(await meta()), gameCharacterCards: [card("Mina", "Vampire")] };
  assert.equal(await gameLivesByNight(nightOnly), true);
  assert.equal(await gameLivesByNight({ ...nightOnly, gameCharacterCards: [card("Jon", "Human")] }), false);
  assert.equal(nightOpening({ day: 1, hour: 15, minute: 0 }, true).hour, 21);
  assert.equal(nightOpening({ day: 1, hour: 23, minute: 30 }, true).hour, 23);
  assert.equal(nightOpening({ day: 1, hour: 15, minute: 0 }, false).hour, 15);
} finally {
  await closeDB();
  rmSync(dir, { recursive: true, force: true });
}
console.log("world rules: ok");
