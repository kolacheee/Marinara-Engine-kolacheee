// An Earth map has the real past of its cities (earth-past.ts): what befell them before the story's year and never
// after, read narrowly enough that a ball club or another town of the name is not mistaken for it, felt by the town
// and its people, told in the Journal and in the town, and never listed over the whole world for the Game Master.
import assert from "node:assert/strict";
import {
  checkWorldBrief,
  compileWorld,
  parseWorldKit,
  readWorldSnapshot,
  sampleWorldEarth,
  WORLD_STARTER_KITS,
  worldBriefSchema,
  worldEarthPast,
  worldHistory,
  worldJournal,
  worldNewcomer,
  worldOverviewPromptText,
  worldPresent,
  worldSnapshot,
  worldTownChronicle,
  type GameWorld,
} from "../../../packages/shared/src/index.js";
import { loadWorldEarthData } from "../../../packages/server/src/services/game/earth-data.js";

async function main() {
  const data = await loadWorldEarthData();
  const kitOf = (id: string) => {
    const parsed = parseWorldKit(WORLD_STARTER_KITS.find((each) => each.id === id)!);
    assert.ok(parsed.ok);
    return parsed.kit;
  };
  const gameOf = (kitId: string, lon: number, lat: number, year: number, events: object[] = []): GameWorld => {
    const kit = { ...kitOf(kitId), scale: "realm" as const };
    const earth = sampleWorldEarth(data, { lon, lat, scale: "realm", year });
    const checked = checkWorldBrief(
      kit,
      worldBriefSchema.parse({ briefVersion: 1, premise: "A quiet life among old streets.", earth, events }),
    );
    assert.ok(checked.ok, JSON.stringify(checked).slice(0, 400));
    const inputs = { seed: 5, kit, brief: checked.brief };
    return { ...inputs, grounding: "expand", world: compileWorld(inputs) } as GameWorld;
  };

  // Poland in 1950: its war is remembered, nothing after the year is known.
  const poland = gameOf("modern_day", 20, 51.5, 1950);
  const past = poland.brief.earth!.past!;
  const of = (city: string) => past.filter((event) => event.city === city);
  assert.ok(
    past.every((event) => event.yearsAgo > 0 && event.yearsAgo <= 120),
    "only the years before",
  );
  assert.ok(of("Warsaw").some((event) => /from the Russian Empire to the Second Polish Republic/.test(event.text)));
  assert.ok(of("Warsaw").some((event) => event.kind === "conflict"));
  assert.ok(!past.some((event) => /Soviet Socialist/.test(event.text) && event.city === "Prague"));
  assert.ok(
    of("Wroclaw").some((event) => event.kind === "fortunes" && event.grew! < 1),
    "a city that lost its people",
  );

  const history = worldHistory(poland);
  const warsaw = poland.world.places.find((place) => place.name === "Warsaw")!;
  assert.ok(history.events.length && history.events.every((event) => event.real));
  assert.ok(history.events.some((event) => event.places.includes(warsaw.id)));
  assert.deepEqual(history.lost, []);
  assert.ok(!worldOverviewPromptText(poland).includes("- The past:"), "not listed over the whole world");
  assert.ok(worldJournal(poland, worldPresent(poland, []), { name: "Warsaw" }).past.length, "but in the Journal");

  const kept = readWorldSnapshot(JSON.parse(JSON.stringify(worldSnapshot(poland))));
  assert.ok(kept.ok, kept.ok ? "" : kept.issues.slice(0, 5).join("; "));

  // The setting's own events stay, beside the real ones.
  const told = gameOf("modern_day", 20, 51.5, 1950, [
    { yearsAgo: 4, kind: "fortunes", text: "The old mill closed its doors." },
  ]);
  assert.ok(worldHistory(told).events.some((event) => event.fixed && /old mill/.test(event.text)));
  assert.match(worldOverviewPromptText(told), /old mill/);

  // A war still felt leaves its traces, but the counted people are not taken away a second time.
  const constantinople = gameOf("high_fantasy", 29, 41, 1460);
  const city = constantinople.world.places.find((place) => place.name === "Constantinople")!;
  const chronicle = worldTownChronicle(constantinople, city.id)!;
  assert.ok(chronicle.memorial && chronicle.woes.some((woe) => /Ottoman forces capture/.test(woe.text)));
  assert.ok(chronicle.lost > 0 && chronicle.lost < 0.05, String(chronicle.lost));

  // A boom town is full of people from elsewhere.
  const lakes = gameOf("the_1920s", -85, 42, 1925);
  const detroit = lakes.world.places.find((place) => place.name === "Detroit")!;
  const cameTo = (game: GameWorld) => {
    let at = 0;
    const random = () => (at = (at * 16807 + 11) % 2147483647) / 2147483647;
    return Array.from({ length: 600 }, () => worldNewcomer(game, detroit, [], random)).filter((each) => each?.origin)
      .length;
  };
  const calm = structuredClone(lakes);
  delete calm.brief.earth!.past;
  assert.ok(cameTo(lakes) > cameTo(calm) * 1.2, `${cameTo(lakes)} against ${cameTo(calm)}`);

  // The news is read narrowly: a club, a treaty, a theatre or another town of the name is not the city's past.
  const paris = data.features.cities.find((each) => each.name === "Paris" && each.country === "France")!;
  const read = (name: string) =>
    worldEarthPast({ ...data, news: { "1890": [[1, 1, name]] } }, [paris], 1900).filter(
      (event) => event.yearsAgo === 10,
    ).length;
  assert.equal(read("Siege of Paris"), 1);
  assert.equal(read("The Great Fire of Paris burns for three days"), 1);
  for (const other of [
    "Treaty of Paris ends the war",
    "A fire destroys a theatre in Paris",
    "Siege of Paris, Texas",
    "The capture of New Paris",
  ])
    assert.equal(read(other), 0, other);
  console.log("world-earth-past regression passed");
}
await main();
