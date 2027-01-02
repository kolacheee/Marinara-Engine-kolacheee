// A day's hired work told in the story takes its eight hours; a turn that pays for anything else does not.
import assert from "node:assert/strict";
import {
  STORY_SHIFT_MINUTES,
  gameToldRemovals,
  ownFoodEaten,
  storyFarOut,
  storyFoodLost,
  storyClockLag,
  toldBesideRest,
  storyClockStands,
  storyDayPartLag,
  storyNightWakes,
  storyHoursAfterDays,
  storyHoursBeforeDays,
  storyHoursMinutes,
  storyNightAfterArrival,
  storyNightMends,
  storyTakenText,
  storyMealTold,
  storyMorningLag,
  storyNewDayLag,
  storyTripDaysHeld,
  storyTripMinutes,
  storyWaitDaysWhole,
  storyOpeningClock,
  storyShiftMinutes,
} from "../../../packages/server/src/services/game/story-shift.js";

const paid = 'You haul crates till dusk. [inventory: action="add" item="copper" count="5"]';
for (const asked of ["We work a shift at the docks.", "I look for a day's work", "Hire ourselves out", "I do odd jobs"])
  assert.equal(storyShiftMinutes(paid, asked), STORY_SHIFT_MINUTES, asked);
for (const asked of ["I sell the wood.", "Does this lock work?", "I ask how their day was"])
  assert.equal(storyShiftMinutes(paid, asked), 0, asked);
assert.equal(storyShiftMinutes("Nobody is hiring today.", "We work a shift."), 0, "no pay, no shift");
assert.equal(storyShiftMinutes(`${paid}[world: days="1"]`, "We work a shift."), 0, "the reply told its own time");
assert.equal(
  storyShiftMinutes(
    'You work the whole shift. Evening settles over the yard. [world: days="0" result="done"]',
    "a full paid day of work for all three of us",
  ),
  STORY_SHIFT_MINUTES,
  "told to its end with no pay tag, and days=0 says nothing of the hours",
);
assert.equal(storyShiftMinutes("The foreman nods: work starts at the bell.", "We work a shift."), 0, "only offered");
assert.deepEqual(
  gameToldRemovals(
    '[world: days="3"] [inventory: action="remove" item="Trail rations" count="9"] [inventory: action="add" item="Rope" count="1"]',
  ),
  [{ name: "Trail rations", count: 9 }],
);
const packsGone = '[inventory: action="remove" item="Ration Pack" count="7"] [world: days="2"]';
assert.equal(
  storyFoodLost("I throw all our food out of the airlock and wait two days.", `Two days pass. ${packsGone}`),
  true,
);
assert.equal(storyFoodLost("We wait.", `Coolant has ruined every ration pack. ${packsGone}`), true);
assert.equal(storyFoodLost("We wait two days.", `You share the packs and two days pass. ${packsGone}`), false);
assert.equal(storyFoodLost("I throw all our food away.", "You keep it after all."), false);
for (const [told, hours] of [
  ["Six hours pass before the drain stirs.", 6],
  ['[world: hours="3" result="ok"] The street empties. Two hours later a van pulls up.', 3],
  ['"Two hours later he was dead," she says.', 0],
  ['Ten hours later, dawn. [world: days="1"]', 0],
  ["Grey light finds the shutters. Eight solid hours have passed.", 8],
  ["She has worked here for six hours.", 0],
  ["You watch for hours. Nothing moves.", 3],
  ["The rain thins. Hours crawl by.", 3],
  ["The bar has been open for hours.", 0],
] as const)
  assert.equal(storyHoursMinutes(told), hours * 60, told);
