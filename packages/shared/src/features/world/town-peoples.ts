// ──────────────────────────────────────────────
// Who lives in a settlement besides humans: the peoples the world's brief names, as figures the 3D town can
// draw. A world that names none keeps its setting's usual mix; one without magic, or on Earth, has only humans.
// ──────────────────────────────────────────────

import type { WorldPlace } from "./compile.js";
import { worldAnimalFigure, worldAnimalPeople, worldAnimalRace } from "./animal-figures.js";
import { worldHasMagic, worldKitArtFamily } from "./art-family.js";
import type { GameWorld } from "./game-world.js";
import { worldPeoples, worldPeoplesNear } from "./peoples.js";

/** The 3D figures' peoples (client lib/hd2d/folk3d/peoples.js), by the words a setting calls them. */
const FIGURE_WORDS: ReadonlyArray<readonly [string, RegExp]> = [
  ["elf", /\b(?:half-?)?(?:elf|elves|elven|elvish)\b/iu],
  ["shadowfolk", /\b(?:drow|dark elves|shadow[- ]?(?:folk|people))\b/iu],
  ["dwarf", /\b(?:dwarf|dwarves|dwarfs|dwarven)\b/iu],
  ["halfling", /\b(?:halflings?|hobbits?)\b/iu],
  ["gnome", /\b(?:gnomes?|gnomish)\b/iu],
  ["giantkin", /\b(?:giants?|giant-?kin|goliaths?)\b/iu],
  ["orc", /\b(?:half-?)?(?:orcs?|orcish)\b/iu],
  ["goblin", /\b(?:hob)?goblins?\b/iu],
  ["troll", /\btrolls?\b/iu],
  ["tiefling", /\btieflings?\b/iu],
  ["demon", /\b(?:demons?|devils?)\b/iu],
  ["celestial", /\b(?:celestials?|aasimar|angels?)\b/iu],
  ["fae", /\b(?:fae|fey|fair[- ]folk|sidhe)\b/iu],
  ["fairy", /\b(?:fairy|fairies|faeries?|pixies?|sprites?)\b/iu],
  ["vampire", /\bvampires?\b/iu],
  ["undead", /\b(?:undead|skeletons?)\b/iu],
  ["dryad", /\b(?:dryads?|nymphs?)\b/iu],
  ["treefolk", /\b(?:tree-?folk|ents?|treants?)\b/iu],
  ["fungal", /\b(?:fungal|fungus|mushroom)\b/iu],
  ["ooze", /\b(?:oozes?|slimes?)\b/iu],
  ["elemental", /\b(?:elementals?|genasi)\b/iu],
  ["construct", /\b(?:golems?|constructs?|warforged)\b/iu],
  ["oni", /\boni\b/iu],
  ["catfolk", /\b(?:cat|feline)[- ]?(?:folk|people|kin)\b|\b(?:nekomata|tabaxi|felines?)\b/iu],
  ["foxfolk", /\bfox(?:es)?[- ]?(?:folk|people|kin|spirits?)\b|\b(?:kitsune|huli jing)\b/iu],
  ["wolfkin", /\bwol(?:f|ves)[- ]?(?:folk|people|kin)\b|\bwere-?wol(?:f|ves)\b/iu],
  ["rabbitfolk", /\b(?:rabbit|hare)[- ]?(?:folk|people|kin)\b|\bharengon\b/iu],
  ["mousefolk", /\b(?:mouse|rat)[- ]?(?:folk|people|kin)\b/iu],
  ["satyr", /\b(?:satyrs?|fauns?)\b/iu],
  ["centaur", /\bcentaurs?\b/iu],
  ["minotaur", /\bminotaurs?\b/iu],
  ["naga", /\b(?:nagas?|snake[- ]?(?:folk|people))\b/iu],
  ["merfolk", /\b(?:mer-?folk|mermaids?|tritons?)\b/iu],
  ["birdfolk", /\b(?:bird|raven|crow)[- ]?(?:folk|people|kin)\b|\b(?:avians?|aarakocra|kenku|tengu)\b/iu],
  ["lizardfolk", /\b(?:lizard[- ]?(?:folk|people|men)|reptilians?|saurians?)\b/iu],
  ["dragonborn", /\b(?:dragon-?born|dragon[- ]?(?:folk|kin))\b/iu],
  ["kobold", /\bkobolds?\b/iu],
  ["frogfolk", /\b(?:(?:frog|toad)[- ]?(?:folk|people)|amphibians?|bullywugs?)\b/iu],
  ["turtlefolk", /\b(?:(?:turtle|tortoise)[- ]?(?:folk|people)|tortles?|kappas?)\b/iu],
  ["beastfolk", /\b(?:beast[- ]?(?:folk|people|kin|men)|therianthropes?)\b/iu],
  ["android", /\b(?:androids?|replicants?|synthetics?|synths?)\b/iu],
  ["robot", /\b(?:robots?|robotic|automatons?)\b/iu],
  ["grey", /\bgr[ea]ys\b/iu],
  ["insectoid", /\b(?:insectoids?|insect|hive species|mantis)\b/iu],
  ["cephalopod", /\b(?:cephalopods?|octop\w+|squid)\b/iu],
  ["crystalline", /\b(?:crystalline|crystal (?:beings|species))\b/iu],
  ["aquatic", /\b(?:aquatic|amphibious)\b/iu],
  ["mutant", /\bmutants?\b/iu],
];

