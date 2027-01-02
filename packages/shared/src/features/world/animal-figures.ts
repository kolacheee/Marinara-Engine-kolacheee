// ──────────────────────────────────────────────
// Animals who are people: a badger who keeps a shop, a hedgehog who carries the post. Which animal a text calls
// somebody, as the 3D figures draw them upright and in clothes (client lib/hd2d/folk3d/animal-folk.js), and
// whether a world is one of animals altogether. No Node APIs, no Date and no Math.random.
// ──────────────────────────────────────────────

import type { GameWorld } from "./game-world.js";

/** The animals there are figures of, by the words people call them. */
const ANIMAL_WORDS: ReadonlyArray<readonly [string, string]> = [
  ["badger", "badgers?"],
  ["hedgehog", "hedgehogs?|hedgepigs?|porcupines?"],
  ["rabbit", "rabbits?|bunn(?:y|ies)"],
  ["hare", "hares?"],
  ["squirrel", "squirrels?|chipmunks?"],
  ["otter", "otters?"],
  ["weasel", "weasels?|stoats?|ferrets?|martens?|polecats?|minks?|ermines?|mongooses?"],
  ["beaver", "beavers?"],
  ["mole", "moles?"],
  ["raccoon", "raccoons?|red pandas?"],
  ["mouse", "(?:field|wood|harvest)?mouse|(?:field|wood|harvest)?mice|dormouse|dormice|voles?|shrews?|hamsters?"],
  ["rat", "rats?"],
  ["fox", "fox(?:es)?|vixens?"],
  ["wolf", "wolf|wolves"],
  [
    "dog",
    "dogs?|(?:wolf|blood|grey|deer|fox)?hounds?|terriers?|spaniels?|sheepdogs?|corgis?|mastiffs?|huskies|husky|collies?|retrievers?|malamutes?|dachshunds?|poodles?|bulldogs?|lurchers?|mutts?|pupp(?:y|ies)|coyotes?|jackals?",
  ],
  ["cat", "cats?|tomcats?|kittens?|lynx(?:es)?"],
  ["lion", "lions?|lioness(?:es)?"],
  ["tiger", "tigers?|tigress(?:es)?|leopards?|panthers?|jaguars?"],
  ["bear", "bears?|pandas?"],
  ["boar", "boars?|warthogs?"],
  ["pig", "pigs?|hogs?|sows?|piglets?"],
  ["cow", "cows?|bulls?|ox(?:en)?"],
  ["sheep", "sheep|lambs?|rams?|ewes?"],
  ["goat", "goats?"],
  ["deer", "deer|stags?|does?|fawns?|elks?|moose|reindeer"],
  ["horse", "horses?|pon(?:y|ies)|mares?|stallions?"],
  ["donkey", "donkeys?|mules?"],
  ["camel", "camels?|dromedar(?:y|ies)|llamas?|alpacas?"],
  ["elephant", "elephants?"],
  ["monkey", "monkeys?|apes?|chimpanzees?|gorillas?"],
  ["duck", "ducks?|drakes?|ducklings?|mallards?"],
  ["goose", "goose|geese|gander|swans?"],
  ["hen", "hens?|chickens?|roosters?|cockerels?|turkeys?"],
  ["owl", "owls?"],
  ["crow", "crows?|ravens?|rooks?|magpies?|jackdaws?"],
  ["hawk", "hawks?|falcons?|eagles?|kestrels?"],
  [
    "songbird",
    "(?:song)?birds?|sparrows?|robins?|wrens?|finch(?:es)?|thrush(?:es)?|blackbirds?|pigeons?|doves?|swallows?",
  ],
  ["frog", "frogs?|toads?"],
  ["turtle", "turtles?|tortoises?"],
  ["lizard", "lizards?|geckos?|iguanas?|newts?|chameleons?"],
  ["crocodile", "crocodiles?|alligators?"],
];
export const WORLD_ANIMAL_FIGURES: readonly string[] = ANIMAL_WORDS.map(([animal]) => animal);
/** The animals that are only animals, on four legs or two, for a maker who chooses one by hand: "beast:dog" (Capability
 *  API 1.961). Those with a body of their own (client lib/plain-beasts.ts). */