assert.equal(storyHoursMinutes('The taxi drops you off. [world: minutes="25" result="ok"]'), 25);
assert.equal(storyClockLag("Sixteen hours pass. By 19:40, the hold is quiet.", { hour: 3, minute: 40 }), 16 * 60);
assert.equal(storyClockLag("They leave at 07:14, he says.", { hour: 2, minute: 29 }), 0);
assert.equal(
  storyHoursMinutes('[world: minutes="40"] [world: hours="10"] [world: hours="10"] [world: hours="19"]'),
  2380,
);
// An hour the narrator reads off a clock moves a clock that is behind it, and never one that is only just past it.
for (const [told, lag] of [
  ["The dashboard clock reads 22:06.", 724],
  ["It's 11:30 p.m. and the street is empty.", 808],
  ["It is already 10:20 when the bell goes.", 18],
  ['"It is 22:06," she says.', 0],
  ["Her phone says 9:58.", 0],
  ["The train leaves at 22:10.", 0],
  ["It is 12 dollars.", 0],
  ["The screen shows 22 messages.", 0],
] as const) {
  assert.equal(storyClockLag(told, { hour: 10, minute: 2 }), lag, told);
}
for (const [told, lag] of [
  ["You wake at eight to the hum of the station.", 28],
  ["You wake at 8, late.", 28],
  ["You wake at seven.", 0],
  ["You wake at sea.", 0],
  ["You wake at once.", 0],
  ["Eight-forty. The market is still dark.", 68],
  ["It is nearly eight-fifteen, and the queue grows.", 43],
  ["Eight-forty people wait outside.", 0],
] as const)
  assert.equal(storyClockLag(told, { hour: 7, minute: 32 }), lag, told);
for (const [told, fed] of [
  ["Copper sets down three bowls of bean-and-onion stew with a whole flatbread each.", true],
  ["You eat until the shaking stops.", true],
  ["The three of you finish the stew in silence.", true],
  ["Everyone eats.", true],
  ['"You eat, you pay," she says.', false],
  ["You could eat a horse.", false],
  ["You haven't eaten in two days.", false],
  ["The raiders eat by their fire.", false],
  ["You smell three bowls of stew cooling on a sill.", false],
  ['A crate of tins changes hands. [inventory: action="add" item="Canned food" count="3"]', false],
  ["You tear the pack into quarters and pass the flatbread and salted strips around the table.", true],
  ["Water washes the salt down, and the worst edge of hunger loosens for a stretch.", true],
] as const)
  assert.equal(storyMealTold(told), fed, told);
// A stretch the player lets go by is told whole, unless the telling says where it stopped.
const weeks = "The next three weeks go by in the usual routine of work; tell me how they go.";
assert.equal(storyWaitDaysWhole('Rain, then work. [world: days="6"]', weeks), 'Rain, then work. [world: days="21"]');
for (const said of ["I work the farm tier for two weeks.", "Two weeks go by.", "We lie low for another two weeks."])
  assert.equal(storyWaitDaysWhole('Quiet days. [world: days="7"]', said), 'Quiet days. [world: days="14"]', said);
assert.equal(storyWaitDaysWhole('Hm. [world: days="1"]', "We've walked for two weeks."), 'Hm. [world: days="1"]');
for (const [told, asked] of [
  ['On the sixth day the letter comes. [world: days="6"]', weeks],
  ['Rain. [world: days="21"]', weeks],
  ['Rain. [world: days="1"]', "We walk home."],
] as const)
  assert.equal(storyWaitDaysWhole(told, asked), told, told);

