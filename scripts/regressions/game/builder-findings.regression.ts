/**
 * What test builders ran into in games made with Pixelforge (2026-12-31): a trap that hurt nobody, a companion's quest
 * that waited for the companion it brings, and a world held in autumn that began in spring.
 */
import assert from "node:assert/strict";
import {
  MARINARA_PARTY_TEMPERAMENTS,
  WORLD_STARTER_KITS,
  createMarinaraCardProgression,
  gameDungeonUseLine,
  marinaraEnemyFamilyByName,
  parseGameNarrationSegments,
  parseWorldKit,
  storyAsPlayed,
  worldDateSaid,
  worldKitStarted,
  type StoryScript,
} from "../../../packages/shared/src/index.js";
import { marinaraDrawnAs } from "../../../packages/shared/src/features/marinara-bestiary.js";
import { trapHarm } from "../../../packages/server/src/services/game/game-traps.js";
import { readMarinaraVitals } from "../../../packages/server/src/services/game/marinara-fight-start.service.js";

// ── A trap ──
const progression = createMarinaraCardProgression({
  gameId: "g",
  card: { name: "Bo", class: "Fighter" },
  temperament: MARINARA_PARTY_TEMPERAMENTS[0],
});
const game = {
  gameSetupConfig: { marinaraClasses: true },
  gameCharacterCards: [{ name: "Bo", marinara: progression }],
};
const dart = { what: "A dart: 1d6 damage", dc: 14 };
const hurt = trapHarm(game, dart, () => 3)!;
assert.match(hurt.said, /^Bo did not get clear of it .* and lost 3 HP\.$/);
assert.equal(readMarinaraVitals(hurt.cards![0]!)!.hpLost, 3);
assert.match(trapHarm(game, dart, () => 20)!.said, /^Bo got clear of it/);
assert.equal(
  trapHarm(game, { what: "A bell rings", dc: 14 }, () => 1),
  null,
);
assert.equal(
  trapHarm({ ...game, gameRuleset: { id: "x" } }, dart, () => 1),
  null,
);

// ── A chest named with its article ──
assert.match(
  gameDungeonUseLine({ ok: true, name: "The Founder's Hoard", holds: [] } as never),
  /^They opened the Founder's Hoard and found it empty\.$/,
);

// ── A companion's quest that brings the companion begins without them; another waits ──
const story = (reward: unknown[]) =>
  storyAsPlayed({
    storyVersion: 1,
    flags: [],
    events: [],
    knowledge: [],
    cutscenes: [],
    endings: [],
    companions: [],
    choices: [],
    checks: [],
    twists: [],
    fights: [],
    quests: [
      {
        id: "favor",
        title: "A favor",
        companion: "p1-e1",
        begins: { on: "start" },
        steps: [{ text: "Help Priya.", done: { on: "gm" } }],
        reward,
      },
    ],
  } as unknown as StoryScript);
assert.ok(!JSON.stringify(story([{ recruit: "p1-e1" }])).includes('"party":"p1-e1"'));
assert.ok(JSON.stringify(story([])).includes('"party":"p1-e1"'));

// ── A world it is always autumn in begins in autumn ──
const kit = parseWorldKit(WORLD_STARTER_KITS.find((each) => each.id === "high_fantasy")!);
assert.ok(kit.ok);
assert.match(worldDateSaid(worldKitStarted(kit.kit, "", "autumn"), 1), /autumn/);

// ── A foe with a name of its own is drawn as what it is ──
const bones = marinaraEnemyFamilyByName("Barrow Bones", "high_fantasy");
assert.equal(marinaraDrawnAs(bones, "high_fantasy", 1).drawnAs, "Barrow Bones");

// ── A written intro stays as written ──
const intro = '"It was here at six," Nell Okafor says, not looking at anyone. "I signed it."';
assert.deepEqual(
  parseGameNarrationSegments({ id: "m", content: intro }).map((each) => each.content),
  [intro],
);

console.log("builder-findings: ok");
