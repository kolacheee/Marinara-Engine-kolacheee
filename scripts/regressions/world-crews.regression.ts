/**
 * Survivor groups after the fall (the owner, 2027-01-02).
 *
 *   - Every settlement of a post-apocalyptic world is held by groups: at most six in a city, three in a town, two in a
 *     village; none in a world that didn't fall.
 *   - Sizes: bands of 5-20 are the most, groups of 20-80 common, large groups of 80-300 rare (never more than one to a
 *     city, none in towns or villages); a large group holds more streets than any band.
 *   - The groups of a settlement together are fewer than the people who live there.
 *   - Names of groups and of their people are unique in the world; a group has a leader and named members.
 *   - The same world gives the same groups, and the world's state holds them from the first day of play.
 */
import assert from "node:assert/strict";

import {
  WORLD_CREW_CAP,
  applyWorldTags,
  WORLD_STARTER_KITS,
  checkWorldBrief,
  compileGameWorld,
  parseWorldKit,
  readWorldLedger,
  worldCrewPlaceKind,
  worldCrewTier,
  worldCrewsAt,
  worldCrewBandLine,
  worldCrewBands,
  worldCrewsAtStart,
  worldPeopleOf,
  worldPresent,
  worldWhereYouAreText,
  type GameWorld,
  type WorldBrief,
} from "../../packages/shared/src/index.js";

function game(id: string, seed: number, groups: unknown[] = [], places?: unknown[]): GameWorld {
  const input = WORLD_STARTER_KITS.find((each) => each.id === id)!;
  const parsed = parseWorldKit(input);
  assert.ok(parsed.ok);
  const kit = parsed.kit;
  const layer = kit.layers.find((each) => each.settlements)!.id;
  const checked = checkWorldBrief(kit, {
    briefVersion: 1,
    premise: "x",
    places: places ?? ["Ashby", "Wending", "Calder"].map((name) => ({ name, layer, tags: [] })),
    groups,
    placeNames: [{ culture: kit.cultures[0]!.id, names: ["Ashby", "Wending", "Calder", "Ravel", "Brennock", "Sallow", "Dunmere", "Orrin", "Tamsk", "Vell"] }],
  });
  assert.ok(checked.ok);
  const inputs = { kit, seed, grounding: "expand" as const, brief: checked.brief, generatorVersion: 9 };
  return { ...inputs, world: compileGameWorld(inputs) } as GameWorld;
}

const tiers = { band: 0, group: 0, large: 0 };
let cities = 0;
for (const id of ["zombie_outbreak", "nuclear_winter", "drowned_world"]) {
  for (const seed of [101, 4242, 777, 9001, 31337]) {
    const what = `${id}/${seed}`;
    const world = game(id, seed);
    const crews = worldCrewsAtStart(world);
    assert.deepEqual(worldCrewsAtStart(game(id, seed)), crews, `${what}: the same groups every time`);
    const settlements = world.world.places.filter((place) => place.rank !== undefined && !place.abandoned);
    assert.ok(crews.length >= settlements.length, `${what}: every settlement has a group`);
    const names = new Set<string>(), people = new Set<string>();
    for (const crew of crews) {
      assert.ok(!names.has(crew.name), `${what}: ${crew.name} is named once`);
      names.add(crew.name);
      for (const person of [crew.leader, ...crew.members]) {
        assert.ok(person && !people.has(person), `${what}: ${person} belongs to one group`);
        people.add(person);
      }
      assert.ok(crew.members.length >= 1 && crew.members.length <= 4, `${what}: ${crew.name} has named members`);
      assert.ok(crew.size >= 5 && crew.size <= 300, `${what}: ${crew.name} is ${crew.size}`);
      assert.ok(crew.supplies >= 0 && crew.supplies <= 100 && crew.turf >= 1);
      tiers[worldCrewTier(crew.size)]++;
    }
    for (const place of settlements) {
      const here = worldCrewsAt(crews, place.id);
      const kind = worldCrewPlaceKind(world, place);
      if (kind === "city") cities++;
      assert.ok(here.length >= 1 && here.length <= WORLD_CREW_CAP[kind], `${what}: ${place.name} (${kind}) has ${here.length} groups`);
      const large = here.filter((crew) => worldCrewTier(crew.size) === "large");
      assert.ok(large.length <= (kind === "city" ? 1 : 0), `${what}: ${place.name} has ${large.length} large groups`);
      for (const big of large)
        for (const other of here.filter((crew) => worldCrewTier(crew.size) === "band"))
          assert.ok(big.turf > other.turf, `${what}: ${big.name} holds more streets than ${other.name}`);
      const held = here.reduce((sum, crew) => sum + crew.size, 0);
      assert.ok(held <= Math.max(5 * here.length, worldPeopleOf(world, place.id)), `${what}: ${place.name} groups hold ${held} of ${worldPeopleOf(world, place.id)}`);
    }
    // The world's state holds them from the first day.
    assert.deepEqual(worldPresent(world, readWorldLedger([])).crews, crews, `${what}: the state starts with the groups`);
  }
}
assert.ok(tiers.band > tiers.group, `bands are the most (${JSON.stringify(tiers)})`);
assert.ok(tiers.large >= 1 && tiers.large <= Math.max(1, cities * 0.35), `large groups are rare (${tiers.large} in ${cities} cities)`);
console.log(`groups by size ${JSON.stringify(tiers)} over ${cities} cities`);