assert.deepEqual(
  [30, 5 * 60, 8 * 60, 12 * 60, 16 * 60].map((told) => toldBesideRest(told, 8 * 60)),
  [30, 0, 0, 4 * 60, 16 * 60],
);
console.log("story-shift: ok");
for (const [told, clock] of [
  ["Rain and neon: it is night over Lowline, and by morning someone will be dead.", [22, 0]],
  ["The clinic clock reads 21:40. Night rain on the glass.", [21, 40]],
  ["Night. The clock reads 9:40.", [21, 40]],
  ["The clock on the Corn Exchange says 10:12.", [10, 12]],
  ["Dawn comes grey over the pass after last night's snow.", [6, 0]],
  ["You wake late in the afternoon.", [15, 0]],
  ["Six o'clock on the first of March, and the town is drowning. Nobody is out tonight.", [18, 0]],
  ["Six o'clock, and the baker is up before the dawn.", [6, 0]],
  ["The vault opens tonight, and rain runs down the dome.", [22, 0]],
  ['"Good night," she says. The street is empty.', null],
  ["The night shift is leaving the mill.", null],
  ["It has gone eleven on the first night of March, and the bar is loud.", [23, 0]],
  ["He has been gone two days. The street is empty.", null],
  ["The 9:40 from the coast sighs into the station.", [9, 40]],
  ["[bg: Station Square at dusk, wet cobbles] Rain comes down. The station clock says 5:52.", [17, 52]],
  ['The station clock says 5:52. "Evening, Dana. You look tired."', [17, 52]],
  ["At 3:40 in the morning the East Side smells like a campfire.", [3, 40]],
  ["It is three in the morning, and the bar is empty.", [3, 0]],
  ["The sun goes down at 5:32 and the harbor lights come on.", [17, 32]],
  ["The sun is setting over the piers.", [19, 0]],
  ["The sun comes up at 6:10 on an empty road.", [6, 10]],
] as const) {
  const got = storyOpeningClock(told);
  assert.deepEqual(got && [got.hour, got.minute], clock, told);
}
// A night told by its lights, and "past eleven" with no "o'clock" (Sonnet Werewolf playtest, 2026-12-27).
assert.deepEqual(storyOpeningClock("It is a little past eleven, and the yard is dark."), { hour: 23, minute: 0 });
assert.deepEqual(storyOpeningClock("The moon is up over the river."), { hour: 22, minute: 0 });
assert.deepEqual(storyOpeningClock("Six-forty on a Monday morning, and the drizzle has not let up."), {
  hour: 6,
  minute: 40,
});
assert.equal(storyOpeningClock("She has worked for the Moon Company for years."), null);
// After days on the road the clock stands in the part of the day the telling ends in.
for (const [told, at, lag] of [
  ["Two nights under canvas. On the sixth afternoon the walls come up.", [20, 37], -337],
  ["The fourth morning brings you to the gate.", [17, 37], -577],
  ["By evening you see lamps.", [18, 0], 0],
  ["You reach the town at dusk.", [14, 0], 300],
  ["They walk till the evening of the thirteenth day, and night settles on the hale.", [11, 25], 635],
  ["The morning of the fourth day finds you at the ferry.", [0, 27], 453],
  ["You sleep badly and wake in the night.", [2, 0], 0],
  ["The road goes on and on.", [9, 0], 0],
  // A night behind the party is not the hour it is now (Sonnet company playtest, 2026-12-25).
  ["You wake whole. The pump is still going. In the night it has picked up a second rhythm.", [7, 12], 0],
  [
    "He limps the rest of the night. The last night you camp by the pit. [bg: the gate in afternoon light] It opens.",
    [12, 35],
    0,
  ],
] as const)
  assert.equal(storyDayPartLag(told, { hour: at[0], minute: at[1] }), lag, told);
// A walk, a night at the inn and the road on, all in one reply: the night counts beside the walk, and it heals.
const inn = `[world: days="1" result="ok"][place: name="Huai Long Khan" result="ok"][world: hours="2" result="ok"]
The innkeeper takes the coins. [world: hours="14" result="ok"][place: name="Huai Long Khan" day="new" result="ok"]
Mo Qiu sleeps through the night like a stone. [world: hours="2" result="ok"][place: name="Bamboo road" result="ok"]`;
assert.equal(storyNightAfterArrival(inn), true);
assert.equal(storyNightMends(inn), "full");
assert.equal(storyHoursAfterDays(inn), 120);
const arrived = '[world: days="2"][place: name="Longling" day="new"] The gate stands open.';
assert.equal(storyNightAfterArrival(arrived), false, "a new day on arrival is the walk's own");
assert.equal(storyNightMends(arrived), "half", "two nights on the road, nobody said to have slept");
assert.equal(storyNightMends('[world: days="5" result="ok"] The week goes by.'), "full", "wounds do not wait a week");
const marched =
  '[world: hours="11" result="ok"] You carry Kessa through a sleeping land. It is 3:49 in the morning at the gate. [place: name="West Gate" day="new"]';