export const WORLD_BEAST_FIGURES: readonly string[] = WORLD_ANIMAL_FIGURES.filter(
  (animal) => !["hedgehog", "beaver", "mole", "raccoon", "monkey", "songbird"].includes(animal),
).map((animal) => `beast:${animal}`);
/** The animal such a figure is; undefined for any other figure. */
export const worldBeastFigure = (figure: string | null | undefined): string | undefined =>
  figure?.startsWith("beast:") ? figure.slice(6) : undefined;
/** The other peoples there are figures of (town-peoples.ts reads their names), for a maker who chooses one by hand. */
export const WORLD_PEOPLE_FIGURES: readonly string[] = [
  "elf",
  "shadowfolk",
  "dwarf",
  "halfling",
  "gnome",
  "giantkin",
  "orc",
  "goblin",
  "troll",
  "tiefling",
  "demon",
  "celestial",
  "fae",
  "fairy",
  "vampire",
  "undead",
  "dryad",
  "treefolk",
  "fungal",
  "ooze",
  "elemental",
  "construct",
  "oni",
  "catfolk",
  "foxfolk",
  "wolfkin",
  "rabbitfolk",
  "mousefolk",
  "satyr",
  "centaur",
  "minotaur",
  "naga",
  "merfolk",
  "birdfolk",
  "lizardfolk",
  "dragonborn",
  "kobold",
  "frogfolk",
  "turtlefolk",
  "beastfolk",
  "android",
  "robot",
  "grey",
  "insectoid",
  "cephalopod",
  "crystalline",
  "aquatic",
  "mutant",
];
/** How the race of an animal is written where peoples' races are listed: "animalfolk:badger". */
export const WORLD_ANIMAL_RACE = "animalfolk";
export const worldAnimalRace = (animal: string): string => `${WORLD_ANIMAL_RACE}:${animal}`;

const ANY_ANIMAL = ANIMAL_WORDS.map(([, words]) => words).join("|");
const SAID = ANIMAL_WORDS.map(([animal, words]) => [animal, new RegExp(`^(?:${words})$`, "iu")] as const);
const animalOf = (word: string): string | undefined => SAID.find(([, words]) => words.test(word))?.[0];

/** What somebody is by a few words that say nothing else: "badger", "old talking fox", "hedgehog companion". Not "fox
 *  hunter", who is a human, nor "cat burglar". */
const JUST_ONE = new RegExp(
  `^\\s*(?:(?:an?|the)\\s+)?(?:[\\p{L}'-]+\\s+){0,3}?(${ANY_ANIMAL})(?:[- ](?:folk|person|people|woman|man|girl|boy|lady|gentleman|companion|friend|familiar|sidekick))?\\s*$`,
  "iu",
);
export function worldAnimalFigure(text: string | null | undefined): string | undefined {
  const found = JUST_ONE.exec(text ?? "")?.[1];
  return found ? animalOf(found.toLowerCase()) : undefined;
}

/** Whether words end in what somebody does, which is no animal: "Ysolde actually does." made a doe of her, "She has to
 *  duck." would a duck (playtest N98, 2027-01-01). */
export const worldAnimalDoing = (text: string): boolean => DOING.test(text);
const DOING =
  /(?:\s(?:does|ducks|bears|rams|hounds|dogs|hogs|crows|hawks|swallows?|badgers|ferrets|weasels|monkeys|apes|rats|cows|wolfs|pigs|moles|robins|squirrels)|\s(?:to|will|can|must|would|could|should|may|might|not|and)\s+\S+)[\s.!?]*$/iu;