// A world that didn't fall has none.
for (const id of ["high_fantasy", "modern_day", "cyberpunk"]) {
  const world = game(id, 101);
  assert.deepEqual(worldCrewsAtStart(world), [], `${id}: no survivor groups`);
  assert.equal(worldPresent(world, readWorldLedger([])).crews, undefined, `${id}: the state has none`);
}
console.log("world-crews: ok");

// ── The weekly step (Build 2) ──
//   - Over two years groups raid, fight, take each other over, break up (their people joining others, going it alone or
//     leaving for the next town), split, merge, pay for protection, come in from outside and lose their leaders.
//   - About one notable thing a settlement a month, never more than the caps allow, and nothing decisive where the party is.
//   - The same replies give the same groups.
const SIGNS: Record<string, RegExp> = {
  raid: /raided|beat off a raid/,
  clash: /fought in the streets|overran/,
  breakup: /went off on their own|left for|broke up|are no more/,
  split: /walked out of/,
  merge: /joined .+ in /,
  tribute: /pay .+ a share/,
  newcomers: /came to .+ from outside/,
  leader: /leads them now/,
  catastrophe: /horde|killing cold|storm tide|Fire gutted/,
};
const seen = new Set<string>();
let notable = 0, monthsTimesPlaces = 0, cityNotable = 0, cityMonths = 0;
let takenSeen = 0, emptySeen = 0;
for (const id of ["zombie_outbreak", "nuclear_winter", "drowned_world"]) {
  for (const seed of [101, 4242, 777]) {
    const what = `${id}/${seed}`;
    const world = game(id, seed);
    // The party waits out the two years in the smallest settlement, so the cities go about their own business.
    const settled = world.world.places.filter((place) => place.rank !== undefined && !place.abandoned);
    const home = [...settled].sort((a, b) => a.rank! - b.rank!)[0]!;
    const ledger = [{ at: home.name }, ...Array.from({ length: 26 }, () => ({ days: "28" }))] as unknown as Parameters<typeof worldPresent>[1];
    const present = worldPresent(world, ledger);
    assert.deepEqual(worldPresent(game(id, seed), ledger).crews, present.crews, `${what}: the same groups every time`);
    const crews = present.crews!;
    const news = present.news.filter((line) => Object.values(SIGNS).some((sign) => sign.test(line.text)));
    for (const [name, sign] of Object.entries(SIGNS)) if (news.some((line) => sign.test(line.text))) seen.add(name);
    const places = new Set(worldCrewsAtStart(world).map((crew) => crew.placeId));
    notable += news.filter((line) => !/ share of what they find|are no more/.test(line.text)).length;   // a takeover and the scattering after it are one thing
    monthsTimesPlaces += places.size * 24;
    for (const place of world.world.places.filter((each) => places.has(each.id) && worldCrewPlaceKind(world, each) === "city")) {
      cityMonths += 24;
      cityNotable += news.filter((line) => line.placeId === place.id && !/ share of what they find|are no more/.test(line.text)).length;
    }
    // Caps, sizes, names.
    const names = new Set<string>(), people = new Map<string, string>();
    for (const crew of crews) {
      assert.ok(!names.has(crew.name), `${what}: ${crew.name} is one group`);
      names.add(crew.name);
      assert.ok(crew.size >= 1 && crew.supplies >= 0 && crew.supplies <= 100 && crew.turf >= 0, `${what}: ${crew.name} ${JSON.stringify(crew)}`);
      for (const person of [crew.leader, ...crew.members]) {
        assert.ok(!people.has(person), `${what}: ${person} is in ${people.get(person)} and ${crew.name}`);
        people.set(person, crew.name);
      }
    }
    for (const place of world.world.places.filter((each) => each.rank !== undefined && !each.abandoned)) {
      const here = worldCrewsAt(crews, place.id);
      assert.ok(here.length <= WORLD_CREW_CAP[worldCrewPlaceKind(world, place)], `${what}: ${place.name} holds ${here.length} groups`);
      // One group to a hold: walls taken by force are the winner's, walls left empty are nobody's.
      const held = here.flatMap((crew) => [crew.hold, ...(crew.taken ?? [])]).filter(Boolean);
      assert.equal(new Set(held).size, held.length, `${what}: ${place.name} has two groups in one hold (${held.join(", ")})`);
      for (const hold of present.crewEmpty?.[place.id] ?? []) assert.ok(!held.includes(hold), `${what}: ${hold} in ${place.name} is empty and held`);
      takenSeen += here.filter((crew) => crew.taken?.length).length;
      emptySeen += (present.crewEmpty?.[place.id] ?? []).length;
    }
    // Nothing decisive where the party is.
    const at = home;
    const decisive = /raided|fought in the streets|overran|broke up|walked out of|joined .+ in |leads them now|pay .+ a share|horde|killing cold|storm tide|Fire gutted/;
    for (const line of present.news.filter((each) => each.placeId === at?.id)) assert.ok(!decisive.test(line.text), `${what}: "${line.text}" happened where the party is`);
    // A group that left for another town went on as the same people: its leader leads a group there unless dead since.
    for (const line of present.news) {
      const moved = line.text.match(/left for (.+?) under (.+?), as (the .+?)(?:,|\.)/);
      if (!moved) continue;
      const there = crews.find((crew) => crew.name === moved[3] && crew.since === line.day);   // the same group, not a later one of that name
      if (there) assert.ok([there.leader, ...there.members].includes(moved[2]!) || !crews.some((crew) => crew.leader === moved[2] || crew.members.includes(moved[2]!)), `${what}: ${moved[2]} went with ${moved[3]}`);
    }
  }
}
console.log(`holds: ${takenSeen} groups holding taken walls, ${emptySeen} empty walls`);
assert.ok(takenSeen > 0 && emptySeen > 0, "takeovers leave walls to the winner, and broken groups leave walls empty");
const rate = notable / monthsTimesPlaces;
console.log(`weekly step: ${[...seen].join(", ")}; ${rate.toFixed(2)} notable a settlement a month`);
assert.ok(seen.size >= 7, `the groups live: ${[...seen].join(", ")}`);
const cityRate = cityNotable / Math.max(1, cityMonths);
console.log(`cities: ${cityRate.toFixed(2)} a month over ${cityMonths} city-months`);
assert.ok(cityRate >= 0.5 && cityRate <= 1.6, `about one notable thing a city a month (${cityRate.toFixed(2)})`);
assert.ok(rate > 0.1 && rate < cityRate, `towns and villages see less (${rate.toFixed(2)})`);
// A world that didn't fall hears nothing of groups.
{
  const world = game("modern_day", 101);
  const present = worldPresent(world, Array.from({ length: 13 }, () => ({ days: "28" })) as unknown as Parameters<typeof worldPresent>[1]);
  assert.equal(present.crews, undefined);
  assert.ok(!present.news.some((line) => Object.values(SIGNS).some((sign) => sign.test(line.text))), "modern_day: no survivor news");
}
console.log("world-crews weekly step: ok");

