/** A player with no persona is shown in fights by the name the world's maker gave them, and keeps "Player" as their key. */
import assert from "node:assert/strict";
import { withPlayerShownAs } from "../../../packages/client/src/lib/player-shown-as.js";

const fight = {
  party: [{ id: "p0", name: "Player", side: "player", hp: 4 }],
  log: [{ text: "Player strikes.", message: { key: "hit", params: { actor: "Player", target: "Players' Hall" } } }],
  sheets: { Player: { wounds: null } },
};
const shown = withPlayerShownAs(fight, "Mara Venn");
assert.equal(shown.party[0]!.name, "Mara Venn");
assert.equal(shown.party[0]!.side, "player");
assert.deepEqual(shown.log[0]!.message.params, { actor: "Mara Venn", target: "Players' Hall" });
assert.deepEqual(shown.sheets, { Player: { wounds: null } }, "keys stay the game's own");
assert.equal(fight.party[0]!.name, "Player", "what goes back to the game is not touched");
assert.equal(withPlayerShownAs(fight, undefined), fight);
console.log("player shown as: ok");
