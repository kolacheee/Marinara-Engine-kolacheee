import assert from "node:assert/strict";
import { WORLD_GENERATOR_VERSION } from "../../../packages/shared/src/features/world/compile.js";
import { compileGameWorld } from "../../../packages/shared/src/features/world/game-world.js";
import { worldGoodsWorth, worldSeasonGoods } from "../../../packages/shared/src/features/world/market.js";
import { worldBriefSchema } from "../../../packages/shared/src/schemas/world-brief.schema.js";
import { parseWorldKit } from "../../../packages/shared/src/schemas/world-kit.schema.js";
import { WORLD_STARTER_KITS, type WorldKit } from "../../../packages/shared/src/features/world/starter-kits.js";
import {
  worldCalendarDays,
  worldCalendarLines,
  worldCalendarStartTold,
  worldDate,
  worldDateSaid,
  worldWeekday,
  worldFestivalsOn,
  worldKitStarted,
  worldMonthSpan,
  worldBirthday,
  worldBirthdayWritten,
} from "../../../packages/shared/src/features/world/calendar.js";
import { worldSeason } from "../../../packages/shared/src/features/world/overworld.js";
import { worldNodeInSeason, worldRecipes } from "../../../packages/shared/src/features/world/gather.js";

const kit = (id: string) => WORLD_STARTER_KITS.find((each) => each.id === id)! as WorldKit;
const game = (own: WorldKit) =>
  ({
    kit: own,
    seed: 7,
    brief: { faiths: [{ name: "The Quiet Flame", followers: [], holy: [], groups: [] }], folk: [] },
    world: { places: [{ id: "p1", name: "Hollin", rank: 1, at: { x: 1, y: 1 } }] },
  }) as never as Parameters<typeof worldFestivalsOn>[0];

// Dates: our months begin the year two months before spring, a wuxia year begins with it, others count the season.
assert.equal(worldDateSaid(kit("modern_day"), 1), "March 1");
assert.equal(worldDateSaid(kit("modern_day"), 301), "January 1");
// a game begins on a Monday, and three weeks later it is Monday again
assert.deepEqual(
  [1, 6, 22].map((day) => worldWeekday(kit("modern_day"), day)),
  [0, 5, 0],
);
assert.equal(worldWeekday(kit("high_fantasy"), 1), undefined);
assert.equal(worldDateSaid(kit("wuxia_xianxia"), 31), "the 1st day of the Second Month");
assert.equal(worldDateSaid(kit("high_fantasy"), 102), "the 12th day of summer");
for (const each of WORLD_STARTER_KITS)
  for (let day = 1; day <= 360; day++) {
    const { from, to } = worldMonthSpan(each, day);
    assert.ok(from <= day && day <= to && [30, 90].includes(to - from + 1), `${each.id} ${day}`);
  }

// A setup that says when it starts, starts then; "may" and "march" as plain words say nothing.
const jazz = kit("the_1920s");
assert.equal(worldCalendarStartTold(jazz, "Chicago, October 1926. They may march on city hall."), 210);
assert.equal(worldCalendarStartTold(jazz, "It opens on the 14th of October"), 223);
assert.equal(worldCalendarStartTold(jazz, "They may march on city hall in the end."), undefined);
assert.equal(worldCalendarStartTold(kit("high_fantasy"), "A company in deep winter"), 300);
assert.equal(worldCalendarStartTold(kit("post_apocalyptic"), "Forty years after the fall, in a dry valley"), undefined);
// However the player writes it, setup page or preferences (Sonnet playtests, 2026-12-27: March instead of winter).
for (const [told, start] of [
  ["Arkham, autumn 1926", 210],
  ["Baltimore, 2004. A cold winter night by the harbor.", 300],
  ["1920s Arkham (autumn).", 210],
  ["She trains with the Winter Court of the fae", undefined],
] as const)
  assert.equal(worldCalendarStartTold(jazz, told), start, told);
const october = worldKitStarted(jazz, "Chicago, October 1926");
assert.equal(worldDateSaid(october, 1), "October 1");
assert.equal(worldDate(october, 1).season, "autumn");
assert.equal(worldSeason(1, october.calendar.start), "autumn");
assert.equal(jazz.calendar.start, undefined);

