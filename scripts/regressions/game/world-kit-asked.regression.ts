// The setting the player's own words ask for, before they pick one: "Chicago, 1998" is no fantasy game.
import assert from "node:assert/strict";
import { worldKitAsked } from "../../../packages/shared/src/index.js";

const asks: Array<[string, string | null, string?]> = [
  ["Chicago, 1998. A city of secrets.", "modern_day"],
  ["Chicago, 1998. A city of secrets.", "modern_supernatural", "The World of Darkness in the modern nights: vampires"],
  ["", "modern_supernatural", "The World of Darkness on the eve of the Apocalypse: werewolves"],
  ["London in 1926", "the_1920s"],
  ["", "the_1920s", "Investigators, in the 1920s unless the player says otherwise."],
  ["A modern-day hospital drama", "modern_day", "Investigators, in the 1920s unless the player says otherwise."],
  ["Vampires in New Orleans", "modern_supernatural"],
  ["A starship lost between galaxies", "space_opera"],
  ["Salvagers on a drowned colony world, with lasers and hydrofoils", "space_opera"],
  ["A sci-fi mystery on a mining moon", "space_opera"],
  ["Robots build cars in a modern city", "modern_day"],
  ["The planet has two moons, and elves live on it", "high_fantasy"],
  ["Survivors in the wasteland, 2077", "post_apocalyptic"],
  ["The elven kingdom borders a wasteland", "high_fantasy"],
  // a zombie game is the overgrown city of today, not a Mad Max desert (user question 2027-01-01)
  ["A zombie apocalypse in the Midwest, five years after the outbreak", "zombie_outbreak"],
  ["Survivors of the walking dead hole up in a mall", "zombie_outbreak"],
  ["Vampires and a zombie in New Orleans", "modern_supernatural"],
  ["A necromancer's zombie plague sweeps the elven kingdom", "high_fantasy"],
  // nuclear winter and the drowned world have looks of their own (sub-settings plan)
  ["Twenty years of nuclear winter, survivors in bunkers", "nuclear_winter"],
  ["The seas rose and swallowed the coast; we live on rooftops", "drowned_world"],
  ["A drowned world of boat clans", "drowned_world"],
  // the haunted kits (sub-settings plan)
  ["Gothic horror: hunting vampires across a land of fog and graveyards", "gothic_horror"],
  ["A small-town horror story, kids keep going missing by the lake", "small_town_horror"],
  ["Vampires in Chicago, 1998", "modern_supernatural"],
  // the Wild West (sub-settings plan)
  ["A Wild West game: outlaws, a sheriff and a dusty frontier town", "wild_west"],
  ["Cowboys driving cattle to Abilene", "wild_west"],
  ["A samurai game: a ronin wanders the Sengoku wars", "feudal_japan"],
  ["Space horror aboard a derelict station where the crew went missing", "derelict_space"],
  ["A salvage crew boards a derelict freighter", "derelict_space"],
  ["Victorian London: fog, gaslight and a detective", "victorian"],
  ["A steampunk adventure among mill towns", "victorian"],
  ["Vikings raiding along the fjords for the jarl", "norse_saga"],
  ["Arabian nights: djinn, sultans and a thief in the souk", "arabian_nights"],
  ["Pirates and buccaneers on the Caribbean islands", "pirate_isles"],
  ["Space pirates raiding star ships", "space_opera"],
  ["Ninja and the shogun's castle in Edo-period Japan", "feudal_japan"],
  ["A yangban scholar in Joseon-era Hanyang, with dokkaebi in the hills", "joseon_korea"],
  ["Historical Korea: a hwarang knight of Goryeo", "joseon_korea"],
  ["A wasteland after the bombs", "post_apocalyptic"],
  ["A quiet jianghu tale", "wuxia_xianxia"],
  ["The realm of Eldoria in the year 1405", null],
  ["A small village by a lake", null],
  [
    "A border town",
    null,
    "Any place and time: settle the Tech Level first (3 for knights, 8 for today, 10 for starships).",
  ],
  ["A gang of thieves", null, "Gothic heists amid ghosts and rival crews."],
];
for (const [text, kit, ruleset] of asks) assert.equal(worldKitAsked(text, ruleset), kit, `${text} / ${ruleset ?? ""}`);