/** The same out of a whole description, by how it opens: "A stout old badger in a green waistcoat". Only one who is
 *  told of like a person: a stray dog in the street is a dog. */
const OPENS = new RegExp(
  `^\\s*(?:(?:an?|the|this)\\s+)?(?:[\\p{L}'-]+,?\\s+){0,4}?(${ANY_ANIMAL})(?=\\s*(?:$|[,.;:()]|(?:who|whose|with|in|wearing|dressed|of about|aged)\\b))`,
  "iu",
);
const LIKE_A_PERSON =
  /\b(?:wear(?:s|ing)?|dressed|clothes|coat|waistcoat|jacket|vest|shirt|dress|skirt|apron|shawl|scarf|cloak|robe|tunic|uniform|trousers|breeches|boots|hat|cap|bonnet|spectacles|glasses|monocle|pipe|satchel|walks? upright|on (?:his|her|their|its) hind legs|keeps? (?:a|the) |runs? (?:a|the) (?:shop|inn|bakery|post|store|tavern|school|mill)|baker|shopkeeper|innkeeper|carpenter|postal|postmistress|postmaster|messenger|teacher|mayor|doctor|captain|sailor|farmer|miller|tailor|smith)\b/iu;
const FOUR_LEGS =
  /\b(?:on (?:all )?fours|four-legged|quadruped|stray|pet|leash|kennel|saddle[ds]?|ordinary|feral|wild (?:animal|beast)|packs? of|barks?|growls)\b/iu;
export function worldAnimalTold(text: string | null | undefined, sure = false): string | undefined {
  if (!text || FOUR_LEGS.test(text)) return undefined;
  const opened = OPENS.exec(text);
  const found = opened && !worldAnimalDoing(opened[0]) ? opened[1] : undefined;
  return found && (sure || LIKE_A_PERSON.test(text)) ? animalOf(found.toLowerCase()) : undefined;
}

/** Every animal a text speaks of, in the figures' order. */
export function worldAnimalsNamed(text: string): string[] {
  const words = new Set(text.toLowerCase().match(/[\p{L}]+/gu) ?? []);
  return SAID.filter(([, said]) => [...words].some((word) => said.test(word))).map(([animal]) => animal);
}

/** A premise whose people are animals, whoever they are. */
const ALL_ANIMALS =
  /\b(?:talking|clothed|dressed|anthropomorphic|civili[sz]ed|upright|storybook)\s+(?:\p{L}+\s+)?(?:animals|creatures|beasts|critters)\b|\b(?:small|little|woodland|forest|farm|meadow|hedgerow)\s+(?:woodland\s+|forest\s+)?animals\b[^.]{0,60}\b(?:live|run|keep|work|bake|wear|talk|village|town|shops?|neighbou?rs)\b|\banimals?[- ](?:folk|village|town|people|characters|neighbou?rs|villagers|citizens)\b|\b(?:village|town|city|world|land|kingdom|community) of (?:\p{L}+\s+){0,2}animals\b|\b(?:everyone|everybody|all (?:the |its |of the )?(?:people|characters|residents|villagers|inhabitants|townsfolk))(?: here| in \p{L}+)? (?:is|are) (?:an? )?(?:\p{L}+\s+){0,2}animals?\b|\banimals (?:who|that) (?:walk|talk|wear|live|dress)\b|\b(?:there are )?no humans\b[^.]{0,80}\banimals?\b|\banimals?\b[^.]{0,80}\bno humans\b/iu;
/** Who lives in a village of animals where none are named. */
const VILLAGERS = [
  "mouse",
  "rabbit",
  "hedgehog",
  "squirrel",
  "mole",
  "otter",
  "badger",
  "fox",
  "frog",
  "duck",
  "weasel",
];

/** The animals a world's people are, when they are animals: by its premise, or as most of those its maker wrote are.
 *  Undefined for a world of humans or other peoples, where only those called animals are drawn as one. */