// ── What the Game Master is told (Build 3) ──
//   - Where the party is, the Game Master hears each group there: its size, hold, temper, leader and named members, and how
//     the groups stand with each other; none of it in a world that didn't fall.
{
  const world = game("zombie_outbreak", 4242);
  const present = worldPresent(world, Array.from({ length: 12 }, () => ({ days: "28" })) as unknown as Parameters<typeof worldPresent>[1]);
  let toldTies = false, toldTaken = false, toldEmpty = false;
  for (const place of world.world.places.filter((each) => each.rank !== undefined && !each.abandoned)) {
    const text = worldWhereYouAreText(world, { place, present });
    const here = worldCrewsAt(present.crews, place.id);
    if (!here.length) continue;
    assert.ok(text.includes("Survivor groups hold it"), `${place.name}: the groups are told`);
    for (const crew of here) {
      assert.ok(text.includes(`${crew.name}: `) && text.includes(`led by ${crew.leader}`), `${place.name}: ${crew.name} and its leader are told`);
      for (const member of crew.members) assert.ok(text.includes(member), `${place.name}: ${member} is told`);
    }
    if (/Between them: /.test(text)) toldTies = true;
    for (const crew of here) for (const hold of crew.taken ?? []) { assert.ok(text.includes(hold), `${place.name}: ${hold}, taken by ${crew.name}, is told`); toldTaken = true; }
    for (const hold of present.crewEmpty?.[place.id] ?? []) { assert.ok(text.includes(hold) && text.includes("empty"), `${place.name}: empty ${hold} is told`); toldEmpty = true; }
  }
  assert.ok(toldTies, "feuds, trade and protection are told somewhere");
  console.log(`brief: taken told ${toldTaken}, empty told ${toldEmpty}`);
  const calm = game("modern_day", 4242);
  const town = calm.world.places.find((each) => each.rank !== undefined)!;
  assert.ok(!worldWhereYouAreText(calm, { place: town, present: worldPresent(calm, []) }).includes("Survivor groups"), "modern_day: no groups told");
}
console.log("world-crews brief: ok");

