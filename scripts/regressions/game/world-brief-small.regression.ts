// A small world has no more settlements than its size says, however many the model names.
import assert from "node:assert/strict";
import { WORLD_STARTER_KITS, compileGameWorld, parseWorldKit } from "../../../packages/shared/src/index.js";
import {
  buildWorldBriefPrompt,
  readWrittenWorldBrief,
} from "../../../packages/server/src/services/game/world-brief-writer.js";

const parsed = parseWorldKit({ ...WORLD_STARTER_KITS.find((each) => each.id === "high_fantasy")!, scale: "town" });
assert.ok(parsed.ok);
const { kit } = parsed;
const layer = kit.layers.find((each) => each.settlements)!.id;
const names = ["Ashford", "Millbrook", "Harrowgate", "Pennywick", "Linnet Head", "Tallowick"];
const written = {
  premise: "A fishing valley.",
  places: names.map((name) => ({
    name,
    layer,
    size: kit.sizes[0]!.id,
    tags: [],
    ...(name === "Tallowick" ? { start: true } : {}),
  })),
  groups: [{ name: "The Red Hand", kind: kit.groupKinds[0]!.id, seat: "Linnet Head" }],
};
const settled = (canon: Parameters<typeof readWrittenWorldBrief>[2] = []) => {
  const read = readWrittenWorldBrief(kit, written, canon);
  assert.ok(read.ok, JSON.stringify(read));
  const world = compileGameWorld({ kit, seed: 5, grounding: "expand", brief: read.brief });
  return world.places.filter((place) => place.rank !== undefined).map((place) => place.name);
};
assert.deepEqual(new Set(settled()), new Set(["Tallowick", "Ashford", "Millbrook", "Harrowgate"]));
const lore = names.slice(0, 5).map((name) => ({ name, layer, tags: [] }));
assert.equal(lore.filter(({ name }) => settled(lore).includes(name)).length, 5, "the player's own lore is all kept");
const asked = { kit, genre: "", setting: "A valley.", tone: "" };
assert.match(buildWorldBriefPrompt(asked).system, /never more than 4/);
assert.match(buildWorldBriefPrompt({ ...asked, kit: { ...kit, scale: "region" } }).system, /Write 8 to 30 places/);
console.log("world-brief-small: ok");
