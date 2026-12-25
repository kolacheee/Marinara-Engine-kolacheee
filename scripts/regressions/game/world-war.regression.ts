// Wars between the world's realms, and what a town's shelves cost in one: they start, move, end and are the same for
// the same replies; the party can help one side or stop one coming, and its home isn't taken without warning.
import assert from "node:assert/strict";
import {
  applyWorldTags,
  compileGameWorld,
  parseWorldKit,
  readWorldLedger,
  worldBriefSchema,
  worldCampSpot,
  worldCaravans,
  worldDearthTimes,
  worldNewsHere,
  worldPresent,
  worldTownDearth,
  worldWarHeard,
  worldWarLines,
  worldWarNow,
  worldWarTown,
  worldWarUnwanted,
  WORLD_DEARTHS,
  WORLD_GENERATOR_VERSION,
  WORLD_STARTER_KITS,
  type GameWorld,
} from "../../../packages/shared/src/index.js";
import { marketWithDearth } from "../../../packages/server/src/services/game/game-market.service.js";

function worldOf(id: string, seed: number, more: Record<string, unknown> = {}): GameWorld {
  const parsed = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.id === id)!);
  assert.ok(parsed.ok);
  const { kit } = parsed;
  const town = kit.layers.find((layer) => layer.settlements)!.id;
  const brief = worldBriefSchema.parse({
    briefVersion: 1,
    premise: "Two realms and a river.",
    places: [
      { name: "Aldmark", layer: kit.layers[0]!.id, tags: [] },
      { name: "Vess", layer: kit.layers[0]!.id, tags: [] },
      { name: "The Fens", layer: kit.layers[1]!.id, parent: "Aldmark", tags: [] },
      { name: "Low Vess", layer: kit.layers[1]!.id, parent: "Vess", tags: [] },
      { name: "Hollin", layer: town, parent: "The Fens", size: kit.sizes[2]!.id, tags: [], start: true },
      { name: "Karr", layer: town, parent: "Low Vess", size: kit.sizes[2]!.id, tags: [] },
    ],
    placeNames: [
      { culture: kit.cultures[0]!.id, names: ["Ashby", "Wending", "Calder", "Ravel", "Brennock", "Sallow"] },
    ],
    groups: [],
    peopleNames: [],
    events: [],
    ...more,
  });
  const input = { seed, generatorVersion: WORLD_GENERATOR_VERSION, grounding: "expand" as const, brief, kit };
  return { ...input, world: compileGameWorld(input) } as GameWorld;
}
const weeks = (count: number) => Array.from({ length: count }, () => '[world: days="7" result="ok"]');
const at = (game: GameWorld, replies: string[]) => worldPresent(game, readWorldLedger(replies));

// A year in a dozen fantasy worlds: wars come, are fought over towns and end; one at a time.
const OLD_WAR = [
  { yearsAgo: 30, kind: "conflict", text: "Aldmark and Vess went to war over the river.", places: ["Aldmark", "Vess"] },
];
const games = Array.from({ length: 12 }, (_, index) => worldOf("high_fantasy", index + 1, { events: OLD_WAR }));
let wars = 0;
let taken = 0;
const kinds = new Set<string>();
for (const game of games) {
  const home = game.world.startId;
  let siege = 0;
  for (let week = 0; week <= 52; week += 1) {
    const present = at(game, weeks(week));
    assert.ok((present.wars ?? []).filter((war) => war.state !== "over").length <= 1, "one war at a time");
    if (worldWarTown(game, present, home) === "siege") siege += 1;
    else {
      const lost = present.wars?.some((war) => war.taken.some((each) => each.placeId === home)) ?? false;
      assert.ok(!lost || siege === 0 || siege >= 4, "home falls only after weeks of siege");
      if (siege && !lost) siege = 0;
    }
    if (present.ruined.includes(home)) assert.fail("a war never burns the party's home");
    for (const place of game.world.places) {
      const dearth = place.rank === undefined ? undefined : worldTownDearth(game, present, place.id, present.day);
      if (dearth) kinds.add(dearth.kind);
    }
  }
  const year = at(game, weeks(52));
  assert.deepEqual(year.wars, at(game, weeks(52)).wars, "the same replies give the same war");
  wars += year.wars?.length ?? 0;
  taken += (year.wars ?? []).reduce((sum, war) => sum + war.taken.length, 0);
}
assert.ok(
  games.some((game) => at(game, weeks(52)).wars?.some((war) => war.mode === "lands" && war.sides.includes("Vess"))),
  "realms with an old war between them fight again, with armies",
);
assert.ok(wars >= 6, `wars happen (${wars})`);
assert.ok(taken >= 4, `towns are taken (${taken})`);
assert.deepEqual(
  WORLD_DEARTHS.filter((kind) => kind !== "water" && !kinds.has(kind)),
  [],
  "every kind of dearth comes up in a dozen years, but for water, which only the story runs short of",
);

