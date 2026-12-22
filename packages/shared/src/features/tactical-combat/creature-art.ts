// A creature's art in a fight (design-game-creature-art.md): which of a creature pack's creatures a
// fighter is (its bestiary entry first, then its name), which of its looks it wears (the same one every
// time), which way it faces, and how big it is drawn. Never read by a fight's rules.
import type { CreatureFacing, CreaturePack, CreaturePackCreature } from "../world/creature-pack.js";
import { rulesetAirborne } from "../ruleset-combat/grid.js";
import type { RulesetCombatant } from "../ruleset-combat/types.js";
import type { TacticalGrid } from "./types.js";

/** A name or a ref as a Game Master writes it: case and punctuation set aside, as a bestiary is searched. */
function plainly(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

/** A name without a trailing number or letter: "Goblin 2" and "Goblin A" are goblins. Trimmed by hand,
 *  not by a regular expression, so a long run of digits costs one pass. */
function unnumberedName(name: string): string {
  let end = name.trimEnd().length;
  // "Gnatcam B": one capital letter after a space tells same-named fighters apart
  if (end > 2 && name[end - 2] === " " && name.charCodeAt(end - 1) >= 65 && name.charCodeAt(end - 1) <= 90)
    return name.slice(0, end - 2).trimEnd();
  const digitsEnd = end;
  while (end > 0 && name.charCodeAt(end - 1) >= 48 && name.charCodeAt(end - 1) <= 57) end--;
  if (end === digitsEnd) return name.trimEnd();
  if (end > 0 && name[end - 1] === "#") end--;
  return name.slice(0, end).trimEnd();
}

/** Whether a fight's ruleset is the one a three-part ref names: its id, or its id under a community
 *  namespace ("someone:5e-2014"). */
function sameRuleset(rulesetId: string | undefined, named: string): boolean {
  if (!rulesetId) return false;
  const wanted = named.toLowerCase();
  const id = rulesetId.toLowerCase();
  return id === wanted || id.endsWith(`:${wanted}`) || id.endsWith(`/${wanted}`);
}

export interface CreatureArtFor {
  /** A ruleset fighter's bestiary entry, when it was made from one. */
  /** `from`: the lender's ruleset and catalog, for a creature out of a borrowed catalog (1.220). */
  creature?: { catalogId: string; entryId: string; from?: { ruleset: string; catalog: string } };
  /** The fight's ruleset, for a ref that names one. */
  rulesetId?: string;
  /** Its name in the fight ("Goblin 2"). */
  name: string;
}

// Conservative built-in shapes for names invented by the GM. Match the final noun (or a
// named spawn), never substrings such as "Dronekeeper" or a person's "Drone Pilot".
// Exact aliases and catalog refs above this fallback remain authoritative. Keeping
// this in the built-in pack leaves Experience/library matching and precedence intact.
const BUILT_IN_SHAPES: ReadonlyArray<readonly [RegExp, string]> = [
  [/\b(?:carrion crawlers?|carrion things?)$/, "carrion-crawler"],
  [/\b(?:veiled haunts?|(?:funeral|spectral) veils?)$/, "veiled-haunt"],
  [/\b(?:(?:bonfire|fire) hearts?|living bonfires?)$/, "bonfire-heart"],
  [/\b(?:fault ?line cores?|living geodes?)$/, "faultline-core"],
  [/\b(?:sparring|training|wooden) dumm(?:y|ies)$/, "sparring-dummy"],
  [/\bbronze (?:idols?|guardians?|arhats?)$/, "bronze-idol"],
  [/\b(?:cyber|robotic|mechanical) (?:wolves|wolf)$/, "leashless-hunter"],
  [/\b(?:thorn|bramble|briar) beasts?$/, "thorn-beast"],
  [/\b(?:cloud beasts?|(?:cloud|mist) rams?)$/, "cloud-ram"],
  [/\bphoenix(?:es)?$/, "jade-phoenix"],
  [/\b(?:rubble (?:giants?|golems?)|stone hulks?)$/, "rubble-giant"],
  [/\byakshas?$/, "mountain-yaksha"],
  [/\b(?:corpses?|gravewalkers?|charnel walkers?)$/, "zombie"],
  [/\bskeletons?$/, "skeleton"],
  [/\bghouls?$/, "ghoul"],
  [/\b(?:gorgers?|corpse eaters?|morgue eaters?|bone gnawing fiends?)$/, "crypt-gorger"],
  [/\bblack eyed (?:strays?|dogs?)$/, "black-eyed-stray"],
  [/\b(?:moonsick strays?|moon wolves|moon wolf|lycan beasts?)$/, "moonsick-stray"],
  [/\b(?:armou?red grazers?|ridge hulks?|armou?red rhinos?)$/, "ridge-hulk"],
  [/\b(?:xenomorphs?|chitin stalkers?|alien predators?)$/, "brood-apex"],
  [/\b(?:(?:cave|blind) salamanders?|pale stalkers?|tunnel lurkers?)$/, "tunnel-lurker"],
  [/\bwyrms?$/, "crater-wyrm"],
  [/\b(?:rat (?:broods?|colonies|colony)|rodent broods?)$/, "tunnel-brood"],
  [/\b(?:crystal|prism) seraphs?$/, "prism-seraph"],
  [/\b(?:will o (?:the )?wisps?|memory (?:lights?|orbs?)|remembering lights?)$/, "remembering-light"],
  [/\b(?:ghost|spectral|haunted|derelict) choirs?$/, "derelict-choir"],
  [/\b(?:cold spots?|frost haunts?)$/, "cold-spot"],
  [/\b(?:bargain fiends?|winged devils?|bat fiends?)$/, "bargain-fiend"],
  [/\b(?:mutant|ash|cinder|scorched) bears?$/, "ashback"],
  [/\bred kites?$/, "red-kite"],
  [/\bswans?$/, "territorial-swan"],
  [/\b(?:vane gliders?|alien skimmers?|stormskimmers?)$/, "vane-glider"],
  [/\b(?:sand ?worms?|dune worms?|dune swallowers?)$/, "dune-swallower"],
  [/\b(?:grasshoppers?|locusts?|glow hoppers?)$/, "glow-hopper"],
  [/\b(?:toxic|acid|radioactive) blooms?$/, "toxic-bloom"],
  [/\b(?:reclaimer blooms?|ivy haunts?|living overgrowth)$/, "reclaimer-bloom"],
  [/\b(?:live wires?|blackout storms?)$/, "live-wire"],
  [/\b(?:window frost|frost crystals?|snowflakes?)$/, "window-frost"],
  [/\b(?:cyclones?|tornado(?:es|s)?|whirlwinds?|rooftop gales?)$/, "rooftop-gale"],
  [/\bwishing well (?:sprites?|wardens?|sovereigns?)$/, "wishing-well-sprite"],
  [/\b(?:samadhi|ground zero) flames?$/, "blaze-spirit"],
  [/\b(?:ninefold tribulations?|corona colossus)$/, "tempest-colossus"],
  [/\b(?:cellar clods?|five peaks ancestors?|crater colossus)$/, "bedrock-spirit"],
  [/\b(?:four seas sovereigns?|flood widows?|drowned coasts?)$/, "undertow-spirit"],
  [/\b(?:chrome gremlins?|foundry saints?|white gold sovereigns?|junkyard colossus)$/, "swordsong-spirit"],
  [/\b(?:hounds? of the last gate|lurcher alphas?)$/, "mastiff"],
  [/\b(?:old world sentr(?:y|ies)|war machine relics?|tower sentinels?)$/, "lobby-bulkbot"],
  [/\bsky warden relics?$/, "gnatcam"],
  [/\bmites?$/, "hull-mite"],
  [/\bticks?$/, "ore-tick"],
  [/\b(?:(?:lore|archive|spirit) moths?|moths? of old secrets)$/, "lore-moth"],
  [/\b(?:goose|geese)$/, "angry-goose"],
  [/\bsquirrels?$/, "sterling-squirrel"],
  [/\b(?:hares?|rabbits?)$/, "sterling-hare"],
  [/\b(?:stags?|deer)$/, "sterling-stag"],
  [/\b(?:ox|oxen|dust grazers?)$/, "bramble-ox"],
  [/\b(?:mantis|mantises|mantids|hive lancers?|chitin pickers?)$/, "hive-lancer"],
  [/\b(?:ginseng|(?:spirit )?herb sprites?)$/, "ginseng-sprite"],
  [/\bqi pearls?(?: (?:hoppers?|leapers?))?$/, "qi-pearl-hopper"],
  [/\b(?:jiao|river dragons?|storm dragons? of the nine rivers)$/, "flood-jiao"],
  [/\bapes? of the peaks$/, "ape"],
  [/\b(?:cellar|mourning) weavers?$/, "giant-spider"],
  [/\b(?:lash|deep|sand) coils?$/, "giant-poisonous-snake"],
  [/\b(?:glow|vent|carrion) grubs?$/, "vent-larva"],
  [/\b(?:bunker guns?|fortress batter(?:y|ies))$/, "tollgate-turret"],
  [/\b(?:junk rotors?|backyard buzzers?)$/, "gnatcam"],
  [/\b(?:nanite|glitch|microbot) swarms?$/, "glitch-swarm"],
  [/\b(?:bulkhead|alien|hull) swarms?$/, "bulkhead-swarm"],
  [/\b(?:nanite|grey|gray) (?:sludge|bloom|goo|ooze)$/, "nanite-sludge"],
  [/\b(?:camera|scout|surveillance) drones?$/, "gnatcam"],
  [/\b(?:war|combat|battle) frames?$/, "war-frame"],
  [/\b(?:siege|assault) walkers?$/, "siege-walker"],
  [/\b(?:rail|railgun) (?:turrets?|pickets?)$/, "rail-picket"],
  [/\b(?:lance|laser|missile) (?:batter(?:y|ies)|turrets?)$/, "lance-battery"],
  [/\b(?:cyber|chrome|robot|robotic) (?:hounds?|dogs?)$/, "chromejaw"],
  [/\b(?:plasma|ion|electric|storm) (?:spirits?|motes?)$/, "thunder-spirit"],
  [/\b(?:void|static|digital|hull) (?:ghosts?|echoes?|spirits?)$/, "static-ghost"],
  [/\b(?:mutant|mutated|rad|scorched) (?:hounds?|dogs?|mutts?)$/, "scorchfang"],
  [/\b(?:scrap|mutant|furnace|iron hide) (?:boars?|hogs?|tuskers?)$/, "scrap-boar"],
  [/\b(?:ash|firestorm|mutant) (?:vultures?|buzzards?)$/, "ash-vulture"],
  [/\b(?:glass|ash|mutant) (?:roach(?:es)?|scuttlers?)$/, "glass-roach"],
  [/\b(?:spore shamblers?|rot caps?|fungal beasts?|mushroom beasts?)$/, "spore-shambler"],
  [/\b(?:vines?|briars?|vine demons?)$/, "gallows-vine"],
  [/\b(?:tentacles?|tendrils?)$/, "ritual-tentacle"],
  [/\bcranes?$/, "bladefeather-crane"],
  [/\b(?:ninefold|nine tailed) fox(?:es)?$/, "ninefold-fox"],
  [/\b(?:jade|guardian|stone guardian) lions?$/, "jade-guardian-lion"],
  [/\b(?:(?:copper cash|silver ingot|golden|fortune) toads?|toads? of fortune)$/, "copper-cash-toad"],
  [/\bleech(?:es)?$/, "paddy-leech"],
  [/\b(?:ectoplasm(?: pools?)?|(?:hungry|weeping|haunted) residue|tar crawlers?)$/, "mire-gel"],
  [/\b(?:foxfire|burn|flame|hearth|cinder) (?:wisps?|sprites?)$/, "blaze-spirit"],
  [/\b(?:snow maiden|frost|ice|rime) (?:wisps?|sprites?)$/, "hoarfrost-spirit"],
  [/\b(?:thunder|lightning|spark) (?:wisps?|sprites?)$/, "thunder-spirit"],
  [/\b(?:bamboo|creeper|grove|ivy) (?:wisps?|sprites?)$/, "briarheart-spirit"],
  [/\b(?:dust|clay|stone) (?:wisps?|sprites?)$/, "bedrock-spirit"],
  [/\b(?:runoff|storm drain|water|spring) (?:wisps?|sprites?)$/, "undertow-spirit"],
  [/\b(?:rust|bronze bell|metal) (?:wisps?|sprites?)$/, "swordsong-spirit"],
  [/\b(?:willow wind|wind|gale) (?:wisps?|sprites?)$/, "galeborn-spirit"],
  [/\b(?:haunted|hanging|walking) trees?$/, "awakened-tree"],
  [/\b(?:boars?|hogs?|tuskers?)$/, "boar"],
  [/\bapes?$/, "ape"],
  [/\b(?:vultures?|buzzards?)$/, "vulture"],
  [/\b(?:crows?|rooks?|ravens?|magpies?)$/, "raven"],
  [/\bjackals?$/, "jackal"],
  [/\b(?:centipedes?|hundred leg)$/, "giant-centipede"],
  [/\b(?:beetles?|roach(?:es)?)$/, "giant-fire-beetle"],
  [/\b(?:vipers?|pythons?|adders?)$/, "giant-poisonous-snake"],
  [/\blizards?$/, "giant-lizard"],
  // play22: "Young Culvert Drake", "Humming Antler-Beast"
  [/\b(?:young|hatchling|whelp|baby)\b.*\bdrakes?$/, "hatchling-drake"],
  [/\b(?:drakes?|wyrms?)$/, "crag-drake"],
  [/\bwyverns?$/, "wyvern"],
  [/\b(?:deer|hinds?|antlered|antler beasts?)$/, "deer"],
  [/\b(?:elks?|moose)$/, "elk"],
  [/\btoads?$/, "giant-toad"],
  [/\b(?:contract|summoned|ritual) imps?$/, "imp"],
  [/\b(?:slicks?|oozes?|slimes?|gels?|sludge)$/, "mire-gel"],
  [/\bdrones?$/, "cutter-drone"],
  [/\bframes?$/, "service-frame"],
  [/\b(?:mechs?|mecha)$/, "war-frame"],
  [/\b(?:bulkbot|bulkbots|robots?|bots?|androids?|automaton|automatons|automata)$/, "lobby-bulkbot"],
  [/\b(?:turrets?|sentr(?:y|ies) gun|doorframe gun|hull popgun)$/, "tollgate-turret"],
  [/\bswarms?$/, "swarm-of-insects"],
  [/\b(?:larva|larvae|hullshadow)$/, "vent-larva"],
  [/\b(?:snap pod|lure bloom|jungle maw)$/, "snap-pod"],
  [/\b(?:ghosts?|shades?|wraiths?|spirits?)$/, "weeping-shade"],
  [/\b(?:hounds?|dogs?|mutts?|lurchers?)$/, "mastiff"],
  [/\b(?:wolves|wolf)$/, "wolf"],
  [/\b(?:bears?)$/, "brown-bear"],
  [/\b(?:rats?|gnawers?)$/, "tunnel-gnawer"],
  [/\b(?:spiders?)$/, "giant-spider"],
  [/\b(?:snakes?|serpents?|eels?)$/, "giant-poisonous-snake"],
];

/** The pack's creature a fighter is: catalog ref, exact name, then a built-in shape.
 *  The pack's order breaks exact-match ties. */
export function findCreatureArt(
  pack: CreaturePack | null | undefined,
  who: CreatureArtFor,
): CreaturePackCreature | null {
  if (!pack) return null;
  if (who.creature) {
    const { catalogId, entryId, from } = who.creature;
    // A borrowed creature is drawn as the lender's: its art names the lender's ruleset and catalog.
    const rulesetId = from ? from.ruleset : who.rulesetId;
    const two = plainly(`${from ? from.catalog : catalogId}/${entryId}`);
    for (const creature of pack.creatures)
      for (const ref of creature.match) {
        const parts = ref.split("/");
        if (parts.length === 2 && plainly(ref) === two) return creature;
        if (parts.length === 3 && sameRuleset(rulesetId, parts[0]!) && plainly(`${parts[1]}/${parts[2]}`) === two)
          return creature;
      }
  }
  const name = plainly(unnumberedName(who.name));
  if (!name) return null;
  for (const creature of pack.creatures)
    for (const ref of creature.match) if (!ref.includes("/") && plainly(ref) === name) return creature;
  if (pack.id === "srd-monsters") {
    const words = unnumberedName(who.name)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .trim()
      .replace(/\s+(?:spawn|hatchling|offspring)$/, "");
    // A named spawn keeps its parent's specific art before trying a generic shape.
    const parent = plainly(words);
    if (parent !== name) {
      for (const creature of pack.creatures)
        for (const ref of creature.match) if (!ref.includes("/") && plainly(ref) === parent) return creature;
    }
    // Negations describe something other than the named shape.
    if (!/\b(?:not|no|without)\b/.test(words)) {
      for (const [pattern, id] of BUILT_IN_SHAPES) {
        if (pattern.test(words)) return pack.creatures.find((creature) => creature.id === id) ?? null;
      }
      // "Chrome Cultist": a known creature with a word in front is still that creature
      const last = words.slice(words.lastIndexOf(" ") + 1);
      if (last !== words) {
        for (const creature of pack.creatures)
          for (const ref of creature.match) if (!ref.includes("/") && plainly(ref) === last) return creature;
      }
    }
  }
  return null;
}

/** Which of a creature's looks a fighter wears: the same one for the same fight and fighter, so two
 *  goblins can look different and each keeps its look. */
export function creatureArtVariant(creature: CreaturePackCreature, fightKey: string, unitId: string): number {
  let hash = 0x811c9dc5;
  for (const char of `${fightKey}|${unitId}`) hash = Math.imul(hash ^ char.charCodeAt(0), 0x01000193) >>> 0;
  return hash % creature.variants.length;
}

/** The way a fighter faces after moving or striking by (dx, dy) on the board (y grows downward): the
 *  greater of the two, ties to the side-on facing; no change for no move. */
export function creatureFacingToward(dx: number, dy: number, previous: CreatureFacing): CreatureFacing {
  if (dx === 0 && dy === 0) return previous;
  if (Math.abs(dx) >= Math.abs(dy)) return dx > 0 ? "right" : "left";
  return dy > 0 ? "down" : "up";
}

/** Where a creature's frame is drawn over its cell, in cells: its own size, bottom centred on the cell,
 *  so a Large creature stands over its neighbours (a fight's footprints are its rules', not the art's). */
export function creatureArtBox(creature: Pick<CreaturePackCreature, "w" | "h">): {
  left: number;
  top: number;
  width: number;
  height: number;
} {
  return { left: (1 - creature.w) / 2, top: 1 - creature.h, width: creature.w, height: creature.h };
}

/** A frame's top-left pixel on its sheet: the facing's row, the standing frame of a walking block. In the
 *  air (`flying`), the frame `step` of its flying block for its look, when it has one (1.352). */
export function creatureArtFrame(
  pack: Pick<CreaturePack, "tileSize">,
  creature: CreaturePackCreature,
  variant: number,
  facing: CreatureFacing,
  step: 0 | 1 | 2 = 1,
  flying = false,
): { sheet: string; sx: number; sy: number; sw: number; sh: number } {
  const at = Math.max(0, Math.min(creature.variants.length - 1, variant));
  const fly = flying && creature.fly ? (creature.fly[at] ?? creature.fly[0]!) : null;
  const look = fly ?? creature.variants[at]!;
  const row = ["down", "left", "right", "up"].indexOf(facing);
  const column = fly || creature.frames === 3 ? step : 0;
  const [sw, sh] = [creature.w * pack.tileSize, creature.h * pack.tileSize];
  return { sheet: look.sheet, sx: look.x * pack.tileSize + column * sw, sy: look.y * pack.tileSize + row * sh, sw, sh };
}

/**
 * Whether a ruleset fighter is shown flying (1.352): it is in the air (its `airborne` flag, 1.354), up
 * above the ground, or a flier with no walk, which never lands. Art
 * only: never read by the fight's rules.
 */
export function rulesetCombatantFlying(grid: TacticalGrid | undefined, combatant: RulesetCombatant): boolean {
  if (!(combatant.speeds?.fly ?? 0)) return false;
  return Boolean(combatant.airborne || combatant.speed <= 0 || rulesetAirborne(grid, combatant));
}