assert.equal(storyNightMends(marched), undefined, "a night marched through mends nobody (playtest N50)");
assert.equal(storyNewDayLag(marched, { day: 2, hour: 16, minute: 49 }, { day: 3, hour: 3, minute: 49 }), 0);
assert.equal(storyNightMends(marched.replace("You carry", "You wake after you carry")), "full");
const crawled =
  'Day two. Two in the morning. [world: hours="15"] The rain eases. Neither of you has slept. [place: name="The Flitch" day="new"]';
assert.equal(storyNightMends(crawled), undefined, "nobody slept on the wagon (playtest N54)");
assert.equal(storyNightMends(crawled.replace("Two in the morning", "Late")), undefined);
// The hour read out is the hour, whatever else is spoken of (playtest N59: a watch until half past ten at night, and the
// clock stood at eight the next morning).
const watch =
  "It's **10:30 at night** when the lantern appears. The river swallowed every step you climbed this morning.";
assert.equal(storyClockLag(watch, { hour: 21, minute: 0 }), 90);
assert.equal(storyClockStands(watch, { hour: 22, minute: 30 }), true);
assert.equal(storyClockStands(watch, { hour: 10, minute: 30 }), false);
assert.equal(storyDayPartLag(watch, { hour: 22, minute: 30 }), 0);
// "By midday" the telling has come to midday: the first light before it is over.
assert.equal(
  storyDayPartLag(
    "At first light you pass the sawyers. You climb all day.\n\nBy midday on the fourth day of spring, the winding houses come into view.",
    { hour: 13, minute: 0 },
  ),
  0,
);
const bell = "The town bell strikes twice. Day 2. Two in the morning.";
assert.equal(storyDayPartLag(bell, { hour: 1, minute: 54 }), 6, "two at night is no morning (playtest N57)");
assert.equal(storyDayPartLag("You stop at nine in the evening.", { hour: 15, minute: 0 }), 360);
// An hour with no half of the day, read out after the last word for the time of day (live playtest, 2026-12-31).
const late = "You reach the ridge at dusk. Hours later the lamps of Tallow End show. It's half past eleven.";
assert.equal(storyDayPartLag(late, { hour: 23, minute: 28 }), 0);
assert.equal(storyDayPartLag(late, { hour: 22, minute: 40 }), 50);
assert.equal(storyDayPartLag("The sign says nine o'clock. Dusk falls.", { hour: 19, minute: 0 }), 0);
assert.equal(storyNewDayLag(crawled, { day: 1, hour: 10, minute: 44 }, { day: 2, hour: 2, minute: 0 }), 0);
const tended = '[world: minutes="10"] You sleeplessly tend the wound. [place: name="Yellow Clay Bend" day="new"]';
assert.equal(storyNightMends(tended.replace("sleeplessly", "asleep")), undefined, "ten minutes past midnight");
assert.equal(storyNewDayLag(tended, { day: 1, hour: 23, minute: 51 }, { day: 2, hour: 0, minute: 1 }), 0);
assert.equal(storyNightMends('[world: hours="6"] The afternoon goes by.'), undefined);
assert.equal(
  storyNightMends('Six hours pass in the med berth while Samira patches your shoulder. [world: hours="6"]'),
  "half",
  "hours of care",
);
assert.equal(storyNightMends(`${inn}[mend: who="Lin" amount="4"]`), undefined, "the reply said itself who mends");
assert.equal(storyHoursAfterDays('[world: hours="2"]'), 0);
const road =
  '[world: hours="10"] The gate. [place: name="The road"] Hedges. [world: days="1"][place: name="Stormhallow" day="new"]';
assert.equal(storyHoursBeforeDays(road), 600);
assert.equal(storyHoursBeforeDays('You sleep. [world: hours="8"][world: days="1"]'), 0);

