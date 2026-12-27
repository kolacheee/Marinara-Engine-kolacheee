// A night the story lets pass rests a ruleset's sheets, though the Game Master writes no rest for it.
import assert from "node:assert/strict";

import { parseRulesetDefinition, rulesetNights } from "../../../packages/shared/src/index.js";

import { fiveEText } from "../fixtures/ruleset-harness.js";
import { makeTempStore } from "../fixtures/temp-store.js";
const store = makeTempStore("night-told");
const { rulesetNightToldTags } = await import("../../../packages/server/src/services/game/game-world-rules.service.js");

try {
  const parsed = parseRulesetDefinition(JSON.parse(fiveEText));
  assert.ok(parsed.ok, parsed.ok ? "" : parsed.issues.join("; "));
  const definition = parsed.definition;
  assert.deepEqual(
    rulesetNights({ ...definition, world: undefined }).map((night) => night.rest),
    ["long"],
    "a ruleset that names no night rests as its long rest does",
  );
  const cards = [
    { name: "Bram", build: { fields: {} } },
    { name: "Isolde", build: { fields: {} } },
  ];
  const tags = (content: string, asked = "") => rulesetNightToldTags(definition, cards, content, asked);
  const lost = "OUTCOME: DEFEAT (after 3 rounds)\nParty: Bram (0/12 HP)";
  assert.equal(tags("They ask about the ford."), "");
  assert.match(
    tags('[world: hours="48"] The cellar door opens.', lost),
    /who="Bram" op="rest" rest="long".*who="Isolde"/u,
  );
  assert.equal(tags('[world: hours="2"] The cellar door opens.', lost), "", "two hours are no night");
  assert.equal(
    tags('[world: hours="48"] [sheet: who="party" op="rest" rest="short"] The cellar door opens.', lost),
    "",
    "a rest the reply writes itself is the only one",
  );
} finally {
  store.remove();
}
