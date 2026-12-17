// Dump the Engine's generated dungeon maps (shared generateDungeonMap), one per set, for the 3D dungeon preview page.
// usage: node <tsx cli> dump.ts <seed> <size> <outDir>
import { writeFileSync } from "node:fs";
import { DUNGEON_SETS, generateDungeonMap } from "../../../packages/shared/src/index.js";

const [seedText = "7", size = "medium", out = "maps"] = process.argv.slice(2);
for (const set of DUNGEON_SETS) {
  const map = generateDungeonMap(set.id, Number(seedText), size as "medium");
  writeFileSync(`${out}/${set.id}-${seedText}.json`, JSON.stringify(map));
  console.log(set.id, map.width, map.height, map.entrance);
}