// ── The setting's own groups (the owner 2027-01-02: groups come from the game's setup and the player's lore) ──
//   - A lore that names survivor groups, their leaders and notable members gets exactly those groups in their city, with
//     their leader, members, size, base and temper; the world draws the rest of the city's groups and people beside them.
//   - Allies and rivals start the groups' ties; raiders by kind or note are raiders.
{
  const input = WORLD_STARTER_KITS.find((each) => each.id === "zombie_outbreak")!;
  const parsed = parseWorldKit(input);
  assert.ok(parsed.ok);
  const kit = parsed.kit;
  const layer = kit.layers.find((each) => each.settlements)!.id;
  const big = kit.sizes[kit.sizes.length - 1]!.id;
  const kindOf = (want: string) => kit.groupKinds.find((kind) => kind.label === want || kind.id.includes(want))?.id ?? kit.groupKinds[0]!.id;
  const groups: WorldBrief["groups"] = [
    { name: "Haven", kind: kindOf("survivor"), seat: "Seattle", note: "an established community walled in at the university; not outwardly hostile to outsiders", leader: "CPT Andrés Hartley", members: ["Dr. Hong", "SN Ortiz", "Daniela Lopes", "Kenji Arima"], size: 25, base: "The Quad", allies: [], rivals: ["SERPENTES"] },
    { name: "Vanguard", kind: kindOf("militia"), seat: "Seattle", note: "cordial with outside groups, likes to barter and trade", leader: "MSGT Bradley", members: ["Dr. Laska", "Sgt. Durant", "Jay Graves", "1Lt Jacobsen"], size: 12, base: "the West Precinct", allies: [], rivals: [] },
    { name: "SERPENTES", kind: kindOf("raiders"), seat: "Seattle", note: "they kill and pillage freely", leader: "Marcus \"Cobra\" Ranta", members: ["Python", "Viper", "Boa"], base: "the Snake Pit", allies: [], rivals: ["Haven"] },
  ];
  const world = game("zombie_outbreak", 2027, groups, [
    { name: "Seattle", layer, size: big, tags: [] },
    { name: "Tacoma", layer, tags: [] },
    { name: "Bellevue", layer, tags: [] },
  ]);
  const crews = worldCrewsAtStart(world);
  const seattle = world.world.places.find((place) => place.name === "Seattle")!;
  const here = worldCrewsAt(crews, seattle.id);
  for (const told of groups) {
    const crew = here.find((each) => each.name === told.name);
    assert.ok(crew, `${told.name} holds out in Seattle`);
    assert.equal(crew.leader, told.leader, `${told.name} is led by ${told.leader}`);
    for (const member of told.members ?? []) assert.ok(crew.members.includes(member), `${member} is with ${told.name}`);
    assert.equal(crew.hold, told.base, `${told.name} holds ${told.base}`);
    if (told.size) assert.equal(crew.size, told.size, `${told.name} has ${told.size} people`);
  }
  assert.equal(here.find((each) => each.name === "SERPENTES")!.temper, "raiders", "SERPENTES raid");
  assert.equal(here.find((each) => each.name === "Vanguard")!.temper, "friendly", "Vanguard trade");
  assert.equal(here.find((each) => each.name === "Haven")!.temper, "wary", "\"not outwardly hostile\" is not hostile");
  assert.ok(here.length > groups.length && here.length <= WORLD_CREW_CAP.city, `the world fills in Seattle's other groups (${here.length})`);
  const drawn = here.filter((each) => !each.told);
  assert.ok(drawn.every((crew) => !groups.some((told) => told.name === crew.name)), "drawn groups never take a told group's name");
  const everyone = crews.flatMap((crew) => [crew.leader, ...crew.members]);
  assert.equal(new Set(everyone).size, everyone.length, "nobody is drawn with a told person's name");
  const present = worldPresent(world, []);
  const haven = present.crews!.find((crew) => crew.name === "Haven")!, snakes = present.crews!.find((crew) => crew.name === "SERPENTES")!;
  assert.ok((present.crewTies?.[haven.id < snakes.id ? `${haven.id}|${snakes.id}` : `${snakes.id}|${haven.id}`] ?? 0) < 0, "Haven and SERPENTES start as rivals");
  const text = worldWhereYouAreText(world, { place: seattle, present });
  assert.ok(text.includes("Haven: ") && text.includes("led by CPT Andrés Hartley") && text.includes("holding The Quad"), "the story is told Haven as the lore has it");
  console.log(`lore groups: ${here.map((crew) => `${crew.name} (${crew.size}, ${crew.temper})`).join(", ")}`);
  // A base that is itself a settlement wins over the seat: a lore reader gave SERPENTES the wider zone as their seat and read
  // "the Snake Pit" as a settlement of its own (the owner's ZA Seattle lore, 2027-01-02). Here: seated in Seattle, based in Bellevue.
  {
    const moved = game("zombie_outbreak", 2027, groups.map((each) => (each.name === "SERPENTES" ? { ...each, base: "Bellevue" } : each)), [
      { name: "Seattle", layer, size: big, tags: [] },
      { name: "Tacoma", layer, tags: [] },
      { name: "Bellevue", layer, tags: [] },
    ]);
    const bellevue = moved.world.places.find((place) => place.name === "Bellevue")!;
    assert.ok(worldCrewsAt(worldCrewsAtStart(moved), bellevue.id).some((crew) => crew.name === "SERPENTES"), "SERPENTES hold out in their base, not their seat");
  }
  // Three years on, off-screen (the party far away in Tacoma): the setting's groups are still there, under the leaders it
  // names; the living world takes their people, never them (the owner, 2027-01-02).
  const later = worldPresent(world, [{ at: "Tacoma" }, ...Array.from({ length: 39 }, () => ({ days: "28" }))] as unknown as Parameters<typeof worldPresent>[1]);
  for (const told of groups) {
    const crew = later.crews!.find((each) => each.name === told.name);
    assert.ok(crew, `${told.name} still holds out after three years`);
    assert.equal(crew.leader, told.leader, `${told.name} is still led by ${told.leader}`);
  }
}
console.log("world-crews lore: ok");