// A scene that opens on the next morning moves an evening's clock to it, and nothing else does.
for (const [told, hour, lag] of [
  ["Dawn comes up grey over the river. The boats are already out.", 19, 11 * 60],
  ["You sleep badly.\n\nBy morning the rain has stopped.", 22, 9 * 60],
  ["Morning. The kettle is on.", 2, 5 * 60],
  ["Dawn is still hours away.", 22, 0],
  ["Dawn comes. By the afternoon you are across.", 19, 0],
  ['"At dawn we ride," she says.', 19, 0],
  ["At dawn tomorrow the gate opens.", 19, 0],
  ["Morning light had found him there once.", 19, 0],
  ["Dawn comes up grey.", 9, 0],
  ["The lamps are lit along the quay.", 19, 0],
] as const)
  assert.equal(storyMorningLag(told, { hour, minute: 0 }), lag, told);

// A new day begun by the place tag is the next morning, whatever hours were tagged; a rest on the map isn't slept twice.
const slept = '[world: hours="8"][place: name="Shut Row" day="new"] Grey light in the yard.';
assert.equal(storyNewDayLag(slept, { day: 34, hour: 15, minute: 32 }, { day: 34, hour: 23, minute: 52 }), 8 + 7 * 60);
assert.equal(storyNewDayLag(slept, { day: 34, hour: 23, minute: 46 }, { day: 35, hour: 0, minute: 1 }), 7 * 60 - 1);
assert.equal(storyNewDayLag(slept, { day: 34, hour: 23, minute: 46 }, { day: 35, hour: 7, minute: 46 }), 0);
assert.equal(
  storyNewDayLag(`${slept} [world: hours="8"]`, { day: 34, hour: 20, minute: 25 }, { day: 35, hour: 4, minute: 25 }),
  0,
  "eight hours told are eight",
);
assert.equal(storyNewDayLag(slept, { day: 35, hour: 7, minute: 0 }, { day: 35, hour: 7, minute: 0 }, true), 0);
// Arrived late at night with nobody asleep: only just the new day, not its morning.
const lateIn =
  '[place: name="Stormhallow" day="new"] It is late at night and the gate is barred. A lantern moves behind it.';
assert.equal(storyNewDayLag(lateIn, { day: 34, hour: 19, minute: 0 }, { day: 34, hour: 23, minute: 0 }), 70);
assert.equal(storyNewDayLag(lateIn, { day: 34, hour: 22, minute: 0 }, { day: 35, hour: 0, minute: 30 }), 0);
assert.equal(storyNewDayLag("Grey light.", { day: 34, hour: 22, minute: 0 }, { day: 34, hour: 23, minute: 0 }), 0);

// The trip the player set out on is as long as they said.
const trip = '[world: days="2"][place: name="The road"] Rain. [world: days="1"][place: name="Stormhallow" day="new"]';
const asked =
  "Wenna and I leave Bram at the shop and walk to Stormhallow, two days on the road, to earn from this war.";
assert.equal(
  storyTripDaysHeld(trip, asked),
  '[world: days="2"][place: name="The road"] Rain. [place: name="Stormhallow" day="new"]',
);
assert.equal(storyTripDaysHeld(trip, "We walk to Stormhallow."), trip);
// Its days may be told as hours and one day; short of it, or longer, the tags stand.
const legs =
  '[world: hours="9"] Camp. [world: days="1"] Rain. [world: hours="14"][place: name="Stormhallow" day="new"]';
const onFoot = "We travel to Stormhallow: a journey of exactly two days on foot along the road.";
assert.equal(storyTripMinutes(legs, onFoot), 2 * 1440);
assert.equal(storyTripMinutes(legs, "Five days on foot, then."), 0);
assert.equal(storyTripMinutes(legs, "We walk to Stormhallow."), 0);
assert.equal(storyTripDaysHeld(trip, "Two days on the road there, three days on the road back."), trip);
assert.equal(storyTripDaysHeld(trip, "Four days away, then home."), trip);

