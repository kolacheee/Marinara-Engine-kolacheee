// Dump a real compiled world (shared worldgen) to JSON for the 3D overworld prototype page, through the same
// shared worldOverworld3dData the Engine's 3D view uses.
// usage: node <tsx cli> dump.ts <kitId> <seed> <out.json>
import { writeFileSync } from "node:fs";
import {
  WORLD_STARTER_KITS, checkWorldBrief, compileWorld, parseWorldKit, worldOverworld3dData, type GameWorld,
} from "../../../packages/shared/src/index.js";

const [kitId = "high_fantasy", seedText = "21", out = "world.json"] = process.argv.slice(2);
const starter = WORLD_STARTER_KITS.find((k) => k.id === kitId)!;
const parsed = parseWorldKit(starter);
if (!parsed.ok) throw new Error("kit");
const kit = parsed.kit;
const names = ["Ashby","Wending","Calder","Ravel","Brennock","Sallow","Merrow","Tarn","Hale","Oakes","Vell","Corbin","Dunmere","Hollin","Thornmere","Larkfield","Esk","Wyre"];
const checked = checkWorldBrief(kit, {
  briefVersion: 1, premise: "x",
  placeNames: kit.cultures.map((c) => ({ culture: c.id, names })),
  peopleNames: kit.cultures.map((c) => ({ culture: c.id, given: ["Ama","Tobin"], family: ["Holt","Drey"], order: "given-family" as const })),
});
if (!checked.ok) throw new Error("brief");
const seed = Number(seedText);
const world = compileWorld({ seed, kit, brief: checked.brief });
const game: GameWorld = { kit, seed, grounding: "expand", brief: checked.brief, world };
const data = { ...worldOverworld3dData(game), kit: kitId };
writeFileSync(out, JSON.stringify(data));
console.log(kitId, seed, world.width, world.height, "places", world.places.length, "sites", data.places.filter((p) => p.site).length, "lost", data.lost.length);