// ── Bands on the roads (Build 6) ──
//   - People leaving a broken group for the next town, and newcomers along the road, are on the road between the two for
//     the days the trip takes, at a spot between them, and the Game Master beside them is told who they are.
{
  let seenBands = 0, told = false;
  for (const seed of [101, 4242, 777]) {
    const world = game("zombie_outbreak", seed);
    for (let months = 3; months <= 18; months += 3) {
      const present = worldPresent(world, Array.from({ length: months }, () => ({ days: "28" })) as unknown as Parameters<typeof worldPresent>[1]);
      for (const band of present.crewRoads ?? []) {
        assert.ok(band.due > band.left && band.from !== band.to, `${seed}: a band goes somewhere (${JSON.stringify(band)})`);
        const on = worldCrewBands(world, present, band.left + (band.due - band.left) / 2);
        const here = on.find((each) => each.id === band.id);
        assert.ok(here, `${seed}: ${band.name} is on the road halfway`);
        const [a, b] = [band.from, band.to].map((id) => world.world.places.find((place) => place.id === id)!.at);
        const span = Math.hypot(a!.x - b!.x, a!.y - b!.y);
        assert.ok(Math.hypot(here.at.x - a!.x, here.at.y - a!.y) <= span * 1.6 + 2, `${seed}: ${band.name} is between its towns`);
        assert.ok(!worldCrewBands(world, present, band.due + 0.5).some((each) => each.id === band.id), `${seed}: ${band.name} has come in`);
        const line = worldCrewBandLine(world, band, band.left);
        assert.ok(line.includes(band.leader) && line.includes(`about ${band.size}`), `${seed}: the band is told`);
        told = true;
        seenBands++;
      }
    }
  }
  console.log(`bands on the road: ${seenBands}`);
  assert.ok(seenBands > 0 && told, "bands travel the roads");
}
console.log("world-crews roads: ok");

