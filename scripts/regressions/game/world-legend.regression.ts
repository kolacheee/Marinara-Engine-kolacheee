// Deeds become history: tales travel and grow, great good is put up in stone, wrongs are remembered and acted on.
import assert from "node:assert/strict";
import { WORLD_GENERATOR_VERSION } from "../../../packages/shared/src/features/world/compile.ts";
import { compileGameWorld, type GameWorld } from "../../../packages/shared/src/features/world/game-world.ts";
import {
  applyWorldTags,
  readWorldLedger,
  worldDaysTold,
  worldPresent,
  type WorldLedgerEntry,
} from "../../../packages/shared/src/features/world/ledger.ts";
import {
  worldLegendLines,
  worldMonuments,
  worldTalesHere,
} from "../../../packages/shared/src/features/world/legend.ts";
import { stripUnknownBracketTags } from "../../../packages/shared/src/utils/game-narration-text.ts";
import { worldDearthTimes, worldTownDearth } from "../../../packages/shared/src/features/world/dearth.ts";
import { worldJournal } from "../../../packages/shared/src/features/world/journal.ts";
import { WORLD_STARTER_KITS } from "../../../packages/shared/src/features/world/starter-kits.ts";
import { worldBriefSchema } from "../../../packages/shared/src/schemas/world-brief.schema.ts";
import { parseWorldKit } from "../../../packages/shared/src/schemas/world-kit.schema.ts";

const parsed = parseWorldKit(WORLD_STARTER_KITS.find((each) => each.id === "high_fantasy")!);
assert(parsed.ok);
const kit = parsed.kit;
const recipe = {
  kit,
  seed: 20261225,
  generatorVersion: WORLD_GENERATOR_VERSION,
  grounding: "expand",
  brief: worldBriefSchema.parse({
    briefVersion: 1,
    premise: "Quarrels over the succession.",
    places: [
      { name: "Aldmark", layer: "realm", tags: [] },
      { name: "The Fenlands", layer: "province", parent: "Aldmark", tags: [] },
      { name: "Hollin", layer: "settlement", parent: "The Fenlands", size: "town", tags: [], start: true },
      { name: "Thornmere", layer: "settlement", parent: "The Fenlands", size: "village", tags: [] },
    ],
    placeNames: [],
    groups: [
      { name: "The Tollmen", kind: kit.groupKinds[0]!.id, seat: "Hollin" },
      { name: "The Reeves", kind: kit.groupKinds[0]!.id, seat: "Thornmere" },
    ],
    peopleNames: [],
    events: [],
  }),
} as Omit<GameWorld, "world">;
const game: GameWorld = { ...recipe, world: compileGameWorld(recipe) };
const hollin = game.world.places.find((place) => place.name === "Hollin")!.id;
const thornmere = game.world.places.find((place) => place.name === "Thornmere")!.id;

const play = (...replies: string[]) => {
  const ledger: WorldLedgerEntry[] = [];
  for (const reply of replies) ledger.push(...readWorldLedger([applyWorldTags(reply, game, ledger)]));
  return worldPresent(game, ledger);
};
const saved =
  '[world: legend="The party held the bridge against the drowned king" place="Hollin" mood="praise" by="3"]';
const wait = (days: number) => `[world: days="${days}"]`;

// Told where it happened first, further off later, and in stone after three weeks.
assert.equal(worldTalesHere(game, play(saved), hollin).length, 0, "nobody sings of it the same evening");
const week = play(saved, wait(5));
assert.equal(worldTalesHere(game, week, hollin)[0]?.told, "true");
assert.deepEqual(worldMonuments(week), {});
const month = play(saved, wait(30));
assert.match(worldMonuments(month)[hollin]!, /held the bridge/u);
assert.equal(worldMonuments(month)[thornmere], undefined);
assert.equal(worldTalesHere(game, month, thornmere)[0]?.told, "grown", "word of it reached the next village");
assert.match(worldLegendLines(game, month, hollin).join("\n"), /statue to the party/u);
const journal = worldJournal(game, month, { name: "Hollin" });
assert.equal(journal.tales.length, 1);
assert.equal(journal.monuments[0]?.place, "Hollin");
assert.equal(
  journal.past.some((line) => line.includes("held the bridge")),
  false,
);
assert(
  worldJournal(game, play(saved, wait(200)), { name: "Hollin" }).past.some((line) => line.includes("held the bridge")),
);

// A betrayal is not forgiven: a move after a week, then not at once again, until amends or a settling.
const wronged = '[world: deed="betray" group="The Tollmen" note="sold their ledgers"]';
const moved = '[world: grudge="the tollmen" moved="put a price on their heads"]';
const lines = (...replies: string[]) => worldLegendLines(game, play(...replies), hollin).join("\n");
assert.match(lines(wronged), /Not forgiven: The Tollmen, over this: sold their ledgers/u);
assert.doesNotMatch(lines(wronged), /can make a move/u);
assert.match(lines(wronged, wait(8)), /The Tollmen can make a move/u);
assert.doesNotMatch(lines(wronged, wait(8), moved), /can make a move/u);
assert.match(lines(wronged, wait(8), moved, wait(30)), /a price on their heads, a friend/u);
assert.doesNotMatch(lines(wronged, wait(8), '[world: grudge="The Tollmen" end="settled"]'), /Not forgiven/u);
// Somebody the world does not list can hold one too; a move by nobody known is refused.
assert.match(lines('[world: grudge="Osric Vane" over="the duel at dawn"]'), /Osric Vane, over this: the duel at dawn/u);
assert.match(applyWorldTags('[world: grudge="Nobody" moved="x"]', game, []), /result="refused"/u);
// Prices follow what the story says, for as long as it says.
const dear = play('[world: dear="food" place="Hollin" days="21"]');
assert.equal(worldTownDearth(game, dear, hollin, 2)?.times.meal, 1.6);
// The days of a shortage are how long it lasts, and move no clock.
assert.equal(
  worldDaysTold(
    '[world: dear="water" place="Hollin" days="28" result="ok"] They ride on. [world: days="2" result="ok"]',
  ),
  2,
);
assert.equal(
  worldTownDearth(game, play('[world: dear="food" place="Hollin" days="7"]', wait(8)), hollin, 9)?.kind === "harvest",
  false,
);
const dry = worldTownDearth(game, play('[world: dear="water" place="Hollin" days="21"]'), hollin, 2);
assert.equal(worldDearthTimes(dry, "Clean Water"), 2.5);
assert.equal(worldDearthTimes(dry, "Bread"), 1);
assert.match(applyWorldTags('[world: dear="hats"]', game, []), /result="refused"/u);
// The tag with its name forgotten is still one, and is never shown.
const bare = '[grudge="Lu Kaifeng" over="Nothing; Lu blames Gu, and himself"]';
assert.match(applyWorldTags(bare, game, []), /^\[world: grudge="Lu Kaifeng".*result="ok"/u);
assert.equal(stripUnknownBracketTags(`He bows. ${bare}`).trim(), "He bows.");
assert.equal(stripUnknownBracketTags("A list [x = 3] stays."), "A list [x = 3] stays.");
console.info("Legends: tales, statues, the past, and grudges that make their move.");