// The first weeks: no surprises on the price list where there is no war.
{
  const calm = worldOf("modern_day", 3);
  const present = at(calm, []);
  assert.equal(worldTownDearth(calm, present, calm.world.startId, 1), undefined);
  assert.equal(worldWarHeard(calm, present, calm.world.startId), undefined);
}

// What the party does is answered and counts; a war still coming can be stopped.
{
  const found = games
    .flatMap((game) => Array.from({ length: 52 }, (_, week) => ({ game, week })))
    .find(({ game, week }) => worldWarNow(at(game, weeks(week)))?.front?.stage === "siege");
  assert.ok(found, "a siege somewhere");
  const { game, week } = found;
  const replies = weeks(week);
  const present = at(game, replies);
  const war = worldWarNow(present)!;
  const defends = war.sides[1 - war.front!.by]!;
  const told = applyWorldTags(
    `The grain went in by night. [world: war="${war.id}" side="${defends}" by="1" note="ran grain in"]`,
    game,
    readWorldLedger(replies),
  );
  assert.match(told, /result="ok/u);
  const after = at(game, [...replies, told]);
  assert.ok(worldWarNow(after)!.front!.help > war.front!.help, "the besieged are helped");
  assert.ok((after.standing[defends] ?? 0) > (present.standing[defends] ?? 0), "and remember it");
  assert.match(
    applyWorldTags(`[world: war="w99" side="${defends}" by="1"]`, game, readWorldLedger(replies)),
    /unknown-war/u,
  );
  // what the story tells of the siege is what the war does
  const town = game.world.places.find((place) => place.id === war.front!.placeId)!;
  const tell = (event: string) =>
    applyWorldTags(`[world: event="${event}" kind="conflict" place="${town.name}"]`, game, readWorldLedger(replies));
  const relieved = at(game, [...replies, tell(`A column relieved ${town.name}; the besiegers withdrew`)]);
  assert.ok(!worldWarNow(relieved)!.front && !relieved.held?.[town.id], "relieved in the story, relieved in the war");
  const stormed = tell(`The army stormed the gate and captured ${town.name}`);
  assert.equal(at(game, [...replies, stormed]).held?.[town.id], war.sides[war.front!.by]);
  const back = tell(`${town.name} has been retaken`);
  assert.equal(at(game, [...replies, stormed, back]).held?.[town.id], undefined);
  assert.ok(worldWarNow(at(game, [...replies, tell(`A bad night at ${town.name}`)]))!.front, "and nothing else is");
  // word of a siege in the party's own town needs no travel
  const heard = worldWarHeard(game, present, war.front!.placeId)!;
  assert.deepEqual(
    heard.fronts.map((front) => [front.placeId, front.siege]),
    [[war.front!.placeId, true]],
  );
  // and the town's food is dear, in the shops and in the story
  const dearth = worldTownDearth(game, present, war.front!.placeId, present.day)!;
  assert.equal(dearth.kind, "siege");
  assert.ok(worldDearthTimes(dearth, "Bread") > 2);
  assert.equal(worldDearthTimes(dearth, "Rope, 50 ft"), 1);
  const quoter = {
    quote: ({ item }: { item: string }) => ({ ok: true, name: item, owed: 10, price: "10 copper" }),
  } as unknown as Parameters<typeof marketWithDearth>[0];
  const asks = marketWithDearth(quoter, {
    times: (name) => worldDearthTimes(dearth, name),
    said: (worth) => `${worth} copper`,
  });
  const bread = asks.quote({ item: "Bread", count: 1 } as Parameters<typeof asks.quote>[0]);
  assert.ok(bread.ok && bread.owed === 25 && bread.price === "25 copper");

  const brewing = games
    .flatMap((each) => Array.from({ length: 52 }, (_, count) => ({ game: each, week: count })))
    .find((each) => worldWarNow(at(each.game, weeks(each.week)))?.state === "brewing");
  assert.ok(brewing, "a war brewing somewhere");
  const coming = worldWarNow(at(brewing.game, weeks(brewing.week)))!;
  const peace = applyWorldTags(
    `[world: war="${coming.id}" peace="yes" note="the betrothal is mended"]`,
    brewing.game,
    readWorldLedger(weeks(brewing.week)),
  );
  const still = at(brewing.game, [...weeks(brewing.week), peace]);
  assert.equal(still.wars?.find((each) => each.id === coming.id)?.state, "over", "the party stopped it");
}

// Traders go back and forth on the roads; some are robbed and their goods missed; what the party does about one counts.
{
  let robbed = 0;
  let raided = 0;
  let met: { game: GameWorld; week: number; id: string; to: string } | undefined;
  for (const game of games) {
    const year = at(game, weeks(52));
    robbed += year.news.filter((news) => /were robbed on the way/u.test(news.text)).length;
    raided += year.news.filter((news) => /Raiders came down/u.test(news.text)).length;
    assert.ok(Object.keys(year.caravans ?? {}).length < 60, "most traders arrive");
    for (let week = 0; week < 6; week += 1)
      for (const each of worldCaravans(game, at(game, weeks(week)), week * 7)) {
        assert.ok(each.at.x >= 0 && each.at.x < game.world.width && each.at.y >= 0 && each.at.y < game.world.height);
        met ??= { game, week, id: each.id, to: each.to };
      }
  }
  assert.ok(robbed > 0 && raided > 0, `roads are not always safe (${robbed}, ${raided})`);
  assert.ok(met, "traders are on the road");
  const { game, week, id, to } = met;
  const replies = weeks(week);
  const ledger = readWorldLedger(replies);
  const told = applyWorldTags(`[world: caravan="${id}" end="lost" note="the party took it all"]`, game, ledger);
  assert.match(told, /result="ok"/u);
  const after = at(game, [...replies, told]);
  assert.equal(after.short?.[to]?.kind, "carts");
  assert.ok(!worldCaravans(game, after, week * 7).some((each) => each.id === id), "gone from the road");
  assert.match(applyWorldTags(`[world: caravan="c99-1" end="safe"]`, game, ledger), /unknown-caravan/u);
  const start = game.world.places.find((place) => place.id === game.world.startId)!;
  assert.ok(worldCampSpot(game, start), "an army finds ground to camp on");
}

// Hours add up: the world keeps up with the game's clock, and never runs ahead of what it was told.
{
  const [game] = games;
  const read = (tags: string[]) => at(game!, tags).day;
  assert.equal(read(['[world: hours="9" result="ok"]', '[world: clock="1" result="ok"]']), 1);
  assert.equal(read(['[world: days="3" result="ok"]', '[world: clock="2" result="ok"]']), 3);
  assert.match(applyWorldTags('[world: clock="soon"]', game!, []), /unreadable/u);
}

// War fits the setting (the owner, 2026-12-25): none without a quarrel, none where the brief wants none, factions where
// the setting is about them, and a hidden one is told to nobody who doesn't know of it.
{
  const year = (game: GameWorld) => at(game, weeks(52));
  const seeds = [1, 2, 3, 4, 5, 6, 7, 8];
  const violent = /war|army|besieg|robbed|Raiders|Tension/u;
  for (const seed of seeds) {
    assert.equal(year(worldOf("modern_day", seed)).wars?.length ?? 0, 0, "an ordinary city stays at peace");
    const cosy = year(worldOf("high_fantasy", seed, { events: OLD_WAR, war: { chance: "never" } }));
    assert.equal(cosy.wars?.length ?? 0, 0, "a cosy world has no war, whatever is in its past");
    assert.deepEqual(
      cosy.news.filter((news) => news.kind === "conflict" && violent.test(news.text)),
      [],
    );
  }
  const quarrel = (rivals: string[], kinds: [string, string]) => ({
    groups: [
      { name: "Blackwell", kind: kinds[0], seat: "Hollin", rivals },
      { name: "Redfern", kind: kinds[1], seat: "Karr" },
    ],
  });
  const count = (id: string, more: Record<string, unknown>) =>
    seeds.reduce((sum, seed) => sum + (year(worldOf(id, seed, more)).wars?.length ?? 0), 0);
  assert.equal(count("the_1920s", quarrel(["Redfern"], ["department_store", "newspaper"])), 0, "shops don't go to war");
  assert.ok(count("the_1920s", quarrel(["Redfern"], ["crime_family", "crime_family"])) > 0, "crime families do");

  const night = worldOf("modern_supernatural", 4, {
    peoples: [
      { name: "The Vampires", kind: "the undead", rivals: ["The Werewolves"] },
      { name: "The Werewolves", kind: "shapeshifters" },
    ],
    war: { chance: "open", sides: ["The Vampires", "The Werewolves"], over: "the old hunting grounds." },
  });
  const spring = at(night, weeks(8));
  const war = worldWarNow(spring) ?? spring.wars![0]!;
  assert.deepEqual(
    [war.mode, war.sides, war.cause],
    ["hidden", ["The Vampires", "The Werewolves"], "the old hunting grounds"],
  );
  assert.ok(war.front || war.taken.length || war.fought.length, "they fight over ground that was nobody's");
  assert.equal(worldWarHeard(night, spring, night.world.startId), undefined, "ordinary people know nothing");
  const heard = (present: typeof spring) =>
    worldNewsHere(night, present, night.world.startId, 50).some(({ news }) => news.text.includes("Vampires"));
  assert.ok(!heard(spring));
  assert.match(worldWarLines(night, at(night, weeks(1)), night.world.startId).join(" "), /known="yes"/u);
  const told = applyWorldTags(`[world: war="w1" known="yes"]`, night, readWorldLedger(weeks(1)));
  assert.match(told, /result="ok"/u);
  const knows = at(night, [...weeks(1), told]);
  assert.ok(worldWarHeard(night, knows, night.world.startId) && heard(knows), "the party that found out reads of it");
  for (const place of night.world.places)
    assert.ok(
      !["siege", "threatened", "wartime"].includes(worldTownDearth(night, spring, place.id, spring.day)?.kind ?? ""),
    );

  const realms = worldOf("high_fantasy", 5, {
    war: { chance: "coming", sides: ["Vess", "Aldmark"], over: "the river" },
  });
  assert.equal(worldWarNow(at(realms, []))?.state, "brewing");
  assert.equal(worldBriefSchema.parse({ briefVersion: 1, premise: "x", war: { chance: "maybe" } }).war, undefined);
  assert.ok(worldWarUnwanted("A slice-of-life story in Lisbon") && worldWarUnwanted("cozy, no war please"));
  assert.ok(!worldWarUnwanted("A cosy tavern in a city at war") && !worldWarUnwanted("Grim fantasy"));
}
