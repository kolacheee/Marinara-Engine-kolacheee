// Dump a real compiled world (shared worldgen) to JSON for the 3D overworld prototype.
// usage: node <tsx cli> dump.ts <kitId> <seed> <out.json>
import { writeFileSync } from "node:fs";
import {
  WORLD_STARTER_KITS, checkWorldBrief, compileWorld, parseWorldKit, worldGroundLooks, worldGroundCells,
  worldSites, worldHistory, worldKitArtFamily, type GameWorld,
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
const looks = worldGroundLooks(game);
const cells = worldGroundCells(world);
const water = world.terrain.map((id) => (kit.terrain?.find((e) => e.id === id)?.kind ?? "open") === "water");
const sites = new Set(worldSites(game).map((p) => p.id));
let lost: unknown[] = [];
try { lost = worldHistory(game).lost; } catch (e) { console.error("history", e); }
const data = {
  kit: kitId, family: worldKitArtFamily(kit), seed, width: world.width, height: world.height,
  look: Array.from(cells, (c) => looks[c]), wet: Array.from(cells, (c) => (water[c] ? 1 : 0)),
  terrain: world.terrain,
  places: world.places.map((p) => ({ id: p.id, name: p.name, at: p.at, layer: p.layer, depth: p.depth, parentId: p.parentId,
    size: p.size, rank: p.rank, prosperity: p.prosperity, tags: p.tags, site: sites.has(p.id), culture: p.culture })),
  sizes: kit.sizes?.map((s: any) => s.id),
  links: world.links, rivers: world.rivers ?? [], resources: world.resources ?? [], lost, startId: world.startId,
};
writeFileSync(out, JSON.stringify(data));
console.log(kitId, seed, world.width, world.height, "places", world.places.length, "settl", world.places.filter((p) => p.rank !== undefined).length, "sites", sites.size, "lost", lost.length);
