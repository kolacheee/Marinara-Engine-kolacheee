// A party member's 3D figure wears what their card says (packages/client/src/lib/figure-look.ts).
import assert from "node:assert/strict";
import { figureLook, figureLookQuery } from "../../../packages/client/src/lib/figure-look.js";
import { foeLook, toldFem } from "../../../packages/client/src/lib/told-look.js";

const medic = figureLook(
  "A tired paramedic in her thirties. She has dark brown hair in a messy bun, brown eyes and wears a grey hoodie over black jeans.",
);
assert.deepEqual(medic, {
  fem: true,
  hair: "messybun",
  hairColor: "#5a3a28",
  eyes: "#5a3a28",
  top: "hoodie",
  topColor: "#8a8a90",
  bottom: "jeans",
  bottomColor: "#2a2a30",
});
const marcus = figureLook(
  "Marcus is a stocky old man with a short grey beard and a navy baseball cap. He wears a red flannel shirt.",
);
assert.equal(marcus.fem, false);
assert.equal(marcus.old, true);
assert.equal(marcus.build, "wide");
assert.equal(marcus.beard, "full");
assert.equal(marcus.hat, "ballcap");
assert.equal(marcus.hatColor, "#2c3a5e");
assert.equal(marcus.top, "flannel");
assert.equal(marcus.topColor, "#b03a34");
assert.equal(marcus.hair, undefined, "a short beard is no short hair");
const recruit = figureLook("Young, heavyset, a flat cap over short hair, nicotine-stained fingers");
assert.deepEqual([recruit.hat, recruit.hair, recruit.build], ["flatcap", "bob", "wide"]);
assert.equal(figureLook("He never wears a hat and has no beard.").hat, undefined);
assert.equal(figureLook("He never wears a hat and has no beard.").beard, undefined);
assert.equal(figureLookQuery(""), "");
assert.equal(figureLookQuery("Loves rainy days."), "");
// Clothes of other settings than today's (Sonnet wuxia playtest, 2026-12-23: every companion wore the same white top).
const lin = figureLook(
  "A lean young swordsman with long black hair tied back. He dresses in grey-blue and indigo and carries a jian.",
);
assert.deepEqual(
  [lin.fem, lin.topColor, lin.bottomColor, lin.arm, lin.build],
  [false, "#5c7088", "#34406e", "jian", "slim"],
);
const bai = figureLook(
  "She has near-black hair in a braid and wears a crimson jacket over loose trousers, with a satchel.",
);
assert.deepEqual(
  [bai.top, bai.topColor, bai.hair, bai.hairColor, bai.extras],
  ["jacket", "#7a2a36", "plait", "#2c2630", ["satchel"]],
);
const ox = figureLook("Big Ox is a huge man with a shaven head and a wooden staff.");
assert.deepEqual([ox.build, ox.hair, ox.arm], ["huge", "bald", "staff"]);
assert.deepEqual(
  [figureLook("A clean-shaven man in white robes.").hair, figureLook("A man in white robes.").top],
  [undefined, "robe"],
);
assert.equal(figureLook("He has blue eyes and brown hair.").topColor, undefined);
// (Sonnet playtests, 2026-12-24)
assert.deepEqual(figureLook("Mustached Batter"), { beard: "tache", fem: false, arm: "bat" });
assert.equal(figureLook("Corin is a short brown-haired man who guards her sister. She taught him.").fem, false);
const thug = foeLook("Scarred Gray Hat", ["Two men step out, a lean one with a scarred chin."]);
assert.equal(thug?.fem, false, "told as two men");
assert.equal(toldFem("Zella", ['A thin young man looks up.\n\n[Zella] [main]: "Late."']), false);
assert.equal(toldFem("Mira", ["Mira nods to him. She smiles."]), true);
console.log("figure-look: ok");