/** Peoples a premise names as neighbours; the rest it tells of are as often what the party fights. */
const NEIGHBOURLY = new Set([
  "elf",
  "dwarf",
  "halfling",
  "gnome",
  "tiefling",
  "dragonborn",
  "catfolk",
  "foxfolk",
  "android",
]);

const HUMANS_ONLY =
  /\b(?:only humans|humans only|all[- ]human|humans are the only|no (?:non-?humans?|other (?:races|peoples|species)|elves))\b/iu;

/** Where magic is a rumour, so are winged and horned neighbours, unless the setting names them (Sonnet army playtest,
 *  2026-12-26). */
const MAGIC_RARE =
  /\b(?:(?:low|little|no|rare|scarce|almost no)[- ]magic|magic (?:is|has (?:become|grown)|has all but|remains) (?:very |all but |almost |mostly )?(?:rare|scarce|gone|vanished|forgotten|a rumou?r|dying|unknown)|magic[^.;]{0,12}\b(?:rare|scarce)\b)/iu;

/** The figures' names for the peoples a text speaks of. */
export function worldFigurePeoples(text: string): string[] {
  return FIGURE_WORDS.filter(([, words]) => words.test(text)).map(([people]) => people);
}

const plain = (name: string) => name.toLowerCase().replace(/^the /, "");

/**
 * The peoples of one settlement's streets for the 3D town: which, those living nearby more often, and what share
 * of its homes is theirs (the setting's usual share when left out). Null: the setting's usual mix.
 */
export function worldTownPeoples(game: GameWorld, place: WorldPlace): { share?: number; races: string[] } | null {
  const { kit, world, brief } = game;
  const animals = worldAnimalPeople(game);
  if (animals) return { share: 1, races: animals.map(worldAnimalRace) };
  if (HUMANS_ONLY.test(brief.premise)) return { races: [] };
  const written = new Map(brief.peoples.map((people) => [plain(people.name), people]));
  const settled = worldPeoples(kit, world, brief.peoples).filter(
    (people) => people.stance !== "hostile" && written.has(plain(people.name)),
  );
  const near = new Set(worldPeoplesNear(settled, place).map((people) => people.id));
  const races: string[] = [];
  let neighbours = false;
  for (const people of settled) {
    const said = written.get(plain(people.name))!;
    // What they are called decides; how they look only helps when that says nothing the figures know.
    const named = worldFigurePeoples(`${said.name} ${said.kind}`);
    const animal = worldAnimalFigure(said.kind) ?? worldAnimalFigure(said.name);
    const found = named.length
      ? named
      : animal
        ? [worldAnimalRace(animal)]
        : worldFigurePeoples([said.form, said.note].filter(Boolean).join(" "));
    if (near.has(people.id) && found.length) neighbours = true;
    for (let times = near.has(people.id) ? 3 : 1; times > 0; times--) races.push(...found);
  }
  for (const race of worldFigurePeoples(brief.premise))
    if (NEIGHBOURLY.has(race) && !races.includes(race)) races.push(race);
  if (races.length) return neighbours ? { share: 0.4, races } : { races };
  // Without magic a medieval or wuxia land has no elves or fox people, and Earth has none either.
  const family = worldKitArtFamily(kit);
  const oldLand = !["modern", "jazz_age", "scifi", "wasteland"].includes(family ?? "");
  return brief.earth || (oldLand && (!worldHasMagic(kit) || MAGIC_RARE.test(brief.premise))) ? { races: [] } : null;
}
