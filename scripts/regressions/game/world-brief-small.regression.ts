// A small world has no more settlements than its size says, however many the model names.
import assert from "node:assert/strict";
import {
  WORLD_STARTER_KITS,
  compileGameWorld,
  parseWorldKit,
  worldAsksShore,
  worldTerrainEntries,
} from "../../../packages/shared/src/index.js";
import {
  buildWorldBriefPrompt,
  readWrittenWorldBrief,
} from "../../../packages/server/src/services/game/world-brief-writer.js";
import { readWrittenWorldKit } from "../../../packages/server/src/services/game/world-kit-writer.js";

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
// What a model writes for "none" costs no second round, and a fight's places have no ids (live playtest, 2026-12-31).
const blank = readWrittenWorldBrief(kit, {
  ...written,
  war: null,
  places: written.places.map((place) => ({
    start: false,
    parent: null,
    ...place,
    tags: kit.placeTags.slice(0, 5).map((tag) => tag.id),
  })),
});
assert.ok(blank.ok, JSON.stringify(blank));
const scened = readWrittenWorldKit({ ...kit, scenes: [{ id: "shrine", label: "ruined shrine", like: "ruins" }] });
assert.ok(scened.ok, JSON.stringify(scened));
assert.deepEqual(scened.kit.scenes, [{ label: "ruined shrine", like: "ruins" }]);
const lore = names.slice(0, 5).map((name) => ({ name, layer, tags: [] }));
assert.equal(lore.filter(({ name }) => settled(lore).includes(name)).length, 5, "the player's own lore is all kept");
const asked = { kit, genre: "", setting: "A valley.", tone: "" };
assert.match(buildWorldBriefPrompt(asked).system, /never more than 4/);
assert.match(buildWorldBriefPrompt({ ...asked, kit: { ...kit, scale: "region" } }).system, /Write 8 to 30 places/);

// A fishing village stands by the water, where the land has any (live playtest, 2026-12-31).
{
  assert.ok(worldAsksShore(["Dole Head", "The lighthouse keeper's village"]) && worldAsksShore(["x", "fishing_port"]));
  assert.ok(!worldAsksShore(["Bayton", "An important support post, seat of the spaceport"]));
  const water = new Set(
    worldTerrainEntries(kit)
      .filter((entry) => entry.kind === "water")
      .map((entry) => entry.id),
  );
  const away = (note: string) => {
    let sum = 0;
    let worlds = 0;
    for (let seed = 1; seed <= 24; seed++) {
      const read = readWrittenWorldBrief(kit, { ...written, places: [{ ...written.places[5]!, note }] }, []);
      assert.ok(read.ok);
      const { ground, terrain, width, places } = compileGameWorld({
        kit,
        seed,
        grounding: "expand",
        brief: read.brief,
      });
      const cells = [...ground].flatMap((each, cell) => (water.has(terrain[parseInt(each, 36)]!) ? [cell] : []));
      if (!cells.length) continue;
      const { x, y } = places.find((place) => place.name === "Tallowick")!.at;
      sum += Math.min(...cells.map((cell) => Math.hypot((cell % width) - x, Math.floor(cell / width) - y)));
      worlds++;
    }
    return sum / worlds;
  };
  const [shore, inland] = [away("A fishing village."), away("A quiet village.")];
  assert.ok(shore < 3 && shore < inland, `${shore} cells from the water against ${inland}`);
  console.log(`shore ${shore.toFixed(1)}, any ${inland.toFixed(1)}`);
}
console.log("world-brief-small: ok");
