/**
 * A fight's board follows the place the Game Master described (an iron
 * arena and an underground cistern were fought on Plains boards).
 *
 *   - A scene word that is no scene is read for the place it names, then for the description.
 *   - Plains said of a place under a roof or underground is that place; plains said of open ground, and
 *     every other engine scene, stay as named.
 *   - A setting's own scene is kept as the setting says it.
 *   - The encounter route lays the board out by it.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import {
  WORLD_DEFAULT_BATTLEFIELDS,
  WORLD_STARTER_KITS,
  parseWorldKit,
  worldBattlefields,
  worldSceneForPlace,
  worldSceneLike,
  worldSceneTold,
} from "../../packages/shared/src/index.js";

const engine = WORLD_DEFAULT_BATTLEFIELDS;
const laidOut = (word: string, description: string) =>
  worldSceneLike(engine, worldSceneForPlace(engine, word, description));

// ── The playtest's two places ──
assert.equal(laidOut("plains", "A ring of iron plates, the Iron Arena, under a soot-black dome."), "castle");
assert.equal(laidOut("plains", "An underground cistern, knee-deep water between brick pillars."), "dungeon");
assert.equal(laidOut("arena", "The pit is ringed with iron bars."), "castle");
assert.equal(laidOut("cistern", ""), "dungeon");
assert.equal(laidOut("", "A flooded cistern far below the city."), "dungeon");
assert.equal(laidOut("Tavern", ""), "mansion");
assert.equal(laidOut("grotto", ""), "cave");
assert.equal(laidOut("", "Greywood"), "forest", "a place name alone (Sonnet screens playtest, 2026-12-24)");
assert.equal(laidOut("plains", "The old woods north of town."), "plains");

// ── Open ground and every other engine scene stay as named ──
assert.equal(laidOut("plains", "Rolling grassland under a wide sky."), "plains");
assert.equal(laidOut("plains", "The open field below the castle walls."), "plains");
assert.equal(laidOut("forest", "Old temple stones among the trees."), "forest");
assert.equal(laidOut("dungeon", "A great hall of the crypt."), "dungeon");
assert.equal(worldSceneForPlace(engine, "somewhere", "A foggy nowhere."), "somewhere", "nothing to read");
assert.equal(worldSceneForPlace(engine, "", ""), undefined);

// ── A setting's own scene is the setting's ──
const starter = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.id === "cyberpunk"));
assert.ok(starter.ok);
const cyber = worldBattlefields(starter.kit);
assert.equal(worldSceneForPlace(cyber, "Rooftop", "A rooftop above the old cistern."), "Rooftop");
assert.equal(worldSceneLike(cyber, worldSceneForPlace(cyber, "Sewer", "")), "dungeon");

// Aboard a ship or a station, also where nobody named a scene; a sailing ship's hold is none of it.
const opera = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.scenes?.some((one) => one.label === "Starship deck")));
assert.ok(opera.ok);
const space = worldBattlefields(opera.kit);
for (const place of ["Cargo bay four", "On the outer hull of Marrow Station", "Practice ring", ""])
  assert.equal(worldSceneTold(space, place), "spaceship", place);
assert.equal(worldSceneTold(space, "Asteroid caverns"), "cave");
assert.equal(worldSceneTold(engine, "The cargo hold"), undefined);
assert.equal(worldSceneTold(engine, "The airlock"), "spaceship");

const modern = parseWorldKit(
  WORLD_STARTER_KITS.find((kit) => kit.scenes?.some((one) => one.label === "Subway tunnel")),
);
assert.ok(modern.ok);
const today = worldBattlefields(modern.kit);
const seenAs = (word: string, description: string) =>
  worldSceneLike(today, worldSceneForPlace(today, word, description));
assert.equal(seenAs("Street", "A muddy logging lane between the pines"), "forest", "a lane in the woods is no street");
assert.equal(seenAs("Street", "The street beside the old woods"), "city");
assert.equal(seenAs("Street", "Under a flickering lamp"), "city");
assert.equal(seenAs("Basement", "The mill's cellar"), "dungeon", "a cellar is no crystal cave");

assert.equal(seenAs("Street", "The muddy riverbank below the treatment plant's pump hall"), "water");
assert.equal(seenAs("riverbank", ""), "water");
assert.equal(seenAs("Street", "The gravel riverbank under the street bridge"), "water");
assert.notEqual(seenAs("Street", "The street above the riverbank"), "water");
assert.equal(seenAs("Street", "A warehouse above the river bank"), "mansion", "the building is told first");
assert.equal(seenAs("", "The professor's lamplit study in Boston"), "mansion", "a study is a room");
assert.equal(seenAs("", "The study of a house on Ash Street"), "mansion");
assert.equal(seenAs("", "The alley behind the office"), "city");
assert.equal(laidOut("mansion", "The gravel bank beside a boat workshop"), "water");

// Told right outside a building, a fight is in the open (Sonnet V20 playtests to 2026-12-28).
assert.equal(seenAs("Warehouse", "In the snow outside the warehouse's loading door"), "city");
assert.equal(seenAs("Street", "The snowy porch of a brick workshop"), "city");
assert.equal(seenAs("", "The loading dock of a warehouse"), "city");
assert.equal(seenAs("", "Inside the warehouse, by its loading dock"), "mansion");
assert.equal(laidOut("mansion", "The great hall, dark outside the windows"), "mansion");

// ── The encounter setup lays the board out by it ──
const route = readFileSync(
  fileURLToPath(new URL("../../packages/server/src/services/game/combat-encounter.service.ts", import.meta.url)),
  "utf8",
);
assert.match(route, /worldSceneForPlace\(\s*gameWorldBattlefields\(chatMeta\)/);

// The riverbank the story last named holds, though the setup speaks of the street above; a warehouse is still inside.
const bank = "North Branch riverbank, Goose Island";
assert.equal(
  worldSceneLike(engine, worldSceneForPlace(engine, "city", "Under the Division Street bridge.", bank)),
  "water",
);
assert.equal(worldSceneLike(engine, worldSceneForPlace(engine, "forest", "Bare trees over the ice.", bank)), "water");
assert.notEqual(worldSceneLike(engine, worldSceneForPlace(engine, "city", "Inside the warehouse.", bank)), "water");

console.log("world-fight-scene-place: ok");