export function worldAnimalPeople(game: Pick<GameWorld, "brief" | "edits">): string[] | undefined {
  const premise = [game.brief.premise, ...game.brief.peoples.map((each) => `${each.name}, ${each.kind}`)].join(". ");
  const written = (game.edits?.addedPeople ?? []).filter((each) => !each.noFigure);
  const theirs = written.flatMap(
    ({ species, figure }) =>
      (figure ? (WORLD_ANIMAL_FIGURES.includes(figure) ? figure : undefined) : worldAnimalFigure(species)) ?? [],
  );
  const most = theirs.length >= 2 && theirs.length * 3 >= written.length * 2;
  if (!most && !ALL_ANIMALS.test(premise)) return undefined;
  const named = [...new Set([...worldAnimalsNamed(premise), ...theirs])];
  return named.length >= 5 ? named : [...new Set([...named, ...VILLAGERS])];
}

/** What an added person is, when they are an animal and nothing more: a dog who came along, and not a talking badger in a
 *  waistcoat. Undefined where a figure was chosen for them, where they are told of like a person, and in a world whose
 *  people are animals, unless this one is told of as an ordinary animal there. */
export function worldPlainAnimal(
  game: Pick<GameWorld, "brief" | "edits">,
  person: Pick<
    NonNullable<NonNullable<GameWorld["edits"]>["addedPeople"]>[number],
    "species" | "figure" | "noFigure"
  > & {
    look?: string;
    role?: string;
    manner?: string;
  },
): string | undefined {
  const chosen = worldBeastFigure(person.figure);
  if (chosen) return chosen;
  if (person.figure) return undefined;
  // (the whole of somebody's job can be the animal they are: "puppy")
  const animal = worldAnimalFigure(person.species ?? person.role);
  if (!animal) return undefined;
  // ("the miller's dog" is no miller)
  const like = [person.species, person.look, person.role]
    .filter(Boolean)
    .join(". ")
    .replace(/\p{L}+['’]s?\b/gu, " ")
    .replace(COAT, " ");
  const said = `${like}. ${person.manner ?? ""}`;
  if (!FOUR_LEGS.test(said) && (LIKE_A_PERSON.test(like) || SPEAKS.test(said))) return undefined;
  // ("An ordinary owl" among talking foxes flew beside the player as a winged knight, Sonnet builder playtest, 2027-01-02)
  return worldAnimalPeople(game) && !person.noFigure && !FOUR_LEGS.test(said) ? undefined : animal;
}
/** An animal's own coat is no clothing: "a brindle dog with a wiry coat". */
const COAT =
  /\b(?:\p{L}+ly |[\p{L}-]+ )?(?:wiry|shaggy|silky|glossy|matted|thick|curly|rough|smooth|brown|black|white|gr[ae]y|brindled?|golden|red|winter|dappled|sleek|scruffy|long|short|spotted|patchy|tangled) coat\b/giu;
const SPEAKS =
  /\b(?:talks|talking|speaks|speaking|upright|anthropomorphic|animal ?folk|(?:dog|cat|wolf|fox|rabbit|bird|bear|lion|tiger|rat|mouse|lizard|frog|horse) ?(?:folk|people|person|woman|man|girl|boy|lady|gentleman)|says|tells)\b/iu;

/** The animal a member of the party is, by the name the world's maker gave them: the wolfhound they wrote had a broadsword,
 *  a mail hauberk and lines of dialogue (Sonnet builder playtest, 2027-01-02). */
export function worldAnimalCompanion(
  game: Pick<GameWorld, "brief" | "edits"> | null | undefined,
  name: string,
): string | undefined {
  const called = name.trim().toLowerCase();
  const made = game?.edits?.addedPeople?.find((each) => each.name.trim().toLowerCase() === called);
  return game && made ? worldPlainAnimal(game, made) : undefined;
}
