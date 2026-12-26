// Who lives in a place (shared world/demographics.ts): ages, women and men, households, newcomers and looks.
import assert from "node:assert/strict";
import {
  readWorldSnapshot,
  worldSnapshot,
  WORLD_STARTER_KITS,
  checkWorldBrief,
  compileGameWorld,
  parseWorldKit,
  worldCast,
  worldCastNow,
  worldNameSex,
  worldPersonNpc,
  worldPersonSheet,
  worldTownTones,
  type GameWorld,
} from "../../../packages/shared/src/index.js";

const make = (id: string, seed: number, more: object = {}): GameWorld => {
  const parsed = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.id === id)!);
  assert.ok(parsed.ok);
  const checked = checkWorldBrief(parsed.kit, { briefVersion: 1, premise: "Old quarrels.", ...more });
  assert.ok(checked.ok);
  const inputs = { kit: parsed.kit, seed, grounding: "expand" as const, brief: checked.brief };
  return { ...inputs, world: compileGameWorld(inputs) };
};
const townsOf = (game: GameWorld) => game.world.places.filter((place) => place.rank !== undefined);
const everybody = (game: GameWorld) => townsOf(game).flatMap((town) => worldCast(game, town.id));
const part = <T>(all: readonly T[], is: (one: T) => boolean) => all.filter(is).length / all.length;

const old = [3, 11, 29].flatMap((seed) => everybody(make("high_fantasy", seed)));
const today = [3, 5, 7, 11, 13, 17, 19, 23, 29, 31].flatMap((seed) => everybody(make("modern_day", seed)));

// fewer live to be old in an old world, and there are more young than old in it
assert.ok(part(old, (one) => one.age === "old") < 0.2, "few are old");
assert.ok(part(old, (one) => one.age === "young") > part(old, (one) => one.age === "old") * 1.5);
assert.ok(part(today, (one) => one.age === "old") > part(old, (one) => one.age === "old"), "more are today");
const women = part(old, (one) => one.sex === "woman");
assert.ok(women > 0.35 && women < 0.65, `${women} are women`);
assert.ok(
  part(old, (one) => /married to/.test(one.family ?? "")) > part(today, (one) => /married/.test(one.family ?? "")),
);
for (const one of [...old, ...today]) {
  assert.ok(one.years! >= 18 && one.years! <= 82, `${one.name} is ${one.years}`);
  for (const [, age] of (one.family ?? "").matchAll(/\((\d+)\)/g))
    assert.ok(one.years! - Number(age) >= 19, `${one.name}, ${one.years}, with a child of ${age}`);
  if (one.years! < 38) assert.doesNotMatch(one.hair, /\bgr[ae]y/, "nobody young is grey");
  if (one.sex === "woman") assert.doesNotMatch(one.hair, /beard/);
  assert.equal(!!one.origin && !one.succeeds, !!one.came, "whoever is from elsewhere says how they came");
}
assert.equal(worldNameSex("Tamsin"), "woman");
assert.equal(worldNameSex("Edric"), "man");

// the brief's own word on whose name it is
const said = make("high_fantasy", 5, {
  peopleNames: [
    { culture: "heartland", women: ["Bodo", "Ulf", "Garth"], men: ["Marta", "Lena", "Dora"], family: ["Holt", "Ashe"] },
  ],
});
const told = everybody(said).filter((one) => one.culture === "heartland" && one.named);
assert.ok(told.length > 10);
for (const one of told) assert.equal(one.sex, /^(?:Bodo|Ulf|Garth)/.test(one.name) ? "woman" : "man", one.name);

// a harbour town holds more people from elsewhere than a village does
const place = (name: string, size: string, tags: string[]) => ({ name, layer: "settlement", size, tags });
let [port, village, inPort, inVillage] = [0, 0, 0, 0];
for (let seed = 1; seed <= 25; seed++) {
  const game = make("high_fantasy", seed, {
    places: [place("Saltgate", "city", ["port", "market"]), place("Little Wick", "hamlet", [])],
  });
  const of = (name: string) => worldCast(game, game.world.places.find((each) => each.name === name)!.id);
  port += of("Saltgate").length;
  inPort += of("Saltgate").filter((one) => one.origin).length;
  village += of("Little Wick").length;
  inVillage += of("Little Wick").filter((one) => one.origin).length;
}
assert.ok(
  inPort / port > (inVillage / village) * 2,
  `${inPort}/${port} in the port, ${inVillage}/${village} in the village`,
);

// the Game Master's line and the kept person both say who it is
const game = make("high_fantasy", 11);
const [town] = townsOf(game);
const [first] = worldCast(game, town!.id);
assert.ok(worldPersonSheet(game.kit, first!).includes(`${first!.sex}, ${first!.years}`));
assert.equal(worldPersonNpc(game, first!).gender, first!.sex);
const tones = worldTownTones(game, town!.id)!;
assert.equal(tones.length, 8);
assert.ok(Math.abs(tones.reduce((sum, each) => sum + each, 0) - 1) < 0.02);

// those who fled to a town in play are among its people from then on
const other = townsOf(game)[3]!;
const now = worldCastNow(game, town!.id, {
  day: 40,
  arrivals: [{ placeId: town!.id, origin: other.name, kind: "refugees", day: 10 }],
});
const came = now.find((one) => one.id === `${town!.id}-900`)!;
assert.equal(came.origin, other.name);
assert.match(came.came!, /^fled from there/);
assert.equal(now.length, worldCast(game, town!.id).length + 1);

// a world kept whole (a snapshot) reads back with everything its people and places are, in every setting
for (const starter of WORLD_STARTER_KITS) {
  const kept = worldSnapshot(make(starter.id, 5));
  const read = readWorldSnapshot(JSON.parse(JSON.stringify(kept)));
  assert.ok(read.ok, `${starter.id}: ${read.ok ? "" : read.issues.slice(0, 5).join("; ")}`);
  assert.deepEqual(read.snapshot.casts, JSON.parse(JSON.stringify(kept.casts)), starter.id);
}