// ── The party's effect (Build 7) ──
//   - The story records what the party did for a group or against it; its standing moves, the brief says who would take the
//     party in and who would turn it away, the party's help counts in the group's fights, and each group has work to offer.
{
  const world = game("zombie_outbreak", 4242);
  const present0 = worldPresent(world, []);
  const place = world.world.places.find((each) => worldCrewsAt(present0.crews, each.id).length >= 2)!;
  const [a, b] = worldCrewsAt(present0.crews, place.id);
  const tagged = applyWorldTags(`We fought off the dead at their gate. [world: crew="${a!.name.replace(/^the /, "")}" stood="with" note="held the gate"] [world: crew="${b!.name}" stood="against"] [world: crew="the Nobodies" stood="with"] [world: crew="${a!.name}" stood="maybe"]`, world, []);
  const results = [...tagged.matchAll(/result="(\w+)"(?: reason="([\w-]+)")?/g)].map((m) => m[2] ?? m[1]);
  assert.deepEqual(results, ["ok", "ok", "unknown-group", "unreadable"], `tags: ${tagged}`);
  const ledger = readWorldLedger([tagged, tagged.replace(/stood="against"/, 'stood="with"')]);
  const present = worldPresent(world, ledger);
  assert.equal(present.crewStanding?.[a!.id], 40, "two good turns");
  assert.ok((present.crewStanding?.[b!.id] ?? 0) < 0 || present.crewStanding?.[b!.id] === -5, "against, then with");
  const text = worldWhereYouAreText(world, { place, present });
  assert.ok(text.includes(`${a!.name} trust the party and would take it in`), "the brief says who takes the party in");
  assert.ok(text.includes("Work the groups might offer the party:") && text.includes('stood="with"'), "work and the tag are told");
  console.log(`party effect: ${a!.name} ${present.crewStanding?.[a!.id]}, ${b!.name} ${present.crewStanding?.[b!.id]}`);
}
console.log("world-crews party: ok");
