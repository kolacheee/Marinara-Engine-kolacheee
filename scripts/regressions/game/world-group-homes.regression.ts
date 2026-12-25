// A home a group provides (the owner, 2026-12-25: survivors with a room in the bunker who run missions for it and pay no
// rent): the group's to keep, no tax and no sale, a job asked now and then, and patience before anybody loses a room.
import assert from "node:assert/strict";
import {
  WORLD_STARTER_KITS,
  applyWorldTags,
  checkWorldBrief,
  compileGameWorld,
  parseWorldKit,
  readWorldLedger,
  worldPresent,
  type GameWorld,
  WORLD_DUTY_DAYS,
  WORLD_DUTY_QUIET_DAYS,
  worldHomeDuty,
  worldHomeIsTenancy,
  worldHomePaysRent,
  worldHomeTag,
  worldHomeTermsLine,
  worldHomesRentDue,
  worldHomesWith,
  type WorldHome,
} from "../../../packages/shared/src/index.js";

const room = { placeId: "p1", words: "a bunk room on level two", owners: ["Mara"] };
const [home] = worldHomesWith([], {
  ...room,
  how: "provided",
  by: "The Hollow Council",
  duty: "runs for food and supplies",
  day: 1,
}) as [WorldHome];
assert.equal(home.by, "The Hollow Council");
assert.ok(worldHomeIsTenancy(home));
assert.equal(worldHomePaysRent(home), false);
assert.deepEqual(worldHomesRentDue([home], 200), []);
assert.match(worldHomeTag({ ...home, place: "The Hollow" }), /how="provided".* group="The Hollow Council" duty="runs/);

// Quiet, then due, and only long after that the group's last word.
const due = 1 + WORLD_DUTY_QUIET_DAYS;
assert.equal(worldHomeDuty(home, due - 1), "quiet");
assert.equal(worldHomeDuty(home, due), "due");
assert.equal(worldHomeDuty(home, due + WORLD_DUTY_DAYS), "warned");
assert.equal(worldHomeDuty(home, due + 2 * WORLD_DUTY_DAYS), "cut");
assert.equal(worldHomeDuty(home, due + 9 * WORLD_DUTY_DAYS), "last");
assert.match(worldHomeTermsLine(home, due)!, /no rent.*\[plot:\].*duty="done" group="The Hollow Council"/su);
assert.doesNotMatch(worldHomeTermsLine(home, 2)!, /duty="done"/u);
assert.equal(worldHomeTermsLine({ ...home, how: "rented" }, 2), undefined);

// Told again, it is as it was, and what the party did for it still counts.
const again = worldHomesWith([{ ...home, served: 20 }], {
  ...room,
  how: "provided",
  by: "The Hollow Council",
  day: 25,
});
assert.equal(again[0]!.served, 20);
assert.equal(again[0]!.day, 1);
assert.equal(again[0]!.duty, "runs for food and supplies");
// One that asks a rent too pays it; bought from the group, it is the party's own.
const [paid] = worldHomesWith([home], { ...room, how: "provided", price: 20, day: 5 }) as [WorldHome];
assert.ok(worldHomePaysRent(paid));
const [own] = worldHomesWith([home], { ...room, how: "bought", price: 900, day: 40 }) as [WorldHome];
assert.equal(own.by, undefined);
assert.equal(worldHomeIsTenancy(own), false);

// A rented workshop told again as "given" is still rented (Sonnet company playtest, 2026-12-25).
const rented = worldHomesWith([], {
  placeId: "p1",
  words: "the shop",
  how: "rented",
  owners: ["Oren"],
  price: 700,
  day: 1,
});
assert.equal(
  worldHomesWith(rented, { placeId: "p1", words: "the shop", how: "given", owners: ["Oren"], day: 55 })[0]!.how,
  "rented",
);

// Through a game: told with its group the room is the group's, a job done is remembered, and standing follows.
const parsed = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.id === "post_apocalyptic")!);
assert.ok(parsed.ok);
const checked = checkWorldBrief(parsed.kit, { briefVersion: 1, premise: "x" });
assert.ok(checked.ok);
const inputs = { kit: parsed.kit, seed: 3, grounding: "expand" as const, brief: checked.brief };
const game: GameWorld = { ...inputs, world: compileGameWorld(inputs) };
const town = game.world.places.find((place) => place.rank !== undefined)!;
const replies: string[] = [];
const say = (text: string) => {
  replies.push(applyWorldTags(text, game, readWorldLedger(replies)));
  return replies.at(-1)!;
};
const now = () => worldPresent(game, readWorldLedger(replies));
say(
  `[world: owned="a bunk room" place="${town.name}" owner="Mara" how="start" group="The Hollow Council" duty="runs for food"]`,
);
assert.equal(now().homes![0]!.how, "provided");
say('[world: days="14"]');
assert.equal(worldHomeDuty(now().homes![0]!, now().day), "due");
assert.match(say('[world: duty="done" group="the hollow council" note="brought back tins"]'), /result="ok"/u);
assert.equal(worldHomeDuty(now().homes![0]!, now().day), "quiet");
assert.equal(now().homes![0]!.jobs, 1);
assert.equal(now().standing["The Hollow Council"], 8);
assert.match(say('[world: duty="done" group="Somebody Else"]'), /refused/u);