// Festivals come round each year, a settlement's fair is its own, and everyone has one birthday.
const modern = game(kit("modern_day"));
assert.deepEqual(
  worldFestivalsOn(modern, 240).map((feast) => feast.name),
  ["Halloween"],
);
assert.deepEqual(worldFestivalsOn(modern, 240 + 360), worldFestivalsOn(modern, 240));
assert.equal(worldDateSaid(modern.kit, 295), "December 25");
assert.equal(worldFestivalsOn(modern, 295)[0]?.name, "Christmas Day");
const year = worldCalendarDays(modern, { from: 1, to: 360 }, { names: ["Bram", "Lin"], placeId: "p1" });
const feasts = year.flatMap((each) => each.festivals);
assert.equal(feasts.filter((feast) => feast.placeId === "p1").length, 1);
assert.equal(feasts.filter((feast) => feast.name === "High day of The Quiet Flame").length, 1);
assert.deepEqual(year.flatMap((each) => each.birthdays).sort(), ["Bram", "Lin"]);
const lines = worldCalendarLines(modern, worldBirthday(modern, "Bram") + 1, { names: ["Bram"], placeId: null });
assert.match(lines, /Today is Bram's birthday/u);
assert.match(worldCalendarLines(modern, 239, { names: [] }), /Halloween in 1 day \(Tuesday, October 30\)/u);

// The fields give what grows in the season, and every season's crop can be cooked.
for (const each of WORLD_STARTER_KITS) {
  const own = game(each);
  const inputs = new Set(worldRecipes(own as never).flatMap((recipe) => recipe.inputs.map((input) => input.item)));
  for (const season of ["spring", "summer", "autumn", "winter"] as const) {
    const node = worldNodeInSeason(own, { kind: "crop", item: "x", rare: "y" }, season);
    assert.ok(inputs.has(node.item), `${each.id}: ${node.item}`);
  }
  assert.equal(worldNodeInSeason(own, { kind: "ore", item: "x", rare: "y" }, "winter").item, "x");
}
// A birthday the card states is the one kept.
for (const [id, text, day] of [
  ["wuxia_xianxia", "Age: 23\nBirthday: Spring 6\nHeight: tall", 5],
  ["wuxia_xianxia", "Birthday: the 23rd day of the Third Month", 82],
  ["high_fantasy", "born on 14 March", 13],
  ["modern_day", "**Birthday:** October 31", 239],
  ["modern_day", "Date of birth: 1998", undefined],
  ["modern_day", "She likes birthdays.", undefined],
] as const)
  assert.equal(worldBirthdayWritten(kit(id), [text]), day, text);
assert.ok(
  worldCalendarDays(modern, { from: 1, to: 360 }, { names: ["Lin"], written: new Map([["lin", ["Birthday: May 2"]]]) })
    .filter((each) => each.birthdays.length)
    .every((each) => worldDateSaid(modern.kit, each.day) === "May 2"),
);
// The stalls have what the fields give now, dearer than any town pays for it.
for (const each of WORLD_STARTER_KITS) {
  const parsed = parseWorldKit(each);
  assert.ok(parsed.ok);
  const made = {
    kit: parsed.kit,
    seed: 5,
    grounding: "expand" as const,
    generatorVersion: WORLD_GENERATOR_VERSION,
    brief: worldBriefSchema.parse({ briefVersion: 1, premise: "A busy port.", places: [] }),
  };
  const full = { ...made, world: compileGameWorld(made) };
  const town = full.world.places.find((place) => (place.rank ?? 0) > 0)!;
  const [spring, winter] = [10, 300].map((day) => worldSeasonGoods(full, town, day).map((good) => good.item));
  assert.ok(spring!.length >= 2, each.id);
  if (["high_fantasy", "wuxia_xianxia", "modern_day"].includes(each.id)) assert.notDeepEqual(spring, winter, each.id);
  const worths = worldGoodsWorth(full);
  for (const good of worldSeasonGoods(full, town, 10)) assert.ok(good.worth > worths.get(good.item)! * 1.5);
}
console.log("world calendar regression passed.");
