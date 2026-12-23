// A party member's 3D figure wears what their card says (packages/client/src/lib/figure-look.ts).
import assert from "node:assert/strict";
import { figureLook, figureLookQuery } from "../../packages/client/src/lib/figure-look.js";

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
console.log("figure-look: ok");
