/**
 * A world's setting written by hand (Capability API 1.889): groups, a dated past, peoples, cultures, faiths, war, places
 * held outside nature and festivals over a world grown from a kit alone, whose places its brief never named.
 */
import assert from "node:assert/strict";

import {
  WORLD_GENERATOR_VERSION,
  WORLD_STARTER_KITS,
  checkWorldBrief,
  compileGameWorld,
  parseWorldKit,
  readWorldFile,
  rerollWorld,
  worldBriefCapabilityMinor,
  worldEnvironmentHolds,
  worldFaithsAt,
  worldFestivalsOn,
  worldFile,
  worldFolkOf,
  worldHistory,
  worldOverviewPromptText,
  worldPeoples,
  worldSettingFestivals,
  worldSettingMoved,
  type GameWorld,
} from "../../../packages/shared/src/index.js";
import {
  worldSettingForEditor,
  worldSettingWritten,
} from "../../../packages/server/src/services/game/world-editor.service.js";

const parsed = parseWorldKit(WORLD_STARTER_KITS.find((each) => each.id === "high_fantasy")!);
assert.ok(parsed.ok);
const kit = parsed.kit;
const bare = checkWorldBrief(kit, { briefVersion: 1, premise: kit.summary });
assert.ok(bare.ok);
const inputs = {
  kit,
  seed: 77,
  grounding: "expand" as const,
  brief: bare.brief,
  generatorVersion: WORLD_GENERATOR_VERSION,
};
const game: GameWorld = { ...inputs, world: compileGameWorld(inputs) };
assert.equal(worldBriefCapabilityMinor(game.brief), 0);

const towns = game.world.places.filter((place) => place.rank !== undefined);
const [town, other, third] = towns as [(typeof towns)[0], (typeof towns)[0], (typeof towns)[0]];
const land = game.world.places.find((place) => place.id === town.parentId)!;
const kind = kit.groupKinds[0]!.id;
const setting = {
  premise: "The salt has stopped coming down the river.",
  groups: [
    { name: "The Salt Crown", kind, seat: town.name.toUpperCase(), allies: [], rivals: ["River Watch"] },
    { name: "River Watch", kind, seat: other.name },
  ],
  events: [
    { yearsAgo: 12, kind: "conflict", text: "The Watch boats burned.", places: [other.name], groups: ["River Watch"] },
  ],
  peoples: [{ name: "Marrowkin", kind: "hill-folk who live in the rocks", home: third.name }],
  folk: [{ name: "River Clans", places: [land.name] }],
  faiths: [{ name: "The Quiet Flame", holy: [other.name], followers: ["River Clans"], groups: ["River Watch"] }],
  environments: [{ place: town.name, light: "dark", note: "a lake-witch's grief" }],
  war: { chance: "open", sides: ["The Salt Crown", "River Watch"], over: "the river tolls" },
  festivals: [
    { name: "Lantern Night", season: "spring", day: 3 },
    { name: "Net Day", season: "spring", day: 4, place: town.name },
  ],
  ownFestivals: true,
};
const written = worldSettingWritten(game, setting);
assert.ok("brief" in written, JSON.stringify(written));
assert.equal(written.brief.groups[0]!.seat, town.name, "a place goes by its own name");
assert.equal(worldBriefCapabilityMinor(written.brief), 889);
const made: GameWorld = {
  ...inputs,
  brief: written.brief,
  world: compileGameWorld({ ...inputs, brief: written.brief }),
};
assert.deepEqual(made.world, game.world, "the map is as it was");

// What reads it: the past, the peoples, the faiths, the holds, the calendar and the Game Master.
assert.ok(worldHistory(made).events.some((event) => event.fixed && event.places.includes(other.id)));
assert.ok(worldPeoples(kit, made.world, made.brief.peoples).some((people) => people.name === "Marrowkin"));
assert.equal(worldFolkOf(made.world, made.brief, town)?.name, "River Clans");
assert.deepEqual(
  worldFaithsAt(made.world, made.brief, other).holy.map((faith) => faith.name),
  ["The Quiet Flame"],
);
assert.equal(worldEnvironmentHolds(made)[0]?.light, "dark");
const feasts = (day: number, place?: string) => {
  const start = kit.calendar.start ?? 0;
  return worldFestivalsOn(made, ((day - 1 - start + 360) % 360) + 1, place)
    .filter((feast) => !feast.away)
    .map((feast) => feast.name);
};
assert.ok(feasts(3).includes("Lantern Night"));
assert.ok(feasts(4, town.id).includes("Net Day"));
assert.ok(!feasts(4, other.id).includes("Net Day"), "only its own town keeps it");
const [spring] = worldSettingFestivals(kit);
assert.ok(!feasts(spring!.day).includes(spring!.name), "the setting's own are off");
assert.match(worldOverviewPromptText(made), /The Salt Crown/);

// It is refused for what it names that is not there, in words.
const lost = worldSettingWritten(game, { ...setting, folk: [{ name: "River Clans", places: ["Nowhere"] }] });
assert.ok("refused" in lost && /no place called "Nowhere"/.test(lost.refused));
assert.ok("refused" in worldSettingWritten(game, { ...setting, places: [] }), "the map is not written here");
const war = { chance: "open", sides: ["The Salt Crown", "Nobody"] };
assert.ok("refused" in worldSettingWritten(game, { ...setting, war }));

// It goes with the world's file, and through a rename, a removal and a new seed.
const file = readWorldFile(
  JSON.stringify(
    worldFile("Salt", kit, {
      seed: 77,
      generatorVersion: WORLD_GENERATOR_VERSION,
      grounding: "expand",
      brief: made.brief,
    }),
  ),
);
assert.ok(file.ok && file.world.brief.groups[0]!.seat === town.name && file.world.brief.festivals?.length === 2);
const edits = { editsVersion: 1 as const, places: [{ id: town.id, name: "Saltmouth" }], removed: [other.id] };
const edited = compileGameWorld({ ...inputs, brief: made.brief, edits });
const moved = worldSettingMoved(made.brief, made.world, edited);
assert.equal(moved.groups[0]!.seat, "Saltmouth");
assert.equal(moved.groups[1]!.seat, undefined);
assert.equal(moved.environments[0]!.place, "Saltmouth");
assert.deepEqual(moved.faiths[0]!.holy, []);
const grown = rerollWorld(made, 78, [town.id]);
assert.ok("ids" in grown);
const again = compileGameWorld({ ...inputs, brief: made.brief, seed: 78, edits: grown.edits });
assert.equal(worldSettingMoved(made.brief, made.world, again, grown.ids).groups[0]!.seat, town.name);

// An editor is given it back, and what it can be written with.
const shown = worldSettingForEditor(made);
assert.equal(shown.setting.ownFestivals, true);
assert.ok(shown.words.powers.includes("River Watch") && shown.words.powers.includes(land.name));
assert.ok(shown.words.drawnPeoples.every((name) => name !== "Marrowkin"));
console.log("ok");