// What captors take in the story and leave in the bags is asked about once.
{
  const bags = [
    { name: "Longsword", holder: "Bram Alder" },
    { name: "Shield", holder: "Bram Alder" },
    { name: "Torch", holder: "Sela Marsh" },
  ];
  const party = ["Bram Alder", "Sela Marsh"];
  const taken = (reply: string) => storyTakenText(reply, bags, party);
  const all = taken("You wake on cold stone. Your sword belt, shield and pack are gone.");
  assert.match(all, /Shield \(Bram Alder\)/u);
  assert.match(all, /told as taken too/u);
  assert.match(taken("Your sword is taken."), /Longsword \(Bram Alder\)/u);
  assert.match(taken("Rough hands drag the shield off your arm."), /Shield/u);
  assert.doesNotMatch(taken("Rough hands drag the shield off your arm."), /Longsword|Torch/u);
  for (const kept of [
    "You take the shield off your arm.",
    "You pull your sword from its sheath.",
    "Bram takes a sword from the dead man at your feet.",
    "The torch gutters, and the light is gone from your eyes for a moment as you blink.",
    "The captain takes a step away from you.",
    'Your shield is gone. [inventory: action="remove" item="Shield" count="1" who="Bram Alder"]',
    '"Your shield is gone," she says.',
  ])
    assert.doesNotMatch(taken(kept), /Shield|Longsword/u, kept);
}

// CoC whole game: a morning told, then "*Tomorrow evening.* That's tonight." turned the clock back to the night before.
assert.equal(
  storyDayPartLag("Tuesday morning. You've slept through the night.\n\n*Tomorrow evening.*\n\nThat's tonight.", {
    hour: 8,
    minute: 0,
  }),
  0,
);
// "days=1" for a night slept is the next morning when it began in the evening.
const nightTold = "You sleep through the night. Grey morning comes over the harbour.";
assert.equal(storyNightWakes(nightTold, { hour: 22 }), true);
assert.equal(storyNightWakes(nightTold, { hour: 9 }), false);
assert.equal(storyNightWakes("You march all day and make camp.", { hour: 22 }), false);
// The clock read at the clinic's door is not the morning's, and the scene's own heading is (Genesys playtest N42).
const clinic =
  "The wall clock reads 16:20. She sleeps.\n" +
  '[place: name="Tin Clinic" day="new" result="ok"]\n**Day 2 of spring — 06:00** The lamps come up.';
assert.equal(storyClockLag(clinic, { hour: 1, minute: 19 }), 281);
assert.equal(storyClockLag(clinic.replace("— 06:00", ""), { hour: 1, minute: 19 }), 0);
assert.equal(storyNewDayLag(slept, { day: 1, hour: 15, minute: 40 }, { day: 2, hour: 1, minute: 19 }), 341);
// Food the party uses from its bags is a meal; food it sells or throws away is none.
const packEaten = '[inventory: action="remove" item="Trail rations" count="1"]';
assert.equal(ownFoodEaten(`A fine breakfast of hard biscuit. ${packEaten}`, "I use my Trail rations."), true);
assert.equal(ownFoodEaten(`The smith takes them in trade. ${packEaten}`, "I trade him the rations."), false);
assert.equal(ownFoodEaten("You sit down by the fire.", "I eat."), false);
assert.ok(storyFarOut("Two days on, you are still a week from any station."));
assert.ok(storyFarOut("The Larkspur drifts on through the deep dark."));
assert.equal(storyFarOut('Dead calm. [place: name="Open sea, adrift" out="yes" result="ok"]'), "Open sea, adrift");
assert.equal(storyFarOut("You spend two days at the dock."), undefined);
// "Open sea, adrift" is on the water as "Open sea" is; a quay named behind a comma is not.
{
  const { compileWorld, worldSeaSpot, WORLD_STARTER_KITS } = await import("../../../packages/shared/src/index.js");
  const kit = WORLD_STARTER_KITS.find(({ id }) => id === "pirate_isles")!;
  const world = compileWorld({ seed: "q", kit } as never);
  const port = world.places.find((place) => place.rank !== undefined)!;
  const spot = (name: string) => worldSeaSpot({ world, kit } as never, port.at, name, 2, true);
  assert.ok(spot("Open sea, adrift"));
  assert.equal(spot("Saltmere, by the quay"), null);
}
